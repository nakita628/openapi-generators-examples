import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AdditionalCommentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the comment.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['body'].includes(key))))

export type AdditionalCommentDTO = Schema.Schema.Type<typeof AdditionalCommentDTOSchema>

export const SelfLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['self'].includes(key))))

export type SelfLinkDTO = Schema.Schema.Type<typeof SelfLinkDTOSchema>

export const UserLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarUrls: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
      }),
    ),
    jiraRest: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the customer.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['avatarUrls', 'jiraRest', 'self'].includes(key)),
  ),
)

export type UserLinkDTO = Schema.Schema.Type<typeof UserLinkDTOSchema>

export const UserDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      UserLinkDTOSchema.annotate({
        description: 'URLs for the customer record and related items.',
      }),
    ),
    accountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the customer is active (true) or inactive (false)',
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
      }),
    ),
    emailAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'accountId',
        'active',
        'displayName',
        'emailAddress',
        'key',
        'name',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type UserDTO = Schema.Schema.Type<typeof UserDTOSchema>

export const ApproverDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    approver: Schema.optionalKey(
      UserDTOSchema.annotate({ description: 'Details of the User who is providing approval.' }),
    ),
    approverDecision: Schema.optionalKey(
      Schema.Literals(['approved', 'declined', 'pending']).annotate({
        description: 'Decision made by the approver.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['approver', 'approverDecision'].includes(key)),
  ),
)

export type ApproverDTO = Schema.Schema.Type<typeof ApproverDTOSchema>

export const DateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    epochMillis: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
        }),
    ),
    friendly: Schema.optionalKey(
      Schema.String.annotate({ description: 'Date in a user-friendly text format.' }),
    ),
    iso8601: Schema.optionalKey(Schema.String.annotate({ description: 'Date in ISO8601 format.' })),
    jira: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['epochMillis', 'friendly', 'iso8601', 'jira'].includes(key)),
  ),
)

export type DateDTO = Schema.Schema.Type<typeof DateDTOSchema>

export const ApprovalDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'The REST API URL of the approval.' }),
    ),
    approvers: Schema.optionalKey(
      Schema.Array(ApproverDTOSchema).annotate({
        description: 'Detailed list of the users who must provide a response to the approval.',
      }),
    ),
    canAnswerApproval: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
      }),
    ),
    completedDate: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date the approval was completed.' }),
    ),
    createdDate: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date the approval was created.' }),
    ),
    finalDecision: Schema.optionalKey(
      Schema.Literals(['approved', 'declined', 'pending']).annotate({
        description: 'Outcome of the approval, based on the approvals provided by all approvers.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the approval.' })),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the approval being sought or provided.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'approvers',
        'canAnswerApproval',
        'completedDate',
        'createdDate',
        'finalDecision',
        'id',
        'name',
      ].includes(key),
    ),
  ),
)

export type ApprovalDTO = Schema.Schema.Type<typeof ApprovalDTOSchema>

export const ApprovalDecisionRequestDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    decision: Schema.optionalKey(
      Schema.Literals(['approve', 'decline']).annotate({
        description: 'Response to the approval request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['decision'].includes(key))))

export type ApprovalDecisionRequestDTO = Schema.Schema.Type<typeof ApprovalDecisionRequestDTOSchema>

export const ContentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    iframeSrc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Url containing the body of the article (without title), suitable for rendering in an iframe',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['iframeSrc'].includes(key))),
)

export type ContentDTO = Schema.Schema.Type<typeof ContentDTOSchema>

export const SourceDTOSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('confluence').annotate({ description: 'Type of the knowledge base source' }),
  ),
})

export type SourceDTO = Schema.Schema.Type<typeof SourceDTOSchema>

export const ArticleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(ContentDTOSchema),
    excerpt: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Excerpt of the article which matches the given query string.',
      }),
    ),
    source: Schema.optionalKey(SourceDTOSchema.annotate({ description: 'Source of the article.' })),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the article.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'excerpt', 'source', 'title'].includes(key)),
  ),
)

export type ArticleDTO = Schema.Schema.Type<typeof ArticleDTOSchema>

export const AssetsWorkspaceDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    workspaceId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The workspace ID used as the identifier to access the Assets REST API.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['workspaceId'].includes(key))),
  )
  .annotate({ description: 'Details of an Assets workspace ID.' })

export type AssetsWorkspaceDTO = Schema.Schema.Type<typeof AssetsWorkspaceDTOSchema>

export const AttachmentCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalComment: Schema.optionalKey(
      AdditionalCommentDTOSchema.annotate({ description: 'Additional content of the comment' }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Controls whether the comment and its attachments are visible to customers',
      }),
    ),
    temporaryAttachmentIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of IDs for the temporary attachments to be added to the customer request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additionalComment', 'public', 'temporaryAttachmentIds'].includes(key),
    ),
  ),
)

export type AttachmentCreateDTO = Schema.Schema.Type<typeof AttachmentCreateDTOSchema>

export const PagedLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    base: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Base URL for the REST API calls.',
      }),
    ),
    context: Schema.optionalKey(Schema.String),
    next: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the next page, if there is one.',
      }),
    ),
    prev: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the previous page, if there is one.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the current page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['base', 'context', 'next', 'prev', 'self'].includes(key)),
  ),
)

export type PagedLinkDTO = Schema.Schema.Type<typeof PagedLinkDTOSchema>

export const AttachmentLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'URL for the attachment.',
      }),
    ),
    jiraRest: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the attachment',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    thumbnail: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "URL for the attachment's thumbnail image.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'jiraRest', 'self', 'thumbnail'].includes(key)),
  ),
)

export type AttachmentLinkDTO = Schema.Schema.Type<typeof AttachmentLinkDTOSchema>

export const AttachmentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      AttachmentLinkDTOSchema.annotate({ description: 'Various URLs for the attachment.' }),
    ),
    author: Schema.optionalKey(
      UserDTOSchema.annotate({ description: 'Details of the user who attached the file.' }),
    ),
    created: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date the attachment was added.' }),
    ),
    filename: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filename of the item attached.' }),
    ),
    mimeType: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the attachment.' }),
    ),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Size of the attachment in bytes.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'author', 'created', 'filename', 'mimeType', 'size'].includes(key),
    ),
  ),
)

export type AttachmentDTO = Schema.Schema.Type<typeof AttachmentDTOSchema>

export const PagedDTOAttachmentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(AttachmentDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOAttachmentDTO = Schema.Schema.Type<typeof PagedDTOAttachmentDTOSchema>

export const RenderedValueDTOSchema = Schema.StructWithRest(
  Schema.Struct({ html: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['html'].includes(key))))

export type RenderedValueDTO = Schema.Schema.Type<typeof RenderedValueDTOSchema>

export const CommentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL link to the comment.' }),
    ),
    attachments: Schema.optionalKey(
      PagedDTOAttachmentDTOSchema.annotate({
        description: 'List of the attachments included in the comment.',
      }),
    ),
    author: Schema.optionalKey(
      UserDTOSchema.annotate({ description: 'Details of the customer who authored the comment.' }),
    ),
    body: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the comment.' })),
    created: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date the comment was created.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the comment.' })),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
    renderedBody: Schema.optionalKey(
      RenderedValueDTOSchema.annotate({ description: 'The rendered body of the comment.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_expands',
        '_links',
        'attachments',
        'author',
        'body',
        'created',
        'id',
        'public',
        'renderedBody',
      ].includes(key),
    ),
  ),
)

export type CommentDTO = Schema.Schema.Type<typeof CommentDTOSchema>

export const AttachmentCreateResultDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(
      PagedDTOAttachmentDTOSchema.annotate({ description: 'List of the attachments added.' }),
    ),
    comment: Schema.optionalKey(
      CommentDTOSchema.annotate({
        description: 'Details of the comment included with the attachments.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['attachments', 'comment'].includes(key)),
  ),
)

export type AttachmentCreateResultDTO = Schema.Schema.Type<typeof AttachmentCreateResultDTOSchema>

export const AvatarUrlsBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    '16x16': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 16x16 pixel avatar.",
      }),
    ),
    '24x24': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 24x24 pixel avatar.",
      }),
    ),
    '32x32': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 32x32 pixel avatar.",
      }),
    ),
    '48x48': Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the item's 48x48 pixel avatar.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['16x16', '24x24', '32x32', '48x48'].includes(key)),
  ),
)

export type AvatarUrlsBean = Schema.Schema.Type<typeof AvatarUrlsBeanSchema>

