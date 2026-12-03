import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AdditionalCommentDTOSchema = v.pipe(
  v.partial(v.strictObject({ body: v.pipe(v.string(), v.description('Content of the comment.')) })),
  v.metadata({ ref: 'AdditionalCommentDTO' }),
)

export type AdditionalCommentDTO = v.InferOutput<typeof AdditionalCommentDTOSchema>

export const SelfLinkDTOSchema = v.pipe(
  v.partial(v.strictObject({ self: v.pipe(v.string(), v.url()) })),
  v.metadata({ ref: 'SelfLinkDTO' }),
)

export type SelfLinkDTO = v.InferOutput<typeof SelfLinkDTOSchema>

export const UserLinkDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatarUrls: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
        ),
      ),
      jiraRest: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('REST API URL for the customer.'),
      ),
      self: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: 'UserLinkDTO' }),
)

export type UserLinkDTO = v.InferOutput<typeof UserLinkDTOSchema>

export const UserDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(
        UserLinkDTOSchema,
        v.description('URLs for the customer record and related items.'),
      ),
      accountId: v.pipe(
        v.string(),
        v.description(
          'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
        ),
      ),
      active: v.pipe(
        v.boolean(),
        v.description('Indicates if the customer is active (true) or inactive (false)'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
        ),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UserDTO' }),
)

export type UserDTO = v.InferOutput<typeof UserDTOSchema>

export const ApproverDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      approver: v.pipe(
        UserDTOSchema,
        v.description('Details of the User who is providing approval.'),
      ),
      approverDecision: v.pipe(
        v.picklist(['approved', 'declined', 'pending']),
        v.description('Decision made by the approver.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ApproverDTO' }),
)

export type ApproverDTO = v.InferOutput<typeof ApproverDTOSchema>

export const DateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      epochMillis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
        ),
      ),
      friendly: v.pipe(v.string(), v.description('Date in a user-friendly text format.')),
      iso8601: v.pipe(v.string(), v.description('Date in ISO8601 format.')),
      jira: v.pipe(
        v.string(),
        v.description(
          'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DateDTO' }),
)

export type DateDTO = v.InferOutput<typeof DateDTOSchema>

export const ApprovalDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('The REST API URL of the approval.')),
      approvers: v.pipe(
        v.array(ApproverDTOSchema),
        v.description('Detailed list of the users who must provide a response to the approval.'),
      ),
      canAnswerApproval: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
        ),
      ),
      completedDate: v.pipe(DateDTOSchema, v.description('Date the approval was completed.')),
      createdDate: v.pipe(DateDTOSchema, v.description('Date the approval was created.')),
      finalDecision: v.pipe(
        v.picklist(['approved', 'declined', 'pending']),
        v.description('Outcome of the approval, based on the approvals provided by all approvers.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the approval.')),
      name: v.pipe(
        v.string(),
        v.description('Description of the approval being sought or provided.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ApprovalDTO' }),
)

export type ApprovalDTO = v.InferOutput<typeof ApprovalDTOSchema>

export const ApprovalDecisionRequestDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      decision: v.pipe(
        v.picklist(['approve', 'decline']),
        v.description('Response to the approval request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ApprovalDecisionRequestDTO' }),
)

export type ApprovalDecisionRequestDTO = v.InferOutput<typeof ApprovalDecisionRequestDTOSchema>

export const ContentDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      iframeSrc: v.pipe(
        v.string(),
        v.description(
          'Url containing the body of the article (without title), suitable for rendering in an iframe',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentDTO' }),
)

export type ContentDTO = v.InferOutput<typeof ContentDTOSchema>

export const SourceDTOSchema = v.pipe(
  v.partial(
    v.looseObject({
      type: v.pipe(v.literal('confluence'), v.description('Type of the knowledge base source')),
    }),
  ),
  v.metadata({ ref: 'SourceDTO' }),
)

export type SourceDTO = v.InferOutput<typeof SourceDTOSchema>

export const ArticleDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: ContentDTOSchema,
      excerpt: v.pipe(
        v.string(),
        v.description('Excerpt of the article which matches the given query string.'),
      ),
      source: v.pipe(SourceDTOSchema, v.description('Source of the article.')),
      title: v.pipe(v.string(), v.description('Title of the article.')),
    }),
  ),
  v.metadata({ ref: 'ArticleDTO' }),
)

export type ArticleDTO = v.InferOutput<typeof ArticleDTOSchema>

export const AssetsWorkspaceDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        workspaceId: v.pipe(
          v.string(),
          v.description('The workspace ID used as the identifier to access the Assets REST API.'),
        ),
      }),
    ),
    v.description('Details of an Assets workspace ID.'),
  ),
  v.metadata({ ref: 'AssetsWorkspaceDTO' }),
)

export type AssetsWorkspaceDTO = v.InferOutput<typeof AssetsWorkspaceDTOSchema>

export const AttachmentCreateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalComment: v.pipe(
        AdditionalCommentDTOSchema,
        v.description('Additional content of the comment'),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('Controls whether the comment and its attachments are visible to customers'),
      ),
      temporaryAttachmentIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of IDs for the temporary attachments to be added to the customer request.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentCreateDTO' }),
)

export type AttachmentCreateDTO = v.InferOutput<typeof AttachmentCreateDTOSchema>

export const PagedLinkDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      base: v.pipe(v.pipe(v.string(), v.url()), v.description('Base URL for the REST API calls.')),
      context: v.string(),
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('REST API URL for the next page, if there is one.'),
      ),
      prev: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('REST API URL for the previous page, if there is one.'),
      ),
      self: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('REST API URL for the current page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedLinkDTO' }),
)

export type PagedLinkDTO = v.InferOutput<typeof PagedLinkDTOSchema>

export const AttachmentLinkDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.pipe(v.pipe(v.string(), v.url()), v.description('URL for the attachment.')),
      jiraRest: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('REST API URL for the attachment'),
      ),
      self: v.pipe(v.string(), v.url()),
      thumbnail: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("URL for the attachment's thumbnail image."),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentLinkDTO' }),
)

export type AttachmentLinkDTO = v.InferOutput<typeof AttachmentLinkDTOSchema>

export const AttachmentDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(AttachmentLinkDTOSchema, v.description('Various URLs for the attachment.')),
      author: v.pipe(UserDTOSchema, v.description('Details of the user who attached the file.')),
      created: v.pipe(DateDTOSchema, v.description('Date the attachment was added.')),
      filename: v.pipe(v.string(), v.description('Filename of the item attached.')),
      mimeType: v.pipe(v.string(), v.description('MIME type of the attachment.')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size of the attachment in bytes.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentDTO' }),
)

export type AttachmentDTO = v.InferOutput<typeof AttachmentDTOSchema>

export const PagedDTOAttachmentDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(AttachmentDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOAttachmentDTO' }),
)

export type PagedDTOAttachmentDTO = v.InferOutput<typeof PagedDTOAttachmentDTOSchema>

export const RenderedValueDTOSchema = v.pipe(
  v.partial(v.strictObject({ html: v.string() })),
  v.metadata({ ref: 'RenderedValueDTO' }),
)

export type RenderedValueDTO = v.InferOutput<typeof RenderedValueDTOSchema>

export const CommentDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.pipe(
        v.array(v.string()),
        v.description(
          'List of items that can be expanded in the response by specifying the expand query parameter.',
        ),
      ),
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL link to the comment.')),
      attachments: v.pipe(
        PagedDTOAttachmentDTOSchema,
        v.description('List of the attachments included in the comment.'),
      ),
      author: v.pipe(
        UserDTOSchema,
        v.description('Details of the customer who authored the comment.'),
      ),
      body: v.pipe(v.string(), v.description('Content of the comment.')),
      created: v.pipe(DateDTOSchema, v.description('Date the comment was created.')),
      id: v.pipe(v.string(), v.description('ID of the comment.')),
      public: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the comment is public (true) or private/internal (false).',
        ),
      ),
      renderedBody: v.pipe(
        RenderedValueDTOSchema,
        v.description('The rendered body of the comment.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CommentDTO' }),
)

