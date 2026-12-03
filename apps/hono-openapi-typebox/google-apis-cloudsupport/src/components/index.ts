import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActorSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The name to display for the actor. If not provided, it is inferred from credentials supplied during case creation. When an email is provided, a display name must also be provided. This will be obfuscated if the user is a Google Support agent.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address of the actor. If not provided, it is inferred from credentials supplied during case creation. If the authenticated principal does not have an email address, one must be provided. When a name is provided, an email must also be provided. This will be obfuscated if the user is a Google Support agent.',
      }),
    ),
    googleSupport: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the actor is a Google support actor.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Actor',
    description:
      'An object containing information about the effective user and authenticated principal responsible for an action.',
  },
)

export type Actor = Static<typeof ActorSchema>

export const AttachmentSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the attachment was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(ActorSchema),
    filename: Type.Optional(
      Type.String({ description: 'The filename of the attachment (e.g. `"graph.jpg"`).' }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description: 'Output only. The MIME type of the attachment (e.g. text/plain).',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name of the attachment.',
        readOnly: true,
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({
        description: 'Output only. The size of the attachment in bytes.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Attachment', description: 'Represents a file attached to a support case.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const Blobstore2InfoSchema = Type.Object(
  {
    blobGeneration: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    blobId: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    downloadReadHandle: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    readToken: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    uploadMetadataContainer: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { ref: 'Blobstore2Info', description: '# gdata.* are outside protos with mising documentation' },
)

export type Blobstore2Info = Static<typeof Blobstore2InfoSchema>

export const CaseClassificationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The display name of the classification.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique ID for a classification. Must be specified for case creation. To retrieve valid classification IDs for case creation, use `caseClassifications.search`.',
      }),
    ),
  },
  {
    ref: 'CaseClassification',
    description: 'A classification object with a product type and value.',
  },
)

export type CaseClassification = Static<typeof CaseClassificationSchema>

export const CaseSchema = Type.Object(
  {
    classification: Type.Optional(CaseClassificationSchema),
    contactEmail: Type.Optional(
      Type.String({
        description:
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this case was created.', readOnly: true }),
    ),
    creator: Type.Optional(ActorSchema),
    description: Type.Optional(Type.String({ description: 'A broad description of the issue.' })),
    displayName: Type.Optional(
      Type.String({ description: 'The short summary of the issue reported in this case.' }),
    ),
    escalated: Type.Optional(
      Type.Boolean({ description: 'Whether the case is currently escalated.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The resource name for the case.' })),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIORITY_UNSPECIFIED'),
          Type.Literal('P0'),
          Type.Literal('P1'),
          Type.Literal('P2'),
          Type.Literal('P3'),
          Type.Literal('P4'),
        ],
        { description: 'The priority of this case. If this is set, do not set severity.' },
      ),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('S0'),
          Type.Literal('S1'),
          Type.Literal('S2'),
          Type.Literal('S3'),
          Type.Literal('S4'),
        ],
        { description: 'REMOVED. The severity of this case. Use priority instead.' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('IN_PROGRESS_GOOGLE_SUPPORT'),
          Type.Literal('ACTION_REQUIRED'),
          Type.Literal('SOLUTION_PROVIDED'),
          Type.Literal('CLOSED'),
        ],
        { description: 'Output only. The current status of the support case.', readOnly: true },
      ),
    ),
    subscriberEmailAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The email addresses to receive updates on this case.',
      }),
    ),
    testCase: Type.Optional(
      Type.Boolean({
        description:
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this case was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Case', description: 'A support case.' },
)

export type Case = Static<typeof CaseSchema>

export const CloseCaseRequestSchema = Type.Object(
  {},
  { ref: 'CloseCaseRequest', description: 'The request message for the CloseCase endpoint.' },
)

export type CloseCaseRequest = Static<typeof CloseCaseRequestSchema>

export const CommentSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description:
          'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when this comment was created.',
        readOnly: true,
      }),
    ),
    creator: Type.Optional(ActorSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The resource name for the comment.',
        readOnly: true,
      }),
    ),
    plainTextBody: Type.Optional(
      Type.String({
        description:
          'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Comment', description: 'A comment associated with a support case.' },
)

export type Comment = Static<typeof CommentSchema>

export const ObjectIdSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    generation: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectName: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { ref: 'ObjectId', description: '# gdata.* are outside protos with mising documentation' },
)

export type ObjectId = Static<typeof ObjectIdSchema>