export const CSATFeedbackFullDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      AdditionalCommentDTOSchema.annotate({
        description: '(Optional) The comment provided with this feedback.',
      }),
    ),
    rating: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'A numeric representation of the rating, this must be an integer value between 1 and 5.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Indicates the type of feedback, supported values: `csat`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comment', 'rating', 'type'].includes(key)),
  ),
)

export type CSATFeedbackFullDTO = Schema.Schema.Type<typeof CSATFeedbackFullDTOSchema>

export const ChangeDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the field changed.', readOnly: true }),
    ),
    fieldId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the field changed.', readOnly: true }),
    ),
    fieldtype: Schema.optionalKey(
      Schema.String.annotate({ description: 'The type of the field changed.', readOnly: true }),
    ),
    from: Schema.optionalKey(
      Schema.String.annotate({ description: 'The details of the original value.', readOnly: true }),
    ),
    fromString: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The details of the original value as a string.',
        readOnly: true,
      }),
    ),
    to: Schema.optionalKey(
      Schema.String.annotate({ description: 'The details of the new value.', readOnly: true }),
    ),
    toString: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The details of the new value as a string.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['field', 'fieldId', 'fieldtype', 'from', 'fromString', 'to', 'toString'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A change item.' })

export type ChangeDetails = Schema.Schema.Type<typeof ChangeDetailsSchema>

export const UserDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      }),
    ),
    active: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user is active.', readOnly: true }),
    ),
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({ description: 'The avatars of the user.', readOnly: true }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      }),
    ),
    emailAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the user.', readOnly: true }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountId',
          'accountType',
          'active',
          'avatarUrls',
          'displayName',
          'emailAddress',
          'key',
          'name',
          'self',
          'timeZone',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const HistoryMetadataParticipantSchema = Schema.Struct({
  avatarUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to an avatar for the user or system associated with a history record.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the user or system associated with a history record.',
    }),
  ),
  displayNameKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key of the display name of the user or system associated with a history record.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user or system associated with a history record.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the user or system associated with a history record.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the user or system associated with a history record.',
    }),
  ),
}).annotate({
  description: 'Details of user or system associated with a issue history metadata item.',
})

export type HistoryMetadataParticipant = Schema.Schema.Type<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = Schema.Struct({
  activityDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The activity described in the history record.' }),
  ),
  activityDescriptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the activity described in the history record.',
    }),
  ),
  actor: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the user whose action created the history record.',
    }),
  ),
  cause: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the cause that triggered the creation the history record.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the history record.' }),
  ),
  descriptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description key of the history record.' }),
  ),
  emailDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the email address associated the history record.',
    }),
  ),
  emailDescriptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description key of the email address associated the history record.',
    }),
  ),
  extraData: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional arbitrary information about the history record.',
    }),
  ),
  generator: Schema.optionalKey(
    HistoryMetadataParticipantSchema.annotate({
      description: 'Details of the system that generated the history record.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the history record.' }),
  ),
}).annotate({ description: 'Details of issue history metadata.' })

export type HistoryMetadata = Schema.Schema.Type<typeof HistoryMetadataSchema>

export const ChangelogSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(
      UserDetailsSchema.annotate({ description: 'The user who made the change.', readOnly: true }),
    ),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date on which the change took place.', readOnly: true }),
    ),
    historyMetadata: Schema.optionalKey(
      HistoryMetadataSchema.annotate({
        description: 'The history metadata associated with the changed.',
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the changelog.', readOnly: true }),
    ),
    items: Schema.optionalKey(
      Schema.Array(ChangeDetailsSchema).annotate({
        description: 'The list of items changed.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['author', 'created', 'historyMetadata', 'id', 'items'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  })

export type Changelog = Schema.Schema.Type<typeof ChangelogSchema>

export const CommentCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the comment.' })),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the comment is public (true) or private/internal (false).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['body', 'public'].includes(key))),
)

export type CommentCreateDTO = Schema.Schema.Type<typeof CommentCreateDTOSchema>

export const CustomerCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: "Customer's name for display in the UI." }),
    ),
    email: Schema.optionalKey(Schema.String.annotate({ description: "Customer's email address." })),
    fullName: Schema.optionalKey(
      Schema.String.annotate({ description: "Deprecated, please use 'displayName'." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'email', 'fullName'].includes(key)),
  ),
)

export type CustomerCreateDTO = Schema.Schema.Type<typeof CustomerCreateDTOSchema>

export const CustomerRequestActionDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the user can undertake the action (true) or not (false).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['allowed'].includes(key))))

export type CustomerRequestActionDTO = Schema.Schema.Type<typeof CustomerRequestActionDTOSchema>

export const CustomerRequestActionsDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    addAttachment: Schema.optionalKey(
      CustomerRequestActionDTOSchema.annotate({
        description: 'Action of adding attachments to a request.',
      }),
    ),
    addComment: Schema.optionalKey(
      CustomerRequestActionDTOSchema.annotate({
        description: 'Action of adding comments to a request.',
      }),
    ),
    addParticipant: Schema.optionalKey(
      CustomerRequestActionDTOSchema.annotate({
        description: 'Action of adding participants to a request.',
      }),
    ),
    removeParticipant: Schema.optionalKey(
      CustomerRequestActionDTOSchema.annotate({
        description: 'Action of removing participants from a request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['addAttachment', 'addComment', 'addParticipant', 'removeParticipant'].includes(key),
    ),
  ),
)

export type CustomerRequestActionsDTO = Schema.Schema.Type<typeof CustomerRequestActionsDTOSchema>

type RequestTypeFieldValueDTOType = {
  children?: readonly RequestTypeFieldValueDTOType[]
  label?: string
  value?: string
}

export const RequestTypeFieldValueDTOSchema: Schema.Codec<RequestTypeFieldValueDTOType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      children: Schema.optionalKey(
        Schema.Array(Schema.suspend(() => RequestTypeFieldValueDTOSchema)).annotate({
          description: 'List of child fields.',
        }),
      ),
      label: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the field.' })),
      value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the field.' })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['children', 'label', 'value'].includes(key)),
    ),
  )

export type RequestTypeFieldValueDTO = Schema.Schema.Type<typeof RequestTypeFieldValueDTOSchema>

export const JsonTypeBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      }),
    ),
    custom: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      }),
    ),
    customId: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'If the field is a custom field, the custom ID of the field.',
          readOnly: true,
        }),
    ),
    items: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      }),
    ),
    system: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      }),
    ),
    type: Schema.String.annotate({ description: 'The data type of the field.', readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['configuration', 'custom', 'customId', 'items', 'system', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The schema of a field.' })

export type JsonTypeBean = Schema.Schema.Type<typeof JsonTypeBeanSchema>

export const RequestTypeFieldDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultValues: Schema.optionalKey(
      Schema.Array(RequestTypeFieldValueDTOSchema).annotate({
        description: 'List of default values for the field.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the field.' }),
    ),
    fieldId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the field.' })),
    jiraSchema: Schema.optionalKey(
      JsonTypeBeanSchema.annotate({
        description: 'Jira specific implementation details for the field in the UI.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the field.' })),
    presetValues: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'List of preset values for the field.' }),
    ),
    required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the field is required (true) or not (false).',
      }),
    ),
    validValues: Schema.optionalKey(
      Schema.Array(RequestTypeFieldValueDTOSchema).annotate({
        description: 'List of valid values for the field.',
      }),
    ),
    visible: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'defaultValues',
        'description',
        'fieldId',
        'jiraSchema',
        'name',
        'presetValues',
        'required',
        'validValues',
        'visible',
      ].includes(key),
    ),
  ),
)

export type RequestTypeFieldDTO = Schema.Schema.Type<typeof RequestTypeFieldDTOSchema>

export const CustomerRequestCreateMetaDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    canAddRequestParticipants: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Flag indicating if participants can be added to a request (true) or not.',
      }),
    ),
    canRaiseOnBehalfOf: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag indicating if a request can be raised on behalf of another user (true) or not.',
      }),
    ),
    requestTypeFields: Schema.optionalKey(
      Schema.Array(RequestTypeFieldDTOSchema).annotate({
        description: 'List of the fields included in this request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['canAddRequestParticipants', 'canRaiseOnBehalfOf', 'requestTypeFields'].includes(key),
    ),
  ),
)

