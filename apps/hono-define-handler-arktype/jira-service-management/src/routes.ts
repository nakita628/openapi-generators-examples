import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AdditionalCommentDTOSchema = type({
  'body?': type('string').describe('Content of the comment.'),
  '+': 'reject',
})

export type AdditionalCommentDTO = typeof AdditionalCommentDTOSchema.infer

export const SelfLinkDTOSchema = type({ 'self?': 'string.url', '+': 'reject' })

export type SelfLinkDTO = typeof SelfLinkDTOSchema.infer

export const UserLinkDTOSchema = type({
  'avatarUrls?': type({ '[string]': 'string' }).describe(
    "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
  ),
  'jiraRest?': type('string.url').describe('REST API URL for the customer.'),
  'self?': 'string.url',
  '+': 'reject',
})

export type UserLinkDTO = typeof UserLinkDTOSchema.infer

export const UserDTOSchema = type({
  '_links?': UserLinkDTOSchema.describe('URLs for the customer record and related items.'),
  'accountId?': type('string').describe(
    'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
  ),
  'active?': type('boolean').describe(
    'Indicates if the customer is active (true) or inactive (false)',
  ),
  'displayName?': type('string').describe(
    "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
  ),
  'emailAddress?': type('string').describe(
    "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
  ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'timeZone?': type('string').describe(
    'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
  ),
  '+': 'reject',
})

export type UserDTO = typeof UserDTOSchema.infer

export const ApproverDTOSchema = type({
  'approver?': UserDTOSchema.describe('Details of the User who is providing approval.'),
  'approverDecision?': type("'approved' | 'declined' | 'pending'").describe(
    'Decision made by the approver.',
  ),
  '+': 'reject',
})

export type ApproverDTO = typeof ApproverDTOSchema.infer

export const DateDTOSchema = type({
  'epochMillis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
    ),
  'friendly?': type('string').describe('Date in a user-friendly text format.'),
  'iso8601?': type('string').describe('Date in ISO8601 format.'),
  'jira?': type('string').describe(
    'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
  ),
  '+': 'reject',
})

export type DateDTO = typeof DateDTOSchema.infer

export const ApprovalDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('The REST API URL of the approval.'),
  'approvers?': type(ApproverDTOSchema)
    .array()
    .describe('Detailed list of the users who must provide a response to the approval.'),
  'canAnswerApproval?': type('boolean').describe(
    'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
  ),
  'completedDate?': DateDTOSchema.describe('Date the approval was completed.'),
  'createdDate?': DateDTOSchema.describe('Date the approval was created.'),
  'finalDecision?': type("'approved' | 'declined' | 'pending'").describe(
    'Outcome of the approval, based on the approvals provided by all approvers.',
  ),
  'id?': type('string').describe('ID of the approval.'),
  'name?': type('string').describe('Description of the approval being sought or provided.'),
  '+': 'reject',
})

export type ApprovalDTO = typeof ApprovalDTOSchema.infer

export const ApprovalDecisionRequestDTOSchema = type({
  'decision?': type("'approve' | 'decline'").describe('Response to the approval request.'),
  '+': 'reject',
})

export type ApprovalDecisionRequestDTO = typeof ApprovalDecisionRequestDTOSchema.infer

export const ContentDTOSchema = type({
  'iframeSrc?': type('string').describe(
    'Url containing the body of the article (without title), suitable for rendering in an iframe',
  ),
  '+': 'reject',
})

export type ContentDTO = typeof ContentDTOSchema.infer

export const SourceDTOSchema = type({
  'type?': type("'confluence'").describe('Type of the knowledge base source'),
  '+': 'delete',
})

export type SourceDTO = typeof SourceDTOSchema.infer

export const ArticleDTOSchema = type({
  'content?': ContentDTOSchema,
  'excerpt?': type('string').describe(
    'Excerpt of the article which matches the given query string.',
  ),
  'source?': SourceDTOSchema.describe('Source of the article.'),
  'title?': type('string').describe('Title of the article.'),
  '+': 'reject',
})

export type ArticleDTO = typeof ArticleDTOSchema.infer

export const AssetsWorkspaceDTOSchema = type({
  'workspaceId?': type('string').describe(
    'The workspace ID used as the identifier to access the Assets REST API.',
  ),
  '+': 'reject',
}).describe('Details of an Assets workspace ID.')

export type AssetsWorkspaceDTO = typeof AssetsWorkspaceDTOSchema.infer

export const AttachmentCreateDTOSchema = type({
  'additionalComment?': AdditionalCommentDTOSchema.describe('Additional content of the comment'),
  'public?': type('boolean').describe(
    'Controls whether the comment and its attachments are visible to customers',
  ),
  'temporaryAttachmentIds?': type('string[]').describe(
    'List of IDs for the temporary attachments to be added to the customer request.',
  ),
  '+': 'reject',
})

export type AttachmentCreateDTO = typeof AttachmentCreateDTOSchema.infer

export const PagedLinkDTOSchema = type({
  'base?': type('string.url').describe('Base URL for the REST API calls.'),
  'context?': 'string',
  'next?': type('string.url').describe('REST API URL for the next page, if there is one.'),
  'prev?': type('string.url').describe('REST API URL for the previous page, if there is one.'),
  'self?': type('string.url').describe('REST API URL for the current page.'),
  '+': 'reject',
})

export type PagedLinkDTO = typeof PagedLinkDTOSchema.infer

export const AttachmentLinkDTOSchema = type({
  'content?': type('string.url').describe('URL for the attachment.'),
  'jiraRest?': type('string.url').describe('REST API URL for the attachment'),
  'self?': 'string.url',
  'thumbnail?': type('string.url').describe("URL for the attachment's thumbnail image."),
  '+': 'reject',
})

export type AttachmentLinkDTO = typeof AttachmentLinkDTOSchema.infer

export const AttachmentDTOSchema = type({
  '_links?': AttachmentLinkDTOSchema.describe('Various URLs for the attachment.'),
  'author?': UserDTOSchema.describe('Details of the user who attached the file.'),
  'created?': DateDTOSchema.describe('Date the attachment was added.'),
  'filename?': type('string').describe('Filename of the item attached.'),
  'mimeType?': type('string').describe('MIME type of the attachment.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size of the attachment in bytes.'),
  '+': 'reject',
})

export type AttachmentDTO = typeof AttachmentDTOSchema.infer

export const PagedDTOAttachmentDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(AttachmentDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOAttachmentDTO = typeof PagedDTOAttachmentDTOSchema.infer

export const RenderedValueDTOSchema = type({ 'html?': 'string', '+': 'reject' })

export type RenderedValueDTO = typeof RenderedValueDTOSchema.infer

export const CommentDTOSchema = type({
  '_expands?': type('string[]').describe(
    'List of items that can be expanded in the response by specifying the expand query parameter.',
  ),
  '_links?': SelfLinkDTOSchema.describe('REST API URL link to the comment.'),
  'attachments?': PagedDTOAttachmentDTOSchema.describe(
    'List of the attachments included in the comment.',
  ),
  'author?': UserDTOSchema.describe('Details of the customer who authored the comment.'),
  'body?': type('string').describe('Content of the comment.'),
  'created?': DateDTOSchema.describe('Date the comment was created.'),
  'id?': type('string').describe('ID of the comment.'),
  'public?': type('boolean').describe(
    'Indicates whether the comment is public (true) or private/internal (false).',
  ),
  'renderedBody?': RenderedValueDTOSchema.describe('The rendered body of the comment.'),
  '+': 'reject',
})

export type CommentDTO = typeof CommentDTOSchema.infer

export const AttachmentCreateResultDTOSchema = type({
  'attachments?': PagedDTOAttachmentDTOSchema.describe('List of the attachments added.'),
  'comment?': CommentDTOSchema.describe('Details of the comment included with the attachments.'),
  '+': 'reject',
})

export type AttachmentCreateResultDTO = typeof AttachmentCreateResultDTOSchema.infer

export const AvatarUrlsBeanSchema = type({
  '16x16?': type('string.url').describe("The URL of the item's 16x16 pixel avatar."),
  '24x24?': type('string.url').describe("The URL of the item's 24x24 pixel avatar."),
  '32x32?': type('string.url').describe("The URL of the item's 32x32 pixel avatar."),
  '48x48?': type('string.url').describe("The URL of the item's 48x48 pixel avatar."),
  '+': 'reject',
})

export type AvatarUrlsBean = typeof AvatarUrlsBeanSchema.infer

export const CSATFeedbackFullDTOSchema = type({
  'comment?': AdditionalCommentDTOSchema.describe(
    '(Optional) The comment provided with this feedback.',
  ),
  'rating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A numeric representation of the rating, this must be an integer value between 1 and 5.',
  ),
  'type?': type('string').describe('Indicates the type of feedback, supported values: `csat`.'),
  '+': 'reject',
})

