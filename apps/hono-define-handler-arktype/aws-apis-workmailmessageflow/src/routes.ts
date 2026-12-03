import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MessageContentBlobSchema = type('string')

export type MessageContentBlob = typeof MessageContentBlobSchema.infer

export const GetRawMessageContentResponseSchema = type({
  messageContent: type(MessageContentBlobSchema).and(
    type('unknown').describe('The raw content of the email message, in MIME format.'),
  ),
})

export type GetRawMessageContentResponse = typeof GetRawMessageContentResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const PutRawMessageContentResponseSchema = type({})

export type PutRawMessageContentResponse = typeof PutRawMessageContentResponseSchema.infer

export const S3BucketIdTypeSchema = type('string')
  .and(/^[a-z0-9][a-z0-9\-]*/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketIdType = typeof S3BucketIdTypeSchema.infer

export const S3KeyIdTypeSchema = type('string')
  .and(/[a-zA-Z0-9\-\/]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3KeyIdType = typeof S3KeyIdTypeSchema.infer

export const S3VersionTypeSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3VersionType = typeof S3VersionTypeSchema.infer

export const S3ReferenceSchema = type({
  bucket: type(S3BucketIdTypeSchema).and(type('unknown').describe('The S3 bucket name.')),
  key: type(S3KeyIdTypeSchema).and(type('unknown').describe('The S3 key object name.')),
  'objectVersion?': type(S3VersionTypeSchema).and(
    type('unknown').describe(
      'If you enable versioning for the bucket, you can specify the object version.',
    ),
  ),
}).describe(
  '<p>Amazon S3 object representing the updated message content, in MIME format.</p> <note> <p>The region for the S3 bucket containing the S3 object must match the region used for WorkMail operations. Also, for WorkMail to process an S3 object, it must have permission to access that object. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> </note>',
)

export type S3Reference = typeof S3ReferenceSchema.infer

export const InvalidContentLocationSchema = type('unknown')

export type InvalidContentLocation = typeof InvalidContentLocationSchema.infer

export const MessageRejectedSchema = type('unknown')

export type MessageRejected = typeof MessageRejectedSchema.infer

export const MessageFrozenSchema = type('unknown')

export type MessageFrozen = typeof MessageFrozenSchema.infer

export const MessageIdTypeSchema = type('string')
  .and(/[a-z0-9\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))

export type MessageIdType = typeof MessageIdTypeSchema.infer

export const GetRawMessageContentRequestSchema = type({})

export type GetRawMessageContentRequest = typeof GetRawMessageContentRequestSchema.infer

export const RawMessageContentSchema = type({
  s3Reference: type(S3ReferenceSchema).and(
    type('unknown').describe('The S3 reference of an email message.'),
  ),
}).describe(
  '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
)

export type RawMessageContent = typeof RawMessageContentSchema.infer

export const PutRawMessageContentRequestSchema = type({
  content: type(RawMessageContentSchema).and(
    type('unknown').describe('Describes the raw message content of the updated email message.'),
  ),
})

export type PutRawMessageContentRequest = typeof PutRawMessageContentRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      messageId: type('string')
        .and(/[a-z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRawMessageContentResponseSchema['~standard'] },
})

export const postMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      messageId: type('string')
        .and(/[a-z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      content: type({
        's3Reference?': type(S3ReferenceSchema).and(
          type('unknown').describe('The S3 reference of an email message.'),
        ),
      }).describe(
        '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutRawMessageContentResponseSchema['~standard'] },
})