export type CustomerRequestCreateMetaDTO = Schema.Schema.Type<
  typeof CustomerRequestCreateMetaDTOSchema
>

export const CustomerRequestLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    agent: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Jira agent view URL for the request.',
      }),
    ),
    jiraRest: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'REST API URL for the request.',
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    web: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'Web URL for the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['agent', 'jiraRest', 'self', 'web'].includes(key)),
  ),
)

export type CustomerRequestLinkDTO = Schema.Schema.Type<typeof CustomerRequestLinkDTOSchema>

export const PagedDTOCommentDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CommentDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOCommentDTO = Schema.Schema.Type<typeof PagedDTOCommentDTOSchema>

export const CustomerRequestStatusDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the status condition.' }),
    ),
    statusCategory: Schema.optionalKey(
      Schema.Literals(['UNDEFINED', 'NEW', 'INDETERMINATE', 'DONE']).annotate({
        description: 'Status category the status belongs to.',
      }),
    ),
    statusDate: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date on which the status was attained.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['status', 'statusCategory', 'statusDate'].includes(key)),
  ),
)

export type CustomerRequestStatusDTO = Schema.Schema.Type<typeof CustomerRequestStatusDTOSchema>

export const PagedDTOUserDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(UserDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOUserDTO = Schema.Schema.Type<typeof PagedDTOUserDTOSchema>

export const CustomerRequestFieldValueDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    fieldId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the field.' })),
    label: Schema.optionalKey(Schema.String.annotate({ description: 'Text label for the field.' })),
    renderedValue: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Value of the field rendered in the UI.' }),
    ),
    value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Value of the field.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fieldId', 'label', 'renderedValue', 'value'].includes(key)),
  ),
)

export type CustomerRequestFieldValueDTO = Schema.Schema.Type<
  typeof CustomerRequestFieldValueDTOSchema
>

export const RequestTypeIconLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    iconUrls: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ description: 'URLs for the request type icons.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['iconUrls'].includes(key))))

export type RequestTypeIconLinkDTO = Schema.Schema.Type<typeof RequestTypeIconLinkDTOSchema>

export const RequestTypeIconDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      RequestTypeIconLinkDTOSchema.annotate({
        description: 'Map of the URLs for the request type icons.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the request type icon.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links', 'id'].includes(key))),
)

export type RequestTypeIconDTO = Schema.Schema.Type<typeof RequestTypeIconDTOSchema>

export const RequestTypeDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL for the request type.' }),
    ),
    canCreateRequest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user has permission to create a request with this request type.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the request type.' }),
    ),
    fields: Schema.optionalKey(
      CustomerRequestCreateMetaDTOSchema.annotate({
        description:
          'Fields and additional metadata for creating a request that uses the request type',
      }),
    ),
    groupIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of the request type groups the request type belongs to.',
      }),
    ),
    helpText: Schema.optionalKey(
      Schema.String.annotate({ description: 'Help text for the request type.' }),
    ),
    icon: Schema.optionalKey(
      RequestTypeIconDTOSchema.annotate({ description: "Links to the request type's icons." }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID for the request type.' })),
    issueTypeId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the issue type the request type is based upon.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short name for the request type.' }),
    ),
    portalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the customer portal associated with the service desk project.',
      }),
    ),
    practice: Schema.optionalKey(
      Schema.String.annotate({ description: "The request type's practice" }),
    ),
    restrictionStatus: Schema.optionalKey(
      Schema.Literals(['OPEN', 'RESTRICTED']).annotate({
        description: 'Whether request type is restricted or not.',
      }),
    ),
    serviceDeskId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the service desk the request type belongs to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_expands',
        '_links',
        'canCreateRequest',
        'description',
        'fields',
        'groupIds',
        'helpText',
        'icon',
        'id',
        'issueTypeId',
        'name',
        'portalId',
        'practice',
        'restrictionStatus',
        'serviceDeskId',
      ].includes(key),
    ),
  ),
)

export type RequestTypeDTO = Schema.Schema.Type<typeof RequestTypeDTOSchema>

export const ServiceDeskDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL to the service desk.' }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the service desk.' })),
    projectId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the peer project for the service desk.' }),
    ),
    projectKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'Key of the peer project of the service desk.' }),
    ),
    projectName: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the project and service desk.' }),
    ),
    projectTypeKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'Key of the project type.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'id', 'projectId', 'projectKey', 'projectName', 'projectTypeKey'].includes(key),
    ),
  ),
)

export type ServiceDeskDTO = Schema.Schema.Type<typeof ServiceDeskDTOSchema>

export const DurationDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    friendly: Schema.optionalKey(
      Schema.String.annotate({ description: 'Duration in a user-friendly text format.' }),
    ),
    millis: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Duration in milliseconds.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['friendly', 'millis'].includes(key)),
  ),
)

export type DurationDTO = Schema.Schema.Type<typeof DurationDTOSchema>

export const SlaInformationCompletedCycleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    breachTime: Schema.optionalKey(
      DateDTOSchema.annotate({
        description:
          'Time and date at which the SLA cycle breached in case of completed breached cycle or would have breached in case of non-breached completed cycle.',
      }),
    ),
    breached: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the SLA (duration) was exceeded (true) or not (false).',
      }),
    ),
    elapsedTime: Schema.optionalKey(
      DurationDTOSchema.annotate({ description: 'Duration in which the service was completed.' }),
    ),
    goalDuration: Schema.optionalKey(
      DurationDTOSchema.annotate({
        description: 'Duration within which the service should have been completed.',
      }),
    ),
    remainingTime: Schema.optionalKey(
      DurationDTOSchema.annotate({
        description: 'Duration remaining after the service was completed.',
      }),
    ),
    startTime: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Time and date at which the SLA cycle started.' }),
    ),
    stopTime: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Time and date at which the SLA cycle completed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'breachTime',
        'breached',
        'elapsedTime',
        'goalDuration',
        'remainingTime',
        'startTime',
        'stopTime',
      ].includes(key),
    ),
  ),
)

export type SlaInformationCompletedCycleDTO = Schema.Schema.Type<
  typeof SlaInformationCompletedCycleDTOSchema
>

export const SlaInformationOngoingCycleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    breachTime: Schema.optionalKey(
      DateDTOSchema.annotate({
        description: 'Time and date at which the SLA cycle would have breached its limit.',
      }),
    ),
    breached: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the SLA has been breached (true) or not (false).',
      }),
    ),
    elapsedTime: Schema.optionalKey(
      DurationDTOSchema.annotate({ description: 'Duration of the service.' }),
    ),
    goalDuration: Schema.optionalKey(
      DurationDTOSchema.annotate({
        description: 'Duration within which the service should be completed.',
      }),
    ),
    paused: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the SLA is paused (true) or not (false).',
      }),
    ),
    remainingTime: Schema.optionalKey(
      DurationDTOSchema.annotate({
        description: 'Duration remaining in which to complete the service.',
      }),
    ),
    startTime: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Time and date at which the SLA cycle started.' }),
    ),
    withinCalendarHours: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'breachTime',
        'breached',
        'elapsedTime',
        'goalDuration',
        'paused',
        'remainingTime',
        'startTime',
        'withinCalendarHours',
      ].includes(key),
    ),
  ),
)

export type SlaInformationOngoingCycleDTO = Schema.Schema.Type<
  typeof SlaInformationOngoingCycleDTOSchema
>