export type CSATFeedbackFullDTO = typeof CSATFeedbackFullDTOSchema.infer

export const ChangeDetailsSchema = type({
  'field?': type('string').describe('The name of the field changed.'),
  'fieldId?': type('string').describe('The ID of the field changed.'),
  'fieldtype?': type('string').describe('The type of the field changed.'),
  'from?': type('string').describe('The details of the original value.'),
  'fromString?': type('string').describe('The details of the original value as a string.'),
  'to?': type('string').describe('The details of the new value.'),
  'toString?': type('string').describe('The details of the new value as a string.'),
  '+': 'reject',
}).describe('A change item.')

export type ChangeDetails = typeof ChangeDetailsSchema.infer

export const UserDetailsSchema = type({
  'accountId?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    ),
  'accountType?': type('string').describe(
    "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
  ),
  'active?': type('boolean').describe('Whether the user is active.'),
  'avatarUrls?': AvatarUrlsBeanSchema.describe('The avatars of the user.'),
  'displayName?': type('string').describe(
    'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
  ),
  'emailAddress?': type('string').describe(
    'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
  ),
  'key?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'name?': type('string').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
  ),
  'self?': type('string').describe('The URL of the user.'),
  'timeZone?': type('string').describe(
    "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
  ),
  '+': 'reject',
}).describe(
  "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
)

export type UserDetails = typeof UserDetailsSchema.infer

export const HistoryMetadataParticipantSchema = type({
  'avatarUrl?': type('string').describe(
    'The URL to an avatar for the user or system associated with a history record.',
  ),
  'displayName?': type('string').describe(
    'The display name of the user or system associated with a history record.',
  ),
  'displayNameKey?': type('string').describe(
    'The key of the display name of the user or system associated with a history record.',
  ),
  'id?': type('string').describe('The ID of the user or system associated with a history record.'),
  'type?': type('string').describe(
    'The type of the user or system associated with a history record.',
  ),
  'url?': type('string').describe(
    'The URL of the user or system associated with a history record.',
  ),
  '+': 'delete',
}).describe('Details of user or system associated with a issue history metadata item.')

export type HistoryMetadataParticipant = typeof HistoryMetadataParticipantSchema.infer

export const HistoryMetadataSchema = type({
  'activityDescription?': type('string').describe('The activity described in the history record.'),
  'activityDescriptionKey?': type('string').describe(
    'The key of the activity described in the history record.',
  ),
  'actor?': HistoryMetadataParticipantSchema.describe(
    'Details of the user whose action created the history record.',
  ),
  'cause?': HistoryMetadataParticipantSchema.describe(
    'Details of the cause that triggered the creation the history record.',
  ),
  'description?': type('string').describe('The description of the history record.'),
  'descriptionKey?': type('string').describe('The description key of the history record.'),
  'emailDescription?': type('string').describe(
    'The description of the email address associated the history record.',
  ),
  'emailDescriptionKey?': type('string').describe(
    'The description key of the email address associated the history record.',
  ),
  'extraData?': type({ '[string]': 'string' }).describe(
    'Additional arbitrary information about the history record.',
  ),
  'generator?': HistoryMetadataParticipantSchema.describe(
    'Details of the system that generated the history record.',
  ),
  'type?': type('string').describe('The type of the history record.'),
  '+': 'delete',
}).describe('Details of issue history metadata.')

export type HistoryMetadata = typeof HistoryMetadataSchema.infer

export const ChangelogSchema = type({
  'author?': UserDetailsSchema.describe('The user who made the change.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date on which the change took place.'),
  'historyMetadata?': HistoryMetadataSchema.describe(
    'The history metadata associated with the changed.',
  ),
  'id?': type('string').describe('The ID of the changelog.'),
  'items?': type(ChangeDetailsSchema).array().describe('The list of items changed.'),
  '+': 'reject',
}).describe(
  'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
)

export type Changelog = typeof ChangelogSchema.infer

export const CommentCreateDTOSchema = type({
  'body?': type('string').describe('Content of the comment.'),
  'public?': type('boolean').describe(
    'Indicates whether the comment is public (true) or private/internal (false).',
  ),
  '+': 'reject',
})

export type CommentCreateDTO = typeof CommentCreateDTOSchema.infer

export const CustomerCreateDTOSchema = type({
  'displayName?': type('string').describe("Customer's name for display in the UI."),
  'email?': type('string').describe("Customer's email address."),
  'fullName?': type('string').describe("Deprecated, please use 'displayName'."),
  '+': 'reject',
})

export type CustomerCreateDTO = typeof CustomerCreateDTOSchema.infer

export const CustomerRequestActionDTOSchema = type({
  'allowed?': type('boolean').describe(
    'Indicates whether the user can undertake the action (true) or not (false).',
  ),
  '+': 'reject',
})

export type CustomerRequestActionDTO = typeof CustomerRequestActionDTOSchema.infer

export const CustomerRequestActionsDTOSchema = type({
  'addAttachment?': CustomerRequestActionDTOSchema.describe(
    'Action of adding attachments to a request.',
  ),
  'addComment?': CustomerRequestActionDTOSchema.describe('Action of adding comments to a request.'),
  'addParticipant?': CustomerRequestActionDTOSchema.describe(
    'Action of adding participants to a request.',
  ),
  'removeParticipant?': CustomerRequestActionDTOSchema.describe(
    'Action of removing participants from a request.',
  ),
  '+': 'reject',
})

export type CustomerRequestActionsDTO = typeof CustomerRequestActionsDTOSchema.infer

export const RequestTypeFieldValueDTOSchema = scope({
  RequestTypeFieldValueDTOSchema: {
    'children?': ['RequestTypeFieldValueDTOSchema[]', '@', 'List of child fields.'],
    'label?': ['string', '@', 'Label for the field.'],
    'value?': ['string', '@', 'Value of the field.'],
    '+': 'reject',
  },
}).export().RequestTypeFieldValueDTOSchema

export type RequestTypeFieldValueDTO = typeof RequestTypeFieldValueDTOSchema.infer

export const JsonTypeBeanSchema = type({
  'configuration?': type({ '[string]': 'unknown' }).describe(
    'If the field is a custom field, the configuration of the field.',
  ),
  'custom?': type('string').describe('If the field is a custom field, the URI of the field.'),
  'customId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('If the field is a custom field, the custom ID of the field.'),
  'items?': type('string').describe(
    'When the data type is an array, the name of the field items within the array.',
  ),
  'system?': type('string').describe('If the field is a system field, the name of the field.'),
  type: type('string').describe('The data type of the field.'),
  '+': 'reject',
}).describe('The schema of a field.')

