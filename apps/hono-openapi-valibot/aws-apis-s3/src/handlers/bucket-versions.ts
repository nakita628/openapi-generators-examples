import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ Bucket: v.string() })),
  validator(
    'query',
    v.object({
      delimiter: v.optional(v.string()),
      'encoding-type': v.optional(
        v.pipe(
          v.literal('url'),
          v.description(
            'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          ),
        ),
      ),
      'key-marker': v.optional(v.string()),
      'max-keys': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      prefix: v.optional(v.string()),
      'version-id-marker': v.optional(v.string()),
      MaxKeys: v.optional(v.string()),
      KeyMarker: v.optional(v.string()),
      VersionIdMarker: v.optional(v.string()),
      versions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.literal(true),
      ),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-security-token': v.string(),
        'x-amz-expected-bucket-owner': v.string(),
        'x-amz-request-payer': v.pipe(
          v.literal('requester'),
          v.description(
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
        'x-amz-optional-object-attributes': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OptionalObjectAttributesSchema),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
