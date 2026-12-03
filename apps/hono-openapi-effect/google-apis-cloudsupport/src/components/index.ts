import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ActorSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
    }),
  ),
  googleSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the actor is a Google support actor.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'An object containing information about the effective user and authenticated principal responsible for an action.',
  })
  .annotate({ identifier: 'Actor' })

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const AttachmentSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the attachment was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    ActorSchema.annotate({
      description:
        'Output only. The user who uploaded the attachment. Note, the name and email will be obfuscated if the attachment was uploaded by Google support.',
      readOnly: true,
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filename of the attachment (e.g. `"graph.jpg"`).' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The MIME type of the attachment (e.g. text/plain).',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name of the attachment.',
      readOnly: true,
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The size of the attachment in bytes.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents a file attached to a support case.' })
  .annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const Blobstore2InfoSchema = Schema.Struct({
  blobGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  blobId: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  downloadReadHandle: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  readToken: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  uploadMetadataContainer: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'Blobstore2Info' })

export type Blobstore2Info = Schema.Schema.Type<typeof Blobstore2InfoSchema>

export const CaseClassificationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the classification.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
    }),
  ),
})
  .annotate({ description: 'A classification object with a product type and value.' })
  .annotate({ identifier: 'CaseClassification' })

export type CaseClassification = Schema.Schema.Type<typeof CaseClassificationSchema>

export const CaseSchema = Schema.Struct({
  classification: Schema.optionalKey(
    CaseClassificationSchema.annotate({
      description: 'The issue classification applicable to this case.',
    }),
  ),
  contactEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this case was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    ActorSchema.annotate({
      description:
        'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A broad description of the issue.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The short summary of the issue reported in this case.',
    }),
  ),
  escalated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the case is currently escalated.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource name for the case.' }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4']).annotate({
      description: 'The priority of this case. If this is set, do not set severity.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4']).annotate({
      description: 'REMOVED. The severity of this case. Use priority instead.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'NEW',
      'IN_PROGRESS_GOOGLE_SUPPORT',
      'ACTION_REQUIRED',
      'SOLUTION_PROVIDED',
      'CLOSED',
    ]).annotate({
      description: 'Output only. The current status of the support case.',
      readOnly: true,
    }),
  ),
  subscriberEmailAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The email addresses to receive updates on this case.',
    }),
  ),
  testCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this case was created for internal API testing and should not be acted on by the support team.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this case was last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A support case.' })
  .annotate({ identifier: 'Case' })

export type Case = Schema.Schema.Type<typeof CaseSchema>

export const CloseCaseRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request message for the CloseCase endpoint.' })
  .annotate({ identifier: 'CloseCaseRequest' })

export type CloseCaseRequest = Schema.Schema.Type<typeof CloseCaseRequestSchema>

export const CommentSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when this comment was created.',
      readOnly: true,
    }),
  ),
  creator: Schema.optionalKey(
    ActorSchema.annotate({
      description: 'Output only. The user or Google Support agent created this comment.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The resource name for the comment.',
      readOnly: true,
    }),
  ),
  plainTextBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A comment associated with a support case.' })
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const ObjectIdSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectName: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'ObjectId' })

export type ObjectId = Schema.Schema.Type<typeof ObjectIdSchema>