export type JsonTypeBean = typeof JsonTypeBeanSchema.infer

export const RequestTypeFieldDTOSchema = type({
  'defaultValues?': type(RequestTypeFieldValueDTOSchema)
    .array()
    .describe('List of default values for the field.'),
  'description?': type('string').describe('Description of the field.'),
  'fieldId?': type('string').describe('ID of the field.'),
  'jiraSchema?': JsonTypeBeanSchema.describe(
    'Jira specific implementation details for the field in the UI.',
  ),
  'name?': type('string').describe('Name of the field.'),
  'presetValues?': type('string[]').describe('List of preset values for the field.'),
  'required?': type('boolean').describe(
    'Indicates if the field is required (true) or not (false).',
  ),
  'validValues?': type(RequestTypeFieldValueDTOSchema)
    .array()
    .describe('List of valid values for the field.'),
  'visible?': 'boolean',
  '+': 'reject',
})

export type RequestTypeFieldDTO = typeof RequestTypeFieldDTOSchema.infer

export const CustomerRequestCreateMetaDTOSchema = type({
  'canAddRequestParticipants?': type('boolean').describe(
    'Flag indicating if participants can be added to a request (true) or not.',
  ),
  'canRaiseOnBehalfOf?': type('boolean').describe(
    'Flag indicating if a request can be raised on behalf of another user (true) or not.',
  ),
  'requestTypeFields?': type(RequestTypeFieldDTOSchema)
    .array()
    .describe('List of the fields included in this request.'),
  '+': 'reject',
})

export type CustomerRequestCreateMetaDTO = typeof CustomerRequestCreateMetaDTOSchema.infer

export const CustomerRequestLinkDTOSchema = type({
  'agent?': type('string.url').describe('Jira agent view URL for the request.'),
  'jiraRest?': type('string.url').describe('REST API URL for the request.'),
  'self?': 'string.url',
  'web?': type('string.url').describe('Web URL for the request.'),
  '+': 'reject',
})

export type CustomerRequestLinkDTO = typeof CustomerRequestLinkDTOSchema.infer

export const PagedDTOCommentDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(CommentDTOSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOCommentDTO = typeof PagedDTOCommentDTOSchema.infer

export const CustomerRequestStatusDTOSchema = type({
  'status?': type('string').describe('Name of the status condition.'),
  'statusCategory?': type("'UNDEFINED' | 'NEW' | 'INDETERMINATE' | 'DONE'").describe(
    'Status category the status belongs to.',
  ),
  'statusDate?': DateDTOSchema.describe('Date on which the status was attained.'),
  '+': 'reject',
})

export type CustomerRequestStatusDTO = typeof CustomerRequestStatusDTOSchema.infer

export const PagedDTOUserDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(UserDTOSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOUserDTO = typeof PagedDTOUserDTOSchema.infer

export const CustomerRequestFieldValueDTOSchema = type({
  'fieldId?': type('string').describe('ID of the field.'),
  'label?': type('string').describe('Text label for the field.'),
  'renderedValue?': type({}).describe('Value of the field rendered in the UI.'),
  'value?': type('unknown').describe('Value of the field.'),
  '+': 'reject',
})

export type CustomerRequestFieldValueDTO = typeof CustomerRequestFieldValueDTOSchema.infer

export const RequestTypeIconLinkDTOSchema = type({
  'iconUrls?': type({ '[string]': 'string.url' }).describe('URLs for the request type icons.'),
  '+': 'reject',
})

export type RequestTypeIconLinkDTO = typeof RequestTypeIconLinkDTOSchema.infer

export const RequestTypeIconDTOSchema = type({
  '_links?': RequestTypeIconLinkDTOSchema.describe('Map of the URLs for the request type icons.'),
  'id?': type('string').describe('ID of the request type icon.'),
  '+': 'reject',
})

export type RequestTypeIconDTO = typeof RequestTypeIconDTOSchema.infer

export const RequestTypeDTOSchema = type({
  '_expands?': type('string[]').describe(
    'List of items that can be expanded in the response by specifying the expand query parameter.',
  ),
  '_links?': SelfLinkDTOSchema.describe('REST API URL for the request type.'),
  'canCreateRequest?': type('boolean').describe(
    'Whether the user has permission to create a request with this request type.',
  ),
  'description?': type('string').describe('Description of the request type.'),
  'fields?': CustomerRequestCreateMetaDTOSchema.describe(
    'Fields and additional metadata for creating a request that uses the request type',
  ),
  'groupIds?': type('string[]').describe(
    'List of the request type groups the request type belongs to.',
  ),
  'helpText?': type('string').describe('Help text for the request type.'),
  'icon?': RequestTypeIconDTOSchema.describe("Links to the request type's icons."),
  'id?': type('string').describe('ID for the request type.'),
  'issueTypeId?': type('string').describe('ID of the issue type the request type is based upon.'),
  'name?': type('string').describe('Short name for the request type.'),
  'portalId?': type('string').describe(
    'ID of the customer portal associated with the service desk project.',
  ),
  'practice?': type('string').describe("The request type's practice"),
  'restrictionStatus?': type("'OPEN' | 'RESTRICTED'").describe(
    'Whether request type is restricted or not.',
  ),
  'serviceDeskId?': type('string').describe('ID of the service desk the request type belongs to.'),
  '+': 'reject',
})

export type RequestTypeDTO = typeof RequestTypeDTOSchema.infer

export const ServiceDeskDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('REST API URL to the service desk.'),
  'id?': type('string').describe('ID of the service desk.'),
  'projectId?': type('string').describe('ID of the peer project for the service desk.'),
  'projectKey?': type('string').describe('Key of the peer project of the service desk.'),
  'projectName?': type('string').describe('Name of the project and service desk.'),
  'projectTypeKey?': type('string').describe('Key of the project type.'),
  '+': 'reject',
})

export type ServiceDeskDTO = typeof ServiceDeskDTOSchema.infer

export const DurationDTOSchema = type({
  'friendly?': type('string').describe('Duration in a user-friendly text format.'),
  'millis?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Duration in milliseconds.'),
  '+': 'reject',
})

export type DurationDTO = typeof DurationDTOSchema.infer

export const SlaInformationCompletedCycleDTOSchema = type({
  'breachTime?': DateDTOSchema.describe(
    'Time and date at which the SLA cycle breached in case of completed breached cycle or would have breached in case of non-breached completed cycle.',
  ),
  'breached?': type('boolean').describe(
    'Indicates if the SLA (duration) was exceeded (true) or not (false).',
  ),
  'elapsedTime?': DurationDTOSchema.describe('Duration in which the service was completed.'),
  'goalDuration?': DurationDTOSchema.describe(
    'Duration within which the service should have been completed.',
  ),
  'remainingTime?': DurationDTOSchema.describe(
    'Duration remaining after the service was completed.',
  ),
  'startTime?': DateDTOSchema.describe('Time and date at which the SLA cycle started.'),
  'stopTime?': DateDTOSchema.describe('Time and date at which the SLA cycle completed.'),
  '+': 'reject',
})

export type SlaInformationCompletedCycleDTO = typeof SlaInformationCompletedCycleDTOSchema.infer

export const SlaInformationOngoingCycleDTOSchema = type({
  'breachTime?': DateDTOSchema.describe(
    'Time and date at which the SLA cycle would have breached its limit.',
  ),
  'breached?': type('boolean').describe(
    'Indicates whether the SLA has been breached (true) or not (false).',
  ),
  'elapsedTime?': DurationDTOSchema.describe('Duration of the service.'),
  'goalDuration?': DurationDTOSchema.describe(
    'Duration within which the service should be completed.',
  ),
  'paused?': type('boolean').describe('Indicates whether the SLA is paused (true) or not (false).'),
  'remainingTime?': DurationDTOSchema.describe(
    'Duration remaining in which to complete the service.',
  ),
  'startTime?': DateDTOSchema.describe('Time and date at which the SLA cycle started.'),
  'withinCalendarHours?': type('boolean').describe(
    'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
  ),
  '+': 'reject',
})