export type CommentDTO = v.InferOutput<typeof CommentDTOSchema>

export const AttachmentCreateResultDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      attachments: v.pipe(
        PagedDTOAttachmentDTOSchema,
        v.description('List of the attachments added.'),
      ),
      comment: v.pipe(
        CommentDTOSchema,
        v.description('Details of the comment included with the attachments.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentCreateResultDTO' }),
)

export type AttachmentCreateResultDTO = v.InferOutput<typeof AttachmentCreateResultDTOSchema>

export const AvatarUrlsBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      '16x16': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the item's 16x16 pixel avatar."),
      ),
      '24x24': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the item's 24x24 pixel avatar."),
      ),
      '32x32': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the item's 32x32 pixel avatar."),
      ),
      '48x48': v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the item's 48x48 pixel avatar."),
      ),
    }),
  ),
  v.metadata({ ref: 'AvatarUrlsBean' }),
)

export type AvatarUrlsBean = v.InferOutput<typeof AvatarUrlsBeanSchema>

export const CSATFeedbackFullDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      comment: v.pipe(
        AdditionalCommentDTOSchema,
        v.description('(Optional) The comment provided with this feedback.'),
      ),
      rating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A numeric representation of the rating, this must be an integer value between 1 and 5.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('Indicates the type of feedback, supported values: `csat`.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CSATFeedbackFullDTO' }),
)

export type CSATFeedbackFullDTO = v.InferOutput<typeof CSATFeedbackFullDTOSchema>

export const ChangeDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        field: v.pipe(
          v.string(),
          v.description('The name of the field changed.'),
          v.metadata({ readOnly: true }),
        ),
        fieldId: v.pipe(
          v.string(),
          v.description('The ID of the field changed.'),
          v.metadata({ readOnly: true }),
        ),
        fieldtype: v.pipe(
          v.string(),
          v.description('The type of the field changed.'),
          v.metadata({ readOnly: true }),
        ),
        from: v.pipe(
          v.string(),
          v.description('The details of the original value.'),
          v.metadata({ readOnly: true }),
        ),
        fromString: v.pipe(
          v.string(),
          v.description('The details of the original value as a string.'),
          v.metadata({ readOnly: true }),
        ),
        to: v.pipe(
          v.string(),
          v.description('The details of the new value.'),
          v.metadata({ readOnly: true }),
        ),
        toString: v.pipe(
          v.string(),
          v.description('The details of the new value as a string.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A change item.'),
  ),
  v.metadata({ ref: 'ChangeDetails' }),
)

export type ChangeDetails = v.InferOutput<typeof ChangeDetailsSchema>

export const UserDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description(
            'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
          ),
        ),
        accountType: v.pipe(
          v.string(),
          v.description(
            "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
          ),
          v.metadata({ readOnly: true }),
        ),
        active: v.pipe(
          v.boolean(),
          v.description('Whether the user is active.'),
          v.metadata({ readOnly: true }),
        ),
        avatarUrls: v.pipe(
          AvatarUrlsBeanSchema,
          v.description('The avatars of the user.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
          ),
          v.metadata({ readOnly: true }),
        ),
        emailAddress: v.pipe(
          v.string(),
          v.description(
            'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
          ),
          v.metadata({ readOnly: true }),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the user.'),
          v.metadata({ readOnly: true }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
    ),
  ),
  v.metadata({ ref: 'UserDetails' }),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const HistoryMetadataParticipantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        avatarUrl: v.pipe(
          v.string(),
          v.description(
            'The URL to an avatar for the user or system associated with a history record.',
          ),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the user or system associated with a history record.'),
        ),
        displayNameKey: v.pipe(
          v.string(),
          v.description(
            'The key of the display name of the user or system associated with a history record.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the user or system associated with a history record.'),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type of the user or system associated with a history record.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL of the user or system associated with a history record.'),
        ),
      }),
    ),
    v.description('Details of user or system associated with a issue history metadata item.'),
  ),
  v.metadata({ ref: 'HistoryMetadataParticipant' }),
)

export type HistoryMetadataParticipant = v.InferOutput<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        activityDescription: v.pipe(
          v.string(),
          v.description('The activity described in the history record.'),
        ),
        activityDescriptionKey: v.pipe(
          v.string(),
          v.description('The key of the activity described in the history record.'),
        ),
        actor: v.pipe(
          HistoryMetadataParticipantSchema,
          v.description('Details of the user whose action created the history record.'),
        ),
        cause: v.pipe(
          HistoryMetadataParticipantSchema,
          v.description('Details of the cause that triggered the creation the history record.'),
        ),
        description: v.pipe(v.string(), v.description('The description of the history record.')),
        descriptionKey: v.pipe(
          v.string(),
          v.description('The description key of the history record.'),
        ),
        emailDescription: v.pipe(
          v.string(),
          v.description('The description of the email address associated the history record.'),
        ),
        emailDescriptionKey: v.pipe(
          v.string(),
          v.description('The description key of the email address associated the history record.'),
        ),
        extraData: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional arbitrary information about the history record.'),
        ),
        generator: v.pipe(
          HistoryMetadataParticipantSchema,
          v.description('Details of the system that generated the history record.'),
        ),
        type: v.pipe(v.string(), v.description('The type of the history record.')),
      }),
    ),
    v.description('Details of issue history metadata.'),
  ),
  v.metadata({ ref: 'HistoryMetadata' }),
)

export type HistoryMetadata = v.InferOutput<typeof HistoryMetadataSchema>

export const ChangelogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        author: v.pipe(
          UserDetailsSchema,
          v.description('The user who made the change.'),
          v.metadata({ readOnly: true }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date on which the change took place.'),
          v.metadata({ readOnly: true }),
        ),
        historyMetadata: v.pipe(
          HistoryMetadataSchema,
          v.description('The history metadata associated with the changed.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the changelog.'),
          v.metadata({ readOnly: true }),
        ),
        items: v.pipe(
          v.array(ChangeDetailsSchema),
          v.description('The list of items changed.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
    ),
  ),
  v.metadata({ ref: 'Changelog' }),
)

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const CommentCreateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      body: v.pipe(v.string(), v.description('Content of the comment.')),
      public: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the comment is public (true) or private/internal (false).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CommentCreateDTO' }),
)

export type CommentCreateDTO = v.InferOutput<typeof CommentCreateDTOSchema>

export const CustomerCreateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
      email: v.pipe(v.string(), v.description("Customer's email address.")),
      fullName: v.pipe(v.string(), v.description("Deprecated, please use 'displayName'.")),
    }),
  ),
  v.metadata({ ref: 'CustomerCreateDTO' }),
)

export type CustomerCreateDTO = v.InferOutput<typeof CustomerCreateDTOSchema>

export const CustomerRequestActionDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed: v.pipe(
        v.boolean(),
        v.description('Indicates whether the user can undertake the action (true) or not (false).'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestActionDTO' }),
)

export type CustomerRequestActionDTO = v.InferOutput<typeof CustomerRequestActionDTOSchema>

export const CustomerRequestActionsDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      addAttachment: v.pipe(
        CustomerRequestActionDTOSchema,
        v.description('Action of adding attachments to a request.'),
      ),
      addComment: v.pipe(
        CustomerRequestActionDTOSchema,
        v.description('Action of adding comments to a request.'),
      ),
      addParticipant: v.pipe(
        CustomerRequestActionDTOSchema,
        v.description('Action of adding participants to a request.'),
      ),
      removeParticipant: v.pipe(
        CustomerRequestActionDTOSchema,
        v.description('Action of removing participants from a request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestActionsDTO' }),
)