export const CompositeMediaSchema = Schema.Struct({
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    Blobstore2InfoSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  length: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  md5Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectId: Schema.optionalKey(
    ObjectIdSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  referenceType: Schema.optionalKey(
    Schema.Literals([
      'PATH',
      'BLOB_REF',
      'INLINE',
      'BIGSTORE_REF',
      'COSMO_BINARY_REFERENCE',
    ]).annotate({ description: '# gdata.* are outside protos with mising documentation' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'CompositeMedia' })

export type CompositeMedia = Schema.Schema.Type<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  fromBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  fromFileName: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  fromHeader: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  fromUrlPath: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'ContentTypeInfo' })

export type ContentTypeInfo = Schema.Schema.Type<typeof ContentTypeInfoSchema>

export const CreateAttachmentRequestSchema = Schema.Struct({
  attachment: Schema.optionalKey(
    AttachmentSchema.annotate({ description: 'Required. The attachment to be created.' }),
  ),
})
  .annotate({ description: 'The request message for the CreateAttachment endpoint.' })
  .annotate({ identifier: 'CreateAttachmentRequest' })

export type CreateAttachmentRequest = Schema.Schema.Type<typeof CreateAttachmentRequestSchema>

export const DiffChecksumsResponseSchema = Schema.Struct({
  checksumsLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  chunkSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DiffChecksumsResponse' })

export type DiffChecksumsResponse = Schema.Schema.Type<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = Schema.Struct({
  objectLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DiffDownloadResponse' })

export type DiffDownloadResponse = Schema.Schema.Type<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = Schema.Struct({
  checksumsInfo: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectInfo: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DiffUploadRequest' })

export type DiffUploadRequest = Schema.Schema.Type<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = Schema.Struct({
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  originalObject: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DiffUploadResponse' })

export type DiffUploadResponse = Schema.Schema.Type<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = Schema.Struct({
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DiffVersionResponse' })

export type DiffVersionResponse = Schema.Schema.Type<typeof DiffVersionResponseSchema>

export const DownloadParametersSchema = Schema.Struct({
  allowGzipCompression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  ignoreRange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'DownloadParameters' })

export type DownloadParameters = Schema.Schema.Type<typeof DownloadParametersSchema>

export const EscalationSchema = Schema.Struct({
  justification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
      'REASON_UNSPECIFIED',
      'RESOLUTION_TIME',
      'TECHNICAL_EXPERTISE',
      'BUSINESS_IMPACT',
    ]).annotate({ description: 'Required. The reason why the Case is being escalated.' }),
  ),
})
  .annotate({ description: 'An escalation of a support case.' })
  .annotate({ identifier: 'Escalation' })

export type Escalation = Schema.Schema.Type<typeof EscalationSchema>

export const EscalateCaseRequestSchema = Schema.Struct({
  escalation: Schema.optionalKey(
    EscalationSchema.annotate({
      description: 'The escalation object to be sent with the escalation request.',
    }),
  ),
})
  .annotate({ description: 'The request message for the EscalateCase endpoint.' })
  .annotate({ identifier: 'EscalateCaseRequest' })

export type EscalateCaseRequest = Schema.Schema.Type<typeof EscalateCaseRequestSchema>

export const ListAttachmentsResponseSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'The list of attachments associated with the given case.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
    }),
  ),
})
  .annotate({ description: 'The response message for the ListAttachments endpoint.' })
  .annotate({ identifier: 'ListAttachmentsResponse' })

export type ListAttachmentsResponse = Schema.Schema.Type<typeof ListAttachmentsResponseSchema>

export const ListCasesResponseSchema = Schema.Struct({
  cases: Schema.optionalKey(
    Schema.Array(CaseSchema).annotate({
      description:
        'The list of cases associated with the cloud resource, after any filters have been applied.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
    }),
  ),
})
  .annotate({ description: 'The response message for the ListCases endpoint.' })
  .annotate({ identifier: 'ListCasesResponse' })

export type ListCasesResponse = Schema.Schema.Type<typeof ListCasesResponseSchema>

export const ListCommentsResponseSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({
      description: 'The list of Comments associated with the given Case.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
    }),
  ),
})
  .annotate({ description: 'The response message for the ListComments endpoint.' })
  .annotate({ identifier: 'ListCommentsResponse' })

export type ListCommentsResponse = Schema.Schema.Type<typeof ListCommentsResponseSchema>

export const MediaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  bigstoreObjectRef: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    Blobstore2InfoSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  compositeMedia: Schema.optionalKey(
    Schema.Array(CompositeMediaSchema).annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  contentTypeInfo: Schema.optionalKey(
    ContentTypeInfoSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  diffChecksumsResponse: Schema.optionalKey(
    DiffChecksumsResponseSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  diffDownloadResponse: Schema.optionalKey(
    DiffDownloadResponseSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  diffUploadRequest: Schema.optionalKey(
    DiffUploadRequestSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  diffUploadResponse: Schema.optionalKey(
    DiffUploadResponseSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  diffVersionResponse: Schema.optionalKey(
    DiffVersionResponseSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  downloadParameters: Schema.optionalKey(
    DownloadParametersSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  hashVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  isPotentialRetry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  length: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  md5Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  mediaId: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  objectId: Schema.optionalKey(
    ObjectIdSchema.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  referenceType: Schema.optionalKey(
    Schema.Literals([
      'PATH',
      'BLOB_REF',
      'INLINE',
      'GET_MEDIA',
      'COMPOSITE_MEDIA',
      'BIGSTORE_REF',
      'DIFF_VERSION_RESPONSE',
      'DIFF_CHECKSUMS_RESPONSE',
      'DIFF_DOWNLOAD_RESPONSE',
      'DIFF_UPLOAD_REQUEST',
      'DIFF_UPLOAD_RESPONSE',
      'COSMO_BINARY_REFERENCE',
      'ARBITRARY_BYTES',
    ]).annotate({ description: '# gdata.* are outside protos with mising documentation' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  sha256Hash: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: '# gdata.* are outside protos with mising documentation',
    }),
  ),
})
  .annotate({ description: '# gdata.* are outside protos with mising documentation' })
  .annotate({ identifier: 'Media' })

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const SearchCaseClassificationsResponseSchema = Schema.Struct({
  caseClassifications: Schema.optionalKey(
    Schema.Array(CaseClassificationSchema).annotate({
      description: 'The classifications retrieved.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
    }),
  ),
})
  .annotate({ description: 'The response message for SearchCaseClassifications endpoint.' })
  .annotate({ identifier: 'SearchCaseClassificationsResponse' })

export type SearchCaseClassificationsResponse = Schema.Schema.Type<
  typeof SearchCaseClassificationsResponseSchema
>

export const SearchCasesResponseSchema = Schema.Struct({
  cases: Schema.optionalKey(
    Schema.Array(CaseSchema).annotate({
      description:
        'The list of Case associated with the cloud resource, after any filters have been applied.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
    }),
  ),
})
  .annotate({ description: 'The response message for the SearchCases endpoint.' })
  .annotate({ identifier: 'SearchCasesResponse' })

export type SearchCasesResponse = Schema.Schema.Type<typeof SearchCasesResponseSchema>

export const WorkflowOperationMetadataSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
    }),
  ),
  operationAction: Schema.optionalKey(
    Schema.Literals([
      'OPERATION_ACTION_UNSPECIFIED',
      'CREATE_SUPPORT_ACCOUNT',
      'UPDATE_SUPPORT_ACCOUNT',
      'PURCHASE_SUPPORT_ACCOUNT',
    ]).annotate({ description: 'The type of action the operation is classified as.' }),
  ),
  workflowOperationType: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_OPERATION_TYPE', 'WORKFLOWS_V1', 'WORKFLOWS_V2']).annotate({
      description: 'Which version of the workflow service this operation came from.',
    }),
  ),
})
  .annotate({ description: 'Metadata about the operation. Used to lookup the current status.' })
  .annotate({ identifier: 'WorkflowOperationMetadata' })

export type WorkflowOperationMetadata = Schema.Schema.Type<typeof WorkflowOperationMetadataSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
