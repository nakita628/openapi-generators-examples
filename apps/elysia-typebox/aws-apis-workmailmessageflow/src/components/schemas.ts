import { t } from 'elysia'

export const MessageContentBlobSchema = t.String()

export const GetRawMessageContentResponseSchema = t.Object({
  messageContent: t.Intersect([MessageContentBlobSchema, t.Unknown()]),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const PutRawMessageContentResponseSchema = t.Object({})

export const S3BucketIdTypeSchema = t.String({
  pattern: '^[a-z0-9][a-z0-9\\-]*',
  minLength: 3,
  maxLength: 63,
})

export const S3KeyIdTypeSchema = t.String({
  pattern: '[a-zA-Z0-9\\-/]*',
  minLength: 1,
  maxLength: 1024,
})

export const S3VersionTypeSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const S3ReferenceSchema = t.Object(
  {
    bucket: t.Intersect([S3BucketIdTypeSchema, t.Unknown()]),
    key: t.Intersect([S3KeyIdTypeSchema, t.Unknown()]),
    objectVersion: t.Optional(t.Intersect([S3VersionTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Amazon S3 object representing the updated message content, in MIME format.</p> <note> <p>The region for the S3 bucket containing the S3 object must match the region used for WorkMail operations. Also, for WorkMail to process an S3 object, it must have permission to access that object. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> </note>',
  },
)

export const InvalidContentLocationSchema = t.Unknown()

export const MessageRejectedSchema = t.Unknown()

export const MessageFrozenSchema = t.Unknown()

export const MessageIdTypeSchema = t.String({
  pattern: '[a-z0-9\\-]*',
  minLength: 1,
  maxLength: 120,
})

export const GetRawMessageContentRequestSchema = t.Object(
  {},
  { title: 'GetRawMessageContentRequest' },
)

export const RawMessageContentSchema = t.Object(
  { s3Reference: t.Intersect([S3ReferenceSchema, t.Unknown()]) },
  {
    description:
      '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
  },
)

export const PutRawMessageContentRequestSchema = t.Object(
  { content: t.Intersect([RawMessageContentSchema, t.Unknown()]) },
  { title: 'PutRawMessageContentRequest' },
)
