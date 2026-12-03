import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const writeGetObjectResponseXAmzRequestRouteXAmzRequestTokenHandler = new Hono().post(
  '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
  describeRoute({
    operationId: 'WriteGetObjectResponse',
    description:
      '<p>Passes transformed objects to a <code>GetObject</code> operation when using Object Lambda access points. For information about Object Lambda access points, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/transforming-objects.html">Transforming objects with Object Lambda access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>This operation supports metadata that can be returned by <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a>, in addition to <code>RequestRoute</code>, <code>RequestToken</code>, <code>StatusCode</code>, <code>ErrorCode</code>, and <code>ErrorMessage</code>. The <code>GetObject</code> response metadata is supported so that the <code>WriteGetObjectResponse</code> caller, typically an Lambda function, can provide the same metadata when it internally invokes <code>GetObject</code>. When <code>WriteGetObjectResponse</code> is called by a customer-owned Lambda function, the metadata returned to the end user <code>GetObject</code> call might differ from what Amazon S3 would normally return.</p> <p>You can include any number of metadata headers. When including a metadata header, it should be prefaced with <code>x-amz-meta</code>. For example, <code>x-amz-meta-my-custom-header: MyCustomValue</code>. The primary use case for this is to forward <code>GetObject</code> metadata.</p> <p>Amazon Web Services provides some prebuilt Lambda functions that you can use with S3 Object Lambda to detect and redact personally identifiable information (PII) and decompress S3 objects. These Lambda functions are available in the Amazon Web Services Serverless Application Repository, and can be selected through the Amazon Web Services Management Console when you create your Object Lambda access point.</p> <p>Example 1: PII Access Control - This Lambda function uses Amazon Comprehend, a natural language processing (NLP) service using machine learning to find insights and relationships in text. It automatically detects personally identifiable information (PII) such as names, addresses, dates, credit card numbers, and social security numbers from documents in your Amazon S3 bucket. </p> <p>Example 2: PII Redaction - This Lambda function uses Amazon Comprehend, a natural language processing (NLP) service using machine learning to find insights and relationships in text. It automatically redacts personally identifiable information (PII) such as names, addresses, dates, credit card numbers, and social security numbers from documents in your Amazon S3 bucket. </p> <p>Example 3: Decompression - The Lambda function S3ObjectLambdaDecompression, is equipped to decompress objects stored in S3 in one of six compressed file formats including bzip2, gzip, snappy, zlib, zstandard and ZIP. </p> <p>For information on how to view and use these functions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/olap-examples.html">Using Amazon Web Services built Lambda functions</a> in the <i>Amazon S3 User Guide</i>.</p>',
    responses: { '200': { description: 'Success' } },
  }),
  validator(
    'header',
    v.object({
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-request-route': v.string(),
      'x-amz-request-token': v.string(),
      'x-amz-fwd-status': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-error-code': v.optional(v.string()),
      'x-amz-fwd-error-message': v.optional(v.string()),
      'x-amz-fwd-header-accept-ranges': v.optional(v.string()),
      'x-amz-fwd-header-cache-control': v.optional(v.string()),
      'x-amz-fwd-header-content-disposition': v.optional(v.string()),
      'x-amz-fwd-header-content-encoding': v.optional(v.string()),
      'x-amz-fwd-header-content-language': v.optional(v.string()),
      'content-length': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-content-range': v.optional(v.string()),
      'x-amz-fwd-header-content-type': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-crc32': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-crc32c': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-sha1': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-checksum-sha256': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-delete-marker': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'x-amz-fwd-header-etag': v.optional(v.string()),
      'x-amz-fwd-header-expires': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-expiration': v.optional(v.string()),
      'x-amz-fwd-header-last-modified': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-missing-meta': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-object-lock-mode': v.optional(
        v.picklist(['GOVERNANCE', 'COMPLIANCE']),
      ),
      'x-amz-fwd-header-x-amz-object-lock-legal-hold': v.optional(v.picklist(['ON', 'OFF'])),
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-mp-parts-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-replication-status': v.optional(
        v.picklist(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA']),
      ),
      'x-amz-fwd-header-x-amz-request-charged': v.optional(
        v.pipe(
          v.literal('requester'),
          v.description(
            'If present, indicates that the requester was successfully charged for the request.',
          ),
        ),
      ),
      'x-amz-fwd-header-x-amz-restore': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption': v.optional(
        v.picklist(['AES256', 'aws:kms', 'aws:kms:dsse']),
      ),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-storage-class': v.optional(
        v.picklist([
          'STANDARD',
          'REDUCED_REDUNDANCY',
          'STANDARD_IA',
          'ONEZONE_IA',
          'INTELLIGENT_TIERING',
          'GLACIER',
          'DEEP_ARCHIVE',
          'OUTPOSTS',
          'GLACIER_IR',
          'SNOW',
        ]),
      ),
      'x-amz-fwd-header-x-amz-tagging-count': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'x-amz-fwd-header-x-amz-version-id': v.optional(v.string()),
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
