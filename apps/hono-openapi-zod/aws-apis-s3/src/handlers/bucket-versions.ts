import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListObjectVersionsOutputSchema, OptionalObjectAttributesSchema } from '../components'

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
        content: { 'text/xml': { schema: resolver(ListObjectVersionsOutputSchema) } },
      },
    },
  }),
  validator('param', z.object({ Bucket: z.string() })),
  validator(
    'query',
    z.object({
      delimiter: z.string().exactOptional(),
      'encoding-type': z
        .literal('url')
        .meta({
          description:
            'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        })
        .exactOptional(),
      'key-marker': z.string().exactOptional(),
      'max-keys': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      prefix: z.string().exactOptional(),
      'version-id-marker': z.string().exactOptional(),
      MaxKeys: z.string().exactOptional(),
      KeyMarker: z.string().exactOptional(),
      VersionIdMarker: z.string().exactOptional(),
      versions: z.stringbool().pipe(z.literal(true)),
    }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-expected-bucket-owner': z.string().exactOptional(),
      'x-amz-request-payer': z
        .literal('requester')
        .meta({
          description:
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        })
        .exactOptional(),
      'x-amz-optional-object-attributes': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OptionalObjectAttributesSchema),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
