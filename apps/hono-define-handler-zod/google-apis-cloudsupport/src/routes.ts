import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActorSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
      })
      .exactOptional(),
    googleSupport: z
      .boolean()
      .meta({
        description: 'Output only. Whether the actor is a Google support actor.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing information about the effective user and authenticated principal responsible for an action.',
  })

export type Actor = z.infer<typeof ActorSchema>

export const AttachmentSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the attachment was created.',
        readOnly: true,
      })
      .exactOptional(),
    creator: ActorSchema.meta({
      description:
        'Output only. The user who uploaded the attachment. Note, the name and email will be obfuscated if the attachment was uploaded by Google support.',
      readOnly: true,
    }).exactOptional(),
    filename: z
      .string()
      .meta({ description: 'The filename of the attachment (e.g. `"graph.jpg"`).' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description: 'Output only. The MIME type of the attachment (e.g. text/plain).',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name of the attachment.', readOnly: true })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. The size of the attachment in bytes.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents a file attached to a support case.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const Blobstore2InfoSchema = z
  .object({
    blobGeneration: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    blobId: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    downloadReadHandle: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    readToken: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    uploadMetadataContainer: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type Blobstore2Info = z.infer<typeof Blobstore2InfoSchema>

export const CaseClassificationSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name of the classification.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A classification object with a product type and value.' })

export type CaseClassification = z.infer<typeof CaseClassificationSchema>

export const CaseSchema = z
  .object({
    classification: CaseClassificationSchema.meta({
      description: 'The issue classification applicable to this case.',
    }).exactOptional(),
    contactEmail: z
      .string()
      .meta({
        description:
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this case was created.', readOnly: true })
      .exactOptional(),
    creator: ActorSchema.meta({
      description:
        'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'A broad description of the issue.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The short summary of the issue reported in this case.' })
      .exactOptional(),
    escalated: z
      .boolean()
      .meta({ description: 'Whether the case is currently escalated.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The resource name for the case.' }).exactOptional(),
    priority: z
      .enum(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4'])
      .meta({ description: 'The priority of this case. If this is set, do not set severity.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4'])
      .meta({ description: 'REMOVED. The severity of this case. Use priority instead.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'NEW',
        'IN_PROGRESS_GOOGLE_SUPPORT',
        'ACTION_REQUIRED',
        'SOLUTION_PROVIDED',
        'CLOSED',
      ])
      .meta({ description: 'Output only. The current status of the support case.', readOnly: true })
      .exactOptional(),
    subscriberEmailAddresses: z
      .array(z.string())
      .meta({ description: 'The email addresses to receive updates on this case.' })
      .exactOptional(),
    testCase: z
      .boolean()
      .meta({
        description:
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this case was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A support case.' })

export type Case = z.infer<typeof CaseSchema>

export const CloseCaseRequestSchema = z
  .object({})
  .meta({ description: 'The request message for the CloseCase endpoint.' })

export type CloseCaseRequest = z.infer<typeof CloseCaseRequestSchema>

export const CommentSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when this comment was created.', readOnly: true })
      .exactOptional(),
    creator: ActorSchema.meta({
      description: 'Output only. The user or Google Support agent created this comment.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The resource name for the comment.', readOnly: true })
      .exactOptional(),
    plainTextBody: z
      .string()
      .meta({
        description:
          'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A comment associated with a support case.' })

export type Comment = z.infer<typeof CommentSchema>

export const ObjectIdSchema = z
  .object({
    bucketName: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    generation: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectName: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type ObjectId = z.infer<typeof ObjectIdSchema>

export const CompositeMediaSchema = z
  .object({
    blobRef: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    blobstore2Info: Blobstore2InfoSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    crc32cHash: z
      .uint32()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    inline: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    length: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    md5Hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectId: ObjectIdSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    referenceType: z
      .enum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'])
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    sha1Hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type CompositeMedia = z.infer<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = z
  .object({
    bestGuess: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    fromBytes: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    fromFileName: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    fromHeader: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    fromUrlPath: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type ContentTypeInfo = z.infer<typeof ContentTypeInfoSchema>

export const CreateAttachmentRequestSchema = z
  .object({
    attachment: AttachmentSchema.meta({
      description: 'Required. The attachment to be created.',
    }).exactOptional(),
  })
  .meta({ description: 'The request message for the CreateAttachment endpoint.' })

export type CreateAttachmentRequest = z.infer<typeof CreateAttachmentRequestSchema>

export const DiffChecksumsResponseSchema = z
  .object({
    checksumsLocation: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    chunkSizeBytes: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectLocation: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    objectSizeBytes: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DiffChecksumsResponse = z.infer<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = z
  .object({
    objectLocation: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DiffDownloadResponse = z.infer<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = z
  .object({
    checksumsInfo: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    objectInfo: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    objectVersion: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DiffUploadRequest = z.infer<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = z
  .object({
    objectVersion: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    originalObject: CompositeMediaSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DiffUploadResponse = z.infer<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = z
  .object({
    objectSizeBytes: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DiffVersionResponse = z.infer<typeof DiffVersionResponseSchema>

export const DownloadParametersSchema = z
  .object({
    allowGzipCompression: z
      .boolean()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    ignoreRange: z
      .boolean()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type DownloadParameters = z.infer<typeof DownloadParametersSchema>

export const EscalationSchema = z
  .object({
    justification: z
      .string()
      .meta({
        description:
          'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
      })
      .exactOptional(),
    reason: z
      .enum(['REASON_UNSPECIFIED', 'RESOLUTION_TIME', 'TECHNICAL_EXPERTISE', 'BUSINESS_IMPACT'])
      .meta({ description: 'Required. The reason why the Case is being escalated.' })
      .exactOptional(),
  })
  .meta({ description: 'An escalation of a support case.' })

export type Escalation = z.infer<typeof EscalationSchema>

export const EscalateCaseRequestSchema = z
  .object({
    escalation: EscalationSchema.meta({
      description: 'The escalation object to be sent with the escalation request.',
    }).exactOptional(),
  })
  .meta({ description: 'The request message for the EscalateCase endpoint.' })

export type EscalateCaseRequest = z.infer<typeof EscalateCaseRequestSchema>

export const ListAttachmentsResponseSchema = z
  .object({
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'The list of attachments associated with the given case.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ListAttachments endpoint.' })

export type ListAttachmentsResponse = z.infer<typeof ListAttachmentsResponseSchema>

export const ListCasesResponseSchema = z
  .object({
    cases: z
      .array(CaseSchema)
      .meta({
        description:
          'The list of cases associated with the cloud resource, after any filters have been applied.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ListCases endpoint.' })

export type ListCasesResponse = z.infer<typeof ListCasesResponseSchema>

export const ListCommentsResponseSchema = z
  .object({
    comments: z
      .array(CommentSchema)
      .meta({ description: 'The list of Comments associated with the given Case.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the ListComments endpoint.' })

export type ListCommentsResponse = z.infer<typeof ListCommentsResponseSchema>

export const MediaSchema = z
  .object({
    algorithm: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    bigstoreObjectRef: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    blobRef: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    blobstore2Info: Blobstore2InfoSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    compositeMedia: z
      .array(CompositeMediaSchema)
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    contentType: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    contentTypeInfo: ContentTypeInfoSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    crc32cHash: z
      .uint32()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    diffChecksumsResponse: DiffChecksumsResponseSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    diffDownloadResponse: DiffDownloadResponseSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    diffUploadRequest: DiffUploadRequestSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    diffUploadResponse: DiffUploadResponseSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    diffVersionResponse: DiffVersionResponseSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    downloadParameters: DownloadParametersSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    filename: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    hashVerified: z
      .boolean()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    inline: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    isPotentialRetry: z
      .boolean()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    length: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    md5Hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    mediaId: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    objectId: ObjectIdSchema.meta({
      description: '# gdata.* are outside protos with mising documentation',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    referenceType: z
      .enum([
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
      ])
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    sha1Hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    sha256Hash: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: '# gdata.* are outside protos with mising documentation' })
      .exactOptional(),
  })
  .meta({ description: '# gdata.* are outside protos with mising documentation' })

export type Media = z.infer<typeof MediaSchema>

export const SearchCaseClassificationsResponseSchema = z
  .object({
    caseClassifications: z
      .array(CaseClassificationSchema)
      .meta({ description: 'The classifications retrieved.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for SearchCaseClassifications endpoint.' })

export type SearchCaseClassificationsResponse = z.infer<
  typeof SearchCaseClassificationsResponseSchema
>

export const SearchCasesResponseSchema = z
  .object({
    cases: z
      .array(CaseSchema)
      .meta({
        description:
          'The list of Case associated with the cloud resource, after any filters have been applied.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for the SearchCases endpoint.' })

export type SearchCasesResponse = z.infer<typeof SearchCasesResponseSchema>

export const WorkflowOperationMetadataSchema = z
  .object({
    namespace: z
      .string()
      .meta({
        description:
          'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
      })
      .exactOptional(),
    operationAction: z
      .enum([
        'OPERATION_ACTION_UNSPECIFIED',
        'CREATE_SUPPORT_ACCOUNT',
        'UPDATE_SUPPORT_ACCOUNT',
        'PURCHASE_SUPPORT_ACCOUNT',
      ])
      .meta({ description: 'The type of action the operation is classified as.' })
      .exactOptional(),
    workflowOperationType: z
      .enum(['UNKNOWN_OPERATION_TYPE', 'WORKFLOWS_V1', 'WORKFLOWS_V2'])
      .meta({ description: 'Which version of the workflow service this operation came from.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the operation. Used to lookup the current status.' })

export type WorkflowOperationMetadata = z.infer<typeof WorkflowOperationMetadataSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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

export const getV2betaCaseClassificationsSearchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SearchCaseClassificationsResponseSchema,
})

export const getV2betaCasesSearchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SearchCasesResponseSchema,
})

export const getV2betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CaseSchema,
})

export const patchV2betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CaseSchema,
  response: CaseSchema,
})

export const postV2betaNameCloseHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CloseCaseRequestSchema,
  response: CaseSchema,
})

export const getV2betaNameDownloadHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MediaSchema,
})

export const postV2betaNameEscalateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EscalateCaseRequestSchema,
  response: CaseSchema,
})

export const getV2betaParentAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAttachmentsResponseSchema,
})

export const postV2betaParentAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AttachmentSchema,
})

export const getV2betaParentCasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCasesResponseSchema,
})

export const postV2betaParentCasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CaseSchema,
  response: CaseSchema,
})

export const getV2betaParentCommentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCommentsResponseSchema,
})

export const postV2betaParentCommentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CommentSchema,
  response: CommentSchema,
})
