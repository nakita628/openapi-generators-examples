import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AdditionalCommentDTOSchema = Type.Object(
  { body: Type.Optional(Type.String({ description: 'Content of the comment.' })) },
  { ref: 'AdditionalCommentDTO', additionalProperties: false },
)

export type AdditionalCommentDTO = Static<typeof AdditionalCommentDTOSchema>

export const SelfLinkDTOSchema = Type.Object(
  { self: Type.Optional(Type.String({ format: 'uri' })) },
  { ref: 'SelfLinkDTO', additionalProperties: false },
)

export type SelfLinkDTO = Static<typeof SelfLinkDTOSchema>

export const UserLinkDTOSchema = Type.Object(
  {
    avatarUrls: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
      }),
    ),
    jiraRest: Type.Optional(
      Type.String({ format: 'uri', description: 'REST API URL for the customer.' }),
    ),
    self: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'UserLinkDTO', additionalProperties: false },
)

export type UserLinkDTO = Static<typeof UserLinkDTOSchema>

export const UserDTOSchema = Type.Object(
  {
    _links: Type.Optional(UserLinkDTOSchema),
    accountId: Type.Optional(
      Type.String({
        description:
          'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the customer is active (true) or inactive (false)',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
      }),
    ),
  },
  { ref: 'UserDTO', additionalProperties: false },
)

export type UserDTO = Static<typeof UserDTOSchema>

export const ApproverDTOSchema = Type.Object(
  {
    approver: Type.Optional(UserDTOSchema),
    approverDecision: Type.Optional(
      Type.Union([Type.Literal('approved'), Type.Literal('declined'), Type.Literal('pending')], {
        description: 'Decision made by the approver.',
      }),
    ),
  },
  { ref: 'ApproverDTO', additionalProperties: false },
)

export type ApproverDTO = Static<typeof ApproverDTOSchema>

export const DateDTOSchema = Type.Object(
  {
    epochMillis: Type.Optional(
      Type.Integer({
        description:
          'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
      }),
    ),
    friendly: Type.Optional(Type.String({ description: 'Date in a user-friendly text format.' })),
    iso8601: Type.Optional(Type.String({ description: 'Date in ISO8601 format.' })),
    jira: Type.Optional(
      Type.String({
        description:
          'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
      }),
    ),
  },
  { ref: 'DateDTO', additionalProperties: false },
)

export type DateDTO = Static<typeof DateDTOSchema>

export const ApprovalDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    approvers: Type.Optional(
      Type.Array(ApproverDTOSchema, {
        description: 'Detailed list of the users who must provide a response to the approval.',
      }),
    ),
    canAnswerApproval: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
      }),
    ),
    completedDate: Type.Optional(DateDTOSchema),
    createdDate: Type.Optional(DateDTOSchema),
    finalDecision: Type.Optional(
      Type.Union([Type.Literal('approved'), Type.Literal('declined'), Type.Literal('pending')], {
        description: 'Outcome of the approval, based on the approvals provided by all approvers.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the approval.' })),
    name: Type.Optional(
      Type.String({ description: 'Description of the approval being sought or provided.' }),
    ),
  },
  { ref: 'ApprovalDTO', additionalProperties: false },
)

export type ApprovalDTO = Static<typeof ApprovalDTOSchema>

export const ApprovalDecisionRequestDTOSchema = Type.Object(
  {
    decision: Type.Optional(
      Type.Union([Type.Literal('approve'), Type.Literal('decline')], {
        description: 'Response to the approval request.',
      }),
    ),
  },
  { ref: 'ApprovalDecisionRequestDTO', additionalProperties: false },
)

export type ApprovalDecisionRequestDTO = Static<typeof ApprovalDecisionRequestDTOSchema>

export const ContentDTOSchema = Type.Object(
  {
    iframeSrc: Type.Optional(
      Type.String({
        description:
          'Url containing the body of the article (without title), suitable for rendering in an iframe',
      }),
    ),
  },
  { ref: 'ContentDTO', additionalProperties: false },
)

export type ContentDTO = Static<typeof ContentDTOSchema>

export const SourceDTOSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('confluence', { description: 'Type of the knowledge base source' }),
    ),
  },
  { ref: 'SourceDTO' },
)

export type SourceDTO = Static<typeof SourceDTOSchema>

export const ArticleDTOSchema = Type.Object(
  {
    content: Type.Optional(ContentDTOSchema),
    excerpt: Type.Optional(
      Type.String({ description: 'Excerpt of the article which matches the given query string.' }),
    ),
    source: Type.Optional(SourceDTOSchema),
    title: Type.Optional(Type.String({ description: 'Title of the article.' })),
  },
  { ref: 'ArticleDTO', additionalProperties: false },
)

export type ArticleDTO = Static<typeof ArticleDTOSchema>

export const AssetsWorkspaceDTOSchema = Type.Object(
  {
    workspaceId: Type.Optional(
      Type.String({
        description: 'The workspace ID used as the identifier to access the Assets REST API.',
      }),
    ),
  },
  {
    ref: 'AssetsWorkspaceDTO',
    additionalProperties: false,
    description: 'Details of an Assets workspace ID.',
  },
)

export type AssetsWorkspaceDTO = Static<typeof AssetsWorkspaceDTOSchema>

export const AttachmentCreateDTOSchema = Type.Object(
  {
    additionalComment: Type.Optional(AdditionalCommentDTOSchema),
    public: Type.Optional(
      Type.Boolean({
        description: 'Controls whether the comment and its attachments are visible to customers',
      }),
    ),
    temporaryAttachmentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of IDs for the temporary attachments to be added to the customer request.',
      }),
    ),
  },
  { ref: 'AttachmentCreateDTO', additionalProperties: false },
)

export type AttachmentCreateDTO = Static<typeof AttachmentCreateDTOSchema>

export const PagedLinkDTOSchema = Type.Object(
  {
    base: Type.Optional(
      Type.String({ format: 'uri', description: 'Base URL for the REST API calls.' }),
    ),
    context: Type.Optional(Type.String()),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'REST API URL for the next page, if there is one.',
      }),
    ),
    prev: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'REST API URL for the previous page, if there is one.',
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'REST API URL for the current page.' }),
    ),
  },
  { ref: 'PagedLinkDTO', additionalProperties: false },
)

export type PagedLinkDTO = Static<typeof PagedLinkDTOSchema>

export const AttachmentLinkDTOSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ format: 'uri', description: 'URL for the attachment.' })),
    jiraRest: Type.Optional(
      Type.String({ format: 'uri', description: 'REST API URL for the attachment' }),
    ),
    self: Type.Optional(Type.String({ format: 'uri' })),
    thumbnail: Type.Optional(
      Type.String({ format: 'uri', description: "URL for the attachment's thumbnail image." }),
    ),
  },
  { ref: 'AttachmentLinkDTO', additionalProperties: false },
)

export type AttachmentLinkDTO = Static<typeof AttachmentLinkDTOSchema>

export const AttachmentDTOSchema = Type.Object(
  {
    _links: Type.Optional(AttachmentLinkDTOSchema),
    author: Type.Optional(UserDTOSchema),
    created: Type.Optional(DateDTOSchema),
    filename: Type.Optional(Type.String({ description: 'Filename of the item attached.' })),
    mimeType: Type.Optional(Type.String({ description: 'MIME type of the attachment.' })),
    size: Type.Optional(Type.Integer({ description: 'Size of the attachment in bytes.' })),
  },
  { ref: 'AttachmentDTO', additionalProperties: false },
)

export type AttachmentDTO = Static<typeof AttachmentDTOSchema>

export const PagedDTOAttachmentDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(AttachmentDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOAttachmentDTO', additionalProperties: false },
)

export type PagedDTOAttachmentDTO = Static<typeof PagedDTOAttachmentDTOSchema>

export const RenderedValueDTOSchema = Type.Object(
  { html: Type.Optional(Type.String()) },
  { ref: 'RenderedValueDTO', additionalProperties: false },
)

export type RenderedValueDTO = Static<typeof RenderedValueDTOSchema>

