import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AbuseReportingConfigSchema = type({
  'recordingAllowed?': type('boolean').describe(
    'Whether the current call may include video recordings in its abuse reports.',
  ),
  'writtenUgcAllowed?': type('boolean').describe(
    'Whether the current call may include user generated content (chat, polls, Q&A...) in its abuse reports.',
  ),
}).describe('Abuse reporting configuration outlining what is supported in this conference.')

export type AbuseReportingConfig = typeof AbuseReportingConfigSchema.infer

export const AckInfoSchema = type({
  'unackedDeviceCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of meeting devices that have not acked yet.'),
  'unackedDeviceIds?': type('string[]').describe(
    'Output only. IDs of meeting devices (at most ten are provided) that have not acked yet.',
  ),
}).describe('Information about how devices in a meeting have acked for a session/operation.')

export type AckInfo = typeof AckInfoSchema.infer

export const AclFixRequestSchema = type({
  'recipientEmails?': type('string[]').describe(
    'For Spaces messages: This field is ignored. For DMs messages: The list of email addresses that should be added to the Drive item\'s ACL. In general, the list should not be empty when the boolean "should_fix" field is set; otherwise, the list should be empty. During transition - when clients do not specify this field but the "should_fix" is true, we follow the legacy behavior: share to all users in the DM regardless of emails. This behavior is being phased out.',
  ),
  'role?': "'UNKNOWN' | 'READER' | 'COMMENTER' | 'WRITER'",
  'shouldFix?': type('boolean').describe(
    "Whether to attempt to fix the ACL by adding the room or DM members to the Drive file's ACL.",
  ),
}).describe(
  "The request set by clients to instruct Backend how the user intend to fix the ACL. Technically it's not a request to ACL Fixer, because Backend uses /DriveService.Share to modify Drive ACLs.",
)

export type AclFixRequest = typeof AclFixRequestSchema.infer

export const AclFixStatusSchema = type({
  'fixability?': "'UNKNOWN' | 'ALREADY_ACCESSIBLE' | 'CAN_FIX' | 'CANNOT_FIX' | 'ACL_FIXER_ERROR'",
  'fixableEmailAddress?': type('string[]').describe(
    'List of recipient email addresses for which access can be granted. This field contains the same email addresses from the GetMessagePreviewMetadata request if all recipients can be successfully added to the ACL as determined by Drive ACL Fixer. For now, the field is non-empty if and only if the "fixability" value is "CAN_FIX".',
  ),
  'outOfDomainWarningEmailAddress?': type('string[]').describe(
    'List of recipient email addresses for which an out-of-domain-sharing warning must be shown, stating that these email addresses are not in the Google Apps organization that the requested item belong to. Empty if all recipients are in the same Google Apps organization.',
  ),
}).describe(
  'The message reconstructed based on information in the response of /PermissionFixOptionsService.Query (or the Apiary API that wraps it). Indicates the ability of the requester to change the access to the Drive file for the room roster or the DM members. Used in GetMessagePreviewMetadataResponse only.',
)

export type AclFixStatus = typeof AclFixStatusSchema.infer

export const AclInfoSchema = type({
  'groupsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of groups which have at least read access to the document.',
  ),
  'scope?': type(
    "'LIMITED' | 'DASHER_DOMAIN_WITH_LINK' | 'DASHER_DOMAIN' | 'PUBLIC_WITH_LINK' | 'PUBLIC' | 'TEAM_DRIVE'",
  ).describe('The scope to which the content was shared.'),
  'usersCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of users which have at least read access to the document.',
  ),
}).describe('Next tag: 4')

export type AclInfo = typeof AclInfoSchema.infer

export const ActionParameterSchema = type({ 'key?': 'string', 'value?': 'string' }).describe(
  'List of string parameters that developers can specify when the above action method (in apps script) is invoked. An example use case is for 3 snooze buttons: snooze now, snooze 1 day, snooze next week. Developers can have action method = snooze() and pass the snooze type and snooze time in list of string parameters.',
)

export type ActionParameter = typeof ActionParameterSchema.infer

export const AddonComposeUiActionMarkupSchema = type({ 'type?': "'UNSPECIFIED' | 'DISMISS'" })

export type AddonComposeUiActionMarkup = typeof AddonComposeUiActionMarkupSchema.infer

export const RosterIdSchema = type({
  'id?': type('string').describe('Opaque, server-assigned ID of the Roster.'),
}).describe('Primary key for Roster resource.')

export type RosterId = typeof RosterIdSchema.infer

export const AppIdSchema = type({
  'appType?': type("'APP_TYPE_UNSPECIFIED' | 'APP' | 'GSUITE_APP' | 'INCOMING_WEBHOOK'").describe(
    'Enum indicating the type of App this is.',
  ),
  'gsuiteAppType?': type(
    "'GSUITE_APP_TYPE_UNSPECIFIED' | 'TASKS_APP' | 'CALENDAR_APP' | 'DOCS_APP' | 'SHEETS_APP' | 'SLIDES_APP' | 'MEET_APP' | 'ASSISTIVE_SUGGESTION_APP' | 'CONTACTS_APP' | 'ACTIVITY_FEED_APP' | 'DRIVE_APP' | 'CHAT_IN_MEET_APP'",
  ).describe(
    'Enum indicating which 1P App this is when app_type is GSUITE_APP. Determined & set by the 1P API as a convenience for all users of this identifier(Eg. clients, chime, backend etc.) to map to 1P properties.',
  ),
  'id?': type('string').describe(
    'Numeric identifier of the App. Set to Project number for 1/3P Apps. For Webhook, this is WebhookId. Determined & set by the 1P API from App credentials on the side channel.',
  ),
}).describe('Identifier of an App.')

export type AppId = typeof AppIdSchema.infer

export const UserIdSchema = type({
  'actingUserId?': type('string').describe(
    "Optional. Opaque, server-assigned ID of the user profile associated with App/user acting on behalf of the human user. This is currently only set when a 3P application is acting on the user's behalf.",
  ),
  'id?': type('string').describe('Opaque, server-assigned ID of the User.'),
  'originAppId?': AppIdSchema.describe(
    'Optional. Identifier of the App involved (directly or on behalf of a human creator) in creating this message. This is not set if the user posted a message directly, but is used in the case of, for example, a message being generated by a 1P integration based on a user action (creating an event, creating a task etc). This should only be used on the BE. For clients, please use the field in the FE message proto instead (google3/apps/dynamite/v1/frontend/api/message.proto?q=origin_app_id).',
  ),
  'type?': type("'HUMAN' | 'BOT'").describe(
    'Clients do not need to send UserType to Backend, but Backend will always send this field to clients per the following rule: 1. For HUMAN Ids, the field is empty but by default .getType() will return HUMAN. 2. For BOT Ids, the field is ALWAYS set to BOT.',
  ),
}).describe('Primary key for User resource.')

export type UserId = typeof UserIdSchema.infer

export const MemberIdSchema = type({
  'rosterId?': RosterIdSchema.describe('Unique, immutable ID of the Roster.'),
  'userId?': UserIdSchema.describe('Unique, immutable ID of the User.'),
}).describe(
  'Eventually this can be updated to a oneOf User, Space (for nested spaces), Bots or Service, as and when these use cases come up.',
)

export type MemberId = typeof MemberIdSchema.infer

export const AffectedMembershipSchema = type({
  'affectedMember?': MemberIdSchema,
  'priorMembershipRole?':
    "'ROLE_UNKNOWN' | 'ROLE_NONE' | 'ROLE_INVITEE' | 'ROLE_MEMBER' | 'ROLE_OWNER'",
  'priorMembershipState?':
    "'MEMBER_UNKNOWN' | 'MEMBER_INVITED' | 'MEMBER_JOINED' | 'MEMBER_NOT_A_MEMBER' | 'MEMBER_FAILED'",
  'targetMembershipRole?':
    "'ROLE_UNKNOWN' | 'ROLE_NONE' | 'ROLE_INVITEE' | 'ROLE_MEMBER' | 'ROLE_OWNER'",
}).describe(
  "Earlier we used to populate just the affected_members list and inferred the new membership state (roles didn't exist back then) from the Type. go/dynamite-finra required backend to know the previous membership state to reconstruct membership history. The proper solution involved cleaning up up Type enum, but it was used in many, many places. This was added as a stop-gap solution to unblock FINRA without breaking everything. Later role update and target audience update started relying on this to communicate information to clients about what transition happened. So this is now required to be populated and should be in sync with affected_members for new messages.",
)

export type AffectedMembership = typeof AffectedMembershipSchema.infer

export const AllAuthenticatedUsersProtoSchema = type({}).describe(
  'Represents a principal who has authenticated as any kind of user which the application understands. This is typically used for "wiki-like" security, where anyone is allowed access so long as they can be held accountable for that access. Since the purpose is knowing whom to blame, it is up to the application to decide what kinds of users it knows how to blame. For example, an application might choose to include GAIA users in "all authenticated users", but not include MDB users. Nothing here.',
)

export type AllAuthenticatedUsersProto = typeof AllAuthenticatedUsersProtoSchema.infer

export const DeleteMetadataSchema = type({}).describe(
  'A message delete in Dynamite inserts a Babel-only item containing this field. This is only inserted for messages before the source-of-truth flip. See go/hsc-message-deletions for more details.',
)

export type DeleteMetadata = typeof DeleteMetadataSchema.infer

export const EditMetadataSchema = type({}).describe(
  'A message edit in Dynamite inserts a Babel-only item containing this field.',
)

export type EditMetadata = typeof EditMetadataSchema.infer

export const HangoutVideoEventMetadataSchema = type({
  'hangoutVideoType?': "'UNKNOWN_HANGOUT_VIDEO_EVENT_TYPE' | 'VIDEO_START' | 'VIDEO_END'",
}).describe('A message representing the Hangout video start/end events in Babel')

export type HangoutVideoEventMetadata = typeof HangoutVideoEventMetadataSchema.infer

export const BabelPlaceholderMetadataSchema = type({
  'deleteMetadata?': DeleteMetadataSchema,
  'editMetadata?': EditMetadataSchema,
  'hangoutVideoMetadata?': HangoutVideoEventMetadataSchema,
}).describe(
  'Annotation metadata for Babel-only items that signals which type of placeholder message should be displayed in Babel clients.',
)

export type BabelPlaceholderMetadata = typeof BabelPlaceholderMetadataSchema.infer

export const CardCapabilityMetadataSchema = type({
  'requiredCapabilities?': type("'UNKNOWN' | 'SUPPORTS_BASE_CARDS'")
    .array()
    .describe('NEXT TAG : 2'),
})

export type CardCapabilityMetadata = typeof CardCapabilityMetadataSchema.infer

export const AppsDynamiteSharedTextSegmentSchema = type({
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Length of the segment in the text.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start index (0-indexed and inclusive) of the segment in the text.',
  ),
}).describe('Defines a segment in a text.')

export type AppsDynamiteSharedTextSegment = typeof AppsDynamiteSharedTextSegmentSchema.infer

export const AppsDynamiteSharedTextSegmentsWithDescriptionSchema = type({
  'descriptionType?': "'DESCRIPTION_TYPE_UNSPECIFIED' | 'KEYWORD_MATCH'",
  'textSegment?': type(AppsDynamiteSharedTextSegmentSchema).array(),
}).describe('Defines text segments with description type associated.')

export type AppsDynamiteSharedTextSegmentsWithDescription =
  typeof AppsDynamiteSharedTextSegmentsWithDescriptionSchema.infer

export const AppsDynamiteSharedTextWithDescriptionSchema = type({
  'textBody?': 'string',
  'textSegmentsWithDescription?': type(AppsDynamiteSharedTextSegmentsWithDescriptionSchema).array(),
}).describe('Defines a text with descriptive text segments associated.')

export type AppsDynamiteSharedTextWithDescription =
  typeof AppsDynamiteSharedTextWithDescriptionSchema.infer

export const AppsDynamiteSharedMessageComponentSearchInfoSchema = type({
  'matchedSearch?': type('boolean').describe('Whether the whole component matched the search.'),
  'titleTextWithDescription?': AppsDynamiteSharedTextWithDescriptionSchema.describe(
    'Backend should always set TextWithDescription.text_body based on the title (or its snippet) of the annotation or attachment.',
  ),
}).describe(
  'Metadata used to describe search information in a specific component of a chat message, for example an annotation or an attachment.',
)

export type AppsDynamiteSharedMessageComponentSearchInfo =
  typeof AppsDynamiteSharedMessageComponentSearchInfoSchema.infer

export const ConsentedAppUnfurlMetadataSchema = type({
  'clientSpecifiedAppId?': UserIdSchema.describe(
    'Client specified AppId, which will not be sanitized and is untrusted.',
  ),
}).describe('Annotation metadata app unfurl consent.')

export type ConsentedAppUnfurlMetadata = typeof ConsentedAppUnfurlMetadataSchema.infer

export const CustomerIdSchema = type({ 'customerId?': 'string' }).describe(
  'Represents a GSuite customer ID. Obfuscated with CustomerIdObfuscator.',
)

export type CustomerId = typeof CustomerIdSchema.infer

export const AppsDynamiteSharedCustomEmojiSchema = type({
  'blobId?': type('string').describe(
    'ID for the underlying image data in Blobstore. This field should *only* be present in Spanner or within the server, but should not be exposed in public APIs.',
  ),
  'contentType?': type('string').describe(
    'Content type of the file used to upload the emoji. Used for takeout. Written to Spanner when the emoji is created.',
  ),
  'createTimeMicros?': type('string').describe(
    'Time when the Emoji was created, in microseconds. This field may be present in Spanner, within the server, or in public APIs.',
  ),
  'creatorUserId?': UserIdSchema.describe('This field should *never* be persisted to Spanner.'),
  'deleteTimeMicros?': type('string').describe(
    'Time when the emoji was deleted, in microseconds. This field may be present in Spanner, within the server, or in public APIs. Only present if the emoji has been deleted.',
  ),
  'ephemeralUrl?': type('string').describe(
    'Output only. A short-lived URL clients can use for directly accessing a custom emoji image. This field is intended for API consumption, and should *never* be persisted to Spanner.',
  ),
  'ownerCustomerId?': CustomerIdSchema.describe(
    'This field should *never* be persisted to Spanner.',
  ),
  'readToken?': type('string').describe(
    'Opaque token that clients use to construct the URL for accessing the custom emoji’s image data. This field is intended for API consumption, and should *never* be persisted to Spanner.',
  ),
  'shortcode?': type('string').describe(
    'User-provided, human-readable ID for the custom emoji. Users are expected to observe this field in the UI instead of the UUID. This shortcode should be unique within an organization, but has no global uniqueness guarantees, unlike the UUID. This field should *never* be persisted to Spanner.',
  ),
  'state?': type(
    "'EMOJI_STATE_UNSPECIFIED' | 'EMOJI_ENABLED' | 'EMOJI_SYSTEM_DISABLED' | 'EMOJI_HIDDEN' | 'EMOJI_DELETED'",
  ).describe(
    'Snapshot of the current state of the emoji, which may differ from the source-of-truth in the CustomEmojis table. This field should *never* be persisted to Spanner.',
  ),
  'updateTimeMicros?': 'string',
  'uuid?': type('string').describe(
    'Unique key for a custom emoji resource. Required. This field is *always* populated.',
  ),
}).describe(
  'Proto representation of a custom emoji. May be used in both APIs and in Spanner, but certain fields should be restricted to one or the other. See the per-field documentation for details. NEXT_TAG: 14',
)

export type AppsDynamiteSharedCustomEmoji = typeof AppsDynamiteSharedCustomEmojiSchema.infer

export const CustomEmojiMetadataSchema = type({
  'customEmoji?': AppsDynamiteSharedCustomEmojiSchema,
})

export type CustomEmojiMetadata = typeof CustomEmojiMetadataSchema.infer

export const DlpActionSchema = type({
  'actionType?': "'NO_ACTION' | 'BLOCK' | 'AUDIT_ONLY' | 'WARN'",
  'unsafeHtmlMessageBody?': type('string').describe(
    'The custom error message defined by the customer administrator.',
  ),
})

export type DlpAction = typeof DlpActionSchema.infer

export const DlpScanSummarySchema = type({
  'dlpAction?': DlpActionSchema,
  'scanId?': type('string').describe(
    'The scan ID of the corresponding {@link DlpViolationScanRecord} in the {@link EphemeralDlpScans} Spanner table. This can be used to fetch additional details about the scan, e.g. for audit logging.',
  ),
  'scanNotApplicableForContext?': type('boolean').describe(
    'Indicates that was no attempt to scan a message or attachment because it was not applicable in the given context (e.g. atomic mutuate). If this is true, scan_outcome should not be set. This flag is used to identify messages that DLP did not attempt to scan for monitoring scan coverage. Contents that DLP attempted to scan but skipped can be identified by DlpScanOutcome.SCAN_SKIPPED_* reasons. DEPRECATED: The prober can determine this from the context.',
  ),
  'scanOutcome?': type
    .enumerated(
      'SCAN_UNKNOWN_OUTCOME',
      'SCAN_SUCCEEDED_NO_VIOLATION',
      'SCAN_SUCCEEDED_BLOCK',
      'SCAN_SUCCEEDED_WARN',
      'SCAN_SUCCEEDED_AUDIT_ONLY',
      'SCAN_FAILURE_EXCEPTION',
      'SCAN_FAILURE_RULE_FETCH_FAILED',
      'SCAN_FAILURE_TIMEOUT',
      'SCAN_FAILURE_ALL_RULES_FAILED',
      'SCAN_FAILURE_ILLEGAL_STATE_FOR_ATTACHMENTS',
      'SCAN_SKIPPED_EXPERIMENT_DISABLED',
      'SCAN_SKIPPED_CONSUMER',
      'SCAN_SKIPPED_NON_HUMAN_USER',
      'SCAN_SKIPPED_NO_MESSAGE',
      'SCAN_SKIPPED_USER_ACKNOWLEDGED_WARNING',
      'SCAN_SKIPPED_MESSAGE_FROM_UNSUPPORTED_ORIGIN',
      'SCAN_SKIPPED_MESSAGE_SENT_DURING_SPACE_MIGRATION',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_RULES_FOUND',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_ACTION_PARAMS',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_TRIGGER',
      'SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_PERMANENT_ERROR',
      'SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_EMPTY_RESPONSE',
      'SCAN_RULE_EVALUATION_SKIPPED_UNSUPPORTED_FILE_TYPE',
      'SCAN_SUCCEEDED_WITH_FAILURES_NO_VIOLATION',
      'SCAN_SUCCEEDED_WITH_FAILURES_BLOCK',
      'SCAN_SUCCEEDED_WITH_FAILURES_WARN',
      'SCAN_SUCCEEDED_WITH_FAILURES_AUDIT_ONLY',
    )
    .describe(
      'The outcome of a DLP Scan. If this is set, scan_not_applicable_for_context should not be true.',
    ),
}).describe(
  'A summary of a DLP scan event. This is a summary and should contain the minimum amount of data required to identify and process DLP scans. It is written to Starcast and encoded & returned to the client on attachment upload.',
)

export type DlpScanSummary = typeof DlpScanSummarySchema.infer

export const DataLossPreventionMetadataSchema = type({
  'dlpScanSummary?': DlpScanSummarySchema.describe(
    'The DLP scan summary that should only be set after the message is scanned in the Chat backend.',
  ),
  'warnAcknowledged?': type('boolean').describe(
    'Flag set by client on message resend to bypass WARN violation.',
  ),
}).describe(
  'Annotation metadata for Data Loss Prevention that pertains to DLP violation on message send or edit events. It is used for client -> BE communication and other downstream process in BE (e.g. storage and audit logging), and it should never be returned to the client.',
)

export type DataLossPreventionMetadata = typeof DataLossPreventionMetadataSchema.infer

export const TrustedResourceUrlProtoSchema = type({
  'privateDoNotAccessOrElseTrustedResourceUrlWrappedValue?': type('string').describe(
    'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
  ),
}).describe(
  'Message containing a string that is safe to use in all URL contexts in DOM APIs and HTML documents; even where the referred-to resource is interpreted as code, e.g., as the src of a script element.',
)

export type TrustedResourceUrlProto = typeof TrustedResourceUrlProtoSchema.infer

export const DmIdSchema = type({
  'dmId?': type('string').describe('Unique server assigned Id, per Direct Message Space.'),
})

export type DmId = typeof DmIdSchema.infer

export const SpaceIdSchema = type({
  'spaceId?': type('string').describe('Unique, immutable ID of the Space'),
}).describe('Primary key for Space resource.')

export type SpaceId = typeof SpaceIdSchema.infer

export const GroupIdSchema = type({
  'dmId?': DmIdSchema.describe('Unique, immutable ID of the Direct Message Space'),
  'spaceId?': SpaceIdSchema.describe('Unique, immutable ID of the Space'),
}).describe(
  'Id representing a group that could be a space, a chat, or a direct message space. Which ID is set here will determine which group',
)

export type GroupId = typeof GroupIdSchema.infer

export const AppsDynamiteSharedDimensionSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Dimension for the uploaded attachments.')

export type AppsDynamiteSharedDimension = typeof AppsDynamiteSharedDimensionSchema.infer

export const TopicIdSchema = type({
  'groupId?': GroupIdSchema.describe('The Space or DM that the topic belongs to.'),
  'topicId?': type('string').describe(
    "Opaque, server-assigned ID of the Topic. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique. Internal usage: this field can be empty in the following cases: 1. To create the first message in a topic. 2. To list last N messages of a Space (regardless of topic).",
  ),
})

export type TopicId = typeof TopicIdSchema.infer

export const MessageParentIdSchema = type({
  'topicId?': TopicIdSchema.describe('ID of the Topic this Message is posted to. NEXT TAG : 5'),
}).describe(
  "Primary key identifying Message resource's immediate parent. For top-level Messages, either topic_id or chat_id is populated. For replies, message_id is populated with the topic Message's ID.",
)

export type MessageParentId = typeof MessageParentIdSchema.infer

export const MessageIdSchema = type({
  'messageId?': type('string').describe(
    "Opaque, server-assigned ID of the Message. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique.",
  ),
  'parentId?': MessageParentIdSchema.describe("ID of the Message's immediate parent."),
}).describe('Primary key for Message resource.')

export type MessageId = typeof MessageIdSchema.infer

export const AppsDynamiteSharedBackendUploadMetadataSchema = type({
  'blobPath?': type('string').describe('Blobstore path for the uploaded attachment'),
  'contentName?': type('string').describe(
    'The original file name for the content, not the full path.',
  ),
  'contentSize?': type('string').describe(
    'Scotty reported content size by default. http://google3/uploader/agent/scotty_agent.proto?l=101&rcl=140889785',
  ),
  'contentType?': type('string').describe(
    "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
  ),
  'dlpScanOutcome?': type
    .enumerated(
      'SCAN_UNKNOWN_OUTCOME',
      'SCAN_SUCCEEDED_NO_VIOLATION',
      'SCAN_SUCCEEDED_BLOCK',
      'SCAN_SUCCEEDED_WARN',
      'SCAN_SUCCEEDED_AUDIT_ONLY',
      'SCAN_FAILURE_EXCEPTION',
      'SCAN_FAILURE_RULE_FETCH_FAILED',
      'SCAN_FAILURE_TIMEOUT',
      'SCAN_FAILURE_ALL_RULES_FAILED',
      'SCAN_FAILURE_ILLEGAL_STATE_FOR_ATTACHMENTS',
      'SCAN_SKIPPED_EXPERIMENT_DISABLED',
      'SCAN_SKIPPED_CONSUMER',
      'SCAN_SKIPPED_NON_HUMAN_USER',
      'SCAN_SKIPPED_NO_MESSAGE',
      'SCAN_SKIPPED_USER_ACKNOWLEDGED_WARNING',
      'SCAN_SKIPPED_MESSAGE_FROM_UNSUPPORTED_ORIGIN',
      'SCAN_SKIPPED_MESSAGE_SENT_DURING_SPACE_MIGRATION',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_RULES_FOUND',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_ACTION_PARAMS',
      'SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_TRIGGER',
      'SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_PERMANENT_ERROR',
      'SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_EMPTY_RESPONSE',
      'SCAN_RULE_EVALUATION_SKIPPED_UNSUPPORTED_FILE_TYPE',
      'SCAN_SUCCEEDED_WITH_FAILURES_NO_VIOLATION',
      'SCAN_SUCCEEDED_WITH_FAILURES_BLOCK',
      'SCAN_SUCCEEDED_WITH_FAILURES_WARN',
      'SCAN_SUCCEEDED_WITH_FAILURES_AUDIT_ONLY',
    )
    .describe(
      'The results of the Data Loss Prevention (DLP) scan of the attachment. DEPRECATED: use dlp_scan_summary instead.',
    ),
  'dlpScanSummary?': DlpScanSummarySchema.describe(
    'Summary of a Data Loss Prevention (DLP) scan of the attachment. Attachments are evaluated in the backend when they are uploaded.',
  ),
  'groupId?': GroupIdSchema.describe('GroupId to which this attachment is uploaded.'),
  'isClientSideTranscodedVideo?': type('boolean').describe(
    'If the uploaded file is a video that has been transcoded on the client side Next tag: 18',
  ),
  'originalDimension?': AppsDynamiteSharedDimensionSchema.describe(
    'Original dimension of the content. Only set for image attachments.',
  ),
  'quoteReplyMessageId?': MessageIdSchema.describe(
    'The message id of a quote reply referencing this attachment. When present, this attachment has been quoted in a reply message. Normally, the attachment is fetched through the message id in the blob_path, but in the case of a quote reply, the blob_path would contain the quoted message id. Thus this message id field is needed to fetch the quote reply message instead. This field is conditionally populated at read time for quotes and never persisted in storage. See go/message-quoting-attachments for more context.',
  ),
  'sha256?': type('string').describe('The SHA256 hash of the attachment bytes.'),
  'uploadIp?': type('string').describe(
    'User IP address at upload time. Ex. "123.1.2.3". Used by Ares abuse scanning.',
  ),
  'uploadTimestampUsec?': type('string').describe(
    'Timestamp of when user finished uploading the content.',
  ),
  'videoId?': type('string').describe(
    "VideoID of the video attachments. This ID shall meets the Youtube ID format of 16 hex characters. For example, '4c14b8825af6059b' is a valid ID.",
  ),
  'videoThumbnailBlobId?': type('string').describe('Full Blobstore ID for the video thumbnail.'),
  'virusScanResult?': type(
    "'UNKNOWN_VIRUS_SCAN_RESULT' | 'CLEAN' | 'INFECTED' | 'ERROR' | 'POLICY_VIOLATION'",
  ).describe('Result for a virus scan.'),
}).describe('Metadata used only in Dynamite backend for uploaded attachments.')

export type AppsDynamiteSharedBackendUploadMetadata =
  typeof AppsDynamiteSharedBackendUploadMetadataSchema.infer

export const AuthorizedItemIdSchema = type({
  'id?': type('string').describe('Serialized ID of the Drive resource'),
  'resourceKey?': type('string').describe(
    'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
  ),
}).describe(
  'A combination of an identifier for a Drive resource (e.g. file, folder, or drive) and any secrets needed to access it. The secrets should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
)

export type AuthorizedItemId = typeof AuthorizedItemIdSchema.infer

export const AppsDynamiteSharedDlpMetricsMetadataSchema = type({
  'dlpStatus?': type(
    "'DLP_STATUS_UNKNOWN' | 'DLP_DISABLED' | 'DLP_ENABLED_NO_RULE_FETCH' | 'DLP_ENABLED_RULES_FETCHED_NO_RULES' | 'DLP_ENABLED_RULES_FETCHED_NO_APPLICABLE_RULES' | 'DLP_ENABLED_RULES_FETCHED_AND_EVALUATED' | 'DLP_ENABLED_SCAN_TIMEOUT' | 'DLP_ENABLED_SCAN_FAILED'",
  ).describe('[required] Describes the DLP status of message send and attachment upload events.'),
}).describe('LINT.IfChange')

export type AppsDynamiteSharedDlpMetricsMetadata =
  typeof AppsDynamiteSharedDlpMetricsMetadataSchema.infer

export const AppsDynamiteSharedVideoReferenceSchema = type({
  'format?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Available transcode format. Value is defined in video/storage/proto/content_header.proto',
    ),
  'status?': type(
    "'UNKNOWN_STATUS' | 'SUCCESS' | 'ERROR' | 'NOT_APPLICABLE' | 'THUMBNAIL_SUCCESS' | 'GO_LIVE_SUCCESS'",
  ).describe('Transcode status'),
}).describe('Reference to a transcoded video attachment.')

export type AppsDynamiteSharedVideoReference = typeof AppsDynamiteSharedVideoReferenceSchema.infer

export const UploadMetadataSchema = type({
  'attachmentToken?': type('string').describe(
    'Opaque token. Clients shall simply pass it back to the Backend. There is no guarantee the attachment_token returned on subsequent reads is the same even if nothing has changed. This field will NOT be saved into storage.',
  ),
  'backendUploadMetadata?': AppsDynamiteSharedBackendUploadMetadataSchema.describe(
    'Information about the uploaded attachment that is only used in Backend. This field will NOT be sent out of Google.',
  ),
  'clonedAuthorizedItemId?': AuthorizedItemIdSchema.describe(
    'The "new" secure identifier for Drive files. Should be used instead of the deprecated string drive_id field above. This should only be set if the upload file has been added to Drive. Note that older Drive files that do not have a ResourceKey should still use this field, with the resource_key field unset.',
  ),
  'clonedDriveAction?': type(
    "'DRIVE_ACTION_UNSPECIFIED' | 'ADD_TO_DRIVE' | 'ORGANIZE' | 'ADD_SHORTCUT' | 'ADD_ANOTHER_SHORTCUT'",
  ).describe(
    'DriveAction for organizing the cloned version of this upload in Drive, if the file has been added to Drive. This field is not set if the file has not been added to Drive. Additionally, this field is only set when part of a FileResult in a ListFilesResponse.',
  ),
  'clonedDriveId?': type('string').describe(
    'Reference to a Drive ID, if this upload file has been previously cloned to Drive. Note: this is deprecated in favor of the AuthorizedItemId below.',
  ),
  'contentName?': type('string').describe(
    'The original file name for the content, not the full path.',
  ),
  'contentType?': type('string').describe(
    "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
  ),
  'dlpMetricsMetadata?': AppsDynamiteSharedDlpMetricsMetadataSchema.describe(
    'The metrics metadata of the Data Loss Prevention attachment scan.',
  ),
  'latestVirusScanTimestamp?': type('string').describe(
    'The timestamp of the most recent virus scan completed (in microseconds).',
  ),
  'localId?': type('string').describe(
    'A copy of the LocalId in Annotation. This field is supposed to be filled by server only.',
  ),
  'originalDimension?': AppsDynamiteSharedDimensionSchema.describe(
    'Original dimension of the content. Only set for image attachments.',
  ),
  'videoReference?': AppsDynamiteSharedVideoReferenceSchema.describe(
    'Reference to a transcoded video attachment. Only set for video attachments.',
  ),
  'virusScanResult?': type(
    "'UNKNOWN_VIRUS_SCAN_RESULT' | 'CLEAN' | 'INFECTED' | 'ERROR' | 'POLICY_VIOLATION'",
  ).describe(
    "Result for a virus scan. It's duplicated in the above field apps.dynamite.shared.BackendUploadMetadata",
  ),
}).describe('Annotation metadata for user Upload artifacts.')

export type UploadMetadata = typeof UploadMetadataSchema.infer

export const LegacyUploadMetadataSchema = type({
  'legacyUniqueId?': type('string').describe(
    'A unique ID generated from legacy UploadMetadata. This is used for interopping URLs after uploading blob to shared drive. Links in Classic might break without this. go/drive-file-attachment-interop-from-dynamite.',
  ),
  'uploadMetadata?': UploadMetadataSchema.describe(
    'The blob in this UploadMetadata has been uploaded to shared drive. This UploadMetadata is no longer attached to a message. go/shared-drive-data-migration.',
  ),
}).describe('The original UploadMetadata that this DriveMetadata was converted from.')

export type LegacyUploadMetadata = typeof LegacyUploadMetadataSchema.infer

export const WrappedResourceKeySchema = type({
  'resourceKey?': type('string').describe(
    'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
  ),
}).describe(
  'A wrapper around a raw resource key. The secret should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
)

export type WrappedResourceKey = typeof WrappedResourceKeySchema.infer

export const DriveMetadataSchema = type({
  'aclFixRequest?': AclFixRequestSchema,
  'aclFixStatus?': AclFixStatusSchema,
  'canEdit?': type('boolean').describe('Can the current user edit this resource'),
  'canShare?': type('boolean').describe('Can the current user share this resource'),
  'canView?': type('boolean').describe('Can the current user view this resource'),
  'driveAction?': type(
    "'DRIVE_ACTION_UNSPECIFIED' | 'ADD_TO_DRIVE' | 'ORGANIZE' | 'ADD_SHORTCUT' | 'ADD_ANOTHER_SHORTCUT'",
  ).describe(
    'DriveAction for organizing this file in Drive. If the user does not have access to the Drive file, the value will be DriveAction.DRIVE_ACTION_UNSPECIFIED. This field is only set when part of a FileResult in a ListFilesResponse.',
  ),
  'driveState?':
    "'DRIVE_STATE_UNSPECIFIED' | 'IN_MY_DRIVE' | 'IN_TEAM_DRIVE' | 'SHARED_IN_DRIVE' | 'NOT_IN_DRIVE'",
  'embedUrl?': TrustedResourceUrlProtoSchema.describe(
    'Output only. Trusted Resource URL for drive file embedding.',
  ),
  'encryptedDocId?': type('boolean').describe(
    'Indicates whether the Drive link contains an encrypted doc ID. If true, Dynamite should not attempt to query the doc ID in Drive Service. See go/docid-encryption for details.',
  ),
  'encryptedResourceKey?': type('string').describe(
    'This is deprecated and unneeded. TODO (b/182479059): Remove this.',
  ),
  'externalMimetype?': type('string').describe(
    'External mimetype of the Drive Resource (Useful for creating Drive URL) See: http://b/35219462',
  ),
  'id?': type('string').describe('Drive resource ID of the artifact.'),
  'isDownloadRestricted?': type('boolean').describe(
    'Deprecated. Whether the setting to restrict downloads is enabled for this file. This was previously used to determine whether to hide the download and print buttons in the UI, but is no longer used by clients, because Projector now independently queries Drive to ensure that we have the most up-to-date value.',
  ),
  'isOwner?': type('boolean').describe(
    "If the current user is the Drive file's owner. The field is currently only set for Annotations for the ListFiles action (as opposed to fetching Topics/Messages with Drive annotations).",
  ),
  'legacyUploadMetadata?': LegacyUploadMetadataSchema.describe(
    'Only present if this DriveMetadata is converted from an UploadMetadata.',
  ),
  'mimetype?': type('string').describe('Mimetype of the Drive Resource'),
  'organizationDisplayName?': type('string').describe(
    'The display name of the organization owning the Drive item.',
  ),
  'shortcutAuthorizedItemId?': AuthorizedItemIdSchema.describe(
    'Shortcut ID of this drive file in the shared drive, which is associated with a named room this file was shared in. Shortcuts will not be created for DMs or unnamed rooms. This is populated after the DriveMetadata is migrated to shared drive. go/chat-shared-drive-uploads.',
  ),
  'shouldNotRender?': type('boolean').describe(
    'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
  ),
  'thumbnailHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Thumbnail image of the Drive Resource',
  ),
  'thumbnailUrl?': type('string').describe('Thumbnail image of the Drive Resource'),
  'thumbnailWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Thumbnail image of the Drive Resource',
  ),
  'title?': type('string').describe('Title of the Drive Resource'),
  'urlFragment?': type('string').describe(
    'Url string fragment that generally indicates the specific location in the linked file. Example: #header=h.123abc456. If the fragment is not present this will not be present and therefore default to an empty string. The "#" will not be included.',
  ),
  'wrappedResourceKey?': WrappedResourceKeySchema.describe(
    'This is considered SPII and should not be logged.',
  ),
}).describe('Annotation metadata for Drive artifacts.')

export type DriveMetadata = typeof DriveMetadataSchema.infer

export const FormatMetadataSchema = type({
  'fontColor?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Font color is set if and only if format_type is FONT_COLOR. The components are stored as (alpha << 24) | (red << 16) | (green << 8) | blue. Clients should always set the alpha component to 0xFF. NEXT TAG: 3',
  ),
  'formatType?': type(
    "'TYPE_UNSPECIFIED' | 'BOLD' | 'ITALIC' | 'STRIKE' | 'SOURCE_CODE' | 'MONOSPACE' | 'HIDDEN' | 'MONOSPACE_BLOCK' | 'UNDERLINE' | 'FONT_COLOR' | 'BULLETED_LIST' | 'BULLETED_LIST_ITEM' | 'CLIENT_HIDDEN'",
  ).describe('LINT.ThenChange(//depot/google3/apps/dynamite/v1/web/datakeys/annotated_span.proto)'),
}).describe('Annotation metadata for markup formatting')

export type FormatMetadata = typeof FormatMetadataSchema.infer

export const AppsDynamiteSharedRetentionSettingsSchema = type({
  'expiryTimestamp?': type('string').describe(
    'The timestamp after which the message/topic should be removed, in microseconds since the epoch, when state == EPHEMERAL_ONE_DAY. The value should not be set in other cases.',
  ),
  'state?': type("'UNKNOWN_RETENTION_STATE' | 'PERMANENT' | 'EPHEMERAL_ONE_DAY'").describe(
    'The retention state.',
  ),
}).describe('The settings of retention period of a message or topic.')

export type AppsDynamiteSharedRetentionSettings =
  typeof AppsDynamiteSharedRetentionSettingsSchema.infer

export const GroupRetentionSettingsUpdatedMetaDataSchema = type({
  'initiator?': UserIdSchema.describe('The user who triggered the retention settings update'),
  'retentionSettings?': AppsDynamiteSharedRetentionSettingsSchema.describe(
    'The updated space retention settings',
  ),
})

export type GroupRetentionSettingsUpdatedMetaData =
  typeof GroupRetentionSettingsUpdatedMetaDataSchema.infer

export const AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema = type({
  'nudgeType?': type("'UNDEFINED' | 'REPLY' | 'FOLLOW_UP'").describe(
    'Nudge type of the nudge feed item.',
  ),
}).describe('Existence of this attribute indicates that the AF item is for a message nudge item.')

export type AppsDynamiteSharedChatItemActivityInfoFeedItemNudge =
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema.infer

export const AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema = type({}).describe(
  'Existence of this attribute indicates that the AF item is for message reactions, but it is intentionally left empty since the list of reactions can be found in the top-level Message.Reactions.',
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemReactions =
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema.infer

export const AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema = type({
  'replyType?': type("'UNSPECIFIED' | 'ROOT' | 'FOLLOWER'").describe(
    "Reply type of the thread reply feed item. The field is not persisted in storage. It's populated when constructing Activity Feed payload.",
  ),
}).describe('Existence of this attribute indicates that the AF item is for thread reply.')

export type AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply =
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema.infer

export const AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema = type({
  'type?': type("'TYPE_UNSPECIFIED' | 'DIRECT' | 'ALL'").describe('User mention type'),
}).describe('Existence of this attribute indicates that the AF item is for a user mention item.')

export type AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention =
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema.infer

export const AppsDynamiteSharedChatItemActivityInfoSchema = type({
  'feedItemNudge?': AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema,
  'feedItemReactions?': AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema,
  'feedItemThreadReply?': AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema,
  'feedItemUserMention?': AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema,
})

export type AppsDynamiteSharedChatItemActivityInfo =
  typeof AppsDynamiteSharedChatItemActivityInfoSchema.infer

export const AppsDynamiteSharedChatItemGroupInfoSchema = type({
  'attributeCheckerGroupType?': type(
    "'ATTRIBUTE_CHECKER_GROUP_TYPE_UNSPECIFIED' | 'ONE_TO_ONE_HUMAN_DM' | 'ONE_TO_ONE_BOT_DM' | 'IMMUTABLE_MEMBERSHIP_GROUP_DM' | 'FLAT_ROOM' | 'THREADED_ROOM' | 'IMMUTABLE_MEMBERSHIP_HUMAN_DM' | 'POST_ROOM' | 'ACTIVITY_FEED'",
  ).describe(
    'This is needed to determine what type of group the source message came from to support click-to-source.',
  ),
  'groupName?': 'string',
  'groupReadTimeUsec?': type('string').describe(
    'Timestamp of when the group containing the message has been read by the user.',
  ),
  'inlineThreadingEnabled?': type('boolean').describe(
    'Indicates whether the group has inline replies enabled. If enabled, clients will render the space with inline replies.',
  ),
}).describe(
  'Information about the space that the item originated from. This will be used to display Activity Feed items from rooms, and only contain the necessary information, such as the space name and group attributes. NEXT TAG: 6',
)

export type AppsDynamiteSharedChatItemGroupInfo =
  typeof AppsDynamiteSharedChatItemGroupInfoSchema.infer

export const AppsDynamiteSharedMessageInfoSchema = type({
  'messageId?': MessageIdSchema.describe(
    'Id of the source chat message. This is kept here because the top-level message ID to refers the AF message ID.',
  ),
  'messageType?': type("'MESSAGE_TYPE_UNSPECIFIED' | 'INLINE_REPLY'").describe(
    'The type of the source chat message.',
  ),
  'topicReadTimeUsec?': type('string').describe(
    'Timestamp of when the topic containing the message has been read by the user. This is populated if the message references an inline reply, in which case the space may be marked as read but the topic still has unread messages.',
  ),
}).describe(
  'Information that references a Dynamite chat message. This is only used for Activity Feed messages.',
)

export type AppsDynamiteSharedMessageInfo = typeof AppsDynamiteSharedMessageInfoSchema.infer

export const AppsDynamiteSharedChatItemSchema = type({
  'activityInfo?': type(AppsDynamiteSharedChatItemActivityInfoSchema)
    .array()
    .describe('Information needed to render the specific type of feed item.'),
  'groupInfo?': AppsDynamiteSharedChatItemGroupInfoSchema.describe(
    'Only populated on read path and should not be persisted in storage.',
  ),
  'messageInfo?': AppsDynamiteSharedMessageInfoSchema.describe(
    "Additional information about the original chat message that isn't captured in the top-level message proto.",
  ),
}).describe('Next Id: 5')

export type AppsDynamiteSharedChatItem = typeof AppsDynamiteSharedChatItemSchema.infer

export const UserInfoSchema = type({
  'driveNotificationAvatarUrl?': type('string').describe(
    'Avatar url of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This should only be used to fetch user avatars when updater_to_show_email is not populated. This field is not set for non-Drive Notification items.',
  ),
  'updaterCountDisplayType?': type(
    "'UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED' | 'NO_DISPLAY_COUNT' | 'EXACT_COUNT' | 'NONZERO_COUNT'",
  ).describe('Describes how updater_count_to_show should be used.'),
  'updaterCountToShow?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of updaters for clients to show depending on UpdaterCountDisplayType.'),
  'updaterToShowEmail?': type('string').describe(
    'The email of the updater for clients to show used for Gmail items. For Drive Notifications, this is the email of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
  ),
  'updaterToShowGaiaId?': type('string').describe(
    'The gaia id of the updater for clients to show used for Gmail items. If the updater is an external user, the email field below should be populated.',
  ),
  'updaterToShowName?': type('string').describe(
    'The display name of the updater for clients to show used for Gmail items. For non-Drive Notification items, this field will always be populated. If the display name cannot be found for the user, the fallback string will be the email address. For Drive Notification items, this is the name of the user who triggered the Drive notification email. This field will be populated if we can extract such information from the Drive Notification email. If the name cannot be extracted, then the email will be the fallback string, which is used as the display name text in the UI when needed. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
  ),
  'updaterToShowUserId?': UserIdSchema.describe(
    'The updater for clients to show used for Dynamite Chat items.',
  ),
}).describe('Contains info regarding the updater of an Activity Feed item. Next Id: 8')

export type UserInfo = typeof UserInfoSchema.infer

export const AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema = type({
  'updaterCountDisplayType?': type(
    "'UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED' | 'EXACT_COUNT' | 'NONZERO_COUNT'",
  ).describe('Describes how updater_count_to_show should be used.'),
  'updaterCountToShow?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of updaters for clients to show, currently set to the total number of updaters minus the one set in updater_to_show.',
  ),
  'updaterToShow?': UserIdSchema.describe('The updater for clients to show.'),
}).describe('UserId of the AF item updater to show and the updater count to show.')

export type AppsDynamiteSharedActivityFeedAnnotationDataUserInfo =
  typeof AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema.infer

export const AppsDynamiteSharedActivityFeedAnnotationDataSchema = type({
  'activityFeedMessageCreateTime?': type('string').describe(
    'Timestamp of when the Activity Feed message that contains this annotation was created. This is roughly when the activity happened, such as when a reaction happened, but will have at least some small delay, since the Activity Feed message is created asynchronously after. This timestamp should only be used for display when the activity create time is not available in the Chat UI, like the time of a reaction.',
  ),
  'activityFeedMessageId?': MessageIdSchema.describe(
    'Unique id of the Activity Feed message used by clients to implement click-to-source. This is the same messageId as the top-level id field for the Activity Feed item.',
  ),
  'chatItem?': AppsDynamiteSharedChatItemSchema,
  'sharedUserInfo?': UserInfoSchema.describe(
    'Only populated on read path and should not be persisted in storage.',
  ),
  'userInfo?': AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema.describe(
    'Use shared_user_info instead.',
  ),
}).describe('Next Id: 7')

export type AppsDynamiteSharedActivityFeedAnnotationData =
  typeof AppsDynamiteSharedActivityFeedAnnotationDataSchema.infer

export const AppsDynamiteSharedAssistantDebugContextSchema = type({
  'query?': type('string').describe('The query that triggered the resulting suggestion.'),
}).describe('Represents info regarding suggestion debug information.')

export type AppsDynamiteSharedAssistantDebugContext =
  typeof AppsDynamiteSharedAssistantDebugContextSchema.infer

export const AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema = type({
  'feedbackChipType?': type(
    "'FEEDBACK_CHIP_TYPE_UNSPECIFIED' | 'WRONG_TRIGGER' | 'WRONG_FILE' | 'CORRECT_TRIGGER' | 'CORRECT_FILE' | 'DISRUPTIVE' | 'OTHER'",
  ).describe('What type of chip to display'),
  'state?': type("'FEEDBACK_CHIP_STATE_UNSPECIFIED' | 'SELECTED' | 'UNSELECTED'").describe(
    'Whether the chip has been selected',
  ),
}).describe('Suggestion chips for users to indicate positive or negative feedback')

export type AppsDynamiteSharedAssistantFeedbackContextFeedbackChip =
  typeof AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema.infer

export const AppsDynamiteSharedAssistantFeedbackContextSchema = type({
  'feedbackChips?': type(AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema)
    .array()
    .describe('Specifies a list of feedback chips to show'),
  'thumbsFeedback?': type(
    "'THUMBS_FEEDBACK_UNSPECIFIED' | 'NONE_SELECTED' | 'UP' | 'DOWN'",
  ).describe('Whether the thumbs feedback is provided'),
}).describe('Data needed to render feedback on the Assistant card')

export type AppsDynamiteSharedAssistantFeedbackContext =
  typeof AppsDynamiteSharedAssistantFeedbackContextSchema.infer

export const AppsDynamiteSharedJustificationPersonSchema = type({
  'isRecipient?': type('boolean').describe(
    'Whether the person is the recipient of the suggestions.',
  ),
  'user?': UserIdSchema.describe('Obfuscated user ID.'),
}).describe('Data for rendering a person associated with a document.')

export type AppsDynamiteSharedJustificationPerson =
  typeof AppsDynamiteSharedJustificationPersonSchema.infer

export const AppsDynamiteSharedJustificationSchema = type({
  'actionTime?': type('string').describe('Time the action took place.'),
  'actionType?': type(
    "'ACTION_TYPE_UNSPECIFIED' | 'COMMENTED' | 'CREATED' | 'EDITED' | 'PRESENTED' | 'SHARED' | 'VIEWED' | 'COMMENT_RESOLVED' | 'SENT'",
  ).describe('Type of action performed on the document.'),
  'documentOwner?': AppsDynamiteSharedJustificationPersonSchema.describe('Owner of the document.'),
  'topics?': type('string[]').describe(
    'Words or phrases from the user\'s query that describes the document content. (Ex: Users query is "Can you share the document about Bullseye?" the extracted topic would be "Bullseye").',
  ),
}).describe('Data for rendering a justification for a document.')

export type AppsDynamiteSharedJustification = typeof AppsDynamiteSharedJustificationSchema.infer

export const AppsDynamiteSharedDocumentSchema = type({
  'fileId?': type('string').describe('Unique file ID.'),
  'justification?': AppsDynamiteSharedJustificationSchema.describe(
    'Justification to explain why this document is being suggested.',
  ),
  'lastModifiedTime?': type('string').describe('Time the document was last modified.'),
  'mimeType?': type('string').describe(
    'Used to determine which icon to render (e.g. docs, slides, sheets)',
  ),
  'title?': type('string').describe('Title of the document.'),
  'url?': type('string').describe('URL of the document.'),
}).describe('Data for rendering a document.')

export type AppsDynamiteSharedDocument = typeof AppsDynamiteSharedDocumentSchema.infer

export const AppsDynamiteSharedFindDocumentSuggestionSchema = type({
  'documentSuggestions?': type(AppsDynamiteSharedDocumentSchema)
    .array()
    .describe('List of documents to render as suggestions.'),
  'showActionButtons?': type('boolean').describe(
    'Whether to show the action buttons in the card for the suggestions.',
  ),
}).describe('Data for a FindDocument suggestion type.')

export type AppsDynamiteSharedFindDocumentSuggestion =
  typeof AppsDynamiteSharedFindDocumentSuggestionSchema.infer

export const AppsDynamiteSharedAssistantSessionContextSchema = type({
  'contextualSessionId?': type('string').describe(
    'Unique identifier populated by the contextual request handler for each vertical (Ex: File Suggestions, Smart Scheduling, etc.) that can be used to track sessions end-to-end. May span multiple users (sender-specific).',
  ),
}).describe('Session context specific for Assistant suggestions.')

export type AppsDynamiteSharedAssistantSessionContext =
  typeof AppsDynamiteSharedAssistantSessionContextSchema.infer

export const AppsDynamiteSharedAssistantSuggestionSchema = type({
  'debugContext?': AppsDynamiteSharedAssistantDebugContextSchema.describe(
    'Info regarding suggestion debug information.',
  ),
  'feedbackContext?': AppsDynamiteSharedAssistantFeedbackContextSchema.describe(
    'Data for rendering feedback.',
  ),
  'findDocumentSuggestion?': AppsDynamiteSharedFindDocumentSuggestionSchema.describe(
    'Suggestion type that suggests documents (docs, slides, sheets).',
  ),
  'serializedSuggestions?': type('string').describe(
    'String representation of the suggestions provided.',
  ),
  'sessionContext?': AppsDynamiteSharedAssistantSessionContextSchema.describe(
    'Session context specific to the Assistant suggestion.',
  ),
}).describe('Data for an Assistant suggestion.')

export type AppsDynamiteSharedAssistantSuggestion =
  typeof AppsDynamiteSharedAssistantSuggestionSchema.infer

export const AppsDynamiteSharedAssistantUnfulfillableRequestSchema = type({}).describe(
  'Data for a response to an unfulfillable request.',
)

export type AppsDynamiteSharedAssistantUnfulfillableRequest =
  typeof AppsDynamiteSharedAssistantUnfulfillableRequestSchema.infer

export const AppsDynamiteSharedAssistantAnnotationDataSchema = type({
  'suggestion?': AppsDynamiteSharedAssistantSuggestionSchema.describe(
    'The suggestion to render in the card.',
  ),
  'unfulfillable?': AppsDynamiteSharedAssistantUnfulfillableRequestSchema.describe(
    'Set when the initial query was unfulfillable. Only an on-demand unfulfillable query will result in a response (not a proactive query). 1. On-demand: user explicitly invokes the bot 2. Proactive: bot makes proactive suggestion (when available) by listening to all user messages.',
  ),
}).describe(
  'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto Data used to render Assistant suggestions. See go/bullseye-rendering.',
)

export type AppsDynamiteSharedAssistantAnnotationData =
  typeof AppsDynamiteSharedAssistantAnnotationDataSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Day of month. Must be from 1 to 31 and valid for the year and month.',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of date. Must be from 1 to 12.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of date. Must be from 1 to 9999.',
  ),
}).describe(
  'Represents a whole calendar date, for example a date of birth. The time of day and time zone are either specified elsewhere or are not significant. The date is relative to the [Proleptic Gregorian Calendar](https://en.wikipedia.org/wiki/Proleptic_Gregorian_calendar). The date must be a valid calendar date between the year 1 and 9999.',
)

export type Date = typeof DateSchema.infer

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema = type({
  'allDay?': DateSchema.describe('All day event.'),
  'timed?': type('string').describe('Non all day event.'),
})

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime =
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema.infer

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema = type({
  'endTime?': AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema.describe(
    'The end time of the event.',
  ),
  'eventId?': type('string').describe('ID of the event.'),
  'startTime?': AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema.describe(
    'The start time of the event.',
  ),
  'title?': type('string').describe('Title of the event (at the time the message was generated).'),
})

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent =
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema.infer

export const AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema = type({}).describe(
  'Creation of an event (no extra data for now).',
)

export type AppsDynamiteSharedCalendarEventAnnotationDataEventCreation =
  typeof AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema.infer

export const AppsDynamiteSharedCalendarEventAnnotationDataSchema = type({
  'calendarEvent?': AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema,
  'eventCreation?': AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema.describe(
    'Notification about the creation of an event.',
  ),
})

export type AppsDynamiteSharedCalendarEventAnnotationData =
  typeof AppsDynamiteSharedCalendarEventAnnotationDataSchema.infer

export const AppsDynamiteSharedMeetMetadataSchema = type({
  'meetingCode?': type('string').describe(
    'Required. A globally unique code (e.g. "cxv-zbgj-wzw") that points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
  ),
  'meetingUrl?': type('string').describe(
    'Required. A URL, in the format "https://meet.google.com/*" (e.g. https://meet.google.com/cxv-zbgj-wzw), to identify and access the meeting space.',
  ),
}).describe('Metadata specific for a Meet call that are required to generate call artifacts.')

export type AppsDynamiteSharedMeetMetadata = typeof AppsDynamiteSharedMeetMetadataSchema.infer

export const AppsDynamiteSharedCallMetadataSchema = type({
  'meetMetadata?': AppsDynamiteSharedMeetMetadataSchema.describe(
    'Metadata specific for the Meet call.',
  ),
}).describe(
  'Metadata required to generate call artifacts. This can either be the metadata for a Meet or, in the future, Google Voice call.',
)

export type AppsDynamiteSharedCallMetadata = typeof AppsDynamiteSharedCallMetadataSchema.infer

export const AppsDynamiteSharedCallAnnotationDataSchema = type({
  'callEndedTimestamp?': type('string').describe(
    'Timestamp when the call ended. Used to render the call ended system message.',
  ),
  'callMetadata?': AppsDynamiteSharedCallMetadataSchema.describe(
    'Required. Call metadata required to create the call artifacts. For now, the metadata contains only the call id to identify the call. This field allows additional data (e.g. voice call type) to be added if needed in the future.',
  ),
  'callStatus?': type(
    "'CALL_STATUS_UNSPECIFIED' | 'CALL_STARTED' | 'CALL_MISSED' | 'CALL_ENDED'",
  ).describe(
    "Required. Indicates the call status for the space. Used to determine the chip's state.",
  ),
}).describe(
  'Data used to render Meet or Google Voice chips in Chat. See go/dynamite-calling-artifacts-in-chat.',
)

export type AppsDynamiteSharedCallAnnotationData =
  typeof AppsDynamiteSharedCallAnnotationDataSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema = type({
  'oldAssignee?': UserIdSchema.describe(
    'Obfuscated user ID of previous assignee. Not set if the task was originally not assigned.',
  ),
})

export type AppsDynamiteSharedTasksAnnotationDataAssigneeChange =
  typeof AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema = type({})

export type AppsDynamiteSharedTasksAnnotationDataCompletionChange =
  typeof AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataCreationSchema = type({})

export type AppsDynamiteSharedTasksAnnotationDataCreation =
  typeof AppsDynamiteSharedTasksAnnotationDataCreationSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema = type({})

export type AppsDynamiteSharedTasksAnnotationDataDeletionChange =
  typeof AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema = type({
  'assignee?': UserIdSchema.describe(
    "Obfuscated user ID of new assignee. Not set if the task doesn't have an assignee.",
  ),
  'completed?': type('boolean').describe('Whether the task is marked as completed.'),
  'deleted?': type('boolean').describe('Whether the task is marked as deleted.'),
  'description?': type('string').describe(
    "The description of the task. If Task original description's length is greater than 1024, then Task BE sends the truncated description to Dynamite Integration Server.",
  ),
  'startDate?': DateSchema.describe(
    'Set if the task has a date but no time. Source of truth in Tasks BE: http://shortn/_wyT7eB4Ixv',
  ),
  'startTime?': type('string').describe(
    'Set if the task has both a date and a time. Source of truth in Tasks BE: http://shortn/_u6cr0F5ttE',
  ),
  'title?': type('string').describe('The title of the task.'),
}).describe('All relevant task properties for a Chat message.')

export type AppsDynamiteSharedTasksAnnotationDataTaskProperties =
  typeof AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema = type({}).describe(
  "Used for task card attachments on custom user messages that should be kept as is without generating an i18n event message, e.g. the user starts a conversation from an existing task. IMPORTANT: please don't populate this field yet as it could break existing flows until it's implemented. See code at http://shortn/_CM74CdENMx used by http://shortn/_5o85POJY8Q.",
)

export type AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage =
  typeof AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema.infer

export const AppsDynamiteSharedTasksAnnotationDataSchema = type({
  'assigneeChange?': AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema,
  'completionChange?': AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema,
  'creation?': AppsDynamiteSharedTasksAnnotationDataCreationSchema,
  'deletionChange?': AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema,
  'taskId?': type('string').describe('ID of task. Will be used to create deep links to Tasks.'),
  'taskProperties?': AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema.describe(
    'Task properties after the update has been applied.',
  ),
  'userDefinedMessage?': AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema,
}).describe(
  'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto',
)

export type AppsDynamiteSharedTasksAnnotationData =
  typeof AppsDynamiteSharedTasksAnnotationDataSchema.infer

export const GsuiteIntegrationMetadataSchema = type({
  'activityFeedData?': AppsDynamiteSharedActivityFeedAnnotationDataSchema,
  'assistantData?': AppsDynamiteSharedAssistantAnnotationDataSchema,
  'calendarEventData?': AppsDynamiteSharedCalendarEventAnnotationDataSchema,
  'callData?': AppsDynamiteSharedCallAnnotationDataSchema.describe(
    'Data used to render call artifacts.',
  ),
  'clientType?':
    "'UNKNOWN_CLIENT_TYPE' | 'MEET' | 'TASKS' | 'CALENDAR_EVENT' | 'ASSISTANT' | 'ACTIVITY_FEED_SERVICE'",
  'indexableTexts?': type('string[]').describe(
    'A list of all strings that are to be indexed for this 1P chip. Each string in this list would be the contents of a single string field in the 1P chip. Eg. For Tasks[title = “hello world”, description = “good bye”]. If we want to index only the title, this would be set to [“hello world”]. If both title and description, then this would be [“hello world”, “good bye”]. Please make sure that the contents of this field is a subset of strings that are rendered as part of the 1P Chip.',
  ),
  'tasksData?': AppsDynamiteSharedTasksAnnotationDataSchema,
}).describe('Annotation metadata for a GsuiteIntegration artifact.')

export type GsuiteIntegrationMetadata = typeof GsuiteIntegrationMetadataSchema.infer

export const AppsDynamiteSharedUserBlockRelationshipSchema = type({
  'hasBlockedRequester?': 'boolean',
  'isBlockedByRequester?': 'boolean',
}).describe('User-block relationship')

export type AppsDynamiteSharedUserBlockRelationship =
  typeof AppsDynamiteSharedUserBlockRelationshipSchema.infer

export const SupportUrlsSchema = type({
  'adminConfigUrl?': type('string').describe(
    'Link to the admin configuration webpage for the bot. Configured by Pantheon, may be empty.',
  ),
  'deletionPolicyUrl?': type('string').describe(
    'Link to the deletion policy webpage for the bot. Configured by Pantheon, may be empty.',
  ),
  'gwmUrl?': type('string').describe('Link to GWM page of the app. May be empty.'),
  'privacyPolicyUrl?': type('string').describe(
    'Link to the privacy policy webpage for the bot. May be empty.',
  ),
  'setupUrl?': type('string').describe(
    'Link to the setup webpage for the bot. Configured by Pantheon, may be empty.',
  ),
  'supportUrl?': type('string').describe(
    'Link to the support webpage for the developer of the bot. May be empty.',
  ),
  'tosUrl?': type('string').describe(
    'Link to the terms of service webpage for the bot. May be empty.',
  ),
}).describe('Urls with additional bot related information.')

export type SupportUrls = typeof SupportUrlsSchema.infer

export const BotInfoSchema = type({
  'appAllowlistStatus?':
    "'UNSPECIFIED_STATUS' | 'ALLOWED' | 'ALL_APPS_DISABLED_BY_ADMIN' | 'APP_NOT_ALLOWLISTED_BY_ADMIN'",
  'appId?': AppIdSchema.describe('Identifier of the application associated with the bot.'),
  'botAvatarUrl?': type('string').describe(
    'URL for the avatar picture of the User in dynamite. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries',
  ),
  'botName?': type('string').describe(
    'Non-unique, user-defined display name of the Bot. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries.',
  ),
  'description?': type('string').describe('Short description for the bot.'),
  'developerName?': type('string').describe('Name of bot developer.'),
  'marketPlaceBannerUrl?': type('string').describe(
    'URL for the banner image in GSuite Market Place. The banner will be 220x140.',
  ),
  'status?': type("'UNKNOWN_STATUS' | 'ENABLED' | 'DISABLED_BY_DEVELOPER'").describe(
    'Indicates whether bot is enabled/disabled.',
  ),
  'supportHomeScreen?': type('boolean').describe('If the app supports a home screen.'),
  'supportUrls?': SupportUrlsSchema.describe(
    'Urls with additional information related to the bot. This field should always be set even if all the fields within it are empty, so that it is convenient for clients to work with this field in javascript.',
  ),
  'supportedUses?': type("'UNKNOWN' | 'CAN_ADD_TO_DM' | 'CAN_ADD_TO_ROOM' | 'CAN_ADD_TO_HUMAN_DM'")
    .array()
    .describe(
      'The supported uses are limited according to the user that made the request. If the user does not have permission to use the bot, the list will be empty. This could occur for non whitelisted bots in the catalog.',
    ),
}).describe('Bot-specific profile information.')

export type BotInfo = typeof BotInfoSchema.infer

export const AppsDynamiteSharedOrganizationInfoConsumerInfoSchema = type({}).describe(
  'Intentionally empty. Used to disambiguate consumer and customer use cases in oneof below.',
)

export type AppsDynamiteSharedOrganizationInfoConsumerInfo =
  typeof AppsDynamiteSharedOrganizationInfoConsumerInfoSchema.infer

export const AppsDynamiteSharedOrganizationInfoCustomerInfoSchema = type({
  'customerId?': CustomerIdSchema,
})

export type AppsDynamiteSharedOrganizationInfoCustomerInfo =
  typeof AppsDynamiteSharedOrganizationInfoCustomerInfoSchema.infer

export const AppsDynamiteSharedOrganizationInfoSchema = type({
  'consumerInfo?': AppsDynamiteSharedOrganizationInfoConsumerInfoSchema,
  'customerInfo?': AppsDynamiteSharedOrganizationInfoCustomerInfoSchema,
}).describe('Contains info about the entity that something is, or is owned by.')

export type AppsDynamiteSharedOrganizationInfo =
  typeof AppsDynamiteSharedOrganizationInfoSchema.infer

export const AppsDynamiteSharedPhoneNumberSchema = type({
  'type?': type('string').describe('The phone number type, e.g., work, mobile, etc.'),
  'value?': type('string').describe('The actual phone number.'),
})

export type AppsDynamiteSharedPhoneNumber = typeof AppsDynamiteSharedPhoneNumberSchema.infer

export const UserSchema = type({
  'avatarUrl?': type('string').describe('URL for the avatar picture of the User in dynamite'),
  'blockRelationship?': AppsDynamiteSharedUserBlockRelationshipSchema.describe(
    'Information about whether the user is blocked by requester and/or has blocked requester.',
  ),
  'botInfo?': BotInfoSchema.describe(
    'Bot-specific profile information. Leave it empty for human users.',
  ),
  'deleted?': type('boolean').describe(
    'Deleted flag, if true, means User has been soft-deleted/purged Deprecated. Use user_account_state field instead.',
  ),
  'email?': type('string').describe('Email ID of the user'),
  'firstName?': type('string').describe('First or given name of the user'),
  'gender?': type('string').describe('Gender of the user'),
  'id?': UserIdSchema.describe('UserId'),
  'isAnonymous?': type('boolean').describe(
    'Set to true if none of the depending services (Gaia, PeopleApi) returns any info for this user.',
  ),
  'lastName?': type('string').describe('Last or family name of the user'),
  'name?': type('string').describe('Non-unique, user-defined display name of the User'),
  'organizationInfo?': AppsDynamiteSharedOrganizationInfoSchema.describe(
    'Information about whether the user is a consumer user, or the GSuite customer that they belong to.',
  ),
  'phoneNumber?': type(AppsDynamiteSharedPhoneNumberSchema)
    .array()
    .describe('Phone number(s) of the user'),
  'userAccountState?': type(
    "'UNKNOWN_USER_ACCOUNT_STATE' | 'ENABLED' | 'DISABLED' | 'DELETED' | 'TEMPORARY_UNAVAILABLE'",
  ).describe("State of user's Gaia Account"),
  'userProfileVisibility?': type(
    "'UNKNOWN_USER_PROFILE_VISIBILITY' | 'FULL_PROFILE' | 'PRIMARY_MAIL' | 'INVITEE_EMAIL' | 'DELETED_USER' | 'UNKNOWN_USER' | 'FAILURE'",
  ).describe("Visibility of user's Profile"),
}).describe('User profile information. This user is not necessarily member of a space.')

export type User = typeof UserSchema.infer

export const IncomingWebhookChangedMetadataSchema = type({
  'incomingWebhookName?': type('string').describe(
    'The webhook name at the time of the change. Used in Spanner storage, BE API responses and FE API responses.',
  ),
  'initiatorId?': UserIdSchema.describe(
    'The user id of the user whose action triggered this system message. Used in Spanner storage, BE API responses and FE API responses.',
  ),
  'initiatorProfile?': UserSchema.describe(
    'Complete profile when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in. Used in FE API responses.',
  ),
  'obfuscatedIncomingWebhookId?': type('string').describe(
    'The webhook id of the incoming webhook in question. This field should not be used to load webhook information dynamically and is only present for debugging purposes. Used in Spanner storage, BE API responses and FE API responses.',
  ),
  'oldIncomingWebhookName?': type('string').describe(
    'Only populated for UPDATED_NAME and UPDATED_NAME_AND_AVATAR events, where the webhook name was changed. Used in Spanner storage, BE API responses and FE API responses.',
  ),
  'type?': type(
    "'UNSPECIFIED' | 'ADDED' | 'UPDATED' | 'REMOVED' | 'UPDATED_NAME' | 'UPDATED_AVATAR' | 'UPDATED_NAME_AND_AVATAR'",
  ).describe('Used in Spanner storage, BE API responses and FE API responses.'),
}).describe(
  'Annotation metadata to display system messages for incoming webhook events. Next Tag: 7',
)

export type IncomingWebhookChangedMetadata = typeof IncomingWebhookChangedMetadataSchema.infer

export const PinnedItemIdSchema = type({
  'driveId?': type('string').describe('Identifier for a Drive file (e.g. Docs, Sheets, Slides).'),
})

export type PinnedItemId = typeof PinnedItemIdSchema.infer

export const IntegrationConfigMutationSchema = type({
  'addApp?': AppIdSchema.describe('Add an app using its identifier.'),
  'addPinnedItem?': PinnedItemIdSchema.describe('Add a pinned tab using its identifier.'),
  'removeApp?': AppIdSchema.describe('Remove an active app using its identifier.'),
  'removePinnedItem?': PinnedItemIdSchema.describe(
    'Remove an active pinned tab using its identifier.',
  ),
})

export type IntegrationConfigMutation = typeof IntegrationConfigMutationSchema.infer

export const IntegrationConfigUpdatedMetadataSchema = type({
  'initiatorId?': UserIdSchema.describe('The user whose action triggered this system message.'),
  'mutations?': type(IntegrationConfigMutationSchema)
    .array()
    .describe('A list of updates applied on the integration config.'),
}).describe(
  'Annotation metadata to display system message for integration config updated event. This metadata is stored in spanner, and can be dispatched to clients without any field modification or transformation.',
)

export type IntegrationConfigUpdatedMetadata = typeof IntegrationConfigUpdatedMetadataSchema.infer

export const SafeUrlProtoSchema = type({
  'privateDoNotAccessOrElseSafeUrlWrappedValue?': type('string').describe(
    'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
  ),
}).describe(
  'Message containing a string that is safe to use in URL contexts in DOM APIs and HTML documents, where the URL context does not refer to a resource that loads code.',
)

export type SafeUrlProto = typeof SafeUrlProtoSchema.infer

export const InteractionDataSchema = type({
  'url?': SafeUrlProtoSchema.describe(
    'A general navigation target associated with the annotation this message is contained in. For smart chips, this will be the destination of the tap/click target and will be returned by the server. For scenarios where the chip originated from a user-provided url, this value will be provided by clients; otherwise it will be built by the corresponding metadata parts.',
  ),
}).describe(
  'Interaction data for an annotation, which may be supplemental to the metadata oneof. For example, this will contain the fully built navigation target for smart chips. NEXT TAG: 2',
)

export type InteractionData = typeof InteractionDataSchema.infer

export const AppsDynamiteSharedSegmentedMembershipCountSchema = type({
  'memberType?': "'MEMBER_TYPE_UNSPECIFIED' | 'HUMAN_USER' | 'ROSTER_MEMBER'",
  'membershipCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'count of members with given type and state',
  ),
  'membershipState?':
    "'MEMBER_UNKNOWN' | 'MEMBER_INVITED' | 'MEMBER_JOINED' | 'MEMBER_NOT_A_MEMBER' | 'MEMBER_FAILED'",
}).describe(
  'Contains info on membership count for member types: HUMAN_USER, APP_USER & ROSTER_MEMBER different states: INVITED, JOINED',
)

export type AppsDynamiteSharedSegmentedMembershipCount =
  typeof AppsDynamiteSharedSegmentedMembershipCountSchema.infer

export const AppsDynamiteSharedSegmentedMembershipCountsSchema = type({
  'value?': type(AppsDynamiteSharedSegmentedMembershipCountSchema).array(),
})

export type AppsDynamiteSharedSegmentedMembershipCounts =
  typeof AppsDynamiteSharedSegmentedMembershipCountsSchema.infer

export const RosterSchema = type({
  'avatarUrl?': 'string',
  'id?': RosterIdSchema,
  'isMembershipVisibleToCaller?': type('boolean').describe(
    'Whether caller has visibility into members of the roster.',
  ),
  'membershipCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'rosterGaiaKey?': type('string').describe(
    'Roster gaia key, usually an email address. Set in looking up rosters response.',
  ),
  'rosterState?': type("'ROSTER_STATE_UNKNOWN' | 'ROSTER_ACTIVE' | 'ROSTER_DELETED'").describe(
    'Roster deletion state - considered active unless set to deleted',
  ),
  'segmentedMembershipCounts?': AppsDynamiteSharedSegmentedMembershipCountsSchema.describe(
    'Roster membership count. May contain counts based on member type and membership state.',
  ),
}).describe('Roster profile information.')

export type Roster = typeof RosterSchema.infer

export const MemberSchema = type({ 'roster?': RosterSchema, 'user?': UserSchema })

export type Member = typeof MemberSchema.infer

export const MembershipChangedMetadataSchema = type({
  'affectedMemberProfiles?': type(MemberSchema).array(),
  'affectedMembers?': type(MemberIdSchema)
    .array()
    .describe('List of users and rosters whose membership status changed.'),
  'affectedMemberships?': type(AffectedMembershipSchema).array(),
  'initiator?': UserIdSchema.describe('The user whose action triggered this system message.'),
  'initiatorProfile?': UserSchema.describe(
    'Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
  ),
  'initiatorType?': type(
    "'INITIATOR_TYPE_UNSPECIFIED' | 'INITIATOR_TYPE_END_USER' | 'INITIATOR_TYPE_ADMIN'",
  ).describe('The type of the user who initiated this membership change.'),
  'type?':
    "'TYPE_UNSPECIFIED' | 'INVITED' | 'JOINED' | 'ADDED' | 'REMOVED' | 'LEFT' | 'BOT_ADDED' | 'BOT_REMOVED' | 'KICKED_DUE_TO_OTR_CONFLICT' | 'ROLE_UPDATED' | 'ROLE_TARGET_AUDIENCE_UPDATED'",
}).describe('Annotation metadata to display system messages for membership changes. Next Tag: 8')

export type MembershipChangedMetadata = typeof MembershipChangedMetadataSchema.infer

export const ReadReceiptsSettingsUpdatedMetadataSchema = type({
  'readReceiptsEnabled?': type('boolean').describe('The new read receipts state.'),
})

export type ReadReceiptsSettingsUpdatedMetadata =
  typeof ReadReceiptsSettingsUpdatedMetadataSchema.infer

export const RequiredMessageFeaturesMetadataSchema = type({
  'requiredFeatures?': type(
    "'REQUIRED_FEATURE_UNSPECIFIED' | 'REQUIRED_FEATURE_MESSAGE_QUOTING' | 'REQUIRED_FEATURE_TOMBSTONES_IN_DMS_AND_UFRS' | 'REQUIRED_FEATURE_CUSTOM_HYPERLINK' | 'REQUIRED_FEATURE_SMART_CHIP'",
  ).array(),
}).describe('A list of capabilities that are used in this message.')

export type RequiredMessageFeaturesMetadata = typeof RequiredMessageFeaturesMetadataSchema.infer

export const AppsDynamiteSharedGroupDetailsSchema = type({
  'description?': type('string').describe(
    'A simple text that describes the purpose of a single Group, the general theme of the topics to be posted and/or the denominator of the Group participants.',
  ),
  'guidelines?': type('string').describe(
    'A simple text describing the rules and expectations from members when participating in conversation.',
  ),
}).describe(
  'NEXT TAG: 3 A GroupDetails proto will store the information pertaining to single Group.',
)

export type AppsDynamiteSharedGroupDetails = typeof AppsDynamiteSharedGroupDetailsSchema.infer

export const GroupDetailsUpdatedMetadataSchema = type({
  'newGroupDetails?': AppsDynamiteSharedGroupDetailsSchema,
  'prevGroupDetails?': AppsDynamiteSharedGroupDetailsSchema,
})

export type GroupDetailsUpdatedMetadata = typeof GroupDetailsUpdatedMetadataSchema.infer

export const RoomRenameMetadataSchema = type({
  'newName?': 'string',
  'prevName?': type('string').describe('NEXT_TAG: 3'),
})

export type RoomRenameMetadata = typeof RoomRenameMetadataSchema.infer

export const AppsDynamiteSharedGroupVisibilitySchema = type({
  'state?': "'UNKNOWN' | 'PRIVATE' | 'PUBLIC'",
})

export type AppsDynamiteSharedGroupVisibility = typeof AppsDynamiteSharedGroupVisibilitySchema.infer

export const RoomUpdatedMetadataSchema = type({
  'groupDetailsMetadata?': GroupDetailsUpdatedMetadataSchema,
  'groupLinkSharingEnabled?': 'boolean',
  'initiator?': UserSchema.describe(
    'The user who initiated this room update. Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
  ),
  'initiatorType?': type(
    "'INITIATOR_TYPE_UNSPECIFIED' | 'INITIATOR_TYPE_END_USER' | 'INITIATOR_TYPE_ADMIN'",
  ).describe('The type of the user who initiated this room update.'),
  'name?': type('string').describe('What was updated in the room.'),
  'renameMetadata?': RoomRenameMetadataSchema,
  'visibility?': AppsDynamiteSharedGroupVisibilitySchema.describe(
    'DEPRECATED: See GroupVisibility proto definition.',
  ),
})

export type RoomUpdatedMetadata = typeof RoomUpdatedMetadataSchema.infer

export const SlashCommandMetadataSchema = type({
  'argumentsHint?': type('string').describe(
    'Hint string for the arguments expected by the slash command.',
  ),
  'commandId?': type('string').describe('Unique id for the slash command.'),
  'commandName?': type('string').describe('Name of the slash command.'),
  'id?': UserIdSchema.describe('ID of the bot which owns the slash command.'),
  'triggersDialog?': type('boolean').describe(
    'Whether or not this slash command should trigger a dialog.',
  ),
  'type?': "'TYPE_UNSPECIFIED' | 'ADD' | 'INVOKE' | 'FAILED_TO_ADD'",
}).describe('Annotation metadata for slash commands (/).')

export type SlashCommandMetadata = typeof SlashCommandMetadataSchema.infer

export const UrlMetadataSchema = type({
  'domain?': type('string').describe(
    "Domain for this url. If it's an IP address the address is returned.",
  ),
  'gwsUrl?': SafeUrlProtoSchema.describe('The signed GWS URL.'),
  'gwsUrlExpirationTimestamp?': type('string').describe(
    'The expiration timestamp for GWS URL, only set when gws_url is set.',
  ),
  'imageHeight?': type('string').describe(
    'Dimensions of the image: height. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
  ),
  'imageUrl?': type('string').describe('Representative image of the website.'),
  'imageWidth?': type('string').describe(
    'Dimensions of the image: width. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
  ),
  'intImageHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Dimensions of the image: height.',
  ),
  'intImageWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Dimensions of the image: width.',
  ),
  'mimeType?': type('string').describe(
    "Mime type of the content (Currently mapped from Page Render Service ItemType) Note that this is not necessarily the mime type of the http resource. For example a text/html from youtube or vimeo may actually be classified as a video type. Then we shall mark it as video/* since we don't know exactly what type of video it is.",
  ),
  'redirectUrl?': SafeUrlProtoSchema.describe(
    'The stable redirect URL pointing to frontend server.',
  ),
  'shouldNotRender?': type('boolean').describe(
    'If the UrlMetadata is missing data for rendering a chip. Deprecated. Use Annotation.ChipRenderType instead.',
  ),
  'snippet?': type('string').describe('Snippet/small description of the weblink.'),
  'title?': type('string').describe('Title of the Weblink.'),
  'url?': SafeUrlProtoSchema.describe('The original URL.'),
  'urlSource?':
    "'URL_SOURCE_UNKNOWN' | 'SERVER_SUPPLIED_POLICY_VIOLATION' | 'AUTO_DETECTED_PLAIN_TEXT' | 'RICH_TEXT'",
}).describe(
  "Annotation metadata for a Weblink. In case of pasted link it can qualify to be other types in addition to being a URL - like DRIVE_DOC/DRIVE_SHEET and so on. The URL metadata will also be present and it's up to the client to decide which metadata to render it with. These fields are filled in using page render service.",
)

export type UrlMetadata = typeof UrlMetadataSchema.infer

export const InviteeInfoSchema = type({
  'email?': type('string').describe(
    'Email as typed by the user when invited to Room or DM. This value will be canonicalized and hashed before retained in storage.',
  ),
  'userId?': UserIdSchema.describe('Unique, immutable ID of the User.'),
}).describe('Invitee information from a Dynamite invitation. See go/dynamite-invitee-mgmt.')

export type InviteeInfo = typeof InviteeInfoSchema.infer

export const UserMentionMetadataSchema = type({
  'displayName?': type('string').describe(
    'Display name of the mentioned user. This field should remain empty when clients resolve a UserMention annotation. It will be filled in when a UserMention is generated by the Integration Server.',
  ),
  'gender?': type('string').describe(
    'Gender of the mentioned user. One of "female", "male" or "other". Used for choosing accurate translations for strings that contain the UserMention, when these need to be constructed (e.g. task assignment update message). This field should remain empty when clients resolve a UserMention. It will be filled in when a UserMention is generated by the Integration Server.',
  ),
  'id?': UserIdSchema.describe(
    'To be deprecated. Use invitee_info field instead. ID of the User mentioned. This field should remain empty when type == MENTION_ALL.',
  ),
  'inviteeInfo?': InviteeInfoSchema.describe(
    'Invitee UserId and email used when mentioned. This field should remain empty when type == MENTION_ALL. Invitee_info.email is only used when a user is @-mentioned with an email address, and it will be empty when clients get messages from Backend.',
  ),
  'type?':
    "'TYPE_UNSPECIFIED' | 'INVITE' | 'UNINVITE' | 'MENTION' | 'MENTION_ALL' | 'FAILED_TO_ADD'",
  'userMentionError?': type(
    "'USER_MENTION_ERROR_UNSPECIFIED' | 'MEMBERSHIP_LIMIT_EXCEEDED'",
  ).describe(
    'Specific reason for the user mention failing, for fine-grained processing by clients (i.e. specific error message for space limit exceeded case) IMPORTANT: Set this only for FAILED_TO_ADD case.',
  ),
}).describe('Annotation metadata for user mentions (+/@/-).')

export type UserMentionMetadata = typeof UserMentionMetadataSchema.infer

export const BroadcastAccessSchema = type({
  'accessPolicy?': type(
    "'BROADCASTING_ACCESS_POLICY_UNSPECIFIED' | 'ORGANIZATION' | 'PUBLIC'",
  ).describe("The policy that controls the broadcast's viewer access."),
  'viewUrl?': type('string').describe(
    'A URL that can be used to access the broadcast of the meeting. This field will be empty if broadcast is not enabled. It will be populated by the backend. Clients cannot modify the value.',
  ),
}).describe('Broadcast access information of a meeting space.')

export type BroadcastAccess = typeof BroadcastAccessSchema.infer

export const UserDisplayInfoSchema = type({
  'avatarUrl?': type('string').describe('The avatar to show for this user'),
  'displayName?': type('string').describe('The name to show for this user'),
}).describe('Resource for displaying user info')

export type UserDisplayInfo = typeof UserDisplayInfoSchema.infer

export const WhiteboardInfoSchema = type({
  'id?': type('string').describe('The Cosmo Id of the whiteboard document (Jam).'),
  'title?': type('string').describe('Title of the whiteboard document.'),
  'uri?': type('string').describe('The uri for whiteboard document.'),
}).describe(
  'Information on a whiteboard attached to an active conference. A whiteboard is a Jam document.',
)

export type WhiteboardInfo = typeof WhiteboardInfoSchema.infer

export const DocumentInfoSchema = type({
  'whiteboardInfo?': WhiteboardInfoSchema.describe('A whiteboard document.'),
}).describe('Information on a document attached to an active conference.')

export type DocumentInfo = typeof DocumentInfoSchema.infer

export const ReactionInfoSchema = type({
  'emoji?': type('string').describe('Unicode string representing a single emoji.'),
}).describe('Contains information about an emoji reaction.')

export type ReactionInfo = typeof ReactionInfoSchema.infer

export const BroadcastStatsSchema = type({
  'estimatedViewerCount?': type('string').describe('Estimated concurrent viewer count.'),
}).describe('Statistics of the broadcast session.')

export type BroadcastStats = typeof BroadcastStatsSchema.infer

export const LanguageConfigSchema = type({
  'spokenLanguages?': type('string[]').describe('The spoken language(s) in BCP47 language code.'),
}).describe('The language configuration for the session.')

export type LanguageConfig = typeof LanguageConfigSchema.infer

export const SessionStateInfoSchema = type({
  'ackInfo?': AckInfoSchema.describe('Output only. The ack info of the session.'),
  'languageConfig?': LanguageConfigSchema.describe(
    "Immutable. The language configuration used by this session. When empty, captions will be disabled. It's a required field for transcription sessions.",
  ),
  'lastActorDeviceId?': type('string').describe(
    'Output only. The device id of the actor is set if the current state is a result of a user action, is empty otherwise.',
  ),
  'maxEndTime?': type('string').describe(
    'Output only. The max end time of the session, at this time the session will be force stopped/terminated. Clients are expected to use this timestamp to warn users about the force stop.',
  ),
  'sessionState?': type("'SESSION_STATE_UNSPECIFIED' | 'STARTING' | 'ACTIVE' | 'STOPPED'").describe(
    'State of the session.',
  ),
  'sessionStopReason?': type(
    "'SESSION_STOP_REASON_UNSPECIFIED' | 'USER_ACTION' | 'STOPPED_INITIALIZATION_FAILED' | 'STOPPED_TOO_LONG' | 'STOPPED_ALL_DEVICES_LEFT' | 'STOPPED_INTERNAL_FAILURES' | 'STOPPED_YOU_TUBE_LIVE_EVENT_ENDED'",
  ).describe('Output only. The reason the session was transitioned to STOPPED state.'),
}).describe(
  'Information about the state of a (recording, broadcast, transcription...) session in a conference.',
)

export type SessionStateInfo = typeof SessionStateInfoSchema.infer

export const BroadcastSessionInfoSchema = type({
  'broadcastSessionId?': type('string').describe(
    'A unique server-generated ID for the broadcast session.',
  ),
  'broadcastStats?': BroadcastStatsSchema.describe(
    "Output only. Current broadcast session's statistics.",
  ),
  'ingestionId?': type('string').describe('Input only. Deprecated field, should not be used.'),
  'sessionStateInfo?': SessionStateInfoSchema.describe("Broadcast session's state information."),
}).describe('Information about a broadcast session.')

export type BroadcastSessionInfo = typeof BroadcastSessionInfoSchema.infer

export const CoActivitySchema = type({
  'activityTitle?': type('string').describe(
    'The title of the activity in this co-activity session. For example, this might be the title of the video being co-watched, or the name of the round of a game being co-played.',
  ),
  'coActivityApp?': type(
    "'CO_ACTIVITY_APP_UNSPECIFIED' | 'CO_ACTIVITY_APP_YOU_TUBE_MAIN' | 'CO_ACTIVITY_APP_SPOTIFY' | 'CO_ACTIVITY_APP_UNO' | 'CO_ACTIVITY_APP_HEADSUP' | 'CO_ACTIVITY_APP_KAHOOT' | 'CO_ACTIVITY_APP_GQUEUES' | 'CO_ACTIVITY_APP_YOU_TUBE_MUSIC' | 'CO_ACTIVITY_APP_SAMSUNG_NOTES' | 'CO_ACTIVITY_APP_HAPPY_AARDVARK'",
  ).describe('Identifies the app handling this co-activity.'),
}).describe('Metadata about a co-activity session.')

export type CoActivity = typeof CoActivitySchema.infer

export const CollaborationSchema = type({
  'attachmentId?': type('string').describe('The attachment being collaborated on.'),
  'initiator?': UserDisplayInfoSchema.describe(
    'Display info of the user who initiated the collaboration session.',
  ),
  'uri?': type('string').describe('The uri of the artifact being collaborated on.'),
}).describe('Information about a collaboration session.')

export type Collaboration = typeof CollaborationSchema.infer

export const CseInfoSchema = type({
  'cseDomain?': type('string').describe(
    'CSE domain name claimed by the meeting owner\'s company. This field is expected to be used for display purposes only, i.e., "Extra encryption added by $cse_domain". It can differ from the `cse_domain` as defined elsewhere on the User, in the case of cross-domain meetings.',
  ),
  'wrappedKey?': type('string').describe('The wrapped CSE key used by this conference.'),
}).describe('Information needed for Client-side Encryption.')

export type CseInfo = typeof CseInfoSchema.infer

export const PaygateInfoSchema = type({
  'callEndingSoonWarningTime?': type('string').describe(
    'Time when client should show message that the call is ending soon.',
  ),
  'callEndingTime?': type('string').describe(
    'Time when the call will end if the user does not upgrade (after in-call upgrade support check has been implemented).',
  ),
  'showUpgradePromos?': type('boolean').describe(
    'This boolean is used by clients to decide whether the user should be shown promos to upgrade.',
  ),
}).describe(
  'Information provided to clients so that they can show upgrade promos and warnings on call ending early (for non-paying users).',
)

export type PaygateInfo = typeof PaygateInfoSchema.infer

export const PresenterSchema = type({
  'byDeviceId?': type('string').describe(
    'The device resource name of the device which requested the current presenter to be set. This field can not be modified by clients.',
  ),
  'copresenterDeviceIds?': type('string[]').describe(
    'The device resource names of other devices which can control the current presentation.',
  ),
  'presenterDeviceId?': type('string').describe(
    'The device resource name of the currently presenting device.',
  ),
}).describe(
  'Presenter contains information about which device is currently presenting as well as which device requested the presenter to be set.',
)

export type Presenter = typeof PresenterSchema.infer

export const RecordingEventSchema = type({
  'deviceId?': type('string').describe(
    'The initiator of the latest event of the recording. It will be set for all user events (`type` is 100-199) and unset for all server events (`type` is 200-299).',
  ),
  'type?': type(
    "'RECORDING_EVENT_UNSPECIFIED' | 'USER_ACTION' | 'STARTED_BY_USER' | 'STOPPED_BY_USER' | 'CANCELLED_BY_USER' | 'CANCELLED_INITIALIZATION_FAILED' | 'CANCELLED_INITIATOR_LEFT' | 'ACTIVE_ABOUT_TO_STOP_TOO_LONG' | 'STOPPED_TOO_LONG' | 'STOPPED_ALL_DEVICES_LEFT' | 'STOPPED_INTERNAL_FAILURES'",
  ).describe('The type of event.'),
}).describe('A recording event is something that happens to the recording in a conference.')

export type RecordingEvent = typeof RecordingEventSchema.infer

export const RecordingInfoSchema = type({
  'latestRecordingEvent?': RecordingEventSchema.describe(
    'The latest recording event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set if there is or was an active recording, which means there can be latest event when recording is INACTIVE.',
  ),
  'ownerDisplayName?': type('string').describe(
    'The display name of the owner of the recording output. Email notifications about uploaded recordings will also be sent to this owner.',
  ),
  'producerDeviceId?': type('string').describe(
    'The device resource name of the producer device for the currently active recording. Note that, after the producer drops/leaves the conference, this field will be cleaned up by the server after a delay.',
  ),
  'recordingApplicationType?': type(
    "'RECORDING_APPLICATION_TYPE_UNSPECIFIED' | 'RECORDING' | 'GLIVE_STREAM' | 'BROADCAST'",
  ).describe(
    'The application type of the current active recording. `RECORDING_APPLICATION_TYPE_UNSPECIFIED` if `recording_status` is inactive.',
  ),
  'recordingId?': type('string').describe(
    'An identifier for the current recording, if any. This is returned whenever recording_status is either `RECORDING_STARTING` or `RECORDING_STARTED`.',
  ),
  'recordingStatus?': type(
    "'RECORDING_UNSPECIFIED' | 'RECORDING_INACTIVE' | 'RECORDING_STARTING' | 'RECORDING_STARTED'",
  ).describe(
    'The current status of the recording. This can be used by clients to show a recording dot or similar to indicated to the user that a recording is taking place.',
  ),
}).describe(
  'This message is deprecated, please use RecordingSessionInfo instead. Information about recording in the current conference.',
)

export type RecordingInfo = typeof RecordingInfoSchema.infer

export const RecordingSessionInfoSchema = type({
  'ownerEmail?': type('string').describe('Input only. Deprecated field, should not be used.'),
  'recordingSessionId?': type('string').describe(
    'A unique server-generated ID for the recording session.',
  ),
  'sessionStateInfo?': SessionStateInfoSchema.describe("Recording session's state information."),
}).describe('Information about a recording session.')

export type RecordingSessionInfo = typeof RecordingSessionInfoSchema.infer

export const CallSettingsSchema = type({
  'accessLock?': type('boolean').describe(
    'Indicates whether the access lock is currently on or off.',
  ),
  'accessType?': type(
    "'ACCESS_TYPE_UNSPECIFIED' | 'ACCESS_TYPE_OPEN' | 'ACCESS_TYPE_TRUSTED' | 'ACCESS_TYPE_RESTRICTED' | 'ACCESS_TYPE_CLOSED'",
  ).describe('The current access type of the conference.'),
  'allowJoiningBeforeHost?': type('boolean').describe(
    'Whether users can join this conference before a host (Host or Cohost).',
  ),
  'attendanceReportEnabled?': type('boolean').describe(
    'Indicates whether the attendance report is currently enabled or disabled.',
  ),
  'audioLock?': type('boolean').describe(
    'Indicates whether the audio lock is currently on or off.',
  ),
  'chatLock?': type('boolean').describe('Indicates whether the chat lock is currently on or off.'),
  'cseEnabled?': type('boolean').describe(
    'Whether Client-side Encryption is enabled for this conference.',
  ),
  'moderationEnabled?': type('boolean').describe(
    'Indicates whether moderation is currently on or off.',
  ),
  'presentLock?': type('boolean').describe(
    'Indicates whether the present lock is currently on or off.',
  ),
  'reactionsLock?': type('boolean').describe(
    'Indicates whether the reactions lock is currently on or off.',
  ),
  'videoLock?': type('boolean').describe(
    'Indicates whether the video lock is currently on or off.',
  ),
}).describe('Effective settings of the ongoing conference.')

export type CallSettings = typeof CallSettingsSchema.infer

export const SessionEventSchema = type({
  'deviceId?': type('string').describe(
    'The initiator of the latest event of the streaming session. It will be set for all user events (`type` is 100-199) and unset for all server events(`type` is 200-299).',
  ),
  'type?': type(
    "'EVENT_UNSPECIFIED' | 'STARTED_BY_USER' | 'STOPPED_BY_USER' | 'CANCELLED_BY_USER' | 'CANCELLED_INITIALIZATION_FAILED' | 'CANCELLED_INITIATOR_LEFT' | 'ACTIVE_ABOUT_TO_STOP_TOO_LONG' | 'STOPPED_TOO_LONG' | 'STOPPED_ALL_DEVICES_LEFT' | 'STOPPED_INTERNAL_FAILURES'",
  ).describe('The type of event.'),
}).describe('A session event is something that happens to the streaming session in a conference.')

export type SessionEvent = typeof SessionEventSchema.infer

export const StreamViewerStatsSchema = type({
  'estimatedViewerCount?': type('string').describe('The estimate of the current viewer count.'),
}).describe('Information about viewers of the stream.')

export type StreamViewerStats = typeof StreamViewerStatsSchema.infer

export const StreamingSessionInfoSchema = type({
  'applicationType?': type(
    "'RECORDING_APPLICATION_TYPE_UNSPECIFIED' | 'RECORDING' | 'GLIVE_STREAM' | 'BROADCAST'",
  ).describe('The application type of the current streaming session.'),
  'latestSessionEvent?': SessionEventSchema.describe(
    'The latest streaming session event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set to a valid event and consistent with the status. It can be set when current session is inactive to indicate latest event that makes current session to become inactive.',
  ),
  'ownerDisplayName?': type('string').describe(
    "The display name of the owner of the recording output. It's only set when there will be uploaded recordings. Currently, it's only set when application type is RECORDING or GLIVE_STREAM.",
  ),
  'sessionId?': type('string').describe(
    'This is the REST name and unique identifier of this streaming session and has the form `spaces//recordings/` This is returned whenever status is either `STARTING` or `STARTED`.',
  ),
  'status?': type("'STATUS_UNSPECIFIED' | 'INACTIVE' | 'STARTING' | 'LIVE'").describe(
    'The current status of this streaming session. This can be used by clients to show session status indicator and/or notification.',
  ),
  'trainingEnabled?': type('boolean').describe(
    'When true, this recording may be used for training new transcription models.',
  ),
  'viewerAccessPolicy?': type(
    "'BROADCASTING_ACCESS_POLICY_UNSPECIFIED' | 'ORGANIZATION' | 'PUBLIC'",
  ).describe(
    'The policy that controls who can view the broadcast. This setting applies for broadcast session.',
  ),
  'viewerStats?': StreamViewerStatsSchema.describe(
    'Contains information about viewers of the livestream. It is only set when application type is BROADCAST.',
  ),
}).describe('Information about a streaming session in conference.')

export type StreamingSessionInfo = typeof StreamingSessionInfoSchema.infer

export const TranscriptionSessionInfoSchema = type({
  'sessionStateInfo?': SessionStateInfoSchema.describe(
    "Transcription session's state information.",
  ),
  'transcriptionSessionId?': type('string').describe(
    'A unique server-generated ID for the transcription session.',
  ),
}).describe('Information about a transcription session.')

export type TranscriptionSessionInfo = typeof TranscriptionSessionInfoSchema.infer

export const YouTubeBroadcastStatsSchema = type({
  'estimatedViewerCount?': type('string').describe('Estimated concurrent viewer count.'),
}).describe('Statistics of the YouTube broadcast session.')

export type YouTubeBroadcastStats = typeof YouTubeBroadcastStatsSchema.infer

export const YouTubeLiveBroadcastEventSchema = type({
  'brandAccountGaiaId?': type('string').describe(
    'Input only. If the channel_id is for a YouTube Channel owned by a Brand Account, client is required to populate this field with the obfuscated gaia id of the Brand account when starting the broadcast.',
  ),
  'broadcastId?': type('string').describe(
    'Input only. The broadcast id, used to control the lifecycle of the event on YouTube',
  ),
  'channelId?': type('string').describe('YouTube Channel associated with the broadcast.'),
  'viewUrl?': type('string').describe(
    'Output only. A URL that can be used to watch the meeting broadcast. Will be populated by the backend.',
  ),
}).describe('Information about the broadcast to YouTube.')

export type YouTubeLiveBroadcastEvent = typeof YouTubeLiveBroadcastEventSchema.infer

export const YouTubeBroadcastSessionInfoSchema = type({
  'broadcastStats?': YouTubeBroadcastStatsSchema.describe(
    "Current broadcast session's statistics.",
  ),
  'sessionStateInfo?': SessionStateInfoSchema.describe(
    "YouTube broadcast session's state information.",
  ),
  'youTubeBroadcastSessionId?': type('string').describe(
    'A unique server-generated ID for the broadcast session.',
  ),
  'youTubeLiveBroadcastEvent?': YouTubeLiveBroadcastEventSchema.describe(
    'The YouTube Live broadcast event that is being streamed to.',
  ),
}).describe('Information about a YouTube broadcast session.')

export type YouTubeBroadcastSessionInfo = typeof YouTubeBroadcastSessionInfoSchema.infer

export const CallInfoSchema = type({
  'abuseReportingConfig?': AbuseReportingConfigSchema.describe(
    'Abuse reporting configuration for the ongoing conference.',
  ),
  'artifactOwner?': UserDisplayInfoSchema.describe(
    'Output only. Display name of the owner of artifacts generated in this conference. The expected use of this in clients is to present info like "This recording will be sent to John Doe\'s Drive". This field can be empty if preferred display name determination fails for any reason.',
  ),
  'attachedDocuments?': type(DocumentInfoSchema)
    .array()
    .describe('Output only. Documents attached to an ongoing conference.'),
  'availableAccessTypes?': type(
    "'ACCESS_TYPE_UNSPECIFIED' | 'ACCESS_TYPE_OPEN' | 'ACCESS_TYPE_TRUSTED' | 'ACCESS_TYPE_RESTRICTED' | 'ACCESS_TYPE_CLOSED'",
  )
    .array()
    .describe('List of available access types of the conference.'),
  'availableReactions?': type(ReactionInfoSchema)
    .array()
    .describe(
      'Output only. The set of reactions that clients are allowed to send and can expect to receive. Note that a device in the conference should have the MAY_SEND_REACTIONS privilege to be able to send reactions.',
    ),
  'broadcastSessionInfo?': BroadcastSessionInfoSchema.describe(
    'Information about active broadcast session in the ongoing conference.',
  ),
  'calendarEventId?': type('string').describe(
    'Output only. The calendar event ID of a Google Calendar event that the meeting space is associated with. If the meeting space is not associated with an event in Google Calendar, this field is empty. For recurring events, it refers to the recurring instance associated with the current call, as determined by the server.',
  ),
  'coActivity?': CoActivitySchema.describe(
    'The current co-activity session, or unset if there is none in progress. A co-activity session can be initiated by devices in JOINED state . Initiator of the co-activity is expected to populate this field to start the session. Once clients detect that the co-activity has finished, any JOINED device can clear this field to end the co-activity session. In the case of switching activities, the initiator of the new activity merely needs to override this with the new co-activity data, and all connected clients are expected to handle the transition gracefully.',
  ),
  'collaboration?': CollaborationSchema.describe(
    'The current collaboration session, or unset if no collaboration is in progress.',
  ),
  'cseInfo?': CseInfoSchema.describe('CSE information for the ongoing conference.'),
  'maxJoinedDevices?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Output only. The maximum number of devices that may be in the joined state simultaneously in this conference. This can be used by clients to guess whether it will be possible to join, but the only way to know is to try to join. It can also be used to inform users about the limit that is in effect. This limit is normally set when the conference is created and not changed during the lifetime of the conference. But there are some cases where it may change, so clients should be aware that the information may be stale.',
  ),
  'organizationName?': type('string').describe(
    'Output only. The name or description of the organization or domain that the organizer belongs to. The expected use of this in clients is to present messages like "John Doe (outside of Google.com) is trying to join this call", where "Google.com" is the organization name. The field will be empty if the organization name could not be determined, possibly because of a backend error.',
  ),
  'paygateInfo?': PaygateInfoSchema.describe('Paygate information to clients.'),
  'presenter?': PresenterSchema.describe(
    'The current presenter in the call, or unset if there is no current presenter. Clients can set this to change the presenter.',
  ),
  'recordingInfo?': RecordingInfoSchema.describe(
    'Deprecated, use RecordingSessionInfo instead. Info about recording for this conference. This will always be set in server responses, with a valid recording status. This is superseded by streaming_sessions field, which contains the same information about this recording as well as additional information about other application type at the same time. This will be deprecated and removed at some point.',
  ),
  'recordingSessionInfo?': RecordingSessionInfoSchema.describe(
    'Information about active recording session in the ongoing conference.',
  ),
  'settings?': CallSettingsSchema.describe('Settings of the ongoing conference.'),
  'streamingSessions?': type(StreamingSessionInfoSchema)
    .array()
    .describe(
      "Output only. Info about streaming sessions (recording or broadcast) for this conference. This should contain all active sessions. Currently, it's guaranteed to have at most one recording and at most one broadcast (at most two sessions in total). For each application type (recording or broadcast), latest inactive session is included if there's no active one.",
    ),
  'transcriptionSessionInfo?': TranscriptionSessionInfoSchema.describe(
    'Information about active transcription session in the ongoing conference.',
  ),
  'viewerCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of devices viewing the conference - MeetingDevices that are in VIEWER role and JOINED state in the conference.',
  ),
  'youTubeBroadcastSessionInfos?': type(YouTubeBroadcastSessionInfoSchema)
    .array()
    .describe('Information about active YouTube broadcast sessions in the ongoing conference.'),
}).describe('Contains information regarding an ongoing conference (aka call) for a meeting space.')

export type CallInfo = typeof CallInfoSchema.infer

export const GatewayAccessSchema = type({
  'enabled?': type('boolean').describe(
    'Whether third-party gateway accesses are enabled for this meeting space. If enabled, the actual access code can be retrieved by calling the GetGatewayAccess RPC method.',
  ),
}).describe('Details on the third-party interoperability settings for the meeting space.')

export type GatewayAccess = typeof GatewayAccessSchema.infer

export const GatewaySipAccessSchema = type({
  'sipAccessCode?': type('string').describe(
    'Permanent numeric code for manual entry on specially configured devices, currently the same as the PSTN "Universal pin".',
  ),
  'uri?': type('string').describe(
    'The SIP URI the conference can be reached through. The string is on one of the formats: "sip:@" "sips:@" where currently is the 13-digit universal pin (with the future option to support using a Meet meeting code as well), and is a valid address to be resolved using a DNS SRV lookup, or a dotted quad.',
  ),
}).describe('Details how to join the conference via a SIP gateway.')

export type GatewaySipAccess = typeof GatewaySipAccessSchema.infer

export const PhoneAccessSchema = type({
  'formattedPhoneNumber?': type('string').describe(
    "The phone number to dial for this meeting space in INTERNATIONAL format. Full phone number with a leading '+' character and whitespace separations.",
  ),
  'languageCode?': type('string').describe(
    'The BCP 47/LDML language code for the language associated with this phone access. To be parsed by the i18n LanguageCode utility. Examples: "es-419" for Latin American Spanish, "fr-CA" for Canadian French.',
  ),
  'phoneNumber?': type('string').describe(
    "The phone number to dial for this meeting space in E.164 format. Full phone number with a leading '+' character.",
  ),
  'pin?': type('string').describe(
    'The PIN that users must enter after dialing the given number. The PIN consists of only decimal digits and the length may vary.',
  ),
  'regionCode?': type('string').describe(
    'The CLDR/ISO 3166 region code for the country associated with this phone access. To be parsed by the i18n RegionCode utility. Example: "SE" for Sweden.',
  ),
}).describe(
  'Phone access contains information required to dial into a conference using a regional phone number and a PIN that is specific to that phone number.',
)

export type PhoneAccess = typeof PhoneAccessSchema.infer

export const SettingsSchema = type({
  'accessLock?': type('boolean').describe(
    'The access lock of the meeting space that lets hosts control who can join the meeting.',
  ),
  'accessType?': type(
    "'ACCESS_TYPE_UNSPECIFIED' | 'ACCESS_TYPE_OPEN' | 'ACCESS_TYPE_TRUSTED' | 'ACCESS_TYPE_RESTRICTED' | 'ACCESS_TYPE_CLOSED'",
  ).describe('The access type of the meeting space.'),
  'allowJoiningBeforeHost?': type('boolean').describe(
    'Whether users can join before host in the conferences of this meeting space.',
  ),
  'attendanceReportEnabled?': type('boolean').describe(
    'Whether attendance report is enabled for the meeting space.',
  ),
  'chatLock?': type('boolean').describe(
    'The chat lock of the meeting space that lets owner control whether the participants can send chat messages.',
  ),
  'cohostArtifactSharingEnabled?': type('boolean').describe(
    'Whether meeting artifacts will be shared with cohosts.',
  ),
  'cseEnabled?': type('boolean').describe(
    'Whether Client-side Encryption is enabled for the meeting space.',
  ),
  'defaultAsViewer?': type('boolean').describe('Whether the default role is viewer or not.'),
  'moderationEnabled?': type('boolean').describe(
    'Indicates whether the meeting space is moderated.',
  ),
  'presentLock?': type('boolean').describe(
    'The present lock of the meeting space that lets owner control whether the participants can present their screen.',
  ),
  'reactionsLock?': type('boolean').describe(
    'The reactions lock of the meeting space that lets owner control whether the participants can send reactions.',
  ),
}).describe(
  'Settings of a meeting space that can be edited by users with corresponding manage privilege. These settings are always populated in responses.',
)

export type Settings = typeof SettingsSchema.infer

export const UniversalPhoneAccessSchema = type({
  'pin?': type('string').describe(
    'The PIN that users must enter after dialing a universal number. The pin consists of only decimal digits and the length may vary, though it generally is longer than a PhoneAccess.pin.',
  ),
  'pstnInfoUrl?': type('string').describe(
    'This field has the same contents as the MeetingSpace.more_join_url field, and is included for compatibility reasons. Clients should use the other field instead. This field is deprecated and will be removed.',
  ),
}).describe(
  'Universal phone access contains information required to dial into a conference using one of a static list of phone numbers and a universal PIN. The phone number list is distributed separately.',
)

export type UniversalPhoneAccess = typeof UniversalPhoneAccessSchema.infer

export const MeetingSpaceSchema = type({
  'acceptedNumberClass?': type("'NUMBER_CLASS_UNSPECIFIED' | 'LOW_COST' | 'HIGH_COST' | 'LEGACY'")
    .array()
    .describe(
      'Which number classes are accepted by this meeting at the moment? When there is no ongoing conference, this field may change independent of the version number of the MeetingSpace. When a conference starts, this field will be locked to the value at that time, and then will be unlocked again at the end of the conference.',
    ),
  'broadcastAccess?': BroadcastAccessSchema.describe(
    'Broadcast access information for this meeting space.',
  ),
  'callInfo?': CallInfoSchema.describe(
    'Information relevant to an ongoing conference. This field will be set in responses if the client requesting the meeting space has a device in one of the JOINED, HIDDEN, or MISSING_PREREQUISITES states. The field will also be set without a created device if the client requesting the meeting space is eligible to directly create a device in the JOINED state without knocking, eg a same-domain joiner. Can also only be updated by clients with a device in the JOINED state.',
  ),
  'gatewayAccess?': GatewayAccessSchema.describe(
    'The interop gateway access information for the meeting space. A gateway access can be used when joining conferences from non-Google equipment through an interop gateway.',
  ),
  'gatewaySipAccess?': type(GatewaySipAccessSchema)
    .array()
    .describe('The SIP based access methods that can be used to join the conference.'),
  'meetingAlias?': type('string').describe(
    'An optional alias for the meeting space. The alias can in some cases be resolved to the meeting space, similar to the meeting code. The limitation is that the user needs to be in the same meeting domain as the meeting space.',
  ),
  'meetingCode?': type('string').describe(
    'A meeting code is a globally unique code which points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
  ),
  'meetingSpaceId?': type('string').describe(
    'A unique server-generated ID for the meeting space. This is the resource name of the meeting space resource and has the form `spaces/`, where is a sequence of characters in the [base64url set](https://tools.ietf.org/html/rfc4648#section-5), without any `=` characters.',
  ),
  'meetingUrl?': type('string').describe(
    'A URL to identify and access the meeting space. Output only.',
  ),
  'moreJoinUrl?': type('string').describe(
    'Output only. A URL that clients (e.g. Calendar) can use to show the web page with all join methods available for this meeting space. This link is also used in iOS universal links and Android intents, used for opening the "More ways to join" view in the Meet mobile apps. Example: https://tel.meet/mee-ting-cod?pin=1234567891011 Here, "pin" is the universal phone PIN. We include it explicitly to better support the offline case on the mobile. This is set when the meeting space has either a universal PIN or an interop PIN and clients who can show a "more ways to join" button should show it whenever this field is set.',
  ),
  'phoneAccess?': type(PhoneAccessSchema)
    .array()
    .describe('All regional phone access methods for this meeting space. Can be empty.'),
  'settings?': SettingsSchema.describe('Settings of the meeting space.'),
  'universalPhoneAccess?': UniversalPhoneAccessSchema.describe(
    'A universal phone access method for this meeting space. Can be unset.',
  ),
}).describe(
  ' A meeting space is a persistent object that is the context for one or more calls. The meeting space is what makes users find each other when they want to meet and to find shared resources. With two exceptions, all the fields in the meeting space resource are visible publicly to any client, even anonymous users. The exceptions are that * The call_info field is only visible to clients that have a device (as indicated by the meeting token) in the JOINED or HIDDEN state. * The meeting_alias field will only be set for users who are in the same domain as the meeting space. The meeting space resource (outside call_info) should only contain information necessary to join a call in the meeting space, and not any other metadata about the meeting space, such as what organization it belongs to or things related to ongoing calls.',
)

export type MeetingSpace = typeof MeetingSpaceSchema.infer

export const VideoCallMetadataSchema = type({
  'meetingSpace?': MeetingSpaceSchema.describe('Thor meeting space.'),
  'shouldNotRender?': type('boolean').describe(
    'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
  ),
  'wasCreatedInCurrentGroup?': type('boolean').describe(
    'Whether this meeting space was created via Dynamite in this Dynamite group.',
  ),
})

export type VideoCallMetadata = typeof VideoCallMetadataSchema.infer

export const YoutubeMetadataSchema = type({
  'id?': type('string').describe('YouTube resource ID of the artifact.'),
  'shouldNotRender?': type('boolean').describe(
    'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
  ),
  'startTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'YouTube query parameter for timestamp. YouTube specific flag that allows users to embed time token when sharing a link. This property contains parsed time token in seconds.',
  ),
}).describe('Annotation metadata for YouTube artifact.')

export type YoutubeMetadata = typeof YoutubeMetadataSchema.infer

export const AnnotationSchema = type({
  'babelPlaceholderMetadata?': BabelPlaceholderMetadataSchema,
  'cardCapabilityMetadata?': CardCapabilityMetadataSchema.describe(
    'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
  ),
  'chipRenderType?': type(
    "'CHIP_RENDER_TYPE_UNSPECIFIED' | 'RENDER' | 'RENDER_IF_POSSIBLE' | 'DO_NOT_RENDER'",
  ).describe(
    'Whether the annotation should be rendered as a preview chip. If this is missing or unspecified, fallback to should_not_render on the metadata.',
  ),
  'componentSearchInfo?': AppsDynamiteSharedMessageComponentSearchInfoSchema.describe(
    'Contains additional metadata that further enhances the annotation when it is returned as part of search response. For example, this can be used to define how the annotation matches the search. Information can be used to highlight in rendering search results. The following are the different annotation text fields that can be highlighted by this field: 1. DriveMetadata.title 2. UploadMetadata.content_name 3. GsuiteIntegrationMetadata.TasksMessageIntegrationRenderData.title 4. GsuiteIntegrationMetadata.CalendarEventAnnotationData.title',
  ),
  'consentedAppUnfurlMetadata?': ConsentedAppUnfurlMetadataSchema,
  'customEmojiMetadata?': CustomEmojiMetadataSchema,
  'dataLossPreventionMetadata?': DataLossPreventionMetadataSchema,
  'driveMetadata?': DriveMetadataSchema.describe('Chip annotations'),
  'formatMetadata?': FormatMetadataSchema,
  'groupRetentionSettingsUpdated?': GroupRetentionSettingsUpdatedMetaDataSchema,
  'gsuiteIntegrationMetadata?': GsuiteIntegrationMetadataSchema.describe(
    'Metadata for 1P integrations like tasks, calendar. These are supported only through integration server as 1P integrations use the integration API (which in turn uses backend API with special permissions) to post messages. Clients should never set this. LINT.IfChange',
  ),
  'incomingWebhookChangedMetadata?': IncomingWebhookChangedMetadataSchema,
  'inlineRenderFormat?': type("'INLINE_RENDER_FORMAT_UNSPECIFIED' | 'SMART_CHIP'").describe(
    'The inline render format of this annotation. go/drive-smart-chips-chat-v2.',
  ),
  'integrationConfigUpdated?': IntegrationConfigUpdatedMetadataSchema.describe(
    'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
  ),
  'interactionData?': InteractionDataSchema.describe(
    'Additional interaction data for this annotation.',
  ),
  'length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Length of the text_body substring beginning from start_index the Annotation corresponds to.',
  ),
  'localId?': type('string').describe(
    "* A client-assigned ID for this annotation. This is helpful in matching the back-filled annotations to the original annotations on client side, without having to re-parse the message. There is no guarantee an annotation has a local_id, it's a purely client used and controlled field with no guarantee of uniqueness.",
  ),
  'membershipChanged?': MembershipChangedMetadataSchema.describe(
    'Metadata for system messages. Clients should never set this. LINT.IfChange',
  ),
  'readReceiptsSettingsMetadata?': ReadReceiptsSettingsUpdatedMetadataSchema,
  'requiredMessageFeaturesMetadata?': RequiredMessageFeaturesMetadataSchema.describe(
    'Metadata that defines all of the required features that must be rendered in the message. Clients can use this to see whether they support the entire message, or show a fallback chip otherwise. See go/message-quoting-client-to-server for details. LINT.ThenChange( //depot/google3/java/com/google/apps/dynamite/v1/allshared/parser/AnnotationSanitizer.java, //depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java, //depot/google3/java/com/google/caribou/eli/mediation/chat/AnnotationConverter.java )',
  ),
  'roomUpdated?': RoomUpdatedMetadataSchema,
  'serverInvalidated?': type('boolean').describe(
    'Whether or not the annotation is invalidated by the server. Example of situations for invalidation include: when the URL is malformed, or when Drive item ID is rejected by Drive Service.',
  ),
  'slashCommandMetadata?': SlashCommandMetadataSchema,
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Start index (0-indexed) of the Message text the Annotation corresponds to, inclusive.',
  ),
  'type?': type
    .enumerated(
      'TYPE_UNSPECIFIED',
      'URL',
      'DRIVE_FILE',
      'DRIVE_DOC',
      'DRIVE_SHEET',
      'DRIVE_SLIDE',
      'DRIVE_FORM',
      'USER_MENTION',
      'SLASH_COMMAND',
      'CONSENTED_APP_UNFURL',
      'VIDEO',
      'FORMAT_DATA',
      'IMAGE',
      'PDF',
      'VIDEO_CALL',
      'UPLOAD_METADATA',
      'GSUITE_INTEGRATION',
      'CUSTOM_EMOJI',
      'CARD_CAPABILITY',
      'DATA_LOSS_PREVENTION',
      'REQUIRED_MESSAGE_FEATURES_METADATA',
      'MEMBERSHIP_CHANGED',
      'ROOM_UPDATED',
      'GROUP_RETENTION_SETTINGS_UPDATED',
      'BABEL_PLACEHOLDER',
      'READ_RECEIPTS_SETTINGS_UPDATED',
      'INCOMING_WEBHOOK_CHANGED',
      'INTEGRATION_CONFIG_UPDATED',
      'INVITATION',
    )
    .describe('Type of the Annotation.'),
  'uniqueId?': type('string').describe(
    '* A unique server-assigned ID for this annotation. This is helpful in matching annotation objects when fetched from service. All uploads should have a unique_id after the message they are attached to is successfully sent. Url annotations that originally were uploads (i.e. policy violations) will have a unique_id after the message they are attached to is successfully sent. No other url annotations should have a unique_id. All drive annotations should have a unique_id after the message they are attached to is successfully sent.',
  ),
  'uploadMetadata?': UploadMetadataSchema,
  'urlMetadata?': UrlMetadataSchema,
  'userMentionMetadata?': UserMentionMetadataSchema.describe(
    'Metadata that clients can set for annotations. LINT.IfChange In-text annotations',
  ),
  'videoCallMetadata?': VideoCallMetadataSchema,
  'youtubeMetadata?': YoutubeMetadataSchema,
}).describe(
  'NOTE WHEN ADDING NEW PROTO FIELDS: Be sure to add datapol annotations to new fields with potential PII, so they get scrubbed when logging protos for errors. NEXT TAG: 32',
)

export type Annotation = typeof AnnotationSchema.infer

export const AppsDynamiteSharedAppProfileSchema = type({
  'avatarEmoji?': type('string').describe('Displayed user avatar emoji.'),
  'avatarUrl?': type('string').describe('Displayed user avatar url.'),
  'name?': type('string').describe('Displayed user name.'),
}).describe('Optional field for apps overriding display info')

export type AppsDynamiteSharedAppProfile = typeof AppsDynamiteSharedAppProfileSchema.infer

export const AppsDynamiteSharedEmojiSchema = type({
  'customEmoji?': AppsDynamiteSharedCustomEmojiSchema.describe('A custom emoji.'),
  'unicode?': type('string').describe('A basic emoji represented by a unicode string.'),
})

export type AppsDynamiteSharedEmoji = typeof AppsDynamiteSharedEmojiSchema.infer

export const AppsDynamiteSharedAvatarInfoSchema = type({ 'emoji?': AppsDynamiteSharedEmojiSchema })

export type AppsDynamiteSharedAvatarInfo = typeof AppsDynamiteSharedAvatarInfoSchema.infer

export const AppsDynamiteSharedCardClickSuggestionSchema = type({
  'actionId?': type('string').describe(
    'Identify the button/action that created the suggestion. A simple example would be a card button within the stream, or the id which can identify a specific suggestion.',
  ),
  'suggestionMessageId?': MessageIdSchema.describe(
    'The message_id for the message that was posted by the app/bot.',
  ),
}).describe('Card click which identifies one suggestion provided by the app/bot.')

export type AppsDynamiteSharedCardClickSuggestion =
  typeof AppsDynamiteSharedCardClickSuggestionSchema.infer

export const AppsDynamiteSharedContentReportTypeSchema = type({
  'systemViolation?': type(
    "'VIOLATION_UNSPECIFIED' | 'HARASSMENT' | 'DISCRIMINATION' | 'EXPLICIT_CONTENT' | 'SPAM' | 'CONFIDENTIAL_INFORMATION' | 'SENSITIVE_INFORMATION' | 'FRAUD' | 'MALWARE' | 'ILLEGAL_ACTIVITIES' | 'OTHER'",
  ).describe('Required. Google-defined system violation, covering the most common violations.'),
}).describe('Denotes a type of content report a user can send.')

export type AppsDynamiteSharedContentReportType =
  typeof AppsDynamiteSharedContentReportTypeSchema.infer

export const AppsDynamiteSharedTasksMessageIntegrationPayloadSchema = type({}).describe(
  'A payload containing Tasks metadata for rendering a live card. Currently not used by the Tasks integration.',
)

export type AppsDynamiteSharedTasksMessageIntegrationPayload =
  typeof AppsDynamiteSharedTasksMessageIntegrationPayloadSchema.infer

export const AppsDynamiteSharedMessageIntegrationPayloadSchema = type({
  'projectNumber?': type('string').describe(
    'Pantheon project number used to identify the calling app.',
  ),
  'tasksMessageIntegrationPayload?': AppsDynamiteSharedTasksMessageIntegrationPayloadSchema,
  'type?': type("'PAYLOAD_TYPE_UNSPECIFIED' | 'TASKS'").describe(
    "An enum indicating which 1P application's payload this is. This field is required to add 1P payload.",
  ),
}).describe('The payload(restricted to 1P applications) to be stored with a specific message.')

export type AppsDynamiteSharedMessageIntegrationPayload =
  typeof AppsDynamiteSharedMessageIntegrationPayloadSchema.infer

export const AppsDynamiteSharedOriginAppSuggestionSchema = type({
  'appId?': AppIdSchema,
  'cardClickSuggestion?': AppsDynamiteSharedCardClickSuggestionSchema,
}).describe('Stores the suggestion provided by apps/bots.')

export type AppsDynamiteSharedOriginAppSuggestion =
  typeof AppsDynamiteSharedOriginAppSuggestionSchema.infer

export const AppsDynamiteSharedReactionSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of users who have reacted.',
  ),
  'createTimestamp?': type('string').describe('When the first emoji of this type was added.'),
  'currentUserParticipated?': type('boolean').describe(
    'Whether the current user reacted using this emoji. Note: Unlike most properties of messages, this is different per-user.',
  ),
  'emoji?': AppsDynamiteSharedEmojiSchema,
})

export type AppsDynamiteSharedReaction = typeof AppsDynamiteSharedReactionSchema.infer

export const AppsDynamiteSharedSpaceInfoSchema = type({
  'avatarInfo?': AppsDynamiteSharedAvatarInfoSchema,
  'avatarUrl?': 'string',
  'description?': 'string',
  'groupId?': GroupIdSchema,
  'inviterEmail?': type('string').describe(
    'The email address of the user that invited the calling user to the room, if available. This field will only be populated for direct invites, it will be empty if the user was indirectly invited to the group.',
  ),
  'isExternal?': type('boolean').describe('Whether this is a space that enables guest access'),
  'name?': 'string',
  'numMembers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated. Use segmented_membership_counts instead which also includes other counts such as rosters.',
  ),
  'segmentedMembershipCounts?': AppsDynamiteSharedSegmentedMembershipCountsSchema.describe(
    'Member counts object with types of members and their respective counts.',
  ),
  'userMembershipState?': type(
    "'MEMBER_UNKNOWN' | 'MEMBER_INVITED' | 'MEMBER_JOINED' | 'MEMBER_NOT_A_MEMBER' | 'MEMBER_FAILED'",
  ).describe("searching user's membership state in this space"),
}).describe('Defines the representation of a single matching space.')

export type AppsDynamiteSharedSpaceInfo = typeof AppsDynamiteSharedSpaceInfoSchema.infer

export const AppsDynamiteStorageActionActionParameterSchema = type({
  'key?': type('string').describe('The name of the parameter for the action script.'),
  'value?': type('string').describe('The value of the parameter.'),
}).describe(
  'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
)

export type AppsDynamiteStorageActionActionParameter =
  typeof AppsDynamiteStorageActionActionParameterSchema.infer

export const AppsDynamiteStorageActionSchema = type({
  'function?': type('string').describe(
    'Apps Script function to invoke when the containing element is clicked/activated.',
  ),
  'interaction?': "'INTERACTION_UNSPECIFIED' | 'OPEN_DIALOG'",
  'loadIndicator?': "'SPINNER' | 'NONE'",
  'parameters?': type(AppsDynamiteStorageActionActionParameterSchema)
    .array()
    .describe('List of action parameters.'),
  'persistValues?': type('boolean').describe(
    'Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. When using [LoadIndicator.NONE](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for actions, `persist_values` = `true`is recommended, as it ensures that any changes made by the user after form or on change actions are sent to the server are not overwritten by the response. If `false`, the form values are cleared when the action is triggered. When `persist_values` is set to `false`, it is strongly recommended that the card use [LoadIndicator.SPINNER](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for all actions, as this locks the UI to ensure no changes are made by the user while the action is being processed.',
  ),
}).describe(
  'An action that describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
)

export type AppsDynamiteStorageAction = typeof AppsDynamiteStorageActionSchema.infer

export const ColorSchema = type({
  'alpha?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
    ),
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
}).describe(
  "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
)

export type Color = typeof ColorSchema.infer

export const AppsDynamiteStorageBorderStyleSchema = type({
  'cornerRadius?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The corner radius for the border.',
  ),
  'strokeColor?': ColorSchema.describe('The colors to use when the type is `BORDER_TYPE_STROKE`.'),
  'type?': type("'BORDER_TYPE_UNSPECIFIED' | 'NO_BORDER' | 'STROKE'").describe('The border type.'),
}).describe('Represents the complete border style applied to widgets.')

export type AppsDynamiteStorageBorderStyle = typeof AppsDynamiteStorageBorderStyleSchema.infer

export const AppsDynamiteStorageMaterialIconSchema = type({
  'fill?': type('boolean').describe(
    'Whether it renders a filled icon. Default value is false. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
  ),
  'grade?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol. Choose from {-25, 0, 200}. If absent, default value is 0. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
  ),
  'name?': type('string').describe(
    'The icon name defined in the [Google Material Icon](https://fonts.google.com/icons) in snake_case. e.g. "check_box". Any invalid name will be trimmed as empty string result in the icon falied to render.',
  ),
  'weight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The stroke weight of the icon. Choose from {100, 200, 300, 400, 500, 600, 700}. If absent, default value is 400. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
  ),
}).describe(
  'A [Google Font Icon](https://fonts.google.com/icons), which includes over 2500+ options. For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048) with customized weight and grade, write { "name": "check_box", "fill": true, "weight": 300, "grade": -25 }',
)

export type AppsDynamiteStorageMaterialIcon = typeof AppsDynamiteStorageMaterialIconSchema.infer

export const AppsDynamiteStorageIconSchema = type({
  'altText?': type('string').describe(
    "The description of the icon, used for accessibility. The default value is provided if you don't specify one.",
  ),
  'iconUrl?': type('string').describe('The icon specified by a URL.'),
  'imageType?': type("'SQUARE' | 'CIRCLE'").describe(
    'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a standard icon.',
  ),
  'knownIcon?': type('string').describe(
    'The icon specified by the string name of a list of known icons',
  ),
  'materialIcon?': AppsDynamiteStorageMaterialIconSchema.describe(
    'Display one of the [Google Material Icons](https://fonts.google.com/icons). For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048), use "material_icon": { "name": "check_box" }',
  ),
})

export type AppsDynamiteStorageIcon = typeof AppsDynamiteStorageIconSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema =
  type({
    'iconUrl?': type('string').describe("Link to the resource's icon."),
    'mimeType?': type('string').describe('MIME type of the content in resource_url.'),
    'resourceUrl?': 'string',
    'title?': type('string').describe('Title of the attachment.'),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema = type({
  'addonAttachments?': type(
    AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema,
  ).array(),
})

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema = type({
  'addAttendeeEmails?': type('string[]').describe(
    'A list of attendees to add to the Google Calendar event.',
  ),
})

export type AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema =
  type({
    'accessCode?': type('string').describe(
      'An access code for accessing the conference. Maximum 128 characters long.',
    ),
    'features?': type("'UNKNOWN_FEATURE' | 'TOLL' | 'TOLL_FREE'")
      .array()
      .describe(
        'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features.',
      ),
    'label?': type('string').describe(
      'The label of the entry point to display to the user. Maximum 512 characters long.',
    ),
    'meetingCode?': type('string').describe(
      'A meeting code for accessing the conference. Maximum 128 characters long.',
    ),
    'passcode?': type('string').describe(
      'A passcode for accessing the conference. Maximum 128 characters long.',
    ),
    'password?': type('string').describe(
      'A password for accessing the conference. Maximum 128 characters long.',
    ),
    'pin?': type('string').describe(
      'A PIN for accessing the conference. Maximum 128 characters long.',
    ),
    'regionCode?': type('string').describe(
      'The CLDR/ISO 3166 region code for the country associated with this entry point. Applicable only to `Type.PHONE`.',
    ),
    'type?': type("'UNKNOWN' | 'VIDEO' | 'PHONE' | 'MORE' | 'SIP'").describe(
      'The type of the entry point. Required.',
    ),
    'uri?': type('string').describe(
      'A URI for joining the conference. Supports tel: and http(s): and should be at most 1300 characters long. Required.',
    ),
  }).describe('A way to join the conference.')

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema = type({
  'authenticationUrl?': type('string').describe(
    'If the error type is `AUTHENTICATION`, the add-on can provide a URL allowing users to log in. Maximum 1300 characters long.',
  ),
  'type?': type(
    "'UNKNOWN' | 'AUTHENTICATION' | 'TEMPORARY' | 'PERMANENT' | 'PERMISSION_DENIED' | 'CONFERENCE_SOLUTION_FORBIDDEN'",
  ).describe('The type of error. Required.'),
}).describe('Represents an error that occurred during conference creation.')

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema =
  type({
    'key?': type('string').describe(
      'The key of the parameter. Maximum 50 characters long. Required.',
    ),
    'value?': type('string').describe(
      'The value of the parameter. Maximum 1024 characters long. Required.',
    ),
  }).describe(
    "Solution-specific parameters that are persisted with the event data and, if an update or delete is needed, are passed to the add-on. For example: `[{key: 'sessionKey', value: '123'}, {key: 'meetingId', value: '456'}]`",
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema = type({
  'conferenceId?': type('string').describe(
    'Unique identifier for this conference data. Maximum 512 characters long.',
  ),
  'conferenceSolutionId?': type('string').describe(
    "An identifier of the conferencing solution. Must match a value from the deployment's `calendar.conferenceSolution.id` field.",
  ),
  'entryPoints?': type(
    AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema,
  )
    .array()
    .describe('Entry points to the conference. Maximum 300 entry points are allowed.'),
  'error?': AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema.describe(
    'If set, it means an error occurred during conference creation.',
  ),
  'note?': type('string').describe(
    'Additional notes (such as instructions from the administrator, legal notices) to display to the user. Can contain HTML. Max length 2048 characters.',
  ),
  'parameters?': type(
    AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema,
  )
    .array()
    .describe('Additional add-on parameters. Maximum 300 parameters are allowed.'),
}).describe('Markup that defines conference data associated to a Google Calendar event.')

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema.infer

export const AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema =
  type({
    'conferenceData?':
      AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema.describe(
        'The conference data to add to the Google Calendar event.',
      ),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup =
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema.infer

export const CalendarClientActionMarkupSchema = type({
  'addAttachmentsActionMarkup?':
    AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema.describe(
      'An action that adds attachments to the Google Calendar event.',
    ),
  'editAttendeesActionMarkup?':
    AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema.describe(
      'An action that adds attendees to the Google Calendar event.',
    ),
  'editConferenceDataActionMarkup?':
    AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema.describe(
      'An action that adds conference data to the Google Calendar event.',
    ),
})

export type CalendarClientActionMarkup = typeof CalendarClientActionMarkupSchema.infer

export const ChatClientActionMarkupSchema = type({}).describe('Actions handled by Chat Clients.')

export type ChatClientActionMarkup = typeof ChatClientActionMarkupSchema.infer

export const RequestFileScopeSchema = type({ 'itemId?': 'string' })

export type RequestFileScope = typeof RequestFileScopeSchema.infer

export const DriveClientActionMarkupSchema = type({ 'requestFileScope?': RequestFileScopeSchema })

export type DriveClientActionMarkup = typeof DriveClientActionMarkupSchema.infer

export const RequestFileScopeForActiveDocumentSchema = type({})

export type RequestFileScopeForActiveDocument = typeof RequestFileScopeForActiveDocumentSchema.infer

export const EditorClientActionMarkupSchema = type({
  'requestFileScopeForActiveDocument?': RequestFileScopeForActiveDocumentSchema,
})

export type EditorClientActionMarkup = typeof EditorClientActionMarkupSchema.infer

export const OpenCreatedDraftActionMarkupSchema = type({
  'draftId?': type('string').describe('The ID of the newly created draft in the form "r123".'),
  'draftStorageId?': type('string').describe(
    'The server storage ID in hex format, for example,"15e9fa622ce1029d".',
  ),
  'draftThreadId?': type('string').describe(
    'The ID of the thread containing the newly created draft, for example, "15e9fa622ce1029d".',
  ),
  'draftThreadServerPermId?': type('string').describe(
    "The server permanent ID for the draft's thread. This field isn't set anywhere, and it's ignored when processing OpenCreatedDraftActionMarkup. Supply and use draftThreadStorageId instead.",
  ),
})

export type OpenCreatedDraftActionMarkup = typeof OpenCreatedDraftActionMarkupSchema.infer

export const TaskActionMarkupSchema = type({ 'reloadTasks?': 'boolean' })

export type TaskActionMarkup = typeof TaskActionMarkupSchema.infer

export const RecipientSchema = type({ 'email?': 'string' })

export type Recipient = typeof RecipientSchema.infer

export const UpdateBccRecipientsSchema = type({ 'bccRecipients?': type(RecipientSchema).array() })

export type UpdateBccRecipients = typeof UpdateBccRecipientsSchema.infer

export const InsertContentSchema = type({
  'content?': type('string').describe('The content to be inserted.'),
  'contentType?': type(
    "'UNSPECIFIED_CONTENT_TYPE' | 'TEXT' | 'MUTABLE_HTML' | 'IMMUTABLE_HTML'",
  ).describe('The type of inserted content.'),
  'mimeType?': "'UNSPECIFIED_EMAIL_MIME_TYPE' | 'PLAIN_TEXT' | 'HTML'",
})

export type InsertContent = typeof InsertContentSchema.infer

export const UpdateBodySchema = type({
  'insertContents?': type(InsertContentSchema)
    .array()
    .describe(
      'A repeated field that contains a series of content to insert into the draft that the user is currently editing. The content can contain HTML content or plain text content.',
    ),
  'type?':
    "'UNSPECIFIED_ACTION_TYPE' | 'IN_PLACE_INSERT' | 'INSERT_AT_START' | 'INSERT_AT_END' | 'REPLACE'",
})

export type UpdateBody = typeof UpdateBodySchema.infer

export const UpdateCcRecipientsSchema = type({ 'ccRecipients?': type(RecipientSchema).array() })

export type UpdateCcRecipients = typeof UpdateCcRecipientsSchema.infer

export const UpdateSubjectSchema = type({ 'subject?': 'string' })

export type UpdateSubject = typeof UpdateSubjectSchema.infer

export const UpdateToRecipientsSchema = type({ 'toRecipients?': type(RecipientSchema).array() })

export type UpdateToRecipients = typeof UpdateToRecipientsSchema.infer

export const UpdateDraftActionMarkupSchema = type({
  'updateBccRecipients?': UpdateBccRecipientsSchema.describe(
    'If set, replaces the existing Bcc recipients of the draft the user is currently editing.',
  ),
  'updateBody?': UpdateBodySchema.describe(
    'A field that contains a series of update actions to perform on the draft body that the user is currently editing.',
  ),
  'updateCcRecipients?': UpdateCcRecipientsSchema.describe(
    'If set, replaces the existing Cc recipients of the draft the user is currently editing.',
  ),
  'updateSubject?': UpdateSubjectSchema.describe(
    'If set, replaces the existing subject of the draft the user is currently editing.',
  ),
  'updateToRecipients?': UpdateToRecipientsSchema.describe(
    'If set, replaces the existing To recipients of the draft the user is currently editing.',
  ),
})

export type UpdateDraftActionMarkup = typeof UpdateDraftActionMarkupSchema.infer

export const GmailClientActionMarkupSchema = type({
  'addonComposeUiActionMarkup?': AddonComposeUiActionMarkupSchema,
  'openCreatedDraftActionMarkup?': OpenCreatedDraftActionMarkupSchema,
  'taskAction?': TaskActionMarkupSchema,
  'updateDraftActionMarkup?': UpdateDraftActionMarkupSchema,
})

export type GmailClientActionMarkup = typeof GmailClientActionMarkupSchema.infer

export const CustomFunctionReturnValueMarkupSchema = type({
  'errorMessage?': type('string').describe(
    'The error message to show to the user if something went wrong.',
  ),
  'value?': type('unknown').describe('The value that resulted from running the custom function.'),
}).describe('The result of a user running a custom function.')

export type CustomFunctionReturnValueMarkup = typeof CustomFunctionReturnValueMarkupSchema.infer

export const SheetsClientActionMarkupSchema = type({
  'customFunctionReturnValueMarkup?': CustomFunctionReturnValueMarkupSchema,
})

export type SheetsClientActionMarkup = typeof SheetsClientActionMarkupSchema.infer

export const HostAppActionMarkupSchema = type({
  'calendarAction?': CalendarClientActionMarkupSchema.describe('Actions handled by Calendar.'),
  'chatAction?': ChatClientActionMarkupSchema.describe('Actions handled by Chat.'),
  'driveAction?': DriveClientActionMarkupSchema.describe('Actions handled by Drive.'),
  'editorAction?': EditorClientActionMarkupSchema.describe(
    'Actions handled by Docs, Sheets, or Slides.',
  ),
  'gmailAction?': GmailClientActionMarkupSchema.describe('Actions handled by Gmail.'),
  'sheetsAction?': SheetsClientActionMarkupSchema.describe('Actions handled by Sheets.'),
}).describe('Actions handled by individual host apps.')

export type HostAppActionMarkup = typeof HostAppActionMarkupSchema.infer

export const AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema = type({
  'key?': type('string').describe('A key for the intent extra data.'),
  'value?': type('string').describe('Value for the given extra data key.'),
}).describe('Extra data for an android intent. Valid keys are defined in the hosting app contract.')

export type AppsDynamiteStorageOpenLinkAppUriIntentExtraData =
  typeof AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema.infer

export const AppsDynamiteStorageOpenLinkAppUriIntentSchema = type({
  'extraData?': type(AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema)
    .array()
    .describe(
      'A list of extra data for the android intent. For example, for a calendar event edit intent, the event title information can be passed as extra data.',
    ),
  'intentAction?': type('string').describe(
    'An android intent action string for the {@link android.content.Intent} object. For example: for the view intent action type, a valid value will be android.content.Intent.ACTION_VIEW.',
  ),
}).describe('Android intent.')

export type AppsDynamiteStorageOpenLinkAppUriIntent =
  typeof AppsDynamiteStorageOpenLinkAppUriIntentSchema.infer

export const AppsDynamiteStorageOpenLinkAppUriSchema = type({
  'androidIntent?': AppsDynamiteStorageOpenLinkAppUriIntentSchema.describe(
    'An intent object to be opened in the corresponding android hosting app.',
  ),
  'companionUri?': type('string').describe(
    'A companion uri string to be opened in the chat companion window. on the web.',
  ),
  'iosUri?': type('string').describe(
    'A uri string to be opened in the corresponding iOS hosting app.',
  ),
}).describe('Represents the platform specific uri/intent to open for each client.')

export type AppsDynamiteStorageOpenLinkAppUri = typeof AppsDynamiteStorageOpenLinkAppUriSchema.infer

export const AppsDynamiteStorageOpenLinkSchema = type({
  'appUri?': AppsDynamiteStorageOpenLinkAppUriSchema.describe(
    "Represents the platform specific uri/intent to open on each client. For example: A companion_url will open in a companion window on the web. An iOS URL and android intent will open in the corresponding hosting apps. If these platform specific URLs can't be handled correctly, i.e. if the companion isn't supported on web and the hosting apps aren't available on the mobile platforms then the `uri` will open in a new browser window on all the platforms.",
  ),
  'onClose?': "'NOTHING' | 'RELOAD'",
  'openAs?': "'FULL_SIZE' | 'OVERLAY'",
  'url?': type('string').describe('The URL to open.'),
})

export type AppsDynamiteStorageOpenLink = typeof AppsDynamiteStorageOpenLinkSchema.infer

export const AppsDynamiteStorageOnClickSchema = type({
  'action?': AppsDynamiteStorageActionSchema.describe(
    'If specified, an action is triggered by this onClick.',
  ),
  'hostAppAction?': HostAppActionMarkupSchema.describe(
    'Triggers host app action on click directly without invoking form actions. This is currently not available to end-users and is used internal only.',
  ),
  'openDynamicLinkAction?': AppsDynamiteStorageActionSchema.describe(
    'An add-on triggers this action when the action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
  ),
  'openLink?': AppsDynamiteStorageOpenLinkSchema.describe(
    'If specified, this onClick triggers an open link action.',
  ),
})

export type AppsDynamiteStorageOnClick = typeof AppsDynamiteStorageOnClickSchema.infer

export const AppsDynamiteStorageButtonSchema = type({
  'altText?': type('string').describe(
    'The alternative text used for accessibility. Has no effect when an icon is set; use `icon.alt_text` instead.',
  ),
  'color?': ColorSchema.describe('If set, the button is filled with a solid background.'),
  'disabled?': type('boolean').describe(
    "If true, the button is displayed in a disabled state and doesn't respond to user actions.",
  ),
  'icon?': AppsDynamiteStorageIconSchema.describe('The icon image.'),
  'onClick?': AppsDynamiteStorageOnClickSchema.describe(
    'The action to perform when the button is clicked.',
  ),
  'text?': type('string').describe('The text of the button.'),
}).describe('A button. Can be a text button or an image button.')

export type AppsDynamiteStorageButton = typeof AppsDynamiteStorageButtonSchema.infer

export const AppsDynamiteStorageButtonListSchema = type({
  'buttons?': type(AppsDynamiteStorageButtonSchema).array(),
}).describe('A list of buttons layed out horizontally.')

export type AppsDynamiteStorageButtonList = typeof AppsDynamiteStorageButtonListSchema.infer

export const AppsDynamiteStorageCardCardActionSchema = type({
  'actionLabel?': type('string').describe('The label that displays as the action menu item.'),
  'onClick?': AppsDynamiteStorageOnClickSchema.describe('The onclick action for this action item.'),
}).describe(
  'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser.',
)

export type AppsDynamiteStorageCardCardAction = typeof AppsDynamiteStorageCardCardActionSchema.infer

export const AppsDynamiteStorageCardCardHeaderSchema = type({
  'imageAltText?': type('string').describe(
    'The alternative text of this image which is used for accessibility.',
  ),
  'imageType?': type("'SQUARE' | 'CIRCLE'").describe("The image's type."),
  'imageUrl?': type('string').describe('The URL of the image in the card header.'),
  'subtitle?': type('string').describe('The subtitle of the card header.'),
  'title?': type('string').describe(
    'The title of the card header. The title must be specified. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
  ),
})

export type AppsDynamiteStorageCardCardHeader = typeof AppsDynamiteStorageCardCardHeaderSchema.infer

export const AppsDynamiteStorageDateTimePickerSchema = type({
  'label?': type('string').describe('The label for the field that displays to the user.'),
  'name?': type('string').describe(
    "The name of the text input that's used in formInput, and uniquely identifies this input.",
  ),
  'onChangeAction?': AppsDynamiteStorageActionSchema.describe(
    'Triggered when the user clicks Save or Clear from the date/time picker dialog. This is only triggered if the value changed as a result of the Save/Clear operation.',
  ),
  'timezoneOffsetDate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If not set, it uses the user's time zone setting on the client side.",
  ),
  'type?': type("'DATE_AND_TIME' | 'DATE_ONLY' | 'TIME_ONLY'").describe(
    'The type of the date/time picker.',
  ),
  'valueMsEpoch?': type('string').describe(
    'The value to display as the default value before user input or previous user input. It is represented in milliseconds (Epoch time). For `DATE_AND_TIME` type, the full epoch value is used. For `DATE_ONLY` type, only date of the epoch time is used. For `TIME_ONLY` type, only time of the epoch time is used. For example, you can set epoch time to `3 * 60 * 60 * 1000` to represent 3am.',
  ),
}).describe('The widget that lets users to specify a date and time.')

export type AppsDynamiteStorageDateTimePicker = typeof AppsDynamiteStorageDateTimePickerSchema.infer

export const AppsDynamiteStorageDecoratedTextSwitchControlSchema = type({
  'controlType?': type("'SWITCH' | 'CHECKBOX' | 'CHECK_BOX'").describe(
    'The control type, either switch or checkbox.',
  ),
  'name?': type('string').describe("The name of the switch widget that's used in formInput."),
  'onChangeAction?': AppsDynamiteStorageActionSchema.describe(
    'The action when the switch state is changed.',
  ),
  'selected?': type('boolean').describe('If the switch is selected.'),
  'value?': type('string').describe('The value is what is passed back in the callback.'),
})

export type AppsDynamiteStorageDecoratedTextSwitchControl =
  typeof AppsDynamiteStorageDecoratedTextSwitchControlSchema.infer

export const AppsDynamiteStorageDecoratedTextSchema = type({
  'bottomLabel?': type('string').describe(
    'The formatted text label that shows below the main text.',
  ),
  'button?': AppsDynamiteStorageButtonSchema.describe(
    'A button that can be clicked to trigger an action.',
  ),
  'endIcon?': AppsDynamiteStorageIconSchema.describe('An icon displayed after the text.'),
  'icon?': AppsDynamiteStorageIconSchema.describe('Deprecated in favor of start_icon.'),
  'onClick?': AppsDynamiteStorageOnClickSchema.describe(
    'Only the top and bottom label and content region are clickable.',
  ),
  'startIcon?': AppsDynamiteStorageIconSchema.describe('The icon displayed in front of the text.'),
  'switchControl?': AppsDynamiteStorageDecoratedTextSwitchControlSchema.describe(
    'A switch widget can be clicked to change its state or trigger an action.',
  ),
  'text?': type('string').describe(
    'Required. The main widget formatted text. See Text formatting for details.',
  ),
  'topLabel?': type('string').describe('The formatted text label that shows above the main text.'),
  'wrapText?': type('boolean').describe(
    'The wrap text setting. If `true`, the text is wrapped and displayed in multiline. Otherwise, the text is truncated.',
  ),
}).describe(
  'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget or a button after the text.',
)

export type AppsDynamiteStorageDecoratedText = typeof AppsDynamiteStorageDecoratedTextSchema.infer

export const AppsDynamiteStorageImageSchema = type({
  'altText?': type('string').describe(
    'The alternative text of this image, used for accessibility.',
  ),
  'imageUrl?': type('string').describe('An image URL.'),
  'onClick?': AppsDynamiteStorageOnClickSchema,
}).describe('An image that is specified by a URL and can have an onClick action.')

export type AppsDynamiteStorageImage = typeof AppsDynamiteStorageImageSchema.infer

export const AppsDynamiteStorageSelectionInputSelectionItemSchema = type({
  'selected?': type('boolean').describe(
    'If more than one item is selected for `RADIO_BUTTON` and `DROPDOWN`, the first selected item is treated as selected and the ones after are ignored.',
  ),
  'text?': type('string').describe('The text to be displayed.'),
  'value?': type('string').describe(
    'The value associated with this item. The client should use this as a form input value.',
  ),
}).describe('The item in the switch control. A radio button, at most one of the items is selected.')

export type AppsDynamiteStorageSelectionInputSelectionItem =
  typeof AppsDynamiteStorageSelectionInputSelectionItemSchema.infer

export const AppsDynamiteStorageSelectionInputSchema = type({
  'items?': type(AppsDynamiteStorageSelectionInputSelectionItemSchema).array(),
  'label?': type('string').describe('The label displayed ahead of the switch control.'),
  'name?': type('string').describe('The name of the text input which is used in formInput.'),
  'onChangeAction?': AppsDynamiteStorageActionSchema.describe(
    'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button.',
  ),
  'type?': "'CHECK_BOX' | 'RADIO_BUTTON' | 'SWITCH' | 'DROPDOWN' | 'MULTI_SELECT'",
}).describe(
  'A widget that creates a UI item (for example, a drop-down list) with options for users to select.',
)

export type AppsDynamiteStorageSelectionInput = typeof AppsDynamiteStorageSelectionInputSchema.infer

export const AppsDynamiteStorageSuggestionsSuggestionItemSchema = type({
  'text?': 'string',
}).describe('A suggestion item. Only supports text for now.')

export type AppsDynamiteStorageSuggestionsSuggestionItem =
  typeof AppsDynamiteStorageSuggestionsSuggestionItemSchema.infer

export const AppsDynamiteStorageSuggestionsSchema = type({
  'items?': type(AppsDynamiteStorageSuggestionsSuggestionItemSchema)
    .array()
    .describe('A list of suggestions items which will be used in are used in autocomplete.'),
}).describe(
  'A container wrapping elements necessary for showing suggestion items used in text input autocomplete.',
)

export type AppsDynamiteStorageSuggestions = typeof AppsDynamiteStorageSuggestionsSchema.infer

export const AppsDynamiteStorageTextInputSchema = type({
  'autoCompleteAction?': AppsDynamiteStorageActionSchema.describe(
    "The refresh function that returns suggestions based on the user's input text. If the callback is not specified, autocomplete is done in client side based on the initial suggestion items.",
  ),
  'hintText?': type('string').describe('The hint text.'),
  'initialSuggestions?': AppsDynamiteStorageSuggestionsSchema.describe(
    'The initial suggestions made before any user input.',
  ),
  'label?': type('string').describe('At least one of label and hintText must be specified.'),
  'name?': type('string').describe('The name of the text input which is used in formInput.'),
  'onChangeAction?': AppsDynamiteStorageActionSchema.describe(
    'The onChange action, for example, invoke a function.',
  ),
  'type?': type("'SINGLE_LINE' | 'MULTIPLE_LINE'").describe(
    'The style of the text, for example, a single line or multiple lines.',
  ),
  'value?': type('string').describe('The default value when there is no input from the user.'),
}).describe(
  'A text input is a UI item where users can input text. A text input can also have an onChange action and suggestions.',
)

export type AppsDynamiteStorageTextInput = typeof AppsDynamiteStorageTextInputSchema.infer

export const AppsDynamiteStorageTextParagraphSchema = type({
  'text?': type('string').describe("The text that's shown in the widget."),
}).describe(
  'A paragraph of text that supports formatting. See [Text formatting](workspace/add-ons/concepts/widgets#text_formatting") for details.',
)

export type AppsDynamiteStorageTextParagraph = typeof AppsDynamiteStorageTextParagraphSchema.infer

export const AppsDynamiteStorageColumnsColumnWidgetsSchema = type({
  'buttonList?': AppsDynamiteStorageButtonListSchema.describe('ButtonList widget.'),
  'dateTimePicker?': AppsDynamiteStorageDateTimePickerSchema.describe('DateTimePicker widget.'),
  'decoratedText?': AppsDynamiteStorageDecoratedTextSchema.describe('DecoratedText widget.'),
  'image?': AppsDynamiteStorageImageSchema.describe('Image widget.'),
  'selectionInput?': AppsDynamiteStorageSelectionInputSchema.describe('SelectionInput widget.'),
  'textInput?': AppsDynamiteStorageTextInputSchema.describe('TextInput widget.'),
  'textParagraph?': AppsDynamiteStorageTextParagraphSchema.describe('Text paragraph widget.'),
}).describe('LINT.IfChange The `column` widget can contain these widgets.')

export type AppsDynamiteStorageColumnsColumnWidgets =
  typeof AppsDynamiteStorageColumnsColumnWidgetsSchema.infer

export const AppsDynamiteStorageColumnsColumnSchema = type({
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
  ).describe('The horizontal alignment of the column.'),
  'horizontalSizeStyle?': type(
    "'HORIZONTAL_SIZE_STYLE_UNSPECIFIED' | 'FILL_AVAILABLE_SPACE' | 'FILL_MINIMUM_SPACE'",
  ).describe('Specifies how the column content is sized horizontally.'),
  'verticalAlignment?': type(
    "'VERTICAL_ALIGNMENT_UNSPECIFIED' | 'CENTER' | 'TOP' | 'BOTTOM'",
  ).describe('The vertical alignment of the column.'),
  'widgets?': type(AppsDynamiteStorageColumnsColumnWidgetsSchema)
    .array()
    .describe(
      'LINT.ThenChange(//depot/google3/google/apps/card/v1/card.proto) Array of widgets included in the column.',
    ),
}).describe('Represents a Column that consists of widgets stacked vertically.')

export type AppsDynamiteStorageColumnsColumn = typeof AppsDynamiteStorageColumnsColumnSchema.infer

export const AppsDynamiteStorageColumnsSchema = type({
  'columnItems?': type(AppsDynamiteStorageColumnsColumnSchema)
    .array()
    .describe('Each card supports up to 2 columns.'),
  'wrapStyle?': type("'WRAP_STYLE_UNSPECIFIED' | 'NOWRAP' | 'WRAP'").describe(
    'Controls how the column resizes based on screen width.',
  ),
}).describe('Represents a Columns widget that displays a single row of columns.')

export type AppsDynamiteStorageColumns = typeof AppsDynamiteStorageColumnsSchema.infer

export const AppsDynamiteStorageDividerSchema = type({}).describe(
  'A divider that appears in between widgets.',
)

export type AppsDynamiteStorageDivider = typeof AppsDynamiteStorageDividerSchema.infer

export const AppsDynamiteStorageImageCropStyleSchema = type({
  'aspectRatio?': type('number').describe(
    'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`.',
  ),
  'type?': type(
    "'IMAGE_CROP_TYPE_UNSPECIFIED' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  ).describe('The crop type.'),
}).describe('Represents the crop style applied to an image.')

export type AppsDynamiteStorageImageCropStyle = typeof AppsDynamiteStorageImageCropStyleSchema.infer

export const AppsDynamiteStorageImageComponentSchema = type({
  'altText?': type('string').describe('The accessibility label for the image.'),
  'borderStyle?': AppsDynamiteStorageBorderStyleSchema.describe(
    'The border style to apply to the image.',
  ),
  'cropStyle?': AppsDynamiteStorageImageCropStyleSchema.describe(
    'The crop style to apply to the image.',
  ),
  'imageUri?': type('string').describe('The image URL.'),
})

export type AppsDynamiteStorageImageComponent = typeof AppsDynamiteStorageImageComponentSchema.infer

export const AppsDynamiteStorageGridGridItemSchema = type({
  'id?': type('string').describe(
    "A user-specified identifier for this grid item. This identifier is returned in the parent Grid's onClick callback parameters.",
  ),
  'image?': AppsDynamiteStorageImageComponentSchema.describe(
    'The image that displays in the grid item.',
  ),
  'layout?': type("'GRID_ITEM_LAYOUT_UNSPECIFIED' | 'TEXT_BELOW' | 'TEXT_ABOVE'").describe(
    'The layout to use for the grid item.',
  ),
  'subtitle?': type('string').describe("The grid item's subtitle."),
  'textAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
  ).describe("The horizontal alignment of the grid item's text."),
  'title?': type('string').describe("The grid item's title."),
}).describe('Represents a single item in the grid layout.')

export type AppsDynamiteStorageGridGridItem = typeof AppsDynamiteStorageGridGridItemSchema.infer

export const AppsDynamiteStorageGridSchema = type({
  'borderStyle?': AppsDynamiteStorageBorderStyleSchema.describe(
    'The border style to apply to each grid item.',
  ),
  'columnCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
  ),
  'items?': type(AppsDynamiteStorageGridGridItemSchema)
    .array()
    .describe('The items to display in the grid.'),
  'onClick?': AppsDynamiteStorageOnClickSchema.describe(
    "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
  ),
  'title?': type('string').describe('The text that displays in the grid header.'),
}).describe('Represents a Grid widget that displays items in a configurable grid layout.')

export type AppsDynamiteStorageGrid = typeof AppsDynamiteStorageGridSchema.infer

export const AppsDynamiteStorageWidgetSchema = type({
  'buttonList?': AppsDynamiteStorageButtonListSchema.describe(
    'A list of buttons. For example, the following JSON creates two buttons. The first is a filled text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ "button": { "text": "Edit", "Color": { "Red": 255 "Green": 255 "Blue": 255 } "disabled": true }, "button": { "icon": { "knownIcon": "INVITE" "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } }, ] } ```',
  ),
  'columns?': AppsDynamiteStorageColumnsSchema.describe(
    'Displays a single row of columns with widgets stacked vertically in each column. For example, the following JSON creates a 2 column widget each containing a single item. ``` "columns": { "wrapStyle": "WRAP", "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph", } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph", } } ] }, ] } } ```',
  ),
  'dateTimePicker?': AppsDynamiteStorageDateTimePickerSchema.describe(
    'Displays a selection/input widget for date/time. For example, the following JSON creates a date/time picker for an appointment time: ``` "date_time_picker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DateTimePickerType.DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
  ),
  'decoratedText?': AppsDynamiteStorageDecoratedTextSchema.describe(
    'Displays a decorated text item in this widget. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "content": "heba.salam@example.com", "bottomLabel": "This is a new Email address!", "switchWidget": { "name": "has_send_welcome_email_to_heba_salam", "selected": false, "controlType": "ControlType.CHECKBOX" } } ```',
  ),
  'divider?': AppsDynamiteStorageDividerSchema.describe(
    'Displays a divider. For example, the following JSON creates a divider: ``` "divider": { } ```',
  ),
  'grid?': AppsDynamiteStorageGridSchema.describe(
    'Displays a grid with a collection of items. For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "numColumns": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4.0 }, "items": [ "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" ], "onClick": { "openLink": { "url":"https://www.example.com" } } } ```',
  ),
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
  ).describe('The horizontal alignment of this widget.'),
  'image?': AppsDynamiteStorageImageSchema.describe(
    'Displays an image in this widget. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://example.com/heba_salam.png" "altText": "Avatar for Heba Salam" } ```',
  ),
  'selectionInput?': AppsDynamiteStorageSelectionInputSchema.describe(
    'Displays a switch control in this widget. For example, the following JSON creates a dropdown selection for size: ``` "switchControl": { "name": "size", "label": "Size" "type": "SelectionType.DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
  ),
  'textInput?': AppsDynamiteStorageTextInputSchema.describe(
    'Displays a text input in this widget. For example, the following JSON creates a text input for mail address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
  ),
  'textParagraph?': AppsDynamiteStorageTextParagraphSchema.describe(
    'Displays a text paragraph in this widget. For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
  ),
}).describe('A widget is a UI element that presents texts, images, etc.')

export type AppsDynamiteStorageWidget = typeof AppsDynamiteStorageWidgetSchema.infer

export const AppsDynamiteStorageCardSectionSchema = type({
  'collapsible?': type('boolean').describe(
    'Indicates whether this section is collapsible. If a section is collapsible, the description must be given.',
  ),
  'header?': type('string').describe('The header of the section. Formatted text is supported.'),
  'uncollapsibleWidgetsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of uncollapsible widgets. For example, when a section contains five widgets and the `numUncollapsibleWidget` is set to `2`, the first two widgets are always shown and the last three are collapsed as default. The `numUncollapsibleWidget` is taken into account only when collapsible is set to `true`.',
  ),
  'widgets?': type(AppsDynamiteStorageWidgetSchema)
    .array()
    .describe('A section must contain at least 1 widget.'),
}).describe(
  'A section contains a collection of widgets that are rendered vertically in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties, for example, float.',
)

export type AppsDynamiteStorageCardSection = typeof AppsDynamiteStorageCardSectionSchema.infer

export const AppsDynamiteStorageCardSchema = type({
  'cardActions?': type(AppsDynamiteStorageCardCardActionSchema)
    .array()
    .describe(
      'The actions of this card. They are added to a card\'s generated toolbar menu. For example, the following JSON constructs a card action menu with Settings and Send Feedback options: ``` "card_actions": [ { "actionLabel": "Setting", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
    ),
  'header?': AppsDynamiteStorageCardCardHeaderSchema.describe(
    'The header of the card. A header usually contains a title and an image.',
  ),
  'name?': type('string').describe(
    'Name of the card, which is used as a identifier for the card in card navigation.',
  ),
  'sections?': type(AppsDynamiteStorageCardSectionSchema)
    .array()
    .describe('Sections are separated by a line divider.'),
}).describe(
  'A card is a UI element that can contain UI widgets such as text and images. For more information, see Cards . For example, the following JSON creates a card that has a header with the name, position, icons, and link for a contact, followed by a section with contact information like email and phone number. ``` { "header": { "title": "Heba Salam", "subtitle": "Software Engineer", "imageStyle": "ImageStyle.AVATAR", "imageUrl": "https://example.com/heba_salam.png", "imageAltText": "Avatar for Heba Salam" }, "sections" : [ { "header": "Contact Info", "widgets": [ { "decorated_text": { "icon": { "knownIcon": "EMAIL" }, "content": "heba.salam@example.com" } }, { "decoratedText": { "icon": { "knownIcon": "PERSON" }, "content": "Online" } }, { "decoratedText": { "icon": { "knownIcon": "PHONE" }, "content": "+1 (555) 555-1234" } }, { "buttons": [ { "textButton": { "text": "Share", }, "onClick": { "openLink": { "url": "https://example.com/share" } } }, { "textButton": { "text": "Edit", }, "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT" } ], "loadIndicator": "LoadIndicator.SPINNER" } } } ] } ], "collapsible": true, "uncollapsibleWidgetsCount": 3 } ], "cardActions": [ { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ], "name": "contact-card-K3wB6arF2H9L" } ```',
)

export type AppsDynamiteStorageCard = typeof AppsDynamiteStorageCardSchema.infer

export const AppsDynamiteV1ApiCompatV1ActionConfirmSchema = type({
  'dismiss_text?': type('string').describe('"Cancel" button label.'),
  'ok_text?': type('string').describe('"OK" button label.'),
  'text?': type('string').describe('Confirmation dialog body text.'),
  'title?': type('string').describe('Confirmation dialog title.'),
}).describe('Confirmation dialog config.')

export type AppsDynamiteV1ApiCompatV1ActionConfirm =
  typeof AppsDynamiteV1ApiCompatV1ActionConfirmSchema.infer

export const AppsDynamiteV1ApiCompatV1ActionSchema = type({
  'confirm?': AppsDynamiteV1ApiCompatV1ActionConfirmSchema.describe('Confirmation dialog config.'),
  'name?': type('string').describe('Unique identifier for this action.'),
  'style?': type('string').describe('Button style ("default", "primary", or "danger").'),
  'text?': type('string').describe('User-facing label for the action.'),
  'type?': type('string').describe('Action type - currently only "button".'),
  'value?': type('string').describe(
    'Payload for this action. Will be sent to the action handler along with name.',
  ),
}).describe(
  'Interactive objects inside a message. Documentation: - https://api.slack.com/docs/message-buttons',
)

export type AppsDynamiteV1ApiCompatV1Action = typeof AppsDynamiteV1ApiCompatV1ActionSchema.infer

export const AppsDynamiteV1ApiCompatV1FieldSchema = type({
  'short?': type('boolean').describe(
    'Whether the field can be shown side-by-side with another field.',
  ),
  'title?': type('string').describe('The heading text, shown in bold.'),
  'value?': type('string').describe('The text value of the field.'),
}).describe(
  'A column of text in an attachment. Documentation: - https://api.slack.com/docs/message-attachments',
)

export type AppsDynamiteV1ApiCompatV1Field = typeof AppsDynamiteV1ApiCompatV1FieldSchema.infer

export const AppsDynamiteV1ApiCompatV1AttachmentSchema = type({
  'actions?': type(AppsDynamiteV1ApiCompatV1ActionSchema)
    .array()
    .describe('Array of actions (currently only buttons).'),
  'attachment_type?': type('string').describe(
    'Undocumented - used in interactive button examples. The only valid value appears to be "default".',
  ),
  'author_icon?': type('string').describe('Avatar URL for the user.'),
  'author_link?': type('string').describe('URL that the user name should link to.'),
  'author_name?': type('string').describe('User name to display as the author of the message.'),
  'callback_id?': type('string').describe(
    'Unique identifier for the collection of buttons within this attachment. Will be sent back to the action handler URL when a button is clicked.',
  ),
  'color?': type('string').describe('A color "bar" to display to the left of the attachment.'),
  'fallback?': type('string').describe(
    "Fallback plain-text string for clients that don't support attachments.",
  ),
  'fields?': type(AppsDynamiteV1ApiCompatV1FieldSchema)
    .array()
    .describe('Columns of text inside the attachment body.'),
  'footer?': type('string').describe('A string displayed at the bottom of the attachment.'),
  'footer_icon?': type('string').describe('Avatar URL displayed to the left of the footer.'),
  'image_url?': type('string').describe('URL of an image to display in an image chip.'),
  'mrkdwn_in?': type('string[]').describe('List of fields to apply formatting to.'),
  'pretext?': type('string').describe('A string to show above the attachment.'),
  'text?': type('string').describe('Main text.'),
  'thumb_url?': type('string').describe(
    'URL of a thumbnail image to display to the right of the attachment body.',
  ),
  'title?': type('string').describe('Title string of this attachment.'),
  'title_link?': type('string').describe('URL that the title string should link to.'),
  'ts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UNIX timestamp of the attachment.',
  ),
}).describe(
  'Richly formatted attachments. Documentation: - https://api.slack.com/docs/message-attachments',
)

export type AppsDynamiteV1ApiCompatV1Attachment =
  typeof AppsDynamiteV1ApiCompatV1AttachmentSchema.infer

export const GoogleChatV1WidgetMarkupFormActionActionParameterSchema = type({
  'key?': type('string').describe('The name of the parameter for the action script.'),
  'value?': type('string').describe('The value of the parameter.'),
}).describe(
  'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
)

export type GoogleChatV1WidgetMarkupFormActionActionParameter =
  typeof GoogleChatV1WidgetMarkupFormActionActionParameterSchema.infer

export const GoogleChatV1WidgetMarkupFormActionSchema = type({
  'actionMethodName?': type('string').describe(
    'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. The same method name can be used for several elements that trigger a common behavior if desired.',
  ),
  'parameters?': type(GoogleChatV1WidgetMarkupFormActionActionParameterSchema)
    .array()
    .describe('List of action parameters.'),
}).describe(
  'A form action describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
)

export type GoogleChatV1WidgetMarkupFormAction =
  typeof GoogleChatV1WidgetMarkupFormActionSchema.infer

export const GoogleChatV1WidgetMarkupOpenLinkSchema = type({
  'url?': type('string').describe('The URL to open.'),
}).describe('A link that opens a new window.')

export type GoogleChatV1WidgetMarkupOpenLink = typeof GoogleChatV1WidgetMarkupOpenLinkSchema.infer

export const GoogleChatV1WidgetMarkupOnClickSchema = type({
  'action?': GoogleChatV1WidgetMarkupFormActionSchema.describe(
    'A form action will be triggered by this onclick if specified.',
  ),
  'openLink?': GoogleChatV1WidgetMarkupOpenLinkSchema.describe(
    'This onclick triggers an open link action if specified.',
  ),
}).describe('An onclick action (e.g. open a link).')

export type GoogleChatV1WidgetMarkupOnClick = typeof GoogleChatV1WidgetMarkupOnClickSchema.infer

export const GoogleChatV1ContextualAddOnMarkupCardCardActionSchema = type({
  'actionLabel?': type('string').describe(
    'The label used to be displayed in the action menu item.',
  ),
  'onClick?': GoogleChatV1WidgetMarkupOnClickSchema.describe(
    'The onclick action for this action item.',
  ),
}).describe(
  'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
)

export type GoogleChatV1ContextualAddOnMarkupCardCardAction =
  typeof GoogleChatV1ContextualAddOnMarkupCardCardActionSchema.infer

export const GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema = type({
  'imageStyle?': type("'IMAGE_STYLE_UNSPECIFIED' | 'IMAGE' | 'AVATAR'").describe(
    "The image's type (e.g. square border or circular border).",
  ),
  'imageUrl?': type('string').describe('The URL of the image in the card header.'),
  'subtitle?': type('string').describe('The subtitle of the card header.'),
  'title?': type('string').describe(
    'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines.',
  ),
})

export type GoogleChatV1ContextualAddOnMarkupCardCardHeader =
  typeof GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema.infer

export const GoogleChatV1WidgetMarkupImageButtonSchema = type({
  'icon?': type
    .enumerated(
      'ICON_UNSPECIFIED',
      'AIRPLANE',
      'BOOKMARK',
      'BUS',
      'CAR',
      'CLOCK',
      'CONFIRMATION_NUMBER_ICON',
      'DOLLAR',
      'DESCRIPTION',
      'EMAIL',
      'EVENT_PERFORMER',
      'EVENT_SEAT',
      'FLIGHT_ARRIVAL',
      'FLIGHT_DEPARTURE',
      'HOTEL',
      'HOTEL_ROOM_TYPE',
      'INVITE',
      'MAP_PIN',
      'MEMBERSHIP',
      'MULTIPLE_PEOPLE',
      'OFFER',
      'PERSON',
      'PHONE',
      'RESTAURANT_ICON',
      'SHOPPING_CART',
      'STAR',
      'STORE',
      'TICKET',
      'TRAIN',
      'VIDEO_CAMERA',
      'VIDEO_PLAY',
    )
    .describe('The icon specified by an enum that indices to an icon provided by Chat API.'),
  'iconUrl?': type('string').describe('The icon specified by a URL.'),
  'name?': type('string').describe(
    "The name of this image_button which will be used for accessibility. Default value will be provided if developers don't specify.",
  ),
  'onClick?': GoogleChatV1WidgetMarkupOnClickSchema.describe('The onclick action.'),
}).describe('An image button with an onclick action.')

export type GoogleChatV1WidgetMarkupImageButton =
  typeof GoogleChatV1WidgetMarkupImageButtonSchema.infer

export const GoogleChatV1WidgetMarkupTextButtonSchema = type({
  'onClick?': GoogleChatV1WidgetMarkupOnClickSchema.describe('The onclick action of the button.'),
  'text?': type('string').describe('The text of the button.'),
}).describe('A button with text and onclick action.')

export type GoogleChatV1WidgetMarkupTextButton =
  typeof GoogleChatV1WidgetMarkupTextButtonSchema.infer

export const GoogleChatV1WidgetMarkupButtonSchema = type({
  'imageButton?': GoogleChatV1WidgetMarkupImageButtonSchema.describe(
    'A button with image and onclick action.',
  ),
  'textButton?': GoogleChatV1WidgetMarkupTextButtonSchema.describe(
    'A button with text and onclick action.',
  ),
}).describe('A button. Can be a text button or an image button.')

export type GoogleChatV1WidgetMarkupButton = typeof GoogleChatV1WidgetMarkupButtonSchema.infer

export const GoogleChatV1WidgetMarkupImageSchema = type({
  'aspectRatio?': type('number').describe(
    "The aspect ratio of this image (width/height). This field allows clients to reserve the right height for the image while waiting for it to load. It's not meant to override the native aspect ratio of the image. If unset, the server fills it by prefetching the image.",
  ),
  'imageUrl?': type('string').describe('The URL of the image.'),
  'onClick?': GoogleChatV1WidgetMarkupOnClickSchema.describe('The onclick action.'),
}).describe('An image that is specified by a URL and can have an onclick action.')

export type GoogleChatV1WidgetMarkupImage = typeof GoogleChatV1WidgetMarkupImageSchema.infer

export const GoogleChatV1WidgetMarkupKeyValueSchema = type({
  'bottomLabel?': type('string').describe(
    'The text of the bottom label. Formatted text supported.',
  ),
  'button?': GoogleChatV1WidgetMarkupButtonSchema.describe(
    'A button that can be clicked to trigger an action.',
  ),
  'content?': type('string').describe(
    'The text of the content. Formatted text supported and always required.',
  ),
  'contentMultiline?': type('boolean').describe('If the content should be multiline.'),
  'icon?': type
    .enumerated(
      'ICON_UNSPECIFIED',
      'AIRPLANE',
      'BOOKMARK',
      'BUS',
      'CAR',
      'CLOCK',
      'CONFIRMATION_NUMBER_ICON',
      'DOLLAR',
      'DESCRIPTION',
      'EMAIL',
      'EVENT_PERFORMER',
      'EVENT_SEAT',
      'FLIGHT_ARRIVAL',
      'FLIGHT_DEPARTURE',
      'HOTEL',
      'HOTEL_ROOM_TYPE',
      'INVITE',
      'MAP_PIN',
      'MEMBERSHIP',
      'MULTIPLE_PEOPLE',
      'OFFER',
      'PERSON',
      'PHONE',
      'RESTAURANT_ICON',
      'SHOPPING_CART',
      'STAR',
      'STORE',
      'TICKET',
      'TRAIN',
      'VIDEO_CAMERA',
      'VIDEO_PLAY',
    )
    .describe(
      'An enum value that will be replaced by the Chat API with the corresponding icon image.',
    ),
  'iconUrl?': type('string').describe('The icon specified by a URL.'),
  'onClick?': GoogleChatV1WidgetMarkupOnClickSchema.describe(
    'The onclick action. Only the top label, bottom label and content region are clickable.',
  ),
  'topLabel?': type('string').describe('The text of the top label. Formatted text supported.'),
}).describe(
  'A UI element contains a key (label) and a value (content). And this element may also contain some actions such as onclick button.',
)

export type GoogleChatV1WidgetMarkupKeyValue = typeof GoogleChatV1WidgetMarkupKeyValueSchema.infer

export const GoogleChatV1WidgetMarkupTextParagraphSchema = type({ 'text?': 'string' }).describe(
  'A paragraph of text. Formatted text supported.',
)

export type GoogleChatV1WidgetMarkupTextParagraph =
  typeof GoogleChatV1WidgetMarkupTextParagraphSchema.infer

export const GoogleChatV1WidgetMarkupSchema = type({
  'buttons?': type(GoogleChatV1WidgetMarkupButtonSchema)
    .array()
    .describe(
      'A list of buttons. Buttons is also oneof data and only one of these fields should be set.',
    ),
  'image?': GoogleChatV1WidgetMarkupImageSchema.describe('Display an image in this widget.'),
  'keyValue?': GoogleChatV1WidgetMarkupKeyValueSchema.describe(
    'Display a key value item in this widget.',
  ),
  'textParagraph?': GoogleChatV1WidgetMarkupTextParagraphSchema.describe(
    'Display a text paragraph in this widget.',
  ),
}).describe('A widget is a UI element that presents texts, images, etc.')

export type GoogleChatV1WidgetMarkup = typeof GoogleChatV1WidgetMarkupSchema.infer

export const GoogleChatV1ContextualAddOnMarkupCardSectionSchema = type({
  'header?': type('string').describe('The header of the section, text formatted supported.'),
  'widgets?': type(GoogleChatV1WidgetMarkupSchema)
    .array()
    .describe('A section must contain at least 1 widget.'),
}).describe(
  'A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
)

export type GoogleChatV1ContextualAddOnMarkupCardSection =
  typeof GoogleChatV1ContextualAddOnMarkupCardSectionSchema.infer

export const GoogleChatV1ContextualAddOnMarkupCardSchema = type({
  'cardActions?': type(GoogleChatV1ContextualAddOnMarkupCardCardActionSchema)
    .array()
    .describe('The actions of this card.'),
  'header?': GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema.describe(
    'The header of the card. A header usually contains a title and an image.',
  ),
  'name?': type('string').describe('Name of the card.'),
  'sections?': type(GoogleChatV1ContextualAddOnMarkupCardSectionSchema)
    .array()
    .describe('Sections are separated by a line divider.'),
}).describe('A card is a UI element that can contain UI widgets such as texts, images.')

export type GoogleChatV1ContextualAddOnMarkupCard =
  typeof GoogleChatV1ContextualAddOnMarkupCardSchema.infer

export const GoogleChatV1ContextualAddOnMarkupSchema = type({
  'cards?': type(GoogleChatV1ContextualAddOnMarkupCardSchema)
    .array()
    .describe('A list of cards. A card must contain a header and at least 1 section.'),
}).describe('The markup for developers to specify the contents of a contextual AddOn.')

export type GoogleChatV1ContextualAddOnMarkup = typeof GoogleChatV1ContextualAddOnMarkupSchema.infer

export const FormActionSchema = type({
  'actionMethodName?': type('string').describe(
    "Apps script function that should be invoked in the developer's apps script when the containing element is clicked/activated.",
  ),
  'loadIndicator?': "'SPINNER' | 'NONE'",
  'parameters?': type(ActionParameterSchema).array(),
  'persistValues?': type('boolean').describe(
    'Indicates whether form values persist after the action. When false, the Apps Script is responsible for persisting values, by setting any form field values using the formInputs in the event. Disabling this behavior can be used if the add-on needs the ability to clear form fields, for example, as with persistent values, there is no means for clearing existing values. When disabling persistent values, it is strongly recommended that the add-on use LoadIndicator.SPINNER for all events, as this locks the UI to ensure no changes are made by the user while the action is being processed. When using LoadIndicator.NONE for any of the actions, persistent values are recommended, as it ensures that any changes made by the user after form / on change actions are sent to the server are not overwritten by the response. Persistent values disabled by default. While we recommend persistent values be used in the typical use case, we do not enable by default, as doing so would change the current behavior of existing add-ons in prod.',
  ),
})

export type FormAction = typeof FormActionSchema.infer

export const OpenLinkSchema = type({
  'loadIndicator?': type("'NONE' | 'SPINNER'").describe('Next available ID: 5'),
  'onClose?': "'NOTHING' | 'RELOAD_ADD_ON'",
  'openAs?': "'FULL_SIZE' | 'OVERLAY'",
  'url?': 'string',
})

export type OpenLink = typeof OpenLinkSchema.infer

export const OnClickSchema = type({
  'action?': FormActionSchema,
  'link?': type('string').describe(
    'This can be used as a short form for OpenLink with the default OpenAs and OnClose. It may be undeprecated if this proves to be handy for developers.',
  ),
  'openLink?': OpenLinkSchema,
  'openLinkAction?': FormActionSchema.describe(
    'An add-on triggers this action when the form action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
  ),
})

export type OnClick = typeof OnClickSchema.infer

export const CardActionSchema = type({
  'actionLabel?': type('string').describe(
    'The label used to be displayed in the action menu item.',
  ),
  'onClick?': OnClickSchema,
}).describe(
  'When an AddOn Card is shown in detailed view, a card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser.',
)

export type CardAction = typeof CardActionSchema.infer

export const ImageButtonSchema = type({
  'icon?': type.enumerated(
    'NONE',
    'AIRPLANE',
    'BOOKMARK',
    'BUS',
    'CAR',
    'CLOCK',
    'CONFIRMATION_NUMBER_ICON',
    'DOLLAR',
    'DESCRIPTION',
    'EDIT',
    'EDIT_NOTE',
    'EMAIL',
    'EVENT_PERFORMER',
    'EVENT_SEAT',
    'FLIGHT_ARRIVAL',
    'FLIGHT_DEPARTURE',
    'HOTEL',
    'HOTEL_ROOM_TYPE',
    'INVITE',
    'MAP_PIN',
    'MEMBERSHIP',
    'MULTIPLE_PEOPLE',
    'OFFER',
    'OPEN_IN_NEW',
    'PERSON',
    'PHONE',
    'RESTAURANT_ICON',
    'SHOPPING_CART',
    'STAR',
    'STORE',
    'TICKET',
    'TRAIN',
    'VIDEO_CAMERA',
    'VIDEO_PLAY',
  ),
  'iconUrl?': 'string',
  'name?': 'string',
  'onClick?': OnClickSchema,
})

export type ImageButton = typeof ImageButtonSchema.infer

export const TextButtonSchema = type({
  'altText?': type('string').describe(
    'The alternative text used for accessibility Next field number: 7.',
  ),
  'backgroundColor?': type('string').describe(
    "Optional color of the button's background in RAISE mode. The default is the secondary color from addon's manifest.",
  ),
  'disabled?': 'boolean',
  'onClick?': OnClickSchema,
  'style?': "'UNSPECIFIED' | 'TEXT' | 'FILLED'",
  'text?': type('string').describe('Text color can be set via HTML markup.'),
})

export type TextButton = typeof TextButtonSchema.infer

export const ButtonSchema = type({
  'imageButton?': ImageButtonSchema,
  'textButton?': TextButtonSchema,
})

export type Button = typeof ButtonSchema.infer

export const FixedFooterSchema = type({
  'buttons?': type(ButtonSchema).array(),
  'primaryButton?': TextButtonSchema,
  'secondaryButton?': TextButtonSchema,
}).describe('A persistent (sticky) footer that is added to the bottom of the card.')

export type FixedFooter = typeof FixedFooterSchema.infer

export const CardHeaderSchema = type({
  'imageAltText?': type('string').describe(
    'The alternative text of this image which will be used for accessibility.',
  ),
  'imageStyle?': "'CROP_TYPE_NOT_SET' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  'imageUrl?': 'string',
  'subtitle?': 'string',
  'title?': type('string').describe(
    'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines. The header is rendered in collapsed and detailed view.',
  ),
})

export type CardHeader = typeof CardHeaderSchema.infer

export const DateTimePickerSchema = type({
  'label?': type('string').describe('The label for the field, which is displayed to the user.'),
  'name?': type('string').describe(
    'The name of the text field which is used in FormInput, and uniquely identifies this input.',
  ),
  'onChange?': FormActionSchema.describe(
    'Triggered when the user clicks on the Save, or Clear button from the date / time picker dialog. Will only be triggered if the value changed as a result of the Save / Clear operation.',
  ),
  'timezoneOffsetDate?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The number representing the time-zone offset from UTC, in minutes. If set, the value_ms_epoch will be displayed in the specified time zone. If not set, it will use the user's timezone setting in client side.",
  ),
  'type?': type("'UNSPECIFIED_TYPE' | 'DATE_AND_TIME' | 'DATE_ONLY' | 'TIME_ONLY'").describe(
    'The type of the DateTimePicker.',
  ),
  'valueMsEpoch?': type('string').describe(
    'The value to display which can be the default value before user input or previous user input. It is represented in milliseconds (Epoch time). - For DATE_AND_TIME type, the full epoch value is used. - For DATE_ONLY type, only date of the epoch time is used. - For TIME_ONLY type, only time of the epoch time is used. For example, you can set epoch time to 3 * 60 * 60 * 1000 to represent 3am.',
  ),
})

export type DateTimePicker = typeof DateTimePickerSchema.infer

export const DividerSchema = type({})

export type Divider = typeof DividerSchema.infer

export const BorderStyleSchema = type({
  'cornerRadius?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The corner radius for the border.',
  ),
  'strokeColor?': type('string').describe('The colors to use when the type is STROKE.'),
  'type?': type("'BORDER_TYPE_NOT_SET' | 'NO_BORDER' | 'STROKE'").describe('The border type.'),
}).describe('Represents a complete border style that can be applied to widgets.')

export type BorderStyle = typeof BorderStyleSchema.infer

export const ImageCropStyleSchema = type({
  'aspectRatio?': type('number').describe(
    'The aspect ratio to use if the crop type is RECTANGLE_CUSTOM.',
  ),
  'type?': type(
    "'CROP_TYPE_NOT_SET' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  ).describe('The crop type.'),
}).describe('Represents a crop style that can be applied to an image.')

export type ImageCropStyle = typeof ImageCropStyleSchema.infer

export const ImageComponentSchema = type({
  'altText?': 'string',
  'borderStyle?': BorderStyleSchema,
  'cropStyle?': ImageCropStyleSchema,
  'imageUrl?': 'string',
}).describe(
  'NOTE: Through future refactoring work, this image component will eventually be used in the Image widget, and will likely replace the Icon proto as well.',
)

export type ImageComponent = typeof ImageComponentSchema.infer

export const GridItemSchema = type({
  'identifier?': type('string').describe(
    "A user-specified identifier for this grid item. This identifier will be returned in the parent Grid's on_click callback's parameters.",
  ),
  'image?': ImageComponentSchema,
  'layout?': "'NOT_SET' | 'TEXT_BELOW' | 'TEXT_ABOVE'",
  'subtitle?': 'string',
  'textAlignment?': "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
  'title?': type('string').describe('Text properties.'),
})

export type GridItem = typeof GridItemSchema.infer

export const GridSchema = type({
  'borderStyle?': BorderStyleSchema.describe('The border style to apply to each grid item.'),
  'items?': type(GridItemSchema).array().describe('The items to display in the grid.'),
  'numColumns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of columns to display in the grid. Note that a default value will be used if this field is not specified, and that default value will be different depending on where the grid is shown (dialog vs companion).',
  ),
  'onClick?': OnClickSchema.describe(
    "This callback will be reused by each individual GridItem, but with the item's identifier and index in the items list added to the callback's parameters.",
  ),
  'title?': type('string').describe('The text to display in the grid header.'),
})

export type Grid = typeof GridSchema.infer

export const ImageSchema = type({
  'altText?': type('string').describe(
    'The alternative text of this image which will be used for accessibility.',
  ),
  'aspectRatio?': type('number').describe('The aspect ratio of this image (width/height).'),
  'imageUrl?': type('string').describe(
    'Image url specified by developers. Server side, we will wrap with FIFE so client apps can configure size/cropping/etc.',
  ),
  'onClick?': OnClickSchema,
})

export type Image = typeof ImageSchema.infer

export const ImageKeyValueSchema = type({
  'icon?': type.enumerated(
    'NONE',
    'AIRPLANE',
    'BOOKMARK',
    'BUS',
    'CAR',
    'CLOCK',
    'CONFIRMATION_NUMBER_ICON',
    'DOLLAR',
    'DESCRIPTION',
    'EDIT',
    'EDIT_NOTE',
    'EMAIL',
    'EVENT_PERFORMER',
    'EVENT_SEAT',
    'FLIGHT_ARRIVAL',
    'FLIGHT_DEPARTURE',
    'HOTEL',
    'HOTEL_ROOM_TYPE',
    'INVITE',
    'MAP_PIN',
    'MEMBERSHIP',
    'MULTIPLE_PEOPLE',
    'OFFER',
    'OPEN_IN_NEW',
    'PERSON',
    'PHONE',
    'RESTAURANT_ICON',
    'SHOPPING_CART',
    'STAR',
    'STORE',
    'TICKET',
    'TRAIN',
    'VIDEO_CAMERA',
    'VIDEO_PLAY',
  ),
  'iconUrl?': 'string',
  'onClick?': OnClickSchema,
  'text?': 'string',
}).describe('This is deprecated and please use KeyValue.')

export type ImageKeyValue = typeof ImageKeyValueSchema.infer

export const IconImageSchema = type({
  'altText?': type('string').describe(
    'The alternative text of this icon_url which will be used for accessibility.',
  ),
  'icon?': type.enumerated(
    'NONE',
    'AIRPLANE',
    'BOOKMARK',
    'BUS',
    'CAR',
    'CLOCK',
    'CONFIRMATION_NUMBER_ICON',
    'DOLLAR',
    'DESCRIPTION',
    'EDIT',
    'EDIT_NOTE',
    'EMAIL',
    'EVENT_PERFORMER',
    'EVENT_SEAT',
    'FLIGHT_ARRIVAL',
    'FLIGHT_DEPARTURE',
    'HOTEL',
    'HOTEL_ROOM_TYPE',
    'INVITE',
    'MAP_PIN',
    'MEMBERSHIP',
    'MULTIPLE_PEOPLE',
    'OFFER',
    'OPEN_IN_NEW',
    'PERSON',
    'PHONE',
    'RESTAURANT_ICON',
    'SHOPPING_CART',
    'STAR',
    'STORE',
    'TICKET',
    'TRAIN',
    'VIDEO_CAMERA',
    'VIDEO_PLAY',
  ),
  'iconUrl?': 'string',
  'imageStyle?': type(
    "'CROP_TYPE_NOT_SET' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  ).describe(
    'The image cropping style. Note that icons with a CIRCLE style are rendered larger than the default icon size.',
  ),
})

export type IconImage = typeof IconImageSchema.infer

export const SwitchWidgetSchema = type({
  'controlType?': "'UNSPECIFIED' | 'SWITCH' | 'CHECKBOX'",
  'name?': type('string').describe(
    'The name of the switch widget which is will be used in FormInput.',
  ),
  'onChange?': FormActionSchema,
  'selected?': 'boolean',
  'value?': type('string').describe('The value is what is passed back in apps script callback.'),
})

export type SwitchWidget = typeof SwitchWidgetSchema.infer

export const KeyValueSchema = type({
  'bottomLabel?': type('string').describe('Formatted text supported.'),
  'button?': ButtonSchema,
  'content?': type('string').describe('Formatted text supported and always required.'),
  'contentMultiline?': 'boolean',
  'endIcon?': IconImageSchema,
  'icon?': type.enumerated(
    'NONE',
    'AIRPLANE',
    'BOOKMARK',
    'BUS',
    'CAR',
    'CLOCK',
    'CONFIRMATION_NUMBER_ICON',
    'DOLLAR',
    'DESCRIPTION',
    'EDIT',
    'EDIT_NOTE',
    'EMAIL',
    'EVENT_PERFORMER',
    'EVENT_SEAT',
    'FLIGHT_ARRIVAL',
    'FLIGHT_DEPARTURE',
    'HOTEL',
    'HOTEL_ROOM_TYPE',
    'INVITE',
    'MAP_PIN',
    'MEMBERSHIP',
    'MULTIPLE_PEOPLE',
    'OFFER',
    'OPEN_IN_NEW',
    'PERSON',
    'PHONE',
    'RESTAURANT_ICON',
    'SHOPPING_CART',
    'STAR',
    'STORE',
    'TICKET',
    'TRAIN',
    'VIDEO_CAMERA',
    'VIDEO_PLAY',
  ),
  'iconAltText?': type('string').describe(
    'The alternative text of this icon_url which will be used for accessibility.',
  ),
  'iconUrl?': 'string',
  'imageStyle?': "'CROP_TYPE_NOT_SET' | 'SQUARE' | 'CIRCLE' | 'RECTANGLE_CUSTOM' | 'RECTANGLE_4_3'",
  'onClick?': OnClickSchema.describe('Only the top/bottom label + content region is clickable.'),
  'startIcon?': IconImageSchema.describe('The optional icon to display before the text content.'),
  'switchWidget?': SwitchWidgetSchema,
  'topLabel?': type('string').describe('Formatted text supported.'),
})

export type KeyValue = typeof KeyValueSchema.infer

export const MenuItemSchema = type({
  'selected?': 'boolean',
  'text?': type('string').describe('The text to be displayed.'),
  'value?': type('string').describe(
    'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
  ),
})

export type MenuItem = typeof MenuItemSchema.infer

export const MenuSchema = type({
  'items?': type(MenuItemSchema).array(),
  'label?': type('string').describe(
    'Label used to be displayed ahead of the menu. It is optional.',
  ),
  'name?': type('string').describe(
    'The name of the text field which is will be used in FormInput.',
  ),
  'onChange?': FormActionSchema.describe(
    'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
  ),
}).describe('This is deprecated and please use SelectionControl by setting type to DROPDOWN.')

export type Menu = typeof MenuSchema.infer

export const SelectionItemSchema = type({
  'selected?': type('boolean').describe(
    'If more than one items are selected for RADIO_BUTTON and DROPDOWN, the first selected item is treated as sElected and the after ones are all ignored.',
  ),
  'text?': type('string').describe('The text to be displayed.'),
  'value?': type('string').describe(
    'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
  ),
})

export type SelectionItem = typeof SelectionItemSchema.infer

export const SelectionControlSchema = type({
  'items?': type(SelectionItemSchema)
    .array()
    .describe('For radio button, at most one of the items will be selected.'),
  'label?': type('string').describe(
    'Label used to be displayed ahead of the selection control. It is optional.',
  ),
  'name?': type('string').describe(
    'The name of the text field which is will be used in FormInput.',
  ),
  'onChange?': FormActionSchema.describe(
    'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
  ),
  'type?': "'CHECK_BOX' | 'RADIO_BUTTON' | 'SWITCH' | 'DROPDOWN'",
})

export type SelectionControl = typeof SelectionControlSchema.infer

export const AutoCompleteItemSchema = type({ 'text?': 'string' })

export type AutoCompleteItem = typeof AutoCompleteItemSchema.infer

export const AutoCompleteSchema = type({ 'items?': type(AutoCompleteItemSchema).array() })

export type AutoComplete = typeof AutoCompleteSchema.infer

export const TextFieldSchema = type({
  'autoComplete?': AutoCompleteSchema.describe(
    'The initial set of auto complete items without any user input.',
  ),
  'autoCompleteCallback?': FormActionSchema.describe(
    "The refresh function which returns AutoComplete based on the user's input text. If the callback is not specified, auto complete will be purely done in client side based on the auto_complete items.",
  ),
  'autoCompleteMultipleSelections?': type('boolean').describe(
    'When set to true, a user can input multiple auto-complet items.',
  ),
  'hintText?': 'string',
  'label?': type('string').describe(
    'One of label or hint_text is required to be specified by the developers.',
  ),
  'maxLines?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': type('string').describe(
    'The name of the text field which is will be used in FormInput.',
  ),
  'onChange?': FormActionSchema,
  'type?': "'SINGLE_LINE' | 'MULTIPLE_LINE'",
  'value?': type('string').describe('The default value when no input from user.'),
})

export type TextField = typeof TextFieldSchema.infer

export const TextKeyValueSchema = type({
  'key?': 'string',
  'onClick?': OnClickSchema,
  'text?': 'string',
}).describe('This is deprecated and please use KeyValue.')

export type TextKeyValue = typeof TextKeyValueSchema.infer

export const TextParagraphSchema = type({ 'text?': 'string' })

export type TextParagraph = typeof TextParagraphSchema.infer

export const WidgetMarkupSchema = type({
  'buttons?': type(ButtonSchema)
    .array()
    .describe('buttons is also oneof data and only one of these fields should be set.'),
  'dateTimePicker?': DateTimePickerSchema,
  'divider?': DividerSchema,
  'grid?': GridSchema,
  'horizontalAlignment?': type(
    "'HORIZONTAL_ALIGNMENT_UNSPECIFIED' | 'START' | 'CENTER' | 'END'",
  ).describe('The horizontal alignment of this widget.'),
  'image?': ImageSchema,
  'imageKeyValue?': ImageKeyValueSchema,
  'keyValue?': KeyValueSchema,
  'menu?': MenuSchema.describe('Input Widgets'),
  'selectionControl?': SelectionControlSchema,
  'textField?': TextFieldSchema,
  'textKeyValue?': TextKeyValueSchema,
  'textParagraph?': TextParagraphSchema.describe('Read-only Widgets'),
})

export type WidgetMarkup = typeof WidgetMarkupSchema.infer

export const SectionSchema = type({
  'collapsable?': type('boolean').describe(
    'Indicating whether this section is collapsable. If a section is collapsable, the description must be given.',
  ),
  'description?': type('string').describe('The header of the section, text formatted supported.'),
  'numUncollapsableWidgets?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of uncollapsable widgets. For example, when a section contains 5 widgets and the num_uncollapsable_widget are set to be 2, The first 2 widgets will always shown and the last 3 is collapsed as default. Only when collapsable is set to be true, the num_uncollapsable_widget will be taken into account.',
  ),
  'widgets?': type(WidgetMarkupSchema)
    .array()
    .describe('A section must contain at least 1 widget.'),
}).describe(
  'Sections are separated by a line divider. They contain a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, AddOns have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
)

export type Section = typeof SectionSchema.infer

export const CardSchema = type({
  'cardActions?': type(CardActionSchema).array(),
  'displayStyle?': "'DISPLAY_STYLE_UNSPECIFIED' | 'PEEK' | 'REPLACE'",
  'fixedFooter?': FixedFooterSchema,
  'header?': CardHeaderSchema,
  'name?': type('string').describe('Name of the card used in CardNavigation.pop_to_card_name.'),
  'peekCardHeader?': CardHeaderSchema.describe(
    'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards.',
  ),
  'sections?': type(SectionSchema).array(),
})

export type Card = typeof CardSchema.infer

export const ToolbarSchema = type({
  'color?': type('string').describe('Background color of the toolbar in RBG hex representation.'),
  'iconUrl?': 'string',
  'name?': 'string',
}).describe(
  'The Toolbar markup has been deprecated. The information is now specified in the manifest.',
)

export type Toolbar = typeof ToolbarSchema.infer

export const ContextualAddOnMarkupSchema = type({
  'cards?': type(CardSchema)
    .array()
    .describe('A card must contain a header and at least 1 section.'),
  'toolbar?': ToolbarSchema.describe('Deprecated.'),
}).describe(
  'The markup for developers to specify the contents of a contextual AddOn. A contextual AddOn is triggered in context of an email. For that email, there can be N items that are associated with the email (e.g. contacts, sales lead, meeting information). Each item is represented as a "card". A card has two views, collapsed and detailed. If there are more than 1 card, the cards are show as a list of collapsed views. The end user can expand into the detailed view for each of those cards. In the detailed view, developers have the freedom to use a variety of "widgets" to construct it. The model here is to restrict (make consistent for end users) the navigation of the N cards but providing developers the freedom to build the detailed view that can best represent their use case/content. Go http://go/aoig-widgets1 to see the mocks. Post v1, we plan to support new AddOn use cases that will require different and separate \'templates\'. For example, a compose triggered AddOn which will support a new set of use cases with different user interaction patterns. As a result, we will likely need a very different template than this one.',
)

export type ContextualAddOnMarkup = typeof ContextualAddOnMarkupSchema.infer

export const AttachmentSchema = type({
  'addOnData?': GoogleChatV1ContextualAddOnMarkupSchema.describe(
    'Revised version of Gmail AddOn attachment approved by API design review.',
  ),
  'appId?': UserIdSchema.describe(
    'The userId for the bot/app that created this data, to be used for attribution of attachments when the attachment was not created by the message sender.',
  ),
  'attachmentId?': type('string').describe(
    'To identify an attachment within repeated in a message',
  ),
  'cardAddOnData?': AppsDynamiteStorageCardSchema.describe(
    'Card AddOn attachment with the possibility for specifying editable widgets.',
  ),
  'deprecatedAddOnData?': ContextualAddOnMarkupSchema.describe(
    'Deprecated version of Gmail AddOn attachment.',
  ),
  'slackData?': AppsDynamiteV1ApiCompatV1AttachmentSchema.describe('Slack attachment.'),
  'slackDataImageUrlHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The height of image url as fetched by fife. This field is asynchronously filled.'),
}).describe('Attachments that follow the message text.')

export type Attachment = typeof AttachmentSchema.infer

export const CaribouAttributeValueSchema = type({
  'booleanValue?': type('boolean').describe(
    'Tags 1 through 15 are reserved for the most commonly used fields.',
  ),
  'intValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'longValue?': 'string',
  'rawByteValue?': type('string').describe(
    'Generally, applications should avoid storing raw bytes and instead store structured data as protocol buffer extensions. This both reduces the amount of ad-hoc attribute parsing code as well as eliminates an intermediate copy of the data when deserializing the value. The rawByteValue field is mainly provided for compatibility with attributes stored before the introduction of the Attribute.Value.',
  ),
  'stringValue?': 'string',
})

export type CaribouAttributeValue = typeof CaribouAttributeValueSchema.infer

export const AttributeSchema = type({
  'name?': type('string').describe(
    'The name of the attribute. Required - If a write is attempted with an empty string, the server will return an error.',
  ),
  'value?': CaribouAttributeValueSchema,
}).describe(
  'An Attribute is a piece of data attached an Item. Attributes are opaque to the Starbox and have no effect on, nor are they effected by, message storage, indexing, or search. ',
)

export type Attribute = typeof AttributeSchema.infer

export const MultiKeySchema = type({
  'clientAssignedPermId?': type('string').describe('A client-assigned string based key.'),
  'serverId?': type('string').describe(
    'A server-assigned ID. This ID must be used only by Gmail and is constructed using millesecond ts << 20 + randomness. The ID affects the sort order of the index.',
  ),
}).describe(
  'A union-like type for identifiying an object in storage. MultiKeys contain multiple key fields, each in a separate key space. At least one key field must be set. More than one key field may be set as long as all key values refer to the same object. All objects in storage have unique server_id keys. All MultiKeys returned from storage to storage clients will always have the server_id field set. When creating an object, if a MultiKey without a server_id is supplied to storage, the storage system will auto-assign a server ID to the new object. For all other storage requests (i.e. those not creating new objects), clients may omit server_id (as long as they supply another key). Instead of server ids, clients can specify string based client_assigned_perm_id keys. Mail message drafts are a prime example of these kinds of objects. Each time a user saves a new version of a draft, the storage system needs to create a new object with the updated draft content and needs to delete the object containing the old content. The new object gets a new SERVER_ID but should get the same CLIENT_ASSIGNED_PERM_ID as the now-deleted object containing the old content. Carrying forward the perm ID allows it to be used to consistently refer to the same logical object across revisions. These perm IDs save sync clients from having to deal with changing object IDs. For example, assume there\'s a mail message in storage with SERVER_ID = 123 and CLIENT_ASSIGNED_PERM_ID = "foo". The following are all valid ways of addressing the object using MultiKeys: 1) MultiKey { server_id = 123 } 2) MultiKey { server_id = 123, client_assigned_perm_id = "foo" } 3) MultiKey { client_assigned_perm_id = "foo" } Multikeys are never serialized in the storage. The individual keys are extracted and processed separately. Both the integer ids as well as string ids are indexed for efficient retrieval using the same fields in the backend. See go/tingle-multikeys for more information on background and motivation.',
)

export type MultiKey = typeof MultiKeySchema.infer

export const AttributeRemovedSchema = type({
  'attributeId?': 'string',
  'messageKeys?': type(MultiKeySchema).array(),
}).describe('An attribute was deleted from some (subset of the) messages in this thread.')

export type AttributeRemoved = typeof AttributeRemovedSchema.infer

export const AttributeSetSchema = type({
  'attributeId?': 'string',
  'attributeValue?': type('string').describe(
    'The serialized attribute_value as persisted in the storage layer. The application is responsible for deserializing it to an Attribute.Value if appropriate.',
  ),
  'messageKeys?': type(MultiKeySchema).array(),
}).describe('An attribute was added to some (subset of the) messages in this thread.')

export type AttributeSet = typeof AttributeSetSchema.infer

export const AttributesSchema = type({ 'attribute?': type(AttributeSchema).array() })

export type Attributes = typeof AttributesSchema.infer

export const AuditLoggingSettingsSchema = type({
  'logAdminReadActions?': type('boolean').describe(
    'Indicates whether audit logging is on/off for admin activity read APIs i.e. Get/List DataSources, Get/List SearchApplications etc.',
  ),
  'logDataReadActions?': type('boolean').describe(
    'Indicates whether audit logging is on/off for data access read APIs i.e. ListItems, GetItem etc.',
  ),
  'logDataWriteActions?': type('boolean').describe(
    'Indicates whether audit logging is on/off for data access write APIs i.e. IndexItem etc.',
  ),
  'project?': type('string').describe(
    'The resource name of the GCP Project to store audit logs. Cloud audit logging will be enabled after project_name has been updated through CustomerService. Format: projects/{project_id}',
  ),
}).describe('Represents the settings for Cloud audit logging')

export type AuditLoggingSettings = typeof AuditLoggingSettingsSchema.infer

export const EventAnnotationSchema = type({
  'type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'string',
})

export type EventAnnotation = typeof EventAnnotationSchema.infer

export const ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema = type({
  'filename?': 'string',
}).describe('An attachment uploaded in Dynamite and its filename.')

export type ChatConserverDynamitePlaceholderMetadataAttachmentMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema = type({}).describe(
  'A bot sent a message in Dynamite.',
)

export type ChatConserverDynamitePlaceholderMetadataBotMessageMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema = type(
  {},
).describe('A Calendar event message in Dynamite.')

export type ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema = type({}).describe(
  'A message was deleted in Dynamite.',
)

export type ChatConserverDynamitePlaceholderMetadataDeleteMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataEditMetadataSchema = type({}).describe(
  'An edit was made in Dynamite.',
)

export type ChatConserverDynamitePlaceholderMetadataEditMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataEditMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema = type({}).describe(
  'A Tasks message in Dynamite.',
)

export type ChatConserverDynamitePlaceholderMetadataTasksMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema = type({
  'meetingUrl?': 'string',
}).describe('A Meet initiated in Dynamite and its URL.')

export type ChatConserverDynamitePlaceholderMetadataVideoCallMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema.infer

export const ChatConserverDynamitePlaceholderMetadataSchema = type({
  'attachmentMetadata?': ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema,
  'botMessageMetadata?': ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema,
  'calendarEventMetadata?': ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema,
  'deleteMetadata?': ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema,
  'editMetadata?': ChatConserverDynamitePlaceholderMetadataEditMetadataSchema,
  'spaceUrl?': type('string').describe('The space URL embedded in the localized string.'),
  'tasksMetadata?': ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema,
  'videoCallMetadata?': ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema,
}).describe(
  'Metadata used as inputs to the localization that is performed on Dynamite-originated messages that are incompatible with Hangouts clients. See go/localization-of-system-messages for more details.',
)

export type ChatConserverDynamitePlaceholderMetadata =
  typeof ChatConserverDynamitePlaceholderMetadataSchema.infer

export const GroupLinkSharingModificationEventSchema = type({
  'newStatus?':
    "'UNKNOWN_LINK_SHARING_STATUS' | 'LINK_SHARING_ON' | 'LINK_SHARING_OFF' | 'NOT_AVAILABLE'",
})

export type GroupLinkSharingModificationEvent = typeof GroupLinkSharingModificationEventSchema.infer

export const StoredParticipantIdSchema = type({ 'gaiaId?': 'string' })

export type StoredParticipantId = typeof StoredParticipantIdSchema.infer

export const HangoutEventSchema = type({
  'hangoutDurationSecs?': 'string',
  'mediaType?': "'AUDIO_VIDEO' | 'AUDIO_ONLY' | 'PUSH_TO_TALK'",
  'participantId?': type(StoredParticipantIdSchema).array(),
  'type?':
    "'START_HANGOUT' | 'JOIN_HANGOUT' | 'LEAVE_HANGOUT' | 'END_HANGOUT' | 'HANGOUT_COMING_SOON' | 'ONGOING_HANGOUT'",
})

export type HangoutEvent = typeof HangoutEventSchema.infer

export const InviteAcceptedEventSchema = type({
  'participantId?': type(StoredParticipantIdSchema).array(),
})

export type InviteAcceptedEvent = typeof InviteAcceptedEventSchema.infer

export const MembershipChangeEventSchema = type({
  'leaveReason?': type(
    "'LEAVE_REASON_UNKNOWN' | 'FORCE_HISTORY_POLICY_CHANGE' | 'USER_INITIATED'",
  ).describe('This should only be set when MembershipChange type is LEAVE.'),
  'participantId?': type(StoredParticipantIdSchema).array(),
  'type?': "'JOIN' | 'LEAVE'",
})

export type MembershipChangeEvent = typeof MembershipChangeEventSchema.infer

export const OtrChatMessageEventSchema = type({
  'expirationTimestampUsec?': 'string',
  'kansasRowId?': 'string',
  'kansasVersionInfo?': 'string',
  'messageOtrStatus?': "'OFF_THE_RECORD' | 'ON_THE_RECORD'",
})

export type OtrChatMessageEvent = typeof OtrChatMessageEventSchema.infer

export const OtrModificationEventSchema = type({
  'newOtrStatus?': "'OFF_THE_RECORD' | 'ON_THE_RECORD'",
  'newOtrToggle?': "'ENABLED' | 'DISABLED'",
  'oldOtrStatus?': "'OFF_THE_RECORD' | 'ON_THE_RECORD'",
  'oldOtrToggle?': "'ENABLED' | 'DISABLED'",
})

export type OtrModificationEvent = typeof OtrModificationEventSchema.infer

export const RenameEventSchema = type({ 'newName?': 'string', 'originalName?': 'string' })

export type RenameEvent = typeof RenameEventSchema.infer

export const ChatContentExtensionSchema = type({
  'annotation?': type(EventAnnotationSchema)
    .array()
    .describe('Annotations to decorate this event.'),
  'dynamitePlaceholderMetadata?': ChatConserverDynamitePlaceholderMetadataSchema.describe(
    'This metadata informs how the placeholder string will be localized dynamically in Hangouts. See go/localization-of-system-messages. This is only used as part of REGULAR_CHAT_MESSAGE events.',
  ),
  'eventOtrStatus?': type("'OFF_THE_RECORD' | 'ON_THE_RECORD'").describe(
    'Is this event OnTR or OffTR? Since some events can be ON_THE_RECORD and have an expiration_timestamp (for example enterprise retention users) we need to store the otr status.',
  ),
  'groupLinkSharingModificationEvent?': GroupLinkSharingModificationEventSchema.describe(
    'Group-link sharing toggle event.',
  ),
  'hangoutEvent?': HangoutEventSchema.describe('Audio/video Hangout event.'),
  'inviteAcceptedEvent?': InviteAcceptedEventSchema.describe(
    'Invite accepted events. Note: this is only used ephemerally to sync to Gmail. No actual cent is stored in Papyrus.',
  ),
  'membershipChangeEvent?': MembershipChangeEventSchema.describe('Join/leave events.'),
  'otrChatMessageEvent?': OtrChatMessageEventSchema.describe(
    'Metadata for off-the-record message.',
  ),
  'otrModificationEvent?': OtrModificationEventSchema,
  'renameEvent?': RenameEventSchema,
}).describe('NEXT ID: 12')

export type ChatContentExtension = typeof ChatContentExtensionSchema.infer

export const VoicePhoneNumberI18nDataSchema = type({
  'countryCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The country calling code for this number, as defined by the ITU. For example, this would be 1 for NANPA countries, and 33 for France (for more info see i18n.phonenumbers.PhoneNumber.country_code).',
  ),
  'internationalNumber?': type('string').describe(
    'Display number formatted using the INTERNATIONAL format.',
  ),
  'isValid?': type('boolean').describe(
    "When present, indicates the number is valid according to the libphonenumber's isValidNumber API (see https://code.google.com/p/libphonenumber/).",
  ),
  'nationalNumber?': type('string').describe('Display number formatted using the NATIONAL format.'),
  'regionCode?': type('string').describe(
    'A region (country, territory, continent, etc), as defined by Unicode\'s "CLDR", itself based on ISO 3166 (UN country codes). For details, see https://www.corp.google.com/~engdocs/java/com/google/i18n/identifiers/RegionCode.html',
  ),
  'validationResult?': type(
    "'UNKNOWN' | 'IS_POSSIBLE' | 'INVALID_COUNTRY_CODE' | 'TOO_SHORT' | 'TOO_LONG' | 'IS_POSSIBLE_LOCAL_ONLY' | 'INVALID_LENGTH'",
  ).describe(
    'When set to a non-default value, indicates the validation reason that is set when phone number is invalid (is_valid is false).',
  ),
})

export type VoicePhoneNumberI18nData = typeof VoicePhoneNumberI18nDataSchema.infer

export const VoicePhoneNumberSchema = type({
  'e164?': type('string').describe(
    'E.164 formatted full phone number with leading +. This field also represents encoded form of short telephone numbers in E.164 format. e.g. "911" is encoded as "+1911".',
  ),
  'i18nData?': VoicePhoneNumberI18nDataSchema.describe(
    'Additional data that could be added using the libphonenumber API.',
  ),
}).describe(
  'Represents both long and short phone number that can be called or texted. Short telephone numbers are used to reach local services. Short numbers and their purpose differ from country to country. These numbers in US are in the form of N11 which is a three-digit abbreviated dialing telephone number.',
)

export type VoicePhoneNumber = typeof VoicePhoneNumberSchema.infer

export const DeliveryMediumSchema = type({
  'mediumType?': type(
    "'UNKNOWN_MEDIUM' | 'BABEL_MEDIUM' | 'GOOGLE_VOICE_MEDIUM' | 'LOCAL_SMS_MEDIUM'",
  ).describe(
    'Describes the medium the cent was sent/received. For example, if I receive an SMS via GV, the medium_type will be GV.',
  ),
  'selfPhone?': VoicePhoneNumberSchema.describe(
    'In the case of multiple GV/native numbers, this defines the exact number to send from. It is used to differentiate mediums that have the same type, but different addresses (e.g. two android phones).',
  ),
})

export type DeliveryMedium = typeof DeliveryMediumSchema.infer

export const PackagingServiceClientSchema = type({
  'androidPackageName?': type('string').describe(
    "Android app's package name to generate the deep-link URI.",
  ),
  'iosAppStoreId?': type('string').describe(
    "iOS app's App Store ID to generate the App Store URL when app is not installed on device.",
  ),
  'iosBundleId?': type('string').describe("iOS app's bundle ID to generate the deep-link URI."),
  'type?': type("'ANDROID' | 'IOS'").describe('Type of Google API Console client.'),
}).describe(
  'Developers register a client in Google API Console to get the deep-linking feature on Google+ posts or frames about their apps. The client data is stored in this proto.',
)

export type PackagingServiceClient = typeof PackagingServiceClientSchema.infer

export const DeepLinkDataSchema = type({
  'appId?': type('string').describe('Application ID (or project ID) from Google API Console.'),
  'client?': type(PackagingServiceClientSchema)
    .array()
    .describe(
      'The data for a Google API Console client is entered by a developer during client registration and is stored in PackagingService.',
    ),
  'deepLinkId?': type('string').describe(
    'The ID for non-URL content. Embeds may either have no analogous web presence or prefer a native mobile experience if supported. In the case of no web presence, instead of setting the "url" field of an embed, such developers will set this field and other content fields, e.g. thumbnail, title, description. If set, this field is used to construct the deep-link URI. Note that the native experience is preferred over the web link and the web link is used as a fallback.',
  ),
  'url?': type('string').describe(
    'Analogous web presence. Used as desktop fallback or when no native link data is present.',
  ),
}).describe(
  "Deep-linking data is used to construct a deep-link URI for an activity or frame's embed, such that on click, the user is taken to the right place in a mobile app. If the app is not installed, the user is taken to the app store. If not on mobile, an analogous web uri is used.",
)

export type DeepLinkData = typeof DeepLinkDataSchema.infer

export const ProvenanceSchema = type({
  'annotationBlob?': type('string').describe('Annotation blob from Annotation Service.'),
  'canonicalUrl?': type('string').describe(
    'Canonical url of the retrieved_url, if one was resolved during retrieval, for example, if a rel="canonical" link tag was provided in the retrieved web page.',
  ),
  'inputUrl?': type('string').describe(
    'The url originally passed in the PRS request, which should be used to re-discover the content. Note that this URL may be a forwarding service or link shortener (bit.ly), so it should not be assumed to be canonical, but should be used for navigation back to the original source of the itemscope.',
  ),
  'itemtype?': type('string[]').describe(
    'Contains exact types as parsed, whether or not we recognized that type at parse time. If an itemscope is created by merging SchemaOrg markup and open graph markup then the first itemtype would be schemaorg type, the second would be open graph and so on. example: http://schema.org/VideoObject, og:video.movie Plain text; usually a URL',
  ),
  'retrievedTimestampMsec?': type('string').describe('The server retrieved timestamp (in msec).'),
  'retrievedUrl?': type('string').describe(
    'The final URL that was the actual source of the itemscope, after any redirects.',
  ),
}).describe(
  'This field records where the ItemScope was retrieved, if it was created via a web fetch.',
)

export type Provenance = typeof ProvenanceSchema.infer

export const TransientDataSchema = type({}).describe(
  'Transient generic data that will not be saved on the server.',
)

export type TransientData = typeof TransientDataSchema.infer

export const EmbedClientItemSchema = type({
  'canonicalId?': type('string').describe(
    'The canonical ID of the embed. If absent, the canonical ID is equal to the ID; if present, then the canonical ID represents an "equivalence class" of embeds which really refer to the same object. (For example, the URLs http://www.foo.com/ and http://foo.com/ refer to the same object) This field may be updated periodically by background processes.',
  ),
  'deepLinkData?': DeepLinkDataSchema.describe(
    "Deep-linking data to take the user to the right place in a mobile app. This is only used for preview and attribution. Links that are specific to a given embed type should live on that specific embed's proto by using Link. See http://goto.google.com/mariana-design.",
  ),
  'id?': type('string').describe(
    'The ID of the embed. This corresponds to the schema.org ID, as represented in the ItemScope.id field.',
  ),
  'provenance?': ProvenanceSchema.describe(
    "The provenance of the embed, populated when the embed originated from a web fetch. The provenance captures information about the web page the embed had originated, like the URL that was retrieved and the retrieved URL's canonical form. This is useful in the case where the URL shared by the URL redirects (e.g., in the case of a shortened URL).",
  ),
  'renderId?': type('string').describe(
    'The ID used to identify the embed during rendering. This field will match ID, if set, otherwise it will be the ID of the parent activity. This field is only populated on the server for client use and is not persisted to storage.',
  ),
  'signature?': type('string').describe('Signature of the embed, used for verification.'),
  'transientData?': TransientDataSchema.describe(
    'Transient generic data that will not be saved on the server.',
  ),
  'type?': type(
    type.enumerated(
      'UNKNOWN',
      'ACTION_V2',
      'ADD_ACTION_V2',
      'AGGREGATE_RATING_V2',
      'ARTICLE_V2',
      'ASSESS_ACTION_V2',
      'AUDIO_OBJECT_V2',
      'BASIC_INTERACTION_V2',
      'BLOG_POSTING_V2',
      'BLOG_V2',
      'BOOK_V2',
      'BUY_ACTION_V2',
      'CHECK_IN_ACTION_V2',
      'CHECKIN_V2',
      'COLLEXION_V2',
      'COMMENT_ACTION_V2',
      'COMMENT_V2',
      'COMMUNICATE_ACTION_V2',
      'CONSUME_ACTION_V2',
      'CREATE_ACTION_V2',
      'CREATIVE_WORK_V2',
      'DISCOVER_ACTION_V2',
      'DOCUMENT_OBJECT_V2',
      'DRAWING_OBJECT_V2',
      'DRIVE_OBJECT_V2',
      'EMOTISHARE_V2',
      'ENTRY_POINT_V2',
      'EVENT_TIME_V2',
      'EVENT_V2',
      'FILE_OBJECT_V2',
      'FIND_ACTION_V2',
      'FINANCIAL_QUOTE_V2',
      'FORM_OBJECT_V2',
      'GEO_COORDINATES_V2',
      'GOOGLE_OFFER_V2',
      'HANGOUT_CHAT_MESSAGE',
      'HANGOUT_QUOTE',
      'HANGOUT_V2',
      'HOA_PLUS_EVENT_V2',
      'IMAGE_OBJECT_V2',
      'INTERACT_ACTION_V2',
      'INTERACTION_V2',
      'LISTEN_ACTION_V2',
      'LOCAL_BUSINESS_V2',
      'LOCAL_PLUS_PHOTO_ALBUM_V2',
      'MAGAZINE_V2',
      'MEDIA_OBJECT_V2',
      'MOBILE_APPLICATION_V2',
      'MOVIE_V2',
      'MUSIC_ALBUM_V2',
      'MUSIC_GROUP_V2',
      'MUSIC_PLAYLIST_V2',
      'MUSIC_RECORDING_V2',
      'NEWS_ARTICLE_V2',
      'OFFER_V2',
      'ORGANIZATION_V2',
      'ORGANIZE_ACTION_V2',
      'PERSON_V2',
      'PLACE_REVIEW_V2',
      'PLACE_V2',
      'PLAN_ACTION_V2',
      'PLAY_MUSIC_ALBUM_V2',
      'PLAY_MUSIC_TRACK_V2',
      'PLAY_OBJECT_V2',
      'PLUS_AUDIO_V2',
      'PLUS_EVENT_V2',
      'PLUS_MEDIA_COLLECTION_V2',
      'PLUS_MEDIA_OBJECT_V2',
      'PLUS_PAGE_V2',
      'PLUS_PHOTOS_ADDED_TO_COLLECTION_V2',
      'PLUS_PHOTO_ALBUM_V2',
      'PLUS_PHOTO_COLLECTION_V2',
      'PLUS_PHOTO_V2',
      'PLUS_POST_V2',
      'PLUS_RESHARE_V2',
      'PLUS_SOFTWARE_APPLICATION_V2',
      'POLL_OPTION_V2',
      'POLL_V2',
      'POSTAL_ADDRESS_V2',
      'PRESENTATION_OBJECT_V2',
      'PRODUCT_REVIEW_V2',
      'RATING_V2',
      'REACT_ACTION_V2',
      'RESERVATION_V2',
      'RESERVE_ACTION_V2',
      'REVIEW_V2',
      'REVIEW_ACTION_V2',
      'SOFTWARE_APPLICATION_V2',
      'SPREADSHEET_OBJECT_V2',
      'SQUARE_INVITE_V2',
      'SQUARE_V2',
      'STICKER_V2',
      'STORY_V2',
      'THING_V2',
      'TRADE_ACTION_V2',
      'DEPRECATED_TOUR_OBJECT_V2',
      'TV_EPISODE_V2',
      'TV_SERIES_V2',
      'UPDATE_ACTION_V2',
      'VIEW_ACTION_V2',
      'VIDEO_OBJECT_V2',
      'VIDEO_GALLERY_V2',
      'WANT_ACTION_V2',
      'WEB_PAGE_V2',
      'WRITE_ACTION_V2',
      'YOUTUBE_CHANNEL_V2',
      'GOOGLE_USER_PHOTO_V2',
      'GOOGLE_USER_PHOTO_ALBUM',
      'GOOGLE_PHOTO_RECIPE',
      'THING',
      'CREATIVE_WORK',
      'EVENT',
      'INTANGIBLE',
      'ORGANIZATION',
      'PERSON',
      'PLACE',
      'PRODUCT',
      'ARTICLE',
      'BLOG_POSTING',
      'NEWS_ARTICLE',
      'SCHOLARLY_ARTICLE',
      'BLOG',
      'BOOK',
      'COMMENT',
      'ITEM_LIST',
      'MAP',
      'MEDIA_OBJECT',
      'AUDIO_OBJECT',
      'IMAGE_OBJECT',
      'MUSIC_VIDEO_OBJECT',
      'VIDEO_OBJECT',
      'MOVIE',
      'MUSIC_PLAYLIST',
      'MUSIC_ALBUM',
      'MUSIC_RECORDING',
      'PAINTING',
      'PHOTOGRAPH',
      'RECIPE',
      'REVIEW',
      'SCULPTURE',
      'SOFTWARE_APPLICATION',
      'MOBILE_APPLICATION',
      'WEB_APPLICATION',
      'TV_EPISODE',
      'TV_SEASON',
      'TV_SERIES',
      'WEB_PAGE',
      'ABOUT_PAGE',
      'CHECKOUT_PAGE',
      'COLLECTION_PAGE',
      'IMAGE_GALLERY',
      'VIDEO_GALLERY',
      'CONTACT_PAGE',
      'ITEM_PAGE',
      'PROFILE_PAGE',
      'SEARCH_RESULTS_PAGE',
      'WEB_PAGE_ELEMENT',
      'SITE_NAVIGATION_ELEMENT',
      'TABLE',
      'WP_AD_BLOCK',
      'WP_FOOTER',
      'WP_HEADER',
      'WP_SIDEBAR',
      'APP_INVITE',
      'EMOTISHARE',
      'BUSINESS_EVENT',
      'CHILDRENS_EVENT',
      'COMEDY_EVENT',
      'DANCE_EVENT',
      'EDUCATION_EVENT',
      'FESTIVAL',
      'FOOD_EVENT',
      'LITERARY_EVENT',
      'MUSIC_EVENT',
      'SALE_EVENT',
      'SOCIAL_EVENT',
      'SPORTS_EVENT',
      'THEATER_EVENT',
      'VISUAL_ARTS_EVENT',
      'RESERVATION',
      'TRAVEL_EVENT',
      'CORPORATION',
      'EDUCATIONAL_ORGANIZATION',
      'COLLEGE_OR_UNIVERSITY',
      'ELEMENTARY_SCHOOL',
      'HIGH_SCHOOL',
      'MIDDLE_SCHOOL',
      'PRESCHOOL',
      'SCHOOL',
      'GOVERNMENT_ORGANIZATION',
      'LOCAL_BUSINESS',
      'ANIMAL_SHELTER',
      'AUTOMOTIVE_BUSINESS',
      'AUTO_BODY_SHOP',
      'AUTO_DEALER',
      'AUTO_PARTS_STORE',
      'AUTO_RENTAL',
      'AUTO_REPAIR',
      'AUTO_WASH',
      'GAS_STATION',
      'MOTORCYCLE_DEALER',
      'MOTORCYCLE_REPAIR',
      'CHILD_CARE',
      'DRY_CLEANING_OR_LAUNDRY',
      'EMERGENCY_SERVICE',
      'FIRE_STATION',
      'HOSPITAL',
      'POLICE_STATION',
      'EMPLOYMENT_AGENGY',
      'ENTERTAINMENT_BUSINESS',
      'ADULT_ENTERTAINMENT',
      'AMUSEMENT_PARK',
      'ART_GALLERY',
      'CASINO',
      'COMEDY_CLUB',
      'MOVIE_THEATER',
      'NIGHT_CLUB',
      'FINANCIAL_SERVICE',
      'ACCOUNTING_SERVICE',
      'AUTOMATED_TELLER',
      'BANK_OR_CREDIT_UNION',
      'INSURANCE_AGENCY',
      'FOOD_ESTABLISHMENT',
      'BAKERY',
      'BAR_OR_PUB',
      'BREWERY',
      'CAFE_OR_COFFEE_SHOP',
      'FAST_FOOD_RESTAURANT',
      'ICE_CREAM_SHOP',
      'RESTAURANT',
      'WINERY',
      'GOVERNMENT_OFFICE',
      'POST_OFFICE',
      'HEALTH_AND_BEAUTY_BUSINESS',
      'BEAUTY_SALON',
      'DAY_SPA',
      'HAIR_SALON',
      'HEALTH_CLUB',
      'NAIL_SALON',
      'TATTOO_PARLOR',
      'HOME_AND_CONSTRUCTION_BUSINESS',
      'ELECTRICIAN',
      'GENERAL_CONTRACTOR',
      'HVAC_BUSINESS',
      'HOUSE_PAINTER',
      'LOCKSMITH',
      'MOVING_COMPANY',
      'PLUMBER',
      'ROOFING_CONTRACTOR',
      'INTERNET_CAFE',
      'LIBRARY',
      'LODGING_BUSINESS',
      'BED_AND_BREAKFAST',
      'HOSTEL',
      'HOTEL',
      'MOTEL',
      'MEDICAL_ORGANIZATION',
      'DENTIST',
      'MEDICAL_CLINIC',
      'OPTICIAN',
      'PHARMACY',
      'PHYSICIAN',
      'VETERINARY_CARE',
      'PROFESSIONAL_SERVICE',
      'ATTORNEY',
      'NOTARY',
      'RADIO_STATION',
      'REAL_ESTATE_AGENT',
      'RECYCLING_CENTER',
      'SELF_STORAGE',
      'SHOPPING_CENTER',
      'SPORTS_ACTIVITY_LOCATION',
      'BOWLING_ALLEY',
      'EXERCISE_GYM',
      'GOLF_COURSE',
      'PUBLIC_SWIMMING_POOL',
      'SKI_RESORT',
      'SPORTS_CLUB',
      'STADIUM_OR_ARENA',
      'TENNIS_COMPLEX',
      'STORE',
      'BIKE_STORE',
      'BOOK_STORE',
      'CLOTHING_STORE',
      'COMPUTER_STORE',
      'CONVENIENCE_STORE',
      'DEPARTMENT_STORE',
      'ELECTRONICS_STORE',
      'FLORIST',
      'FURNITURE_STORE',
      'GARDEN_STORE',
      'GROCERY_STORE',
      'HARDWARE_STORE',
      'HOBBY_SHOP',
      'HOME_GOODS_STORE',
      'JEWELRY_STORE',
      'LIQUOR_STORE',
      'MENS_CLOTHING_STORE',
      'MOBILE_PHONE_STORE',
      'MOVIE_RENTAL_STORE',
      'MUSIC_STORE',
      'OFFICE_EQUIPMENT_STORE',
      'OUTLET_STORE',
      'PAWN_SHOP',
      'PET_STORE',
      'SHOE_STORE',
      'SPORTING_GOODS_STORE',
      'TIRE_SHOP',
      'TOY_STORE',
      'WHOLESALE_STORE',
      'TELEVISION_STATION',
      'TOURIST_INFORMATION_CENTER',
      'TRAVEL_AGENCY',
      'PERFORMING_GROUP',
      'MUSIC_GROUP',
      'ADMINISTRATIVE_AREA',
      'CITY',
      'COUNTRY',
      'STATE',
      'CIVIC_STRUCTURE',
      'AIRPORT',
      'AQUARIUM',
      'BEACH',
      'BUS_STATION',
      'BUS_STOP',
      'CAMPGROUND',
      'CEMETERY',
      'CREMATORIUM',
      'EVENT_VENUE',
      'GOVERNMENT_BUILDING',
      'CITY_HALL',
      'COURTHOUSE',
      'DEFENCE_ESTABLISHMENT',
      'EMBASSY',
      'LEGISLATIVE_BUILDING',
      'MUSEUM',
      'MUSIC_VENUE',
      'PARK',
      'PARKING_FACILITY',
      'PERFORMING_ARTS_THEATER',
      'PLACE_OF_WORSHIP',
      'BUDDHIST_TEMPLE',
      'CATHOLIC_CHURCH',
      'CHURCH',
      'HINDU_TEMPLE',
      'MOSQUE',
      'SYNAGOGUE',
      'PLAYGROUND',
      'R_V_PARK',
      'RESIDENCE',
      'APARTMENT_COMPLEX',
      'GATED_RESIDENCE_COMMUNITY',
      'SINGLE_FAMILY_RESIDENCE',
      'TOURIST_ATTRACTION',
      'SUBWAY_STATION',
      'TAXI_STAND',
      'TRAIN_STATION',
      'ZOO',
      'LANDFORM',
      'BODY_OF_WATER',
      'CANAL',
      'LAKE_BODY_OF_WATER',
      'OCEAN_BODY_OF_WATER',
      'POND',
      'RESERVOIR',
      'RIVER_BODY_OF_WATER',
      'SEA_BODY_OF_WATER',
      'WATERFALL',
      'CONTINENT',
      'MOUNTAIN',
      'VOLCANO',
      'LANDMARKS_OR_HISTORICAL_BUILDINGS',
      'USER_INTERACTION',
      'USER_PLUS_ONES',
      'ENUMERATION',
      'BOOK_FORMAT_TYPE',
      'ITEM_AVAILABILITY',
      'OFFER_ITEM_CONDITION',
      'JOB_POSTING',
      'LANGUAGE',
      'OFFER',
      'QUANTITY',
      'DISTANCE',
      'DURATION',
      'ENERGY',
      'MASS',
      'RATING',
      'AGGREGATE_RATING',
      'STRUCTURED_VALUE',
      'CONTACT_POINT',
      'POSTAL_ADDRESS',
      'GEO_COORDINATES',
      'GEO_SHAPE',
      'NUTRITION_INFORMATION',
      'PRESENTATION_OBJECT',
      'DOCUMENT_OBJECT',
      'SPREADSHEET_OBJECT',
      'FORM_OBJECT',
      'DRAWING_OBJECT',
      'PLACE_REVIEW',
      'FILE_OBJECT',
      'PLAY_MUSIC_TRACK',
      'PLAY_MUSIC_ALBUM',
      'MAGAZINE',
      'CAROUSEL_FRAME',
      'PLUS_EVENT',
      'HANGOUT',
      'HANGOUT_BROADCAST',
      'HANGOUT_CONSUMER',
      'CHECKIN',
      'EXAMPLE_OBJECT',
      'SQUARE',
      'SQUARE_INVITE',
      'PLUS_PHOTO',
      'PLUS_PHOTO_ALBUM',
      'LOCAL_PLUS_PHOTO_ALBUM',
      'PRODUCT_REVIEW',
      'FINANCIAL_QUOTE',
      'DEPRECATED_TOUR_OBJECT',
      'PLUS_PAGE',
      'GOOGLE_CHART',
      'PLUS_PHOTOS_ADDED_TO_COLLECTION',
      'RECOMMENDED_PEOPLE',
      'PLUS_POST',
      'DATE',
      'DRIVE_OBJECT_COLLECTION',
      'NEWS_MEDIA_ORGANIZATION',
      'DYNAMITE_ATTACHMENT_METADATA',
      'DYNAMITE_MESSAGE_METADATA',
    ),
  )
    .array()
    .describe(
      'The first value in `type` determines which extension field will be set. When creating an EmbedClientItem, you only need to set the first (primary) type in this field. When the server receives the item, it will populate the full type list using the parent annotations in the ItemType enum.',
    ),
}).describe(
  'Represents an embedded object in an update. This is a wrapper class that can contain a single specific item proto in an extension field. Think of it as a base class like `Message` in Java. Each item proto must declare that it extends this proto: message ExampleObject { option (item_type) = EXAMPLE_OBJECT; extend EmbedClientItem { optional ExampleObject example_object = ; } } See go/es-embeds for details.',
)

export type EmbedClientItem = typeof EmbedClientItemSchema.infer

export const SocialCommonAttachmentAttachmentSchema = type({
  'embedItem?': EmbedClientItemSchema.describe(
    'An embed represents an external entity. See go/es-embeds.',
  ),
  'id?': type('string').describe(
    'An id to uniquely identify an attachment when several attachments are in a collection.',
  ),
}).describe(
  'An Attachment represents a linked entity associated with a piece of social content. This may be a 1st-party or 3rd-party entity. In the Papyrus context, an Attachment is part of a Cent, and sits alongside the main content of the cent, which is represented as a sequence of Segments. Right now an Attachment is just a wrapper around an Embed, but we provide the extra layer of abstraction since, as Embeds move to separate storage in Briefcase, we may want to add additional fields that are not part of the Embed proper, but that (for example) relate to the usage of the linked content within the particular post/cent.',
)

export type SocialCommonAttachmentAttachment = typeof SocialCommonAttachmentAttachmentSchema.infer

export const FormattingSchema = type({
  'bold?': 'boolean',
  'highlight?': type('boolean').describe(
    'This indicates that the segment should be rendered as highlighted or visually emphasized.',
  ),
  'italics?': 'boolean',
  'strikethrough?': 'boolean',
  'style?': type(
    "'UNKNOWN_STYLE' | 'HEADING_1' | 'HEADING_2' | 'HEADING_3' | 'HEADING_4'",
  ).describe(
    'If set, this indicates that the segment should be rendered with the specified style. The absence of an explicit style represents "no style", i.e. the segment can be rendered with the default style chosen by the application.',
  ),
  'underline?': 'boolean',
}).describe('Formatting information for a segment.')

export type Formatting = typeof FormattingSchema.infer

export const HashtagDataSchema = type({ 'searchText?': 'string' }).describe(
  'Hashtag metadata, for HASHTAG segments. For a hashtag, the "text" field should contain the display text, and the search_text field should represent the topic being referenced, without the hash symbol; for example, we might have: text = "#Google" hashtag_data.search_text = "Google" Another example: text = "#pikachu" hashtag_data.search_text = "Pokemon" Both strings should be considered part of the searchable text. In go/sbe, both are indexed and searchable.',
)

export type HashtagData = typeof HashtagDataSchema.infer

export const LinkDataSchema = type({
  'attachment?': SocialCommonAttachmentAttachmentSchema.describe(
    'An Attachment represents the structured entity to which we are linking. It contains an Embed (apps/tacotown/proto/embeds/embed_client.proto) with fields specific to the appropriate type of linked entity. For example, if we are linking to a photo album, the Embed may include the album ID and gaia ID of the creator. Clients that understand the Embed type within the Attachment may construct and/or decorate their link appropriately e.g. to make use of type-specific functionality or first-party integrations. The link_target and (if appropriate) display_url fields must still be set even when an Attachment is present, so that clients who do not know how to interpret the Attachment can fall back to those fields, and render the Segment as an ordinary web link. N.B. Even when an Attachment is present, the intention of a "LINK" Segment is for the Segment to be presented inline with the rest of the text of a post or comment, with a clickable link or other UI suitable for inlining (though the client may modify the UI based on Attachment data, e.g. to add appropriate hovers, icons, etc.). When an entity is intended to be rendered separately from the main body of the post/comment, a separate Attachment proto can be added outside the set of Segments. N.B. Within the Attachment, fields of EmbedClientItem have their own visibility annotations, which should be enforced separately from Segment visibility annotations. See: apps/tacotown/proto/embeds/embed_annotations.proto',
  ),
  'attachmentRenderHint?': type(
    "'ATTACHMENT_RENDER_HINT_UNKNOWN' | 'ATTACHMENT_RENDER_HINT_AFTER' | 'ATTACHMENT_RENDER_HINT_INTERLEAVED'",
  ).describe(
    'The hint to use when rendering the associated attachment. Ignored if there is no associated attachment.',
  ),
  'displayUrl?': type('string').describe(
    "If we wish to show the user a different (e.g. shortened) version of the URL for display purposes, then that version should be set here. If this field isn't set, link_target will be used for both purposes.",
  ),
  'linkTarget?': type('string').describe(
    'link_target is the URL to navigate to when clicked. This could be the original URL, or a URL signed by the GWS URL signing service.',
  ),
  'linkType?': type("'UNKNOWN_LINK_TYPE' | 'SELF_LINK'").describe(
    'LinkType is an optional field that provides additional information regarding link target. For example, link type can be identified as the SELF_LINK when the request was executed from the same link as the link target.',
  ),
  'title?': type('string').describe(
    'Title is an optional field that provides a short string that describes the link or its destination. User interfaces often use title as a tooltip or for accessibility purposes. However, they are of course free to present this data in any form. This field is plain text.',
  ),
}).describe(
  'Link metadata, for LINK segments. Anchor text should be stored in the "text" field of the Segment, which can also serve as a fallback.',
)

export type LinkData = typeof LinkDataSchema.infer

export const CapTokenHolderProtoSchema = type({
  'tokenHmacSha1Prefix?': type('string').describe(
    "The hash of the corresponding capability token. The value is defined to be identical to the one in acl.proto's CapTokenMetadata: 10-byte prefix of HMAC-SHA1 of the token. The HMAC key is the following fixed (non-secret) 512-bit value: 79b1c8f4 82baf523 b8a9ab4a e960f438 c45be041 11f1f222 e8a3f64d aeb05e3d c3576acc ec649194 aede422c 4e48e0d1 ff21234a a6ed6b49 a7fa592e efd7bba3",
  ),
}).describe(
  'Represents a principal which possesses a particular secret string whose cryptographic hash is specified here. CapTokens ("Capability Tokens") are used in ACLProto. It\'s expected that ACLs with CapTokenHolders will strongly enforce them by Keystore-wrapping crypto keys for the corresponding CapTokens.',
)

export type CapTokenHolderProto = typeof CapTokenHolderProtoSchema.infer

export const ChatProtoSchema = type({
  'chatId?': type('string').describe(
    'Chat IDs consist of alphanumeric characters and colons. Currently required.',
  ),
  'memberType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of Chat members to consider, e.g. "all members" vs. "invitee" These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See chat.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with chat. Currently required.',
  ),
}).describe(
  'Represents the invitees or other users associated with a Babel Chat (see http://goto/babel). Corresponds to GroupType CHAT in //social/graph/storage/proto/data.proto.',
)

export type ChatProto = typeof ChatProtoSchema.infer

export const CircleProtoSchema = type({
  'circleId?': type('string').describe(
    "Circle ID is unique only relative to the owner's Gaia ID. Currently required.",
  ),
  'ownerGaiaId?': type('string').describe('The owner of the circle. Currently required.'),
  'requiredConsistencyTimestampUsec?': type('string').describe(
    'If present, then tests for membership in this circle must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this circle supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
  ),
}).describe(
  'Represents a Google+ Circle. Currently (12/2011), a Circle is identical to the ContactGroup with matching parameters, but Circle must only be used for true Circles and not other Focus groups, and should be preferred over ContactGroup where applicable. Soon it may become more efficient to check membership in a Circle than in a ContactGroup (see http://go/superglue). Support for this principal type is currently (12/2011) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
)

export type CircleProto = typeof CircleProtoSchema.infer

export const CloudPrincipalProtoSchema = type({
  'id?': type('string').describe(
    'Format: "{identity-pool}:{subject}#" Details: go/cloud-principal-identifiers',
  ),
}).describe('Principal associated with a Cloud Principal representing third party user.')

export type CloudPrincipalProto = typeof CloudPrincipalProtoSchema.infer

export const ContactGroupProtoSchema = type({
  'groupId?': type('string').describe("Group ID is unique only relative to the owner's Gaia ID."),
  'ownerGaiaId?': 'string',
  'requiredConsistencyTimestampUsec?': type('string').describe(
    'If present, then tests for membership in this ContactGroup must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this group supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
  ),
}).describe(
  'A group of contacts for a given user, as described in http://cs/p#google3/focus/backend/proto/backend.proto Historically (and in still-existing ACLs), this was used to represent Google+ circles as well as contact groups, but this use is now deprecated. New code should use the CIRCLE principal type to represent Google+ circles.',
)

export type ContactGroupProto = typeof ContactGroupProtoSchema.infer

export const EmailOwnerProtoSchema = type({ 'email?': 'string' }).describe(
  'Represents a verified owner of the given email address. Note that a single address may have many owners, and a single user may own many addresses. (All lower-case, in display form -- see com.google.gaia.client.GaiaEmail)',
)

export type EmailOwnerProto = typeof EmailOwnerProtoSchema.infer

export const EventProtoSchema = type({
  'eventId?': type('string').describe(
    'Event IDs consist of alphanumeric characters and colons. Currently required.',
  ),
  'memberType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of Event members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See event.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with event. Currently required.',
  ),
}).describe(
  'Represents the invitees or other users associated with a Google+ Event (see http://goto/events-backend-design).',
)

export type EventProto = typeof EventProtoSchema.infer

export const GaiaGroupProtoSchema = type({ 'groupId?': 'string' })

export type GaiaGroupProto = typeof GaiaGroupProtoSchema.infer

export const GaiaUserProtoSchema = type({ 'userId?': 'string' }).describe(
  'A Gaia account, which may represent a user, device, service account, etc. For prod (@prod.google.com) accounts, use MdbUserProto instead.',
)

export type GaiaUserProto = typeof GaiaUserProtoSchema.infer

export const HostProtoSchema = type({
  'hostName?': type('string').describe('Lower-case, fully qualified hostname.'),
  'hostOwner?': type('string').describe(
    "If present, then any checks that compare this Principal to LOAS peer info must confirm the peer's machine owner is equal to 'host_owner'. If absent, then any peer machine owner is acceptable.",
  ),
}).describe('Represents a single host. Optionally, the MDB owner of the host can be specified.')

export type HostProto = typeof HostProtoSchema.infer

export const LdapGroupProtoSchema = type({ 'groupName?': 'string' })

export type LdapGroupProto = typeof LdapGroupProtoSchema.infer

export const LdapUserProtoSchema = type({ 'userName?': 'string' })

export type LdapUserProto = typeof LdapUserProtoSchema.infer

export const MdbGroupProtoSchema = type({ 'groupName?': 'string' }).describe(
  'An entity from the MDB namespace that is to be interpreted as a group. If using this for authorization, you should do an exact match of the peer role against group_name or any of the names in the Chubby expansion of the MDB group named group_name.',
)

export type MdbGroupProto = typeof MdbGroupProtoSchema.infer

export const MdbUserProtoSchema = type({
  'gaiaId?': type('string').describe(
    'Do not set this field. Contact credentials-eng@ if you believe you absolutely need to use it. This is the @prod.google.com Gaia ID that corresponds to the MDB user, see go/authn-merge for details. This field may always be safely ignored when performing an authorization check.',
  ),
  'userName?': 'string',
}).describe(
  'An entity from the MDB namespace that is to be interpreted as a user. If using this for authorization, you should only do an exact match on the peer role against user_name.',
)

export type MdbUserProto = typeof MdbUserProtoSchema.infer

export const OAuthConsumerProtoSchema = type({ 'domain?': 'string' }).describe(
  "Represents an OAuth consumer, a/k/a AuthSub target. These principals are identified by domain name (e.g., example.com). Historically, Dasher domain GAIA group IDs have been used instead, but that doesn't work: http://go/tricky-gaia-ids",
)

export type OAuthConsumerProto = typeof OAuthConsumerProtoSchema.infer

export const PostiniUserProtoSchema = type({ 'postiniUserId?': 'string' }).describe(
  'See http://s/?fileprint=//depot/google3/security/authentication/postini/auth_token.proto',
)

export type PostiniUserProto = typeof PostiniUserProtoSchema.infer

export const RbacRoleProtoSchema = type({
  'name?': 'string',
  'objectId?': 'string',
  'rbacNamespace?': type('string').describe('DEPRECATED as of 01.11.2019'),
  'rbacRoleName?': type('string').describe(
    'Format: "role/z?" - "role" is the Sphinx globally unique name of the Sphinx role that provisions the RBAC role. - "/z?" suffix indicates which Zanzibar environment stores the role membership data ("/zd": dev, "/zs": staging, "/zp": prod, "/zt": local test instance). Example: "mysystem_myrole/zp"',
  ),
}).describe(
  'Principal associated with a given RBAC role. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
)

export type RbacRoleProto = typeof RbacRoleProtoSchema.infer

export const RbacSubjectProtoSchema = type({
  'username?': type('string').describe('Format "username" without "@domain", e.g., "bogdand".'),
}).describe(
  'Principal associated with a given RBAC subject. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
)

export type RbacSubjectProto = typeof RbacSubjectProtoSchema.infer

export const ResourceRoleProtoSchema = type({
  'applicationId?': 'string',
  'objectId?': 'string',
  'objectPart?': 'string',
  'roleId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe(
  "A type of sharing target that points to some resource's ACL. Used to refer to the set of Principals that have the given privilege ('role_id') for the given resource ('application_id', 'object_id', 'object_part'). The meaning of 'role_id' is interpreted only by implementations of AclRpcService and is usually dependent on 'application_id' All fields except object_part are required. If present, object_part must be non-empty.",
)

export type ResourceRoleProto = typeof ResourceRoleProtoSchema.infer

export const SigningKeyPossessorProtoSchema = type({
  'keymasterKeyType?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('This value must be from the KeyMetadata.Type enum in keymaster.proto.'),
  'serializedVerificationKey?': type('string').describe(
    'The actual verification key bytes corresponding to the above type.',
  ),
  'serializedVerificationKeyset?': type('string').describe(
    'The binary serialized Keymaster SerializedReader of a public keyset. The keyset must contain exactly one key. N.B.: If this field is populated, serialized_verification_key should be set to the empty string and keymaster_key_type should be set to zero.',
  ),
}).describe(
  'Represents a principal who possesses a signing key corresponding to the verification key or keyset described here.',
)

export type SigningKeyPossessorProto = typeof SigningKeyPossessorProtoSchema.infer

export const SimpleSecretLabelProtoSchema = type({
  'capabilityId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "***DEPRECATED (3-Oct-2011) *** This field should be deleted when code stops using CAP_TOKEN labels. Used when type = CAP_TOKEN. When a CAP_TOKEN label appears in a SimpleSecretHolder Principal, |capability_id| must be filled in to identify one of the capabilities on the ACL. When a CAP_TOKEN label appears in a SimpleSecret Authenticator, it is NOT necessary to fill in |capability_id| -- ACL Service will find the ID by searching all capabilities on the ACL for one associated with the token given by the SimpleSecret's secret data. If |capability_id| is specified, though, then the Authenticator will only be accepted if it actually matches that particular token ID.",
  ),
  'genericLabel?': type('string').describe('Used when type = GENERIC_SECRET'),
  'inviteId?': type('string').describe('Used when type == INVITE.'),
  'type?': type(
    "'INVALID' | 'AUTH_KEY' | 'INVITE' | 'GENERIC_SECRET' | 'CAP_TOKEN' | 'REKE'",
  ).describe('This is optional because required enums cannot be extended.'),
}).describe(
  'SimpleSecretProto (in authenticator.proto) and SimpleSecretHolderProto (below) share the notion of a "label", which identifies a particular secret without (hopefully) revealing the secret. Note that a SimpleSecretLabel only disambiguates between secrets used to get access to some particular object. Two different secrets that apply to two different objects could have the same label. For example, in the common sharing model, each object has no more than one "auth key". Therefore, the label for an auth key simply has type = AUTH_KEY with no additional information. In theory, we could add some sort of resource ID to SimpleSecretLabel to make it more explicit. However, in practice, this is never really needed. A SimpleSecret for one object is never used to authorize a request on some other object, so there is no ambiguity. Also, since SimpleSecrets must obviously be unguessable, there is no risk that a SimpleSecret intended for one object will accidentally grant access to another.',
)

export type SimpleSecretLabelProto = typeof SimpleSecretLabelProtoSchema.infer

export const SimpleSecretHolderProtoSchema = type({
  'label?': SimpleSecretLabelProtoSchema.describe(
    'A descriptive label to help identify a relevant ACL entry or otherwise disambiguate this instance.',
  ),
}).describe(
  'Represents a principal which possesses a particular, presumably secret, string. Useful for things like "auth keys," used for anonymous sharing. Since representing this principal with the actual secret included reveals the secret, it\'s best if the requisite condition is enforced in some other way, for example via Keystore wrapping attributes (Keystore will unwrap only if the specified secret, aka "attribute", is presented). All that\'s stored here is an identifying label.',
)

export type SimpleSecretHolderProto = typeof SimpleSecretHolderProtoSchema.infer

export const SocialGraphNodeProtoSchema = type({
  'sgnDomain?': type('string').describe(
    "The fields from ccc/socialgraph/socialgraphnode.proto:SgnNode that uniquely identify a social graph node. The 'ident' field is not included here because its value can be changed.",
  ),
  'sgnPk?': 'string',
}).describe(
  'Represents a user pseudonym. Pseudonyms are linked accounts on Google and third-party services (e.g. YouTube or Twitter) and are described by a Social Graph Node.',
)

export type SocialGraphNodeProto = typeof SocialGraphNodeProtoSchema.infer

export const SquareProtoSchema = type({
  'memberType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The type of Square members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See square.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with square. Currently required.',
  ),
  'squareId?': type('string').describe('Currently required.'),
}).describe(
  'Represents the set of members (of a given type) in a Google+ Square (see http://go/squares). A Square with default member_type is currently (1/2012) identical to the GaiaGroup with the same ID, but that is expected to change soon (see http://go/superglue). Support for this principal type is currently (1/2012) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
)

export type SquareProto = typeof SquareProtoSchema.infer

export const YoutubeUserProtoSchema = type({ 'youtubeUserId?': 'string' })

export type YoutubeUserProto = typeof YoutubeUserProtoSchema.infer

export const ZwiebackSessionProtoSchema = type({ 'zwiebackSessionId?': 'string' }).describe(
  'See go/zwieback. New uses of Zwieback sessions must be approved via go/zwieback-request.',
)

export type ZwiebackSessionProto = typeof ZwiebackSessionProtoSchema.infer

export const PrincipalProtoSchema = type({
  'allAuthenticatedUsers?': AllAuthenticatedUsersProtoSchema.describe(
    'scope = ALL_AUTHENTICATED_USERS',
  ),
  'capTokenHolder?': CapTokenHolderProtoSchema.describe('scope = CAP_TOKEN_HOLDER'),
  'chat?': ChatProtoSchema.describe('scope = CHAT'),
  'circle?': CircleProtoSchema.describe('scope = CIRCLE'),
  'cloudPrincipal?': CloudPrincipalProtoSchema.describe('scope = CLOUD_PRINCIPAL'),
  'contactGroup?': ContactGroupProtoSchema.describe('scope = CONTACT_GROUP'),
  'emailOwner?': EmailOwnerProtoSchema.describe('scope = EMAIL_OWNER'),
  'event?': EventProtoSchema.describe('scope = EVENT'),
  'gaiaGroup?': GaiaGroupProtoSchema.describe('scope = GAIA_GROUP'),
  'gaiaUser?': GaiaUserProtoSchema.describe('scope = GAIA_USER'),
  'host?': HostProtoSchema.describe('scope = HOST'),
  'ldapGroup?': LdapGroupProtoSchema.describe('scope = LDAP_GROUP'),
  'ldapUser?': LdapUserProtoSchema.describe('scope = LDAP_USER'),
  'mdbGroup?': MdbGroupProtoSchema.describe('scope = MDB_GROUP'),
  'mdbUser?': MdbUserProtoSchema.describe('scope = MDB_USER'),
  'oauthConsumer?': OAuthConsumerProtoSchema.describe('scope = OAUTH_CONSUMER;'),
  'postiniUser?': PostiniUserProtoSchema.describe('scope = POSTINI_USER'),
  'rbacRole?': RbacRoleProtoSchema.describe('scope = RBAC_ROLE'),
  'rbacSubject?': RbacSubjectProtoSchema.describe('scope = RBAC_SUBJECT'),
  'resourceRole?': ResourceRoleProtoSchema.describe('scope = RESOURCE_ROLE'),
  'scope?': type
    .enumerated(
      'INVALID',
      'GAIA_USER',
      'GAIA_GROUP',
      'LDAP_USER',
      'LDAP_GROUP',
      'MDB_USER',
      'MDB_GROUP',
      'POSTINI_USER',
      'CONTACT_GROUP',
      'SIMPLE_SECRET_HOLDER',
      'SIGNING_KEY_POSSESSOR',
      'ALL_AUTHENTICATED_USERS',
      'OAUTH_CONSUMER',
      'HOST',
      'SOCIAL_GRAPH_NODE',
      'EMAIL_OWNER',
      'CAP_TOKEN_HOLDER',
      'CIRCLE',
      'SQUARE',
      'EVENT',
      'RESOURCE_ROLE',
      'CHAT',
      'YOUTUBE_USER',
      'UNUSED_ZWIEBACK_SESSION',
      'ZWIEBACK_SESSION',
      'RBAC_ROLE',
      'RBAC_SUBJECT',
      'CLOUD_PRINCIPAL',
    )
    .describe(
      'This is only optional because required enums cannot be extended. Currently required.',
    ),
  'signingKeyPossessor?': SigningKeyPossessorProtoSchema.describe('scope = SIGNING_KEY_POSSESSOR'),
  'simpleSecretHolder?': SimpleSecretHolderProtoSchema.describe('scope = SIMPLE_SECRET_HOLDER'),
  'socialGraphNode?': SocialGraphNodeProtoSchema.describe('scope = SOCIAL_GRAPH_NODE'),
  'square?': SquareProtoSchema.describe('scope = SQUARE'),
  'youtubeUser?': YoutubeUserProtoSchema.describe('scope = YOUTUBE_USER'),
  'zwiebackSession?': ZwiebackSessionProtoSchema.describe('scope = ZWIEBACK_SESSION'),
}).describe(
  'A Principal represents something to which permissions are assigned, often but not always a user or group of some kind. It is most appropriate for use in ACLs and authorization checks. Callers should prefer to use the wrapper classes in google3/security/credentials/public/principal.h google3/java/com/google/security/credentials/Principal.java google3/security/credentials/go/principal.go unless direct proto access is essential. If you update this protocol buffer, please update the wrapper classes as well. LINT.IfChange',
)

export type PrincipalProto = typeof PrincipalProtoSchema.infer

export const UserMentionDataSchema = type({
  'email?': 'string',
  'user?': PrincipalProtoSchema.describe(
    'If the principal is backed by a gaia id, DO NOT use this field. Use user_gaia_id/user_id fields instead.',
  ),
  'userGaiaId?': type('string').describe('An unobfuscated gaia ID:'),
  'userId?': type('string').describe('An obfuscated gaia ID:'),
}).describe(
  'Person metadata, for USER_MENTION segments. Should always contain at least one of user_gaia_id, user_id, email or user. The exact set of populated fields may differ depending on the context and the level in the serving stack; for example, emails will be elided on the viewing path. But as a general rule, a proto having any one of the four is valid, subject to the standard constraints of the applied annotations -- that is, communication between servers and clients will ignore jspb.ignore fields, and communication between servers and other servers (or between servers and storage) will ignore client_only fields. For more on the annotations, see the comments in social/common/segment_annotations.proto',
)

export type UserMentionData = typeof UserMentionDataSchema.infer

export const SegmentSchema = type({
  'formatting?': FormattingSchema.describe(
    'Formatting to be applied when rendering the Segment. For all segment types, this is the standard way of representing that the Segment should be rendered in bold, italics, etc.',
  ),
  'hashtagData?': HashtagDataSchema.describe('For HASHTAG type:'),
  'linkData?': LinkDataSchema.describe(
    'Type-specific metadata. At most one of these should be populated, and the one that is populated should correspond to the type of the Segment. For LINK type:',
  ),
  'text?': type('string').describe(
    'Text content of the Segment. As a general rule, this field should contain the actual text that should be rendered in the UI. Thus, for a hashtag, it should be "#Foo", and for a link, it should be the display text. Clients that do not understand a particular segment type may use this text, along with the Formatting info below, as a fallback for display. The field is not required -- if all relevant information is carried in other metadata fields and there is no need for a fallback, or it is not practical for a fallback to be provided for any other reason, the field may be left blank. A standard example would be a user reference being transmitted between server layers, where a gaia-ID representation may be sufficient and there is no need for a textual fallback. In such a case, it would be valid and useful - though not required - for servers to compute and populate a fallback on the serving path.',
  ),
  'type?': type(
    "'TEXT' | 'LINE_BREAK' | 'LINK' | 'USER_MENTION' | 'ALL_USER_MENTION' | 'HASHTAG'",
  ).describe('Type of Segment.'),
  'userMentionData?': UserMentionDataSchema.describe('For USER_MENTION type:'),
})

export type Segment = typeof SegmentSchema.infer

export const ChatConserverMessageContentSchema = type({
  'attachment?': type(SocialCommonAttachmentAttachmentSchema)
    .array()
    .describe(
      'Items attached to this message, such as photos. This should *NOT* be set by clients. It will be automatically set from media uploaded along with this request and using the information provided in existing_media.',
    ),
  'segment?': type(SegmentSchema)
    .array()
    .describe(
      'The text part of the message content. Segments are concatenated together to yield the full message. A message can have zero or more segments.',
    ),
}).describe(
  'The content of a chat message, which includes 0 or more segments along with 0 or more embeds, which represent various attachment types (like photos).',
)

export type ChatConserverMessageContent = typeof ChatConserverMessageContentSchema.infer

export const BabelMessagePropsSchema = type({
  'clientGeneratedId?': type('string').describe(
    'Babel clients locally generate this ID to dedupe against the async fanout.',
  ),
  'contentExtension?': ChatContentExtensionSchema.describe(
    'Stores additional Babel-specific properties (such as event metadata).',
  ),
  'deliveryMedium?': DeliveryMediumSchema.describe(
    'Stores the delivery source of messages (such as phone number for SMS).',
  ),
  'eventId?': type('string').describe(
    'Primary identifier used by Hangouts Classic for its events (messages).',
  ),
  'messageContent?': ChatConserverMessageContentSchema.describe(
    'Stores message segments (text content) and attachments (media URLs).',
  ),
  'wasUpdatedByBackfill?': type('boolean').describe(
    'Whether or not these message properties were backfilled by go/dinnertrain.',
  ),
}).describe(
  'Container for Babel (Hangouts Classic) only message properties. The properties here will not be consumed by Dynamite clients. They are relevant only for Hangouts Classic.',
)

export type BabelMessageProps = typeof BabelMessagePropsSchema.infer

export const BooleanOperatorOptionsSchema = type({
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the boolean property. For example, if operatorName is *closed* and the property's name is *isClosed*, then queries like *closed:<value>* show results only where the value of the property named *isClosed* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  'Used to provide a search operator for boolean properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type BooleanOperatorOptions = typeof BooleanOperatorOptionsSchema.infer

export const BooleanPropertyOptionsSchema = type({
  'operatorOptions?': BooleanOperatorOptionsSchema.describe(
    'If set, describes how the boolean should be used as a search operator.',
  ),
}).describe('The options for boolean properties.')

export type BooleanPropertyOptions = typeof BooleanPropertyOptionsSchema.infer

export const BotResponseSchema = type({
  'botId?': UserIdSchema,
  'requiredAction?': "'UNKNOWN_SETUP_TYPE' | 'CONFIGURATION' | 'AUTHENTICATION'",
  'responseType?':
    "'UNKNOWN_RESPONSE_TYPE' | 'ERROR' | 'SETUP_REQUIRED' | 'DISABLED_BY_ADMIN' | 'DISABLED_BY_DEVELOPER' | 'PRIVATE' | 'APP_SUGGESTION'",
  'setupUrl?': type('string').describe('URL for setting up bot.'),
}).describe(
  'Information about a bot response, branched from shared/bot_response.proto without frontend User proto as we never store it.',
)

export type BotResponse = typeof BotResponseSchema.infer

export const CheckAccessResponseSchema = type({
  'hasAccess?': type('boolean').describe(
    'Returns true if principal has access. Returns false otherwise.',
  ),
})

export type CheckAccessResponse = typeof CheckAccessResponseSchema.infer

export const OsVersionSchema = type({
  'majorVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minorVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tertiaryVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type OsVersion = typeof OsVersionSchema.infer

export const PossiblyTrimmedModelSchema = type({
  'isTrimmed?': 'boolean',
  'model?': 'string',
}).describe(
  'This message contains either the device model, or a prefix of the device model (AKA a trimmed device model). The "is_trimmed" field indicates which one it is.',
)

export type PossiblyTrimmedModel = typeof PossiblyTrimmedModelSchema.infer

export const ImapSessionContextSchema = type({
  'app?': type.enumerated(
    'OTHER_APP',
    'CHROME',
    'FIREFOX',
    'MSIE',
    'SAFARI',
    'OPERA',
    'EDGE',
    'MSIE_COMPATIBILITY',
    'OTHER_BROWSER',
    'SAMSUNG_BROWSER',
    'UC_BROWSER',
    'ANDROID_BROWSER',
    'YANDEX_BROWSER',
    'SILK_BROWSER',
    'COC_COC_BROWSER',
    'MAX_BROWSER_APP_VALUE',
    'GMAIL_APP',
    'GMAIL_INBOX_APP',
    'ANDROID_EMAIL_APP',
    'SAMSUNG_MAIL_APP',
    'MOTO_EMAIL_APP',
    'BOXER_APP',
    'LIMILABS_MAIL_DLL',
    'BIS_APP',
    'OUTLOOK_MAIL_APP',
    'APPLE_NATIVE_APP',
    'CHROME_WEBVIEW_APP',
    'SAFARI_WEBVIEW_APP',
    'CHROME_SYNC_APP',
    'GSA_APP',
    'GMM_APP',
    'CALENDAR_APP',
    'PLUS_APP',
    'HANGOUTS_APP',
    'HANGOUTS_MEET_APP',
    'JAMBOARD_APP',
    'VOICE_APP',
    'PHOTOS_APP',
    'DRIVE_SYNC_APP',
    'DRIVE_APP',
    'DOCS_APP',
    'SHEETS_APP',
    'SLIDES_APP',
    'KEEP_APP',
    'WHATS_APP_IN_DRIVE_APP',
    'TRANSLATE_APP',
    'YOUTUBE_APP',
    'YOUTUBE_MUSIC_APP',
    'YOUTUBE_GAMING_APP',
    'YOUTUBE_KIDS_APP',
    'YOUTUBE_CAPTURE_APP',
    'YOUTUBE_CREATOR_APP',
    'YOUTUBE_GO_APP',
    'YOUTUBE_TV_APP',
    'YOUTUBE_VR_APP',
    'PLAY_APP',
    'PLAY_MUSIC_APP',
    'PLAY_BOOKS_APP',
    'PLAY_MOVIES_APP',
    'PLAY_NEWSSTAND_APP',
    'PLAY_GAMES_APP',
    'POKEMON_GO_APP',
    'ALLO_APP',
    'DUO_APP',
    'CLASSROOM_APP',
    'TRIPS_APP',
    'GOOGLE_PAY_APP',
    'WAZE_APP',
    'ASSISTANT_APP',
    'GBOARD_APP',
    'NEWS_APP',
    'HOME_APP',
    'EARTH_APP',
    'STREET_VIEW_APP',
    'TEZ_APP',
    'GOOGLE_ANALYTICS_APP',
    'ADSENSE_APP',
    'ADWORDS_APP',
    'EXPRESS_APP',
    'WEAR_APP',
    'GOOGLE_MY_BUSINESS_APP',
    'FAMILY_LINK_APP',
    'OPINION_REWARDS_APP',
    'WALLET_APP',
    'ARTS_AND_CULTURE_APP',
    'ANDROID_DEVICE_MANAGER_APP',
    'GOOGLE_GO_APP',
    'FILES_GO_APP',
    'DATALLY_APP',
    'WIFI_APP',
    'STADIA_APP',
    'BATTLESTAR_APP',
    'SMART_LOCK_APP',
    'LOGDOG_APP',
    'DEPRECATED_MAC_OSX_MAIL_APP',
    'DEPRECATED_IOS_MAIL_APP',
  ),
  'deviceType?': type(
    "'UNKNOWN' | 'PC' | 'MOBILE' | 'TABLET' | 'PORTABLE_MEDIA_PLAYER' | 'TV' | 'GAME_CONSOLE' | 'MEDIA_PLAYER' | 'SMART_SPEAKER' | 'SMART_DISPLAY' | 'CONNECTED_HOME_OTHER' | 'WEARABLE' | 'GLASS' | 'CAR' | 'VR_HEADSET'",
  ).describe('User agent information'),
  'guidFingerprint?': type('string').describe(
    'As agreed with Bond team, this holds the fingerprint of any "aguid" or "guid" provided by the ID command. The fingerprint should be calculated by fingerprint2011. Note that not all clients will provide aguid or guid through ID command.',
  ),
  'os?': type.enumerated(
    'UNKNOWN_OS',
    'ANDROID_OS',
    'IOS_OS',
    'BLACKBERRY_OS',
    'WIN_PHONE_OS',
    'FIRE_OS',
    'MAX_MOBILE_OS_VALUE',
    'WINDOWS_OS',
    'LINUX_OS',
    'MAC_OS',
    'CHROME_OS',
    'PLAYSTATION_OS',
    'XBOX_OS',
    'TIZEN_OS',
    'APPLE_TV_OS',
    'KAI_OS',
    'ANDROID_THINGS_OS',
    'CAST_OS',
    'STADIA_OS',
  ),
  'osVersion?': OsVersionSchema,
  'possiblyTrimmedModel?': PossiblyTrimmedModelSchema,
})

export type ImapSessionContext = typeof ImapSessionContextSchema.infer

export const SessionContextSchema = type({
  'authTime?': type('string').describe(
    "Time at which this activity's session was authenticated, in seconds since the epoch.",
  ),
  'delegateUserId?': type('string').describe(
    'Gaia ID of the authenticated user when delegate access is active. In such sessions the main gaia ID is that of the delegator, i.e. the account being accessed.',
  ),
  'dusi?': type('string').describe('Device User Session ID, see go/dusi.'),
  'imapSessionContext?': ImapSessionContextSchema.describe(
    'Imap session context for Bond/Gmail integration',
  ),
  'oauthLoginId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'OAuth login ID.',
  ),
  'oauthProjectId?': type('string').describe(
    'The devconsole project ID of the developer who authenticated with OAuth.',
  ),
})

export type SessionContext = typeof SessionContextSchema.infer

export const ClientContextSchema = type({
  'clientOperationId?': type('string').describe(
    'The client operation to which this history record belongs. The notion of a client operation is provided to keep track of client operations which might span multiple transactions in the lower level.',
  ),
  'clientType?': type('string').describe('E.g. "pinto", "imap", "bigtop", "upload"'),
  'sessionContext?': SessionContextSchema.describe(
    'Contains information about the session which created this history record. This will be empty if the history record was generated by an internal request.',
  ),
  'userIp?': type('string').describe(
    "Textual representation of the user's IP address, if available.",
  ),
}).describe(
  'Represents the context of the client on behalf of which a HistoryRecord is produced. The ClientContext message can be used to hold context about the service client (e.g. the internal server making fusebox requests) or the user client (e.g. the IP address of the end user).',
)

export type ClientContext = typeof ClientContextSchema.infer

export const ClusterInfoSchema = type({
  'clusterId?': type('string[]').describe(
    'IDs of the highest priority clusters to which the thread belongs to. If this field is not present, the thread does not belong to any cluster and would be shown in the inbox, unclustered.',
  ),
  'throttled?': type('boolean').describe(
    'If the thread belongs to a grouped cluster and all of those clusters are throttled, then this field is set to true.',
  ),
}).describe(
  'ClusterInfo contains clustering related information for a particular thread that would be sent as part of the conversation view. Today, this information would be used by iOS notification server to identify whether the thread belongs to a cluster. If the thread belongs to a grouped cluster, it would identify whether the cluster is throttled.',
)

export type ClusterInfo = typeof ClusterInfoSchema.infer

export const CommunalLabelTagSchema = type({
  'creatorUserId?': type('string').describe(
    'Gaia ID of the user who added the tag, if any. Not present for any tags automatically created by server-side processing.',
  ),
  'labelId?': type('string').describe(
    'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Example: "^*t_p" for "Pinned".',
  ),
}).describe(
  'An individual instance (or "tag") of a label configured as a communal type that\'s associated with a message.',
)

export type CommunalLabelTag = typeof CommunalLabelTagSchema.infer

export const ValueSchema = type({
  'booleanValue?': 'boolean',
  'dateValue?': DateSchema,
  'doubleValue?': 'number',
  'integerValue?': 'string',
  'stringValue?': 'string',
  'timestampValue?': 'string',
}).describe('Definition of a single value with generic type.')

export type Value = typeof ValueSchema.infer

export const ValueFilterSchema = type({
  'operatorName?': type('string').describe(
    'The `operator_name` applied to the query, such as *price_greater_than*. The filter can work against both types of filters defined in the schema for your data source: 1. `operator_name`, where the query filters results by the property that matches the value. 2. `greater_than_operator_name` or `less_than_operator_name` in your schema. The query filters the results for the property values that are greater than or less than the supplied value in the query.',
  ),
  'value?': ValueSchema.describe('The value to be compared with.'),
})

export type ValueFilter = typeof ValueFilterSchema.infer

export const CompositeFilterSchema = scope({
  ValueFilterSchema: ValueFilterSchema,
  FilterSchema: [
    { 'compositeFilter?': 'CompositeFilterSchema', 'valueFilter?': 'ValueFilterSchema' },
    '@',
    'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
  ],
  CompositeFilterSchema: {
    'logicOperator?': ["'AND' | 'OR' | 'NOT'", '@', 'The logic operator of the sub filter.'],
    'subFilters?': ['FilterSchema[]', '@', 'Sub filters.'],
  },
}).export().CompositeFilterSchema

export type CompositeFilter = typeof CompositeFilterSchema.infer

export const FilterSchema = scope({
  ValueFilterSchema: ValueFilterSchema,
  FilterSchema: [
    { 'compositeFilter?': 'CompositeFilterSchema', 'valueFilter?': 'ValueFilterSchema' },
    '@',
    'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
  ],
  CompositeFilterSchema: {
    'logicOperator?': ["'AND' | 'OR' | 'NOT'", '@', 'The logic operator of the sub filter.'],
    'subFilters?': ['FilterSchema[]', '@', 'Sub filters.'],
  },
}).export().FilterSchema

export type Filter = typeof FilterSchema.infer

export const ContentReportJustificationSchema = type({
  'userJustification?': type('string').describe(
    'Optional. User-generated free-text justification for the content report.',
  ),
})

export type ContentReportJustification = typeof ContentReportJustificationSchema.infer

export const ContentReportSchema = type({
  'reportCreateTimestamp?': type('string').describe(
    'The time at which the report is generated. Always populated when it is in a response.',
  ),
  'reportJustification?': ContentReportJustificationSchema.describe(
    'Additional user-provided justification on the report. Optional.',
  ),
  'reportType?': AppsDynamiteSharedContentReportTypeSchema.describe(
    'Type of the report. Always populated when it is in a response.',
  ),
  'reporterUserId?': UserIdSchema.describe(
    'User ID of the reporter. Always populated when it is in a response.',
  ),
  'revisionCreateTimestamp?': type('string').describe(
    "Create timestamp of the revisions of the message when it's reported. Always populated when it is in a response.",
  ),
})

export type ContentReport = typeof ContentReportSchema.infer

export const ContentReportSummarySchema = type({
  'numberReports?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of reports attached to this (revision of) message.',
  ),
  'numberReportsAllRevisions?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Totoal number of reports attached to all revisions of this message (i.e. since creation). Set only when the request asks for it.',
  ),
}).describe(
  'Summarized info of content reports. Usually less expensive to fetch than to fetch all detailed reports. Set only when the request asks for it.',
)

export type ContentReportSummary = typeof ContentReportSummarySchema.infer

export const ContextAttributeSchema = type({
  'name?': type('string').describe(
    'The name of the attribute. It should not be empty. The maximum length is 32 characters. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The name will be normalized (lower-cased) before being matched.',
  ),
  'values?': type('string[]').describe(
    'Text values of the attribute. The maximum number of elements is 10. The maximum length of an element in the array is 32 characters. The value will be normalized (lower-cased) before being matched.',
  ),
}).describe(
  'A named attribute associated with an item which can be used for influencing the ranking of the item based on the context in the request.',
)

export type ContextAttribute = typeof ContextAttributeSchema.infer

export const ItemCountByStatusSchema = type({
  'count?': type('string').describe('Number of items matching the status code.'),
  'indexedItemsCount?': type('string').describe(
    'Number of items matching the status code for which billing is done. This excludes virtual container items from the total count. This count would not be applicable for items with ERROR or NEW_ITEM status code.',
  ),
  'statusCode?': type(
    "'CODE_UNSPECIFIED' | 'ERROR' | 'MODIFIED' | 'NEW_ITEM' | 'ACCEPTED'",
  ).describe('Status of the items.'),
})

export type ItemCountByStatus = typeof ItemCountByStatusSchema.infer

export const CustomerIndexStatsSchema = type({
  'date?': DateSchema.describe('The date for which statistics were calculated.'),
  'itemCountByStatus?': type(ItemCountByStatusSchema)
    .array()
    .describe('Number of items aggregrated by status code.'),
}).describe('Aggregation of items by status code as of the specified date.')

export type CustomerIndexStats = typeof CustomerIndexStatsSchema.infer

export const QueryCountByStatusSchema = type({
  'count?': 'string',
  'statusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'This represents the http status code.',
  ),
})

export type QueryCountByStatus = typeof QueryCountByStatusSchema.infer

export const CustomerQueryStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
  ),
  'queryCountByStatus?': type(QueryCountByStatusSchema).array(),
})

export type CustomerQueryStats = typeof CustomerQueryStatsSchema.infer

export const CustomerSearchApplicationStatsSchema = type({
  'count?': type('string').describe('The count of search applications for the date.'),
  'date?': DateSchema.describe('The date for which search application stats were calculated.'),
}).describe('Search application stats for a customer for the given date.')

export type CustomerSearchApplicationStats = typeof CustomerSearchApplicationStatsSchema.infer

export const CustomerSessionStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
  ),
  'searchSessionsCount?': type('string').describe('The count of search sessions on the day'),
})

export type CustomerSessionStats = typeof CustomerSessionStatsSchema.infer

export const VPCSettingsSchema = type({
  'project?': type('string').describe(
    'The resource name of the GCP Project to be used for VPC SC policy check. VPC security settings on this project will be honored for Cloud Search APIs after project_name has been updated through CustomerService. Format: projects/{project_id}',
  ),
})

export type VPCSettings = typeof VPCSettingsSchema.infer

export const CustomerSettingsSchema = type({
  'auditLoggingSettings?': AuditLoggingSettingsSchema.describe(
    'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
  ),
  'vpcSettings?': VPCSettingsSchema.describe(
    'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
  ),
}).describe('Represents settings at a customer level.')

export type CustomerSettings = typeof CustomerSettingsSchema.infer

export const CustomerUserStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
  ),
  'oneDayActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past one day',
  ),
  'sevenDaysActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past seven days',
  ),
  'thirtyDaysActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past thirty days',
  ),
})

export type CustomerUserStats = typeof CustomerUserStatsSchema.infer

export const GSuitePrincipalSchema = type({
  'gsuiteDomain?': type('boolean').describe(
    'This principal represents all users of the Google Workspace domain of the customer.',
  ),
  'gsuiteGroupEmail?': type('string').describe(
    'This principal references a Google Workspace group name.',
  ),
  'gsuiteUserEmail?': type('string').describe(
    'This principal references a Google Workspace user account.',
  ),
})

export type GSuitePrincipal = typeof GSuitePrincipalSchema.infer

export const DataSourceSchema = type({
  'disableModifications?': type('boolean').describe(
    'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
  ),
  'disableServing?': type('boolean').describe('Disable serving any search or assist results.'),
  'displayName?': type('string').describe(
    'Required. Display name of the datasource The maximum length is 300 characters.',
  ),
  'indexingServiceAccounts?': type('string[]').describe(
    'List of service accounts that have indexing access.',
  ),
  'itemsVisibility?': type(GSuitePrincipalSchema)
    .array()
    .describe(
      'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
    ),
  'name?': type('string').describe(
    'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
  ),
  'operationIds?': type('string[]').describe(
    'IDs of the Long Running Operations (LROs) currently running for this schema.',
  ),
  'returnThumbnailUrls?': type('boolean').describe(
    'Can a user request to get thumbnail URI for Items indexed in this data source.',
  ),
  'shortName?': type('string').describe(
    "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
  ),
}).describe(
  'Datasource is a logical namespace for items to be indexed. All items must belong to a datasource. This is the prerequisite before items can be indexed into Cloud Search.',
)

export type DataSource = typeof DataSourceSchema.infer

export const DataSourceIndexStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which index stats were calculated. If the date of request is not the current date then stats calculated on the next day are returned. Stats are calculated close to mid night in this case. If date of request is current date, then real time stats are returned.',
  ),
  'itemCountByStatus?': type(ItemCountByStatusSchema)
    .array()
    .describe('Number of items aggregrated by status code.'),
}).describe('Aggregation of items by status code as of the specified date.')

export type DataSourceIndexStats = typeof DataSourceIndexStatsSchema.infer

export const FilterOptionsSchema = type({
  'filter?': FilterSchema.describe(
    'Generic filter to restrict the search, such as `lang:en`, `site:xyz`.',
  ),
  'objectType?': type('string').describe(
    'If object_type is set, only objects of that type are returned. This should correspond to the name of the object that was registered within the definition of schema. The maximum length is 256 characters.',
  ),
}).describe('Filter options to be applied on query.')

export type FilterOptions = typeof FilterOptionsSchema.infer

export const SourceSchema = type({
  'name?': type('string').describe('Source name for content indexed by the Indexing API.'),
  'predefinedSource?': type(
    "'NONE' | 'QUERY_HISTORY' | 'PERSON' | 'GOOGLE_DRIVE' | 'GOOGLE_GMAIL' | 'GOOGLE_SITES' | 'GOOGLE_GROUPS' | 'GOOGLE_CALENDAR' | 'GOOGLE_KEEP'",
  ).describe('Predefined content source for Google Apps.'),
}).describe('Defines sources for the suggest/search APIs.')

export type Source = typeof SourceSchema.infer

export const DataSourceRestrictionSchema = type({
  'filterOptions?': type(FilterOptionsSchema)
    .array()
    .describe(
      'Filter options restricting the results. If multiple filters are present, they are grouped by object type before joining. Filters with the same object type are joined conjunctively, then the resulting expressions are joined disjunctively. The maximum number of elements is 20. NOTE: Suggest API supports only few filters at the moment: "objecttype", "type" and "mimetype". For now, schema specific filters cannot be used to filter suggestions.',
    ),
  'source?': SourceSchema.describe('The source of restriction.'),
}).describe('Restriction on Datasource.')

export type DataSourceRestriction = typeof DataSourceRestrictionSchema.infer

export const DateOperatorOptionsSchema = type({
  'greaterThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the date property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'lessThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the date property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'operatorName?': type('string').describe(
    'Indicates the actual string required in the query in order to isolate the date property. For example, suppose an issue tracking schema object has a property named *closeDate* that specifies an operator with an operatorName of *closedon*. For searches on that data, queries like *closedon:<value>* show results only where the value of the *closeDate* property matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the indexed datasource. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
  ),
}).describe(
  'Optional. Provides a search operator for date properties. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type DateOperatorOptions = typeof DateOperatorOptionsSchema.infer

export const DatePropertyOptionsSchema = type({
  'operatorOptions?': DateOperatorOptionsSchema.describe(
    'If set, describes how the date should be used as a search operator.',
  ),
}).describe('The options for date properties.')

export type DatePropertyOptions = typeof DatePropertyOptionsSchema.infer

export const DateValuesSchema = type({ 'values?': type(DateSchema).array() }).describe(
  'List of date values.',
)

export type DateValues = typeof DateValuesSchema.infer

export const DebugOptionsSchema = type({
  'enableDebugging?': type('boolean').describe(
    'If you are asked by Google to help with debugging, set this field. Otherwise, ignore this field.',
  ),
}).describe('Shared request debug options for all cloudsearch RPC methods.')

export type DebugOptions = typeof DebugOptionsSchema.infer

export const DeleteQueueItemsRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'queue?': type('string').describe('The name of a queue to delete items from.'),
})

export type DeleteQueueItemsRequest = typeof DeleteQueueItemsRequestSchema.infer

export const DisplayedPropertySchema = type({
  'propertyName?': type('string').describe(
    'The name of the top-level property as defined in a property definition for the object. If the name is not a defined property in the schema, an error is given when attempting to update the schema.',
  ),
}).describe(
  'A reference to a top-level property within the object that should be displayed in search results. The values of the chosen properties is displayed in the search results along with the display label for that property if one is specified. If a display label is not specified, only the values is shown.',
)

export type DisplayedProperty = typeof DisplayedPropertySchema.infer

export const DoubleOperatorOptionsSchema = type({
  'operatorName?': type('string').describe(
    'Indicates the operator name required in the query in order to use the double property in sorting or as a facet. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
  ),
}).describe(
  'Used to provide a search operator for double properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type DoubleOperatorOptions = typeof DoubleOperatorOptionsSchema.infer

export const DoublePropertyOptionsSchema = type({
  'operatorOptions?': DoubleOperatorOptionsSchema.describe(
    'If set, describes how the double should be used as a search operator.',
  ),
}).describe('The options for double properties.')

export type DoublePropertyOptions = typeof DoublePropertyOptionsSchema.infer

export const DoubleValuesSchema = type({ 'values?': 'number[]' }).describe('List of double values.')

export type DoubleValues = typeof DoubleValuesSchema.infer

export const DriveFollowUpRestrictSchema = type({
  'type?': "'UNSPECIFIED' | 'FOLLOWUP_SUGGESTIONS' | 'FOLLOWUP_ACTION_ITEMS'",
}).describe('Drive follow-up search restricts (e.g. "followup:suggestions").')

export type DriveFollowUpRestrict = typeof DriveFollowUpRestrictSchema.infer

export const DriveLocationRestrictSchema = type({
  'type?': "'UNSPECIFIED' | 'TRASHED' | 'STARRED'",
}).describe('Drive location search restricts (e.g. "is:starred").')

export type DriveLocationRestrict = typeof DriveLocationRestrictSchema.infer

export const DriveMimeTypeRestrictSchema = type({
  'type?':
    "'UNSPECIFIED' | 'PDF' | 'DOCUMENT' | 'PRESENTATION' | 'SPREADSHEET' | 'FORM' | 'DRAWING' | 'SCRIPT' | 'MAP' | 'IMAGE' | 'AUDIO' | 'VIDEO' | 'FOLDER' | 'ARCHIVE' | 'SITE'",
}).describe('Drive mime-type search restricts (e.g. "type:pdf").')

export type DriveMimeTypeRestrict = typeof DriveMimeTypeRestrictSchema.infer

export const DriveTimeSpanRestrictSchema = type({
  'type?':
    "'UNSPECIFIED' | 'TODAY' | 'YESTERDAY' | 'LAST_7_DAYS' | 'LAST_30_DAYS' | 'LAST_90_DAYS'",
}).describe('The time span search restrict (e.g. "after:2017-09-11 before:2017-09-12").')

export type DriveTimeSpanRestrict = typeof DriveTimeSpanRestrictSchema.infer

export const DynamiteMessagesScoringInfoSchema = type({
  'commonContactCount?': 'string',
  'commonCountToContactListCountRatio?': 'number',
  'commonCountToMembershipCountRatio?': 'number',
  'creatorGaiaId?': 'string',
  'creatorInSearcherContactList?': 'boolean',
  'crowdingMultiplier?': 'number',
  'dasContactCount?': 'string',
  'finalScore?': 'number',
  'freshnessScore?': 'number',
  'joinedSpaceAffinityScore?': 'number',
  'lastReadTimestampAgeInDays?': 'number',
  'messageAgeInDays?': 'number',
  'messageSenderAffinityScore?': 'number',
  'spaceId?': 'string',
  'spaceMembershipCount?': 'string',
  'topicalityScore?': 'number',
  'unjoinedSpaceAffinityScore?': 'number',
}).describe(
  'This is the proto for holding message level scoring information. This data is used for logging in query-api server and for testing purposes.',
)

export type DynamiteMessagesScoringInfo = typeof DynamiteMessagesScoringInfoSchema.infer

export const DynamiteSpacesScoringInfoSchema = type({
  'affinityScore?': 'number',
  'commonContactCountAffinityScore?': 'number',
  'contactsIntersectionCount?': 'number',
  'finalScore?': 'number',
  'freshnessScore?': 'number',
  'joinedSpacesAffinityScore?': 'number',
  'lastMessagePostedTimestampSecs?': 'string',
  'lastReadTimestampSecs?': 'string',
  'memberCountScore?': 'number',
  'memberMetadataCount?': 'number',
  'messageScore?': 'number',
  'numAucContacts?': 'string',
  'smallContactListAffinityScore?': 'number',
  'smallUnjoinedSpacesAffinityScore?': 'number',
  'spaceAgeInDays?': 'number',
  'spaceCreationTimestampSecs?': 'string',
  'topicalityScore?': 'number',
}).describe(
  'This is the proto for holding space level scoring information. This data is used for logging in query-api server and for testing purposes.',
)

export type DynamiteSpacesScoringInfo = typeof DynamiteSpacesScoringInfoSchema.infer

export const EmailAddressSchema = type({
  'customType?': type('string').describe(
    'If the value of type is custom, this property contains the custom type string.',
  ),
  'emailAddress?': type('string').describe('The email address.'),
  'emailUrl?': type('string').describe('The URL to send email.'),
  'primary?': type('boolean').describe(
    "Indicates if this is the user's primary email. Only one entry can be marked as primary.",
  ),
  'type?': type('string').describe(
    'The type of the email account. Acceptable values are: "custom", "home", "other", "work".',
  ),
}).describe("A person's email address.")

export type EmailAddress = typeof EmailAddressSchema.infer

export const EnumOperatorOptionsSchema = type({
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the enum property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  "Used to provide a search operator for enum properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched. For example, if you provide no operator for a *priority* enum property with possible values *p0* and *p1*, a query that contains the term *p0* returns items that have *p0* as the value of the *priority* property, as well as any items that contain the string *p0* in other fields. If you provide an operator name for the enum, such as *priority*, then search users can use that operator to refine results to only items that have *p0* as this property's value, with the query *priority:p0*.",
)

export type EnumOperatorOptions = typeof EnumOperatorOptionsSchema.infer

export const EnumValuePairSchema = type({
  'integerValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The integer value of the EnumValuePair which must be non-negative. Optional.',
  ),
  'stringValue?': type('string').describe(
    'The string value of the EnumValuePair. The maximum length is 32 characters.',
  ),
}).describe(
  'The enumeration value pair defines two things: a required string value and an optional integer value. The string value defines the necessary query term required to retrieve that item, such as *p0* for a priority item. The integer value determines the ranking of that string value relative to other enumerated values for the same property. For example, you might associate *p0* with *0* and define another enum pair such as *p1* and *1*. You must use the integer value in combination with ordered ranking to set the ranking of a given value relative to other enumerated values for the same property name. Here, a ranking order of DESCENDING for *priority* properties results in a ranking boost for items indexed with a value of *p0* compared to items indexed with a value of *p1*. Without a specified ranking order, the integer value has no effect on item ranking.',
)

export type EnumValuePair = typeof EnumValuePairSchema.infer

export const EnumPropertyOptionsSchema = type({
  'operatorOptions?': EnumOperatorOptionsSchema.describe(
    'If set, describes how the enum should be used as a search operator.',
  ),
  'orderedRanking?': type("'NO_ORDER' | 'ASCENDING' | 'DESCENDING'").describe(
    'Used to specify the ordered ranking for the enumeration that determines how the integer values provided in the possible EnumValuePairs are used to rank results. If specified, integer values must be provided for all possible EnumValuePair values given for this property. Can only be used if isRepeatable is false.',
  ),
  'possibleValues?': type(EnumValuePairSchema)
    .array()
    .describe(
      'The list of possible values for the enumeration property. All EnumValuePairs must provide a string value. If you specify an integer value for one EnumValuePair, then all possible EnumValuePairs must provide an integer value. Both the string value and integer value must be unique over all possible values. Once set, possible values cannot be removed or modified. If you supply an ordered ranking and think you might insert additional enum values in the future, leave gaps in the initial integer values to allow adding a value in between previously registered values. The maximum number of elements is 100.',
    ),
}).describe(
  'The options for enum properties, which allow you to define a restricted set of strings to match user queries, set rankings for those string values, and define an operator name to be paired with those strings so that users can narrow results to only items with a specific value. For example, for items in a request tracking system with priority information, you could define *p0* as an allowable enum value and tie this enum to the operator name *priority* so that search users could add *priority:p0* to their query to restrict the set of results to only those items indexed with the value *p0*.',
)

export type EnumPropertyOptions = typeof EnumPropertyOptionsSchema.infer

export const EnumValuesSchema = type({
  'values?': type('string[]').describe(
    'The maximum allowable length for string values is 32 characters.',
  ),
}).describe('List of enum values.')

export type EnumValues = typeof EnumValuesSchema.infer

export const ErrorMessageSchema = type({
  'errorMessage?': 'string',
  'source?': SourceSchema,
}).describe('Error message per source response.')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorInfoSchema = type({
  'errorMessages?': type(ErrorMessageSchema).array(),
}).describe('Error information about the response.')

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const FacetBucketSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results that match the bucket value. Counts are only returned for searches when count accuracy is ensured. Cloud Search does not guarantee facet counts for any query and facet counts might be present only intermittently, even for identical queries. Do not build dependencies on facet count existence; instead use facet ount percentages which are always returned.',
  ),
  'filter?': FilterSchema.describe(
    'Filter to be passed in the search request if the corresponding bucket is selected.',
  ),
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percent of results that match the bucket value. The returned value is between (0-100], and is rounded down to an integer if fractional. If the value is not explicitly returned, it represents a percentage value that rounds to 0. Percentages are returned for all searches, but are an estimate. Because percentages are always returned, you should render percentages instead of counts.',
  ),
  'value?': ValueSchema,
}).describe(
  'A bucket in a facet is the basic unit of operation. A bucket can comprise either a single value OR a contiguous range of values, depending on the type of the field bucketed. FacetBucket is currently used only for returning the response object.',
)

export type FacetBucket = typeof FacetBucketSchema.infer

export const IntegerFacetingOptionsSchema = type({
  'integerBuckets?': type('string[]').describe(
    'Buckets for given integer values should be in strictly ascending order. For example, if values supplied are (1,5,10,100), the following facet buckets will be formed {<1, [1,5), [5-10), [10-100), >=100}.',
  ),
}).describe('Used to specify integer faceting options.')

export type IntegerFacetingOptions = typeof IntegerFacetingOptionsSchema.infer

export const FacetOptionsSchema = type({
  'integerFacetingOptions?': IntegerFacetingOptionsSchema.describe(
    'If set, describes integer faceting options for the given integer property. The corresponding integer property in the schema should be marked isFacetable. The number of buckets returned would be minimum of this and num_facet_buckets.',
  ),
  'numFacetBuckets?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of facet buckets that should be returned for this facet. Defaults to 10. Maximum value is 100.',
  ),
  'objectType?': type('string').describe(
    'If object_type is set, only those objects of that type will be used to compute facets. If empty, then all objects will be used to compute facets.',
  ),
  'operatorName?': type('string').describe(
    'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
  ),
  'sourceName?': type('string').describe(
    'Source name to facet on. Format: datasources/{source_id} If empty, all data sources will be used.',
  ),
}).describe(
  'Specifies operators to return facet results for. There will be one FacetResult for every source_name/object_type/operator_name combination.',
)

export type FacetOptions = typeof FacetOptionsSchema.infer

export const FacetResultSchema = type({
  'buckets?': type(FacetBucketSchema)
    .array()
    .describe(
      'FacetBuckets for values in response containing at least a single result with the corresponding filter.',
    ),
  'objectType?': type('string').describe(
    'Object type for which facet results are returned. Can be empty.',
  ),
  'operatorName?': type('string').describe(
    'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
  ),
  'sourceName?': type('string').describe(
    'Source name for which facet results are returned. Will not be empty.',
  ),
}).describe('Source specific facet response')

export type FacetResult = typeof FacetResultSchema.infer

export const FieldViolationSchema = type({
  'description?': type('string').describe('The description of the error.'),
  'field?': type('string').describe('Path of field with violation.'),
})

export type FieldViolation = typeof FieldViolationSchema.infer

export const FilterCreatedSchema = type({}).describe('A filter was created.')

export type FilterCreated = typeof FilterCreatedSchema.infer

export const FilterDeletedSchema = type({}).describe('A filter was deleted.')

export type FilterDeleted = typeof FilterDeletedSchema.infer

export const FilterUpdateSchema = type({
  'filterCreated?': FilterCreatedSchema,
  'filterDeleted?': FilterDeletedSchema,
  'filterId?': 'string',
}).describe(
  'HistoryRecord for changes associated with a filter, namely: FILTER_CREATED FILTER_DELETED',
)

export type FilterUpdate = typeof FilterUpdateSchema.infer

export const ImapsyncFolderAttributeFolderMessageFlagsSchema = type({
  'flagged?': type('boolean').describe('Flagged state of the message.'),
  'seen?': type('boolean').describe('Seen state of the message.'),
})

export type ImapsyncFolderAttributeFolderMessageFlags =
  typeof ImapsyncFolderAttributeFolderMessageFlagsSchema.infer

export const ImapsyncFolderAttributeFolderMessageSchema = type({
  'flags?': ImapsyncFolderAttributeFolderMessageFlagsSchema.describe(
    'Flags of the message. Represents unseen and flagged state.',
  ),
  'uid?': type('string').describe('UID of the message.'),
})

export type ImapsyncFolderAttributeFolderMessage =
  typeof ImapsyncFolderAttributeFolderMessageSchema.infer

export const FolderSchema = type({
  'id?': type('string').describe('Folder mapping id.'),
  'message?': type(ImapsyncFolderAttributeFolderMessageSchema)
    .array()
    .describe('One for each copy of the message in the IMAP folder.'),
})

export type Folder = typeof FolderSchema.infer

export const FolderAttributeSchema = type({
  'folder?': type(FolderSchema)
    .array()
    .describe('List of all IMAP folders where the message presents.'),
}).describe('This is the content of //imapsync/folder attribute.')

export type FolderAttribute = typeof FolderAttributeSchema.infer

export const FreshnessOptionsSchema = type({
  'freshnessDuration?': type('string').describe(
    'The duration after which an object should be considered stale. The default value is 180 days (in seconds).',
  ),
  'freshnessProperty?': type('string').describe(
    'This property indicates the freshness level of the object in the index. If set, this property must be a top-level property within the property definitions and it must be a timestamp type or date type. Otherwise, the Indexing API uses updateTime as the freshness indicator. The maximum length is 256 characters. When a property is used to calculate freshness, the value defaults to 2 years from the current time.',
  ),
}).describe(
  'Indicates which freshness property to use when adjusting search ranking for an item. Fresher, more recent dates indicate higher quality. Use the freshness option property that best works with your data. For fileshare documents, last modified time is most relevant. For calendar event data, the time when the event occurs is a more relevant freshness indicator. In this way, calendar events that occur closer to the time of the search query are considered higher quality and ranked accordingly.',
)

export type FreshnessOptions = typeof FreshnessOptionsSchema.infer

export const ImapUidsReassignSchema = type({
  'labelId?': type('string').describe('Label'),
  'messageId?': type('string[]').describe('The message Ids'),
})

export type ImapUidsReassign = typeof ImapUidsReassignSchema.infer

export const ImapUpdateSchema = type({ 'imapUidsReassign?': ImapUidsReassignSchema }).describe(
  'HistoryRecord for changes associated with IMAP, namely: IMAP_UIDS_REASSIGN',
)

export type ImapUpdate = typeof ImapUpdateSchema.infer

export const LabelCreatedSchema = type({}).describe('A label was created.')

export type LabelCreated = typeof LabelCreatedSchema.infer

export const LabelDeletedSchema = type({}).describe('A label was deleted.')

export type LabelDeleted = typeof LabelDeletedSchema.infer

export const LabelRenamedSchema = type({ 'oldCanonicalName?': 'string' }).describe(
  'A label was renamed.',
)

export type LabelRenamed = typeof LabelRenamedSchema.infer

export const LabelUpdatedSchema = type({}).describe(
  'A label pref was updated outside of a rename, create, or delete.',
)

export type LabelUpdated = typeof LabelUpdatedSchema.infer

export const LabelUpdateSchema = type({
  'canonicalName?': 'string',
  'labelCreated?': LabelCreatedSchema,
  'labelDeleted?': LabelDeletedSchema,
  'labelId?': 'string',
  'labelRenamed?': LabelRenamedSchema,
  'labelUpdated?': LabelUpdatedSchema,
  'syncId?': 'number.integer >= 0 & number.integer <= 4294967295',
}).describe(
  'HistoryRecord for changes associated with a label, namely: LABEL_CREATED LABEL_DELETED LABEL_RENAMED LABEL_UPDATED',
)

export type LabelUpdate = typeof LabelUpdateSchema.infer

export const FuseboxPrefUpdatePreStateSchema = type({ 'value?': 'string' }).describe(
  'If the Value field is not set this means the pref did not exist.',
)

export type FuseboxPrefUpdatePreState = typeof FuseboxPrefUpdatePreStateSchema.infer

export const PrefDeletedSchema = type({}).describe('PREF_DELETED')

export type PrefDeleted = typeof PrefDeletedSchema.infer

export const PrefWrittenSchema = type({ 'value?': 'string' }).describe('PREF_WRITTEN')

export type PrefWritten = typeof PrefWrittenSchema.infer

export const PrefUpdateSchema = type({
  'name?': type('string').describe('Name of the affected preference.'),
  'preState?': FuseboxPrefUpdatePreStateSchema,
  'prefDeleted?': PrefDeletedSchema,
  'prefWritten?': PrefWrittenSchema,
}).describe('HistoryRecord for changes associated with prefs, namely: PREF_WRITTEN PREF_DELETED')

export type PrefUpdate = typeof PrefUpdateSchema.infer

export const LabelAddedSchema = type({
  'labelId?': 'string',
  'labelName?': 'string',
  'messageKeys?': type(MultiKeySchema).array(),
  'syncId?': 'number.integer >= 0 & number.integer <= 4294967295',
}).describe('A label was added to some (subset of the) messages in this thread.')

export type LabelAdded = typeof LabelAddedSchema.infer

export const LabelRemovedSchema = type({
  'labelId?': 'string',
  'labelName?': 'string',
  'messageKeys?': type(MultiKeySchema).array(),
  'syncId?': 'number.integer >= 0 & number.integer <= 4294967295',
}).describe('A label was removed from some (subset of the) messages in this thread.')

export type LabelRemoved = typeof LabelRemovedSchema.infer

export const MessageAddedSchema = type({
  'attributeIds?': 'string[]',
  'labelIds?': 'string[]',
  'messageKey?': MultiKeySchema,
  'syncIds?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe('Note that there can be fewer sync ids than label ids.'),
}).describe('A message was added. Specifying id and initial labels.')

export type MessageAdded = typeof MessageAddedSchema.infer

export const ImapSyncDeleteSchema = type({
  'mappings?': FolderAttributeSchema.describe(
    'Contains the value of //imapsync/folder attribute of deleted message.',
  ),
  'msgId?': 'string',
}).describe(
  'Message delete history record extension that exports //imapsync/folder attribute of deleted messages which have ^is label.',
)

export type ImapSyncDelete = typeof ImapSyncDeleteSchema.infer

export const WonderMessageMappingSchema = type({
  'wonderCardMessageId?': type('string[]').describe(
    'List of wonder card (client-generated) message IDs generated based on the original message.',
  ),
}).describe(
  'Card mapping attached to original message as an attribute stored at /wonder/message_mapping/{vertical} Next ID: 2',
)

export type WonderMessageMapping = typeof WonderMessageMappingSchema.infer

export const WonderCardDeleteSchema = type({
  'messageMappings?': type({ '[string]': WonderMessageMappingSchema }).describe(
    'Contains <{@code WonderCardType} enum value, value of /wonder/message_mapping/{vertical} attribute of deleted message> pairs.',
  ),
  'msgId?': type('string').describe('Message ID of the original deleted message'),
}).describe(
  'Message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have any smartmail label (eg. ^cob_sm_invoice). go/how-dd-card-deletion',
)

export type WonderCardDelete = typeof WonderCardDeleteSchema.infer

export const MessageDeletedSchema = type({
  'imapSyncMappings?': type(ImapSyncDeleteSchema)
    .array()
    .describe(
      "Value of coproc's message delete history record extension that exports /imapsync/folder attribute of deleted messages which have ^is label.",
    ),
  'messageKeys?': type(MultiKeySchema).array(),
  'wonderCardMappings?': type(WonderCardDeleteSchema)
    .array()
    .describe(
      "Value of coproc's message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have smartmail label (eg. ^cob_sm_invoice, etc).",
    ),
}).describe('Some (subset of the) messages in this thread were deleted.')

export type MessageDeleted = typeof MessageDeletedSchema.infer

export const PreStateSchema = type({
  'labelIds?': 'string[]',
  'messageKey?': MultiKeySchema,
  'syncIds?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe('Note that there can be fewer sync ids than label ids.'),
  'threadKey?': MultiKeySchema,
}).describe(
  'State of the thread previous to the update. This really just describes the label state of all messages before the update.',
)

export type PreState = typeof PreStateSchema.infer

export const ThreadKeySetSchema = type({
  'messageKeys?': type(MultiKeySchema)
    .array()
    .describe('Messages on which the thread_key was changed.'),
  'newThreadKey?': MultiKeySchema.describe('The new thread_key for this thread'),
}).describe('The ThreadKey was set on some (subset of the) messages in this thread.')

export type ThreadKeySet = typeof ThreadKeySetSchema.infer

export const TopicStateSchema = type({
  'labelIdMessageCount?': type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'Map of label => count of topic constituent messages with label These only contain counts of labels that are relevant for topic normalization/denormalization. Eg. If a topic thread has 5 constituents, 4 of which are in inbox, this will contain ^i => 4. Some labels of interest are archive, inbox, trash, spam, etc.',
  ),
  'numConstituents?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of constituents for this entity.',
  ),
}).describe('State of an topic thread as maintained within Tingle.')

export type TopicState = typeof TopicStateSchema.infer

export const TopicStateUpdateSchema = type({ 'topicState?': TopicStateSchema })

export type TopicStateUpdate = typeof TopicStateUpdateSchema.infer

export const ThreadUpdateSchema = type({
  'attributeRemoved?': AttributeRemovedSchema,
  'attributeSet?': AttributeSetSchema,
  'labelAdded?': LabelAddedSchema,
  'labelRemoved?': LabelRemovedSchema,
  'lastHistoryRecordId?': type('string').describe(
    'Indicates the record id of the last operation that modified this thread.',
  ),
  'messageAdded?': MessageAddedSchema,
  'messageDeleted?': MessageDeletedSchema,
  'originalThreadKey?': MultiKeySchema.describe(
    'The first non-empty thread-key on any message in the thread (including deleted messages). This field has been introduced to maintain backward compatibility for clients that are not subthread aware.',
  ),
  'preState?': type(PreStateSchema)
    .array()
    .describe(
      'The PreStates of all messages before the transaction. These are suppressed if the client requested that prestates not be included in the output of the GetHistoryRequest.',
    ),
  'threadKey?': MultiKeySchema.describe('Affected thread'),
  'threadKeySet?': ThreadKeySetSchema,
  'threadLocator?': type('string').describe('Thread PLID'),
  'topicStateUpdate?': TopicStateUpdateSchema,
}).describe(
  'HistoryRecord for changes associated with a thread, namely: MESSAGE_ADDED MESSAGE_DELETED LABEL_ADDED LABEL_REMOVED ATTRIBUTE_SET ATTRIBUTE_REMOVED THREAD_KEY_SET All label_ids refer to the (unchanging) value as defined by the Label.id field in labels.proto. In particular, it is *not* the canonical_name.',
)

export type ThreadUpdate = typeof ThreadUpdateSchema.infer

export const TransactionContextSchema = type({
  'endingRecordId?': type('string').describe(
    'The last HistoryRecord of the transaction. Note that this may correspond to a record that is filtered by Tingle (and thus not returned to the client). See http://b/9513464.',
  ),
  'startingRecordId?': type('string').describe(
    'The first HistoryRecord of the transaction. Note that this may be a record of type INTERNAL.',
  ),
  'writeTimestampUs?': type('string').describe('The microsecond timestamp of the transaction.'),
}).describe(
  'Storage information pertaining to the transaction with which a HistoryRecord is associated.',
)

export type TransactionContext = typeof TransactionContextSchema.infer

export const TransactionDebugInfoSchema = type({}).describe(
  'HistoryRecord for debug info associated with the transaction, namely: TXN_DEBUG_INFO TODO(b/143845917) This is a short-term workaround for unblocking fusebox writes migration. Clean up the code or land a long-term solution after the rollout. go/diff-to-historyrecord',
)

export type TransactionDebugInfo = typeof TransactionDebugInfoSchema.infer

export const HistoryRecordSchema = type({
  'clientContext?': ClientContextSchema.describe(
    'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
  ),
  'filterUpdate?': FilterUpdateSchema,
  'imapUpdate?': ImapUpdateSchema,
  'labelUpdate?': LabelUpdateSchema,
  'prefUpdate?': PrefUpdateSchema,
  'recordId?': type('string').describe(
    'Each HistoryRecord has a unique id. Ids are monotonically increasing, and not necessarily contiguous.',
  ),
  'threadUpdate?': ThreadUpdateSchema,
  'transactionContext?': TransactionContextSchema.describe(
    'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
  ),
  'txnDebugInfo?': TransactionDebugInfoSchema,
  'type?': type.enumerated(
    'UNKNOWN',
    'INTERNAL',
    'MESSAGE_ADDED',
    'MESSAGE_DELETED',
    'LABEL_ADDED',
    'LABEL_REMOVED',
    'ATTRIBUTE_SET',
    'ATTRIBUTE_REMOVED',
    'THREAD_KEY_SET',
    'LABEL_CREATED',
    'LABEL_DELETED',
    'LABEL_RENAMED',
    'LABEL_UPDATED',
    'PREF_WRITTEN',
    'PREF_DELETED',
    'FILTER_CREATED',
    'FILTER_DELETED',
    'IMAP_UIDS_REASSIGN',
    'TOPIC_STATE_UPDATED',
    'TXN_DEBUG_INFO',
  ),
})

export type HistoryRecord = typeof HistoryRecordSchema.infer

export const HistorySchema = type({ 'record?': type(HistoryRecordSchema).array() }).describe(
  'The most recent history records associated with the item.',
)

export type History = typeof HistorySchema.infer

export const LabelsSchema = type({
  'displayName?': type('string[]').describe(
    'The display name of the labels. This is populated (instead of the id) when the request fetch_spec has LABEL_DISPLAY_NAMES.',
  ),
  'id?': type('string[]').describe('The ids of the labels attached to the Item, e.g. "^i", "^x_1"'),
})

export type Labels = typeof LabelsSchema.infer

export const ReferenceSchema = type({
  'blobId?': 'string',
  'contentType?': 'string',
  'hash?': 'string',
  'key?': type('string').describe('LINT.IfChange'),
  'name?': type('string').describe(
    'LINT.ThenChange(//depot/google3/storage/slice/production/gmail/ user_data_tables.pi)',
  ),
  'size?': 'string',
}).describe(
  'All fields in this proto are now columns in spanner see google3/storage/slice/production/gmail/user_data_tables.pi for documentation.',
)

export type Reference = typeof ReferenceSchema.infer

export const ReferencesSchema = type({ 'references?': type(ReferenceSchema).array() })

export type References = typeof ReferencesSchema.infer

export const MatchInfoSchema = type({
  'matchingImageReferenceKey?': type('string[]').describe(
    'Reference keys for image attachments that matches search query.',
  ),
})

export type MatchInfo = typeof MatchInfoSchema.infer

export const ItemPartsSchema = type({}).describe(
  'Container for type-specific extensions of an Item. This protobuf is defined in a separate file to allow types to reference/extend the message without depending on other fusebox protobufs. See items.proto.',
)

export type ItemParts = typeof ItemPartsSchema.infer

export const JobsettedServerSpecSchema = type({
  'portName?': type('string').describe(
    'E.g. "gateway", "stubby" etc. Leave unset to use the default unnamed port.',
  ),
  'serverName?': type('string').describe('E.g. "satellite-server", "bigtop-sync", etc.'),
}).describe('Identifies a jobsetted server as a target for Trigger dispatch.')

export type JobsettedServerSpec = typeof JobsettedServerSpecSchema.infer

export const MessageSetSchema = type({}).describe("This is proto2's version of MessageSet.")

export type MessageSet = typeof MessageSetSchema.infer

export const RpcOptionsSchema = type({
  'requestExtensions?': MessageSetSchema.describe(
    "The RPC's request extensions (i.e. RPC::request_extensions(), a.k.a. the Stubby side channel) will be merged with the specified [request_extensions]. When Triggers are batched, the RPC's request extensions will be merged with all of the [request_extensions] of the Triggers in the batch. Note that merging of request extensions follows standard protocol buffer semantics; values of singular fields override previous values, and values of repeated fields are appended (In the case of Triggers, Triggers with later fire times will be merged after Triggers with earlier fire times in the same batch). It is not advised to specify extensions with repeated fields on batchable Triggers.",
  ),
}).describe('Options for Triggers dispatched via RPC.')

export type RpcOptions = typeof RpcOptionsSchema.infer

export const TriggerActionSchema = type({
  'action?': type.enumerated(
    'ACTION_NONE',
    'ACTION_DELETE',
    'ACTION_CREATE_NEW_TRIGGER',
    'ACTION_MESSAGE_EXPUNGE',
    'ACTION_RETENTION_POLICY_UPDATE',
    'ACTION_UPDATE_ICEBOX_MODEL',
    'ACTION_INVOKE_CS',
    'ACTION_INVOKE_STRATUS',
    'ACTION_PDH_EXPUNGE',
    'ACTION_QUERY_RETENTION',
    'ACTION_INVOKE_JOBSETTED_PRIMARY',
    'ACTION_INVOKE_TASKS_SERVER',
    'ACTION_INVOKE_PUBLISHER',
    'ACTION_INVOKE_OBSERVER',
    'ACTION_PUSH_HISTORY_TO_PDH',
    'ACTION_INVOKE_STUBBY_DISPATCHER',
    'ACTION_PDH_BACKFILL',
    'ACTION_MESSAGE_UNDELETE',
    'ACTION_VAULT_END_USER_ACCESS',
    'ACTION_INVOKE_GROUPS',
    'ACTION_ACCOUNT_INITIALIZATION',
    'ACTION_INVOKE_OBSERVER_WIPEOUT',
    'ACTION_SERVICE_REMOVED_MESSAGE_EXPUNGE',
    'ACTION_EVERCLEAR_EXPUNGE',
    'ACTION_INVOKE_SMIME_CERTIFICATE_ISSUER',
    'ACTION_GROUPS_QUERY_RETENTION',
    'ACTION_INVOKE_SATELLITE_BACKUP',
    'ACTION_INVOKE_DEBUG_LOG',
    'ACTION_PREFERENCE_CLEANUP',
    'ACTION_CARIBOU_DATA_RETENTION',
    'ACTION_HISTORY_CLEANUP',
    'ACTION_ITEM_BULK_RELABEL',
    'ACTION_INVOKE_SATELLITE_IMAGE_PROCESSING',
    'ACTION_CARIBOU_DATA_RETENTION_DIFF',
    'ACTION_RELEVANCY_SCORE_BACKFILL',
    'ACTION_PDH_PUSH_NOTIFICATION_BACKFILL',
    'ACTION_AUTO_SAVE_DRAFT_EXPUNGE',
  ),
  'data?': type('string').describe('Clients should use extensions on the Trigger message instead.'),
  'dataInt?': 'string',
})

export type TriggerAction = typeof TriggerActionSchema.infer

export const TriggerKeySchema = type({
  'instanceId?': type('string').describe(
    'Identifier to distinguish multiple Triggers of the same type (per message or per account).',
  ),
  'type?': type('string').describe(
    'A non-empty string that identifies the type of Trigger. Triggers of the same type may be batched together. The universe of values for the type field should be finite as it is used as a stats key.',
  ),
}).describe(
  'A TriggerKey (type + instance_id) uniquely identifies a trigger within a message for a message-trigger and within an account for an account-trigger.',
)

export type TriggerKey = typeof TriggerKeySchema.infer

export const TriggerSchema = type({
  'actionType?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Each dispatcher should use an enum to for the actions that it supports. If a dispatcher has only one action, this does not need to be set. (It can be expanded later, defining the default behaviour as type 0.) For purposes such as batching, the type of a trigger is (dispatcher, action_type).',
  ),
  'batchTimeUs?': type('string').describe(
    'Maximum possible delay in micros that can be tolerated so triggers can be batched, which makes processing more efficient compared to firing triggers individually. Note that the actual fire time will be somewhere in the timerange interval [fire_time_us, fire_time_us + batch_time_us).',
  ),
  'dispatchId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Must be set for DISPATCHER_STUBBY_DISPATCHER.',
  ),
  'dispatcher?': type(
    "'DISPATCHER_COPROC' | 'DISPATCHER_JOBSETTED_PRIMARY' | 'DISPATCHER_STRATUS' | 'DISPATCHER_TASKS_SERVER' | 'DISPATCHER_STUBBY_DISPATCHER' | 'DISPATCHER_CS'",
  ).describe('Which server should interpret action_type.'),
  'fireTimeUs?': type('string').describe(
    'Earliest time to fire at in microseconds. The actual time that the trigger will fire will be in the timerange: [fire_time_us, fire_time_us + batch_time_us).',
  ),
  'jobsettedServerSpec?': JobsettedServerSpecSchema.describe(
    'Must be set for DISPATCHER_JOBSETTED_PRIMARY.',
  ),
  'key?': type('string').describe('The trigger key, if applicable.'),
  'rpcOptions?': RpcOptionsSchema,
  'sliceFireTimeUs?': type('string').describe(
    'The slice_fire_time_us is automatically computed and stored as part of the trigger write. It represents the exact fire time at which the trigger will be queued to fire and will satisfy fire_time_us < slice_fire_time_us <= fire_time_us + batch_time_us Triggers have an index row in the slice trigger index with the row prefix matching this time. Note that this field is internal to gmail_cp and is ignored if set by external clients when adding / updating triggers.',
  ),
  'triggerAction?': TriggerActionSchema.describe(
    'Trigger action to perform. This should always be set.',
  ),
  'triggerKey?': TriggerKeySchema.describe(
    'The TriggerKey will uniquely determine a trigger within a given context. A context is a single message for message triggers or a single account for account triggers.',
  ),
})

export type Trigger = typeof TriggerSchema.infer

export const TriggersSchema = type({
  'triggers?': type(TriggerSchema).array().describe('A list of triggers.'),
})

export type Triggers = typeof TriggersSchema.infer

export const FuseboxItemSchema = type({
  'attributes?': AttributesSchema,
  'creationTimeMicroseconds?': type('string').describe(
    'The creation time of the Item in micro seconds.',
  ),
  'history?': HistorySchema,
  'itemKey?': MultiKeySchema.describe(
    'The key is used to refer to an item. Note that every field of the MultiKey is unique to the Item, and thus the Item can be looked up by any of the fields.',
  ),
  'labels?': LabelsSchema,
  'lastModificationTimeUs?': type('string').describe(
    'The modification time of the Item in micro seconds. Modifications to the message include label addition, deletion, etc.',
  ),
  'lockerReferences?': ReferencesSchema.describe('go/lockpicker Locker counterpart of references.'),
  'matchInfo?': MatchInfoSchema,
  'parts?': ItemPartsSchema.describe(
    'Type-specific data are represented as extensions to the ItemParts message.',
  ),
  'readTs?': type('string').describe(
    'The read timestamp at which this item was read. This is a temporary field used to check if two items streamed during dual reading were read at the same timestamp. This will be populated by Fusebox RPCs. "DO NOT USE UNLESS YOU TALK TO FUSEBOX TEAM (gmail-fusebox@)".',
  ),
  'references?': ReferencesSchema.describe(
    'References to attachments, video attachments in Youtube and Hangout messages.',
  ),
  'snippet?': type('string').describe('The snippet is a brief bit of text describing this item.'),
  'threadKey?': MultiKeySchema.describe(
    'The key of the Thread with which this Item is associated.',
  ),
  'threadLocator?': type('string').describe(
    'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
  ),
  'triggers?': TriggersSchema,
  'version?': type('string').describe(
    'The latest history operation id that resulted in a mutation of the item.',
  ),
}).describe(
  'The Item message is the read interface for user data (traditionally referred to as a "message", such as a mail message or a chat message, but generalized to encompass other types such as tasks) and stored in Tingle. Each Item is associated with a single Thread. An Item contains three classes of data. (1): Item "fields" are common to items of all message types (e.g. mail, chat, task, etc.) and are identified by the ItemFieldSpec.FetchType enum when fetching Items. (2): Item "attributes" represent data associated with an Item that is stored on behalf of the client but to which the fusebox and storage layers are otherwise agnostic. (3): Item "parts" are application-defined protocol buffers that affect how the Item is indexed. Item parts are referenced as extensions to the ItemParts message. By default the application specifies the index terms associated with an Item part. For performance sensitive applications, the storage layer can be modified to understand and index data types natively.',
)

export type FuseboxItem = typeof FuseboxItemSchema.infer

export const RankSchema = type({
  'primary?': type('string').describe(
    'The primary rank is the most significant rank member. This rank element should always be present. Items with higher primary rank are always considered of higher rank than those of lower primary rank.',
  ),
  'secondary?': type('string').describe(
    'The secondary rank may be used to rank items of identical primary rank. This rank element should always be present.',
  ),
}).describe(
  'The rank contains a tuple of numbers which may be used as a general sort order. The rank should be treated as an ordered set of numbers, where the ordering is done in descending order of the most significant rank member. For example, given the following ranks described as (primary, secondary): (1,1), (1,2), (2,2) (2,1) The descending rank-order is: (2,2) > (2,1) > (1,2) > (1,1)',
)

export type Rank = typeof RankSchema.infer

export const FuseboxItemThreadMatchInfoSchema = type({
  'clusterId?': type('string').describe(
    'If SearchQuery.Options.Clustering is present, the query will be treated as a cluster query, and this field may be populated with the cluster ID of the cluster to which this thread belongs, if any. The cluster ID will be a label on the message.',
  ),
  'lastMatchingItemId?': type('string').describe(
    'The server id of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
  ),
  'lastMatchingItemKey?': MultiKeySchema.describe(
    'The MultiKey of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
  ),
  'matchingItemKey?': type(MultiKeySchema)
    .array()
    .describe(
      'If SearchQuery.Options.compute_matching_items_per_thread, this field will contain the keys of all items that matched the query, in ascending order. Note that this option requires extra computation.',
    ),
  'rank?': RankSchema.describe(
    'The rank of this ItemThread in the result set of the query. This rank may be used to sort ItemThreads in proper order. Ranks are specific to a query, and stable for a given query at a specific time.',
  ),
}).describe(
  'In the context of a search, the MatchInfo contains information about which Items matched the query.',
)

export type FuseboxItemThreadMatchInfo = typeof FuseboxItemThreadMatchInfoSchema.infer

export const GetCustomerIndexStatsResponseSchema = type({
  'averageIndexedItemCount?': type('string').describe(
    'Average item count for the given date range for which billing is done.',
  ),
  'stats?': type(CustomerIndexStatsSchema)
    .array()
    .describe('Summary of indexed item counts, one for each day in the requested range.'),
})

export type GetCustomerIndexStatsResponse = typeof GetCustomerIndexStatsResponseSchema.infer

export const GetCustomerQueryStatsResponseSchema = type({
  'stats?': type(CustomerQueryStatsSchema).array(),
  'totalQueryCount?': type('string').describe(
    'Total successful query count (status code 200) for the given date range.',
  ),
})

export type GetCustomerQueryStatsResponse = typeof GetCustomerQueryStatsResponseSchema.infer

export const GetCustomerSearchApplicationStatsResponseSchema = type({
  'averageSearchApplicationCount?': type('string').describe(
    'Average search application count for the given date range.',
  ),
  'stats?': type(CustomerSearchApplicationStatsSchema)
    .array()
    .describe('Search application stats by date.'),
}).describe('Response format for search application stats for a customer.')

export type GetCustomerSearchApplicationStatsResponse =
  typeof GetCustomerSearchApplicationStatsResponseSchema.infer

export const GetCustomerSessionStatsResponseSchema = type({
  'stats?': type(CustomerSessionStatsSchema).array(),
})

export type GetCustomerSessionStatsResponse = typeof GetCustomerSessionStatsResponseSchema.infer

export const GetCustomerUserStatsResponseSchema = type({
  'stats?': type(CustomerUserStatsSchema).array(),
})

export type GetCustomerUserStatsResponse = typeof GetCustomerUserStatsResponseSchema.infer

export const GetDataSourceIndexStatsResponseSchema = type({
  'averageIndexedItemCount?': type('string').describe(
    'Average item count for the given date range for which billing is done.',
  ),
  'stats?': type(DataSourceIndexStatsSchema)
    .array()
    .describe('Summary of indexed item counts, one for each day in the requested range.'),
})

export type GetDataSourceIndexStatsResponse = typeof GetDataSourceIndexStatsResponseSchema.infer

export const SearchApplicationQueryStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
  ),
  'queryCountByStatus?': type(QueryCountByStatusSchema).array(),
}).describe('Search application level query stats per date')

export type SearchApplicationQueryStats = typeof SearchApplicationQueryStatsSchema.infer

export const GetSearchApplicationQueryStatsResponseSchema = type({
  'stats?': type(SearchApplicationQueryStatsSchema)
    .array()
    .describe('Query stats per date for a search application.'),
  'totalQueryCount?': type('string').describe(
    'Total successful query count (status code 200) for the given date range.',
  ),
}).describe('Response format for getting query stats for a search application between given dates.')

export type GetSearchApplicationQueryStatsResponse =
  typeof GetSearchApplicationQueryStatsResponseSchema.infer

export const SearchApplicationSessionStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
  ),
  'searchSessionsCount?': type('string').describe('The count of search sessions on the day'),
})

export type SearchApplicationSessionStats = typeof SearchApplicationSessionStatsSchema.infer

export const GetSearchApplicationSessionStatsResponseSchema = type({
  'stats?': type(SearchApplicationSessionStatsSchema).array(),
})

export type GetSearchApplicationSessionStatsResponse =
  typeof GetSearchApplicationSessionStatsResponseSchema.infer

export const SearchApplicationUserStatsSchema = type({
  'date?': DateSchema.describe(
    'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
  ),
  'oneDayActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past one day',
  ),
  'sevenDaysActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past seven days',
  ),
  'thirtyDaysActiveUsersCount?': type('string').describe(
    'The count of unique active users in the past thirty days',
  ),
})

export type SearchApplicationUserStats = typeof SearchApplicationUserStatsSchema.infer

export const GetSearchApplicationUserStatsResponseSchema = type({
  'stats?': type(SearchApplicationUserStatsSchema).array(),
})

export type GetSearchApplicationUserStatsResponse =
  typeof GetSearchApplicationUserStatsResponseSchema.infer

export const IdSchema = type({
  'creatorUserId?': type('string').describe(
    'The User account in which the DirEntry was originally created. If name_space==GAIA, then it\'s the gaia_id of the user this id is referring to. This field should really be called the "bucket ID", not the creator ID. In some circumstances, such as copying a Google Docs file, a user can create an item in a different user\'s bucket, so it should not be relied upon for anything other than bucket location. To look up the requesting user who initially created item, use the `creator_id` DirEntry field instead.',
  ),
  'localId?': type('string').describe(
    "The local identifier for the DirEntry (local to the creator's account). local_id + app_name is guaranteed to be unique within the creator account, but not across all User accounts. The string is case sensitive. Ignore if name_space==GAIA. NB For name_space==COSMO, all local_id's should be defined in google3/java/com/google/storage/cosmo/server/api/SpecialObjectIds.java as they have a special predefined meaning. See cosmo.client.CosmoIdFactory.createObjectId(long,String) for IMPORTANT recommendations when generating IDs.",
  ),
  'nameSpace?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The name space in which this id is unique (typically the application that created it). Values should be drawn from the above enum, but for experimentation, use values greater than 1000.',
  ),
}).describe(
  'Identifies a particular object, including both Users and DirEntries. This Id is unique across the entire server instance, such as the production or qa instance.',
)

export type Id = typeof IdSchema.infer

export const ShareScopeSchema = type({
  'domain?': type('string').describe(
    'If scope is DOMAIN, this field contains the dasher domain, for example "google.com".',
  ),
  'scope?': type(
    "'UNKNOWN' | 'PRIVATE' | 'LIMITED' | 'EXTENDED' | 'DASHER_DOMAIN' | 'PUBLIC'",
  ).describe('The scope to which the content was shared.'),
})

export type ShareScope = typeof ShareScopeSchema.infer

export const GoogleDocsResultInfoSchema = type({
  'attachmentSha1?': type('string').describe('The SHA1 hash of the object in Drive, if any.'),
  'cosmoId?': IdSchema.describe(
    'The storage identifier for the object in Cosmo. This field is intended to used by Stratus/Moonshine integration only. It should not be exposed externally (please refer to encrypted_id for that purpose).',
  ),
  'cosmoNameSpace?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For Cosmo objects, the Cosmo namespace the object was in. This allows downstream clients to identify whether a document was created in Writely or Kix, Presently or Punch, or whether it was uploaded from GDrive. See storage_cosmo.Id.NAME_SPACE for a list of all Cosmo name spaces.',
  ),
  'encryptedId?': type('string').describe(
    'The encrypted (user-visible) id of this object. Knowing the id is sufficient to create a canonical URL for this document.',
  ),
  'mimeType?': type('string').describe('The mimetype of the document.'),
  'shareScope?': ShareScopeSchema.describe(
    'The visibility indicator in the UI will be based upon this.',
  ),
}).describe(
  'A message containing information about a specific result. This information is passed to the scorer and beyond; in particular, GWS relies on it to format the result in the UI. Split from GoogleDocsMetadata in case we later want to reuse the message.',
)

export type GoogleDocsResultInfo = typeof GoogleDocsResultInfoSchema.infer

export const VideoInfoSchema = type({
  'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Duration of the video in milliseconds. This field can be absent for recently uploaded video or inaccurate sometimes.',
  ),
}).describe('Next tag: 2')

export type VideoInfo = typeof VideoInfoSchema.infer

export const TypeInfoSchema = type({
  'videoInfo?': VideoInfoSchema.describe(
    'Contains additional video information only if document_type is VIDEO.',
  ),
}).describe('Next tag: 2')

export type TypeInfo = typeof TypeInfoSchema.infer

export const GoogleDocsMetadataSchema = type({
  'aclInfo?': AclInfoSchema.describe(
    'Contains number of users and groups which can access the document.',
  ),
  'documentType?': type
    .enumerated(
      'UNKNOWN',
      'DOCUMENT',
      'PRESENTATION',
      'SPREADSHEET',
      'PDF',
      'IMAGE',
      'BINARY_BLOB',
      'FUSION_TABLE',
      'FOLDER',
      'DRAWING',
      'VIDEO',
      'FORM',
      'DRAFT_SITE',
      'DRAFT_SITE_PAGE',
      'JAM',
      'SHORTCUT',
      'SCRIPT',
    )
    .describe('The conceptual type (presentation, document, etc.) of this document.'),
  'fileExtension?': type('string').describe(
    'The file extension of the document. NOTE: As of October 2018 this field is not backfilled for old documents.',
  ),
  'lastContentModifiedTimestamp?': type('string').describe(
    'The last time this document was modified, in seconds since epoch. Only counts content modifications.',
  ),
  'numSubscribers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Contains number of subscribers for the document.',
  ),
  'numViewers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size of untruncated viewers list.',
  ),
  'resultInfo?': GoogleDocsResultInfoSchema.describe(
    "Additional per-result information, akin to Gmail's SingleThreadResponse. Note: GWS no longer seems to use this field, but there's still one reference to it for Scribe, so we can't remove it.",
  ),
  'typeInfo?': TypeInfoSchema.describe(
    'Contains additional information about the document depending on its type.',
  ),
}).describe(
  'The corpus specific metadata for office-type documents, from Google Docs and other sources. This message is passed to the scorer and beyond. Next tag: 9',
)

export type GoogleDocsMetadata = typeof GoogleDocsMetadataSchema.infer

export const HtmlOperatorOptionsSchema = type({
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the html property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator return all items where *<value>* matches the value of any html properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  'Used to provide a search operator for html properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type HtmlOperatorOptions = typeof HtmlOperatorOptionsSchema.infer

export const RetrievalImportanceSchema = type({
  'importance?': type("'DEFAULT' | 'HIGHEST' | 'HIGH' | 'LOW' | 'NONE'").describe(
    'Indicates the ranking importance given to property when it is matched during retrieval. Once set, the token importance of a property cannot be changed.',
  ),
})

export type RetrievalImportance = typeof RetrievalImportanceSchema.infer

export const HtmlPropertyOptionsSchema = type({
  'operatorOptions?': HtmlOperatorOptionsSchema.describe(
    'If set, describes how the property should be used as a search operator.',
  ),
  'retrievalImportance?': RetrievalImportanceSchema.describe(
    'Indicates the search quality importance of the tokens within the field when used for retrieval. Can only be set to DEFAULT or NONE.',
  ),
}).describe('The options for html properties.')

export type HtmlPropertyOptions = typeof HtmlPropertyOptionsSchema.infer

export const HtmlValuesSchema = type({
  'values?': type('string[]').describe(
    'The maximum allowable length for html values is 2048 characters.',
  ),
}).describe('List of html values.')

export type HtmlValues = typeof HtmlValuesSchema.infer

export const IndexItemOptionsSchema = type({
  'allowUnknownGsuitePrincipals?': type('boolean').describe(
    'Specifies if the index request should allow Google Workspace principals that do not exist or are deleted.',
  ),
})

export type IndexItemOptions = typeof IndexItemOptionsSchema.infer

export const PrincipalSchema = type({
  'groupResourceName?': type('string').describe(
    'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
  ),
  'gsuitePrincipal?': GSuitePrincipalSchema.describe(
    'This principal is a Google Workspace user, group or domain.',
  ),
  'userResourceName?': type('string').describe(
    'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
  ),
}).describe('Reference to a user, group, or domain.')

export type Principal = typeof PrincipalSchema.infer

export const ItemAclSchema = type({
  'aclInheritanceType?': type(
    "'NOT_APPLICABLE' | 'CHILD_OVERRIDE' | 'PARENT_OVERRIDE' | 'BOTH_PERMIT'",
  ).describe(
    'Sets the type of access rules to apply when an item inherits its ACL from a parent. This should always be set in tandem with the inheritAclFrom field. Also, when the inheritAclFrom field is set, this field should be set to a valid AclInheritanceType.',
  ),
  'deniedReaders?': type(PrincipalSchema)
    .array()
    .describe(
      'List of principals who are explicitly denied access to the item in search results. While principals are denied access by default, use denied readers to handle exceptions and override the list allowed readers. The maximum number of elements is 100.',
    ),
  'inheritAclFrom?': type('string').describe(
    'The name of the item to inherit the Access Permission List (ACL) from. Note: ACL inheritance *only* provides access permissions to child items and does not define structural relationships, nor does it provide convenient ways to delete large groups of items. Deleting an ACL parent from the index only alters the access permissions of child items that reference the parent in the inheritAclFrom field. The item is still in the index, but may not visible in search results. By contrast, deletion of a container item also deletes all items that reference the container via the containerName field. The maximum length for this field is 1536 characters.',
  ),
  'owners?': type(PrincipalSchema)
    .array()
    .describe(
      'Optional. List of owners for the item. This field has no bearing on document access permissions. It does, however, offer a slight ranking boosts items where the querying user is an owner. The maximum number of elements is 5.',
    ),
  'readers?': type(PrincipalSchema)
    .array()
    .describe(
      'List of principals who are allowed to see the item in search results. Optional if inheriting permissions from another item or if the item is not intended to be visible, such as virtual containers. The maximum number of elements is 1000.',
    ),
}).describe(
  'Access control list information for the item. For more information see [Map ACLs](https://developers.google.com/cloud-search/docs/guides/acls).',
)

export type ItemAcl = typeof ItemAclSchema.infer

export const UploadItemRefSchema = type({
  'name?': type('string').describe(
    'The name of the content reference. The maximum length is 2048 characters.',
  ),
}).describe(
  'Represents an upload session reference. This reference is created via upload method. This reference is valid for 30 days after its creation. Updating of item content may refer to this uploaded content via contentDataRef.',
)

export type UploadItemRef = typeof UploadItemRefSchema.infer

export const ItemContentSchema = type({
  'contentDataRef?': UploadItemRefSchema.describe(
    'Upload reference ID of a previously uploaded content via write method.',
  ),
  'contentFormat?': "'UNSPECIFIED' | 'HTML' | 'TEXT' | 'RAW'",
  'hash?': type('string').describe(
    'Hashing info calculated and provided by the API client for content. Can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
  ),
  'inlineContent?': type('string').describe(
    'Content that is supplied inlined within the update method. The maximum length is 102400 bytes (100 KiB).',
  ),
}).describe(
  'Content of an item to be indexed and surfaced by Cloud Search. Only UTF-8 encoded strings are allowed as inlineContent. If the content is uploaded and not binary, it must be UTF-8 encoded.',
)

export type ItemContent = typeof ItemContentSchema.infer

export const InteractionSchema = type({
  'interactionTime?': type('string').describe(
    'The time when the user acted on the item. If multiple actions of the same type exist for a single user, only the most recent action is recorded.',
  ),
  'principal?': PrincipalSchema.describe('The user that acted on the item.'),
  'type?': "'UNSPECIFIED' | 'VIEW' | 'EDIT'",
}).describe('Represents an interaction between a user and an item.')

export type Interaction = typeof InteractionSchema.infer

export const SearchQualityMetadataSchema = type({
  'quality?': type('number').describe(
    'An indication of the quality of the item, used to influence search quality. Value should be between 0.0 (lowest quality) and 1.0 (highest quality). The default value is 0.0.',
  ),
}).describe('Additional search quality metadata of the item.')

export type SearchQualityMetadata = typeof SearchQualityMetadataSchema.infer

export const ItemMetadataSchema = type({
  'containerName?': type('string').describe(
    'The name of the container for this item. Deletion of the container item leads to automatic deletion of this item. Note: ACLs are not inherited from a container item. To provide ACL inheritance for an item, use the inheritAclFrom field. The maximum length is 1536 characters.',
  ),
  'contentLanguage?': type('string').describe(
    'The BCP-47 language code for the item, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. The maximum length is 32 characters.',
  ),
  'contextAttributes?': type(ContextAttributeSchema)
    .array()
    .describe(
      'A set of named attributes associated with the item. This can be used for influencing the ranking of the item based on the context in the request. The maximum number of elements is 10.',
    ),
  'createTime?': type('string').describe(
    'The time when the item was created in the source repository.',
  ),
  'hash?': type('string').describe(
    'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
  ),
  'interactions?': type(InteractionSchema)
    .array()
    .describe(
      'A list of interactions for the item. Interactions are used to improve Search quality, but are not exposed to end users. The maximum number of elements is 1000.',
    ),
  'keywords?': type('string[]').describe(
    'Additional keywords or phrases that should match the item. Used internally for user generated content. The maximum number of elements is 100. The maximum length is 8192 characters.',
  ),
  'mimeType?': type('string').describe(
    'The original mime-type of ItemContent.content in the source repository. The maximum length is 256 characters.',
  ),
  'objectType?': type('string').describe(
    "The type of the item. This should correspond to the name of an object definition in the schema registered for the data source. For example, if the schema for the data source contains an object definition with name 'document', then item indexing requests for objects of that type should set objectType to 'document'. The maximum length is 256 characters.",
  ),
  'searchQualityMetadata?': SearchQualityMetadataSchema.describe(
    'Additional search quality metadata of the item',
  ),
  'sourceRepositoryUrl?': type('string').describe(
    'Link to the source repository serving the data. Seach results apply this link to the title. Whitespace or special characters may cause Cloud Seach result links to trigger a redirect notice; to avoid this, encode the URL. The maximum length is 2048 characters.',
  ),
  'title?': type('string').describe(
    'The title of the item. If given, this will be the displayed title of the Search result. The maximum length is 2048 characters.',
  ),
  'updateTime?': type('string').describe(
    'The time when the item was last modified in the source repository.',
  ),
}).describe('Available metadata fields for the item.')

export type ItemMetadata = typeof ItemMetadataSchema.infer

export const ProcessingErrorSchema = type({
  'code?': type(
    "'PROCESSING_ERROR_CODE_UNSPECIFIED' | 'MALFORMED_REQUEST' | 'UNSUPPORTED_CONTENT_FORMAT' | 'INDIRECT_BROKEN_ACL' | 'ACL_CYCLE'",
  ).describe('Error code indicating the nature of the error.'),
  'errorMessage?': type('string').describe('The description of the error.'),
  'fieldViolations?': type(FieldViolationSchema)
    .array()
    .describe(
      'In case the item fields are invalid, this field contains the details about the validation errors.',
    ),
})

export type ProcessingError = typeof ProcessingErrorSchema.infer

export const RepositoryErrorSchema = type({
  'errorMessage?': type('string').describe(
    'Message that describes the error. The maximum allowable length of the message is 8192 characters.',
  ),
  'httpStatusCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Error codes. Matches the definition of HTTP status codes.',
  ),
  'type?': type(
    "'UNKNOWN' | 'NETWORK_ERROR' | 'DNS_ERROR' | 'CONNECTION_ERROR' | 'AUTHENTICATION_ERROR' | 'AUTHORIZATION_ERROR' | 'SERVER_ERROR' | 'QUOTA_EXCEEDED' | 'SERVICE_UNAVAILABLE' | 'CLIENT_ERROR'",
  ).describe('The type of error.'),
}).describe('Errors when the connector is communicating to the source repository.')

export type RepositoryError = typeof RepositoryErrorSchema.infer

export const ItemStatusSchema = type({
  'code?': type("'CODE_UNSPECIFIED' | 'ERROR' | 'MODIFIED' | 'NEW_ITEM' | 'ACCEPTED'").describe(
    'Status code.',
  ),
  'processingErrors?': type(ProcessingErrorSchema)
    .array()
    .describe('Error details in case the item is in ERROR state.'),
  'repositoryErrors?': type(RepositoryErrorSchema)
    .array()
    .describe('Repository error reported by connector.'),
}).describe("This contains item's status and any errors.")

export type ItemStatus = typeof ItemStatusSchema.infer

export const IntegerValuesSchema = type({ 'values?': 'string[]' }).describe(
  'List of integer values.',
)

export type IntegerValues = typeof IntegerValuesSchema.infer

export const TextValuesSchema = type({
  'values?': type('string[]').describe(
    'The maximum allowable length for text values is 2048 characters.',
  ),
}).describe('List of text values.')

export type TextValues = typeof TextValuesSchema.infer

export const TimestampValuesSchema = type({ 'values?': 'string[]' }).describe(
  'List of timestamp values.',
)

export type TimestampValues = typeof TimestampValuesSchema.infer

export const StructuredDataObjectSchema = scope({
  DateValuesSchema: DateValuesSchema,
  DoubleValuesSchema: DoubleValuesSchema,
  EnumValuesSchema: EnumValuesSchema,
  HtmlValuesSchema: HtmlValuesSchema,
  IntegerValuesSchema: IntegerValuesSchema,
  TextValuesSchema: TextValuesSchema,
  TimestampValuesSchema: TimestampValuesSchema,
  StructuredDataObjectSchema: [
    {
      'properties?': [
        'NamedPropertySchema[]',
        '@',
        'The properties for the object. The maximum number of elements is 1000.',
      ],
    },
    '@',
    'A structured data object consisting of named properties.',
  ],
  ObjectValuesSchema: [
    { 'values?': 'StructuredDataObjectSchema[]' },
    '@',
    'List of object values.',
  ],
  NamedPropertySchema: [
    {
      'booleanValue?': 'boolean',
      'dateValues?': 'DateValuesSchema',
      'doubleValues?': 'DoubleValuesSchema',
      'enumValues?': 'EnumValuesSchema',
      'htmlValues?': 'HtmlValuesSchema',
      'integerValues?': 'IntegerValuesSchema',
      'name?': [
        'string',
        '@',
        'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
      ],
      'objectValues?': 'ObjectValuesSchema',
      'textValues?': 'TextValuesSchema',
      'timestampValues?': 'TimestampValuesSchema',
    },
    '@',
    'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
  ],
}).export().StructuredDataObjectSchema

export type StructuredDataObject = typeof StructuredDataObjectSchema.infer

export const NamedPropertySchema = scope({
  DateValuesSchema: DateValuesSchema,
  DoubleValuesSchema: DoubleValuesSchema,
  EnumValuesSchema: EnumValuesSchema,
  HtmlValuesSchema: HtmlValuesSchema,
  IntegerValuesSchema: IntegerValuesSchema,
  TextValuesSchema: TextValuesSchema,
  TimestampValuesSchema: TimestampValuesSchema,
  StructuredDataObjectSchema: [
    {
      'properties?': [
        'NamedPropertySchema[]',
        '@',
        'The properties for the object. The maximum number of elements is 1000.',
      ],
    },
    '@',
    'A structured data object consisting of named properties.',
  ],
  ObjectValuesSchema: [
    { 'values?': 'StructuredDataObjectSchema[]' },
    '@',
    'List of object values.',
  ],
  NamedPropertySchema: [
    {
      'booleanValue?': 'boolean',
      'dateValues?': 'DateValuesSchema',
      'doubleValues?': 'DoubleValuesSchema',
      'enumValues?': 'EnumValuesSchema',
      'htmlValues?': 'HtmlValuesSchema',
      'integerValues?': 'IntegerValuesSchema',
      'name?': [
        'string',
        '@',
        'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
      ],
      'objectValues?': 'ObjectValuesSchema',
      'textValues?': 'TextValuesSchema',
      'timestampValues?': 'TimestampValuesSchema',
    },
    '@',
    'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
  ],
}).export().NamedPropertySchema

export type NamedProperty = typeof NamedPropertySchema.infer

export const ObjectValuesSchema = scope({
  DateValuesSchema: DateValuesSchema,
  DoubleValuesSchema: DoubleValuesSchema,
  EnumValuesSchema: EnumValuesSchema,
  HtmlValuesSchema: HtmlValuesSchema,
  IntegerValuesSchema: IntegerValuesSchema,
  TextValuesSchema: TextValuesSchema,
  TimestampValuesSchema: TimestampValuesSchema,
  StructuredDataObjectSchema: [
    {
      'properties?': [
        'NamedPropertySchema[]',
        '@',
        'The properties for the object. The maximum number of elements is 1000.',
      ],
    },
    '@',
    'A structured data object consisting of named properties.',
  ],
  ObjectValuesSchema: [
    { 'values?': 'StructuredDataObjectSchema[]' },
    '@',
    'List of object values.',
  ],
  NamedPropertySchema: [
    {
      'booleanValue?': 'boolean',
      'dateValues?': 'DateValuesSchema',
      'doubleValues?': 'DoubleValuesSchema',
      'enumValues?': 'EnumValuesSchema',
      'htmlValues?': 'HtmlValuesSchema',
      'integerValues?': 'IntegerValuesSchema',
      'name?': [
        'string',
        '@',
        'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
      ],
      'objectValues?': 'ObjectValuesSchema',
      'textValues?': 'TextValuesSchema',
      'timestampValues?': 'TimestampValuesSchema',
    },
    '@',
    'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
  ],
}).export().ObjectValuesSchema

export type ObjectValues = typeof ObjectValuesSchema.infer

export const ItemStructuredDataSchema = type({
  'hash?': type('string').describe(
    'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
  ),
  'object?': StructuredDataObjectSchema.describe(
    'The structured data object that should conform to a registered object definition in the schema for the data source.',
  ),
}).describe('Available structured data fields for the item.')

export type ItemStructuredData = typeof ItemStructuredDataSchema.infer

export const ItemSchema = type({
  'acl?': ItemAclSchema.describe('Access control list for this item.'),
  'content?': ItemContentSchema.describe('Item content to be indexed and made text searchable.'),
  'itemType?': type(
    "'UNSPECIFIED' | 'CONTENT_ITEM' | 'CONTAINER_ITEM' | 'VIRTUAL_CONTAINER_ITEM'",
  ).describe('The type for this item.'),
  'metadata?': ItemMetadataSchema.describe('The metadata information.'),
  'name?': type('string').describe(
    'The name of the Item. Format: datasources/{source_id}/items/{item_id} This is a required field. The maximum length is 1536 characters.',
  ),
  'payload?': type('string').describe(
    'Additional state connector can store for this item. The maximum length is 10000 bytes.',
  ),
  'queue?': type('string').describe(
    'Queue this item belongs to. The maximum length is 100 characters.',
  ),
  'status?': ItemStatusSchema.describe('Status of the item. Output only field.'),
  'structuredData?': ItemStructuredDataSchema.describe(
    'The structured data for the item that should conform to a registered object definition in the schema for the data source.',
  ),
  'version?': type('string').describe(
    "Required. The indexing system stores the version from the datasource as a byte string and compares the Item version in the index to the version of the queued Item using lexical ordering. Cloud Search Indexing won't index or delete any queued item with a version value that is less than or equal to the version of the currently indexed item. The maximum length for this field is 1024 bytes. For information on how item version affects the deletion process, refer to [Handle revisions after manual deletes](https://developers.google.com/cloud-search/docs/guides/operations).",
  ),
}).describe(
  'Represents a single object that is an item in the search index, such as a file, folder, or a database record.',
)

export type Item = typeof ItemSchema.infer

export const IndexItemRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'indexItemOptions?': IndexItemOptionsSchema,
  'item?': ItemSchema.describe(
    'The name of the item. Format: datasources/{source_id}/items/{item_id}',
  ),
  'mode?': type("'UNSPECIFIED' | 'SYNCHRONOUS' | 'ASYNCHRONOUS'").describe(
    'Required. The RequestMode for this request.',
  ),
})

export type IndexItemRequest = typeof IndexItemRequestSchema.infer

export const InitializeCustomerRequestSchema = type({}).describe(
  'Request message for `InitializeCustomer` method.',
)

export type InitializeCustomerRequest = typeof InitializeCustomerRequestSchema.infer

export const IntegerOperatorOptionsSchema = type({
  'greaterThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the integer property using the greater-than operator. For example, if greaterThanOperatorName is *priorityabove* and the property's name is *priorityVal*, then queries like *priorityabove:<value>* show results only where the value of the property named *priorityVal* is greater than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'lessThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the integer property using the less-than operator. For example, if lessThanOperatorName is *prioritybelow* and the property's name is *priorityVal*, then queries like *prioritybelow:<value>* show results only where the value of the property named *priorityVal* is less than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the integer property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  'Used to provide a search operator for integer properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type IntegerOperatorOptions = typeof IntegerOperatorOptionsSchema.infer

export const IntegerPropertyOptionsSchema = type({
  'integerFacetingOptions?': IntegerFacetingOptionsSchema.describe(
    'If set, describes integer faceting options for the given integer property. The corresponding integer property should be marked isFacetable.',
  ),
  'maximumValue?': type('string').describe(
    'The maximum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values greater than the maximum are accepted and ranked with the same weight as items indexed with the maximum value.',
  ),
  'minimumValue?': type('string').describe(
    'The minimum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values less than the minimum are accepted and ranked with the same weight as items indexed with the minimum value.',
  ),
  'operatorOptions?': IntegerOperatorOptionsSchema.describe(
    'If set, describes how the integer should be used as a search operator.',
  ),
  'orderedRanking?': type("'NO_ORDER' | 'ASCENDING' | 'DESCENDING'").describe(
    'Used to specify the ordered ranking for the integer. Can only be used if isRepeatable is false.',
  ),
}).describe('The options for integer properties.')

export type IntegerPropertyOptions = typeof IntegerPropertyOptionsSchema.infer

export const ItemThreadSchema = type({
  'clusterInfo?': ClusterInfoSchema,
  'item?': type(FuseboxItemSchema)
    .array()
    .describe(
      'The Items in the ItemThread. In the context of a search, the list of Items may be a subset of those that logically belong to the ItemThread. The details of which items are included are available in the ItemThreadView returned in the overall rpc response.',
    ),
  'lastItemId?': type('string').describe(
    'The server id of the last item returned in the ItemThread. This can be deduced from the [item] list but is provided for convenience. When manually constructing an ItemThreadViewSpec to perform operations on the ItemThread, this value can be used as the [high_item_id_watermark].',
  ),
  'matchInfo?': FuseboxItemThreadMatchInfoSchema,
  'snippet?': type('string').describe(
    'A snippet summarizing the thread. This field is only populated for searches.',
  ),
  'threadKey?': MultiKeySchema.describe(
    'The MultiKey that identifies this thread. This value never changes, i.e. remains constant across modifications to the thread, including addition, relabeling, or deletion of contained Items. As such, the thread key may not necessarily correspond to the key of an contained Item. Legacy note: The "server_id" of the thread key is equivalent to the notion of the "original thread id" in the CSS API.',
  ),
  'threadLocator?': type('string').describe(
    'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
  ),
  'topicState?': TopicStateSchema.describe('Next available id : 10'),
  'version?': type('string').describe(
    'The latest history operation id that resulted in a mutation of any item in the thread.',
  ),
}).describe(
  'An ItemThread is an ordered list of Items. An ItemThread corresponds to a "conversation" in the context of mail. An Item belongs to exactly one ItemThread.',
)

export type ItemThread = typeof ItemThreadSchema.infer

export const ListDataSourceResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'sources?': type(DataSourceSchema).array(),
})

export type ListDataSourceResponse = typeof ListDataSourceResponseSchema.infer

export const ListItemNamesForUnmappedIdentityResponseSchema = type({
  'itemNames?': 'string[]',
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListItemNamesForUnmappedIdentityResponse =
  typeof ListItemNamesForUnmappedIdentityResponseSchema.infer

export const ListItemsResponseSchema = type({
  'items?': type(ItemSchema).array(),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type ListItemsResponse = typeof ListItemsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const QueryOperatorSchema = type({
  'displayName?': type('string').describe('Display name of the operator'),
  'enumValues?': type('string[]').describe(
    'Potential list of values for the opeatror field. This field is only filled when we can safely enumerate all the possible values of this operator.',
  ),
  'greaterThanOperatorName?': type('string').describe(
    'Indicates the operator name that can be used to isolate the property using the greater-than operator.',
  ),
  'isFacetable?': type('boolean').describe('Can this operator be used to get facets.'),
  'isRepeatable?': type('boolean').describe(
    'Indicates if multiple values can be set for this property.',
  ),
  'isReturnable?': type('boolean').describe(
    'Will the property associated with this facet be returned as part of search results.',
  ),
  'isSortable?': type('boolean').describe('Can this operator be used to sort results.'),
  'isSuggestable?': type('boolean').describe('Can get suggestions for this field.'),
  'lessThanOperatorName?': type('string').describe(
    'Indicates the operator name that can be used to isolate the property using the less-than operator.',
  ),
  'objectType?': type('string').describe(
    'The name of the object corresponding to the operator. This field is only filled for schema-specific operators, and is unset for common operators.',
  ),
  'operatorName?': type('string').describe('The name of the operator.'),
  'type?': type(
    "'UNKNOWN' | 'INTEGER' | 'DOUBLE' | 'TIMESTAMP' | 'BOOLEAN' | 'ENUM' | 'DATE' | 'TEXT' | 'HTML'",
  ).describe('The type of the operator.'),
}).describe('The definition of a operator that can be used in a Search/Suggest request.')

export type QueryOperator = typeof QueryOperatorSchema.infer

export const QuerySourceSchema = type({
  'displayName?': type('string').describe('Display name of the data source.'),
  'operators?': type(QueryOperatorSchema)
    .array()
    .describe('List of all operators applicable for this source.'),
  'shortName?': type('string').describe(
    "A short name or alias for the source. This value can be used with the 'source' operator.",
  ),
  'source?': SourceSchema.describe('The name of the source'),
}).describe('List of sources that the user can search using the query API.')

export type QuerySource = typeof QuerySourceSchema.infer

export const ListQuerySourcesResponseSchema = type({
  'nextPageToken?': 'string',
  'sources?': type(QuerySourceSchema).array(),
}).describe('List sources response.')

export type ListQuerySourcesResponse = typeof ListQuerySourcesResponseSchema.infer

export const SortOptionsSchema = type({
  'operatorName?': type('string').describe(
    'The name of the operator corresponding to the field to sort on. The corresponding property must be marked as sortable.',
  ),
  'sortOrder?': type("'ASCENDING' | 'DESCENDING'").describe('Ascending is the default sort order'),
})

export type SortOptions = typeof SortOptionsSchema.infer

export const QueryInterpretationConfigSchema = type({
  'forceDisableSupplementalResults?': type('boolean').describe(
    'Set this flag to disable supplemental results retrieval, setting a flag here will not retrieve supplemental results for queries associated with a given search application. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for supplemental results.',
  ),
  'forceVerbatimMode?': type('boolean').describe(
    'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental results retrieval, and usage of synonyms including custom ones. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for verbatim mode.',
  ),
}).describe('Default options to interpret user query.')

export type QueryInterpretationConfig = typeof QueryInterpretationConfigSchema.infer

export const ScoringConfigSchema = type({
  'disableFreshness?': type('boolean').describe(
    'Whether to use freshness as a ranking signal. By default, freshness is used as a ranking signal. Note that this setting is not available in the Admin UI.',
  ),
  'disablePersonalization?': type('boolean').describe(
    'Whether to personalize the results. By default, personal signals will be used to boost results.',
  ),
}).describe('Scoring configurations for a source while processing a Search or Suggest request.')

export type ScoringConfig = typeof ScoringConfigSchema.infer

export const SourceCrowdingConfigSchema = type({
  'numResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results allowed from a datasource in a result page as long as results from other sources are not exhausted. Value specified must not be negative. A default value is used if this value is equal to 0. To disable crowding, set the value greater than 100.',
  ),
  'numSuggestions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of suggestions allowed from a source. No limits will be set on results if this value is less than or equal to 0.',
  ),
}).describe(
  'Set search results crowding limits. Crowding is a situation in which multiple results from the same source or host "crowd out" other results, diminishing the quality of search for users. To foster better search quality and source diversity in search results, you can set a condition to reduce repetitive results by source.',
)

export type SourceCrowdingConfig = typeof SourceCrowdingConfigSchema.infer

export const SourceScoringConfigSchema = type({
  'sourceImportance?': type("'DEFAULT' | 'LOW' | 'HIGH'").describe('Importance of the source.'),
}).describe(
  'Set the scoring configuration. This allows modifying the ranking of results for a source.',
)

export type SourceScoringConfig = typeof SourceScoringConfigSchema.infer

export const SourceConfigSchema = type({
  'crowdingConfig?': SourceCrowdingConfigSchema.describe(
    'The crowding configuration for the source.',
  ),
  'scoringConfig?': SourceScoringConfigSchema.describe('The scoring configuration for the source.'),
  'source?': SourceSchema.describe('The source for which this configuration is to be used.'),
}).describe('Configurations for a source while processing a Search or Suggest request.')

export type SourceConfig = typeof SourceConfigSchema.infer

export const SearchApplicationSchema = type({
  'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
    .array()
    .describe('Retrictions applied to the configurations. The maximum number of elements is 10.'),
  'defaultFacetOptions?': type(FacetOptionsSchema)
    .array()
    .describe(
      'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
    ),
  'defaultSortOptions?': SortOptionsSchema.describe(
    'The default options for sorting the search results',
  ),
  'displayName?': type('string').describe(
    'Display name of the Search Application. The maximum length is 300 characters.',
  ),
  'enableAuditLog?': type('boolean').describe(
    'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
  ),
  'name?': type('string').describe(
    'The name of the Search Application. Format: searchapplications/{application_id}.',
  ),
  'operationIds?': type('string[]').describe(
    'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
  ),
  'queryInterpretationConfig?': QueryInterpretationConfigSchema.describe(
    'The default options for query interpretation',
  ),
  'returnResultThumbnailUrls?': type('boolean').describe(
    'With each result we should return the URI for its thumbnail (when applicable)',
  ),
  'scoringConfig?': ScoringConfigSchema.describe('Configuration for ranking results.'),
  'sourceConfig?': type(SourceConfigSchema)
    .array()
    .describe('Configuration for a sources specified in data_source_restrictions.'),
}).describe('SearchApplication')

export type SearchApplication = typeof SearchApplicationSchema.infer

export const ListSearchApplicationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'searchApplications?': type(SearchApplicationSchema).array(),
})

export type ListSearchApplicationsResponse = typeof ListSearchApplicationsResponseSchema.infer

export const UnmappedIdentitySchema = type({
  'externalIdentity?': PrincipalSchema.describe('The resource name for an external user.'),
  'resolutionStatusCode?': type(
    "'CODE_UNSPECIFIED' | 'NOT_FOUND' | 'IDENTITY_SOURCE_NOT_FOUND' | 'IDENTITY_SOURCE_MISCONFIGURED' | 'TOO_MANY_MAPPINGS_FOUND' | 'INTERNAL_ERROR'",
  ).describe('The resolution status for the external identity.'),
})

export type UnmappedIdentity = typeof UnmappedIdentitySchema.infer

export const ListUnmappedIdentitiesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unmappedIdentities?': type(UnmappedIdentitySchema).array(),
})

export type ListUnmappedIdentitiesResponse = typeof ListUnmappedIdentitiesResponseSchema.infer

export const MatchRangeSchema = type({
  'end?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'End of the match in the snippet.',
  ),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting position of the match in the snippet.',
  ),
}).describe('Matched range of a snippet [start, end).')

export type MatchRange = typeof MatchRangeSchema.infer

export const MediaSchema = type({
  'resourceName?': type('string').describe('Name of the media resource.'),
}).describe('Media resource.')

export type Media = typeof MediaSchema.infer

export const MessageAttributesSchema = type({
  'isTombstone?': type('boolean').describe(
    'If true: message is a tombstone in the client. Default false.',
  ),
}).describe('Stores tombstone message attributes: go/tombstone-message-attributes-overview')

export type MessageAttributes = typeof MessageAttributesSchema.infer

export const PersonalLabelTagSchema = type({
  'labelId?': type('string').describe(
    'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Examples: "^t" for "Starred", "^nu" for "Nudged".',
  ),
}).describe(
  'An individual instance (or "tag") of a label configured as a personal type that\'s associated with a message.',
)

export type PersonalLabelTag = typeof PersonalLabelTagSchema.infer

export const PrivateMessageInfoSchema = type({
  'annotations?': type(AnnotationSchema).array().describe('Annotations private to {@code userId}.'),
  'attachments?': type(AttachmentSchema).array().describe('Attachments private to {@code userId}.'),
  'contextualAddOnMarkup?': type(GoogleChatV1ContextualAddOnMarkupSchema).array(),
  'gsuiteIntegrationMetadata?': type(GsuiteIntegrationMetadataSchema).array(),
  'text?': type('string').describe(
    'Text private to {@code user_id}. Initial restriction: Only one of public text or private text is rendered on the client. So if public text is set, private text is ignored.',
  ),
  'userId?': UserIdSchema.describe(
    'Required. The elements in this struct are visible to this user.',
  ),
}).describe(
  'Private message information specific to a given user. DEPRECATED: Use the privateMessageViewer field in CreateMessageInfo instead.',
)

export type PrivateMessageInfo = typeof PrivateMessageInfoSchema.infer

export const MessagePropsSchema = type({ 'babelProps?': BabelMessagePropsSchema }).describe(
  'Container for storing properties applicable to messages. For now (until storage consolidation is complete), it will only be used for babel props. In the future it could be used to house Dynamite properties for experimenting/rapid prototyping.',
)

export type MessageProps = typeof MessagePropsSchema.infer

export const QuotedMessageMetadataSchema = type({
  'annotations?': type(AnnotationSchema)
    .array()
    .describe('Output only. Snapshot of the annotations of the quoted message.'),
  'appProfile?': AppsDynamiteSharedAppProfileSchema.describe(
    'Output only. Custom display profile info for apps. Will be empty for real users.',
  ),
  'botAttachmentState?': type(
    "'BOT_ATTACHMENT_STATE_UNSPECIFIED' | 'BOT_ATTACHMENT_STATE_HAS_BOT_ATTACHMENT' | 'BOT_ATTACHMENT_STATE_NO_BOT_ATTACHMENT'",
  ).describe(
    'Output only. The bot attachment state of the quoted message. Used by clients to display a bot attachment indicator in the UI.',
  ),
  'createTimeMicros?': type('string').describe(
    'Output only. Time when the quoted message was posted in microseconds.',
  ),
  'creatorId?': UserIdSchema.describe(
    'Output only. ID of the User who posted the quoted message. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
  ),
  'lastEditTimeMicros?': type('string').describe(
    'Output only. Time when the quoted message was last edited by a user at the time when quoting action happens. Time is in microseconds.',
  ),
  'lastUpdateTimeWhenQuotedMicros?': type('string').describe(
    'The `last_update_time` of the original message when the client initiated the quote creation. This is derived from the request payload passed from clients. Used to fetch the quoted message contents at a specific time on the read path. This field is populated from storage directly.',
  ),
  'messageId?': MessageIdSchema.describe(
    'MessageId of the original message that is being quoted. This is derived from the request payload passed from clients. This field is populated from storage directly.',
  ),
  'messageState?': type(
    "'MESSAGE_STATE_UNSPECIFIED' | 'MESSAGE_STATE_ACTIVE' | 'MESSAGE_STATE_DELETED' | 'MESSAGE_STATE_OTR_EDITED'",
  ).describe(
    'Output only. The state of the quoted message. Used by clients to display tombstones for quotes that reference a deleted message.',
  ),
  'retentionSettings?': AppsDynamiteSharedRetentionSettingsSchema.describe(
    'Output only. The retention (OTR) settings of the quoted message.',
  ),
  'textBody?': type('string').describe(
    'Output only. Snapshot of the text body of the quoted message.',
  ),
  'updaterId?': UserIdSchema.describe(
    'Output only. ID of the User who last updated (created/edited/deleted) the quoted message at the time when quoting action happens. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
  ),
  'uploadMetadata?': type(UploadMetadataSchema)
    .array()
    .describe('Output only. Upload metadata of the quoted message.'),
}).describe(
  "Quote metadata: go/message-quoting-be-dd-v2. This proto is only used on the read path. For the request proto, refer to `QuotedMessagePayload`. Fields are either derived from storage directly from the Item this metadata belongs to, or is hydrated at read time from another Item read. Note: QuotedMessageMetadata proto is similar to Message proto with less field. Reasons to differtiate QuotedMessageMetadata from Message are: 1. Not all fields for original message is applicable for quoted message. (E.g. reactions, is_inline_reply, etc.), thus separting out for confusion. 2. We don't support nested message quoting. For more detailed discussion, please see http://shortn/_VsSXQb2C7P. For future reference: if your new feature/field will be supported in message quoting feature (go/chat-quoting-prd), you will need to add that field within QuotedMessageMetadata",
)

export type QuotedMessageMetadata = typeof QuotedMessageMetadataSchema.infer

export const TombstoneMetadataSchema = type({
  'tombstoneType?': type(
    "'TOMBSTONE_UNSPECIFIED' | 'CREATOR' | 'ROOM_OWNER' | 'ADMIN' | 'APP_MESSAGE_EXPIRY' | 'CREATOR_VIA_APP' | 'ROOM_OWNER_VIA_APP'",
  ).describe('Indicates the type of Tombstone.'),
}).describe(
  'Tombstoning is the act of leaving a contextual trace when deleting a message. See more: go/tombstone-prd, go/hub-dynamite-tombstones-server-design-v2.',
)

export type TombstoneMetadata = typeof TombstoneMetadataSchema.infer

export const MessageSchema = type({
  'annotations?': type(AnnotationSchema)
    .array()
    .describe('Annotations parsed and extracted from the text body.'),
  'appProfile?': AppsDynamiteSharedAppProfileSchema.describe(
    'Custom display profile info for apps. Leave the field empty for real users.',
  ),
  'attachments?': type(AttachmentSchema)
    .array()
    .describe('Attachments parsed from incoming webhooks'),
  'attributes?': MessageAttributesSchema.describe(
    'Lightweight message attributes which values are calculated and set in the servers.',
  ),
  'botResponses?': type(BotResponseSchema)
    .array()
    .describe('Responses from bots indicating if extra auth/config is needed.'),
  'communalLabels?': type(CommunalLabelTagSchema)
    .array()
    .describe(
      'Communal labels associated with a message. These exist on the message itself regardless of which user fetches them. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details.',
    ),
  'contentReportSummary?': ContentReportSummarySchema,
  'createTime?': type('string').describe('Time when the Message was posted in microseconds.'),
  'creatorId?': UserIdSchema.describe(
    'ID of the User who posted the Message. This includes information to identify if this was posted by an App on behalf of a user.',
  ),
  'deletableBy?': type(
    "'PERMISSION_UNSPECIFIED' | 'PERMISSION_NO_ONE' | 'PERMISSION_CREATOR' | 'PERMISSION_MEMBER'",
  ).describe(
    'Indicates who can delete the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
  ),
  'deleteTime?': type('string').describe(
    'Time when the Message was deleted in microseconds. This field is set to nonzero value only for Messages deleted globally.',
  ),
  'deleteTimeForRequester?': type('string').describe(
    'Time when the Message was per-user deleted by the message requester in microseconds. This field is set to nonzero value only for Message per-user deleted by the requester.',
  ),
  'deletedByVault?': type('boolean').describe(
    'Was this message deleted by Vault (Only used for Vault support) This is false if message is live or message was deleted by user.',
  ),
  'dlpScanSummary?': DlpScanSummarySchema.describe(
    'Data Loss Prevention scan information for this message. Messages are evaluated in the backend on create message/topic and edit message actions. DEPRECATED: Use DATA_LOSS_PREVENTION Annotation.',
  ),
  'editableBy?': type(
    "'PERMISSION_UNSPECIFIED' | 'PERMISSION_NO_ONE' | 'PERMISSION_CREATOR' | 'PERMISSION_MEMBER'",
  ).describe(
    'Indicates who can edit the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
  ),
  'fallbackText?': type('string').describe(
    'A plain-text description of the attachment, used when clients cannot display formatted attachment (e.g. mobile push notifications).',
  ),
  'id?': MessageIdSchema.describe('ID of the resource.'),
  'isContentPurged?': type('boolean').describe(
    'Whether the message is content purged. Content purged messages contain only data required for tombstone (see go/chat-infinite-tombstone). This field is only used by Vault to display tombstone and should only be set to true if the message is a tombstone.',
  ),
  'isInlineReply?': type('boolean').describe(
    "Output only. Indicates if the message is an inline reply. Set to true only if the message's ParentPath is non-NULL. Currently, only inline replies have non-NULL ParentPath. See go/chat-be-inline-reply-indicator.",
  ),
  'lastEditTime?': type('string').describe(
    'If the message was edited by a user, timestamp of the last edit, in microseconds.',
  ),
  'lastUpdateTime?': type('string').describe(
    'Time when the Message text was last updated in microseconds.',
  ),
  'localId?': type('string').describe('A unique id specified on the client side.'),
  'messageIntegrationPayload?': AppsDynamiteSharedMessageIntegrationPayloadSchema.describe(
    'An optional payload (restricted to 1P applications) that will be stored with this message. This can only be set by the 1P API and should be used to deliver additional data such a 1P sync version, 1P entity ID to the client for more advanced functionality [Eg. inform Group Tasks tab of new version while linking, fetch & render a live Task/Meet call tile].',
  ),
  'messageOrigin?': type(
    "'ORIGIN_NOT_SET' | 'ORIGIN_DYNAMITE' | 'ORIGIN_BABEL_INTEROP_LIVE' | 'ORIGIN_BABEL_INTEROP_RETRY' | 'ORIGIN_BABEL' | 'ORIGIN_BABEL_DUAL_WRITE' | 'ORIGIN_BABEL_DUAL_WRITE_RETRY' | 'ORIGIN_BACKFILL_FROM_PAPYRUS' | 'ORIGIN_BACKFILL_FROM_GMAIL_ARCHIVE'",
  ).describe('Where the message was posted from'),
  'messageState?': type("'PUBLIC' | 'PRIVATE'").describe(
    'State of the message, indicating whether the message is visible to all members in the group or is only visible to the sender only, or the private_message_viewer if it is set.',
  ),
  'originAppSuggestions?': type(AppsDynamiteSharedOriginAppSuggestionSchema)
    .array()
    .describe('Indicates if this message contains any suggestions that were provided by any Apps.'),
  'personalLabels?': type(PersonalLabelTagSchema)
    .array()
    .describe(
      'Personal labels associated with a message for the viewing user. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details. NOTE: This will be unpopulated in the case of SpaceChangelog events.',
    ),
  'privateMessageInfos?': type(PrivateMessageInfoSchema)
    .array()
    .describe(
      'A list of per-user private information. This is deprecated, because we no longer plan to support partially private messages or private messages for multiple users. The message_state and private_message_viewer fields should be sufficient for this infrastructure.',
    ),
  'privateMessageViewer?': UserIdSchema.describe(
    'Should only be set if the Message State is PRIVATE. If set, the message content is only visible to this user (and any apps associated with the message), as well as the message creator. If unset, a private message is visible to the message creator only.',
  ),
  'props?': MessagePropsSchema.describe(
    'Contains additional (currently Hangouts Classic only) properties applicable to this message.',
  ),
  'quotedByState?': type(
    "'QUOTED_BY_STATE_UNSPECIFIED' | 'QUOTED_BY_STATE_HAS_BEEN_QUOTED' | 'QUOTED_BY_STATE_HAS_NOT_BEEN_QUOTED'",
  ).describe(
    'Output only. Whether this message has been quoted by another message or not. Used by clients to handle message edit flows for messages that have been quoted.',
  ),
  'quotedMessageMetadata?': QuotedMessageMetadataSchema.describe(
    'Output only. Metadata for a message that is quoted by this message.',
  ),
  'reactions?': type(AppsDynamiteSharedReactionSchema)
    .array()
    .describe(
      'A list of user reactions to this message. Ordered by the timestamp of the first reaction, ascending (oldest to newest).',
    ),
  'reports?': type(ContentReportSchema)
    .array()
    .describe('Output only. Details of content reports. Set only when the request asks for it.'),
  'retentionSettings?': AppsDynamiteSharedRetentionSettingsSchema.describe(
    'The retention settings of the message.',
  ),
  'richTextFormattingType?': type(
    "'NONE' | 'MARKDOWN' | 'FORMAT_ANNOTATIONS' | 'FORMAT_ANNOTATIONS_IGNORED' | 'FORMAT_ANNOTATIONS_IGNORED_WITH_MARKDOWN'",
  ).describe(
    'Used by clients to correctly log format type for message creation due to complexity with client side optimistic update (see go/content-metric-post-send-logging for details). Currently, only set by server in the message or topic creation path.',
  ),
  'secondaryMessageKey?': type('string').describe(
    'A client-specified string that can be used to uniquely identify a message in a space, in lieu of `id.message_id`.',
  ),
  'textBody?': type('string').describe('Plaintext body of the Message.'),
  'tombstoneMetadata?': TombstoneMetadataSchema.describe(
    'Information for the stoning of a Message.',
  ),
  'updaterId?': UserIdSchema.describe(
    'ID of the User who last updated (created/edited/deleted) the Message. This includes information to identify if this was updated by an App on behalf of a user.',
  ),
  'uploadMetadata?': type(UploadMetadataSchema)
    .array()
    .describe(
      'UploadMetadata b/36864213 is an ongoing effort to move UploadMetadata out of annotations field and save it to upload_metadata field only. After the migration, UploadMetadata will only be saved in this field.',
    ),
}).describe('Message posted to a Space.')

export type Message = typeof MessageSchema.infer

export const MessageInfoSchema = type({
  'authorUserType?': type("'HUMAN' | 'BOT'").describe('Message author’s user type (human/bot).'),
  'message?': MessageSchema.describe('The content of a matching message.'),
  'searcherMembershipState?': type(
    "'MEMBER_UNKNOWN' | 'MEMBER_INVITED' | 'MEMBER_JOINED' | 'MEMBER_NOT_A_MEMBER' | 'MEMBER_FAILED'",
  ).describe("Searcher's membership state in the space where the message is posted."),
})

export type MessageInfo = typeof MessageInfoSchema.infer

export const ResultDisplayFieldSchema = type({
  'label?': type('string').describe('The display label for the property.'),
  'operatorName?': type('string').describe('The operator name of the property.'),
  'property?': NamedPropertySchema.describe('The name value pair for the property.'),
}).describe('Display Fields for Search Results')

export type ResultDisplayField = typeof ResultDisplayFieldSchema.infer

export const ResultDisplayLineSchema = type({
  'fields?': type(ResultDisplayFieldSchema).array(),
}).describe('The collection of fields that make up a displayed line')

export type ResultDisplayLine = typeof ResultDisplayLineSchema.infer

export const ResultDisplayMetadataSchema = type({
  'metalines?': type(ResultDisplayLineSchema)
    .array()
    .describe('The metalines content to be displayed with the result.'),
  'objectTypeLabel?': type('string').describe('The display label for the object.'),
})

export type ResultDisplayMetadata = typeof ResultDisplayMetadataSchema.infer

export const NameSchema = type({
  'displayName?': type('string').describe(
    "The read-only display name formatted according to the locale specified by the viewer's account or the `Accept-Language` HTTP header.",
  ),
}).describe("A person's name.")

export type Name = typeof NameSchema.infer

export const PhoneNumberSchema = type({
  'phoneNumber?': type('string').describe('The phone number of the person.'),
  'type?': "'OTHER' | 'MOBILE' | 'OFFICE'",
}).describe("A person's Phone Number")

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const PhotoSchema = type({
  'url?': type('string').describe('The URL of the photo.'),
}).describe("A person's photo.")

export type Photo = typeof PhotoSchema.infer

export const PersonSchema = type({
  'emailAddresses?': type(EmailAddressSchema).array().describe("The person's email addresses"),
  'name?': type('string').describe(
    'The resource name of the person to provide information about. See [`People.get`](https://developers.google.com/people/api/rest/v1/people/get) from the Google People API.',
  ),
  'obfuscatedId?': type('string').describe('Obfuscated ID of a person.'),
  'personNames?': type(NameSchema).array().describe("The person's name"),
  'phoneNumbers?': type(PhoneNumberSchema).array().describe("The person's phone numbers"),
  'photos?': type(PhotoSchema)
    .array()
    .describe(
      "A person's read-only photo. A picture shown next to the person's name to help others recognize the person in search results.",
    ),
}).describe('Object to represent a person.')

export type Person = typeof PersonSchema.infer

export const MetadataSchema = type({
  'createTime?': type('string').describe(
    'The creation time for this document or object in the search result.',
  ),
  'displayOptions?': ResultDisplayMetadataSchema.describe(
    'Options that specify how to display a structured data search result.',
  ),
  'fields?': type(NamedPropertySchema)
    .array()
    .describe('Indexed fields in structured data, returned as a generic named property.'),
  'mimeType?': type('string').describe('Mime type of the search result.'),
  'objectType?': type('string').describe('Object type of the search result.'),
  'owner?': PersonSchema.describe(
    'Owner (usually creator) of the document or object of the search result.',
  ),
  'source?': SourceSchema.describe('The named source for the result, such as Gmail.'),
  'thumbnailUrl?': type('string').describe('The thumbnail URL of the result.'),
  'updateTime?': type('string').describe(
    'The last modified date for the object in the search result. If not set in the item, the value returned here is empty. When `updateTime` is used for calculating freshness and is not set, this value defaults to 2 years from the current time.',
  ),
}).describe('Metadata of a matched search result.')

export type Metadata = typeof MetadataSchema.infer

export const MetalineSchema = type({
  'properties?': type(DisplayedPropertySchema)
    .array()
    .describe(
      'The list of displayed properties for the metaline. The maximum number of properties is 5.',
    ),
}).describe(
  'A metaline is a list of properties that are displayed along with the search result to provide context.',
)

export type Metaline = typeof MetalineSchema.infer

export const ObjectDisplayOptionsSchema = type({
  'metalines?': type(MetalineSchema)
    .array()
    .describe(
      'Defines the properties that are displayed in the metalines of the search results. The property values are displayed in the order given here. If a property holds multiple values, all of the values are displayed before the next properties. For this reason, it is a good practice to specify singular properties before repeated properties in this list. All of the properties must set is_returnable to true. The maximum number of metalines is 3.',
    ),
  'objectDisplayLabel?': type('string').describe(
    "The user friendly label to display in the search result to indicate the type of the item. This is OPTIONAL; if not provided, an object label isn't displayed on the context line of the search results. The maximum length is 64 characters.",
  ),
}).describe('The display options for an object.')

export type ObjectDisplayOptions = typeof ObjectDisplayOptionsSchema.infer

export const ObjectOptionsSchema = type({
  'displayOptions?': ObjectDisplayOptionsSchema.describe(
    'The options that determine how the object is displayed in the Cloud Search results page.',
  ),
  'freshnessOptions?': FreshnessOptionsSchema.describe('The freshness options for an object.'),
  'suggestionFilteringOperators?': type('string[]').describe(
    'Operators that can be used to filter suggestions. For Suggest API, only operators mentioned here will be honored in the FilterOptions. Only TEXT and ENUM operators are supported. NOTE: "objecttype", "type" and "mimetype" are already supported. This property is to configure schema specific operators. Even though this is an array, only one operator can be specified. This is an array for future extensibility. Operators mapping to multiple properties within the same object are not supported. If the operator spans across different object types, this option has to be set once for each object definition.',
  ),
}).describe('The options for an object.')

export type ObjectOptions = typeof ObjectOptionsSchema.infer

export const PropertyDisplayOptionsSchema = type({
  'displayLabel?': type('string').describe(
    "The user friendly label for the property that is used if the property is specified to be displayed in ObjectDisplayOptions. If provided, the display label is shown in front of the property values when the property is part of the object display options. For example, if the property value is '1', the value by itself may not be useful context for the user. If the display name given was 'priority', then the user sees 'priority : 1' in the search results which provides clear context to search users. This is OPTIONAL; if not given, only the property values are displayed. The maximum length is 64 characters.",
  ),
}).describe('The display options for a property.')

export type PropertyDisplayOptions = typeof PropertyDisplayOptionsSchema.infer

export const TextOperatorOptionsSchema = type({
  'exactMatchWithOperator?': type('boolean').describe(
    'If true, the text value is tokenized as one atomic value in operator searches and facet matches. For example, if the operator name is "genre" and the value is "science-fiction" the query restrictions "genre:science" and "genre:fiction" doesn\'t match the item; "genre:science-fiction" does. Text value matching is case-sensitive and does not remove special characters. If false, the text is tokenized. For example, if the value is "science-fiction" the queries "genre:science" and "genre:fiction" matches the item.',
  ),
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the text property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any text properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  'Used to provide a search operator for text properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type TextOperatorOptions = typeof TextOperatorOptionsSchema.infer

export const TextPropertyOptionsSchema = type({
  'operatorOptions?': TextOperatorOptionsSchema.describe(
    'If set, describes how the property should be used as a search operator.',
  ),
  'retrievalImportance?': RetrievalImportanceSchema.describe(
    'Indicates the search quality importance of the tokens within the field when used for retrieval.',
  ),
}).describe('The options for text properties.')

export type TextPropertyOptions = typeof TextPropertyOptionsSchema.infer

export const TimestampOperatorOptionsSchema = type({
  'greaterThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the timestamp property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'lessThanOperatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the timestamp property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
  'operatorName?': type('string').describe(
    "Indicates the operator name required in the query in order to isolate the timestamp property. For example, if operatorName is *closedon* and the property's name is *closeDate*, then queries like *closedon:<value>* show results only where the value of the property named *closeDate* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
  ),
}).describe(
  'Used to provide a search operator for timestamp properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
)

export type TimestampOperatorOptions = typeof TimestampOperatorOptionsSchema.infer

export const TimestampPropertyOptionsSchema = type({
  'operatorOptions?': TimestampOperatorOptionsSchema.describe(
    'If set, describes how the timestamp should be used as a search operator.',
  ),
}).describe('The options for timestamp properties.')

export type TimestampPropertyOptions = typeof TimestampPropertyOptionsSchema.infer

export const PropertyDefinitionSchema = scope({
  BooleanPropertyOptionsSchema: BooleanPropertyOptionsSchema,
  DatePropertyOptionsSchema: DatePropertyOptionsSchema,
  PropertyDisplayOptionsSchema: PropertyDisplayOptionsSchema,
  DoublePropertyOptionsSchema: DoublePropertyOptionsSchema,
  EnumPropertyOptionsSchema: EnumPropertyOptionsSchema,
  HtmlPropertyOptionsSchema: HtmlPropertyOptionsSchema,
  IntegerPropertyOptionsSchema: IntegerPropertyOptionsSchema,
  TextPropertyOptionsSchema: TextPropertyOptionsSchema,
  TimestampPropertyOptionsSchema: TimestampPropertyOptionsSchema,
  PropertyDefinitionSchema: [
    {
      'booleanPropertyOptions?': 'BooleanPropertyOptionsSchema',
      'datePropertyOptions?': 'DatePropertyOptionsSchema',
      'displayOptions?': [
        'PropertyDisplayOptionsSchema',
        '@',
        "The options that determine how the property is displayed in the Cloud Search results page if it's specified to be displayed in the object's display options.",
      ],
      'doublePropertyOptions?': 'DoublePropertyOptionsSchema',
      'enumPropertyOptions?': 'EnumPropertyOptionsSchema',
      'htmlPropertyOptions?': 'HtmlPropertyOptionsSchema',
      'integerPropertyOptions?': 'IntegerPropertyOptionsSchema',
      'isFacetable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
      ],
      'isRepeatable?': [
        'boolean',
        '@',
        'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
      ],
      'isReturnable?': [
        'boolean',
        '@',
        'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
      ],
      'isSortable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
      ],
      'isSuggestable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for generating query suggestions.',
      ],
      'isWildcardSearchable?': [
        'boolean',
        '@',
        'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
      ],
      'name?': [
        'string',
        '@',
        'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      ],
      'objectPropertyOptions?': 'ObjectPropertyOptionsSchema',
      'textPropertyOptions?': 'TextPropertyOptionsSchema',
      'timestampPropertyOptions?': 'TimestampPropertyOptionsSchema',
    },
    '@',
    'The definition of a property within an object.',
  ],
  ObjectPropertyOptionsSchema: [
    {
      'subobjectProperties?': [
        'PropertyDefinitionSchema[]',
        '@',
        'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
      ],
    },
    '@',
    'The options for object properties.',
  ],
}).export().PropertyDefinitionSchema

export type PropertyDefinition = typeof PropertyDefinitionSchema.infer

export const ObjectPropertyOptionsSchema = scope({
  BooleanPropertyOptionsSchema: BooleanPropertyOptionsSchema,
  DatePropertyOptionsSchema: DatePropertyOptionsSchema,
  PropertyDisplayOptionsSchema: PropertyDisplayOptionsSchema,
  DoublePropertyOptionsSchema: DoublePropertyOptionsSchema,
  EnumPropertyOptionsSchema: EnumPropertyOptionsSchema,
  HtmlPropertyOptionsSchema: HtmlPropertyOptionsSchema,
  IntegerPropertyOptionsSchema: IntegerPropertyOptionsSchema,
  TextPropertyOptionsSchema: TextPropertyOptionsSchema,
  TimestampPropertyOptionsSchema: TimestampPropertyOptionsSchema,
  PropertyDefinitionSchema: [
    {
      'booleanPropertyOptions?': 'BooleanPropertyOptionsSchema',
      'datePropertyOptions?': 'DatePropertyOptionsSchema',
      'displayOptions?': [
        'PropertyDisplayOptionsSchema',
        '@',
        "The options that determine how the property is displayed in the Cloud Search results page if it's specified to be displayed in the object's display options.",
      ],
      'doublePropertyOptions?': 'DoublePropertyOptionsSchema',
      'enumPropertyOptions?': 'EnumPropertyOptionsSchema',
      'htmlPropertyOptions?': 'HtmlPropertyOptionsSchema',
      'integerPropertyOptions?': 'IntegerPropertyOptionsSchema',
      'isFacetable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
      ],
      'isRepeatable?': [
        'boolean',
        '@',
        'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
      ],
      'isReturnable?': [
        'boolean',
        '@',
        'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
      ],
      'isSortable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
      ],
      'isSuggestable?': [
        'boolean',
        '@',
        'Indicates that the property can be used for generating query suggestions.',
      ],
      'isWildcardSearchable?': [
        'boolean',
        '@',
        'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
      ],
      'name?': [
        'string',
        '@',
        'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      ],
      'objectPropertyOptions?': 'ObjectPropertyOptionsSchema',
      'textPropertyOptions?': 'TextPropertyOptionsSchema',
      'timestampPropertyOptions?': 'TimestampPropertyOptionsSchema',
    },
    '@',
    'The definition of a property within an object.',
  ],
  ObjectPropertyOptionsSchema: [
    {
      'subobjectProperties?': [
        'PropertyDefinitionSchema[]',
        '@',
        'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
      ],
    },
    '@',
    'The options for object properties.',
  ],
}).export().ObjectPropertyOptionsSchema

export type ObjectPropertyOptions = typeof ObjectPropertyOptionsSchema.infer

export const ObjectDefinitionSchema = type({
  'name?': type('string').describe(
    'The name for the object, which then defines its type. Item indexing requests should set the objectType field equal to this value. For example, if *name* is *Document*, then indexing requests for items of type Document should set objectType equal to *Document*. Each object definition must be uniquely named within a schema. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
  ),
  'options?': ObjectOptionsSchema.describe('The optional object-specific options.'),
  'propertyDefinitions?': type(PropertyDefinitionSchema)
    .array()
    .describe('The property definitions for the object. The maximum number of elements is 1000.'),
}).describe('The definition for an object within a data source.')

export type ObjectDefinition = typeof ObjectDefinitionSchema.infer

export const PeopleSuggestionSchema = type({
  'person?': PersonSchema.describe(
    'Suggested person. All fields of the person object might not be populated.',
  ),
}).describe('This field contains information about the person being suggested.')

export type PeopleSuggestion = typeof PeopleSuggestionSchema.infer

export const PollItemsRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
  ),
  'queue?': type('string').describe(
    "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
  ),
  'statusCodes?': type("'CODE_UNSPECIFIED' | 'ERROR' | 'MODIFIED' | 'NEW_ITEM' | 'ACCEPTED'")
    .array()
    .describe('Limit the items polled to the ones with these statuses.'),
})

export type PollItemsRequest = typeof PollItemsRequestSchema.infer

export const PollItemsResponseSchema = type({
  'items?': type(ItemSchema)
    .array()
    .describe(
      'Set of items from the queue available for connector to process. These items have the following subset of fields populated: version metadata.hash structured_data.hash content.hash payload status queue',
    ),
})

export type PollItemsResponse = typeof PollItemsResponseSchema.infer

export const PushItemSchema = type({
  'contentHash?': type('string').describe(
    "Content hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
  ),
  'metadataHash?': type('string').describe(
    "The metadata hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
  ),
  'payload?': type('string').describe(
    'Provides additional document state information for the connector, such as an alternate repository ID and other metadata. The maximum length is 8192 bytes.',
  ),
  'queue?': type('string').describe(
    'Queue to which this item belongs. The `default` queue is chosen if this field is not specified. The maximum length is 512 characters.',
  ),
  'repositoryError?': RepositoryErrorSchema.describe(
    'Populate this field to store Connector or repository error details. This information is displayed in the Admin Console. This field may only be populated when the Type is REPOSITORY_ERROR.',
  ),
  'structuredDataHash?': type('string').describe(
    "Structured data hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
  ),
  'type?': type(
    "'UNSPECIFIED' | 'MODIFIED' | 'NOT_MODIFIED' | 'REPOSITORY_ERROR' | 'REQUEUE'",
  ).describe('The type of the push operation that defines the push behavior.'),
}).describe('Represents an item to be pushed to the indexing queue.')

export type PushItem = typeof PushItemSchema.infer

export const PushItemRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'item?': PushItemSchema.describe('Item to push onto the queue.'),
})

export type PushItemRequest = typeof PushItemRequestSchema.infer

export const QueryInterpretationSchema = type({
  'interpretationType?': "'NONE' | 'BLEND' | 'REPLACE'",
  'interpretedQuery?': type('string').describe(
    'The interpretation of the query used in search. For example, queries with natural language intent like "email from john" will be interpreted as "from:john source:mail". This field will not be filled when the reason is NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY.',
  ),
  'reason?': type(
    "'UNSPECIFIED' | 'QUERY_HAS_NATURAL_LANGUAGE_INTENT' | 'NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY'",
  ).describe(
    'The reason for interpretation of the query. This field will not be UNSPECIFIED if the interpretation type is not NONE.',
  ),
})

export type QueryInterpretation = typeof QueryInterpretationSchema.infer

export const QueryInterpretationOptionsSchema = type({
  'disableNlInterpretation?': type('boolean').describe(
    'Flag to disable natural language (NL) interpretation of queries. Default is false, Set to true to disable natural language interpretation. NL interpretation only applies to predefined datasources.',
  ),
  'disableSupplementalResults?': type('boolean').describe(
    'Use this flag to disable supplemental results for a query. Supplemental results setting chosen at SearchApplication level will take precedence if set to True.',
  ),
  'enableVerbatimMode?': type('boolean').describe(
    'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental result retrieval, and usage of synonyms including custom ones. Nl interpretation will be disabled if either one of the two flags is true.',
  ),
}).describe('Options to interpret user query.')

export type QueryInterpretationOptions = typeof QueryInterpretationOptionsSchema.infer

export const QueryItemSchema = type({
  'isSynthetic?': type('boolean').describe(
    'True if the text was generated by means other than a previous user search.',
  ),
}).describe('Information relevant only to a query entry.')

export type QueryItem = typeof QueryItemSchema.infer

export const QuerySuggestionSchema = type({}).describe(
  'This field does not contain anything as of now and is just used as an indicator that the suggest result was a phrase completion.',
)

export type QuerySuggestion = typeof QuerySuggestionSchema.infer

export const RequestOptionsSchema = type({
  'debugOptions?': DebugOptionsSchema.describe('Debug options of the request'),
  'languageCode?': type('string').describe(
    'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. For translations. Set this field using the language set in browser or for the page. In the event that the user\'s language preference is known, set this field to the known user language. When specified, the documents in search results are biased towards the specified language. From Suggest API perspective, for 3p suggest this is used as a hint while making predictions to add language boosting.',
  ),
  'searchApplicationId?': type('string').describe(
    'The ID generated when you create a search application using the [admin console](https://support.google.com/a/answer/9043922).',
  ),
  'timeZone?': type('string').describe(
    'Current user\'s time zone id, such as "America/Los_Angeles" or "Australia/Sydney". These IDs are defined by [Unicode Common Locale Data Repository (CLDR)](http://cldr.unicode.org/) project, and currently available in the file [timezone.xml](http://unicode.org/repos/cldr/trunk/common/bcp47/timezone.xml). This field is used to correctly interpret date and time queries. If this field is not specified, the default time zone (UTC) is used.',
  ),
}).describe('Shared request options for all RPC methods.')

export type RequestOptions = typeof RequestOptionsSchema.infer

export const ResetSearchApplicationRequestSchema = type({
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
})

export type ResetSearchApplicationRequest = typeof ResetSearchApplicationRequestSchema.infer

export const ResponseDebugInfoSchema = type({
  'formattedDebugInfo?': type('string').describe('General debug info formatted for display.'),
}).describe('Debugging information about the response.')

export type ResponseDebugInfo = typeof ResponseDebugInfoSchema.infer

export const RestrictItemSchema = type({
  'driveFollowUpRestrict?': DriveFollowUpRestrictSchema,
  'driveLocationRestrict?': DriveLocationRestrictSchema,
  'driveMimeTypeRestrict?': DriveMimeTypeRestrictSchema.describe('Drive Types.'),
  'driveTimeSpanRestrict?': DriveTimeSpanRestrictSchema,
  'searchOperator?': type('string').describe(
    'The search restrict (e.g. "after:2017-09-11 before:2017-09-12").',
  ),
}).describe('Information relevant only to a restrict entry. NextId: 12')

export type RestrictItem = typeof RestrictItemSchema.infer

export const SourceResultCountSchema = type({
  'hasMoreResults?': type('boolean').describe(
    'Whether there are more search results for this source.',
  ),
  'resultCountEstimate?': type('string').describe('The estimated result count for this source.'),
  'resultCountExact?': type('string').describe('The exact result count for this source.'),
  'source?': SourceSchema.describe('The source the result count information is associated with.'),
}).describe('Per source result count information.')

export type SourceResultCount = typeof SourceResultCountSchema.infer

export const ResultCountsSchema = type({
  'sourceResultCounts?': type(SourceResultCountSchema)
    .array()
    .describe('Result count information for each source with results.'),
}).describe('Result count information')

export type ResultCounts = typeof ResultCountsSchema.infer

export const ResultDebugInfoSchema = type({
  'formattedDebugInfo?': type('string').describe('General debug info formatted for display.'),
}).describe('Debugging information about the result.')

export type ResultDebugInfo = typeof ResultDebugInfoSchema.infer

export const SchemaSchema = type({
  'objectDefinitions?': type(ObjectDefinitionSchema)
    .array()
    .describe(
      'The list of top-level objects for the data source. The maximum number of elements is 10.',
    ),
  'operationIds?': type('string[]').describe(
    'IDs of the Long Running Operations (LROs) currently running for this schema. After modifying the schema, wait for operations to complete before indexing additional content.',
  ),
}).describe('The schema definition for a data source.')

export type Schema = typeof SchemaSchema.infer

export const SearchItemsByViewUrlRequestSchema = type({
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'pageToken?': type('string').describe(
    'The next_page_token value returned from a previous request, if any.',
  ),
  'viewUrl?': type('string').describe(
    'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
  ),
})

export type SearchItemsByViewUrlRequest = typeof SearchItemsByViewUrlRequestSchema.infer

export const SearchItemsByViewUrlResponseSchema = type({
  'items?': type(ItemSchema).array(),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
})

export type SearchItemsByViewUrlResponse = typeof SearchItemsByViewUrlResponseSchema.infer

export const SearchRequestSchema = type({
  'contextAttributes?': type(ContextAttributeSchema)
    .array()
    .describe(
      'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
    ),
  'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
    .array()
    .describe(
      'The sources to use for querying. If not specified, all data sources from the current search application are used.',
    ),
  'facetOptions?': type(FacetOptionsSchema).array(),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
  ),
  'query?': type('string').describe(
    'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
  ),
  'queryInterpretationOptions?': QueryInterpretationOptionsSchema.describe(
    'Options to interpret the user query.',
  ),
  'requestOptions?': RequestOptionsSchema.describe(
    'Request options, such as the search application and user timezone.',
  ),
  'sortOptions?': SortOptionsSchema.describe('The options for sorting the search results'),
  'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Starting index of the results.',
  ),
}).describe('The search API request.')

export type SearchRequest = typeof SearchRequestSchema.infer

export const SnippetSchema = type({
  'matchRanges?': type(MatchRangeSchema).array().describe('The matched ranges in the snippet.'),
  'snippet?': type('string').describe(
    'The snippet of the document. The snippet of the document. May contain escaped HTML character that should be unescaped prior to rendering.',
  ),
}).describe('Snippet of the search result, which summarizes the content of the resulting page.')

export type Snippet = typeof SnippetSchema.infer

export const SearchResultSchema = scope({
  ResultDebugInfoSchema: ResultDebugInfoSchema,
  MetadataSchema: MetadataSchema,
  SnippetSchema: SnippetSchema,
  SearchResultSchema: [
    {
      'clusteredResults?': [
        'SearchResultSchema[]',
        '@',
        'If source is clustered, provide list of clustered results. There will only be one level of clustered results. If current source is not enabled for clustering, this field will be empty.',
      ],
      'debugInfo?': [
        'ResultDebugInfoSchema',
        '@',
        'Debugging information about this search result.',
      ],
      'metadata?': ['MetadataSchema', '@', 'Metadata of the search result.'],
      'snippet?': [
        'SnippetSchema',
        '@',
        'The concatenation of all snippets (summaries) available for this result.',
      ],
      'title?': ['string', '@', 'Title of the search result.'],
      'url?': [
        'string',
        '@',
        "The URL of the search result. The URL contains a Google redirect to the actual item. This URL is signed and shouldn't be changed.",
      ],
    },
    '@',
    'Results containing indexed information for a document.',
  ],
}).export().SearchResultSchema

export type SearchResult = typeof SearchResultSchema.infer

export const SpellResultSchema = type({
  'suggestedQuery?': type('string').describe('The suggested spelling of the query.'),
})

export type SpellResult = typeof SpellResultSchema.infer

export const StructuredResultSchema = type({
  'person?': PersonSchema.describe('Representation of a person'),
}).describe('Structured results that are returned as part of search request.')

export type StructuredResult = typeof StructuredResultSchema.infer

export const SearchResponseSchema = type({
  'debugInfo?': ResponseDebugInfoSchema.describe('Debugging information about the response.'),
  'errorInfo?': ErrorInfoSchema.describe('Error information about the response.'),
  'facetResults?': type(FacetResultSchema).array().describe('Repeated facet results.'),
  'hasMoreResults?': type('boolean').describe(
    'Whether there are more search results matching the query.',
  ),
  'queryInterpretation?': QueryInterpretationSchema.describe(
    'Query interpretation result for user query. Empty if query interpretation is disabled.',
  ),
  'resultCountEstimate?': type('string').describe('The estimated result count for this query.'),
  'resultCountExact?': type('string').describe('The exact result count for this query.'),
  'resultCounts?': ResultCountsSchema.describe('Expanded result count information.'),
  'results?': type(SearchResultSchema).array().describe('Results from a search query.'),
  'spellResults?': type(SpellResultSchema).array().describe('Suggested spelling for the query.'),
  'structuredResults?': type(StructuredResultSchema)
    .array()
    .describe(
      'Structured results for the user query. These results are not counted against the page_size.',
    ),
}).describe('The search API response.')

export type SearchResponse = typeof SearchResponseSchema.infer

export const StartUploadItemRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
}).describe('Start upload file request.')

export type StartUploadItemRequest = typeof StartUploadItemRequestSchema.infer

export const SuggestRequestSchema = type({
  'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
    .array()
    .describe(
      'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
    ),
  'query?': type('string').describe(
    'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
  ),
  'requestOptions?': RequestOptionsSchema.describe(
    'Request options, such as the search application and user timezone.',
  ),
}).describe('Request of suggest API.')

export type SuggestRequest = typeof SuggestRequestSchema.infer

export const SuggestResultSchema = type({
  'peopleSuggestion?': PeopleSuggestionSchema.describe(
    'This is present when the suggestion indicates a person. It contains more information about the person - like their email ID, name etc.',
  ),
  'querySuggestion?': QuerySuggestionSchema.describe(
    'This field will be present if the suggested query is a word/phrase completion.',
  ),
  'source?': SourceSchema.describe('The source of the suggestion.'),
  'suggestedQuery?': type('string').describe(
    'The suggested query that will be used for search, when the user clicks on the suggestion',
  ),
}).describe('One suggestion result.')

export type SuggestResult = typeof SuggestResultSchema.infer

export const SuggestResponseSchema = type({
  'suggestResults?': type(SuggestResultSchema).array().describe('List of suggestions.'),
}).describe('Response of the suggest API.')

export type SuggestResponse = typeof SuggestResponseSchema.infer

export const UnreserveItemsRequestSchema = type({
  'connectorName?': type('string').describe(
    'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
  ),
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'queue?': type('string').describe('The name of a queue to unreserve items from.'),
})

export type UnreserveItemsRequest = typeof UnreserveItemsRequestSchema.infer

export const UpdateDataSourceRequestSchema = type({
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'source?': DataSourceSchema,
  'updateMask?': type('string').describe(
    "Only applies to [`settings.datasources.patch`](https://developers.google.com/cloud-search/docs/reference/rest/v1/settings.datasources/patch). Update mask to control which fields to update. Example field paths: `name`, `displayName`. * If `update_mask` is non-empty, then only the fields specified in the `update_mask` are updated. * If you specify a field in the `update_mask`, but don't specify its value in the source, that field is cleared. * If the `update_mask` is not present or empty or has the value `*`, then all fields are updated.",
  ),
})

export type UpdateDataSourceRequest = typeof UpdateDataSourceRequestSchema.infer

export const UpdateSchemaRequestSchema = type({
  'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
  'schema?': SchemaSchema.describe('The new schema for the source.'),
  'validateOnly?': type('boolean').describe(
    'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
  ),
})

export type UpdateSchemaRequest = typeof UpdateSchemaRequestSchema.infer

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
        'https://www.googleapis.com/auth/cloud_search':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.debug':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.query':
          "Search your organization's data in the Cloud Search index",
        'https://www.googleapis.com/auth/cloud_search.settings':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.query':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats.indexing':
          "Index and serve your organization's data with Cloud Search",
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
        'https://www.googleapis.com/auth/cloud_search':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.debug':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.query':
          "Search your organization's data in the Cloud Search index",
        'https://www.googleapis.com/auth/cloud_search.settings':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.query':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats.indexing':
          "Index and serve your organization's data with Cloud Search",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1DebugNameItemsSearchByViewUrlHandler = defineHandler({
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
  json: { '~standard': SearchItemsByViewUrlRequestSchema['~standard'] },
  response: { '~standard': SearchItemsByViewUrlResponseSchema['~standard'] },
})

export const postV1DebugNameCheckAccessHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': PrincipalSchema['~standard'] },
  response: { '~standard': CheckAccessResponseSchema['~standard'] },
})

export const getV1DebugParentItemsForunmappedidentityHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'groupResourceName?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'userResourceName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListItemNamesForUnmappedIdentityResponseSchema['~standard'] },
})

export const getV1DebugParentUnmappedidsHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'resolutionStatusCode?':
        "'CODE_UNSPECIFIED' | 'NOT_FOUND' | 'IDENTITY_SOURCE_NOT_FOUND' | 'IDENTITY_SOURCE_MISCONFIGURED' | 'TOO_MANY_MAPPINGS_FOUND' | 'INTERNAL_ERROR'",
    })['~standard'],
  },
  response: { '~standard': ListUnmappedIdentitiesResponseSchema['~standard'] },
})

export const getV1IndexingNameHandler = defineHandler({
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
      'connectorName?': 'string',
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ItemSchema['~standard'] },
})

export const deleteV1IndexingNameHandler = defineHandler({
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
      'connectorName?': 'string',
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'mode?': "'UNSPECIFIED' | 'SYNCHRONOUS' | 'ASYNCHRONOUS'",
      'version?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1IndexingNameItemsHandler = defineHandler({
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
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'connectorName?': 'string',
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListItemsResponseSchema['~standard'] },
})

export const postV1IndexingNameItemsDeleteQueueItemsHandler = defineHandler({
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
  json: { '~standard': DeleteQueueItemsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1IndexingNameItemsPollHandler = defineHandler({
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
  json: { '~standard': PollItemsRequestSchema['~standard'] },
  response: { '~standard': PollItemsResponseSchema['~standard'] },
})

export const postV1IndexingNameItemsUnreserveHandler = defineHandler({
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
  json: { '~standard': UnreserveItemsRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1IndexingNameSchemaHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': SchemaSchema['~standard'] },
})

export const putV1IndexingNameSchemaHandler = defineHandler({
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
  json: { '~standard': UpdateSchemaRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1IndexingNameSchemaHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1IndexingNameIndexHandler = defineHandler({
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
  json: { '~standard': IndexItemRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1IndexingNamePushHandler = defineHandler({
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
  json: { '~standard': PushItemRequestSchema['~standard'] },
  response: { '~standard': ItemSchema['~standard'] },
})

export const postV1IndexingNameUploadHandler = defineHandler({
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
  json: { '~standard': StartUploadItemRequestSchema['~standard'] },
  response: { '~standard': UploadItemRefSchema['~standard'] },
})

export const postV1MediaResourceNameHandler = defineHandler({
  param: { '~standard': type({ resourceName: 'string' })['~standard'] },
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

export const postV1QuerySearchHandler = defineHandler({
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
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getV1QuerySourcesHandler = defineHandler({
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
      'pageToken?': 'string',
      'requestOptions.debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'requestOptions.languageCode?': 'string',
      'requestOptions.searchApplicationId?': 'string',
      'requestOptions.timeZone?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListQuerySourcesResponseSchema['~standard'] },
})

export const postV1QuerySuggestHandler = defineHandler({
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
  json: { '~standard': SuggestRequestSchema['~standard'] },
  response: { '~standard': SuggestResponseSchema['~standard'] },
})

export const getV1SettingsCustomerHandler = defineHandler({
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
  response: { '~standard': CustomerSettingsSchema['~standard'] },
})

export const patchV1SettingsCustomerHandler = defineHandler({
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
  json: { '~standard': CustomerSettingsSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1SettingsDatasourcesHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDataSourceResponseSchema['~standard'] },
})

export const postV1SettingsDatasourcesHandler = defineHandler({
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
  json: { '~standard': DataSourceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1SettingsSearchapplicationsHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSearchApplicationsResponseSchema['~standard'] },
})

export const postV1SettingsSearchapplicationsHandler = defineHandler({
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
  json: { '~standard': SearchApplicationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1SettingsNameHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': SearchApplicationSchema['~standard'] },
})

export const putV1SettingsNameHandler = defineHandler({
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
  json: { '~standard': SearchApplicationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1SettingsNameHandler = defineHandler({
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
      'debugOptions.enableDebugging?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1SettingsNameHandler = defineHandler({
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
  json: { '~standard': SearchApplicationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1SettingsNameResetHandler = defineHandler({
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
  json: { '~standard': ResetSearchApplicationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1StatsIndexHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetCustomerIndexStatsResponseSchema['~standard'] },
})

export const getV1StatsIndexNameHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetDataSourceIndexStatsResponseSchema['~standard'] },
})

export const getV1StatsQueryHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetCustomerQueryStatsResponseSchema['~standard'] },
})

export const getV1StatsQueryNameHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetSearchApplicationQueryStatsResponseSchema['~standard'] },
})

export const getV1StatsSearchapplicationHandler = defineHandler({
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
      'endDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetCustomerSearchApplicationStatsResponseSchema['~standard'] },
})

export const getV1StatsSessionHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetCustomerSessionStatsResponseSchema['~standard'] },
})

export const getV1StatsSessionNameHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetSearchApplicationSessionStatsResponseSchema['~standard'] },
})

export const getV1StatsUserHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetCustomerUserStatsResponseSchema['~standard'] },
})

export const getV1StatsUserNameHandler = defineHandler({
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
      'fromDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.day?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'toDate.year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GetSearchApplicationUserStatsResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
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
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLroHandler = defineHandler({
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1InitializeCustomerHandler = defineHandler({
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
  json: { '~standard': InitializeCustomerRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