export type CustomerRequestActionsDTO = v.InferOutput<typeof CustomerRequestActionsDTOSchema>

type RequestTypeFieldValueDTOType = {
  children?: RequestTypeFieldValueDTOType[] | undefined
  label?: string | undefined
  value?: string | undefined
}

export const RequestTypeFieldValueDTOSchema: v.GenericSchema<RequestTypeFieldValueDTOType> = v.pipe(
  v.partial(
    v.strictObject({
      children: v.pipe(
        v.array(v.lazy(() => RequestTypeFieldValueDTOSchema)),
        v.description('List of child fields.'),
      ),
      label: v.pipe(v.string(), v.description('Label for the field.')),
      value: v.pipe(v.string(), v.description('Value of the field.')),
    }),
  ),
  v.metadata({ ref: 'RequestTypeFieldValueDTO' }),
)

export type RequestTypeFieldValueDTO = v.InferOutput<typeof RequestTypeFieldValueDTOSchema>

export const JsonTypeBeanSchema = v.pipe(
  v.pipe(
    v.strictObject({
      configuration: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
          v.description('If the field is a custom field, the configuration of the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom: v.optional(
        v.pipe(
          v.string(),
          v.description('If the field is a custom field, the URI of the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      customId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('If the field is a custom field, the custom ID of the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      items: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When the data type is an array, the name of the field items within the array.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      system: v.optional(
        v.pipe(
          v.string(),
          v.description('If the field is a system field, the name of the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The data type of the field.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('The schema of a field.'),
  ),
  v.metadata({ ref: 'JsonTypeBean' }),
)

export type JsonTypeBean = v.InferOutput<typeof JsonTypeBeanSchema>

export const RequestTypeFieldDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultValues: v.pipe(
        v.array(RequestTypeFieldValueDTOSchema),
        v.description('List of default values for the field.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the field.')),
      fieldId: v.pipe(v.string(), v.description('ID of the field.')),
      jiraSchema: v.pipe(
        JsonTypeBeanSchema,
        v.description('Jira specific implementation details for the field in the UI.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the field.')),
      presetValues: v.pipe(
        v.array(v.string()),
        v.description('List of preset values for the field.'),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Indicates if the field is required (true) or not (false).'),
      ),
      validValues: v.pipe(
        v.array(RequestTypeFieldValueDTOSchema),
        v.description('List of valid values for the field.'),
      ),
      visible: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'RequestTypeFieldDTO' }),
)

export type RequestTypeFieldDTO = v.InferOutput<typeof RequestTypeFieldDTOSchema>

export const CustomerRequestCreateMetaDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      canAddRequestParticipants: v.pipe(
        v.boolean(),
        v.description('Flag indicating if participants can be added to a request (true) or not.'),
      ),
      canRaiseOnBehalfOf: v.pipe(
        v.boolean(),
        v.description(
          'Flag indicating if a request can be raised on behalf of another user (true) or not.',
        ),
      ),
      requestTypeFields: v.pipe(
        v.array(RequestTypeFieldDTOSchema),
        v.description('List of the fields included in this request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestCreateMetaDTO' }),
)

export type CustomerRequestCreateMetaDTO = v.InferOutput<typeof CustomerRequestCreateMetaDTOSchema>

export const CustomerRequestLinkDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      agent: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Jira agent view URL for the request.'),
      ),
      jiraRest: v.pipe(v.pipe(v.string(), v.url()), v.description('REST API URL for the request.')),
      self: v.pipe(v.string(), v.url()),
      web: v.pipe(v.pipe(v.string(), v.url()), v.description('Web URL for the request.')),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestLinkDTO' }),
)

export type CustomerRequestLinkDTO = v.InferOutput<typeof CustomerRequestLinkDTOSchema>

export const PagedDTOCommentDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(CommentDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOCommentDTO' }),
)

export type PagedDTOCommentDTO = v.InferOutput<typeof PagedDTOCommentDTOSchema>

export const CustomerRequestStatusDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      status: v.pipe(v.string(), v.description('Name of the status condition.')),
      statusCategory: v.pipe(
        v.picklist(['UNDEFINED', 'NEW', 'INDETERMINATE', 'DONE']),
        v.description('Status category the status belongs to.'),
      ),
      statusDate: v.pipe(DateDTOSchema, v.description('Date on which the status was attained.')),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestStatusDTO' }),
)

export type CustomerRequestStatusDTO = v.InferOutput<typeof CustomerRequestStatusDTOSchema>

export const PagedDTOUserDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(UserDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOUserDTO' }),
)

export type PagedDTOUserDTO = v.InferOutput<typeof PagedDTOUserDTOSchema>

export const CustomerRequestFieldValueDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      fieldId: v.pipe(v.string(), v.description('ID of the field.')),
      label: v.pipe(v.string(), v.description('Text label for the field.')),
      renderedValue: v.pipe(v.object({}), v.description('Value of the field rendered in the UI.')),
      value: v.pipe(v.any(), v.description('Value of the field.')),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestFieldValueDTO' }),
)

export type CustomerRequestFieldValueDTO = v.InferOutput<typeof CustomerRequestFieldValueDTOSchema>

export const RequestTypeIconLinkDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      iconUrls: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.url())),
        v.description('URLs for the request type icons.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestTypeIconLinkDTO' }),
)

export type RequestTypeIconLinkDTO = v.InferOutput<typeof RequestTypeIconLinkDTOSchema>

export const RequestTypeIconDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(
        RequestTypeIconLinkDTOSchema,
        v.description('Map of the URLs for the request type icons.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the request type icon.')),
    }),
  ),
  v.metadata({ ref: 'RequestTypeIconDTO' }),
)

export type RequestTypeIconDTO = v.InferOutput<typeof RequestTypeIconDTOSchema>

export const RequestTypeDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.pipe(
        v.array(v.string()),
        v.description(
          'List of items that can be expanded in the response by specifying the expand query parameter.',
        ),
      ),
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL for the request type.')),
      canCreateRequest: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user has permission to create a request with this request type.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of the request type.')),
      fields: v.pipe(
        CustomerRequestCreateMetaDTOSchema,
        v.description(
          'Fields and additional metadata for creating a request that uses the request type',
        ),
      ),
      groupIds: v.pipe(
        v.array(v.string()),
        v.description('List of the request type groups the request type belongs to.'),
      ),
      helpText: v.pipe(v.string(), v.description('Help text for the request type.')),
      icon: v.pipe(RequestTypeIconDTOSchema, v.description("Links to the request type's icons.")),
      id: v.pipe(v.string(), v.description('ID for the request type.')),
      issueTypeId: v.pipe(
        v.string(),
        v.description('ID of the issue type the request type is based upon.'),
      ),
      name: v.pipe(v.string(), v.description('Short name for the request type.')),
      portalId: v.pipe(
        v.string(),
        v.description('ID of the customer portal associated with the service desk project.'),
      ),
      practice: v.pipe(v.string(), v.description("The request type's practice")),
      restrictionStatus: v.pipe(
        v.picklist(['OPEN', 'RESTRICTED']),
        v.description('Whether request type is restricted or not.'),
      ),
      serviceDeskId: v.pipe(
        v.string(),
        v.description('ID of the service desk the request type belongs to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestTypeDTO' }),
)

export type RequestTypeDTO = v.InferOutput<typeof RequestTypeDTOSchema>

export const ServiceDeskDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL to the service desk.')),
      id: v.pipe(v.string(), v.description('ID of the service desk.')),
      projectId: v.pipe(v.string(), v.description('ID of the peer project for the service desk.')),
      projectKey: v.pipe(v.string(), v.description('Key of the peer project of the service desk.')),
      projectName: v.pipe(v.string(), v.description('Name of the project and service desk.')),
      projectTypeKey: v.pipe(v.string(), v.description('Key of the project type.')),
    }),
  ),
  v.metadata({ ref: 'ServiceDeskDTO' }),
)