export const CommentDTOSchema = Type.Object(
  {
    _expands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Type.Optional(SelfLinkDTOSchema),
    attachments: Type.Optional(PagedDTOAttachmentDTOSchema),
    author: Type.Optional(UserDTOSchema),
    body: Type.Optional(Type.String({ description: 'Content of the comment.' })),
    created: Type.Optional(DateDTOSchema),
    id: Type.Optional(Type.String({ description: 'ID of the comment.' })),
    public: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
    renderedBody: Type.Optional(RenderedValueDTOSchema),
  },
  { ref: 'CommentDTO', additionalProperties: false },
)

export type CommentDTO = Static<typeof CommentDTOSchema>

export const AttachmentCreateResultDTOSchema = Type.Object(
  {
    attachments: Type.Optional(PagedDTOAttachmentDTOSchema),
    comment: Type.Optional(CommentDTOSchema),
  },
  { ref: 'AttachmentCreateResultDTO', additionalProperties: false },
)

export type AttachmentCreateResultDTO = Static<typeof AttachmentCreateResultDTOSchema>

export const AvatarUrlsBeanSchema = Type.Object(
  {
    '16x16': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 16x16 pixel avatar." }),
    ),
    '24x24': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 24x24 pixel avatar." }),
    ),
    '32x32': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 32x32 pixel avatar." }),
    ),
    '48x48': Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the item's 48x48 pixel avatar." }),
    ),
  },
  { ref: 'AvatarUrlsBean', additionalProperties: false },
)

export type AvatarUrlsBean = Static<typeof AvatarUrlsBeanSchema>

export const CSATFeedbackFullDTOSchema = Type.Object(
  {
    comment: Type.Optional(AdditionalCommentDTOSchema),
    rating: Type.Optional(
      Type.Integer({
        description:
          'A numeric representation of the rating, this must be an integer value between 1 and 5.',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Indicates the type of feedback, supported values: `csat`.' }),
    ),
  },
  { ref: 'CSATFeedbackFullDTO', additionalProperties: false },
)

export type CSATFeedbackFullDTO = Static<typeof CSATFeedbackFullDTOSchema>

export const ChangeDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: Type.Optional(
      Type.String({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: Type.Optional(
      Type.String({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: Type.Optional(
      Type.String({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: Type.Optional(
      Type.String({
        description: 'The details of the original value as a string.',
        readOnly: true,
      }),
    ),
    to: Type.Optional(
      Type.String({ description: 'The details of the new value.', readOnly: true }),
    ),
    toString: Type.Optional(
      Type.String({ description: 'The details of the new value as a string.', readOnly: true }),
    ),
  },
  { ref: 'ChangeDetails', additionalProperties: false, description: 'A change item.' },
)

export type ChangeDetails = Static<typeof ChangeDetailsSchema>

export const UserDetailsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: Type.Optional(
      Type.String({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(Type.String({ description: 'The URL of the user.', readOnly: true })),
    timeZone: Type.Optional(
      Type.String({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UserDetails',
    additionalProperties: false,
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const HistoryMetadataParticipantSchema = Type.Object(
  {
    avatarUrl: Type.Optional(
      Type.String({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the user or system associated with a history record.',
      }),
    ),
    displayNameKey: Type.Optional(
      Type.String({
        description:
          'The key of the display name of the user or system associated with a history record.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the user or system associated with a history record.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the user or system associated with a history record.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the user or system associated with a history record.',
      }),
    ),
  },
  {
    ref: 'HistoryMetadataParticipant',
    description: 'Details of user or system associated with a issue history metadata item.',
  },
)

export type HistoryMetadataParticipant = Static<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = Type.Object(
  {
    activityDescription: Type.Optional(
      Type.String({ description: 'The activity described in the history record.' }),
    ),
    activityDescriptionKey: Type.Optional(
      Type.String({ description: 'The key of the activity described in the history record.' }),
    ),
    actor: Type.Optional(HistoryMetadataParticipantSchema),
    cause: Type.Optional(HistoryMetadataParticipantSchema),
    description: Type.Optional(
      Type.String({ description: 'The description of the history record.' }),
    ),
    descriptionKey: Type.Optional(
      Type.String({ description: 'The description key of the history record.' }),
    ),
    emailDescription: Type.Optional(
      Type.String({
        description: 'The description of the email address associated the history record.',
      }),
    ),
    emailDescriptionKey: Type.Optional(
      Type.String({
        description: 'The description key of the email address associated the history record.',
      }),
    ),
    extraData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional arbitrary information about the history record.',
      }),
    ),
    generator: Type.Optional(HistoryMetadataParticipantSchema),
    type: Type.Optional(Type.String({ description: 'The type of the history record.' })),
  },
  { ref: 'HistoryMetadata', description: 'Details of issue history metadata.' },
)

export type HistoryMetadata = Static<typeof HistoryMetadataSchema>

export const ChangelogSchema = Type.Object(
  {
    author: Type.Optional(UserDetailsSchema),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date on which the change took place.',
        readOnly: true,
      }),
    ),
    historyMetadata: Type.Optional(HistoryMetadataSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the changelog.', readOnly: true })),
    items: Type.Optional(
      Type.Array(ChangeDetailsSchema, {
        description: 'The list of items changed.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Changelog',
    additionalProperties: false,
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  },
)

export type Changelog = Static<typeof ChangelogSchema>

export const CommentCreateDTOSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Content of the comment.' })),
    public: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
  },
  { ref: 'CommentCreateDTO', additionalProperties: false },
)

export type CommentCreateDTO = Static<typeof CommentCreateDTOSchema>

export const CustomerCreateDTOSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: "Customer's name for display in the UI." }),
    ),
    email: Type.Optional(Type.String({ description: "Customer's email address." })),
    fullName: Type.Optional(Type.String({ description: "Deprecated, please use 'displayName'." })),
  },
  { ref: 'CustomerCreateDTO', additionalProperties: false },
)

export type CustomerCreateDTO = Static<typeof CustomerCreateDTOSchema>

export const CustomerRequestActionDTOSchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the user can undertake the action (true) or not (false).',
      }),
    ),
  },
  { ref: 'CustomerRequestActionDTO', additionalProperties: false },
)

export type CustomerRequestActionDTO = Static<typeof CustomerRequestActionDTOSchema>

export const CustomerRequestActionsDTOSchema = Type.Object(
  {
    addAttachment: Type.Optional(CustomerRequestActionDTOSchema),
    addComment: Type.Optional(CustomerRequestActionDTOSchema),
    addParticipant: Type.Optional(CustomerRequestActionDTOSchema),
    removeParticipant: Type.Optional(CustomerRequestActionDTOSchema),
  },
  { ref: 'CustomerRequestActionsDTO', additionalProperties: false },
)

export type CustomerRequestActionsDTO = Static<typeof CustomerRequestActionsDTOSchema>

export const RequestTypeFieldValueDTOSchema = Type.Cyclic(
  {
    RequestTypeFieldValueDTOSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('RequestTypeFieldValueDTOSchema'), {
            description: 'List of child fields.',
          }),
        ),
        label: Type.Optional(Type.String({ description: 'Label for the field.' })),
        value: Type.Optional(Type.String({ description: 'Value of the field.' })),
      },
      { additionalProperties: false },
    ),
  },
  'RequestTypeFieldValueDTOSchema',
  { ref: 'RequestTypeFieldValueDTO' },
)

export type RequestTypeFieldValueDTO = Static<typeof RequestTypeFieldValueDTOSchema>