export const CompositeMediaSchema = Type.Object(
  {
    blobRef: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    blobstore2Info: Type.Optional(Blobstore2InfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    crc32cHash: Type.Optional(
      Type.Integer({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    inline: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    length: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    md5Hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectId: Type.Optional(ObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
        ],
        { description: '# gdata.* are outside protos with mising documentation' },
      ),
    ),
    sha1Hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { ref: 'CompositeMedia', description: '# gdata.* are outside protos with mising documentation' },
)

export type CompositeMedia = Static<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = Type.Object(
  {
    bestGuess: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromBytes: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromFileName: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromHeader: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    fromUrlPath: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { ref: 'ContentTypeInfo', description: '# gdata.* are outside protos with mising documentation' },
)

export type ContentTypeInfo = Static<typeof ContentTypeInfoSchema>

export const CreateAttachmentRequestSchema = Type.Object(
  { attachment: Type.Optional(AttachmentSchema) },
  {
    ref: 'CreateAttachmentRequest',
    description: 'The request message for the CreateAttachment endpoint.',
  },
)

export type CreateAttachmentRequest = Static<typeof CreateAttachmentRequestSchema>

export const DiffChecksumsResponseSchema = Type.Object(
  {
    checksumsLocation: Type.Optional(CompositeMediaSchema),
    chunkSizeBytes: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectLocation: Type.Optional(CompositeMediaSchema),
    objectSizeBytes: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectVersion: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  {
    ref: 'DiffChecksumsResponse',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DiffChecksumsResponse = Static<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = Type.Object(
  { objectLocation: Type.Optional(CompositeMediaSchema) },
  {
    ref: 'DiffDownloadResponse',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DiffDownloadResponse = Static<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = Type.Object(
  {
    checksumsInfo: Type.Optional(CompositeMediaSchema),
    objectInfo: Type.Optional(CompositeMediaSchema),
    objectVersion: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  {
    ref: 'DiffUploadRequest',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DiffUploadRequest = Static<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = Type.Object(
  {
    objectVersion: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    originalObject: Type.Optional(CompositeMediaSchema),
  },
  {
    ref: 'DiffUploadResponse',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DiffUploadResponse = Static<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = Type.Object(
  {
    objectSizeBytes: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectVersion: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  {
    ref: 'DiffVersionResponse',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DiffVersionResponse = Static<typeof DiffVersionResponseSchema>

export const DownloadParametersSchema = Type.Object(
  {
    allowGzipCompression: Type.Optional(
      Type.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    ignoreRange: Type.Optional(
      Type.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  {
    ref: 'DownloadParameters',
    description: '# gdata.* are outside protos with mising documentation',
  },
)

export type DownloadParameters = Static<typeof DownloadParametersSchema>

export const EscalationSchema = Type.Object(
  {
    justification: Type.Optional(
      Type.String({
        description:
          'Required. A free text description to accompany the `reason` field above. Provides additional context on why the case is being escalated.',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REASON_UNSPECIFIED'),
          Type.Literal('RESOLUTION_TIME'),
          Type.Literal('TECHNICAL_EXPERTISE'),
          Type.Literal('BUSINESS_IMPACT'),
        ],
        { description: 'Required. The reason why the Case is being escalated.' },
      ),
    ),
  },
  { ref: 'Escalation', description: 'An escalation of a support case.' },
)

export type Escalation = Static<typeof EscalationSchema>

export const EscalateCaseRequestSchema = Type.Object(
  { escalation: Type.Optional(EscalationSchema) },
  { ref: 'EscalateCaseRequest', description: 'The request message for the EscalateCase endpoint.' },
)

export type EscalateCaseRequest = Static<typeof EscalateCaseRequestSchema>

export const ListAttachmentsResponseSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'The list of attachments associated with the given case.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `cases.attachments.list` requests. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  {
    ref: 'ListAttachmentsResponse',
    description: 'The response message for the ListAttachments endpoint.',
  },
)

export type ListAttachmentsResponse = Static<typeof ListAttachmentsResponseSchema>

export const ListCasesResponseSchema = Type.Object(
  {
    cases: Type.Optional(
      Type.Array(CaseSchema, {
        description:
          'The list of cases associated with the cloud resource, after any filters have been applied.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCasesRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { ref: 'ListCasesResponse', description: 'The response message for the ListCases endpoint.' },
)

export type ListCasesResponse = Static<typeof ListCasesResponseSchema>

export const ListCommentsResponseSchema = Type.Object(
  {
    comments: Type.Optional(
      Type.Array(CommentSchema, {
        description: 'The list of Comments associated with the given Case.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `ListCommentsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  {
    ref: 'ListCommentsResponse',
    description: 'The response message for the ListComments endpoint.',
  },
)

export type ListCommentsResponse = Static<typeof ListCommentsResponseSchema>

export const MediaSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    bigstoreObjectRef: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    blobRef: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    blobstore2Info: Type.Optional(Blobstore2InfoSchema),
    compositeMedia: Type.Optional(
      Type.Array(CompositeMediaSchema, {
        description: '# gdata.* are outside protos with mising documentation',
      }),
    ),
    contentType: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    contentTypeInfo: Type.Optional(ContentTypeInfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    crc32cHash: Type.Optional(
      Type.Integer({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    diffChecksumsResponse: Type.Optional(DiffChecksumsResponseSchema),
    diffDownloadResponse: Type.Optional(DiffDownloadResponseSchema),
    diffUploadRequest: Type.Optional(DiffUploadRequestSchema),
    diffUploadResponse: Type.Optional(DiffUploadResponseSchema),
    diffVersionResponse: Type.Optional(DiffVersionResponseSchema),
    downloadParameters: Type.Optional(DownloadParametersSchema),
    filename: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    hashVerified: Type.Optional(
      Type.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    inline: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    isPotentialRetry: Type.Optional(
      Type.Boolean({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    length: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    md5Hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    mediaId: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    objectId: Type.Optional(ObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('GET_MEDIA'),
          Type.Literal('COMPOSITE_MEDIA'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('DIFF_VERSION_RESPONSE'),
          Type.Literal('DIFF_CHECKSUMS_RESPONSE'),
          Type.Literal('DIFF_DOWNLOAD_RESPONSE'),
          Type.Literal('DIFF_UPLOAD_REQUEST'),
          Type.Literal('DIFF_UPLOAD_RESPONSE'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
          Type.Literal('ARBITRARY_BYTES'),
        ],
        { description: '# gdata.* are outside protos with mising documentation' },
      ),
    ),
    sha1Hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    sha256Hash: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    timestamp: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
    token: Type.Optional(
      Type.String({ description: '# gdata.* are outside protos with mising documentation' }),
    ),
  },
  { ref: 'Media', description: '# gdata.* are outside protos with mising documentation' },
)

export type Media = Static<typeof MediaSchema>

export const SearchCaseClassificationsResponseSchema = Type.Object(
  {
    caseClassifications: Type.Optional(
      Type.Array(CaseClassificationSchema, { description: 'The classifications retrieved.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseClassificationsRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  {
    ref: 'SearchCaseClassificationsResponse',
    description: 'The response message for SearchCaseClassifications endpoint.',
  },
)

export type SearchCaseClassificationsResponse = Static<
  typeof SearchCaseClassificationsResponseSchema
>

export const SearchCasesResponseSchema = Type.Object(
  {
    cases: Type.Optional(
      Type.Array(CaseSchema, {
        description:
          'The list of Case associated with the cloud resource, after any filters have been applied.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. This should be set in the `page_token` field of subsequent `SearchCaseRequest` message that is issued. If unspecified, there are no more results to retrieve.',
      }),
    ),
  },
  { ref: 'SearchCasesResponse', description: 'The response message for the SearchCases endpoint.' },
)

export type SearchCasesResponse = Static<typeof SearchCasesResponseSchema>

export const WorkflowOperationMetadataSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace that the job was scheduled in. Must be included in the workflow metadata so the workflow status can be retrieved.',
      }),
    ),
    operationAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_ACTION_UNSPECIFIED'),
          Type.Literal('CREATE_SUPPORT_ACCOUNT'),
          Type.Literal('UPDATE_SUPPORT_ACCOUNT'),
          Type.Literal('PURCHASE_SUPPORT_ACCOUNT'),
        ],
        { description: 'The type of action the operation is classified as.' },
      ),
    ),
    workflowOperationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_OPERATION_TYPE'),
          Type.Literal('WORKFLOWS_V1'),
          Type.Literal('WORKFLOWS_V2'),
        ],
        { description: 'Which version of the workflow service this operation came from.' },
      ),
    ),
  },
  {
    ref: 'WorkflowOperationMetadata',
    description: 'Metadata about the operation. Used to lookup the current status.',
  },
)

export type WorkflowOperationMetadata = Static<typeof WorkflowOperationMetadataSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