export type ServiceDeskDTO = v.InferOutput<typeof ServiceDeskDTOSchema>

export const DurationDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      friendly: v.pipe(v.string(), v.description('Duration in a user-friendly text format.')),
      millis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Duration in milliseconds.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DurationDTO' }),
)

export type DurationDTO = v.InferOutput<typeof DurationDTOSchema>

export const SlaInformationCompletedCycleDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      breachTime: v.pipe(
        DateDTOSchema,
        v.description(
          'Time and date at which the SLA cycle breached in case of completed breached cycle or would have breached in case of non-breached completed cycle.',
        ),
      ),
      breached: v.pipe(
        v.boolean(),
        v.description('Indicates if the SLA (duration) was exceeded (true) or not (false).'),
      ),
      elapsedTime: v.pipe(
        DurationDTOSchema,
        v.description('Duration in which the service was completed.'),
      ),
      goalDuration: v.pipe(
        DurationDTOSchema,
        v.description('Duration within which the service should have been completed.'),
      ),
      remainingTime: v.pipe(
        DurationDTOSchema,
        v.description('Duration remaining after the service was completed.'),
      ),
      startTime: v.pipe(
        DateDTOSchema,
        v.description('Time and date at which the SLA cycle started.'),
      ),
      stopTime: v.pipe(
        DateDTOSchema,
        v.description('Time and date at which the SLA cycle completed.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SlaInformationCompletedCycleDTO' }),
)

export type SlaInformationCompletedCycleDTO = v.InferOutput<
  typeof SlaInformationCompletedCycleDTOSchema
>

export const SlaInformationOngoingCycleDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      breachTime: v.pipe(
        DateDTOSchema,
        v.description('Time and date at which the SLA cycle would have breached its limit.'),
      ),
      breached: v.pipe(
        v.boolean(),
        v.description('Indicates whether the SLA has been breached (true) or not (false).'),
      ),
      elapsedTime: v.pipe(DurationDTOSchema, v.description('Duration of the service.')),
      goalDuration: v.pipe(
        DurationDTOSchema,
        v.description('Duration within which the service should be completed.'),
      ),
      paused: v.pipe(
        v.boolean(),
        v.description('Indicates whether the SLA is paused (true) or not (false).'),
      ),
      remainingTime: v.pipe(
        DurationDTOSchema,
        v.description('Duration remaining in which to complete the service.'),
      ),
      startTime: v.pipe(
        DateDTOSchema,
        v.description('Time and date at which the SLA cycle started.'),
      ),
      withinCalendarHours: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SlaInformationOngoingCycleDTO' }),
)

export type SlaInformationOngoingCycleDTO = v.InferOutput<
  typeof SlaInformationOngoingCycleDTOSchema
>

export const SlaInformationDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL for the SLA.')),
      completedCycles: v.pipe(
        v.array(SlaInformationCompletedCycleDTOSchema),
        v.description('List of completed cycles for the SLA.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the Service Level Agreement (SLA).')),
      name: v.pipe(v.string(), v.description('Description of the SLA.')),
      ongoingCycle: v.pipe(
        SlaInformationOngoingCycleDTOSchema,
        v.description('Details of the active cycle for the SLA.'),
      ),
      slaDisplayFormat: v.pipe(
        v.string(),
        v.description('Format in which SLA is to be displayed in the UI'),
      ),
    }),
  ),
  v.metadata({ ref: 'SlaInformationDTO' }),
)

export type SlaInformationDTO = v.InferOutput<typeof SlaInformationDTOSchema>

export const PagedDTOSlaInformationDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(SlaInformationDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOSlaInformationDTO' }),
)

export type PagedDTOSlaInformationDTO = v.InferOutput<typeof PagedDTOSlaInformationDTOSchema>

export const PagedDTOCustomerRequestStatusDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(CustomerRequestStatusDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOCustomerRequestStatusDTO' }),
)

export type PagedDTOCustomerRequestStatusDTO = v.InferOutput<
  typeof PagedDTOCustomerRequestStatusDTOSchema
>

export const CustomerRequestDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.pipe(
        v.array(v.string()),
        v.description(
          'List of items that can be expanded in the response by specifying the expand query parameter.',
        ),
      ),
      _links: v.pipe(
        CustomerRequestLinkDTOSchema,
        v.description('List of links associated with the request.'),
      ),
      actions: v.pipe(
        CustomerRequestActionsDTOSchema,
        v.description('List of actions that the user can take on the request.'),
      ),
      attachments: v.pipe(
        PagedDTOAttachmentDTOSchema,
        v.description('List of attachments included with the request.'),
      ),
      comments: v.pipe(
        PagedDTOCommentDTOSchema,
        v.description('List of comments included with the request.'),
      ),
      createdDate: v.pipe(DateDTOSchema, v.description('Date on which the request was created.')),
      currentStatus: v.pipe(
        CustomerRequestStatusDTOSchema,
        v.description('Status of the request.'),
      ),
      issueId: v.pipe(v.string(), v.description('ID of the request, as the peer issue ID.')),
      issueKey: v.pipe(v.string(), v.description('Key of the request, as the peer issue key.')),
      participants: v.pipe(
        PagedDTOUserDTOSchema,
        v.description('Expandable details of the customers participating in the request.'),
      ),
      reporter: v.pipe(
        UserDTOSchema,
        v.description('Details of the customer reporting the request.'),
      ),
      requestFieldValues: v.pipe(
        v.array(CustomerRequestFieldValueDTOSchema),
        v.description(
          'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
        ),
      ),
      requestType: v.pipe(
        RequestTypeDTOSchema,
        v.description('Expandable details of the request type.'),
      ),
      requestTypeId: v.pipe(v.string(), v.description('ID of the request type for the request.')),
      serviceDesk: v.pipe(
        ServiceDeskDTOSchema,
        v.description('Expandable details of the service desk.'),
      ),
      serviceDeskId: v.pipe(
        v.string(),
        v.description('ID of the service desk the request belongs to.'),
      ),
      sla: v.pipe(
        PagedDTOSlaInformationDTOSchema,
        v.description('Expandable details of the SLAs relating to the request.'),
      ),
      status: v.pipe(
        PagedDTOCustomerRequestStatusDTOSchema,
        v.description("Expandable details of the request's status history."),
      ),
      summary: v.pipe(v.string(), v.description('Summary of the request created')),
    }),
  ),
  v.metadata({ ref: 'CustomerRequestDTO' }),
)

export type CustomerRequestDTO = v.InferOutput<typeof CustomerRequestDTOSchema>

export const CustomerTransitionDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the transition.')),
      name: v.pipe(v.string(), v.description('Name of the transition.')),
    }),
  ),
  v.metadata({ ref: 'CustomerTransitionDTO' }),
)

export type CustomerTransitionDTO = v.InferOutput<typeof CustomerTransitionDTOSchema>

export const CustomerTransitionExecutionDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      additionalComment: v.pipe(
        AdditionalCommentDTOSchema,
        v.description('Comment explaining the reason for the transition.'),
      ),
      id: v.pipe(v.string(), v.description('ID of the transition to be performed.')),
    }),
  ),
  v.metadata({ ref: 'CustomerTransitionExecutionDTO' }),
)

export type CustomerTransitionExecutionDTO = v.InferOutput<
  typeof CustomerTransitionExecutionDTOSchema
>

export const EntityPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        key: v.pipe(
          v.string(),
          v.description('The key of the property. Required on create and update.'),
        ),
        value: v.pipe(
          v.any(),
          v.description('The value of the property. Required on create and update.'),
        ),
      }),
    ),
    v.description(
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
    ),
  ),
  v.metadata({ ref: 'EntityProperty' }),
)