export const JsonTypeBeanSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: Type.Optional(
      Type.String({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: Type.Optional(
      Type.Integer({
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      }),
    ),
    items: Type.Optional(
      Type.String({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: Type.String({ description: 'The data type of the field.', readOnly: true }),
  },
  { ref: 'JsonTypeBean', additionalProperties: false, description: 'The schema of a field.' },
)

export type JsonTypeBean = Static<typeof JsonTypeBeanSchema>

export const RequestTypeFieldDTOSchema = Type.Object(
  {
    defaultValues: Type.Optional(
      Type.Array(RequestTypeFieldValueDTOSchema, {
        description: 'List of default values for the field.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the field.' })),
    fieldId: Type.Optional(Type.String({ description: 'ID of the field.' })),
    jiraSchema: Type.Optional(JsonTypeBeanSchema),
    name: Type.Optional(Type.String({ description: 'Name of the field.' })),
    presetValues: Type.Optional(
      Type.Array(Type.String(), { description: 'List of preset values for the field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Indicates if the field is required (true) or not (false).' }),
    ),
    validValues: Type.Optional(
      Type.Array(RequestTypeFieldValueDTOSchema, {
        description: 'List of valid values for the field.',
      }),
    ),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'RequestTypeFieldDTO', additionalProperties: false },
)

export type RequestTypeFieldDTO = Static<typeof RequestTypeFieldDTOSchema>

export const CustomerRequestCreateMetaDTOSchema = Type.Object(
  {
    canAddRequestParticipants: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if participants can be added to a request (true) or not.',
      }),
    ),
    canRaiseOnBehalfOf: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating if a request can be raised on behalf of another user (true) or not.',
      }),
    ),
    requestTypeFields: Type.Optional(
      Type.Array(RequestTypeFieldDTOSchema, {
        description: 'List of the fields included in this request.',
      }),
    ),
  },
  { ref: 'CustomerRequestCreateMetaDTO', additionalProperties: false },
)

export type CustomerRequestCreateMetaDTO = Static<typeof CustomerRequestCreateMetaDTOSchema>

export const CustomerRequestLinkDTOSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({ format: 'uri', description: 'Jira agent view URL for the request.' }),
    ),
    jiraRest: Type.Optional(
      Type.String({ format: 'uri', description: 'REST API URL for the request.' }),
    ),
    self: Type.Optional(Type.String({ format: 'uri' })),
    web: Type.Optional(Type.String({ format: 'uri', description: 'Web URL for the request.' })),
  },
  { ref: 'CustomerRequestLinkDTO', additionalProperties: false },
)

export type CustomerRequestLinkDTO = Static<typeof CustomerRequestLinkDTOSchema>

export const PagedDTOCommentDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(CommentDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOCommentDTO', additionalProperties: false },
)

export type PagedDTOCommentDTO = Static<typeof PagedDTOCommentDTOSchema>

export const CustomerRequestStatusDTOSchema = Type.Object(
  {
    status: Type.Optional(Type.String({ description: 'Name of the status condition.' })),
    statusCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNDEFINED'),
          Type.Literal('NEW'),
          Type.Literal('INDETERMINATE'),
          Type.Literal('DONE'),
        ],
        { description: 'Status category the status belongs to.' },
      ),
    ),
    statusDate: Type.Optional(DateDTOSchema),
  },
  { ref: 'CustomerRequestStatusDTO', additionalProperties: false },
)

export type CustomerRequestStatusDTO = Static<typeof CustomerRequestStatusDTOSchema>

export const PagedDTOUserDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(UserDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOUserDTO', additionalProperties: false },
)

export type PagedDTOUserDTO = Static<typeof PagedDTOUserDTOSchema>

export const CustomerRequestFieldValueDTOSchema = Type.Object(
  {
    fieldId: Type.Optional(Type.String({ description: 'ID of the field.' })),
    label: Type.Optional(Type.String({ description: 'Text label for the field.' })),
    renderedValue: Type.Optional(
      Type.Object({}, { description: 'Value of the field rendered in the UI.' }),
    ),
    value: Type.Optional(Type.Any({ description: 'Value of the field.' })),
  },
  { ref: 'CustomerRequestFieldValueDTO', additionalProperties: false },
)

export type CustomerRequestFieldValueDTO = Static<typeof CustomerRequestFieldValueDTOSchema>

export const RequestTypeIconLinkDTOSchema = Type.Object(
  {
    iconUrls: Type.Optional(
      Type.Record(Type.String(), Type.String({ format: 'uri' }), {
        description: 'URLs for the request type icons.',
      }),
    ),
  },
  { ref: 'RequestTypeIconLinkDTO', additionalProperties: false },
)

export type RequestTypeIconLinkDTO = Static<typeof RequestTypeIconLinkDTOSchema>

export const RequestTypeIconDTOSchema = Type.Object(
  {
    _links: Type.Optional(RequestTypeIconLinkDTOSchema),
    id: Type.Optional(Type.String({ description: 'ID of the request type icon.' })),
  },
  { ref: 'RequestTypeIconDTO', additionalProperties: false },
)

export type RequestTypeIconDTO = Static<typeof RequestTypeIconDTOSchema>

export const RequestTypeDTOSchema = Type.Object(
  {
    _expands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Type.Optional(SelfLinkDTOSchema),
    canCreateRequest: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has permission to create a request with this request type.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the request type.' })),
    fields: Type.Optional(CustomerRequestCreateMetaDTOSchema),
    groupIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of the request type groups the request type belongs to.',
      }),
    ),
    helpText: Type.Optional(Type.String({ description: 'Help text for the request type.' })),
    icon: Type.Optional(RequestTypeIconDTOSchema),
    id: Type.Optional(Type.String({ description: 'ID for the request type.' })),
    issueTypeId: Type.Optional(
      Type.String({ description: 'ID of the issue type the request type is based upon.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Short name for the request type.' })),
    portalId: Type.Optional(
      Type.String({
        description: 'ID of the customer portal associated with the service desk project.',
      }),
    ),
    practice: Type.Optional(Type.String({ description: "The request type's practice" })),
    restrictionStatus: Type.Optional(
      Type.Union([Type.Literal('OPEN'), Type.Literal('RESTRICTED')], {
        description: 'Whether request type is restricted or not.',
      }),
    ),
    serviceDeskId: Type.Optional(
      Type.String({ description: 'ID of the service desk the request type belongs to.' }),
    ),
  },
  { ref: 'RequestTypeDTO', additionalProperties: false },
)

export type RequestTypeDTO = Static<typeof RequestTypeDTOSchema>

export const ServiceDeskDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    id: Type.Optional(Type.String({ description: 'ID of the service desk.' })),
    projectId: Type.Optional(
      Type.String({ description: 'ID of the peer project for the service desk.' }),
    ),
    projectKey: Type.Optional(
      Type.String({ description: 'Key of the peer project of the service desk.' }),
    ),
    projectName: Type.Optional(
      Type.String({ description: 'Name of the project and service desk.' }),
    ),
    projectTypeKey: Type.Optional(Type.String({ description: 'Key of the project type.' })),
  },
  { ref: 'ServiceDeskDTO', additionalProperties: false },
)

export type ServiceDeskDTO = Static<typeof ServiceDeskDTOSchema>

export const DurationDTOSchema = Type.Object(
  {
    friendly: Type.Optional(
      Type.String({ description: 'Duration in a user-friendly text format.' }),
    ),
    millis: Type.Optional(Type.Integer({ description: 'Duration in milliseconds.' })),
  },
  { ref: 'DurationDTO', additionalProperties: false },
)

export type DurationDTO = Static<typeof DurationDTOSchema>

export const SlaInformationCompletedCycleDTOSchema = Type.Object(
  {
    breachTime: Type.Optional(DateDTOSchema),
    breached: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the SLA (duration) was exceeded (true) or not (false).',
      }),
    ),
    elapsedTime: Type.Optional(DurationDTOSchema),
    goalDuration: Type.Optional(DurationDTOSchema),
    remainingTime: Type.Optional(DurationDTOSchema),
    startTime: Type.Optional(DateDTOSchema),
    stopTime: Type.Optional(DateDTOSchema),
  },
  { ref: 'SlaInformationCompletedCycleDTO', additionalProperties: false },
)

export type SlaInformationCompletedCycleDTO = Static<typeof SlaInformationCompletedCycleDTOSchema>

