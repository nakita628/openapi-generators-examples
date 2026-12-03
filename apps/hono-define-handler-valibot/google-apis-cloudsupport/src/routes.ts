import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActorSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
        ),
      ),
      googleSupport: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the actor is a Google support actor.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An object containing information about the effective user and authenticated principal responsible for an action.',
  ),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the attachment was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        ActorSchema,
        v.description(
          'Output only. The user who uploaded the attachment. Note, the name and email will be obfuscated if the attachment was uploaded by Google support.',
        ),
        v.metadata({ readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description('The filename of the attachment (e.g. `"graph.jpg"`).'),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description('Output only. The MIME type of the attachment (e.g. text/plain).'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. The size of the attachment in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a file attached to a support case.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const Blobstore2InfoSchema = v.pipe(
  v.partial(
    v.object({
      blobGeneration: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      blobId: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      downloadReadHandle: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      readToken: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      uploadMetadataContainer: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type Blobstore2Info = v.InferOutput<typeof Blobstore2InfoSchema>

export const CaseClassificationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the classification.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
        ),
      ),
    }),
  ),
  v.description('A classification object with a product type and value.'),
)

export type CaseClassification = v.InferOutput<typeof CaseClassificationSchema>

export const CaseSchema = v.pipe(
  v.partial(
    v.object({
      classification: v.pipe(
        CaseClassificationSchema,
        v.description('The issue classification applicable to this case.'),
      ),
      contactEmail: v.pipe(
        v.string(),
        v.description(
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time this case was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        ActorSchema,
        v.description(
          'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
        ),
      ),
      description: v.pipe(v.string(), v.description('A broad description of the issue.')),
      displayName: v.pipe(
        v.string(),
        v.description('The short summary of the issue reported in this case.'),
      ),
      escalated: v.pipe(v.boolean(), v.description('Whether the case is currently escalated.')),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
        ),
      ),
      name: v.pipe(v.string(), v.description('The resource name for the case.')),
      priority: v.pipe(
        v.picklist(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4']),
        v.description('The priority of this case. If this is set, do not set severity.'),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4']),
        v.description('REMOVED. The severity of this case. Use priority instead.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'NEW',
          'IN_PROGRESS_GOOGLE_SUPPORT',
          'ACTION_REQUIRED',
          'SOLUTION_PROVIDED',
          'CLOSED',
        ]),
        v.description('Output only. The current status of the support case.'),
        v.metadata({ readOnly: true }),
      ),
      subscriberEmailAddresses: v.pipe(
        v.array(v.string()),
        v.description('The email addresses to receive updates on this case.'),
      ),
      testCase: v.pipe(
        v.boolean(),
        v.description(
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time this case was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A support case.'),
)

export type Case = v.InferOutput<typeof CaseSchema>

export const CloseCaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for the CloseCase endpoint.'),
)

export type CloseCaseRequest = v.InferOutput<typeof CloseCaseRequestSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description(
          'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when this comment was created.'),
        v.metadata({ readOnly: true }),
      ),
      creator: v.pipe(
        ActorSchema,
        v.description('Output only. The user or Google Support agent created this comment.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The resource name for the comment.'),
        v.metadata({ readOnly: true }),
      ),
      plainTextBody: v.pipe(
        v.string(),
        v.description(
          'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A comment associated with a support case.'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const ObjectIdSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      generation: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectName: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type ObjectId = v.InferOutput<typeof ObjectIdSchema>

export const CompositeMediaSchema = v.pipe(
  v.partial(
    v.object({
      blobRef: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      blobstore2Info: v.pipe(
        Blobstore2InfoSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      inline: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      length: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      md5Hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectId: v.pipe(
        ObjectIdSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      path: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      referenceType: v.pipe(
        v.picklist(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE']),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      sha1Hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type CompositeMedia = v.InferOutput<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      bestGuess: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      fromBytes: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      fromFileName: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      fromHeader: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      fromUrlPath: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type ContentTypeInfo = v.InferOutput<typeof ContentTypeInfoSchema>

export const CreateAttachmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        AttachmentSchema,
        v.description('Required. The attachment to be created.'),
      ),
    }),
  ),
  v.description('The request message for the CreateAttachment endpoint.'),
)

export type CreateAttachmentRequest = v.InferOutput<typeof CreateAttachmentRequestSchema>

export const DiffChecksumsResponseSchema = v.pipe(
  v.partial(
    v.object({
      checksumsLocation: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      chunkSizeBytes: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectLocation: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectSizeBytes: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectVersion: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DiffChecksumsResponse = v.InferOutput<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectLocation: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DiffDownloadResponse = v.InferOutput<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      checksumsInfo: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectInfo: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectVersion: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DiffUploadRequest = v.InferOutput<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectVersion: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      originalObject: v.pipe(
        CompositeMediaSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DiffUploadResponse = v.InferOutput<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectSizeBytes: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectVersion: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DiffVersionResponse = v.InferOutput<typeof DiffVersionResponseSchema>

export const DownloadParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowGzipCompression: v.pipe(
        v.boolean(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      ignoreRange: v.pipe(
        v.boolean(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type DownloadParameters = v.InferOutput<typeof DownloadParametersSchema>

export const EscalationSchema = v.pipe(
  v.partial(
    v.object({
      justification: v.pipe(
        v.string(),
        v.description(
          'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
        ),
      ),
      reason: v.pipe(
        v.picklist([
          'REASON_UNSPECIFIED',
          'RESOLUTION_TIME',
          'TECHNICAL_EXPERTISE',
          'BUSINESS_IMPACT',
        ]),
        v.description('Required. The reason why the Case is being escalated.'),
      ),
    }),
  ),
  v.description('An escalation of a support case.'),
)

export type Escalation = v.InferOutput<typeof EscalationSchema>

export const EscalateCaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      escalation: v.pipe(
        EscalationSchema,
        v.description('The escalation object to be sent with the escalation request.'),
      ),
    }),
  ),
  v.description('The request message for the EscalateCase endpoint.'),
)

export type EscalateCaseRequest = v.InferOutput<typeof EscalateCaseRequestSchema>

export const ListAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(
        v.array(AttachmentSchema),
        v.description('The list of attachments associated with the given case.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
        ),
      ),
    }),
  ),
  v.description('The response message for the ListAttachments endpoint.'),
)

export type ListAttachmentsResponse = v.InferOutput<typeof ListAttachmentsResponseSchema>

export const ListCasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      cases: v.pipe(
        v.array(CaseSchema),
        v.description(
          'The list of cases associated with the cloud resource, after any filters have been applied.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
        ),
      ),
    }),
  ),
  v.description('The response message for the ListCases endpoint.'),
)

export type ListCasesResponse = v.InferOutput<typeof ListCasesResponseSchema>

export const ListCommentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      comments: v.pipe(
        v.array(CommentSchema),
        v.description('The list of Comments associated with the given Case.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
        ),
      ),
    }),
  ),
  v.description('The response message for the ListComments endpoint.'),
)

export type ListCommentsResponse = v.InferOutput<typeof ListCommentsResponseSchema>

export const MediaSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      bigstoreObjectRef: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      blobRef: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      blobstore2Info: v.pipe(
        Blobstore2InfoSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      compositeMedia: v.pipe(
        v.array(CompositeMediaSchema),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      contentType: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      contentTypeInfo: v.pipe(
        ContentTypeInfoSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      diffChecksumsResponse: v.pipe(
        DiffChecksumsResponseSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      diffDownloadResponse: v.pipe(
        DiffDownloadResponseSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      diffUploadRequest: v.pipe(
        DiffUploadRequestSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      diffUploadResponse: v.pipe(
        DiffUploadResponseSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      diffVersionResponse: v.pipe(
        DiffVersionResponseSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      downloadParameters: v.pipe(
        DownloadParametersSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      filename: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      hashVerified: v.pipe(
        v.boolean(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      inline: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      isPotentialRetry: v.pipe(
        v.boolean(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      length: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      md5Hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      mediaId: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      objectId: v.pipe(
        ObjectIdSchema,
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      path: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      referenceType: v.pipe(
        v.picklist([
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
        ]),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      sha1Hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      sha256Hash: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
      token: v.pipe(
        v.string(),
        v.description('# gdata.* are outside protos with mising documentation'),
      ),
    }),
  ),
  v.description('# gdata.* are outside protos with mising documentation'),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const SearchCaseClassificationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      caseClassifications: v.pipe(
        v.array(CaseClassificationSchema),
        v.description('The classifications retrieved.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
        ),
      ),
    }),
  ),
  v.description('The response message for SearchCaseClassifications endpoint.'),
)

export type SearchCaseClassificationsResponse = v.InferOutput<
  typeof SearchCaseClassificationsResponseSchema
>

export const SearchCasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      cases: v.pipe(
        v.array(CaseSchema),
        v.description(
          'The list of Case associated with the cloud resource, after any filters have been applied.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
        ),
      ),
    }),
  ),
  v.description('The response message for the SearchCases endpoint.'),
)

export type SearchCasesResponse = v.InferOutput<typeof SearchCasesResponseSchema>

export const WorkflowOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description(
          'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
        ),
      ),
      operationAction: v.pipe(
        v.picklist([
          'OPERATION_ACTION_UNSPECIFIED',
          'CREATE_SUPPORT_ACCOUNT',
          'UPDATE_SUPPORT_ACCOUNT',
          'PURCHASE_SUPPORT_ACCOUNT',
        ]),
        v.description('The type of action the operation is classified as.'),
      ),
      workflowOperationType: v.pipe(
        v.picklist(['UNKNOWN_OPERATION_TYPE', 'WORKFLOWS_V1', 'WORKFLOWS_V2']),
        v.description('Which version of the workflow service this operation came from.'),
      ),
    }),
  ),
  v.description('Metadata about the operation. Used to lookup the current status.'),
)

export type WorkflowOperationMetadata = v.InferOutput<typeof WorkflowOperationMetadataSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchCaseClassificationsResponseSchema,
})

export const getV2betaCasesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: SearchCasesResponseSchema,
})

export const getV2betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CaseSchema,
})

export const patchV2betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: CaseSchema,
  response: CaseSchema,
})

export const postV2betaNameCloseHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CloseCaseRequestSchema,
  response: CaseSchema,
})

export const getV2betaNameDownloadHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MediaSchema,
})

export const postV2betaNameEscalateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EscalateCaseRequestSchema,
  response: CaseSchema,
})

export const getV2betaParentAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAttachmentsResponseSchema,
})

export const postV2betaParentAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AttachmentSchema,
})

export const getV2betaParentCasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCasesResponseSchema,
})

export const postV2betaParentCasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CaseSchema,
  response: CaseSchema,
})

export const getV2betaParentCommentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCommentsResponseSchema,
})

export const postV2betaParentCommentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CommentSchema,
  response: CommentSchema,
})