export type EntityProperty = v.InferOutput<typeof EntityPropertySchema>

export const I18nErrorMessageSchema = v.pipe(
  v.partial(v.strictObject({ i18nKey: v.string(), parameters: v.array(v.string()) })),
  v.metadata({ ref: 'I18nErrorMessage' }),
)

export type I18nErrorMessage = v.InferOutput<typeof I18nErrorMessageSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(v.strictObject({ errorMessage: v.string(), i18nErrorMessage: I18nErrorMessageSchema })),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ExpandableSchema = v.pipe(
  v.partial(v.strictObject({ _expands: v.array(v.string()) })),
  v.metadata({ ref: 'Expandable' }),
)

export type Expandable = v.InferOutput<typeof ExpandableSchema>

export const FieldMetadataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      allowedValues: v.optional(
        v.pipe(
          v.array(v.pipe(v.any(), v.metadata({ readOnly: true }))),
          v.description('The list of values allowed in the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      autoCompleteUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL that can be used to automatically complete the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      configuration: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
          v.description('The configuration properties.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.any(),
          v.description('The default value of the field.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      hasDefaultValue: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the field has a default value.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the field.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the field.'),
        v.metadata({ readOnly: true }),
      ),
      operations: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.description('The list of operations that can be performed on the field.'),
        v.metadata({ readOnly: true }),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether the field is required.'),
        v.metadata({ readOnly: true }),
      ),
      schema: v.pipe(
        JsonTypeBeanSchema,
        v.description('The data type of the field.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('The metadata describing an issue field.'),
  ),
  v.metadata({ ref: 'FieldMetadata' }),
)

export type FieldMetadata = v.InferOutput<typeof FieldMetadataSchema>

export const JsonNodeSchema = v.pipe(
  v.partial(
    v.strictObject({
      array: v.boolean(),
      bigDecimal: v.boolean(),
      bigInteger: v.boolean(),
      bigIntegerValue: v.pipe(v.number(), v.integer()),
      binary: v.boolean(),
      binaryValue: v.array(v.string()),
      boolean: v.boolean(),
      booleanValue: v.boolean(),
      containerNode: v.boolean(),
      decimalValue: v.number(),
      double: v.boolean(),
      doubleValue: v.number(),
      elements: v.object({}),
      fieldNames: v.object({}),
      fields: v.object({}),
      floatingPointNumber: v.boolean(),
      int: v.boolean(),
      intValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      integralNumber: v.boolean(),
      long: v.boolean(),
      longValue: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      missingNode: v.boolean(),
      null: v.boolean(),
      number: v.boolean(),
      numberType: v.picklist(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL']),
      numberValue: v.number(),
      object: v.boolean(),
      pojo: v.boolean(),
      textValue: v.string(),
      textual: v.boolean(),
      valueAsBoolean: v.boolean(),
      valueAsDouble: v.number(),
      valueAsInt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      valueAsLong: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      valueAsText: v.string(),
      valueNode: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'JsonNode' }),
)

export type JsonNode = v.InferOutput<typeof JsonNodeSchema>

export const FormAnswerSchema = v.pipe(
  v.partial(
    v.strictObject({
      adf: v.pipe(JsonNodeSchema, v.description('Answer in Atlassian Document Format (ADF)')),
      choices: v.pipe(v.array(v.string()), v.description('IDs of selected choices')),
      date: v.pipe(v.string(), v.description('Answer in date format (yyyy-MM-dd)')),
      files: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
        ),
      ),
      text: v.pipe(v.string(), v.description('Answer in free text format')),
      time: v.pipe(v.string(), v.description('Answer in timestamp format (HH:mm)')),
      users: v.pipe(v.array(v.string()), v.description('IDs of selected users')),
    }),
  ),
  v.metadata({ ref: 'FormAnswer' }),
)

export type FormAnswer = v.InferOutput<typeof FormAnswerSchema>

export const FormSchema = v.pipe(
  v.partial(
    v.looseObject({
      answers: v.pipe(
        v.record(v.string(), FormAnswerSchema),
        v.description(
          'JSON mapping of form field answers containing form field IDs and corresponding values.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Form' }),
)

export type Form = v.InferOutput<typeof FormSchema>

export const FormValidationErrorContextDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('ID of the form entity related to the validation error.'),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of form entity related to the validation error.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FormValidationErrorContextDTO' }),
)

export type FormValidationErrorContextDTO = v.InferOutput<
  typeof FormValidationErrorContextDTOSchema
>

export const FormValidationErrorDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.string(), v.description('Machine-readable validation error code.')),
      context: v.pipe(
        v.array(FormValidationErrorContextDTOSchema),
        v.description('Identifies the form entity that caused the validation error.'),
      ),
      detail: v.pipe(v.string(), v.description('Detailed validation error message.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status code.'),
      ),
      title: v.pipe(v.string(), v.description('Short summary of the validation error.')),
    }),
  ),
  v.metadata({ ref: 'FormValidationErrorDTO' }),
)

export type FormValidationErrorDTO = v.InferOutput<typeof FormValidationErrorDTOSchema>

export const I18nErrorMessageDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      i18nKey: v.pipe(v.string(), v.description('Internationalization key for the error message.')),
      parameters: v.pipe(
        v.array(v.string()),
        v.description('Parameters used to render the internationalized error message.'),
      ),
    }),
  ),
  v.metadata({ ref: 'I18nErrorMessageDTO' }),
)

export type I18nErrorMessageDTO = v.InferOutput<typeof I18nErrorMessageDTOSchema>

export const FormValidationErrorResponseDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorMessage: v.pipe(v.string(), v.description('Description of the error.')),
      errors: v.pipe(
        v.array(FormValidationErrorDTOSchema),
        v.description('A list of validation errors.'),
      ),
      i18nErrorMessage: v.pipe(
        I18nErrorMessageDTOSchema,
        v.description('Internationalized error message details.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FormValidationErrorResponseDTO' }),
)

export type FormValidationErrorResponseDTO = v.InferOutput<
  typeof FormValidationErrorResponseDTOSchema
>

export const IncludedFieldsSchema = v.pipe(
  v.partial(
    v.strictObject({
      actuallyIncluded: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      excluded: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      included: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.metadata({ ref: 'IncludedFields' }),
)

export type IncludedFields = v.InferOutput<typeof IncludedFieldsSchema>

export const InputStreamSourceSchema = v.pipe(
  v.partial(v.strictObject({ inputStream: v.object({}) })),
  v.metadata({ ref: 'InputStreamSource' }),
)

export type InputStreamSource = v.InferOutput<typeof InputStreamSourceSchema>

export const InsightWorkspaceDTOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        workspaceId: v.pipe(
          v.string(),
          v.description('The workspace ID used as the identifier to access the Insight REST API.'),
        ),
      }),
    ),
    v.description('Details of an insight workspace ID.'),
  ),
  v.metadata({ ref: 'InsightWorkspaceDTO' }),
)

export type InsightWorkspaceDTO = v.InferOutput<typeof InsightWorkspaceDTOSchema>

export const PageOfChangelogsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        histories: v.pipe(
          v.array(ChangelogSchema),
          v.description('The list of changelogs.'),
          v.metadata({ readOnly: true }),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The maximum number of results that could be on the page.'),
          v.metadata({ readOnly: true }),
        ),
        startAt: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The index of the first item returned on the page.'),
          v.metadata({ readOnly: true }),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of results on the page.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A page of changelogs.'),
  ),
  v.metadata({ ref: 'PageOfChangelogs' }),
)

export type PageOfChangelogs = v.InferOutput<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fields: v.pipe(v.record(v.string(), FieldMetadataSchema), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('A list of editable field details.'),
  ),
  v.metadata({ ref: 'IssueUpdateMetadata' }),
)