export const SlaInformationDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL for the SLA.' }),
    ),
    completedCycles: Schema.optionalKey(
      Schema.Array(SlaInformationCompletedCycleDTOSchema).annotate({
        description: 'List of completed cycles for the SLA.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the Service Level Agreement (SLA).' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the SLA.' })),
    ongoingCycle: Schema.optionalKey(
      SlaInformationOngoingCycleDTOSchema.annotate({
        description: 'Details of the active cycle for the SLA.',
      }),
    ),
    slaDisplayFormat: Schema.optionalKey(
      Schema.String.annotate({ description: 'Format in which SLA is to be displayed in the UI' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'completedCycles', 'id', 'name', 'ongoingCycle', 'slaDisplayFormat'].includes(key),
    ),
  ),
)

export type SlaInformationDTO = Schema.Schema.Type<typeof SlaInformationDTOSchema>

export const PagedDTOSlaInformationDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(SlaInformationDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOSlaInformationDTO = Schema.Schema.Type<typeof PagedDTOSlaInformationDTOSchema>

export const PagedDTOCustomerRequestStatusDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomerRequestStatusDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOCustomerRequestStatusDTO = Schema.Schema.Type<
  typeof PagedDTOCustomerRequestStatusDTOSchema
>

export const CustomerRequestDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of items that can be expanded in the response by specifying the expand query parameter.',
      }),
    ),
    _links: Schema.optionalKey(
      CustomerRequestLinkDTOSchema.annotate({
        description: 'List of links associated with the request.',
      }),
    ),
    actions: Schema.optionalKey(
      CustomerRequestActionsDTOSchema.annotate({
        description: 'List of actions that the user can take on the request.',
      }),
    ),
    attachments: Schema.optionalKey(
      PagedDTOAttachmentDTOSchema.annotate({
        description: 'List of attachments included with the request.',
      }),
    ),
    comments: Schema.optionalKey(
      PagedDTOCommentDTOSchema.annotate({
        description: 'List of comments included with the request.',
      }),
    ),
    createdDate: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date on which the request was created.' }),
    ),
    currentStatus: Schema.optionalKey(
      CustomerRequestStatusDTOSchema.annotate({ description: 'Status of the request.' }),
    ),
    issueId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the request, as the peer issue ID.' }),
    ),
    issueKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'Key of the request, as the peer issue key.' }),
    ),
    participants: Schema.optionalKey(
      PagedDTOUserDTOSchema.annotate({
        description: 'Expandable details of the customers participating in the request.',
      }),
    ),
    reporter: Schema.optionalKey(
      UserDTOSchema.annotate({ description: 'Details of the customer reporting the request.' }),
    ),
    requestFieldValues: Schema.optionalKey(
      Schema.Array(CustomerRequestFieldValueDTOSchema).annotate({
        description:
          'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
      }),
    ),
    requestType: Schema.optionalKey(
      RequestTypeDTOSchema.annotate({ description: 'Expandable details of the request type.' }),
    ),
    requestTypeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the request type for the request.' }),
    ),
    serviceDesk: Schema.optionalKey(
      ServiceDeskDTOSchema.annotate({ description: 'Expandable details of the service desk.' }),
    ),
    serviceDeskId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the service desk the request belongs to.' }),
    ),
    sla: Schema.optionalKey(
      PagedDTOSlaInformationDTOSchema.annotate({
        description: 'Expandable details of the SLAs relating to the request.',
      }),
    ),
    status: Schema.optionalKey(
      PagedDTOCustomerRequestStatusDTOSchema.annotate({
        description: "Expandable details of the request's status history.",
      }),
    ),
    summary: Schema.optionalKey(
      Schema.String.annotate({ description: 'Summary of the request created' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_expands',
        '_links',
        'actions',
        'attachments',
        'comments',
        'createdDate',
        'currentStatus',
        'issueId',
        'issueKey',
        'participants',
        'reporter',
        'requestFieldValues',
        'requestType',
        'requestTypeId',
        'serviceDesk',
        'serviceDeskId',
        'sla',
        'status',
        'summary',
      ].includes(key),
    ),
  ),
)

export type CustomerRequestDTO = Schema.Schema.Type<typeof CustomerRequestDTOSchema>

export const CustomerTransitionDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the transition.' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the transition.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type CustomerTransitionDTO = Schema.Schema.Type<typeof CustomerTransitionDTOSchema>

export const CustomerTransitionExecutionDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalComment: Schema.optionalKey(
      AdditionalCommentDTOSchema.annotate({
        description: 'Comment explaining the reason for the transition.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the transition to be performed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['additionalComment', 'id'].includes(key)),
  ),
)

export type CustomerTransitionExecutionDTO = Schema.Schema.Type<
  typeof CustomerTransitionExecutionDTOSchema
>

export const EntityPropertySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The key of the property. Required on create and update.',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'The value of the property. Required on create and update.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  })

export type EntityProperty = Schema.Schema.Type<typeof EntityPropertySchema>

export const I18nErrorMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    i18nKey: Schema.optionalKey(Schema.String),
    parameters: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['i18nKey', 'parameters'].includes(key)),
  ),
)

export type I18nErrorMessage = Schema.Schema.Type<typeof I18nErrorMessageSchema>

export const ErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessage: Schema.optionalKey(Schema.String),
    i18nErrorMessage: Schema.optionalKey(I18nErrorMessageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errorMessage', 'i18nErrorMessage'].includes(key)),
  ),
)

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ExpandableSchema = Schema.StructWithRest(
  Schema.Struct({ _expands: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['_expands'].includes(key))))

export type Expandable = Schema.Schema.Type<typeof ExpandableSchema>

export const FieldMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedValues: Schema.optionalKey(
      Schema.Array(Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The list of values allowed in the field.',
        readOnly: true,
      }),
    ),
    autoCompleteUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      }),
    ),
    configuration: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The configuration properties.',
        readOnly: true,
      }),
    ),
    defaultValue: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'The default value of the field.', readOnly: true }),
    ),
    hasDefaultValue: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the field has a default value.',
        readOnly: true,
      }),
    ),
    key: Schema.String.annotate({ description: 'The key of the field.', readOnly: true }),
    name: Schema.String.annotate({ description: 'The name of the field.', readOnly: true }),
    operations: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
      description: 'The list of operations that can be performed on the field.',
      readOnly: true,
    }),
    required: Schema.Boolean.annotate({
      description: 'Whether the field is required.',
      readOnly: true,
    }),
    schema: JsonTypeBeanSchema.annotate({
      description: 'The data type of the field.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowedValues',
          'autoCompleteUrl',
          'configuration',
          'defaultValue',
          'hasDefaultValue',
          'key',
          'name',
          'operations',
          'required',
          'schema',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The metadata describing an issue field.' })

export type FieldMetadata = Schema.Schema.Type<typeof FieldMetadataSchema>

export const JsonNodeSchema = Schema.StructWithRest(
  Schema.Struct({
    array: Schema.optionalKey(Schema.Boolean),
    bigDecimal: Schema.optionalKey(Schema.Boolean),
    bigInteger: Schema.optionalKey(Schema.Boolean),
    bigIntegerValue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    binary: Schema.optionalKey(Schema.Boolean),
    binaryValue: Schema.optionalKey(Schema.Array(Schema.String)),
    boolean: Schema.optionalKey(Schema.Boolean),
    booleanValue: Schema.optionalKey(Schema.Boolean),
    containerNode: Schema.optionalKey(Schema.Boolean),
    decimalValue: Schema.optionalKey(Schema.Number),
    double: Schema.optionalKey(Schema.Boolean),
    doubleValue: Schema.optionalKey(Schema.Number),
    elements: Schema.optionalKey(Schema.Struct({})),
    fieldNames: Schema.optionalKey(Schema.Struct({})),
    fields: Schema.optionalKey(Schema.Struct({})),
    floatingPointNumber: Schema.optionalKey(Schema.Boolean),
    int: Schema.optionalKey(Schema.Boolean),
    intValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    integralNumber: Schema.optionalKey(Schema.Boolean),
    long: Schema.optionalKey(Schema.Boolean),
    longValue: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    missingNode: Schema.optionalKey(Schema.Boolean),
    null: Schema.optionalKey(Schema.Boolean),
    number: Schema.optionalKey(Schema.Boolean),
    numberType: Schema.optionalKey(
      Schema.Literals(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL']),
    ),
    numberValue: Schema.optionalKey(Schema.Number),
    object: Schema.optionalKey(Schema.Boolean),
    pojo: Schema.optionalKey(Schema.Boolean),
    textValue: Schema.optionalKey(Schema.String),
    textual: Schema.optionalKey(Schema.Boolean),
    valueAsBoolean: Schema.optionalKey(Schema.Boolean),
    valueAsDouble: Schema.optionalKey(Schema.Number),
    valueAsInt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    valueAsLong: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    valueAsText: Schema.optionalKey(Schema.String),
    valueNode: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'array',
        'bigDecimal',
        'bigInteger',
        'bigIntegerValue',
        'binary',
        'binaryValue',
        'boolean',
        'booleanValue',
        'containerNode',
        'decimalValue',
        'double',
        'doubleValue',
        'elements',
        'fieldNames',
        'fields',
        'floatingPointNumber',
        'int',
        'intValue',
        'integralNumber',
        'long',
        'longValue',
        'missingNode',
        'null',
        'number',
        'numberType',
        'numberValue',
        'object',
        'pojo',
        'textValue',
        'textual',
        'valueAsBoolean',
        'valueAsDouble',
        'valueAsInt',
        'valueAsLong',
        'valueAsText',
        'valueNode',
      ].includes(key),
    ),
  ),
)

export type JsonNode = Schema.Schema.Type<typeof JsonNodeSchema>

export const FormAnswerSchema = Schema.StructWithRest(
  Schema.Struct({
    adf: Schema.optionalKey(
      JsonNodeSchema.annotate({ description: 'Answer in Atlassian Document Format (ADF)' }),
    ),
    choices: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'IDs of selected choices' }),
    ),
    date: Schema.optionalKey(
      Schema.String.annotate({ description: 'Answer in date format (yyyy-MM-dd)' }),
    ),
    files: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
      }),
    ),
    text: Schema.optionalKey(Schema.String.annotate({ description: 'Answer in free text format' })),
    time: Schema.optionalKey(
      Schema.String.annotate({ description: 'Answer in timestamp format (HH:mm)' }),
    ),
    users: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'IDs of selected users' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['adf', 'choices', 'date', 'files', 'text', 'time', 'users'].includes(key),
    ),
  ),
)

