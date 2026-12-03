import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MessageContentBlobSchema = v.string()

export type MessageContentBlob = v.InferOutput<typeof MessageContentBlobSchema>

export const GetRawMessageContentResponseSchema = v.object({
  messageContent: v.intersect([
    MessageContentBlobSchema,
    v.pipe(v.any(), v.description('The raw content of the email message, in MIME format.')),
  ]),
})

export type GetRawMessageContentResponse = v.InferOutput<typeof GetRawMessageContentResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const PutRawMessageContentResponseSchema = v.partial(v.object({}))

export type PutRawMessageContentResponse = v.InferOutput<typeof PutRawMessageContentResponseSchema>

export const S3BucketIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][a-z0-9\-]*/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3BucketIdType = v.InferOutput<typeof S3BucketIdTypeSchema>

export const S3KeyIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-\/]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3KeyIdType = v.InferOutput<typeof S3KeyIdTypeSchema>

export const S3VersionTypeSchema = v.pipe(
  v.string(),
  v.regex(/.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3VersionType = v.InferOutput<typeof S3VersionTypeSchema>

export const S3ReferenceSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      S3BucketIdTypeSchema,
      v.pipe(v.any(), v.description('The S3 bucket name.')),
    ]),
    key: v.intersect([
      S3KeyIdTypeSchema,
      v.pipe(v.any(), v.description('The S3 key object name.')),
    ]),
    objectVersion: v.optional(
      v.intersect([
        S3VersionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you enable versioning for the bucket, you can specify the object version.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Amazon S3 object representing the updated message content, in MIME format.</p> <note> <p>The region for the S3 bucket containing the S3 object must match the region used for WorkMail operations. Also, for WorkMail to process an S3 object, it must have permission to access that object. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> </note>',
  ),
)

export type S3Reference = v.InferOutput<typeof S3ReferenceSchema>

export const InvalidContentLocationSchema = v.any()

export type InvalidContentLocation = v.InferOutput<typeof InvalidContentLocationSchema>

export const MessageRejectedSchema = v.any()

export type MessageRejected = v.InferOutput<typeof MessageRejectedSchema>

export const MessageFrozenSchema = v.any()

export type MessageFrozen = v.InferOutput<typeof MessageFrozenSchema>

export const MessageIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-z0-9\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(120),
)

export type MessageIdType = v.InferOutput<typeof MessageIdTypeSchema>

export const GetRawMessageContentRequestSchema = v.partial(v.object({}))

export type GetRawMessageContentRequest = v.InferOutput<typeof GetRawMessageContentRequestSchema>

export const RawMessageContentSchema = v.pipe(
  v.object({
    s3Reference: v.intersect([
      S3ReferenceSchema,
      v.pipe(v.any(), v.description('The S3 reference of an email message.')),
    ]),
  }),
  v.description(
    '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
  ),
)

export type RawMessageContent = v.InferOutput<typeof RawMessageContentSchema>

export const PutRawMessageContentRequestSchema = v.object({
  content: v.intersect([
    RawMessageContentSchema,
    v.pipe(
      v.any(),
      v.description('Describes the raw message content of the updated email message.'),
    ),
  ]),
})

export type PutRawMessageContentRequest = v.InferOutput<typeof PutRawMessageContentRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getMessagesMessageIdHandler = defineHandler({
  param: v.object({
    messageId: v.pipe(v.string(), v.regex(/[a-z0-9\-]*/), v.minCodePoints(1), v.maxCodePoints(120)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRawMessageContentResponseSchema,
})

export const postMessagesMessageIdHandler = defineHandler({
  param: v.object({
    messageId: v.pipe(v.string(), v.regex(/[a-z0-9\-]*/), v.minCodePoints(1), v.maxCodePoints(120)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    content: v.pipe(
      v.partial(
        v.object({
          s3Reference: v.intersect([
            S3ReferenceSchema,
            v.pipe(v.any(), v.description('The S3 reference of an email message.')),
          ]),
        }),
      ),
      v.description(
        '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
      ),
    ),
  }),
  response: PutRawMessageContentResponseSchema,
})