export type IssueUpdateMetadata = v.InferOutput<typeof IssueUpdateMetadataSchema>

export const SimpleLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        href: v.string(),
        iconClass: v.string(),
        id: v.string(),
        label: v.string(),
        styleClass: v.string(),
        title: v.string(),
        weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description('Details about the operations available in this version.'),
  ),
  v.metadata({ ref: 'SimpleLink' }),
)

export type SimpleLink = v.InferOutput<typeof SimpleLinkSchema>

type LinkGroupType = {
  groups?: LinkGroupType[] | undefined
  header?: v.InferOutput<typeof SimpleLinkSchema> | undefined
  id?: string | undefined
  links?: v.InferOutput<typeof SimpleLinkSchema>[] | undefined
  styleClass?: string | undefined
  weight?: number | undefined
}

export const LinkGroupSchema: v.GenericSchema<LinkGroupType> = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        groups: v.array(v.lazy(() => LinkGroupSchema)),
        header: SimpleLinkSchema,
        id: v.string(),
        links: v.array(SimpleLinkSchema),
        styleClass: v.string(),
        weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description('Details a link group, which defines issue operations.'),
  ),
  v.metadata({ ref: 'LinkGroup' }),
)

export type LinkGroup = v.InferOutput<typeof LinkGroupSchema>

export const OperationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        linkGroups: v.pipe(
          v.array(LinkGroupSchema),
          v.description('Details of the link groups defining issue operations.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Details of the operations that can be performed on the issue.'),
  ),
  v.metadata({ ref: 'Operations' }),
)

export type Operations = v.InferOutput<typeof OperationsSchema>

export const UpdatedProjectCategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.string(),
          v.description('The name of the project category.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the project category.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The description of the project category.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the project category.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A project category.'),
  ),
  v.metadata({ ref: 'UpdatedProjectCategory' }),
)

export type UpdatedProjectCategory = v.InferOutput<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        avatarUrls: v.pipe(
          AvatarUrlsBeanSchema,
          v.description("The URLs of the project's avatars."),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(v.string(), v.description('The ID of the project.')),
        key: v.pipe(
          v.string(),
          v.description('The key of the project.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ readOnly: true }),
        ),
        projectCategory: v.pipe(
          UpdatedProjectCategorySchema,
          v.description('The category the project belongs to.'),
          v.metadata({ readOnly: true }),
        ),
        projectTypeKey: v.pipe(
          v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
          v.description(
            'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
          ),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the project details.'),
          v.metadata({ readOnly: true }),
        ),
        simplified: v.pipe(
          v.boolean(),
          v.description('Whether or not the project is simplified.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Details about a project.'),
  ),
  v.metadata({ ref: 'ProjectDetails' }),
)

export type ProjectDetails = v.InferOutput<typeof ProjectDetailsSchema>

export const ScopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        project: v.pipe(
          ProjectDetailsSchema,
          v.description('The project the item has scope in.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.picklist(['PROJECT', 'TEMPLATE']),
          v.description('The type of scope.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
    ),
  ),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const StatusCategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        colorName: v.pipe(
          v.string(),
          v.description('The name of the color used to represent the status category.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the status category.'),
          v.metadata({ readOnly: true }),
        ),
        key: v.pipe(
          v.string(),
          v.description('The key of the status category.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the status category.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the status category.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A status category.'),
  ),
  v.metadata({ ref: 'StatusCategory' }),
)

export type StatusCategory = v.InferOutput<typeof StatusCategorySchema>

export const StatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        description: v.pipe(
          v.string(),
          v.description('The description of the status.'),
          v.metadata({ readOnly: true }),
        ),
        iconUrl: v.pipe(
          v.string(),
          v.description('The URL of the icon used to represent the status.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the status.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the status.'),
          v.metadata({ readOnly: true }),
        ),
        scope: v.pipe(
          ScopeSchema,
          v.description('The scope of the field.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the status.'),
          v.metadata({ readOnly: true }),
        ),
        statusCategory: v.pipe(
          StatusCategorySchema,
          v.description('The category assigned to the status.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A status.'),
  ),
  v.metadata({ ref: 'StatusDetails' }),
)

export type StatusDetails = v.InferOutput<typeof StatusDetailsSchema>

export const IssueTransitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        expand: v.pipe(
          v.string(),
          v.description(
            'Expand options that include additional transition details in the response.',
          ),
          v.metadata({ readOnly: true }),
        ),
        fields: v.pipe(
          v.record(v.string(), FieldMetadataSchema),
          v.description(
            'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
          ),
          v.metadata({ readOnly: true }),
        ),
        hasScreen: v.pipe(
          v.boolean(),
          v.description('Whether there is a screen associated with the issue transition.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the issue transition. Required when specifying a transition to undertake.',
          ),
        ),
        isAvailable: v.pipe(
          v.boolean(),
          v.description('Whether the transition is available to be performed.'),
          v.metadata({ readOnly: true }),
        ),
        isConditional: v.pipe(
          v.boolean(),
          v.description(
            'Whether the issue has to meet criteria before the issue transition is applied.',
          ),
          v.metadata({ readOnly: true }),
        ),
        isGlobal: v.pipe(
          v.boolean(),
          v.description(
            'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
          ),
          v.metadata({ readOnly: true }),
        ),
        isInitial: v.pipe(
          v.boolean(),
          v.description('Whether this is the initial issue transition for the workflow.'),
          v.metadata({ readOnly: true }),
        ),
        looped: v.boolean(),
        name: v.pipe(
          v.string(),
          v.description('The name of the issue transition.'),
          v.metadata({ readOnly: true }),
        ),
        to: v.pipe(
          StatusDetailsSchema,
          v.description('Details of the issue status after the transition.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Details of an issue transition.'),
  ),
  v.metadata({ ref: 'IssueTransition' }),
)

export type IssueTransition = v.InferOutput<typeof IssueTransitionSchema>

export const IssueBeanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        changelog: v.pipe(
          PageOfChangelogsSchema,
          v.description('Details of changelogs associated with the issue.'),
          v.metadata({ readOnly: true }),
        ),
        editmeta: v.pipe(
          IssueUpdateMetadataSchema,
          v.description('The metadata for the fields on the issue that can be amended.'),
          v.metadata({ readOnly: true }),
        ),
        expand: v.pipe(
          v.string(),
          v.description('Expand options that include additional issue details in the response.'),
          v.metadata({ readOnly: true }),
        ),
        fields: v.record(v.string(), v.any()),
        fieldsToInclude: IncludedFieldsSchema,
        id: v.pipe(
          v.string(),
          v.description('The ID of the issue.'),
          v.metadata({ readOnly: true }),
        ),
        key: v.pipe(
          v.string(),
          v.description('The key of the issue.'),
          v.metadata({ readOnly: true }),
        ),
        names: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.description('The ID and name of each field present on the issue.'),
          v.metadata({ readOnly: true }),
        ),
        operations: v.pipe(
          OperationsSchema,
          v.description('The operations that can be performed on the issue.'),
          v.metadata({ readOnly: true }),
        ),
        properties: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
          v.description('Details of the issue properties identified in the request.'),
          v.metadata({ readOnly: true }),
        ),
        renderedFields: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
          v.description('The rendered value of each field present on the issue.'),
          v.metadata({ readOnly: true }),
        ),
        schema: v.pipe(
          v.record(v.string(), JsonTypeBeanSchema),
          v.description('The schema describing each field present on the issue.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The URL of the issue details.'),
          v.metadata({ readOnly: true }),
        ),
        transitions: v.pipe(
          v.array(IssueTransitionSchema),
          v.description('The transitions that can be performed on the issue.'),
          v.metadata({ readOnly: true }),
        ),
        versionedRepresentations: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.record(v.string(), v.pipe(v.any(), v.metadata({ readOnly: true }))),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.description('The versions of each field on the issue.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Details about an issue.'),
  ),
  v.metadata({ ref: 'IssueBean' }),
)