export const SlaInformationOngoingCycleDTOSchema = Type.Object(
  {
    breachTime: Type.Optional(DateDTOSchema),
    breached: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the SLA has been breached (true) or not (false).',
      }),
    ),
    elapsedTime: Type.Optional(DurationDTOSchema),
    goalDuration: Type.Optional(DurationDTOSchema),
    paused: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the SLA is paused (true) or not (false).' }),
    ),
    remainingTime: Type.Optional(DurationDTOSchema),
    startTime: Type.Optional(DateDTOSchema),
    withinCalendarHours: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
      }),
    ),
  },
  { ref: 'SlaInformationOngoingCycleDTO', additionalProperties: false },
)

export type SlaInformationOngoingCycleDTO = Static<typeof SlaInformationOngoingCycleDTOSchema>

export const SlaInformationDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    completedCycles: Type.Optional(
      Type.Array(SlaInformationCompletedCycleDTOSchema, {
        description: 'List of completed cycles for the SLA.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the Service Level Agreement (SLA).' })),
    name: Type.Optional(Type.String({ description: 'Description of the SLA.' })),
    ongoingCycle: Type.Optional(SlaInformationOngoingCycleDTOSchema),
    slaDisplayFormat: Type.Optional(
      Type.String({ description: 'Format in which SLA is to be displayed in the UI' }),
    ),
  },
  { ref: 'SlaInformationDTO', additionalProperties: false },
)

export type SlaInformationDTO = Static<typeof SlaInformationDTOSchema>

export const PagedDTOSlaInformationDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(SlaInformationDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOSlaInformationDTO', additionalProperties: false },
)

export type PagedDTOSlaInformationDTO = Static<typeof PagedDTOSlaInformationDTOSchema>

export const PagedDTOCustomerRequestStatusDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(CustomerRequestStatusDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOCustomerRequestStatusDTO', additionalProperties: false },
)

export type PagedDTOCustomerRequestStatusDTO = Static<typeof PagedDTOCustomerRequestStatusDTOSchema>

export const CustomerRequestDTOSchema = Type.Object(
  {
    _expands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Type.Optional(CustomerRequestLinkDTOSchema),
    actions: Type.Optional(CustomerRequestActionsDTOSchema),
    attachments: Type.Optional(PagedDTOAttachmentDTOSchema),
    comments: Type.Optional(PagedDTOCommentDTOSchema),
    createdDate: Type.Optional(DateDTOSchema),
    currentStatus: Type.Optional(CustomerRequestStatusDTOSchema),
    issueId: Type.Optional(
      Type.String({ description: 'ID of the request, as the peer issue ID.' }),
    ),
    issueKey: Type.Optional(
      Type.String({ description: 'Key of the request, as the peer issue key.' }),
    ),
    participants: Type.Optional(PagedDTOUserDTOSchema),
    reporter: Type.Optional(UserDTOSchema),
    requestFieldValues: Type.Optional(
      Type.Array(CustomerRequestFieldValueDTOSchema, {
        description:
          'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
      }),
    ),
    requestType: Type.Optional(RequestTypeDTOSchema),
    requestTypeId: Type.Optional(
      Type.String({ description: 'ID of the request type for the request.' }),
    ),
    serviceDesk: Type.Optional(ServiceDeskDTOSchema),
    serviceDeskId: Type.Optional(
      Type.String({ description: 'ID of the service desk the request belongs to.' }),
    ),
    sla: Type.Optional(PagedDTOSlaInformationDTOSchema),
    status: Type.Optional(PagedDTOCustomerRequestStatusDTOSchema),
    summary: Type.Optional(Type.String({ description: 'Summary of the request created' })),
  },
  { ref: 'CustomerRequestDTO', additionalProperties: false },
)

export type CustomerRequestDTO = Static<typeof CustomerRequestDTOSchema>

export const CustomerTransitionDTOSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the transition.' })),
    name: Type.Optional(Type.String({ description: 'Name of the transition.' })),
  },
  { ref: 'CustomerTransitionDTO', additionalProperties: false },
)

export type CustomerTransitionDTO = Static<typeof CustomerTransitionDTOSchema>

export const CustomerTransitionExecutionDTOSchema = Type.Object(
  {
    additionalComment: Type.Optional(AdditionalCommentDTOSchema),
    id: Type.Optional(Type.String({ description: 'ID of the transition to be performed.' })),
  },
  { ref: 'CustomerTransitionExecutionDTO', additionalProperties: false },
)

export type CustomerTransitionExecutionDTO = Static<typeof CustomerTransitionExecutionDTOSchema>

export const EntityPropertySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The key of the property. Required on create and update.' }),
    ),
    value: Type.Optional(
      Type.Any({ description: 'The value of the property. Required on create and update.' }),
    ),
  },
  {
    ref: 'EntityProperty',
    additionalProperties: false,
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  },
)

export type EntityProperty = Static<typeof EntityPropertySchema>

export const I18nErrorMessageSchema = Type.Object(
  { i18nKey: Type.Optional(Type.String()), parameters: Type.Optional(Type.Array(Type.String())) },
  { ref: 'I18nErrorMessage', additionalProperties: false },
)

export type I18nErrorMessage = Static<typeof I18nErrorMessageSchema>

export const ErrorResponseSchema = Type.Object(
  {
    errorMessage: Type.Optional(Type.String()),
    i18nErrorMessage: Type.Optional(I18nErrorMessageSchema),
  },
  { ref: 'ErrorResponse', additionalProperties: false },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ExpandableSchema = Type.Object(
  { _expands: Type.Optional(Type.Array(Type.String())) },
  { ref: 'Expandable', additionalProperties: false },
)

export type Expandable = Static<typeof ExpandableSchema>

export const FieldMetadataSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(Type.Any({ readOnly: true }), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: Type.Optional(
      Type.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: Type.Optional(
      Type.Any({ description: 'The default value of the field.', readOnly: true }),
    ),
    hasDefaultValue: Type.Optional(
      Type.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: Type.String({ description: 'The key of the field.', readOnly: true }),
    name: Type.String({ description: 'The name of the field.', readOnly: true }),
    operations: Type.Array(Type.String({ readOnly: true }), {
      description: 'The list of operations that can be performed on the field.',
      readOnly: true,
    }),
    required: Type.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema,
  },
  {
    ref: 'FieldMetadata',
    additionalProperties: false,
    description: 'The metadata describing an issue field.',
  },
)

export type FieldMetadata = Static<typeof FieldMetadataSchema>

export const JsonNodeSchema = Type.Object(
  {
    array: Type.Optional(Type.Boolean()),
    bigDecimal: Type.Optional(Type.Boolean()),
    bigInteger: Type.Optional(Type.Boolean()),
    bigIntegerValue: Type.Optional(Type.Integer()),
    binary: Type.Optional(Type.Boolean()),
    binaryValue: Type.Optional(Type.Array(Type.String())),
    boolean: Type.Optional(Type.Boolean()),
    booleanValue: Type.Optional(Type.Boolean()),
    containerNode: Type.Optional(Type.Boolean()),
    decimalValue: Type.Optional(Type.Number()),
    double: Type.Optional(Type.Boolean()),
    doubleValue: Type.Optional(Type.Number()),
    elements: Type.Optional(Type.Object({})),
    fieldNames: Type.Optional(Type.Object({})),
    fields: Type.Optional(Type.Object({})),
    floatingPointNumber: Type.Optional(Type.Boolean()),
    int: Type.Optional(Type.Boolean()),
    intValue: Type.Optional(Type.Integer()),
    integralNumber: Type.Optional(Type.Boolean()),
    long: Type.Optional(Type.Boolean()),
    longValue: Type.Optional(Type.Integer()),
    missingNode: Type.Optional(Type.Boolean()),
    null: Type.Optional(Type.Boolean()),
    number: Type.Optional(Type.Boolean()),
    numberType: Type.Optional(
      Type.Union([
        Type.Literal('INT'),
        Type.Literal('LONG'),
        Type.Literal('BIG_INTEGER'),
        Type.Literal('FLOAT'),
        Type.Literal('DOUBLE'),
        Type.Literal('BIG_DECIMAL'),
      ]),
    ),
    numberValue: Type.Optional(Type.Number()),
    object: Type.Optional(Type.Boolean()),
    pojo: Type.Optional(Type.Boolean()),
    textValue: Type.Optional(Type.String()),
    textual: Type.Optional(Type.Boolean()),
    valueAsBoolean: Type.Optional(Type.Boolean()),
    valueAsDouble: Type.Optional(Type.Number()),
    valueAsInt: Type.Optional(Type.Integer()),
    valueAsLong: Type.Optional(Type.Integer()),
    valueAsText: Type.Optional(Type.String()),
    valueNode: Type.Optional(Type.Boolean()),
  },
  { ref: 'JsonNode', additionalProperties: false },
)

export type JsonNode = Static<typeof JsonNodeSchema>

export const FormAnswerSchema = Type.Object(
  {
    adf: Type.Optional(JsonNodeSchema),
    choices: Type.Optional(Type.Array(Type.String(), { description: 'IDs of selected choices' })),
    date: Type.Optional(Type.String({ description: 'Answer in date format (yyyy-MM-dd)' })),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Answer in free text format' })),
    time: Type.Optional(Type.String({ description: 'Answer in timestamp format (HH:mm)' })),
    users: Type.Optional(Type.Array(Type.String(), { description: 'IDs of selected users' })),
  },
  { ref: 'FormAnswer', additionalProperties: false },
)

export type FormAnswer = Static<typeof FormAnswerSchema>

export const FormSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Record(Type.String(), FormAnswerSchema, {
        description:
          'JSON mapping of form field answers containing form field IDs and corresponding values.',
      }),
    ),
  },
  { ref: 'Form' },
)