export type FormAnswer = Schema.Schema.Type<typeof FormAnswerSchema>

export const FormSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Record(Schema.String, FormAnswerSchema).annotate({
      description:
        'JSON mapping of form field answers containing form field IDs and corresponding values.',
    }),
  ),
})

export type Form = Schema.Schema.Type<typeof FormSchema>

export const FormValidationErrorContextDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the form entity related to the validation error.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of form entity related to the validation error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
)

export type FormValidationErrorContextDTO = Schema.Schema.Type<
  typeof FormValidationErrorContextDTOSchema
>

export const FormValidationErrorDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'Machine-readable validation error code.' }),
    ),
    context: Schema.optionalKey(
      Schema.Array(FormValidationErrorContextDTOSchema).annotate({
        description: 'Identifies the form entity that caused the validation error.',
      }),
    ),
    detail: Schema.optionalKey(
      Schema.String.annotate({ description: 'Detailed validation error message.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short summary of the validation error.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'context', 'detail', 'status', 'title'].includes(key),
    ),
  ),
)

export type FormValidationErrorDTO = Schema.Schema.Type<typeof FormValidationErrorDTOSchema>

export const I18nErrorMessageDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    i18nKey: Schema.optionalKey(
      Schema.String.annotate({ description: 'Internationalization key for the error message.' }),
    ),
    parameters: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Parameters used to render the internationalized error message.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['i18nKey', 'parameters'].includes(key)),
  ),
)

export type I18nErrorMessageDTO = Schema.Schema.Type<typeof I18nErrorMessageDTOSchema>

export const FormValidationErrorResponseDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessage: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the error.' }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(FormValidationErrorDTOSchema).annotate({
        description: 'A list of validation errors.',
      }),
    ),
    i18nErrorMessage: Schema.optionalKey(
      I18nErrorMessageDTOSchema.annotate({
        description: 'Internationalized error message details.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errorMessage', 'errors', 'i18nErrorMessage'].includes(key)),
  ),
)

export type FormValidationErrorResponseDTO = Schema.Schema.Type<
  typeof FormValidationErrorResponseDTOSchema
>

export const IncludedFieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    actuallyIncluded: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    excluded: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
    included: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['actuallyIncluded', 'excluded', 'included'].includes(key)),
  ),
)

export type IncludedFields = Schema.Schema.Type<typeof IncludedFieldsSchema>

export const InputStreamSourceSchema = Schema.StructWithRest(
  Schema.Struct({ inputStream: Schema.optionalKey(Schema.Struct({})) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['inputStream'].includes(key))),
)

export type InputStreamSource = Schema.Schema.Type<typeof InputStreamSourceSchema>

export const InsightWorkspaceDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    workspaceId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The workspace ID used as the identifier to access the Insight REST API.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['workspaceId'].includes(key))),
  )
  .annotate({ description: 'Details of an insight workspace ID.' })

export type InsightWorkspaceDTO = Schema.Schema.Type<typeof InsightWorkspaceDTOSchema>

export const PageOfChangelogsSchema = Schema.StructWithRest(
  Schema.Struct({
    histories: Schema.optionalKey(
      Schema.Array(ChangelogSchema).annotate({
        description: 'The list of changelogs.',
        readOnly: true,
      }),
    ),
    maxResults: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      }),
    ),
    startAt: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The index of the first item returned on the page.',
        readOnly: true,
      }),
    ),
    total: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of results on the page.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['histories', 'maxResults', 'startAt', 'total'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A page of changelogs.' })

export type PageOfChangelogs = Schema.Schema.Type<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, FieldMetadataSchema).annotate({ readOnly: true }),
  ),
}).annotate({ description: 'A list of editable field details.' })

export type IssueUpdateMetadata = Schema.Schema.Type<typeof IssueUpdateMetadataSchema>