export type SlaInformationOngoingCycleDTO = typeof SlaInformationOngoingCycleDTOSchema.infer

export const SlaInformationDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('REST API URL for the SLA.'),
  'completedCycles?': type(SlaInformationCompletedCycleDTOSchema)
    .array()
    .describe('List of completed cycles for the SLA.'),
  'id?': type('string').describe('ID of the Service Level Agreement (SLA).'),
  'name?': type('string').describe('Description of the SLA.'),
  'ongoingCycle?': SlaInformationOngoingCycleDTOSchema.describe(
    'Details of the active cycle for the SLA.',
  ),
  'slaDisplayFormat?': type('string').describe('Format in which SLA is to be displayed in the UI'),
  '+': 'reject',
})

export type SlaInformationDTO = typeof SlaInformationDTOSchema.infer

export const PagedDTOSlaInformationDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(SlaInformationDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOSlaInformationDTO = typeof PagedDTOSlaInformationDTOSchema.infer

export const PagedDTOCustomerRequestStatusDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(CustomerRequestStatusDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOCustomerRequestStatusDTO = typeof PagedDTOCustomerRequestStatusDTOSchema.infer

export const CustomerRequestDTOSchema = type({
  '_expands?': type('string[]').describe(
    'List of items that can be expanded in the response by specifying the expand query parameter.',
  ),
  '_links?': CustomerRequestLinkDTOSchema.describe('List of links associated with the request.'),
  'actions?': CustomerRequestActionsDTOSchema.describe(
    'List of actions that the user can take on the request.',
  ),
  'attachments?': PagedDTOAttachmentDTOSchema.describe(
    'List of attachments included with the request.',
  ),
  'comments?': PagedDTOCommentDTOSchema.describe('List of comments included with the request.'),
  'createdDate?': DateDTOSchema.describe('Date on which the request was created.'),
  'currentStatus?': CustomerRequestStatusDTOSchema.describe('Status of the request.'),
  'issueId?': type('string').describe('ID of the request, as the peer issue ID.'),
  'issueKey?': type('string').describe('Key of the request, as the peer issue key.'),
  'participants?': PagedDTOUserDTOSchema.describe(
    'Expandable details of the customers participating in the request.',
  ),
  'reporter?': UserDTOSchema.describe('Details of the customer reporting the request.'),
  'requestFieldValues?': type(CustomerRequestFieldValueDTOSchema)
    .array()
    .describe(
      'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
    ),
  'requestType?': RequestTypeDTOSchema.describe('Expandable details of the request type.'),
  'requestTypeId?': type('string').describe('ID of the request type for the request.'),
  'serviceDesk?': ServiceDeskDTOSchema.describe('Expandable details of the service desk.'),
  'serviceDeskId?': type('string').describe('ID of the service desk the request belongs to.'),
  'sla?': PagedDTOSlaInformationDTOSchema.describe(
    'Expandable details of the SLAs relating to the request.',
  ),
  'status?': PagedDTOCustomerRequestStatusDTOSchema.describe(
    "Expandable details of the request's status history.",
  ),
  'summary?': type('string').describe('Summary of the request created'),
  '+': 'reject',
})

export type CustomerRequestDTO = typeof CustomerRequestDTOSchema.infer

export const CustomerTransitionDTOSchema = type({
  'id?': type('string').describe('ID of the transition.'),
  'name?': type('string').describe('Name of the transition.'),
  '+': 'reject',
})

export type CustomerTransitionDTO = typeof CustomerTransitionDTOSchema.infer

export const CustomerTransitionExecutionDTOSchema = type({
  'additionalComment?': AdditionalCommentDTOSchema.describe(
    'Comment explaining the reason for the transition.',
  ),
  'id?': type('string').describe('ID of the transition to be performed.'),
  '+': 'reject',
})

export type CustomerTransitionExecutionDTO = typeof CustomerTransitionExecutionDTOSchema.infer

export const EntityPropertySchema = type({
  'key?': type('string').describe('The key of the property. Required on create and update.'),
  'value?': type('unknown').describe('The value of the property. Required on create and update.'),
  '+': 'reject',
}).describe(
  'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
)

export type EntityProperty = typeof EntityPropertySchema.infer

export const I18nErrorMessageSchema = type({
  'i18nKey?': 'string',
  'parameters?': 'string[]',
  '+': 'reject',
})

export type I18nErrorMessage = typeof I18nErrorMessageSchema.infer

export const ErrorResponseSchema = type({
  'errorMessage?': 'string',
  'i18nErrorMessage?': I18nErrorMessageSchema,
  '+': 'reject',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ExpandableSchema = type({ '_expands?': 'string[]', '+': 'reject' })

export type Expandable = typeof ExpandableSchema.infer

export const FieldMetadataSchema = type({
  'allowedValues?': type('unknown[]').describe('The list of values allowed in the field.'),
  'autoCompleteUrl?': type('string').describe(
    'The URL that can be used to automatically complete the field.',
  ),
  'configuration?': type({ '[string]': 'unknown' }).describe('The configuration properties.'),
  'defaultValue?': type('unknown').describe('The default value of the field.'),
  'hasDefaultValue?': type('boolean').describe('Whether the field has a default value.'),
  key: type('string').describe('The key of the field.'),
  name: type('string').describe('The name of the field.'),
  operations: type('string[]').describe(
    'The list of operations that can be performed on the field.',
  ),
  required: type('boolean').describe('Whether the field is required.'),
  schema: JsonTypeBeanSchema.describe('The data type of the field.'),
  '+': 'reject',
}).describe('The metadata describing an issue field.')

export type FieldMetadata = typeof FieldMetadataSchema.infer

export const JsonNodeSchema = type({
  'array?': 'boolean',
  'bigDecimal?': 'boolean',
  'bigInteger?': 'boolean',
  'bigIntegerValue?': 'number.integer',
  'binary?': 'boolean',
  'binaryValue?': 'string[]',
  'boolean?': 'boolean',
  'booleanValue?': 'boolean',
  'containerNode?': 'boolean',
  'decimalValue?': 'number',
  'double?': 'boolean',
  'doubleValue?': 'number',
  'elements?': type({}),
  'fieldNames?': type({}),
  'fields?': type({}),
  'floatingPointNumber?': 'boolean',
  'int?': 'boolean',
  'intValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'integralNumber?': 'boolean',
  'long?': 'boolean',
  'longValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'missingNode?': 'boolean',
  'null?': 'boolean',
  'number?': 'boolean',
  'numberType?': "'INT' | 'LONG' | 'BIG_INTEGER' | 'FLOAT' | 'DOUBLE' | 'BIG_DECIMAL'",
  'numberValue?': 'number',
  'object?': 'boolean',
  'pojo?': 'boolean',
  'textValue?': 'string',
  'textual?': 'boolean',
  'valueAsBoolean?': 'boolean',
  'valueAsDouble?': 'number',
  'valueAsInt?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'valueAsLong?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'valueAsText?': 'string',
  'valueNode?': 'boolean',
  '+': 'reject',
})

export type JsonNode = typeof JsonNodeSchema.infer

export const FormAnswerSchema = type({
  'adf?': JsonNodeSchema.describe('Answer in Atlassian Document Format (ADF)'),
  'choices?': type('string[]').describe('IDs of selected choices'),
  'date?': type('string').describe('Answer in date format (yyyy-MM-dd)'),
  'files?': type('string[]').describe(
    'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
  ),
  'text?': type('string').describe('Answer in free text format'),
  'time?': type('string').describe('Answer in timestamp format (HH:mm)'),
  'users?': type('string[]').describe('IDs of selected users'),
  '+': 'reject',
})

export type FormAnswer = typeof FormAnswerSchema.infer

export const FormSchema = type({
  'answers?': type({ '[string]': FormAnswerSchema }).describe(
    'JSON mapping of form field answers containing form field IDs and corresponding values.',
  ),
  '+': 'delete',
})

export type Form = typeof FormSchema.infer

export const FormValidationErrorContextDTOSchema = type({
  'id?': type('string').describe('ID of the form entity related to the validation error.'),
  'type?': type('string').describe('Type of form entity related to the validation error.'),
  '+': 'reject',
})

export type FormValidationErrorContextDTO = typeof FormValidationErrorContextDTOSchema.infer

export const FormValidationErrorDTOSchema = type({
  'code?': type('string').describe('Machine-readable validation error code.'),
  'context?': type(FormValidationErrorContextDTOSchema)
    .array()
    .describe('Identifies the form entity that caused the validation error.'),
  'detail?': type('string').describe('Detailed validation error message.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('Short summary of the validation error.'),
  '+': 'reject',
})

export type FormValidationErrorDTO = typeof FormValidationErrorDTOSchema.infer

export const I18nErrorMessageDTOSchema = type({
  'i18nKey?': type('string').describe('Internationalization key for the error message.'),
  'parameters?': type('string[]').describe(
    'Parameters used to render the internationalized error message.',
  ),
  '+': 'reject',
})

export type I18nErrorMessageDTO = typeof I18nErrorMessageDTOSchema.infer

export const FormValidationErrorResponseDTOSchema = type({
  'errorMessage?': type('string').describe('Description of the error.'),
  'errors?': type(FormValidationErrorDTOSchema).array().describe('A list of validation errors.'),
  'i18nErrorMessage?': I18nErrorMessageDTOSchema.describe(
    'Internationalized error message details.',
  ),
  '+': 'reject',
})

export type FormValidationErrorResponseDTO = typeof FormValidationErrorResponseDTOSchema.infer

export const IncludedFieldsSchema = type({
  'actuallyIncluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'excluded?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'included?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  '+': 'reject',
})

export type IncludedFields = typeof IncludedFieldsSchema.infer

export const InputStreamSourceSchema = type({ 'inputStream?': type({}), '+': 'reject' })

export type InputStreamSource = typeof InputStreamSourceSchema.infer

export const InsightWorkspaceDTOSchema = type({
  'workspaceId?': type('string').describe(
    'The workspace ID used as the identifier to access the Insight REST API.',
  ),
  '+': 'reject',
}).describe('Details of an insight workspace ID.')

export type InsightWorkspaceDTO = typeof InsightWorkspaceDTOSchema.infer

export const PageOfChangelogsSchema = type({
  'histories?': type(ChangelogSchema).array().describe('The list of changelogs.'),
  'maxResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of results that could be on the page.',
  ),
  'startAt?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of the first item returned on the page.',
  ),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of results on the page.',
  ),
  '+': 'reject',
}).describe('A page of changelogs.')

export type PageOfChangelogs = typeof PageOfChangelogsSchema.infer

export const IssueUpdateMetadataSchema = type({
  'fields?': type({ '[string]': FieldMetadataSchema }),
}).describe('A list of editable field details.')

export type IssueUpdateMetadata = typeof IssueUpdateMetadataSchema.infer

export const SimpleLinkSchema = type({
  'href?': 'string',
  'iconClass?': 'string',
  'id?': 'string',
  'label?': 'string',
  'styleClass?': 'string',
  'title?': 'string',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Details about the operations available in this version.')

export type SimpleLink = typeof SimpleLinkSchema.infer

export const LinkGroupSchema = scope({
  SimpleLinkSchema: SimpleLinkSchema,
  LinkGroupSchema: [
    {
      'groups?': 'LinkGroupSchema[]',
      'header?': 'SimpleLinkSchema',
      'id?': 'string',
      'links?': 'SimpleLinkSchema[]',
      'styleClass?': 'string',
      'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      '+': 'reject',
    },
    '@',
    'Details a link group, which defines issue operations.',
  ],
}).export().LinkGroupSchema

export type LinkGroup = typeof LinkGroupSchema.infer

export const OperationsSchema = type({
  'linkGroups?': type(LinkGroupSchema)
    .array()
    .describe('Details of the link groups defining issue operations.'),
  '+': 'delete',
}).describe('Details of the operations that can be performed on the issue.')

export type Operations = typeof OperationsSchema.infer

export const UpdatedProjectCategorySchema = type({
  'description?': type('string').describe('The name of the project category.'),
  'id?': type('string').describe('The ID of the project category.'),
  'name?': type('string').describe('The description of the project category.'),
  'self?': type('string').describe('The URL of the project category.'),
  '+': 'reject',
}).describe('A project category.')

export type UpdatedProjectCategory = typeof UpdatedProjectCategorySchema.infer

export const ProjectDetailsSchema = type({
  'avatarUrls?': AvatarUrlsBeanSchema.describe("The URLs of the project's avatars."),
  'id?': type('string').describe('The ID of the project.'),
  'key?': type('string').describe('The key of the project.'),
  'name?': type('string').describe('The name of the project.'),
  'projectCategory?': UpdatedProjectCategorySchema.describe('The category the project belongs to.'),
  'projectTypeKey?': type(
    "'software' | 'service_desk' | 'business' | 'product_discovery'",
  ).describe(
    'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
  ),
  'self?': type('string').describe('The URL of the project details.'),
  'simplified?': type('boolean').describe('Whether or not the project is simplified.'),
  '+': 'reject',
}).describe('Details about a project.')

export type ProjectDetails = typeof ProjectDetailsSchema.infer

export const ScopeSchema = type({
  'project?': ProjectDetailsSchema.describe('The project the item has scope in.'),
  'type?': type("'PROJECT' | 'TEMPLATE'").describe('The type of scope.'),
  '+': 'delete',
}).describe(
  'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
)

export type Scope = typeof ScopeSchema.infer

export const StatusCategorySchema = type({
  'colorName?': type('string').describe(
    'The name of the color used to represent the status category.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the status category.'),
  'key?': type('string').describe('The key of the status category.'),
  'name?': type('string').describe('The name of the status category.'),
  'self?': type('string').describe('The URL of the status category.'),
  '+': 'delete',
}).describe('A status category.')

export type StatusCategory = typeof StatusCategorySchema.infer

export const StatusDetailsSchema = type({
  'description?': type('string').describe('The description of the status.'),
  'iconUrl?': type('string').describe('The URL of the icon used to represent the status.'),
  'id?': type('string').describe('The ID of the status.'),
  'name?': type('string').describe('The name of the status.'),
  'scope?': ScopeSchema.describe('The scope of the field.'),
  'self?': type('string').describe('The URL of the status.'),
  'statusCategory?': StatusCategorySchema.describe('The category assigned to the status.'),
  '+': 'delete',
}).describe('A status.')

export type StatusDetails = typeof StatusDetailsSchema.infer

export const IssueTransitionSchema = type({
  'expand?': type('string').describe(
    'Expand options that include additional transition details in the response.',
  ),
  'fields?': type({ '[string]': FieldMetadataSchema }).describe(
    'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
  ),
  'hasScreen?': type('boolean').describe(
    'Whether there is a screen associated with the issue transition.',
  ),
  'id?': type('string').describe(
    'The ID of the issue transition. Required when specifying a transition to undertake.',
  ),
  'isAvailable?': type('boolean').describe('Whether the transition is available to be performed.'),
  'isConditional?': type('boolean').describe(
    'Whether the issue has to meet criteria before the issue transition is applied.',
  ),
  'isGlobal?': type('boolean').describe(
    'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
  ),
  'isInitial?': type('boolean').describe(
    'Whether this is the initial issue transition for the workflow.',
  ),
  'looped?': 'boolean',
  'name?': type('string').describe('The name of the issue transition.'),
  'to?': StatusDetailsSchema.describe('Details of the issue status after the transition.'),
  '+': 'delete',
}).describe('Details of an issue transition.')

export type IssueTransition = typeof IssueTransitionSchema.infer

export const IssueBeanSchema = type({
  'changelog?': PageOfChangelogsSchema.describe('Details of changelogs associated with the issue.'),
  'editmeta?': IssueUpdateMetadataSchema.describe(
    'The metadata for the fields on the issue that can be amended.',
  ),
  'expand?': type('string').describe(
    'Expand options that include additional issue details in the response.',
  ),
  'fields?': type({ '[string]': 'unknown' }),
  'fieldsToInclude?': IncludedFieldsSchema,
  'id?': type('string').describe('The ID of the issue.'),
  'key?': type('string').describe('The key of the issue.'),
  'names?': type({ '[string]': 'string' }).describe(
    'The ID and name of each field present on the issue.',
  ),
  'operations?': OperationsSchema.describe('The operations that can be performed on the issue.'),
  'properties?': type({ '[string]': 'unknown' }).describe(
    'Details of the issue properties identified in the request.',
  ),
  'renderedFields?': type({ '[string]': 'unknown' }).describe(
    'The rendered value of each field present on the issue.',
  ),
  'schema?': type({ '[string]': JsonTypeBeanSchema }).describe(
    'The schema describing each field present on the issue.',
  ),
  'self?': type('string.url').describe('The URL of the issue details.'),
  'transitions?': type(IssueTransitionSchema)
    .array()
    .describe('The transitions that can be performed on the issue.'),
  'versionedRepresentations?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'The versions of each field on the issue.',
  ),
  '+': 'reject',
}).describe('Details about an issue.')

export type IssueBean = typeof IssueBeanSchema.infer

export const LinkableSchema = type({ '_links?': SelfLinkDTOSchema, '+': 'reject' })

export type Linkable = typeof LinkableSchema.infer

export const LinkableAttachmentLinkDTOSchema = type({
  '_links?': AttachmentLinkDTOSchema,
  '+': 'reject',
})

export type LinkableAttachmentLinkDTO = typeof LinkableAttachmentLinkDTOSchema.infer

export const LinkableCustomerRequestLinkDTOSchema = type({
  '_links?': CustomerRequestLinkDTOSchema,
  '+': 'reject',
})

export type LinkableCustomerRequestLinkDTO = typeof LinkableCustomerRequestLinkDTOSchema.infer

export const LinkableUserLinkDTOSchema = type({ '_links?': UserLinkDTOSchema, '+': 'reject' })

export type LinkableUserLinkDTO = typeof LinkableUserLinkDTOSchema.infer

export const ResourceSchema = type({
  'contentAsByteArray?': 'string[]',
  'description?': 'string',
  'file?': 'File',
  'filename?': 'string',
  'inputStream?': type({}),
  'open?': 'boolean',
  'readable?': 'boolean',
  'uri?': 'string.url',
  'url?': 'string.url',
  '+': 'reject',
})

export type Resource = typeof ResourceSchema.infer

export const MultipartFileSchema = type({
  'bytes?': 'string[]',
  'contentType?': 'string',
  'empty?': 'boolean',
  'inputStream?': type({}),
  'name?': 'string',
  'originalFilename?': 'string',
  'resource?': ResourceSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type MultipartFile = typeof MultipartFileSchema.infer

export const OrganizationCreateDTOSchema = type({
  name: type('string').describe('Name of the organization. Must contain 1-200 characters.'),
  '+': 'reject',
})

export type OrganizationCreateDTO = typeof OrganizationCreateDTOSchema.infer

export const OrganizationDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('REST API URL to the organization.'),
  'created?': DateDTOSchema.describe(
    'Date the organization was created. This field may not be present in some older organizations.',
  ),
  'id?': type('string').describe('A unique system generated ID for the organization.'),
  'name?': type('string').describe('Name of the organization.'),
  'scimManaged?': type('boolean').describe(
    'Returns if an organization is managed by scim. This field may not be present in some older organizations',
  ),
  'uuid?': type('string').describe(
    'A unique system generated ID for the organization. This is identity from the group directory id',
  ),
  '+': 'reject',
})

export type OrganizationDTO = typeof OrganizationDTOSchema.infer

export const OrganizationServiceDeskUpdateDTOSchema = type({
  organizationId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
  ),
  'serviceDeskId?': type('string').describe(
    'Service desk Id for which, organization needs to be updated',
  ),
  '+': 'delete',
})

export type OrganizationServiceDeskUpdateDTO = typeof OrganizationServiceDeskUpdateDTOSchema.infer

export const PagedDTOApprovalDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(ApprovalDTOSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOApprovalDTO = typeof PagedDTOApprovalDTOSchema.infer

export const PagedDTOArticleDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(ArticleDTOSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOArticleDTO = typeof PagedDTOArticleDTOSchema.infer

export const PagedDTOAssetsWorkspaceDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(AssetsWorkspaceDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOAssetsWorkspaceDTO = typeof PagedDTOAssetsWorkspaceDTOSchema.infer

export const PagedDTOCustomerRequestDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(CustomerRequestDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOCustomerRequestDTO = typeof PagedDTOCustomerRequestDTOSchema.infer

export const PagedDTOCustomerTransitionDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(CustomerTransitionDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOCustomerTransitionDTO = typeof PagedDTOCustomerTransitionDTOSchema.infer

export const PagedDTOInsightWorkspaceDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(InsightWorkspaceDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOInsightWorkspaceDTO = typeof PagedDTOInsightWorkspaceDTOSchema.infer

export const PagedDTOIssueBeanSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(IssueBeanSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOIssueBean = typeof PagedDTOIssueBeanSchema.infer

export const PagedDTOOrganizationDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(OrganizationDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOOrganizationDTO = typeof PagedDTOOrganizationDTOSchema.infer

export const QueueDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('REST API URL to the queue.'),
  'fields?': type('string[]').describe('Fields returned for each request in the queue.'),
  'id?': type('string').describe('ID for the queue.'),
  'issueCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The count of customer requests in the queue.'),
  'jql?': type('string').describe('JQL query that filters reqeusts for the queue.'),
  'name?': type('string').describe('Short name for the queue.'),
  '+': 'reject',
})

export type QueueDTO = typeof QueueDTOSchema.infer

export const PagedDTOQueueDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(QueueDTOSchema).array().describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOQueueDTO = typeof PagedDTOQueueDTOSchema.infer

export const PagedDTORequestTypeDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(RequestTypeDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTORequestTypeDTO = typeof PagedDTORequestTypeDTOSchema.infer

export const RequestTypeGroupDTOSchema = type({
  'id?': type('string').describe('ID of the request type group'),
  'name?': type('string').describe('Name of the request type group.'),
  '+': 'reject',
})

export type RequestTypeGroupDTO = typeof RequestTypeGroupDTOSchema.infer

export const PagedDTORequestTypeGroupDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(RequestTypeGroupDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTORequestTypeGroupDTO = typeof PagedDTORequestTypeGroupDTOSchema.infer

export const PagedDTOServiceDeskDTOSchema = type({
  '_expands?': 'string[]',
  '_links?': PagedLinkDTOSchema.describe('List of the links relating to the page.'),
  'isLastPage?': type('boolean').describe(
    'Indicates if this is the last page of records (true) or not (false).',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items returned in the page.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first item returned in the page.',
  ),
  'values?': type(ServiceDeskDTOSchema)
    .array()
    .describe('Details of the items included in the page.'),
  '+': 'reject',
})

export type PagedDTOServiceDeskDTO = typeof PagedDTOServiceDeskDTOSchema.infer

export const PropertyKeySchema = type({
  'key?': type('string').describe('The key of the property.'),
  'self?': type('string').describe('The URL of the property.'),
  '+': 'reject',
}).describe('Property key details.')

export type PropertyKey = typeof PropertyKeySchema.infer

export const PropertyKeysSchema = type({
  'keys?': type(PropertyKeySchema).array().describe('Property key details.'),
  '+': 'reject',
}).describe('List of property keys.')

export type PropertyKeys = typeof PropertyKeysSchema.infer

export const RequestCreateDTOSchema = type({
  'channel?': type('string').describe(
    '(Experimental) Shows extra information for the request channel.',
  ),
  'form?': FormSchema.describe(
    "Provides answers to the form associated with a request type. Omit Jira fields from `requestFieldValues` if they're linked to form answers. For form answers in ADF format, set `isAdfRequest` to true.",
  ),
  'isAdfRequest?': type('boolean').describe(
    '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
  ),
  'raiseOnBehalfOf?': type('string').describe(
    'The `accountId` of the customer that the request is being raised on behalf of.',
  ),
  'requestFieldValues?': type({ '[string]': 'unknown' }).describe(
    'JSON map of Jira field IDs and their values representing the content of the request.',
  ),
  'requestParticipants?': type('string[]').describe(
    'List of customers to participate in the request, as a list of `accountId` values.',
  ),
  'requestTypeId?': type('string').describe('ID of the request type for the request.'),
  'serviceDeskId?': type('string').describe(
    'ID of the service desk in which to create the request.',
  ),
  '+': 'reject',
})

export type RequestCreateDTO = typeof RequestCreateDTOSchema.infer

export const RequestFieldValidationErrorDTOSchema = type({
  'field?': type('string').describe(
    "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
  ),
  'message?': type('string').describe(
    'A human-readable explanation of why this field failed validation.',
  ),
  '+': 'reject',
})

export type RequestFieldValidationErrorDTO = typeof RequestFieldValidationErrorDTOSchema.infer

export const RequestNotificationSubscriptionDTOSchema = type({
  'subscribed?': type('boolean').describe(
    "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
  ),
  '+': 'reject',
})

export type RequestNotificationSubscriptionDTO =
  typeof RequestNotificationSubscriptionDTOSchema.infer

export const RequestParticipantUpdateDTOSchema = type({
  'accountIds?': type('string[]').describe(
    'List of users, specified by account IDs, to add to or remove as participants in the request.',
  ),
  'usernames?': type('string[]').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
  ),
  '+': 'reject',
})

export type RequestParticipantUpdateDTO = typeof RequestParticipantUpdateDTOSchema.infer

export const RequestTypeCreateDTOSchema = type({
  'description?': type('string').describe('Description of the request type on the service desk.'),
  'helpText?': type('string').describe('Help text for the request type on the service desk.'),
  'issueTypeId?': type('string').describe('ID of the request type to add to the service desk.'),
  'name?': type('string').describe('Name of the request type on the service desk.'),
  '+': 'reject',
})

export type RequestTypeCreateDTO = typeof RequestTypeCreateDTOSchema.infer

export const RequestTypePermissionCheckRequestDTOSchema = type({
  'accountId?': type('string').describe('The account ID of a user.'),
  'permissions?': type("'canCreateRequest' | 'canAdminister'")
    .array()
    .describe('List of requested permissions.'),
  'requestTypeIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('List of request type IDs.'),
  '+': 'reject',
})

export type RequestTypePermissionCheckRequestDTO =
  typeof RequestTypePermissionCheckRequestDTOSchema.infer

export const RequestTypePermissionCheckResponseSchema = type({
  'canAdminister?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('List of request type IDs for which the user has permission to administer.'),
  'canCreateRequest?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('List of request type IDs for which the user can create requests.'),
  '+': 'reject',
})

export type RequestTypePermissionCheckResponse =
  typeof RequestTypePermissionCheckResponseSchema.infer

export const RequestValidationResultDTOSchema = type({
  'errorMessage?': type('string').describe(
    'A single, human-readable summary describing why validation failed. Null when valid.',
  ),
  'errorMessages?': type('string[]').describe(
    'General validation errors that are not attributable to a single field. Empty when valid.',
  ),
  'fieldErrors?': type(RequestFieldValidationErrorDTOSchema)
    .array()
    .describe(
      'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
    ),
  'formErrors?': type(FormValidationErrorDTOSchema)
    .array()
    .describe(
      'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
    ),
  'reasonKey?': type('string').describe(
    'A machine-readable reason key categorising the overall failure. Null when valid.',
  ),
  'valid?': type('boolean').describe(
    'True when the payload is both structurally and semantically valid and safe to create.',
  ),
  '+': 'reject',
})

export type RequestValidationResultDTO = typeof RequestValidationResultDTOSchema.infer

export const ServiceDeskCustomerDTOSchema = type({
  'accountIds?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of users, specified by account IDs, to add to or remove from a service desk.'),
  'usernames?': type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    ),
  '+': 'reject',
})

export type ServiceDeskCustomerDTO = typeof ServiceDeskCustomerDTOSchema.infer

export const ServiceDeskCustomerInviteDTOSchema = type({
  'displayName?': type('string').describe("Customer's name for display in the UI."),
  'email?': type('string').describe("Customer's email address."),
  '+': 'reject',
})

export type ServiceDeskCustomerInviteDTO = typeof ServiceDeskCustomerInviteDTOSchema.infer

export const SoftwareInfoDTOSchema = type({
  '_links?': SelfLinkDTOSchema.describe('REST API URL of the instance.'),
  'buildChangeSet?': type('string').describe('Reference of the change set included in the build.'),
  'buildDate?': DateDTOSchema.describe('Date of the current build.'),
  'isLicensedForUse?': type('boolean').describe(
    'Indicates whether the instance is licensed (true) or not (false).',
  ),
  'platformVersion?': type('string').describe(
    'Jira Platform version upon which Service Desk is based.',
  ),
  'version?': type('string').describe('Jira Service Management version.'),
  '+': 'reject',
})

export type SoftwareInfoDTO = typeof SoftwareInfoDTOSchema.infer

export const UsersOrganizationUpdateDTOSchema = type({
  'accountIds?': type('string[]').describe(
    'List of customers, specific by account IDs, to add to or remove from the organization.',
  ),
  'organizationId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The organizationId in which users need to be added',
  ),
  'usernames?': type('string[]').describe(
    'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
  ),
  '+': 'delete',
})

export type UsersOrganizationUpdateDTO = typeof UsersOrganizationUpdateDTOSchema.infer

export const XB3ParentspanidParamsSchema = type('string')
export const XB3SampledParamsSchema = type("'0' | '1'")
export const XB3SpanidParamsSchema = type('string')
export const XB3TraceidParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOAssetsWorkspaceDTOSchema['~standard'] },
})

export const postRestServicedeskapiCustomerHandler = defineHandler({
  query: {
    '~standard': type({
      'strictConflictStatusCode?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': CustomerCreateDTOSchema['~standard'] },
  response: { '~standard': UserDTOSchema['~standard'] },
})

export const postRestServicedeskapiCustomerSkipPermissionCheckHandler = defineHandler({
  query: {
    '~standard': type({
      'strictConflictStatusCode?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': CustomerCreateDTOSchema['~standard'] },
  response: { '~standard': UserDTOSchema['~standard'] },
})

export const putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string' })['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestServicedeskapiInfoHandler = defineHandler({
  response: { '~standard': SoftwareInfoDTOSchema['~standard'] },
})

export const getRestServicedeskapiInsightWorkspaceHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOInsightWorkspaceDTOSchema['~standard'] },
})

export const getRestServicedeskapiKnowledgebaseArticleHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      highlight: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'prev?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PagedDTOArticleDTOSchema['~standard'] },
})

export const getRestServicedeskapiKnowledgebaseArticleViewPageIdHandler = defineHandler({
  param: {
    '~standard': type({
      pageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getRestServicedeskapiOrganizationHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'accountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedDTOOrganizationDTOSchema['~standard'] },
})

export const postRestServicedeskapiOrganizationHandler = defineHandler({
  json: { '~standard': OrganizationCreateDTOSchema['~standard'] },
  response: { '~standard': OrganizationDTOSchema['~standard'] },
})

export const getRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': OrganizationDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': PropertyKeysSchema['~standard'] },
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: { '~standard': type({ organizationId: 'string', propertyKey: 'string' })['~standard'] },
    response: { '~standard': EntityPropertySchema['~standard'] },
  })

export const putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: { '~standard': type({ organizationId: 'string', propertyKey: 'string' })['~standard'] },
    json: { '~standard': type('unknown')['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: { '~standard': type({ organizationId: 'string', propertyKey: 'string' })['~standard'] },
  })

export const getRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOUserDTOSchema['~standard'] },
})