export type Form = Static<typeof FormSchema>

export const FormValidationErrorContextDTOSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'ID of the form entity related to the validation error.' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type of form entity related to the validation error.' }),
    ),
  },
  { ref: 'FormValidationErrorContextDTO', additionalProperties: false },
)

export type FormValidationErrorContextDTO = Static<typeof FormValidationErrorContextDTOSchema>

export const FormValidationErrorDTOSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Machine-readable validation error code.' })),
    context: Type.Optional(
      Type.Array(FormValidationErrorContextDTOSchema, {
        description: 'Identifies the form entity that caused the validation error.',
      }),
    ),
    detail: Type.Optional(Type.String({ description: 'Detailed validation error message.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(Type.String({ description: 'Short summary of the validation error.' })),
  },
  { ref: 'FormValidationErrorDTO', additionalProperties: false },
)

export type FormValidationErrorDTO = Static<typeof FormValidationErrorDTOSchema>

export const I18nErrorMessageDTOSchema = Type.Object(
  {
    i18nKey: Type.Optional(
      Type.String({ description: 'Internationalization key for the error message.' }),
    ),
    parameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Parameters used to render the internationalized error message.',
      }),
    ),
  },
  { ref: 'I18nErrorMessageDTO', additionalProperties: false },
)

export type I18nErrorMessageDTO = Static<typeof I18nErrorMessageDTOSchema>

export const FormValidationErrorResponseDTOSchema = Type.Object(
  {
    errorMessage: Type.Optional(Type.String({ description: 'Description of the error.' })),
    errors: Type.Optional(
      Type.Array(FormValidationErrorDTOSchema, { description: 'A list of validation errors.' }),
    ),
    i18nErrorMessage: Type.Optional(I18nErrorMessageDTOSchema),
  },
  { ref: 'FormValidationErrorResponseDTO', additionalProperties: false },
)

export type FormValidationErrorResponseDTO = Static<typeof FormValidationErrorResponseDTOSchema>

export const IncludedFieldsSchema = Type.Object(
  {
    actuallyIncluded: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    excluded: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    included: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'IncludedFields', additionalProperties: false },
)

export type IncludedFields = Static<typeof IncludedFieldsSchema>

export const InputStreamSourceSchema = Type.Object(
  { inputStream: Type.Optional(Type.Object({})) },
  { ref: 'InputStreamSource', additionalProperties: false },
)

export type InputStreamSource = Static<typeof InputStreamSourceSchema>

export const InsightWorkspaceDTOSchema = Type.Object(
  {
    workspaceId: Type.Optional(
      Type.String({
        description: 'The workspace ID used as the identifier to access the Insight REST API.',
      }),
    ),
  },
  {
    ref: 'InsightWorkspaceDTO',
    additionalProperties: false,
    description: 'Details of an insight workspace ID.',
  },
)

export type InsightWorkspaceDTO = Static<typeof InsightWorkspaceDTOSchema>