export type IssueBean = v.InferOutput<typeof IssueBeanSchema>

export const LinkableSchema = v.pipe(
  v.partial(v.strictObject({ _links: SelfLinkDTOSchema })),
  v.metadata({ ref: 'Linkable' }),
)

export type Linkable = v.InferOutput<typeof LinkableSchema>

export const LinkableAttachmentLinkDTOSchema = v.pipe(
  v.partial(v.strictObject({ _links: AttachmentLinkDTOSchema })),
  v.metadata({ ref: 'LinkableAttachmentLinkDTO' }),
)

export type LinkableAttachmentLinkDTO = v.InferOutput<typeof LinkableAttachmentLinkDTOSchema>

export const LinkableCustomerRequestLinkDTOSchema = v.pipe(
  v.partial(v.strictObject({ _links: CustomerRequestLinkDTOSchema })),
  v.metadata({ ref: 'LinkableCustomerRequestLinkDTO' }),
)

export type LinkableCustomerRequestLinkDTO = v.InferOutput<
  typeof LinkableCustomerRequestLinkDTOSchema
>

export const LinkableUserLinkDTOSchema = v.pipe(
  v.partial(v.strictObject({ _links: UserLinkDTOSchema })),
  v.metadata({ ref: 'LinkableUserLinkDTO' }),
)

export type LinkableUserLinkDTO = v.InferOutput<typeof LinkableUserLinkDTOSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      contentAsByteArray: v.array(v.string()),
      description: v.string(),
      file: v.file(),
      filename: v.string(),
      inputStream: v.object({}),
      open: v.boolean(),
      readable: v.boolean(),
      uri: v.pipe(v.string(), v.url()),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const MultipartFileSchema = v.pipe(
  v.partial(
    v.strictObject({
      bytes: v.array(v.string()),
      contentType: v.string(),
      empty: v.boolean(),
      inputStream: v.object({}),
      name: v.string(),
      originalFilename: v.string(),
      resource: ResourceSchema,
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'MultipartFile' }),
)

export type MultipartFile = v.InferOutput<typeof MultipartFileSchema>

export const OrganizationCreateDTOSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Name of the organization. Must contain 1-200 characters.'),
    ),
  }),
  v.metadata({ ref: 'OrganizationCreateDTO' }),
)

export type OrganizationCreateDTO = v.InferOutput<typeof OrganizationCreateDTOSchema>

export const OrganizationDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL to the organization.')),
      created: v.pipe(
        DateDTOSchema,
        v.description(
          'Date the organization was created. This field may not be present in some older organizations.',
        ),
      ),
      id: v.pipe(v.string(), v.description('A unique system generated ID for the organization.')),
      name: v.pipe(v.string(), v.description('Name of the organization.')),
      scimManaged: v.pipe(
        v.boolean(),
        v.description(
          'Returns if an organization is managed by scim. This field may not be present in some older organizations',
        ),
      ),
      uuid: v.pipe(
        v.string(),
        v.description(
          'A unique system generated ID for the organization. This is identity from the group directory id',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OrganizationDTO' }),
)

export type OrganizationDTO = v.InferOutput<typeof OrganizationDTOSchema>

export const OrganizationServiceDeskUpdateDTOSchema = v.pipe(
  v.looseObject({
    organizationId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
      ),
    ),
    serviceDeskId: v.optional(
      v.pipe(
        v.string(),
        v.description('Service desk Id for which, organization needs to be updated'),
      ),
    ),
  }),
  v.metadata({ ref: 'OrganizationServiceDeskUpdateDTO' }),
)

export type OrganizationServiceDeskUpdateDTO = v.InferOutput<
  typeof OrganizationServiceDeskUpdateDTOSchema
>

export const PagedDTOApprovalDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(ApprovalDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOApprovalDTO' }),
)

export type PagedDTOApprovalDTO = v.InferOutput<typeof PagedDTOApprovalDTOSchema>

export const PagedDTOArticleDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(ArticleDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOArticleDTO' }),
)

export type PagedDTOArticleDTO = v.InferOutput<typeof PagedDTOArticleDTOSchema>

export const PagedDTOAssetsWorkspaceDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(AssetsWorkspaceDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOAssetsWorkspaceDTO' }),
)

export type PagedDTOAssetsWorkspaceDTO = v.InferOutput<typeof PagedDTOAssetsWorkspaceDTOSchema>

export const PagedDTOCustomerRequestDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(CustomerRequestDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOCustomerRequestDTO' }),
)

export type PagedDTOCustomerRequestDTO = v.InferOutput<typeof PagedDTOCustomerRequestDTOSchema>

export const PagedDTOCustomerTransitionDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(CustomerTransitionDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOCustomerTransitionDTO' }),
)

export type PagedDTOCustomerTransitionDTO = v.InferOutput<
  typeof PagedDTOCustomerTransitionDTOSchema
>

export const PagedDTOInsightWorkspaceDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(InsightWorkspaceDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOInsightWorkspaceDTO' }),
)

export type PagedDTOInsightWorkspaceDTO = v.InferOutput<typeof PagedDTOInsightWorkspaceDTOSchema>

export const PagedDTOIssueBeanSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(IssueBeanSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOIssueBean' }),
)

export type PagedDTOIssueBean = v.InferOutput<typeof PagedDTOIssueBeanSchema>

export const PagedDTOOrganizationDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(OrganizationDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOOrganizationDTO' }),
)

export type PagedDTOOrganizationDTO = v.InferOutput<typeof PagedDTOOrganizationDTOSchema>

export const QueueDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL to the queue.')),
      fields: v.pipe(
        v.array(v.string()),
        v.description('Fields returned for each request in the queue.'),
      ),
      id: v.pipe(v.string(), v.description('ID for the queue.')),
      issueCount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The count of customer requests in the queue.'),
      ),
      jql: v.pipe(v.string(), v.description('JQL query that filters reqeusts for the queue.')),
      name: v.pipe(v.string(), v.description('Short name for the queue.')),
    }),
  ),
  v.metadata({ ref: 'QueueDTO' }),
)

export type QueueDTO = v.InferOutput<typeof QueueDTOSchema>

export const PagedDTOQueueDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(QueueDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOQueueDTO' }),
)

export type PagedDTOQueueDTO = v.InferOutput<typeof PagedDTOQueueDTOSchema>

export const PagedDTORequestTypeDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(RequestTypeDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTORequestTypeDTO' }),
)

export type PagedDTORequestTypeDTO = v.InferOutput<typeof PagedDTORequestTypeDTOSchema>

export const RequestTypeGroupDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the request type group')),
      name: v.pipe(v.string(), v.description('Name of the request type group.')),
    }),
  ),
  v.metadata({ ref: 'RequestTypeGroupDTO' }),
)

export type RequestTypeGroupDTO = v.InferOutput<typeof RequestTypeGroupDTOSchema>

export const PagedDTORequestTypeGroupDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(RequestTypeGroupDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTORequestTypeGroupDTO' }),
)

export type PagedDTORequestTypeGroupDTO = v.InferOutput<typeof PagedDTORequestTypeGroupDTOSchema>

export const PagedDTOServiceDeskDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _expands: v.array(v.string()),
      _links: v.pipe(PagedLinkDTOSchema, v.description('List of the links relating to the page.')),
      isLastPage: v.pipe(
        v.boolean(),
        v.description('Indicates if this is the last page of records (true) or not (false).'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of items returned in the page.'),
      ),
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the first item returned in the page.'),
      ),
      values: v.pipe(
        v.array(ServiceDeskDTOSchema),
        v.description('Details of the items included in the page.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PagedDTOServiceDeskDTO' }),
)

