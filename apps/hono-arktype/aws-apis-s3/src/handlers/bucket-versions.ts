import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OptionalObjectAttributesSchema } from '../components'

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  sValidator('param', type({ Bucket: 'string' })),
  sValidator(
    'query',
    type({
      'delimiter?': 'string',
      'encoding-type?': type("'url'").describe(
        'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
      ),
      'key-marker?': 'string',
      'max-keys?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'prefix?': 'string',
      'version-id-marker?': 'string',
      'MaxKeys?': 'string',
      'KeyMarker?': 'string',
      'VersionIdMarker?': 'string',
      versions: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true'),
    }),
  ),
  sValidator(
    'header',
    type({
      'x-amz-security-token?': 'string',
      'x-amz-expected-bucket-owner?': 'string',
      'x-amz-request-payer?': type("'requester'").describe(
        'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
      ),
      'x-amz-optional-object-attributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionalObjectAttributesSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