export const PageOfChangelogsSchema = Type.Object(
  {
    histories: Type.Optional(
      Type.Array(ChangelogSchema, { description: 'The list of changelogs.', readOnly: true }),
    ),
    maxResults: Type.Optional(
      Type.Integer({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: Type.Optional(
      Type.Integer({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The number of results on the page.', readOnly: true }),
    ),
  },
  { ref: 'PageOfChangelogs', additionalProperties: false, description: 'A page of changelogs.' },
)

export type PageOfChangelogs = Static<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = Type.Object(
  { fields: Type.Optional(Type.Record(Type.String(), FieldMetadataSchema, { readOnly: true })) },
  { ref: 'IssueUpdateMetadata', description: 'A list of editable field details.' },
)

export type IssueUpdateMetadata = Static<typeof IssueUpdateMetadataSchema>

export const SimpleLinkSchema = Type.Object(
  {
    href: Type.Optional(Type.String()),
    iconClass: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    styleClass: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SimpleLink',
    additionalProperties: false,
    description: 'Details about the operations available in this version.',
  },
)

export type SimpleLink = Static<typeof SimpleLinkSchema>

export const LinkGroupSchema = Type.Cyclic(
  {
    LinkGroupSchema: Type.Object(
      {
        groups: Type.Optional(Type.Array(Type.Ref('LinkGroupSchema'))),
        header: Type.Optional(SimpleLinkSchema),
        id: Type.Optional(Type.String()),
        links: Type.Optional(Type.Array(SimpleLinkSchema)),
        styleClass: Type.Optional(Type.String()),
        weight: Type.Optional(Type.Integer()),
      },
      {
        additionalProperties: false,
        description: 'Details a link group, which defines issue operations.',
      },
    ),
  },
  'LinkGroupSchema',
  { ref: 'LinkGroup' },
)

export type LinkGroup = Static<typeof LinkGroupSchema>

export const OperationsSchema = Type.Object(
  {
    linkGroups: Type.Optional(
      Type.Array(LinkGroupSchema, {
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Operations',
    description: 'Details of the operations that can be performed on the issue.',
  },
)

export type Operations = Static<typeof OperationsSchema>

export const UpdatedProjectCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The description of the project category.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the project category.', readOnly: true }),
    ),
  },
  {
    ref: 'UpdatedProjectCategory',
    additionalProperties: false,
    description: 'A project category.',
  },
)

export type UpdatedProjectCategory = Static<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = Type.Object(
  {
    avatarUrls: Type.Optional(AvatarUrlsBeanSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    key: Type.Optional(Type.String({ description: 'The key of the project.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the project.', readOnly: true })),
    projectCategory: Type.Optional(UpdatedProjectCategorySchema),
    projectTypeKey: Type.Optional(
      Type.Union(
        [
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('product_discovery'),
        ],
        {
          description:
            'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
          readOnly: true,
        },
      ),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: Type.Optional(
      Type.Boolean({ description: 'Whether or not the project is simplified.', readOnly: true }),
    ),
  },
  { ref: 'ProjectDetails', additionalProperties: false, description: 'Details about a project.' },
)

export type ProjectDetails = Static<typeof ProjectDetailsSchema>

export const ScopeSchema = Type.Object(
  {
    project: Type.Optional(ProjectDetailsSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('PROJECT'), Type.Literal('TEMPLATE')], {
        description: 'The type of scope.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Scope',
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const StatusCategorySchema = Type.Object(
  {
    colorName: Type.Optional(
      Type.String({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The ID of the status category.', readOnly: true }),
    ),
    key: Type.Optional(
      Type.String({ description: 'The key of the status category.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the status category.', readOnly: true }),
    ),
    self: Type.Optional(
      Type.String({ description: 'The URL of the status category.', readOnly: true }),
    ),
  },
  { ref: 'StatusCategory', description: 'A status category.' },
)

export type StatusCategory = Static<typeof StatusCategorySchema>

export const StatusDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of the status.', readOnly: true }),
    ),
    iconUrl: Type.Optional(
      Type.String({
        description: 'The URL of the icon used to represent the status.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the status.', readOnly: true })),
    name: Type.Optional(Type.String({ description: 'The name of the status.', readOnly: true })),
    scope: Type.Optional(ScopeSchema),
    self: Type.Optional(Type.String({ description: 'The URL of the status.', readOnly: true })),
    statusCategory: Type.Optional(StatusCategorySchema),
  },
  { ref: 'StatusDetails', description: 'A status.' },
)

export type StatusDetails = Static<typeof StatusDetailsSchema>

export const IssueTransitionSchema = Type.Object(
  {
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      }),
    ),
    fields: Type.Optional(
      Type.Record(Type.String(), FieldMetadataSchema, {
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      }),
    ),
    hasScreen: Type.Optional(
      Type.Boolean({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      }),
    ),
    isAvailable: Type.Optional(
      Type.Boolean({
        description: 'Whether the transition is available to be performed.',
        readOnly: true,
      }),
    ),
    isConditional: Type.Optional(
      Type.Boolean({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      }),
    ),
    isGlobal: Type.Optional(
      Type.Boolean({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      }),
    ),
    isInitial: Type.Optional(
      Type.Boolean({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      }),
    ),
    looped: Type.Optional(Type.Boolean()),
    name: Type.Optional(
      Type.String({ description: 'The name of the issue transition.', readOnly: true }),
    ),
    to: Type.Optional(StatusDetailsSchema),
  },
  { ref: 'IssueTransition', description: 'Details of an issue transition.' },
)

export type IssueTransition = Static<typeof IssueTransitionSchema>

export const IssueBeanSchema = Type.Object(
  {
    changelog: Type.Optional(PageOfChangelogsSchema),
    editmeta: Type.Optional(IssueUpdateMetadataSchema),
    expand: Type.Optional(
      Type.String({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: Type.Optional(Type.Record(Type.String(), Type.Any())),
    fieldsToInclude: Type.Optional(IncludedFieldsSchema),
    id: Type.Optional(Type.String({ description: 'The ID of the issue.', readOnly: true })),
    key: Type.Optional(Type.String({ description: 'The key of the issue.', readOnly: true })),
    names: Type.Optional(
      Type.Record(Type.String(), Type.String({ readOnly: true }), {
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: Type.Optional(OperationsSchema),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: Type.Optional(
      Type.Record(Type.String(), Type.Any({ readOnly: true }), {
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: Type.Optional(
      Type.Record(Type.String(), JsonTypeBeanSchema, {
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the issue details.', readOnly: true }),
    ),
    transitions: Type.Optional(
      Type.Array(IssueTransitionSchema, {
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Any({ readOnly: true }), { readOnly: true }),
        { description: 'The versions of each field on the issue.', readOnly: true },
      ),
    ),
  },
  { ref: 'IssueBean', additionalProperties: false, description: 'Details about an issue.' },
)

export type IssueBean = Static<typeof IssueBeanSchema>

export const LinkableSchema = Type.Object(
  { _links: Type.Optional(SelfLinkDTOSchema) },
  { ref: 'Linkable', additionalProperties: false },
)

export type Linkable = Static<typeof LinkableSchema>

export const LinkableAttachmentLinkDTOSchema = Type.Object(
  { _links: Type.Optional(AttachmentLinkDTOSchema) },
  { ref: 'LinkableAttachmentLinkDTO', additionalProperties: false },
)

export type LinkableAttachmentLinkDTO = Static<typeof LinkableAttachmentLinkDTOSchema>

export const LinkableCustomerRequestLinkDTOSchema = Type.Object(
  { _links: Type.Optional(CustomerRequestLinkDTOSchema) },
  { ref: 'LinkableCustomerRequestLinkDTO', additionalProperties: false },
)

export type LinkableCustomerRequestLinkDTO = Static<typeof LinkableCustomerRequestLinkDTOSchema>

export const LinkableUserLinkDTOSchema = Type.Object(
  { _links: Type.Optional(UserLinkDTOSchema) },
  { ref: 'LinkableUserLinkDTO', additionalProperties: false },
)

export type LinkableUserLinkDTO = Static<typeof LinkableUserLinkDTOSchema>

export const ResourceSchema = Type.Object(
  {
    contentAsByteArray: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    file: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    inputStream: Type.Optional(Type.Object({})),
    open: Type.Optional(Type.Boolean()),
    readable: Type.Optional(Type.Boolean()),
    uri: Type.Optional(Type.String({ format: 'uri' })),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Resource', additionalProperties: false },
)

export type Resource = Static<typeof ResourceSchema>

export const MultipartFileSchema = Type.Object(
  {
    bytes: Type.Optional(Type.Array(Type.String())),
    contentType: Type.Optional(Type.String()),
    empty: Type.Optional(Type.Boolean()),
    inputStream: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    originalFilename: Type.Optional(Type.String()),
    resource: Type.Optional(ResourceSchema),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'MultipartFile', additionalProperties: false },
)

export type MultipartFile = Static<typeof MultipartFileSchema>

export const OrganizationCreateDTOSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the organization. Must contain 1-200 characters.' }),
  },
  { ref: 'OrganizationCreateDTO', additionalProperties: false },
)

export type OrganizationCreateDTO = Static<typeof OrganizationCreateDTOSchema>

export const OrganizationDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    created: Type.Optional(DateDTOSchema),
    id: Type.Optional(
      Type.String({ description: 'A unique system generated ID for the organization.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the organization.' })),
    scimManaged: Type.Optional(
      Type.Boolean({
        description:
          'Returns if an organization is managed by scim. This field may not be present in some older organizations',
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description:
          'A unique system generated ID for the organization. This is identity from the group directory id',
      }),
    ),
  },
  { ref: 'OrganizationDTO', additionalProperties: false },
)

export type OrganizationDTO = Static<typeof OrganizationDTOSchema>

export const OrganizationServiceDeskUpdateDTOSchema = Type.Object(
  {
    organizationId: Type.Integer({
      description:
        "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
    }),
    serviceDeskId: Type.Optional(
      Type.String({ description: 'Service desk Id for which, organization needs to be updated' }),
    ),
  },
  { ref: 'OrganizationServiceDeskUpdateDTO' },
)

export type OrganizationServiceDeskUpdateDTO = Static<typeof OrganizationServiceDeskUpdateDTOSchema>

export const PagedDTOApprovalDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(ApprovalDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOApprovalDTO', additionalProperties: false },
)

export type PagedDTOApprovalDTO = Static<typeof PagedDTOApprovalDTOSchema>

export const PagedDTOArticleDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(ArticleDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOArticleDTO', additionalProperties: false },
)

export type PagedDTOArticleDTO = Static<typeof PagedDTOArticleDTOSchema>

export const PagedDTOAssetsWorkspaceDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(AssetsWorkspaceDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOAssetsWorkspaceDTO', additionalProperties: false },
)

export type PagedDTOAssetsWorkspaceDTO = Static<typeof PagedDTOAssetsWorkspaceDTOSchema>

export const PagedDTOCustomerRequestDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(CustomerRequestDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOCustomerRequestDTO', additionalProperties: false },
)

export type PagedDTOCustomerRequestDTO = Static<typeof PagedDTOCustomerRequestDTOSchema>

export const PagedDTOCustomerTransitionDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(CustomerTransitionDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOCustomerTransitionDTO', additionalProperties: false },
)

export type PagedDTOCustomerTransitionDTO = Static<typeof PagedDTOCustomerTransitionDTOSchema>

export const PagedDTOInsightWorkspaceDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(InsightWorkspaceDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOInsightWorkspaceDTO', additionalProperties: false },
)

export type PagedDTOInsightWorkspaceDTO = Static<typeof PagedDTOInsightWorkspaceDTOSchema>

export const PagedDTOIssueBeanSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(IssueBeanSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOIssueBean', additionalProperties: false },
)

export type PagedDTOIssueBean = Static<typeof PagedDTOIssueBeanSchema>

export const PagedDTOOrganizationDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(OrganizationDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOOrganizationDTO', additionalProperties: false },
)

export type PagedDTOOrganizationDTO = Static<typeof PagedDTOOrganizationDTOSchema>

export const QueueDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    fields: Type.Optional(
      Type.Array(Type.String(), { description: 'Fields returned for each request in the queue.' }),
    ),
    id: Type.Optional(Type.String({ description: 'ID for the queue.' })),
    issueCount: Type.Optional(
      Type.Integer({ description: 'The count of customer requests in the queue.' }),
    ),
    jql: Type.Optional(
      Type.String({ description: 'JQL query that filters reqeusts for the queue.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Short name for the queue.' })),
  },
  { ref: 'QueueDTO', additionalProperties: false },
)

export type QueueDTO = Static<typeof QueueDTOSchema>

export const PagedDTOQueueDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(QueueDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { ref: 'PagedDTOQueueDTO', additionalProperties: false },
)

export type PagedDTOQueueDTO = Static<typeof PagedDTOQueueDTOSchema>

export const PagedDTORequestTypeDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(RequestTypeDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTORequestTypeDTO', additionalProperties: false },
)

export type PagedDTORequestTypeDTO = Static<typeof PagedDTORequestTypeDTOSchema>

export const RequestTypeGroupDTOSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the request type group' })),
    name: Type.Optional(Type.String({ description: 'Name of the request type group.' })),
  },
  { ref: 'RequestTypeGroupDTO', additionalProperties: false },
)

export type RequestTypeGroupDTO = Static<typeof RequestTypeGroupDTOSchema>

export const PagedDTORequestTypeGroupDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(RequestTypeGroupDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTORequestTypeGroupDTO', additionalProperties: false },
)

export type PagedDTORequestTypeGroupDTO = Static<typeof PagedDTORequestTypeGroupDTOSchema>

export const PagedDTOServiceDeskDTOSchema = Type.Object(
  {
    _expands: Type.Optional(Type.Array(Type.String())),
    _links: Type.Optional(PagedLinkDTOSchema),
    isLastPage: Type.Optional(
      Type.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Number of items returned in the page.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Index of the first item returned in the page.' }),
    ),
    values: Type.Optional(
      Type.Array(ServiceDeskDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { ref: 'PagedDTOServiceDeskDTO', additionalProperties: false },
)

export type PagedDTOServiceDeskDTO = Static<typeof PagedDTOServiceDeskDTOSchema>

export const PropertyKeySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the property.', readOnly: true })),
    self: Type.Optional(Type.String({ description: 'The URL of the property.', readOnly: true })),
  },
  { ref: 'PropertyKey', additionalProperties: false, description: 'Property key details.' },
)

export type PropertyKey = Static<typeof PropertyKeySchema>

export const PropertyKeysSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(PropertyKeySchema, { description: 'Property key details.', readOnly: true }),
    ),
  },
  { ref: 'PropertyKeys', additionalProperties: false, description: 'List of property keys.' },
)

export type PropertyKeys = Static<typeof PropertyKeysSchema>

export const RequestCreateDTOSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description: '(Experimental) Shows extra information for the request channel.',
      }),
    ),
    form: Type.Optional(FormSchema),
    isAdfRequest: Type.Optional(
      Type.Boolean({
        description:
          '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
      }),
    ),
    raiseOnBehalfOf: Type.Optional(
      Type.String({
        description:
          'The `accountId` of the customer that the request is being raised on behalf of.',
      }),
    ),
    requestFieldValues: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'JSON map of Jira field IDs and their values representing the content of the request.',
      }),
    ),
    requestParticipants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of customers to participate in the request, as a list of `accountId` values.',
      }),
    ),
    requestTypeId: Type.Optional(
      Type.String({ description: 'ID of the request type for the request.' }),
    ),
    serviceDeskId: Type.Optional(
      Type.String({ description: 'ID of the service desk in which to create the request.' }),
    ),
  },
  { ref: 'RequestCreateDTO', additionalProperties: false },
)

