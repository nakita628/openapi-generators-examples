import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MessageContentBlobSchema = z.string()

export type MessageContentBlob = z.infer<typeof MessageContentBlobSchema>

export const GetRawMessageContentResponseSchema = z.object({
  messageContent: z.intersection(
    MessageContentBlobSchema,
    z.any().meta({ description: 'The raw content of the email message, in MIME format.' }),
  ),
})

export type GetRawMessageContentResponse = z.infer<typeof GetRawMessageContentResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const PutRawMessageContentResponseSchema = z.object({})

export type PutRawMessageContentResponse = z.infer<typeof PutRawMessageContentResponseSchema>

export const S3BucketIdTypeSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9\-]*/)
  .min(3)
  .max(63)

export type S3BucketIdType = z.infer<typeof S3BucketIdTypeSchema>

export const S3KeyIdTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-\/]*/)
  .min(1)
  .max(1024)

export type S3KeyIdType = z.infer<typeof S3KeyIdTypeSchema>

export const S3VersionTypeSchema = z.string().regex(/.+/).min(1).max(1024)

export type S3VersionType = z.infer<typeof S3VersionTypeSchema>

export const S3ReferenceSchema = z
  .object({
    bucket: z.intersection(
      S3BucketIdTypeSchema,
      z.any().meta({ description: 'The S3 bucket name.' }),
    ),
    key: z.intersection(
      S3KeyIdTypeSchema,
      z.any().meta({ description: 'The S3 key object name.' }),
    ),
    objectVersion: z
      .intersection(
        S3VersionTypeSchema,
        z
          .any()
          .meta({
            description:
              'If you enable versioning for the bucket, you can specify the object version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Amazon S3 object representing the updated message content, in MIME format.</p> <note> <p>The region for the S3 bucket containing the S3 object must match the region used for WorkMail operations. Also, for WorkMail to process an S3 object, it must have permission to access that object. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> </note>',
  })

export type S3Reference = z.infer<typeof S3ReferenceSchema>

export const InvalidContentLocationSchema = z.any()

export type InvalidContentLocation = z.infer<typeof InvalidContentLocationSchema>

export const MessageRejectedSchema = z.any()

export type MessageRejected = z.infer<typeof MessageRejectedSchema>

export const MessageFrozenSchema = z.any()

export type MessageFrozen = z.infer<typeof MessageFrozenSchema>

export const MessageIdTypeSchema = z
  .string()
  .regex(/[a-z0-9\-]*/)
  .min(1)
  .max(120)

export type MessageIdType = z.infer<typeof MessageIdTypeSchema>

export const GetRawMessageContentRequestSchema = z.object({})

export type GetRawMessageContentRequest = z.infer<typeof GetRawMessageContentRequestSchema>

export const RawMessageContentSchema = z
  .object({
    s3Reference: z.intersection(
      S3ReferenceSchema,
      z.any().meta({ description: 'The S3 reference of an email message.' }),
    ),
  })
  .meta({
    description:
      '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
  })

export type RawMessageContent = z.infer<typeof RawMessageContentSchema>

export const PutRawMessageContentRequestSchema = z.object({
  content: z.intersection(
    RawMessageContentSchema,
    z
      .any()
      .meta({ description: 'Describes the raw message content of the updated email message.' }),
  ),
})

export type PutRawMessageContentRequest = z.infer<typeof PutRawMessageContentRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getMessagesMessageIdHandler = defineHandler({
  param: z.object({
    messageId: z
      .string()
      .regex(/[a-z0-9\-]*/)
      .min(1)
      .max(120),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRawMessageContentResponseSchema,
})

export const postMessagesMessageIdHandler = defineHandler({
  param: z.object({
    messageId: z
      .string()
      .regex(/[a-z0-9\-]*/)
      .min(1)
      .max(120),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    content: z
      .object({
        s3Reference: z
          .intersection(
            S3ReferenceSchema,
            z.any().meta({ description: 'The S3 reference of an email message.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
      }),
  }),
  response: PutRawMessageContentResponseSchema,
})