export const postRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UsersOrganizationUpdateDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: {
    '~standard': type({
      organizationId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': UsersOrganizationUpdateDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestHandler = defineHandler({
  query: {
    '~standard': type({
      'searchTerm?': 'string',
      'requestOwnership?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'requestStatus?': 'string',
      'approvalStatus?': 'string',
      'organizationId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'serviceDeskId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'requestTypeId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOCustomerRequestDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestHandler = defineHandler({
  json: { '~standard': RequestCreateDTOSchema['~standard'] },
  response: { '~standard': CustomerRequestDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestValidateHandler = defineHandler({
  json: { '~standard': RequestCreateDTOSchema['~standard'] },
  response: { '~standard': RequestValidationResultDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CustomerRequestDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOApprovalDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueIdOrKey: 'string',
      approvalId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApprovalDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueIdOrKey: 'string',
      approvalId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ApprovalDecisionRequestDTOSchema['~standard'] },
  response: { '~standard': ApprovalDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      start: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOAttachmentDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': AttachmentCreateDTOSchema['~standard'] },
  response: { '~standard': AttachmentCreateResultDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueIdOrKey: 'string',
      attachmentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailHandler =
  defineHandler({
    param: {
      '~standard': type({
        issueIdOrKey: 'string',
        attachmentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOCommentDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': CommentCreateDTOSchema['~standard'] },
  response: { '~standard': CommentDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueIdOrKey: 'string',
      commentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CommentDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        issueIdOrKey: 'string',
        commentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': PagedDTOAttachmentDTOSchema['~standard'] },
  })

export const getRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  response: { '~standard': RequestNotificationSubscriptionDTOSchema['~standard'] },
})

export const putRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOUserDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': RequestParticipantUpdateDTOSchema['~standard'] },
  response: { '~standard': PagedDTOUserDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': RequestParticipantUpdateDTOSchema['~standard'] },
  response: { '~standard': PagedDTOUserDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOSlaInformationDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdHandler = defineHandler({
  param: {
    '~standard': type({
      issueIdOrKey: 'string',
      slaMetricId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SlaInformationDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyStatusHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOCustomerRequestStatusDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOCustomerTransitionDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: { '~standard': type({ issueIdOrKey: 'string' })['~standard'] },
  json: { '~standard': CustomerTransitionExecutionDTOSchema['~standard'] },
})

export const getRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: { '~standard': type({ requestIdOrKey: 'string' })['~standard'] },
  response: { '~standard': CSATFeedbackFullDTOSchema['~standard'] },
})

export const postRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: { '~standard': type({ requestIdOrKey: 'string' })['~standard'] },
  json: { '~standard': CSATFeedbackFullDTOSchema['~standard'] },
  response: { '~standard': CSATFeedbackFullDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: { '~standard': type({ requestIdOrKey: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getRestServicedeskapiRequesttypeHandler = defineHandler({
  query: {
    '~standard': type({
      'searchQuery?': 'string',
      'serviceDeskId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'includeHiddenRequestTypesInSearch?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'restrictionStatus?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedDTORequestTypeDTOSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOServiceDeskDTOSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskServiceDeskIdHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  response: { '~standard': ServiceDeskDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileHandler =
  defineHandler({
    param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
    form: {
      '~standard': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'bytes?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            'contentType?': 'string',
            'empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'inputStream?': type({}),
            'name?': 'string',
            'originalFilename?': 'string',
            'resource?': type({
              'contentAsByteArray?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              'description?': 'string',
              'file?': 'File',
              'filename?': 'string',
              'inputStream?': type({}),
              'open?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'readable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'uri?': 'string.url',
              'url?': 'string.url',
              '+': 'reject',
            }),
            'size?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            '+': 'reject',
          }),
        ).array(),
      )['~standard'],
    },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOUserDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  json: { '~standard': ServiceDeskCustomerDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  json: { '~standard': ServiceDeskCustomerDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerInviteHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'strictConflictStatusCode?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': ServiceDeskCustomerInviteDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckHandler =
  defineHandler({
    param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
    json: { '~standard': ServiceDeskCustomerDTOSchema['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleHandler =
  defineHandler({
    param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        query: 'string',
        'highlight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cursor?': 'string',
        'prev?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': PagedDTOArticleDTOSchema['~standard'] },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'accountId?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedDTOOrganizationDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  json: { '~standard': OrganizationServiceDeskUpdateDTOSchema['~standard'] },
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  json: { '~standard': OrganizationServiceDeskUpdateDTOSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOQueueDTOSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdHandler = defineHandler({
  param: {
    '~standard': type({
      serviceDeskId: 'string',
      queueId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'includeCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': QueueDTOSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueHandler = defineHandler({
  param: {
    '~standard': type({
      serviceDeskId: 'string',
      queueId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTOIssueBeanSchema['~standard'] },
})

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'groupId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'searchQuery?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeHiddenRequestTypesInSearch?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'restrictionStatus?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagedDTORequestTypeDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  json: { '~standard': RequestTypeCreateDTOSchema['~standard'] },
  response: { '~standard': RequestTypeDTOSchema['~standard'] },
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckHandler =
  defineHandler({
    param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
    json: { '~standard': RequestTypePermissionCheckRequestDTOSchema['~standard'] },
    response: { '~standard': RequestTypePermissionCheckResponseSchema['~standard'] },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: { '~standard': type({ serviceDeskId: 'string', requestTypeId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': RequestTypeDTOSchema['~standard'] },
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        serviceDeskId: 'string',
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldHandler =
  defineHandler({
    param: {
      '~standard': type({
        serviceDeskId: 'string',
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': CustomerRequestCreateMetaDTOSchema['~standard'] },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyHandler =
  defineHandler({
    param: {
      '~standard': type({
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        serviceDeskId: 'string',
      })['~standard'],
    },
    response: { '~standard': PropertyKeysSchema['~standard'] },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        serviceDeskId: 'string',
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        propertyKey: 'string',
      })['~standard'],
    },
    response: { '~standard': EntityPropertySchema['~standard'] },
  })

export const putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        serviceDeskId: 'string',
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        propertyKey: 'string',
      })['~standard'],
    },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        serviceDeskId: 'string',
        requestTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        propertyKey: 'string',
      })['~standard'],
    },
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupHandler = defineHandler({
  param: { '~standard': type({ serviceDeskId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PagedDTORequestTypeGroupDTOSchema['~standard'] },
})