export type RequestCreateDTO = Static<typeof RequestCreateDTOSchema>

export const RequestFieldValidationErrorDTOSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable explanation of why this field failed validation.',
      }),
    ),
  },
  { ref: 'RequestFieldValidationErrorDTO', additionalProperties: false },
)

export type RequestFieldValidationErrorDTO = Static<typeof RequestFieldValidationErrorDTOSchema>

export const RequestNotificationSubscriptionDTOSchema = Type.Object(
  {
    subscribed: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
      }),
    ),
  },
  { ref: 'RequestNotificationSubscriptionDTO', additionalProperties: false },
)

export type RequestNotificationSubscriptionDTO = Static<
  typeof RequestNotificationSubscriptionDTOSchema
>

export const RequestParticipantUpdateDTOSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
      }),
    ),
    usernames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  },
  { ref: 'RequestParticipantUpdateDTO', additionalProperties: false },
)

export type RequestParticipantUpdateDTO = Static<typeof RequestParticipantUpdateDTOSchema>

export const RequestTypeCreateDTOSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the request type on the service desk.' }),
    ),
    helpText: Type.Optional(
      Type.String({ description: 'Help text for the request type on the service desk.' }),
    ),
    issueTypeId: Type.Optional(
      Type.String({ description: 'ID of the request type to add to the service desk.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the request type on the service desk.' }),
    ),
  },
  { ref: 'RequestTypeCreateDTO', additionalProperties: false },
)

export type RequestTypeCreateDTO = Static<typeof RequestTypeCreateDTOSchema>

export const RequestTypePermissionCheckRequestDTOSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'The account ID of a user.' })),
    permissions: Type.Optional(
      Type.Array(Type.Union([Type.Literal('canCreateRequest'), Type.Literal('canAdminister')]), {
        description: 'List of requested permissions.',
      }),
    ),
    requestTypeIds: Type.Optional(
      Type.Array(Type.Integer(), { description: 'List of request type IDs.' }),
    ),
  },
  { ref: 'RequestTypePermissionCheckRequestDTO', additionalProperties: false },
)

export type RequestTypePermissionCheckRequestDTO = Static<
  typeof RequestTypePermissionCheckRequestDTOSchema
>

export const RequestTypePermissionCheckResponseSchema = Type.Object(
  {
    canAdminister: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of request type IDs for which the user has permission to administer.',
      }),
    ),
    canCreateRequest: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of request type IDs for which the user can create requests.',
      }),
    ),
  },
  { ref: 'RequestTypePermissionCheckResponse', additionalProperties: false },
)

export type RequestTypePermissionCheckResponse = Static<
  typeof RequestTypePermissionCheckResponseSchema
>

export const RequestValidationResultDTOSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'A single, human-readable summary describing why validation failed. Null when valid.',
      }),
    ),
    errorMessages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'General validation errors that are not attributable to a single field. Empty when valid.',
      }),
    ),
    fieldErrors: Type.Optional(
      Type.Array(RequestFieldValidationErrorDTOSchema, {
        description:
          'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
      }),
    ),
    formErrors: Type.Optional(
      Type.Array(FormValidationErrorDTOSchema, {
        description:
          'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
      }),
    ),
    reasonKey: Type.Optional(
      Type.String({
        description:
          'A machine-readable reason key categorising the overall failure. Null when valid.',
      }),
    ),
    valid: Type.Optional(
      Type.Boolean({
        description:
          'True when the payload is both structurally and semantically valid and safe to create.',
      }),
    ),
  },
  { ref: 'RequestValidationResultDTO', additionalProperties: false },
)

export type RequestValidationResultDTO = Static<typeof RequestValidationResultDTOSchema>

export const ServiceDeskCustomerDTOSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'List of users, specified by account IDs, to add to or remove from a service desk.',
      }),
    ),
    usernames: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  },
  { ref: 'ServiceDeskCustomerDTO', additionalProperties: false },
)

export type ServiceDeskCustomerDTO = Static<typeof ServiceDeskCustomerDTOSchema>

export const ServiceDeskCustomerInviteDTOSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: "Customer's name for display in the UI." }),
    ),
    email: Type.Optional(Type.String({ description: "Customer's email address." })),
  },
  { ref: 'ServiceDeskCustomerInviteDTO', additionalProperties: false },
)

export type ServiceDeskCustomerInviteDTO = Static<typeof ServiceDeskCustomerInviteDTOSchema>

export const SoftwareInfoDTOSchema = Type.Object(
  {
    _links: Type.Optional(SelfLinkDTOSchema),
    buildChangeSet: Type.Optional(
      Type.String({ description: 'Reference of the change set included in the build.' }),
    ),
    buildDate: Type.Optional(DateDTOSchema),
    isLicensedForUse: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the instance is licensed (true) or not (false).',
      }),
    ),
    platformVersion: Type.Optional(
      Type.String({ description: 'Jira Platform version upon which Service Desk is based.' }),
    ),
    version: Type.Optional(Type.String({ description: 'Jira Service Management version.' })),
  },
  { ref: 'SoftwareInfoDTO', additionalProperties: false },
)

export type SoftwareInfoDTO = Static<typeof SoftwareInfoDTOSchema>

export const UsersOrganizationUpdateDTOSchema = Type.Object(
  {
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of customers, specific by account IDs, to add to or remove from the organization.',
      }),
    ),
    organizationId: Type.Optional(
      Type.Integer({ description: 'The organizationId in which users need to be added' }),
    ),
    usernames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  },
  { ref: 'UsersOrganizationUpdateDTO' },
)

export type UsersOrganizationUpdateDTO = Static<typeof UsersOrganizationUpdateDTOSchema>

export const XB3ParentspanidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XB3SampledParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('0'), Type.Literal('1')])),
)
export const XB3SpanidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XB3TraceidParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const OAuth2SecurityScheme = {
  description: 'OAuth2 scopes for Jira',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.atlassian.com/authorize',
      scopes: {
        'delete:organization.property:jira-service-management':
          'Allows the app to delete organisation entity properties',
        'delete:organization.user:jira-service-management':
          'Allows the app to remove members from organisations',
        'delete:organization:jira-service-management': 'Allows the app to delete organisations',
        'delete:request.feedback:jira-service-management':
          'Allows the app to remove feedback data from requests',
        'delete:request.notification:jira-service-management':
          'Allows the app to remove the subscription status of the user from requests',
        'delete:request.participant:jira-service-management':
          'Allows the app to remove participants (user) data from requests',
        'delete:requesttype.property:jira-service-management':
          'Allows the app to delete request type entity properties',
        'delete:servicedesk.customer:jira-service-management':
          'Allows the app the delete customers from service desks',
        'delete:servicedesk.organization:jira-service-management':
          'Allows the app the delete organisations from service desks',
        'delete:servicedesk.property:jira-service-management':
          'Allows the app to delete service desk entity properties',
        'manage:jira-configuration':
          'Configure Jira settings that require the Jira administrators permission, for example, create projects and custom fields, view workflows, manage issue link types.',
        'manage:jira-project':
          'Create and edit project settings and create new project-level objects, for example, versions, components.',
        'manage:jira-webhook':
          'Manage Jira webhooks. Enables an OAuth app to register and unregister dynamic webhooks in Jira. It also provides for fetching of registered webhooks.',
        'manage:servicedesk-customer':
          'Manage Jira Service Management customers and organizations | Create, manage and delete customers and organizations.<br>Add and remove customers and organizations from service desks.',
        'read:customer:jira-service-management':
          'Allows the app to read customer accounts information',
        'read:jira-user':
          'View user information in Jira that you have access to, including usernames, email addresses, and avatars.',
        'read:jira-work':
          'Read project and issue data. Search for issues and objects associated with issues (such as attachments and worklogs).',
        'read:knowledgebase:jira-service-management':
          'Allows the app to search and list KB articles',
        'read:mail-logs.connectivity:jira-service-management':
          'Allows the app to read email connectivity logs',
        'read:mail-logs.processing:jira-service-management':
          'Allows the app to read incoming email processing logs',
        'read:organization.property:jira-service-management':
          'Allows the app to read organisation entity properties',
        'read:organization.user:jira-service-management':
          'Allows the app to read organisation membership information',
        'read:organization:jira-service-management':
          'Allows the app to read organisation information',
        'read:queue:jira-service-management': 'Allows the app to list queues',
        'read:request.action:jira-service-management':
          'Allows the app to read which actions can be performed on requests',
        'read:request.approval:jira-service-management':
          'Allows the app to read approval data from requests',
        'read:request.attachment:jira-service-management':
          'Allows the app to read attachment data from requests',
        'read:request.comment:jira-service-management':
          'Allows the app to read comment data from requests',
        'read:request.feedback:jira-service-management':
          'Allows the app to read feedback data from requests',
        'read:request.notification:jira-service-management':
          'Allows the app to read the subscription status of the user for requests',
        'read:request.participant:jira-service-management':
          'Allows the app to read participant (user) data from requests',
        'read:request.sla:jira-service-management': 'Allows the app to read SLA data from requests',
        'read:request.status:jira-service-management':
          'Allows the app to read status/transition data from requests',
        'read:request:jira-service-management': 'Allows the app to list & search requests',
        'read:requesttype.property:jira-service-management':
          'Allows the app to read request type desk entity properties',
        'read:requesttype:jira-service-management': 'Allows the app to list & search request types',
        'read:servicedesk-request':
          'Read customer request data, including approvals, attachments, comments, request participants, and status/transitions.<br>Read service desk and request types, including searching for request types and reading request type fields, properties and groups.',
        'read:servicedesk.customer:jira-service-management':
          'Allows the app the list customers of service desks',
        'read:servicedesk.organization:jira-service-management':
          'Allows the app to list organisations to service desks',
        'read:servicedesk.property:jira-service-management':
          'Allows the app to read service desk entity properties',
        'read:servicedesk:jira-service-management': 'Allows the app to list & search service desks',
        'write:customer:jira-service-management':
          'Allows the app to create customer accounts (user)',
        'write:jira-work':
          'Create and edit issues in Jira, post comments, create worklogs, and delete issues.',
        'write:organization.property:jira-service-management':
          'Allows the app to write organisation entity properties',
        'write:organization.user:jira-service-management':
          'Allows the app to add members to organisations',
        'write:organization:jira-service-management': 'Allows the app to create organisations',
        'write:request.approval:jira-service-management':
          'Allows the app to act on approvals of requests (e.g approve, deny, …)',
        'write:request.attachment:jira-service-management':
          'Allows the app to add attachments to requests',
        'write:request.comment:jira-service-management':
          'Allows the app to add comments to requests',
        'write:request.feedback:jira-service-management':
          'Allows the app to write feedback data on requests',
        'write:request.notification:jira-service-management':
          'Allows the app to change the subscription status of the user for requests',
        'write:request.participant:jira-service-management':
          'Allows the app to add participants (user) data from requests',
        'write:request.status:jira-service-management':
          'Allows the app to execute transitions on requests',
        'write:request:jira-service-management': 'Allows the app to create requests',
        'write:requesttype.property:jira-service-management':
          'Allows the app to write request type entity properties',
        'write:requesttype:jira-service-management':
          'Allows the app to create or modify request types',
        'write:servicedesk-request':
          'Create and manage Jira Service Management requests | Create and edit customer requests, including add comments and attachments, approve, share (add request participants), subscribe, and transition.',
        'write:servicedesk.customer:jira-service-management':
          'Allows the app the add customers to service desks',
        'write:servicedesk.organization:jira-service-management':
          'Allows the app the add organisations to service desks',
        'write:servicedesk.property:jira-service-management':
          'Allows the app to write service desk entity properties',
        'write:servicedesk:jira-service-management':
          'Allows the app the add organisations, customers and request types to service desks',
      },
      tokenUrl: 'https://auth.atlassian.com/oauth/token',
    },
  },
  type: 'oauth2',
}
export const BasicAuthSecurityScheme = {
  description: 'You can access this resource via basic auth.',
  scheme: 'basic',
  type: 'http',
}