export const SimpleLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String),
    iconClass: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    label: Schema.optionalKey(Schema.String),
    styleClass: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['href', 'iconClass', 'id', 'label', 'styleClass', 'title', 'weight'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the operations available in this version.' })

export type SimpleLink = Schema.Schema.Type<typeof SimpleLinkSchema>

type LinkGroupType = {
  groups?: readonly LinkGroupType[]
  header?: Schema.Schema.Type<typeof SimpleLinkSchema>
  id?: string
  links?: readonly Schema.Schema.Type<typeof SimpleLinkSchema>[]
  styleClass?: string
  weight?: number
}

export const LinkGroupSchema: Schema.Codec<LinkGroupType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(Schema.Array(Schema.suspend(() => LinkGroupSchema))),
    header: Schema.optionalKey(SimpleLinkSchema),
    id: Schema.optionalKey(Schema.String),
    links: Schema.optionalKey(Schema.Array(SimpleLinkSchema)),
    styleClass: Schema.optionalKey(Schema.String),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['groups', 'header', 'id', 'links', 'styleClass', 'weight'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details a link group, which defines issue operations.' })

export type LinkGroup = Schema.Schema.Type<typeof LinkGroupSchema>

export const OperationsSchema = Schema.Struct({
  linkGroups: Schema.optionalKey(
    Schema.Array(LinkGroupSchema).annotate({
      description: 'Details of the link groups defining issue operations.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details of the operations that can be performed on the issue.' })

export type Operations = Schema.Schema.Type<typeof OperationsSchema>

export const UpdatedProjectCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project category.', readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the project category.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the project category.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the project category.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id', 'name', 'self'].includes(key)),
    ),
  )
  .annotate({ description: 'A project category.' })

export type UpdatedProjectCategory = Schema.Schema.Type<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    avatarUrls: Schema.optionalKey(
      AvatarUrlsBeanSchema.annotate({
        description: "The URLs of the project's avatars.",
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the project.' })),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the project.', readOnly: true }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the project.', readOnly: true }),
    ),
    projectCategory: Schema.optionalKey(
      UpdatedProjectCategorySchema.annotate({
        description: 'The category the project belongs to.',
        readOnly: true,
      }),
    ),
    projectTypeKey: Schema.optionalKey(
      Schema.Literals(['software', 'service_desk', 'business', 'product_discovery']).annotate({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the project details.', readOnly: true }),
    ),
    simplified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the project is simplified.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatarUrls',
          'id',
          'key',
          'name',
          'projectCategory',
          'projectTypeKey',
          'self',
          'simplified',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about a project.' })

export type ProjectDetails = Schema.Schema.Type<typeof ProjectDetailsSchema>

export const ScopeSchema = Schema.Struct({
  project: Schema.optionalKey(
    ProjectDetailsSchema.annotate({
      description: 'The project the item has scope in.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PROJECT', 'TEMPLATE']).annotate({
      description: 'The type of scope.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
})

export type Scope = Schema.Schema.Type<typeof ScopeSchema>

export const StatusCategorySchema = Schema.Struct({
  colorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the color used to represent the status category.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the status category.', readOnly: true }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key of the status category.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status category.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the status category.', readOnly: true }),
  ),
}).annotate({ description: 'A status category.' })

export type StatusCategory = Schema.Schema.Type<typeof StatusCategorySchema>

export const StatusDetailsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the status.', readOnly: true }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the icon used to represent the status.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the status.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status.', readOnly: true }),
  ),
  scope: Schema.optionalKey(
    ScopeSchema.annotate({ description: 'The scope of the field.', readOnly: true }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the status.', readOnly: true }),
  ),
  statusCategory: Schema.optionalKey(
    StatusCategorySchema.annotate({
      description: 'The category assigned to the status.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A status.' })

export type StatusDetails = Schema.Schema.Type<typeof StatusDetailsSchema>

export const IssueTransitionSchema = Schema.Struct({
  expand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expand options that include additional transition details in the response.',
      readOnly: true,
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(Schema.String, FieldMetadataSchema).annotate({
      description:
        'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
      readOnly: true,
    }),
  ),
  hasScreen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether there is a screen associated with the issue transition.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the issue transition. Required when specifying a transition to undertake.',
    }),
  ),
  isAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the transition is available to be performed.',
      readOnly: true,
    }),
  ),
  isConditional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the issue has to meet criteria before the issue transition is applied.',
      readOnly: true,
    }),
  ),
  isGlobal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
      readOnly: true,
    }),
  ),
  isInitial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is the initial issue transition for the workflow.',
      readOnly: true,
    }),
  ),
  looped: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the issue transition.', readOnly: true }),
  ),
  to: Schema.optionalKey(
    StatusDetailsSchema.annotate({
      description: 'Details of the issue status after the transition.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details of an issue transition.' })

export type IssueTransition = Schema.Schema.Type<typeof IssueTransitionSchema>

export const IssueBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    changelog: Schema.optionalKey(
      PageOfChangelogsSchema.annotate({
        description: 'Details of changelogs associated with the issue.',
        readOnly: true,
      }),
    ),
    editmeta: Schema.optionalKey(
      IssueUpdateMetadataSchema.annotate({
        description: 'The metadata for the fields on the issue that can be amended.',
        readOnly: true,
      }),
    ),
    expand: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      }),
    ),
    fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    fieldsToInclude: Schema.optionalKey(IncludedFieldsSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the issue.', readOnly: true }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the issue.', readOnly: true }),
    ),
    names: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
        description: 'The ID and name of each field present on the issue.',
        readOnly: true,
      }),
    ),
    operations: Schema.optionalKey(
      OperationsSchema.annotate({
        description: 'The operations that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      }),
    ),
    renderedFields: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      }),
    ),
    schema: Schema.optionalKey(
      Schema.Record(Schema.String, JsonTypeBeanSchema).annotate({
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      }),
    ),
    self: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the issue details.',
        readOnly: true,
      }),
    ),
    transitions: Schema.optionalKey(
      Schema.Array(IssueTransitionSchema).annotate({
        description: 'The transitions that can be performed on the issue.',
        readOnly: true,
      }),
    ),
    versionedRepresentations: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Record(Schema.String, Schema.Unknown.annotate({ readOnly: true })).annotate({
          readOnly: true,
        }),
      ).annotate({ description: 'The versions of each field on the issue.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'changelog',
          'editmeta',
          'expand',
          'fields',
          'fieldsToInclude',
          'id',
          'key',
          'names',
          'operations',
          'properties',
          'renderedFields',
          'schema',
          'self',
          'transitions',
          'versionedRepresentations',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about an issue.' })

export type IssueBean = Schema.Schema.Type<typeof IssueBeanSchema>

export const LinkableSchema = Schema.StructWithRest(
  Schema.Struct({ _links: Schema.optionalKey(SelfLinkDTOSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links'].includes(key))))

export type Linkable = Schema.Schema.Type<typeof LinkableSchema>

export const LinkableAttachmentLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({ _links: Schema.optionalKey(AttachmentLinkDTOSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links'].includes(key))))

export type LinkableAttachmentLinkDTO = Schema.Schema.Type<typeof LinkableAttachmentLinkDTOSchema>

export const LinkableCustomerRequestLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({ _links: Schema.optionalKey(CustomerRequestLinkDTOSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links'].includes(key))))

export type LinkableCustomerRequestLinkDTO = Schema.Schema.Type<
  typeof LinkableCustomerRequestLinkDTOSchema
>

export const LinkableUserLinkDTOSchema = Schema.StructWithRest(
  Schema.Struct({ _links: Schema.optionalKey(UserLinkDTOSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['_links'].includes(key))))

export type LinkableUserLinkDTO = Schema.Schema.Type<typeof LinkableUserLinkDTOSchema>

export const ResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    contentAsByteArray: Schema.optionalKey(Schema.Array(Schema.String)),
    description: Schema.optionalKey(Schema.String),
    file: Schema.optionalKey(Schema.instanceOf(File)),
    filename: Schema.optionalKey(Schema.String),
    inputStream: Schema.optionalKey(Schema.Struct({})),
    open: Schema.optionalKey(Schema.Boolean),
    readable: Schema.optionalKey(Schema.Boolean),
    uri: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'contentAsByteArray',
        'description',
        'file',
        'filename',
        'inputStream',
        'open',
        'readable',
        'uri',
        'url',
      ].includes(key),
    ),
  ),
)

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const MultipartFileSchema = Schema.StructWithRest(
  Schema.Struct({
    bytes: Schema.optionalKey(Schema.Array(Schema.String)),
    contentType: Schema.optionalKey(Schema.String),
    empty: Schema.optionalKey(Schema.Boolean),
    inputStream: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(Schema.String),
    originalFilename: Schema.optionalKey(Schema.String),
    resource: Schema.optionalKey(ResourceSchema),
    size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bytes',
        'contentType',
        'empty',
        'inputStream',
        'name',
        'originalFilename',
        'resource',
        'size',
      ].includes(key),
    ),
  ),
)

export type MultipartFile = Schema.Schema.Type<typeof MultipartFileSchema>

export const OrganizationCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the organization. Must contain 1-200 characters.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type OrganizationCreateDTO = Schema.Schema.Type<typeof OrganizationCreateDTOSchema>

export const OrganizationDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL to the organization.' }),
    ),
    created: Schema.optionalKey(
      DateDTOSchema.annotate({
        description:
          'Date the organization was created. This field may not be present in some older organizations.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'A unique system generated ID for the organization.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the organization.' })),
    scimManaged: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Returns if an organization is managed by scim. This field may not be present in some older organizations',
      }),
    ),
    uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A unique system generated ID for the organization. This is identity from the group directory id',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'created', 'id', 'name', 'scimManaged', 'uuid'].includes(key),
    ),
  ),
)

export type OrganizationDTO = Schema.Schema.Type<typeof OrganizationDTOSchema>

export const OrganizationServiceDeskUpdateDTOSchema = Schema.Struct({
  organizationId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
  }),
  serviceDeskId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Service desk Id for which, organization needs to be updated',
    }),
  ),
})

export type OrganizationServiceDeskUpdateDTO = Schema.Schema.Type<
  typeof OrganizationServiceDeskUpdateDTOSchema
>

export const PagedDTOApprovalDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ApprovalDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOApprovalDTO = Schema.Schema.Type<typeof PagedDTOApprovalDTOSchema>

export const PagedDTOArticleDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ArticleDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOArticleDTO = Schema.Schema.Type<typeof PagedDTOArticleDTOSchema>

export const PagedDTOAssetsWorkspaceDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(AssetsWorkspaceDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOAssetsWorkspaceDTO = Schema.Schema.Type<typeof PagedDTOAssetsWorkspaceDTOSchema>

export const PagedDTOCustomerRequestDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomerRequestDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOCustomerRequestDTO = Schema.Schema.Type<typeof PagedDTOCustomerRequestDTOSchema>

export const PagedDTOCustomerTransitionDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(CustomerTransitionDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOCustomerTransitionDTO = Schema.Schema.Type<
  typeof PagedDTOCustomerTransitionDTOSchema
>

export const PagedDTOInsightWorkspaceDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(InsightWorkspaceDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOInsightWorkspaceDTO = Schema.Schema.Type<
  typeof PagedDTOInsightWorkspaceDTOSchema
>

export const PagedDTOIssueBeanSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(IssueBeanSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOIssueBean = Schema.Schema.Type<typeof PagedDTOIssueBeanSchema>

export const PagedDTOOrganizationDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(OrganizationDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOOrganizationDTO = Schema.Schema.Type<typeof PagedDTOOrganizationDTOSchema>

export const QueueDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL to the queue.' }),
    ),
    fields: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Fields returned for each request in the queue.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID for the queue.' })),
    issueCount: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The count of customer requests in the queue.' }),
    ),
    jql: Schema.optionalKey(
      Schema.String.annotate({ description: 'JQL query that filters reqeusts for the queue.' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Short name for the queue.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_links', 'fields', 'id', 'issueCount', 'jql', 'name'].includes(key),
    ),
  ),
)

export type QueueDTO = Schema.Schema.Type<typeof QueueDTOSchema>

export const PagedDTOQueueDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(QueueDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOQueueDTO = Schema.Schema.Type<typeof PagedDTOQueueDTOSchema>

export const PagedDTORequestTypeDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RequestTypeDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTORequestTypeDTO = Schema.Schema.Type<typeof PagedDTORequestTypeDTOSchema>

export const RequestTypeGroupDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the request type group' })),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the request type group.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type RequestTypeGroupDTO = Schema.Schema.Type<typeof RequestTypeGroupDTOSchema>

export const PagedDTORequestTypeGroupDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RequestTypeGroupDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTORequestTypeGroupDTO = Schema.Schema.Type<
  typeof PagedDTORequestTypeGroupDTOSchema
>

export const PagedDTOServiceDeskDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _expands: Schema.optionalKey(Schema.Array(Schema.String)),
    _links: Schema.optionalKey(
      PagedLinkDTOSchema.annotate({ description: 'List of the links relating to the page.' }),
    ),
    isLastPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if this is the last page of records (true) or not (false).',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of items returned in the page.',
      }),
    ),
    start: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Index of the first item returned in the page.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(ServiceDeskDTOSchema).annotate({
        description: 'Details of the items included in the page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['_expands', '_links', 'isLastPage', 'limit', 'size', 'start', 'values'].includes(key),
    ),
  ),
)

export type PagedDTOServiceDeskDTO = Schema.Schema.Type<typeof PagedDTOServiceDeskDTOSchema>

export const PropertyKeySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the property.', readOnly: true }),
    ),
    self: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL of the property.', readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'self'].includes(key))),
  )
  .annotate({ description: 'Property key details.' })

export type PropertyKey = Schema.Schema.Type<typeof PropertyKeySchema>

export const PropertyKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    keys: Schema.optionalKey(
      Schema.Array(PropertyKeySchema).annotate({
        description: 'Property key details.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['keys'].includes(key))))
  .annotate({ description: 'List of property keys.' })

export type PropertyKeys = Schema.Schema.Type<typeof PropertyKeysSchema>

export const RequestCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    channel: Schema.optionalKey(
      Schema.String.annotate({
        description: '(Experimental) Shows extra information for the request channel.',
      }),
    ),
    form: Schema.optionalKey(
      FormSchema.annotate({
        description:
          "Provides answers to the form associated with a request type. Omit Jira fields from `requestFieldValues` if they're linked to form answers. For form answers in ADF format, set `isAdfRequest` to true.",
      }),
    ),
    isAdfRequest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
      }),
    ),
    raiseOnBehalfOf: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `accountId` of the customer that the request is being raised on behalf of.',
      }),
    ),
    requestFieldValues: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'JSON map of Jira field IDs and their values representing the content of the request.',
      }),
    ),
    requestParticipants: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of customers to participate in the request, as a list of `accountId` values.',
      }),
    ),
    requestTypeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the request type for the request.' }),
    ),
    serviceDeskId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the service desk in which to create the request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'channel',
        'form',
        'isAdfRequest',
        'raiseOnBehalfOf',
        'requestFieldValues',
        'requestParticipants',
        'requestTypeId',
        'serviceDeskId',
      ].includes(key),
    ),
  ),
)

export type RequestCreateDTO = Schema.Schema.Type<typeof RequestCreateDTOSchema>

export const RequestFieldValidationErrorDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A human-readable explanation of why this field failed validation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'message'].includes(key)),
  ),
)

export type RequestFieldValidationErrorDTO = Schema.Schema.Type<
  typeof RequestFieldValidationErrorDTOSchema
>

export const RequestNotificationSubscriptionDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    subscribed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['subscribed'].includes(key))),
)

export type RequestNotificationSubscriptionDTO = Schema.Schema.Type<
  typeof RequestNotificationSubscriptionDTOSchema
>

export const RequestParticipantUpdateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
      }),
    ),
    usernames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountIds', 'usernames'].includes(key)),
  ),
)

export type RequestParticipantUpdateDTO = Schema.Schema.Type<
  typeof RequestParticipantUpdateDTOSchema
>

export const RequestTypeCreateDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the request type on the service desk.',
      }),
    ),
    helpText: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Help text for the request type on the service desk.',
      }),
    ),
    issueTypeId: Schema.optionalKey(
      Schema.String.annotate({ description: 'ID of the request type to add to the service desk.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the request type on the service desk.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'helpText', 'issueTypeId', 'name'].includes(key),
    ),
  ),
)

export type RequestTypeCreateDTO = Schema.Schema.Type<typeof RequestTypeCreateDTOSchema>

export const RequestTypePermissionCheckRequestDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accountId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The account ID of a user.' }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(Schema.Literals(['canCreateRequest', 'canAdminister'])).annotate({
        description: 'List of requested permissions.',
      }),
    ),
    requestTypeIds: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'List of request type IDs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountId', 'permissions', 'requestTypeIds'].includes(key)),
  ),
)

export type RequestTypePermissionCheckRequestDTO = Schema.Schema.Type<
  typeof RequestTypePermissionCheckRequestDTOSchema
>

export const RequestTypePermissionCheckResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    canAdminister: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'List of request type IDs for which the user has permission to administer.',
      }),
    ),
    canCreateRequest: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'List of request type IDs for which the user can create requests.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['canAdminister', 'canCreateRequest'].includes(key)),
  ),
)

export type RequestTypePermissionCheckResponse = Schema.Schema.Type<
  typeof RequestTypePermissionCheckResponseSchema
>

export const RequestValidationResultDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A single, human-readable summary describing why validation failed. Null when valid.',
      }),
    ),
    errorMessages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'General validation errors that are not attributable to a single field. Empty when valid.',
      }),
    ),
    fieldErrors: Schema.optionalKey(
      Schema.Array(RequestFieldValidationErrorDTOSchema).annotate({
        description:
          'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
      }),
    ),
    formErrors: Schema.optionalKey(
      Schema.Array(FormValidationErrorDTOSchema).annotate({
        description:
          'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
      }),
    ),
    reasonKey: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A machine-readable reason key categorising the overall failure. Null when valid.',
      }),
    ),
    valid: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True when the payload is both structurally and semantically valid and safe to create.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorMessage', 'errorMessages', 'fieldErrors', 'formErrors', 'reasonKey', 'valid'].includes(
        key,
      ),
    ),
  ),
)

export type RequestValidationResultDTO = Schema.Schema.Type<typeof RequestValidationResultDTOSchema>

export const ServiceDeskCustomerDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIds: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({
          description:
            'List of users, specified by account IDs, to add to or remove from a service desk.',
        }),
    ),
    usernames: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isUnique())
        .annotate({
          description:
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountIds', 'usernames'].includes(key)),
  ),
)

export type ServiceDeskCustomerDTO = Schema.Schema.Type<typeof ServiceDeskCustomerDTOSchema>

export const ServiceDeskCustomerInviteDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.String.annotate({ description: "Customer's name for display in the UI." }),
    ),
    email: Schema.optionalKey(Schema.String.annotate({ description: "Customer's email address." })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['displayName', 'email'].includes(key)),
  ),
)

export type ServiceDeskCustomerInviteDTO = Schema.Schema.Type<
  typeof ServiceDeskCustomerInviteDTOSchema
>

export const SoftwareInfoDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      SelfLinkDTOSchema.annotate({ description: 'REST API URL of the instance.' }),
    ),
    buildChangeSet: Schema.optionalKey(
      Schema.String.annotate({ description: 'Reference of the change set included in the build.' }),
    ),
    buildDate: Schema.optionalKey(
      DateDTOSchema.annotate({ description: 'Date of the current build.' }),
    ),
    isLicensedForUse: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the instance is licensed (true) or not (false).',
      }),
    ),
    platformVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Jira Platform version upon which Service Desk is based.',
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({ description: 'Jira Service Management version.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        '_links',
        'buildChangeSet',
        'buildDate',
        'isLicensedForUse',
        'platformVersion',
        'version',
      ].includes(key),
    ),
  ),
)

export type SoftwareInfoDTO = Schema.Schema.Type<typeof SoftwareInfoDTOSchema>

