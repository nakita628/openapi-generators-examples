import { t } from 'elysia'

export const ActorSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
      }),
    ),
    googleSupport: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the actor is a Google support actor.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An object containing information about the effective user and authenticated principal responsible for an action.',
  },
)

export const AttachmentSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the attachment was created.',
        readOnly: true,
      }),
    ),
    creator: t.ReadonlyOptional(ActorSchema),
    filename: t.Optional(
      t.String({ description: 'The filename of the attachment (e.g. `"graph.jpg"`).' }),
    ),
    mimeType: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The MIME type of the attachment (e.g. text/plain).',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The resource name of the attachment.',
        readOnly: true,
      }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The size of the attachment in bytes.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents a file attached to a support case.' },
)

export const Blobstore2InfoSchema = t.Object(
  {
    blobGeneration: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    blobId: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    downloadReadHandle: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    readToken: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    uploadMetadataContainer: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const CaseClassificationSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the classification.' })),
    id: t.Optional(
      t.String({
        description:
          'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
      }),
    ),
  },
  { description: 'A classification object with a product type and value.' },
)

export const CaseSchema = t.Object(
  {
    classification: t.Optional(CaseClassificationSchema),
    contactEmail: t.Optional(
      t.String({
        description:
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time this case was created.', readOnly: true }),
    ),
    creator: t.Optional(ActorSchema),
    description: t.Optional(t.String({ description: 'A broad description of the issue.' })),
    displayName: t.Optional(
      t.String({ description: 'The short summary of the issue reported in this case.' }),
    ),
    escalated: t.Optional(t.Boolean({ description: 'Whether the case is currently escalated.' })),
    languageCode: t.Optional(
      t.String({
        description:
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
      }),
    ),
    name: t.Optional(t.String({ description: 'The resource name for the case.' })),
    priority: t.Optional(
      t.UnionEnum(['PRIORITY_UNSPECIFIED', 'P0', 'P1', 'P2', 'P3', 'P4'], {
        description: 'The priority of this case. If this is set, do not set severity.',
        default: undefined,
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'S0', 'S1', 'S2', 'S3', 'S4'], {
        description: 'REMOVED. The severity of this case. Use priority instead.',
        default: undefined,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'NEW',
          'IN_PROGRESS_GOOGLE_SUPPORT',
          'ACTION_REQUIRED',
          'SOLUTION_PROVIDED',
          'CLOSED',
        ],
        {
          description: 'Output only. The current status of the support case.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    subscriberEmailAddresses: t.Optional(
      t.Array(t.String(), { description: 'The email addresses to receive updates on this case.' }),
    ),
    testCase: t.Optional(
      t.Boolean({
        description:
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time this case was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A support case.' },
)

export const CloseCaseRequestSchema = t.Object(
  {},
  { description: 'The request message for the CloseCase endpoint.' },
)

export const CommentSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        description:
          'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when this comment was created.',
        readOnly: true,
      }),
    ),
    creator: t.ReadonlyOptional(ActorSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The resource name for the comment.', readOnly: true }),
    ),
    plainTextBody: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A comment associated with a support case.' },
)

export const ObjectIdSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    generation: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectName: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const CompositeMediaSchema = t.Object(
  {
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    blobstore2Info: t.Optional(Blobstore2InfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    inline: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    length: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    md5Hash: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    objectId: t.Optional(ObjectIdSchema),
    path: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    referenceType: t.Optional(
      t.UnionEnum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'], {
        description: '# gdata.* are outside protos with mising documentation',
        default: undefined,
      }),
    ),
    sha1Hash: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const ContentTypeInfoSchema = t.Object(
  {
    bestGuess: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromBytes: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromFileName: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromHeader: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromUrlPath: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const CreateAttachmentRequestSchema = t.Object(
  { attachment: t.Optional(AttachmentSchema) },
  { description: 'The request message for the CreateAttachment endpoint.' },
)

export const DiffChecksumsResponseSchema = t.Object(
  {
    checksumsLocation: t.Optional(CompositeMediaSchema),
    chunkSizeBytes: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectLocation: t.Optional(CompositeMediaSchema),
    objectSizeBytes: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectVersion: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const DiffDownloadResponseSchema = t.Object(
  { objectLocation: t.Optional(CompositeMediaSchema) },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const DiffUploadRequestSchema = t.Object(
  {
    checksumsInfo: t.Optional(CompositeMediaSchema),
    objectInfo: t.Optional(CompositeMediaSchema),
    objectVersion: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const DiffUploadResponseSchema = t.Object(
  {
    objectVersion: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    originalObject: t.Optional(CompositeMediaSchema),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const DiffVersionResponseSchema = t.Object(
  {
    objectSizeBytes: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectVersion: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const DownloadParametersSchema = t.Object(
  {
    allowGzipCompression: t.Optional(
      t.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    ignoreRange: t.Optional(
      t.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const EscalationSchema = t.Object(
  {
    justification: t.Optional(
      t.String({
        description:
          'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
      }),
    ),
    reason: t.Optional(
      t.UnionEnum(
        ['REASON_UNSPECIFIED', 'RESOLUTION_TIME', 'TECHNICAL_EXPERTISE', 'BUSINESS_IMPACT'],
        {
          description: 'Required. The reason why the Case is being escalated.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'An escalation of a support case.' },
)

export const EscalateCaseRequestSchema = t.Object(
  { escalation: t.Optional(EscalationSchema) },
  { description: 'The request message for the EscalateCase endpoint.' },
)

export const ListAttachmentsResponseSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(AttachmentSchema, {
        description: 'The list of attachments associated with the given case.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { description: 'The response message for the ListAttachments endpoint.' },
)

export const ListCasesResponseSchema = t.Object(
  {
    cases: t.Optional(
      t.Array(CaseSchema, {
        description:
          'The list of cases associated with the cloud resource, after any filters have been applied.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { description: 'The response message for the ListCases endpoint.' },
)

export const ListCommentsResponseSchema = t.Object(
  {
    comments: t.Optional(
      t.Array(CommentSchema, {
        description: 'The list of Comments associated with the given Case.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { description: 'The response message for the ListComments endpoint.' },
)

export const MediaSchema = t.Object(
  {
    algorithm: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    bigstoreObjectRef: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    blobstore2Info: t.Optional(Blobstore2InfoSchema),
    compositeMedia: t.Optional(
      t.Array(CompositeMediaSchema, {
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    contentType: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    contentTypeInfo: t.Optional(ContentTypeInfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    diffChecksumsResponse: t.Optional(DiffChecksumsResponseSchema),
    diffDownloadResponse: t.Optional(DiffDownloadResponseSchema),
    diffUploadRequest: t.Optional(DiffUploadRequestSchema),
    diffUploadResponse: t.Optional(DiffUploadResponseSchema),
    diffVersionResponse: t.Optional(DiffVersionResponseSchema),
    downloadParameters: t.Optional(DownloadParametersSchema),
    filename: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    hash: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    hashVerified: t.Optional(
      t.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    inline: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    isPotentialRetry: t.Optional(
      t.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    length: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    md5Hash: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    mediaId: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    objectId: t.Optional(ObjectIdSchema),
    path: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    referenceType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: '# gdata.* are outside protos with mising documentation',
          default: undefined,
        },
      ),
    ),
    sha1Hash: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    sha256Hash: t.Optional(
      t.String({
        format: 'byte',
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    timestamp: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    token: t.Optional(
      t.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { description: '# gdata.* are outside protos with mising documentation' },
)

export const SearchCaseClassificationsResponseSchema = t.Object(
  {
    caseClassifications: t.Optional(
      t.Array(CaseClassificationSchema, { description: 'The classifications retrieved.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { description: 'The response message for SearchCaseClassifications endpoint.' },
)

export const SearchCasesResponseSchema = t.Object(
  {
    cases: t.Optional(
      t.Array(CaseSchema, {
        description:
          'The list of Case associated with the cloud resource, after any filters have been applied.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { description: 'The response message for the SearchCases endpoint.' },
)

export const WorkflowOperationMetadataSchema = t.Object(
  {
    namespace: t.Optional(
      t.String({
        description:
          'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
      }),
    ),
    operationAction: t.Optional(
      t.UnionEnum(
        [
          'OPERATION_ACTION_UNSPECIFIED',
          'CREATE_SUPPORT_ACCOUNT',
          'UPDATE_SUPPORT_ACCOUNT',
          'PURCHASE_SUPPORT_ACCOUNT',
        ],
        { description: 'The type of action the operation is classified as.', default: undefined },
      ),
    ),
    workflowOperationType: t.Optional(
      t.UnionEnum(['UNKNOWN_OPERATION_TYPE', 'WORKFLOWS_V1', 'WORKFLOWS_V2'], {
        description: 'Which version of the workflow service this operation came from.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata about the operation. Used to lookup the current status.' },
)
