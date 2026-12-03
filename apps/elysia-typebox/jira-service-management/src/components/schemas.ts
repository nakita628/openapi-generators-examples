import { t } from 'elysia'

export const AdditionalCommentDTOSchema = t.Object(
  { body: t.Optional(t.String({ description: 'Content of the comment.' })) },
  { additionalProperties: false },
)

export const SelfLinkDTOSchema = t.Object(
  { self: t.Optional(t.String({ format: 'uri' })) },
  { additionalProperties: false },
)

export const UserLinkDTOSchema = t.Object(
  {
    avatarUrls: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
      }),
    ),
    jiraRest: t.Optional(
      t.String({ format: 'uri', description: 'REST API URL for the customer.' }),
    ),
    self: t.Optional(t.String({ format: 'uri' })),
  },
  { additionalProperties: false },
)

export const UserDTOSchema = t.Object(
  {
    _links: t.Optional(UserLinkDTOSchema),
    accountId: t.Optional(
      t.String({
        description:
          'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: t.Optional(
      t.Boolean({ description: 'Indicates if the customer is active (true) or inactive (false)' }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
      }),
    ),
    emailAddress: t.Optional(
      t.String({
        description:
          "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApproverDTOSchema = t.Object(
  {
    approver: t.Optional(UserDTOSchema),
    approverDecision: t.Optional(
      t.UnionEnum(['approved', 'declined', 'pending'], {
        description: 'Decision made by the approver.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DateDTOSchema = t.Object(
  {
    epochMillis: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
      }),
    ),
    friendly: t.Optional(t.String({ description: 'Date in a user-friendly text format.' })),
    iso8601: t.Optional(t.String({ description: 'Date in ISO8601 format.' })),
    jira: t.Optional(
      t.String({
        description:
          'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApprovalDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    approvers: t.Optional(
      t.Array(ApproverDTOSchema, {
        description: 'Detailed list of the users who must provide a response to the approval.',
      }),
    ),
    canAnswerApproval: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
      }),
    ),
    completedDate: t.Optional(DateDTOSchema),
    createdDate: t.Optional(DateDTOSchema),
    finalDecision: t.Optional(
      t.UnionEnum(['approved', 'declined', 'pending'], {
        description: 'Outcome of the approval, based on the approvals provided by all approvers.',
        default: undefined,
      }),
    ),
    id: t.Optional(t.String({ description: 'ID of the approval.' })),
    name: t.Optional(
      t.String({ description: 'Description of the approval being sought or provided.' }),
    ),
  },
  { additionalProperties: false },
)

export const ApprovalDecisionRequestDTOSchema = t.Object(
  {
    decision: t.Optional(
      t.UnionEnum(['approve', 'decline'], {
        description: 'Response to the approval request.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ContentDTOSchema = t.Object(
  {
    iframeSrc: t.Optional(
      t.String({
        description:
          'Url containing the body of the article (without title), suitable for rendering in an iframe',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SourceDTOSchema = t.Object({
  type: t.Optional(t.Literal('confluence', { description: 'Type of the knowledge base source' })),
})

export const ArticleDTOSchema = t.Object(
  {
    content: t.Optional(ContentDTOSchema),
    excerpt: t.Optional(
      t.String({ description: 'Excerpt of the article which matches the given query string.' }),
    ),
    source: t.Optional(SourceDTOSchema),
    title: t.Optional(t.String({ description: 'Title of the article.' })),
  },
  { additionalProperties: false },
)

export const AssetsWorkspaceDTOSchema = t.Object(
  {
    workspaceId: t.Optional(
      t.String({
        description: 'The workspace ID used as the identifier to access the Assets REST API.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of an Assets workspace ID.' },
)

export const AttachmentCreateDTOSchema = t.Object(
  {
    additionalComment: t.Optional(AdditionalCommentDTOSchema),
    public: t.Optional(
      t.Boolean({
        description: 'Controls whether the comment and its attachments are visible to customers',
      }),
    ),
    temporaryAttachmentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of IDs for the temporary attachments to be added to the customer request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedLinkDTOSchema = t.Object(
  {
    base: t.Optional(t.String({ format: 'uri', description: 'Base URL for the REST API calls.' })),
    context: t.Optional(t.String()),
    next: t.Optional(
      t.String({ format: 'uri', description: 'REST API URL for the next page, if there is one.' }),
    ),
    prev: t.Optional(
      t.String({
        format: 'uri',
        description: 'REST API URL for the previous page, if there is one.',
      }),
    ),
    self: t.Optional(
      t.String({ format: 'uri', description: 'REST API URL for the current page.' }),
    ),
  },
  { additionalProperties: false },
)

export const AttachmentLinkDTOSchema = t.Object(
  {
    content: t.Optional(t.String({ format: 'uri', description: 'URL for the attachment.' })),
    jiraRest: t.Optional(
      t.String({ format: 'uri', description: 'REST API URL for the attachment' }),
    ),
    self: t.Optional(t.String({ format: 'uri' })),
    thumbnail: t.Optional(
      t.String({ format: 'uri', description: "URL for the attachment's thumbnail image." }),
    ),
  },
  { additionalProperties: false },
)

export const AttachmentDTOSchema = t.Object(
  {
    _links: t.Optional(AttachmentLinkDTOSchema),
    author: t.Optional(UserDTOSchema),
    created: t.Optional(DateDTOSchema),
    filename: t.Optional(t.String({ description: 'Filename of the item attached.' })),
    mimeType: t.Optional(t.String({ description: 'MIME type of the attachment.' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size of the attachment in bytes.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOAttachmentDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(AttachmentDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const RenderedValueDTOSchema = t.Object(
  { html: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const CommentDTOSchema = t.Object(
  {
    _expands: t.Optional(
      t.Array(t.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: t.Optional(SelfLinkDTOSchema),
    attachments: t.Optional(PagedDTOAttachmentDTOSchema),
    author: t.Optional(UserDTOSchema),
    body: t.Optional(t.String({ description: 'Content of the comment.' })),
    created: t.Optional(DateDTOSchema),
    id: t.Optional(t.String({ description: 'ID of the comment.' })),
    public: t.Optional(
      t.Boolean({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
    renderedBody: t.Optional(RenderedValueDTOSchema),
  },
  { additionalProperties: false },
)

export const AttachmentCreateResultDTOSchema = t.Object(
  { attachments: t.Optional(PagedDTOAttachmentDTOSchema), comment: t.Optional(CommentDTOSchema) },
  { additionalProperties: false },
)

export const AvatarUrlsBeanSchema = t.Object(
  {
    '16x16': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 16x16 pixel avatar." }),
    ),
    '24x24': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 24x24 pixel avatar." }),
    ),
    '32x32': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 32x32 pixel avatar." }),
    ),
    '48x48': t.Optional(
      t.String({ format: 'uri', description: "The URL of the item's 48x48 pixel avatar." }),
    ),
  },
  { additionalProperties: false },
)

export const CSATFeedbackFullDTOSchema = t.Object(
  {
    comment: t.Optional(AdditionalCommentDTOSchema),
    rating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A numeric representation of the rating, this must be an integer value between 1 and 5.',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'Indicates the type of feedback, supported values: `csat`.' }),
    ),
  },
  { additionalProperties: false },
)

export const ChangeDetailsSchema = t.Object(
  {
    field: t.ReadonlyOptional(
      t.String({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: t.ReadonlyOptional(
      t.String({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: t.ReadonlyOptional(
      t.String({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: t.ReadonlyOptional(
      t.String({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: t.ReadonlyOptional(
      t.String({ description: 'The details of the original value as a string.', readOnly: true }),
    ),
    to: t.ReadonlyOptional(
      t.String({ description: 'The details of the new value.', readOnly: true }),
    ),
    toString: t.ReadonlyOptional(
      t.String({ description: 'The details of the new value as a string.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A change item.' },
)

export const UserDetailsSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: t.ReadonlyOptional(
      t.String({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: t.ReadonlyOptional(
      t.String({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the user.', readOnly: true })),
    timeZone: t.ReadonlyOptional(
      t.String({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  },
)

export const HistoryMetadataParticipantSchema = t.Object(
  {
    avatarUrl: t.Optional(
      t.String({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'The display name of the user or system associated with a history record.',
      }),
    ),
    displayNameKey: t.Optional(
      t.String({
        description:
          'The key of the display name of the user or system associated with a history record.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'The ID of the user or system associated with a history record.' }),
    ),
    type: t.Optional(
      t.String({ description: 'The type of the user or system associated with a history record.' }),
    ),
    url: t.Optional(
      t.String({ description: 'The URL of the user or system associated with a history record.' }),
    ),
  },
  { description: 'Details of user or system associated with a issue history metadata item.' },
)

export const HistoryMetadataSchema = t.Object(
  {
    activityDescription: t.Optional(
      t.String({ description: 'The activity described in the history record.' }),
    ),
    activityDescriptionKey: t.Optional(
      t.String({ description: 'The key of the activity described in the history record.' }),
    ),
    actor: t.Optional(HistoryMetadataParticipantSchema),
    cause: t.Optional(HistoryMetadataParticipantSchema),
    description: t.Optional(t.String({ description: 'The description of the history record.' })),
    descriptionKey: t.Optional(
      t.String({ description: 'The description key of the history record.' }),
    ),
    emailDescription: t.Optional(
      t.String({
        description: 'The description of the email address associated the history record.',
      }),
    ),
    emailDescriptionKey: t.Optional(
      t.String({
        description: 'The description key of the email address associated the history record.',
      }),
    ),
    extraData: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional arbitrary information about the history record.',
      }),
    ),
    generator: t.Optional(HistoryMetadataParticipantSchema),
    type: t.Optional(t.String({ description: 'The type of the history record.' })),
  },
  { description: 'Details of issue history metadata.' },
)

export const ChangelogSchema = t.Object(
  {
    author: t.ReadonlyOptional(UserDetailsSchema),
    created: t.ReadonlyOptional(
      t.Date({ description: 'The date on which the change took place.', readOnly: true }),
    ),
    historyMetadata: t.ReadonlyOptional(HistoryMetadataSchema),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the changelog.', readOnly: true })),
    items: t.ReadonlyOptional(
      t.Array(ChangeDetailsSchema, { description: 'The list of items changed.', readOnly: true }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  },
)

export const CommentCreateDTOSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'Content of the comment.' })),
    public: t.Optional(
      t.Boolean({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerCreateDTOSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: "Customer's name for display in the UI." })),
    email: t.Optional(t.String({ description: "Customer's email address." })),
    fullName: t.Optional(t.String({ description: "Deprecated, please use 'displayName'." })),
  },
  { additionalProperties: false },
)

export const CustomerRequestActionDTOSchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description: 'Indicates whether the user can undertake the action (true) or not (false).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerRequestActionsDTOSchema = t.Object(
  {
    addAttachment: t.Optional(CustomerRequestActionDTOSchema),
    addComment: t.Optional(CustomerRequestActionDTOSchema),
    addParticipant: t.Optional(CustomerRequestActionDTOSchema),
    removeParticipant: t.Optional(CustomerRequestActionDTOSchema),
  },
  { additionalProperties: false },
)

export const RequestTypeFieldValueDTOSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(t.Array(Self, { description: 'List of child fields.' })),
      label: t.Optional(t.String({ description: 'Label for the field.' })),
      value: t.Optional(t.String({ description: 'Value of the field.' })),
    },
    { additionalProperties: false },
  ),
)

export const JsonTypeBeanSchema = t.Object(
  {
    configuration: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: t.ReadonlyOptional(
      t.String({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      }),
    ),
    items: t.ReadonlyOptional(
      t.String({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: t.ReadonlyOptional(
      t.String({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: t.Readonly(t.String({ description: 'The data type of the field.', readOnly: true })),
  },
  { additionalProperties: false, description: 'The schema of a field.' },
)

export const RequestTypeFieldDTOSchema = t.Object(
  {
    defaultValues: t.Optional(
      t.Array(RequestTypeFieldValueDTOSchema, {
        description: 'List of default values for the field.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the field.' })),
    fieldId: t.Optional(t.String({ description: 'ID of the field.' })),
    jiraSchema: t.Optional(JsonTypeBeanSchema),
    name: t.Optional(t.String({ description: 'Name of the field.' })),
    presetValues: t.Optional(
      t.Array(t.String(), { description: 'List of preset values for the field.' }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Indicates if the field is required (true) or not (false).' }),
    ),
    validValues: t.Optional(
      t.Array(RequestTypeFieldValueDTOSchema, {
        description: 'List of valid values for the field.',
      }),
    ),
    visible: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const CustomerRequestCreateMetaDTOSchema = t.Object(
  {
    canAddRequestParticipants: t.Optional(
      t.Boolean({
        description: 'Flag indicating if participants can be added to a request (true) or not.',
      }),
    ),
    canRaiseOnBehalfOf: t.Optional(
      t.Boolean({
        description:
          'Flag indicating if a request can be raised on behalf of another user (true) or not.',
      }),
    ),
    requestTypeFields: t.Optional(
      t.Array(RequestTypeFieldDTOSchema, {
        description: 'List of the fields included in this request.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerRequestLinkDTOSchema = t.Object(
  {
    agent: t.Optional(
      t.String({ format: 'uri', description: 'Jira agent view URL for the request.' }),
    ),
    jiraRest: t.Optional(t.String({ format: 'uri', description: 'REST API URL for the request.' })),
    self: t.Optional(t.String({ format: 'uri' })),
    web: t.Optional(t.String({ format: 'uri', description: 'Web URL for the request.' })),
  },
  { additionalProperties: false },
)

export const PagedDTOCommentDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(CommentDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerRequestStatusDTOSchema = t.Object(
  {
    status: t.Optional(t.String({ description: 'Name of the status condition.' })),
    statusCategory: t.Optional(
      t.UnionEnum(['UNDEFINED', 'NEW', 'INDETERMINATE', 'DONE'], {
        description: 'Status category the status belongs to.',
        default: undefined,
      }),
    ),
    statusDate: t.Optional(DateDTOSchema),
  },
  { additionalProperties: false },
)

export const PagedDTOUserDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(UserDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerRequestFieldValueDTOSchema = t.Object(
  {
    fieldId: t.Optional(t.String({ description: 'ID of the field.' })),
    label: t.Optional(t.String({ description: 'Text label for the field.' })),
    renderedValue: t.Optional(
      t.Object({}, { description: 'Value of the field rendered in the UI.' }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { additionalProperties: false },
)

export const RequestTypeIconLinkDTOSchema = t.Object(
  {
    iconUrls: t.Optional(
      t.Record(t.String(), t.String({ format: 'uri' }), {
        description: 'URLs for the request type icons.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestTypeIconDTOSchema = t.Object(
  {
    _links: t.Optional(RequestTypeIconLinkDTOSchema),
    id: t.Optional(t.String({ description: 'ID of the request type icon.' })),
  },
  { additionalProperties: false },
)

export const RequestTypeDTOSchema = t.Object(
  {
    _expands: t.Optional(
      t.Array(t.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: t.Optional(SelfLinkDTOSchema),
    canCreateRequest: t.Optional(
      t.Boolean({
        description: 'Whether the user has permission to create a request with this request type.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the request type.' })),
    fields: t.Optional(CustomerRequestCreateMetaDTOSchema),
    groupIds: t.Optional(
      t.Array(t.String(), {
        description: 'List of the request type groups the request type belongs to.',
      }),
    ),
    helpText: t.Optional(t.String({ description: 'Help text for the request type.' })),
    icon: t.Optional(RequestTypeIconDTOSchema),
    id: t.Optional(t.String({ description: 'ID for the request type.' })),
    issueTypeId: t.Optional(
      t.String({ description: 'ID of the issue type the request type is based upon.' }),
    ),
    name: t.Optional(t.String({ description: 'Short name for the request type.' })),
    portalId: t.Optional(
      t.String({
        description: 'ID of the customer portal associated with the service desk project.',
      }),
    ),
    practice: t.Optional(t.String({ description: "The request type's practice" })),
    restrictionStatus: t.Optional(
      t.UnionEnum(['OPEN', 'RESTRICTED'], {
        description: 'Whether request type is restricted or not.',
        default: undefined,
      }),
    ),
    serviceDeskId: t.Optional(
      t.String({ description: 'ID of the service desk the request type belongs to.' }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceDeskDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    id: t.Optional(t.String({ description: 'ID of the service desk.' })),
    projectId: t.Optional(
      t.String({ description: 'ID of the peer project for the service desk.' }),
    ),
    projectKey: t.Optional(
      t.String({ description: 'Key of the peer project of the service desk.' }),
    ),
    projectName: t.Optional(t.String({ description: 'Name of the project and service desk.' })),
    projectTypeKey: t.Optional(t.String({ description: 'Key of the project type.' })),
  },
  { additionalProperties: false },
)

export const DurationDTOSchema = t.Object(
  {
    friendly: t.Optional(t.String({ description: 'Duration in a user-friendly text format.' })),
    millis: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Duration in milliseconds.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SlaInformationCompletedCycleDTOSchema = t.Object(
  {
    breachTime: t.Optional(DateDTOSchema),
    breached: t.Optional(
      t.Boolean({
        description: 'Indicates if the SLA (duration) was exceeded (true) or not (false).',
      }),
    ),
    elapsedTime: t.Optional(DurationDTOSchema),
    goalDuration: t.Optional(DurationDTOSchema),
    remainingTime: t.Optional(DurationDTOSchema),
    startTime: t.Optional(DateDTOSchema),
    stopTime: t.Optional(DateDTOSchema),
  },
  { additionalProperties: false },
)

export const SlaInformationOngoingCycleDTOSchema = t.Object(
  {
    breachTime: t.Optional(DateDTOSchema),
    breached: t.Optional(
      t.Boolean({
        description: 'Indicates whether the SLA has been breached (true) or not (false).',
      }),
    ),
    elapsedTime: t.Optional(DurationDTOSchema),
    goalDuration: t.Optional(DurationDTOSchema),
    paused: t.Optional(
      t.Boolean({ description: 'Indicates whether the SLA is paused (true) or not (false).' }),
    ),
    remainingTime: t.Optional(DurationDTOSchema),
    startTime: t.Optional(DateDTOSchema),
    withinCalendarHours: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SlaInformationDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    completedCycles: t.Optional(
      t.Array(SlaInformationCompletedCycleDTOSchema, {
        description: 'List of completed cycles for the SLA.',
      }),
    ),
    id: t.Optional(t.String({ description: 'ID of the Service Level Agreement (SLA).' })),
    name: t.Optional(t.String({ description: 'Description of the SLA.' })),
    ongoingCycle: t.Optional(SlaInformationOngoingCycleDTOSchema),
    slaDisplayFormat: t.Optional(
      t.String({ description: 'Format in which SLA is to be displayed in the UI' }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOSlaInformationDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(SlaInformationDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOCustomerRequestStatusDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(CustomerRequestStatusDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CustomerRequestDTOSchema = t.Object(
  {
    _expands: t.Optional(
      t.Array(t.String(), {
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: t.Optional(CustomerRequestLinkDTOSchema),
    actions: t.Optional(CustomerRequestActionsDTOSchema),
    attachments: t.Optional(PagedDTOAttachmentDTOSchema),
    comments: t.Optional(PagedDTOCommentDTOSchema),
    createdDate: t.Optional(DateDTOSchema),
    currentStatus: t.Optional(CustomerRequestStatusDTOSchema),
    issueId: t.Optional(t.String({ description: 'ID of the request, as the peer issue ID.' })),
    issueKey: t.Optional(t.String({ description: 'Key of the request, as the peer issue key.' })),
    participants: t.Optional(PagedDTOUserDTOSchema),
    reporter: t.Optional(UserDTOSchema),
    requestFieldValues: t.Optional(
      t.Array(CustomerRequestFieldValueDTOSchema, {
        description:
          'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
      }),
    ),
    requestType: t.Optional(RequestTypeDTOSchema),
    requestTypeId: t.Optional(t.String({ description: 'ID of the request type for the request.' })),
    serviceDesk: t.Optional(ServiceDeskDTOSchema),
    serviceDeskId: t.Optional(
      t.String({ description: 'ID of the service desk the request belongs to.' }),
    ),
    sla: t.Optional(PagedDTOSlaInformationDTOSchema),
    status: t.Optional(PagedDTOCustomerRequestStatusDTOSchema),
    summary: t.Optional(t.String({ description: 'Summary of the request created' })),
  },
  { additionalProperties: false },
)

export const CustomerTransitionDTOSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the transition.' })),
    name: t.Optional(t.String({ description: 'Name of the transition.' })),
  },
  { additionalProperties: false },
)

export const CustomerTransitionExecutionDTOSchema = t.Object(
  {
    additionalComment: t.Optional(AdditionalCommentDTOSchema),
    id: t.Optional(t.String({ description: 'ID of the transition to be performed.' })),
  },
  { additionalProperties: false },
)

export const EntityPropertySchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'The key of the property. Required on create and update.' }),
    ),
    value: t.Optional(t.Unknown()),
  },
  {
    additionalProperties: false,
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  },
)

export const I18nErrorMessageSchema = t.Object(
  { i18nKey: t.Optional(t.String()), parameters: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const ErrorResponseSchema = t.Object(
  { errorMessage: t.Optional(t.String()), i18nErrorMessage: t.Optional(I18nErrorMessageSchema) },
  { additionalProperties: false },
)

export const ExpandableSchema = t.Object(
  { _expands: t.Optional(t.Array(t.String())) },
  { additionalProperties: false },
)

export const FieldMetadataSchema = t.Object(
  {
    allowedValues: t.ReadonlyOptional(
      t.Array(t.Unknown(), {
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: t.ReadonlyOptional(
      t.String({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: t.ReadonlyOptional(t.Unknown()),
    hasDefaultValue: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether the field has a default value.', readOnly: true }),
    ),
    key: t.Readonly(t.String({ description: 'The key of the field.', readOnly: true })),
    name: t.Readonly(t.String({ description: 'The name of the field.', readOnly: true })),
    operations: t.Readonly(
      t.Array(t.String({ readOnly: true }), {
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    ),
    required: t.Readonly(
      t.Boolean({ description: 'Whether the field is required.', readOnly: true }),
    ),
    schema: t.Readonly(JsonTypeBeanSchema),
  },
  { additionalProperties: false, description: 'The metadata describing an issue field.' },
)

export const JsonNodeSchema = t.Object(
  {
    array: t.Optional(t.Boolean()),
    bigDecimal: t.Optional(t.Boolean()),
    bigInteger: t.Optional(t.Boolean()),
    bigIntegerValue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    binary: t.Optional(t.Boolean()),
    binaryValue: t.Optional(t.Array(t.String({ format: 'byte' }))),
    boolean: t.Optional(t.Boolean()),
    booleanValue: t.Optional(t.Boolean()),
    containerNode: t.Optional(t.Boolean()),
    decimalValue: t.Optional(t.Number()),
    double: t.Optional(t.Boolean()),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    elements: t.Optional(t.Object({})),
    fieldNames: t.Optional(t.Object({})),
    fields: t.Optional(t.Object({})),
    floatingPointNumber: t.Optional(t.Boolean()),
    int: t.Optional(t.Boolean()),
    intValue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    integralNumber: t.Optional(t.Boolean()),
    long: t.Optional(t.Boolean()),
    longValue: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    missingNode: t.Optional(t.Boolean()),
    null: t.Optional(t.Boolean()),
    number: t.Optional(t.Boolean()),
    numberType: t.Optional(
      t.UnionEnum(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL'], {
        default: undefined,
      }),
    ),
    numberValue: t.Optional(t.Number()),
    object: t.Optional(t.Boolean()),
    pojo: t.Optional(t.Boolean()),
    textValue: t.Optional(t.String()),
    textual: t.Optional(t.Boolean()),
    valueAsBoolean: t.Optional(t.Boolean()),
    valueAsDouble: t.Optional(t.Number({ format: 'double' })),
    valueAsInt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    valueAsLong: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    valueAsText: t.Optional(t.String()),
    valueNode: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const FormAnswerSchema = t.Object(
  {
    adf: t.Optional(JsonNodeSchema),
    choices: t.Optional(t.Array(t.String(), { description: 'IDs of selected choices' })),
    date: t.Optional(t.String({ description: 'Answer in date format (yyyy-MM-dd)' })),
    files: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Answer in free text format' })),
    time: t.Optional(t.String({ description: 'Answer in timestamp format (HH:mm)' })),
    users: t.Optional(t.Array(t.String(), { description: 'IDs of selected users' })),
  },
  { additionalProperties: false },
)

export const FormSchema = t.Object({
  answers: t.Optional(
    t.Record(t.String(), FormAnswerSchema, {
      description:
        'JSON mapping of form field answers containing form field IDs and corresponding values.',
    }),
  ),
})

export const FormValidationErrorContextDTOSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'ID of the form entity related to the validation error.' }),
    ),
    type: t.Optional(
      t.String({ description: 'Type of form entity related to the validation error.' }),
    ),
  },
  { additionalProperties: false },
)

export const FormValidationErrorDTOSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Machine-readable validation error code.' })),
    context: t.Optional(
      t.Array(FormValidationErrorContextDTOSchema, {
        description: 'Identifies the form entity that caused the validation error.',
      }),
    ),
    detail: t.Optional(t.String({ description: 'Detailed validation error message.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(t.String({ description: 'Short summary of the validation error.' })),
  },
  { additionalProperties: false },
)

export const I18nErrorMessageDTOSchema = t.Object(
  {
    i18nKey: t.Optional(
      t.String({ description: 'Internationalization key for the error message.' }),
    ),
    parameters: t.Optional(
      t.Array(t.String(), {
        description: 'Parameters used to render the internationalized error message.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FormValidationErrorResponseDTOSchema = t.Object(
  {
    errorMessage: t.Optional(t.String({ description: 'Description of the error.' })),
    errors: t.Optional(
      t.Array(FormValidationErrorDTOSchema, { description: 'A list of validation errors.' }),
    ),
    i18nErrorMessage: t.Optional(I18nErrorMessageDTOSchema),
  },
  { additionalProperties: false },
)

export const IncludedFieldsSchema = t.Object(
  {
    actuallyIncluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    excluded: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    included: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  },
  { additionalProperties: false },
)

export const InputStreamSourceSchema = t.Object(
  { inputStream: t.Optional(t.Object({})) },
  { additionalProperties: false },
)

export const InsightWorkspaceDTOSchema = t.Object(
  {
    workspaceId: t.Optional(
      t.String({
        description: 'The workspace ID used as the identifier to access the Insight REST API.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Details of an insight workspace ID.' },
)

export const PageOfChangelogsSchema = t.Object(
  {
    histories: t.ReadonlyOptional(
      t.Array(ChangelogSchema, { description: 'The list of changelogs.', readOnly: true }),
    ),
    maxResults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'A page of changelogs.' },
)

export const IssueUpdateMetadataSchema = t.Object(
  { fields: t.ReadonlyOptional(t.Record(t.String(), FieldMetadataSchema, { readOnly: true })) },
  { description: 'A list of editable field details.' },
)

export const SimpleLinkSchema = t.Object(
  {
    href: t.Optional(t.String()),
    iconClass: t.Optional(t.String()),
    id: t.Optional(t.String()),
    label: t.Optional(t.String()),
    styleClass: t.Optional(t.String()),
    title: t.Optional(t.String()),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    additionalProperties: false,
    description: 'Details about the operations available in this version.',
  },
)

export const LinkGroupSchema = t.Recursive((Self) =>
  t.Object(
    {
      groups: t.Optional(t.Array(Self)),
      header: t.Optional(SimpleLinkSchema),
      id: t.Optional(t.String()),
      links: t.Optional(t.Array(SimpleLinkSchema)),
      styleClass: t.Optional(t.String()),
      weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    },
    {
      additionalProperties: false,
      description: 'Details a link group, which defines issue operations.',
    },
  ),
)

export const OperationsSchema = t.Object(
  {
    linkGroups: t.ReadonlyOptional(
      t.Array(LinkGroupSchema, {
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details of the operations that can be performed on the issue.' },
)

export const UpdatedProjectCategorySchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The description of the project category.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the project category.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'A project category.' },
)

export const ProjectDetailsSchema = t.Object(
  {
    avatarUrls: t.ReadonlyOptional(AvatarUrlsBeanSchema),
    id: t.Optional(t.String({ description: 'The ID of the project.' })),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the project.', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the project.', readOnly: true })),
    projectCategory: t.ReadonlyOptional(UpdatedProjectCategorySchema),
    projectTypeKey: t.ReadonlyOptional(
      t.UnionEnum(['software', 'service_desk', 'business', 'product_discovery'], {
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
        default: undefined,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: t.ReadonlyOptional(
      t.Boolean({ description: 'Whether or not the project is simplified.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'Details about a project.' },
)

export const ScopeSchema = t.Object(
  {
    project: t.ReadonlyOptional(ProjectDetailsSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['PROJECT', 'TEMPLATE'], {
        description: 'The type of scope.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  },
)

export const StatusCategorySchema = t.Object(
  {
    colorName: t.ReadonlyOptional(
      t.String({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the status category.',
        readOnly: true,
      }),
    ),
    key: t.ReadonlyOptional(
      t.String({ description: 'The key of the status category.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the status category.', readOnly: true }),
    ),
    self: t.ReadonlyOptional(
      t.String({ description: 'The URL of the status category.', readOnly: true }),
    ),
  },
  { description: 'A status category.' },
)

export const StatusDetailsSchema = t.Object(
  {
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of the status.', readOnly: true }),
    ),
    iconUrl: t.ReadonlyOptional(
      t.String({
        description: 'The URL of the icon used to represent the status.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the status.', readOnly: true })),
    name: t.ReadonlyOptional(t.String({ description: 'The name of the status.', readOnly: true })),
    scope: t.ReadonlyOptional(ScopeSchema),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the status.', readOnly: true })),
    statusCategory: t.ReadonlyOptional(StatusCategorySchema),
  },
  { description: 'A status.' },
)

export const IssueTransitionSchema = t.Object(
  {
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      }),
    ),
    fields: t.ReadonlyOptional(
      t.Record(t.String(), FieldMetadataSchema, {
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      }),
    ),
    hasScreen: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      }),
    ),
    isAvailable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether the transition is available to be performed.',
        readOnly: true,
      }),
    ),
    isConditional: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      }),
    ),
    isGlobal: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      }),
    ),
    isInitial: t.ReadonlyOptional(
      t.Boolean({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      }),
    ),
    looped: t.Optional(t.Boolean()),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the issue transition.', readOnly: true }),
    ),
    to: t.ReadonlyOptional(StatusDetailsSchema),
  },
  { description: 'Details of an issue transition.' },
)

export const IssueBeanSchema = t.Object(
  {
    changelog: t.ReadonlyOptional(PageOfChangelogsSchema),
    editmeta: t.ReadonlyOptional(IssueUpdateMetadataSchema),
    expand: t.ReadonlyOptional(
      t.String({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: t.Optional(t.Record(t.String(), t.Unknown())),
    fieldsToInclude: t.Optional(IncludedFieldsSchema),
    id: t.ReadonlyOptional(t.String({ description: 'The ID of the issue.', readOnly: true })),
    key: t.ReadonlyOptional(t.String({ description: 'The key of the issue.', readOnly: true })),
    names: t.ReadonlyOptional(
      t.Record(t.String(), t.String({ readOnly: true }), {
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: t.ReadonlyOptional(OperationsSchema),
    properties: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: t.ReadonlyOptional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: t.ReadonlyOptional(
      t.Record(t.String(), JsonTypeBeanSchema, {
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({ format: 'uri', description: 'The URL of the issue details.', readOnly: true }),
    ),
    transitions: t.ReadonlyOptional(
      t.Array(IssueTransitionSchema, {
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: t.ReadonlyOptional(
      t.Record(t.String(), t.Record(t.String(), t.Unknown(), { readOnly: true }), {
        description: 'The versions of each field on the issue.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false, description: 'Details about an issue.' },
)

export const LinkableSchema = t.Object(
  { _links: t.Optional(SelfLinkDTOSchema) },
  { additionalProperties: false },
)

export const LinkableAttachmentLinkDTOSchema = t.Object(
  { _links: t.Optional(AttachmentLinkDTOSchema) },
  { additionalProperties: false },
)

export const LinkableCustomerRequestLinkDTOSchema = t.Object(
  { _links: t.Optional(CustomerRequestLinkDTOSchema) },
  { additionalProperties: false },
)

export const LinkableUserLinkDTOSchema = t.Object(
  { _links: t.Optional(UserLinkDTOSchema) },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    contentAsByteArray: t.Optional(t.Array(t.String({ format: 'byte' }))),
    description: t.Optional(t.String()),
    file: t.Optional(t.File()),
    filename: t.Optional(t.String()),
    inputStream: t.Optional(t.Object({})),
    open: t.Optional(t.Boolean()),
    readable: t.Optional(t.Boolean()),
    uri: t.Optional(t.String({ format: 'uri' })),
    url: t.Optional(t.String({ format: 'url' })),
  },
  { additionalProperties: false },
)

export const MultipartFileSchema = t.Object(
  {
    bytes: t.Optional(t.Array(t.String({ format: 'byte' }))),
    contentType: t.Optional(t.String()),
    empty: t.Optional(t.Boolean()),
    inputStream: t.Optional(t.Object({})),
    name: t.Optional(t.String()),
    originalFilename: t.Optional(t.String()),
    resource: t.Optional(ResourceSchema),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const OrganizationCreateDTOSchema = t.Object(
  { name: t.String({ description: 'Name of the organization. Must contain 1-200 characters.' }) },
  { additionalProperties: false },
)

export const OrganizationDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    created: t.Optional(DateDTOSchema),
    id: t.Optional(t.String({ description: 'A unique system generated ID for the organization.' })),
    name: t.Optional(t.String({ description: 'Name of the organization.' })),
    scimManaged: t.Optional(
      t.Boolean({
        description:
          'Returns if an organization is managed by scim. This field may not be present in some older organizations',
      }),
    ),
    uuid: t.Optional(
      t.String({
        description:
          'A unique system generated ID for the organization. This is identity from the group directory id',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OrganizationServiceDeskUpdateDTOSchema = t.Object({
  organizationId: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
  }),
  serviceDeskId: t.Optional(
    t.String({ description: 'Service desk Id for which, organization needs to be updated' }),
  ),
})

export const PagedDTOApprovalDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(ApprovalDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOArticleDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(ArticleDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOAssetsWorkspaceDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(AssetsWorkspaceDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOCustomerRequestDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(CustomerRequestDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOCustomerTransitionDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(CustomerTransitionDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOInsightWorkspaceDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(InsightWorkspaceDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOIssueBeanSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(IssueBeanSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOOrganizationDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(OrganizationDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const QueueDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    fields: t.Optional(
      t.Array(t.String(), { description: 'Fields returned for each request in the queue.' }),
    ),
    id: t.Optional(t.String({ description: 'ID for the queue.' })),
    issueCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The count of customer requests in the queue.',
      }),
    ),
    jql: t.Optional(t.String({ description: 'JQL query that filters reqeusts for the queue.' })),
    name: t.Optional(t.String({ description: 'Short name for the queue.' })),
  },
  { additionalProperties: false },
)

export const PagedDTOQueueDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(QueueDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTORequestTypeDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(RequestTypeDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const RequestTypeGroupDTOSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the request type group' })),
    name: t.Optional(t.String({ description: 'Name of the request type group.' })),
  },
  { additionalProperties: false },
)

export const PagedDTORequestTypeGroupDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(RequestTypeGroupDTOSchema, {
        description: 'Details of the items included in the page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PagedDTOServiceDeskDTOSchema = t.Object(
  {
    _expands: t.Optional(t.Array(t.String())),
    _links: t.Optional(PagedLinkDTOSchema),
    isLastPage: t.Optional(
      t.Boolean({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of items returned in the page.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: t.Optional(
      t.Array(ServiceDeskDTOSchema, { description: 'Details of the items included in the page.' }),
    ),
  },
  { additionalProperties: false },
)

export const PropertyKeySchema = t.Object(
  {
    key: t.ReadonlyOptional(t.String({ description: 'The key of the property.', readOnly: true })),
    self: t.ReadonlyOptional(t.String({ description: 'The URL of the property.', readOnly: true })),
  },
  { additionalProperties: false, description: 'Property key details.' },
)

export const PropertyKeysSchema = t.Object(
  {
    keys: t.ReadonlyOptional(
      t.Array(PropertyKeySchema, { description: 'Property key details.', readOnly: true }),
    ),
  },
  { additionalProperties: false, description: 'List of property keys.' },
)

export const RequestCreateDTOSchema = t.Object(
  {
    channel: t.Optional(
      t.String({ description: '(Experimental) Shows extra information for the request channel.' }),
    ),
    form: t.Optional(FormSchema),
    isAdfRequest: t.Optional(
      t.Boolean({
        description:
          '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
      }),
    ),
    raiseOnBehalfOf: t.Optional(
      t.String({
        description:
          'The `accountId` of the customer that the request is being raised on behalf of.',
      }),
    ),
    requestFieldValues: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'JSON map of Jira field IDs and their values representing the content of the request.',
      }),
    ),
    requestParticipants: t.Optional(
      t.Array(t.String(), {
        description:
          'List of customers to participate in the request, as a list of `accountId` values.',
      }),
    ),
    requestTypeId: t.Optional(t.String({ description: 'ID of the request type for the request.' })),
    serviceDeskId: t.Optional(
      t.String({ description: 'ID of the service desk in which to create the request.' }),
    ),
  },
  { additionalProperties: false },
)

export const RequestFieldValidationErrorDTOSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
      }),
    ),
    message: t.Optional(
      t.String({
        description: 'A human-readable explanation of why this field failed validation.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestNotificationSubscriptionDTOSchema = t.Object(
  {
    subscribed: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestParticipantUpdateDTOSchema = t.Object(
  {
    accountIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
      }),
    ),
    usernames: t.Optional(
      t.Array(t.String(), {
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestTypeCreateDTOSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description of the request type on the service desk.' }),
    ),
    helpText: t.Optional(
      t.String({ description: 'Help text for the request type on the service desk.' }),
    ),
    issueTypeId: t.Optional(
      t.String({ description: 'ID of the request type to add to the service desk.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the request type on the service desk.' })),
  },
  { additionalProperties: false },
)

export const RequestTypePermissionCheckRequestDTOSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'The account ID of a user.' })),
    permissions: t.Optional(
      t.Array(t.UnionEnum(['canCreateRequest', 'canAdminister'], { default: undefined }), {
        description: 'List of requested permissions.',
      }),
    ),
    requestTypeIds: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'List of request type IDs.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestTypePermissionCheckResponseSchema = t.Object(
  {
    canAdminister: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'List of request type IDs for which the user has permission to administer.',
      }),
    ),
    canCreateRequest: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'List of request type IDs for which the user can create requests.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RequestValidationResultDTOSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        description:
          'A single, human-readable summary describing why validation failed. Null when valid.',
      }),
    ),
    errorMessages: t.Optional(
      t.Array(t.String(), {
        description:
          'General validation errors that are not attributable to a single field. Empty when valid.',
      }),
    ),
    fieldErrors: t.Optional(
      t.Array(RequestFieldValidationErrorDTOSchema, {
        description:
          'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
      }),
    ),
    formErrors: t.Optional(
      t.Array(FormValidationErrorDTOSchema, {
        description:
          'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
      }),
    ),
    reasonKey: t.Optional(
      t.String({
        description:
          'A machine-readable reason key categorising the overall failure. Null when valid.',
      }),
    ),
    valid: t.Optional(
      t.Boolean({
        description:
          'True when the payload is both structurally and semantically valid and safe to create.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceDeskCustomerDTOSchema = t.Object(
  {
    accountIds: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'List of users, specified by account IDs, to add to or remove from a service desk.',
      }),
    ),
    usernames: t.Optional(
      t.Array(t.String(), {
        uniqueItems: true,
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceDeskCustomerInviteDTOSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: "Customer's name for display in the UI." })),
    email: t.Optional(t.String({ description: "Customer's email address." })),
  },
  { additionalProperties: false },
)

export const SoftwareInfoDTOSchema = t.Object(
  {
    _links: t.Optional(SelfLinkDTOSchema),
    buildChangeSet: t.Optional(
      t.String({ description: 'Reference of the change set included in the build.' }),
    ),
    buildDate: t.Optional(DateDTOSchema),
    isLicensedForUse: t.Optional(
      t.Boolean({
        description: 'Indicates whether the instance is licensed (true) or not (false).',
      }),
    ),
    platformVersion: t.Optional(
      t.String({ description: 'Jira Platform version upon which Service Desk is based.' }),
    ),
    version: t.Optional(t.String({ description: 'Jira Service Management version.' })),
  },
  { additionalProperties: false },
)

export const UsersOrganizationUpdateDTOSchema = t.Object({
  accountIds: t.Optional(
    t.Array(t.String(), {
      description:
        'List of customers, specific by account IDs, to add to or remove from the organization.',
    }),
  ),
  organizationId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The organizationId in which users need to be added',
    }),
  ),
  usernames: t.Optional(
    t.Array(t.String(), {
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    }),
  ),
})