export const UsersOrganizationUpdateDTOSchema = Schema.Struct({
  accountIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of customers, specific by account IDs, to add to or remove from the organization.',
    }),
  ),
  organizationId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The organizationId in which users need to be added',
    }),
  ),
  usernames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    }),
  ),
})

export type UsersOrganizationUpdateDTO = Schema.Schema.Type<typeof UsersOrganizationUpdateDTOSchema>

export const XB3ParentspanidParamsSchema = Schema.String
export const XB3SampledParamsSchema = Schema.Literals(['0', '1'])
export const XB3SpanidParamsSchema = Schema.String
export const XB3TraceidParamsSchema = Schema.String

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

export const getRestServicedeskapiAssetsWorkspaceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOAssetsWorkspaceDTOSchema),
})

export const postRestServicedeskapiCustomerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strictConflictStatusCode: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerCreateDTOSchema),
  response: Schema.toStandardSchemaV1(UserDTOSchema),
})

export const postRestServicedeskapiCustomerSkipPermissionCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strictConflictStatusCode: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CustomerCreateDTOSchema),
  response: Schema.toStandardSchemaV1(UserDTOSchema),
})

export const putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const getRestServicedeskapiInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SoftwareInfoDTOSchema),
})

export const getRestServicedeskapiInsightWorkspaceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOInsightWorkspaceDTOSchema),
})

export const getRestServicedeskapiKnowledgebaseArticleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      highlight: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      prev: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOArticleDTOSchema),
})

export const getRestServicedeskapiKnowledgebaseArticleViewPageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getRestServicedeskapiOrganizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOOrganizationDTOSchema),
})

export const postRestServicedeskapiOrganizationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrganizationCreateDTOSchema),
  response: Schema.toStandardSchemaV1(OrganizationDTOSchema),
})

export const getRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationDTOSchema),
})

export const deleteRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(PropertyKeysSchema),
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, propertyKey: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(EntityPropertySchema),
  })

export const putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, propertyKey: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(Schema.Unknown),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, propertyKey: Schema.String }),
    ),
  })

export const getRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOUserDTOSchema),
})

export const postRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersOrganizationUpdateDTOSchema),
})

export const deleteRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersOrganizationUpdateDTOSchema),
})

export const getRestServicedeskapiRequestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchTerm: Schema.optionalKey(Schema.String),
      requestOwnership: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
      requestStatus: Schema.optionalKey(Schema.String),
      approvalStatus: Schema.optionalKey(Schema.String),
      organizationId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      serviceDeskId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      requestTypeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOCustomerRequestDTOSchema),
})

export const postRestServicedeskapiRequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestCreateDTOSchema),
  response: Schema.toStandardSchemaV1(CustomerRequestDTOSchema),
})

export const postRestServicedeskapiRequestValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RequestCreateDTOSchema),
  response: Schema.toStandardSchemaV1(RequestValidationResultDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerRequestDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOApprovalDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueIdOrKey: Schema.String,
      approvalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApprovalDTOSchema),
})

export const postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueIdOrKey: Schema.String,
      approvalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApprovalDecisionRequestDTOSchema),
  response: Schema.toStandardSchemaV1(ApprovalDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOAttachmentDTOSchema),
})

export const postRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(AttachmentCreateDTOSchema),
  response: Schema.toStandardSchemaV1(AttachmentCreateResultDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueIdOrKey: Schema.String,
      attachmentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        issueIdOrKey: Schema.String,
        attachmentId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const getRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      public: Schema.optionalKey(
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
      internal: Schema.optionalKey(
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
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOCommentDTOSchema),
})

export const postRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(CommentCreateDTOSchema),
  response: Schema.toStandardSchemaV1(CommentDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueIdOrKey: Schema.String,
      commentId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        issueIdOrKey: Schema.String,
        commentId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        start: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PagedDTOAttachmentDTOSchema),
  })

export const getRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  response: Schema.toStandardSchemaV1(RequestNotificationSubscriptionDTOSchema),
})

export const putRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
})

export const getRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOUserDTOSchema),
})

export const postRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(RequestParticipantUpdateDTOSchema),
  response: Schema.toStandardSchemaV1(PagedDTOUserDTOSchema),
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(RequestParticipantUpdateDTOSchema),
  response: Schema.toStandardSchemaV1(PagedDTOUserDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOSlaInformationDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      issueIdOrKey: Schema.String,
      slaMetricId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlaInformationDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOCustomerRequestStatusDTOSchema),
})

export const getRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOCustomerTransitionDTOSchema),
})

export const postRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomerTransitionExecutionDTOSchema),
})

export const getRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestIdOrKey: Schema.String })),
  response: Schema.toStandardSchemaV1(CSATFeedbackFullDTOSchema),
})

export const postRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestIdOrKey: Schema.String })),
  json: Schema.toStandardSchemaV1(CSATFeedbackFullDTOSchema),
  response: Schema.toStandardSchemaV1(CSATFeedbackFullDTOSchema),
})

export const deleteRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestIdOrKey: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getRestServicedeskapiRequesttypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchQuery: Schema.optionalKey(Schema.String),
      serviceDeskId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
      includeHiddenRequestTypesInSearch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      restrictionStatus: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTORequestTypeDTOSchema),
})

export const getRestServicedeskapiServicedeskHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOServiceDeskDTOSchema),
})

export const getRestServicedeskapiServicedeskServiceDeskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceDeskDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
    form: Schema.toStandardSchemaV1(
      Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                bytes: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
                contentType: Schema.optionalKey(Schema.String),
                empty: Schema.optionalKey(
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
                inputStream: Schema.optionalKey(Schema.Struct({})),
                name: Schema.optionalKey(Schema.String),
                originalFilename: Schema.optionalKey(Schema.String),
                resource: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      contentAsByteArray: Schema.optionalKey(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                      description: Schema.optionalKey(Schema.String),
                      file: Schema.optionalKey(Schema.instanceOf(File)),
                      filename: Schema.optionalKey(Schema.String),
                      inputStream: Schema.optionalKey(Schema.Struct({})),
                      open: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      readable: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                      uri: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'contentAsByteArray',
                          'description',
                          'file',
                          'filename',
                          'inputStream',
                          'open',
                          'readable',
                          'uri',
                          'url',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
                size: Schema.optionalKey(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'bytes',
                    'contentType',
                    'empty',
                    'inputStream',
                    'name',
                    'originalFilename',
                    'resource',
                    'size',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOUserDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  json: Schema.toStandardSchemaV1(ServiceDeskCustomerDTOSchema),
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  json: Schema.toStandardSchemaV1(ServiceDeskCustomerDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerInviteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      strictConflictStatusCode: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ServiceDeskCustomerInviteDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
    json: Schema.toStandardSchemaV1(ServiceDeskCustomerDTOSchema),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
        highlight: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        start: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        cursor: Schema.optionalKey(Schema.String),
        prev: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    response: Schema.toStandardSchemaV1(PagedDTOArticleDTOSchema),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      accountId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOOrganizationDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationServiceDeskUpdateDTOSchema),
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationServiceDeskUpdateDTOSchema),
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOQueueDTOSchema),
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceDeskId: Schema.String,
      queueId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeCount: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueueDTOSchema),
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      serviceDeskId: Schema.String,
      queueId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTOIssueBeanSchema),
})

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      expand: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
        ),
      ),
      searchQuery: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      includeHiddenRequestTypesInSearch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      restrictionStatus: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTORequestTypeDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  json: Schema.toStandardSchemaV1(RequestTypeCreateDTOSchema),
  response: Schema.toStandardSchemaV1(RequestTypeDTOSchema),
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
    json: Schema.toStandardSchemaV1(RequestTypePermissionCheckRequestDTOSchema),
    response: Schema.toStandardSchemaV1(RequestTypePermissionCheckResponseSchema),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ serviceDeskId: Schema.String, requestTypeId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expand: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(RequestTypeDTOSchema),
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceDeskId: Schema.String,
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceDeskId: Schema.String,
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        expand: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('')))),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomerRequestCreateMetaDTOSchema),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        serviceDeskId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(PropertyKeysSchema),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceDeskId: Schema.String,
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        propertyKey: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(EntityPropertySchema),
  })

export const putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceDeskId: Schema.String,
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        propertyKey: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        serviceDeskId: Schema.String,
        requestTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        propertyKey: Schema.String,
      }),
    ),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ serviceDeskId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagedDTORequestTypeGroupDTOSchema),
})
