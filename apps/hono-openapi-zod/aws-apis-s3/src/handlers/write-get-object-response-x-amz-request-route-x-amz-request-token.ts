import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-request-route': z.string(),
      'x-amz-request-token': z.string(),
      'x-amz-fwd-status': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-error-code': z.string().exactOptional(),
      'x-amz-fwd-error-message': z.string().exactOptional(),
      'x-amz-fwd-header-accept-ranges': z.string().exactOptional(),
      'x-amz-fwd-header-cache-control': z.string().exactOptional(),
      'x-amz-fwd-header-content-disposition': z.string().exactOptional(),
      'x-amz-fwd-header-content-encoding': z.string().exactOptional(),
      'x-amz-fwd-header-content-language': z.string().exactOptional(),
      'content-length': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-content-range': z.string().exactOptional(),
      'x-amz-fwd-header-content-type': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-crc32': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-crc32c': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-sha1': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-checksum-sha256': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-delete-marker': z.stringbool().exactOptional(),
      'x-amz-fwd-header-etag': z.string().exactOptional(),
      'x-amz-fwd-header-expires': z.iso.datetime({ offset: true }).exactOptional(),
      'x-amz-fwd-header-x-amz-expiration': z.string().exactOptional(),
      'x-amz-fwd-header-last-modified': z.iso.datetime({ offset: true }).exactOptional(),
      'x-amz-fwd-header-x-amz-missing-meta': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-mode': z
        .enum(['GOVERNANCE', 'COMPLIANCE'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-legal-hold': z.enum(['ON', 'OFF']).exactOptional(),
      'x-amz-fwd-header-x-amz-object-lock-retain-until-date': z.iso
        .datetime({ offset: true })
        .exactOptional(),
      'x-amz-fwd-header-x-amz-mp-parts-count': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-replication-status': z
        .enum(['COMPLETE', 'PENDING', 'FAILED', 'REPLICA'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-request-charged': z
        .literal('requester')
        .meta({
          description:
            'If present, indicates that the requester was successfully charged for the request.',
        })
        .exactOptional(),
      'x-amz-fwd-header-x-amz-restore': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption': z
        .enum(['AES256', 'aws:kms', 'aws:kms:dsse'])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm': z
        .string()
        .exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-customer-key-md5': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-storage-class': z
        .enum([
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
        ])
        .exactOptional(),
      'x-amz-fwd-header-x-amz-tagging-count': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-amz-fwd-header-x-amz-version-id': z.string().exactOptional(),
      'x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled': z
        .stringbool()
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
