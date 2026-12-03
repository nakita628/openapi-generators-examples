import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ListObjectVersionsOutputSchema, OptionalObjectAttributesSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  describeRoute({
    operationId: 'ListObjectVersions',
    description:
      '<p>Returns metadata about all versions of the objects in a bucket. You can also use request parameters as selection criteria to return metadata about a subset of all the object versions.</p> <important> <p> To use this operation, you must have permission to perform the <code>s3:ListBucketVersions</code> action. Be aware of the name difference. </p> </important> <note> <p> A <code>200 OK</code> response can contain valid or invalid XML. Make sure to design your application to parse the contents of the response and handle it appropriately.</p> </note> <p>To use this operation, you must have READ access to the bucket.</p> <p>This action is not supported by Amazon S3 on Outposts.</p> <p>The following operations are related to <code>ListObjectVersions</code>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html">ListObjectsV2</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html">PutObject</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteObject.html">DeleteObject</a> </p> </li> </ul>',
    externalDocs: {
      url: 'http://docs.amazonwebservices.com/AmazonS3/latest/API/RESTBucketGETVersion.html',
    },
    responses: {
      '200': {
        description: 'Success',
        content: {
          'text/xml': { schema: resolver(toStandardSchemaV1(ListObjectVersionsOutputSchema)) },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ Bucket: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        delimiter: Type.Optional(Type.String()),
        'encoding-type': Type.Optional(
          Type.Literal('url', {
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          }),
        ),
        'key-marker': Type.Optional(Type.String()),
        'max-keys': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        'version-id-marker': Type.Optional(Type.String()),
        MaxKeys: Type.Optional(Type.String()),
        KeyMarker: Type.Optional(Type.String()),
        VersionIdMarker: Type.Optional(Type.String()),
        versions: Type.Literal(true),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
        'x-amz-request-payer': Type.Optional(
          Type.Literal('requester', {
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-optional-object-attributes': Type.Optional(
          Type.Array(OptionalObjectAttributesSchema),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
