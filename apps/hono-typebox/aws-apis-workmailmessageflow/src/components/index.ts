import { Type, type Static } from 'typebox'

export const MessageContentBlobSchema = Type.String()

export type MessageContentBlob = Static<typeof MessageContentBlobSchema>

export const GetRawMessageContentResponseSchema = Type.Object({
  messageContent: Type.Intersect([
    MessageContentBlobSchema,
    Type.Any({ description: 'The raw content of the email message, in MIME format.' }),
  ]),
})

export type GetRawMessageContentResponse = Static<typeof GetRawMessageContentResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const PutRawMessageContentResponseSchema = Type.Object({})

export type PutRawMessageContentResponse = Static<typeof PutRawMessageContentResponseSchema>

export const S3BucketIdTypeSchema = Type.String({
  pattern: '^[a-z0-9][a-z0-9\\-]*',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketIdType = Static<typeof S3BucketIdTypeSchema>

export const S3KeyIdTypeSchema = Type.String({
  pattern: '[a-zA-Z0-9\\-/]*',
  minLength: 1,
  maxLength: 1024,
})

export type S3KeyIdType = Static<typeof S3KeyIdTypeSchema>

export const S3VersionTypeSchema = Type.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export type S3VersionType = Static<typeof S3VersionTypeSchema>

export const S3ReferenceSchema = Type.Object(
  {
    bucket: Type.Intersect([
      S3BucketIdTypeSchema,
      Type.Any({ description: 'The S3 bucket name.' }),
    ]),
    key: Type.Intersect([S3KeyIdTypeSchema, Type.Any({ description: 'The S3 key object name.' })]),
    objectVersion: Type.Optional(
      Type.Intersect([
        S3VersionTypeSchema,
        Type.Any({
          description:
            'If you enable versioning for the bucket, you can specify the object version.',
        }),
      ]),
    ),
  },
  {
    description:
      '<p>Amazon S3 object representing the updated message content, in MIME format.</p> <note> <p>The region for the S3 bucket containing the S3 object must match the region used for WorkMail operations. Also, for WorkMail to process an S3 object, it must have permission to access that object. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> </note>',
  },
)

export type S3Reference = Static<typeof S3ReferenceSchema>

export const InvalidContentLocationSchema = Type.Any()

export type InvalidContentLocation = Static<typeof InvalidContentLocationSchema>

export const MessageRejectedSchema = Type.Any()

export type MessageRejected = Static<typeof MessageRejectedSchema>

export const MessageFrozenSchema = Type.Any()

export type MessageFrozen = Static<typeof MessageFrozenSchema>

export const MessageIdTypeSchema = Type.String({
  pattern: '[a-z0-9\\-]*',
  minLength: 1,
  maxLength: 120,
})

export type MessageIdType = Static<typeof MessageIdTypeSchema>

export const GetRawMessageContentRequestSchema = Type.Object({})

export type GetRawMessageContentRequest = Static<typeof GetRawMessageContentRequestSchema>

export const RawMessageContentSchema = Type.Object(
  {
    s3Reference: Type.Intersect([
      S3ReferenceSchema,
      Type.Any({ description: 'The S3 reference of an email message.' }),
    ]),
  },
  {
    description:
      '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
  },
)

export type RawMessageContent = Static<typeof RawMessageContentSchema>

export const PutRawMessageContentRequestSchema = Type.Object({
  content: Type.Intersect([
    RawMessageContentSchema,
    Type.Any({ description: 'Describes the raw message content of the updated email message.' }),
  ]),
})

export type PutRawMessageContentRequest = Static<typeof PutRawMessageContentRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
