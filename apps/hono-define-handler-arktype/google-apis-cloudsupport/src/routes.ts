import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActorSchema = type({
  'displayName?': type('string').describe(
    'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
  ),
  'email?': type('string').describe(
    'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
  ),
  'googleSupport?': type('boolean').describe(
    'Output only. Whether the actor is a Google support actor.',
  ),
}).describe(
  'An object containing information about the effective user and authenticated principal responsible for an action.',
)

export type Actor = typeof ActorSchema.infer

export const AttachmentSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which the attachment was created.',
  ),
  'creator?': ActorSchema.describe(
    'Output only. The user who uploaded the attachment. Note, the name and email will be obfuscated if the attachment was uploaded by Google support.',
  ),
  'filename?': type('string').describe('The filename of the attachment (e.g. `"graph.jpg"`).'),
  'mimeType?': type('string').describe(
    'Output only. The MIME type of the attachment (e.g. text/plain).',
  ),
  'name?': type('string').describe('Output only. The resource name of the attachment.'),
  'sizeBytes?': type('string').describe('Output only. The size of the attachment in bytes.'),
}).describe('Represents a file attached to a support case.')

export type Attachment = typeof AttachmentSchema.infer

export const Blobstore2InfoSchema = type({
  'blobGeneration?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'blobId?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'downloadReadHandle?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'readToken?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'uploadMetadataContainer?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type Blobstore2Info = typeof Blobstore2InfoSchema.infer

export const CaseClassificationSchema = type({
  'displayName?': type('string').describe('The display name of the classification.'),
  'id?': type('string').describe(
    'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
  ),
}).describe('A classification object with a product type and value.')

export type CaseClassification = typeof CaseClassificationSchema.infer

export const CaseSchema = type({
  'classification?': CaseClassificationSchema.describe(
    'The issue classification applicable to this case.',
  ),
  'contactEmail?': type('string').describe(
    "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
  ),
  'createTime?': type('string').describe('Output only. The time this case was created.'),
  'creator?': ActorSchema.describe(
    'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
  ),
  'description?': type('string').describe('A broad description of the issue.'),
  'displayName?': type('string').describe('The short summary of the issue reported in this case.'),
  'escalated?': type('boolean').describe('Whether the case is currently escalated.'),
  'languageCode?': type('string').describe(
    'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
  ),
  'name?': type('string').describe('The resource name for the case.'),
  'priority?': type("'PRIORITY_UNSPECIFIED' | 'P0' | 'P1' | 'P2' | 'P3' | 'P4'").describe(
    'The priority of this case. If this is set, do not set severity.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'S0' | 'S1' | 'S2' | 'S3' | 'S4'").describe(
    'REMOVED. The severity of this case. Use priority instead.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'NEW' | 'IN_PROGRESS_GOOGLE_SUPPORT' | 'ACTION_REQUIRED' | 'SOLUTION_PROVIDED' | 'CLOSED'",
  ).describe('Output only. The current status of the support case.'),
  'subscriberEmailAddresses?': type('string[]').describe(
    'The email addresses to receive updates on this case.',
  ),
  'testCase?': type('boolean').describe(
    'Whether this case was created for internal API testing and should not be acted on by the support team.',
  ),
  'timeZone?': type('string').describe(
    'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
  ),
  'updateTime?': type('string').describe('Output only. The time this case was last updated.'),
}).describe('A support case.')

export type Case = typeof CaseSchema.infer

export const CloseCaseRequestSchema = type({}).describe(
  'The request message for the CloseCase endpoint.',
)

export type CloseCaseRequest = typeof CloseCaseRequestSchema.infer

export const CommentSchema = type({
  'body?': type('string').describe(
    'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
  ),
  'createTime?': type('string').describe('Output only. The time when this comment was created.'),
  'creator?': ActorSchema.describe(
    'Output only. The user or Google Support agent created this comment.',
  ),
  'name?': type('string').describe('Output only. The resource name for the comment.'),
  'plainTextBody?': type('string').describe(
    'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
  ),
}).describe('A comment associated with a support case.')

export type Comment = typeof CommentSchema.infer

export const ObjectIdSchema = type({
  'bucketName?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'generation?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'objectName?': type('string').describe('# gdata.* are outside protos with mising documentation'),
}).describe('# gdata.* are outside protos with mising documentation')

export type ObjectId = typeof ObjectIdSchema.infer

export const CompositeMediaSchema = type({
  'blobRef?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'blobstore2Info?': Blobstore2InfoSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'cosmoBinaryReference?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'inline?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'length?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'md5Hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'objectId?': ObjectIdSchema.describe('# gdata.* are outside protos with mising documentation'),
  'path?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'BIGSTORE_REF' | 'COSMO_BINARY_REFERENCE'",
  ).describe('# gdata.* are outside protos with mising documentation'),
  'sha1Hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
}).describe('# gdata.* are outside protos with mising documentation')

export type CompositeMedia = typeof CompositeMediaSchema.infer

export const ContentTypeInfoSchema = type({
  'bestGuess?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'fromBytes?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'fromFileName?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'fromHeader?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'fromUrlPath?': type('string').describe('# gdata.* are outside protos with mising documentation'),
}).describe('# gdata.* are outside protos with mising documentation')

export type ContentTypeInfo = typeof ContentTypeInfoSchema.infer

export const CreateAttachmentRequestSchema = type({
  'attachment?': AttachmentSchema.describe('Required. The attachment to be created.'),
}).describe('The request message for the CreateAttachment endpoint.')

export type CreateAttachmentRequest = typeof CreateAttachmentRequestSchema.infer

export const DiffChecksumsResponseSchema = type({
  'checksumsLocation?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'chunkSizeBytes?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectLocation?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectSizeBytes?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectVersion?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DiffChecksumsResponse = typeof DiffChecksumsResponseSchema.infer

export const DiffDownloadResponseSchema = type({
  'objectLocation?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DiffDownloadResponse = typeof DiffDownloadResponseSchema.infer

export const DiffUploadRequestSchema = type({
  'checksumsInfo?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectInfo?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectVersion?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DiffUploadRequest = typeof DiffUploadRequestSchema.infer

export const DiffUploadResponseSchema = type({
  'objectVersion?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'originalObject?': CompositeMediaSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DiffUploadResponse = typeof DiffUploadResponseSchema.infer

export const DiffVersionResponseSchema = type({
  'objectSizeBytes?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'objectVersion?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DiffVersionResponse = typeof DiffVersionResponseSchema.infer

export const DownloadParametersSchema = type({
  'allowGzipCompression?': type('boolean').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'ignoreRange?': type('boolean').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
}).describe('# gdata.* are outside protos with mising documentation')

export type DownloadParameters = typeof DownloadParametersSchema.infer

export const EscalationSchema = type({
  'justification?': type('string').describe(
    'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
  ),
  'reason?': type(
    "'REASON_UNSPECIFIED' | 'RESOLUTION_TIME' | 'TECHNICAL_EXPERTISE' | 'BUSINESS_IMPACT'",
  ).describe('Required. The reason why the Case is being escalated.'),
}).describe('An escalation of a support case.')

export type Escalation = typeof EscalationSchema.infer

export const EscalateCaseRequestSchema = type({
  'escalation?': EscalationSchema.describe(
    'The escalation object to be sent with the escalation request.',
  ),
}).describe('The request message for the EscalateCase endpoint.')

export type EscalateCaseRequest = typeof EscalateCaseRequestSchema.infer

export const ListAttachmentsResponseSchema = type({
  'attachments?': type(AttachmentSchema)
    .array()
    .describe('The list of attachments associated with the given case.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
  ),
}).describe('The response message for the ListAttachments endpoint.')

export type ListAttachmentsResponse = typeof ListAttachmentsResponseSchema.infer

export const ListCasesResponseSchema = type({
  'cases?': type(CaseSchema)
    .array()
    .describe(
      'The list of cases associated with the cloud resource, after any filters have been applied.',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
  ),
}).describe('The response message for the ListCases endpoint.')

export type ListCasesResponse = typeof ListCasesResponseSchema.infer

export const ListCommentsResponseSchema = type({
  'comments?': type(CommentSchema)
    .array()
    .describe('The list of Comments associated with the given Case.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
  ),
}).describe('The response message for the ListComments endpoint.')

export type ListCommentsResponse = typeof ListCommentsResponseSchema.infer

export const MediaSchema = type({
  'algorithm?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'bigstoreObjectRef?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'blobRef?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'blobstore2Info?': Blobstore2InfoSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'compositeMedia?': type(CompositeMediaSchema)
    .array()
    .describe('# gdata.* are outside protos with mising documentation'),
  'contentType?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'contentTypeInfo?': ContentTypeInfoSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'cosmoBinaryReference?': type('string').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'diffChecksumsResponse?': DiffChecksumsResponseSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'diffDownloadResponse?': DiffDownloadResponseSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'diffUploadRequest?': DiffUploadRequestSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'diffUploadResponse?': DiffUploadResponseSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'diffVersionResponse?': DiffVersionResponseSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'downloadParameters?': DownloadParametersSchema.describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'filename?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'hashVerified?': type('boolean').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'inline?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'isPotentialRetry?': type('boolean').describe(
    '# gdata.* are outside protos with mising documentation',
  ),
  'length?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'md5Hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'mediaId?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'objectId?': ObjectIdSchema.describe('# gdata.* are outside protos with mising documentation'),
  'path?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'GET_MEDIA' | 'COMPOSITE_MEDIA' | 'BIGSTORE_REF' | 'DIFF_VERSION_RESPONSE' | 'DIFF_CHECKSUMS_RESPONSE' | 'DIFF_DOWNLOAD_RESPONSE' | 'DIFF_UPLOAD_REQUEST' | 'DIFF_UPLOAD_RESPONSE' | 'COSMO_BINARY_REFERENCE' | 'ARBITRARY_BYTES'",
  ).describe('# gdata.* are outside protos with mising documentation'),
  'sha1Hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'sha256Hash?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'timestamp?': type('string').describe('# gdata.* are outside protos with mising documentation'),
  'token?': type('string').describe('# gdata.* are outside protos with mising documentation'),
}).describe('# gdata.* are outside protos with mising documentation')

export type Media = typeof MediaSchema.infer

export const SearchCaseClassificationsResponseSchema = type({
  'caseClassifications?': type(CaseClassificationSchema)
    .array()
    .describe('The classifications retrieved.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
  ),
}).describe('The response message for SearchCaseClassifications endpoint.')

export type SearchCaseClassificationsResponse = typeof SearchCaseClassificationsResponseSchema.infer

export const SearchCasesResponseSchema = type({
  'cases?': type(CaseSchema)
    .array()
    .describe(
      'The list of Case associated with the cloud resource, after any filters have been applied.',
    ),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
  ),
}).describe('The response message for the SearchCases endpoint.')

export type SearchCasesResponse = typeof SearchCasesResponseSchema.infer

export const WorkflowOperationMetadataSchema = type({
  'namespace?': type('string').describe(
    'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
  ),
  'operationAction?': type(
    "'OPERATION_ACTION_UNSPECIFIED' | 'CREATE_SUPPORT_ACCOUNT' | 'UPDATE_SUPPORT_ACCOUNT' | 'PURCHASE_SUPPORT_ACCOUNT'",
  ).describe('The type of action the operation is classified as.'),
  'workflowOperationType?': type(
    "'UNKNOWN_OPERATION_TYPE' | 'WORKFLOWS_V1' | 'WORKFLOWS_V2'",
  ).describe('Which version of the workflow service this operation came from.'),
}).describe('Metadata about the operation. Used to lookup the current status.')

export type WorkflowOperationMetadata = typeof WorkflowOperationMetadataSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchCaseClassificationsResponseSchema['~standard'] },
})

export const getV2betaCasesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchCasesResponseSchema['~standard'] },
})

export const getV2betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CaseSchema['~standard'] },
})

export const patchV2betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': CaseSchema['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const postV2betaNameCloseHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CloseCaseRequestSchema['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const getV2betaNameDownloadHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MediaSchema['~standard'] },
})

export const postV2betaNameEscalateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EscalateCaseRequestSchema['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const getV2betaParentAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAttachmentsResponseSchema['~standard'] },
})

export const postV2betaParentAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getV2betaParentCasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCasesResponseSchema['~standard'] },
})

export const postV2betaParentCasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CaseSchema['~standard'] },
  response: { '~standard': CaseSchema['~standard'] },
})

export const getV2betaParentCommentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCommentsResponseSchema['~standard'] },
})

export const postV2betaParentCommentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})