export type PagedDTOServiceDeskDTO = v.InferOutput<typeof PagedDTOServiceDeskDTOSchema>

export const PropertyKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        key: v.pipe(
          v.string(),
          v.description('The key of the property.'),
          v.metadata({ readOnly: true }),
        ),
        self: v.pipe(
          v.string(),
          v.description('The URL of the property.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Property key details.'),
  ),
  v.metadata({ ref: 'PropertyKey' }),
)

export type PropertyKey = v.InferOutput<typeof PropertyKeySchema>

export const PropertyKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        keys: v.pipe(
          v.array(PropertyKeySchema),
          v.description('Property key details.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('List of property keys.'),
  ),
  v.metadata({ ref: 'PropertyKeys' }),
)

export type PropertyKeys = v.InferOutput<typeof PropertyKeysSchema>

export const RequestCreateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      channel: v.pipe(
        v.string(),
        v.description('(Experimental) Shows extra information for the request channel.'),
      ),
      form: v.pipe(
        FormSchema,
        v.description(
          "Provides answers to the form associated with a request type. Omit Jira fields from `requestFieldValues` if they're linked to form answers. For form answers in ADF format, set `isAdfRequest` to true.",
        ),
      ),
      isAdfRequest: v.pipe(
        v.boolean(),
        v.description(
          '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
        ),
      ),
      raiseOnBehalfOf: v.pipe(
        v.string(),
        v.description(
          'The `accountId` of the customer that the request is being raised on behalf of.',
        ),
      ),
      requestFieldValues: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'JSON map of Jira field IDs and their values representing the content of the request.',
        ),
      ),
      requestParticipants: v.pipe(
        v.array(v.string()),
        v.description(
          'List of customers to participate in the request, as a list of `accountId` values.',
        ),
      ),
      requestTypeId: v.pipe(v.string(), v.description('ID of the request type for the request.')),
      serviceDeskId: v.pipe(
        v.string(),
        v.description('ID of the service desk in which to create the request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestCreateDTO' }),
)

export type RequestCreateDTO = v.InferOutput<typeof RequestCreateDTOSchema>

export const RequestFieldValidationErrorDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description(
          "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable explanation of why this field failed validation.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestFieldValidationErrorDTO' }),
)

export type RequestFieldValidationErrorDTO = v.InferOutput<
  typeof RequestFieldValidationErrorDTOSchema
>

export const RequestNotificationSubscriptionDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      subscribed: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestNotificationSubscriptionDTO' }),
)

export type RequestNotificationSubscriptionDTO = v.InferOutput<
  typeof RequestNotificationSubscriptionDTOSchema
>

export const RequestParticipantUpdateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of users, specified by account IDs, to add to or remove as participants in the request.',
        ),
      ),
      usernames: v.pipe(
        v.array(v.string()),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestParticipantUpdateDTO' }),
)

export type RequestParticipantUpdateDTO = v.InferOutput<typeof RequestParticipantUpdateDTOSchema>

export const RequestTypeCreateDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('Description of the request type on the service desk.'),
      ),
      helpText: v.pipe(
        v.string(),
        v.description('Help text for the request type on the service desk.'),
      ),
      issueTypeId: v.pipe(
        v.string(),
        v.description('ID of the request type to add to the service desk.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the request type on the service desk.')),
    }),
  ),
  v.metadata({ ref: 'RequestTypeCreateDTO' }),
)

export type RequestTypeCreateDTO = v.InferOutput<typeof RequestTypeCreateDTOSchema>

export const RequestTypePermissionCheckRequestDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountId: v.pipe(v.string(), v.description('The account ID of a user.')),
      permissions: v.pipe(
        v.array(v.picklist(['canCreateRequest', 'canAdminister'])),
        v.description('List of requested permissions.'),
      ),
      requestTypeIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('List of request type IDs.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestTypePermissionCheckRequestDTO' }),
)

export type RequestTypePermissionCheckRequestDTO = v.InferOutput<
  typeof RequestTypePermissionCheckRequestDTOSchema
>

export const RequestTypePermissionCheckResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      canAdminister: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('List of request type IDs for which the user has permission to administer.'),
      ),
      canCreateRequest: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('List of request type IDs for which the user can create requests.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestTypePermissionCheckResponse' }),
)

export type RequestTypePermissionCheckResponse = v.InferOutput<
  typeof RequestTypePermissionCheckResponseSchema
>

export const RequestValidationResultDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'A single, human-readable summary describing why validation failed. Null when valid.',
        ),
      ),
      errorMessages: v.pipe(
        v.array(v.string()),
        v.description(
          'General validation errors that are not attributable to a single field. Empty when valid.',
        ),
      ),
      fieldErrors: v.pipe(
        v.array(RequestFieldValidationErrorDTOSchema),
        v.description(
          'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
        ),
      ),
      formErrors: v.pipe(
        v.array(FormValidationErrorDTOSchema),
        v.description(
          'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
        ),
      ),
      reasonKey: v.pipe(
        v.string(),
        v.description(
          'A machine-readable reason key categorising the overall failure. Null when valid.',
        ),
      ),
      valid: v.pipe(
        v.boolean(),
        v.description(
          'True when the payload is both structurally and semantically valid and safe to create.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestValidationResultDTO' }),
)

export type RequestValidationResultDTO = v.InferOutput<typeof RequestValidationResultDTOSchema>

export const ServiceDeskCustomerDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      accountIds: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'List of users, specified by account IDs, to add to or remove from a service desk.',
        ),
      ),
      usernames: v.pipe(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceDeskCustomerDTO' }),
)

export type ServiceDeskCustomerDTO = v.InferOutput<typeof ServiceDeskCustomerDTOSchema>

export const ServiceDeskCustomerInviteDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayName: v.pipe(v.string(), v.description("Customer's name for display in the UI.")),
      email: v.pipe(v.string(), v.description("Customer's email address.")),
    }),
  ),
  v.metadata({ ref: 'ServiceDeskCustomerInviteDTO' }),
)

export type ServiceDeskCustomerInviteDTO = v.InferOutput<typeof ServiceDeskCustomerInviteDTOSchema>

export const SoftwareInfoDTOSchema = v.pipe(
  v.partial(
    v.strictObject({
      _links: v.pipe(SelfLinkDTOSchema, v.description('REST API URL of the instance.')),
      buildChangeSet: v.pipe(
        v.string(),
        v.description('Reference of the change set included in the build.'),
      ),
      buildDate: v.pipe(DateDTOSchema, v.description('Date of the current build.')),
      isLicensedForUse: v.pipe(
        v.boolean(),
        v.description('Indicates whether the instance is licensed (true) or not (false).'),
      ),
      platformVersion: v.pipe(
        v.string(),
        v.description('Jira Platform version upon which Service Desk is based.'),
      ),
      version: v.pipe(v.string(), v.description('Jira Service Management version.')),
    }),
  ),
  v.metadata({ ref: 'SoftwareInfoDTO' }),
)

export type SoftwareInfoDTO = v.InferOutput<typeof SoftwareInfoDTOSchema>

export const UsersOrganizationUpdateDTOSchema = v.pipe(
  v.partial(
    v.looseObject({
      accountIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of customers, specific by account IDs, to add to or remove from the organization.',
        ),
      ),
      organizationId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The organizationId in which users need to be added'),
      ),
      usernames: v.pipe(
        v.array(v.string()),
        v.description(
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UsersOrganizationUpdateDTO' }),
)

export type UsersOrganizationUpdateDTO = v.InferOutput<typeof UsersOrganizationUpdateDTOSchema>

export const XB3ParentspanidParamsSchema = resolver(v.string())
export const XB3SampledParamsSchema = resolver(v.picklist(['0', '1']))
export const XB3SpanidParamsSchema = resolver(v.string())
export const XB3TraceidParamsSchema = resolver(v.string())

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
