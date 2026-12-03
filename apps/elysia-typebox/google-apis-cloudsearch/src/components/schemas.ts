import { t } from 'elysia'

export const AbuseReportingConfigSchema = t.Object(
  {
    recordingAllowed: t.Optional(
      t.Boolean({
        description: 'Whether the current call may include video recordings in its abuse reports.',
      }),
    ),
    writtenUgcAllowed: t.Optional(
      t.Boolean({
        description:
          'Whether the current call may include user generated content (chat, polls, Q&A...) in its abuse reports.',
      }),
    ),
  },
  { description: 'Abuse reporting configuration outlining what is supported in this conference.' },
)

export const AckInfoSchema = t.Object(
  {
    unackedDeviceCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of meeting devices that have not acked yet.',
        readOnly: true,
      }),
    ),
    unackedDeviceIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. IDs of meeting devices (at most ten are provided) that have not acked yet.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about how devices in a meeting have acked for a session/operation.' },
)

export const AclFixRequestSchema = t.Object(
  {
    recipientEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'For Spaces messages: This field is ignored. For DMs messages: The list of email addresses that should be added to the Drive item\'s ACL. In general, the list should not be empty when the boolean "should_fix" field is set; otherwise, the list should be empty. During transition - when clients do not specify this field but the "should_fix" is true, we follow the legacy behavior: share to all users in the DM regardless of emails. This behavior is being phased out.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['UNKNOWN', 'READER', 'COMMENTER', 'WRITER'], { default: undefined }),
    ),
    shouldFix: t.Optional(
      t.Boolean({
        description:
          "Whether to attempt to fix the ACL by adding the room or DM members to the Drive file's ACL.",
      }),
    ),
  },
  {
    description:
      "The request set by clients to instruct Backend how the user intend to fix the ACL. Technically it's not a request to ACL Fixer, because Backend uses /DriveService.Share to modify Drive ACLs.",
  },
)

export const AclFixStatusSchema = t.Object(
  {
    fixability: t.Optional(
      t.UnionEnum(['UNKNOWN', 'ALREADY_ACCESSIBLE', 'CAN_FIX', 'CANNOT_FIX', 'ACL_FIXER_ERROR'], {
        default: undefined,
      }),
    ),
    fixableEmailAddress: t.Optional(
      t.Array(t.String(), {
        description:
          'List of recipient email addresses for which access can be granted. This field contains the same email addresses from the GetMessagePreviewMetadata request if all recipients can be successfully added to the ACL as determined by Drive ACL Fixer. For now, the field is non-empty if and only if the "fixability" value is "CAN_FIX".',
      }),
    ),
    outOfDomainWarningEmailAddress: t.Optional(
      t.Array(t.String(), {
        description:
          'List of recipient email addresses for which an out-of-domain-sharing warning must be shown, stating that these email addresses are not in the Google Apps organization that the requested item belong to. Empty if all recipients are in the same Google Apps organization.',
      }),
    ),
  },
  {
    description:
      'The message reconstructed based on information in the response of /PermissionFixOptionsService.Query (or the Apiary API that wraps it). Indicates the ability of the requester to change the access to the Drive file for the room roster or the DM members. Used in GetMessagePreviewMetadataResponse only.',
  },
)

export const AclInfoSchema = t.Object(
  {
    groupsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of groups which have at least read access to the document.',
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(
        [
          'LIMITED',
          'DASHER_DOMAIN_WITH_LINK',
          'DASHER_DOMAIN',
          'PUBLIC_WITH_LINK',
          'PUBLIC',
          'TEAM_DRIVE',
        ],
        { description: 'The scope to which the content was shared.', default: undefined },
      ),
    ),
    usersCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of users which have at least read access to the document.',
      }),
    ),
  },
  { description: 'Next tag: 4' },
)

export const ActionParameterSchema = t.Object(
  { key: t.Optional(t.String()), value: t.Optional(t.String()) },
  {
    description:
      'List of string parameters that developers can specify when the above action method (in apps script) is invoked. An example use case is for 3 snooze buttons: snooze now, snooze 1 day, snooze next week. Developers can have action method = snooze() and pass the snooze type and snooze time in list of string parameters.',
  },
)

export const AddonComposeUiActionMarkupSchema = t.Object({
  type: t.Optional(t.UnionEnum(['UNSPECIFIED', 'DISMISS'], { default: undefined })),
})

export const RosterIdSchema = t.Object(
  { id: t.Optional(t.String({ description: 'Opaque, server-assigned ID of the Roster.' })) },
  { description: 'Primary key for Roster resource.' },
)

export const AppIdSchema = t.Object(
  {
    appType: t.Optional(
      t.UnionEnum(['APP_TYPE_UNSPECIFIED', 'APP', 'GSUITE_APP', 'INCOMING_WEBHOOK'], {
        description: 'Enum indicating the type of App this is.',
        default: undefined,
      }),
    ),
    gsuiteAppType: t.Optional(
      t.UnionEnum(
        [
          'GSUITE_APP_TYPE_UNSPECIFIED',
          'TASKS_APP',
          'CALENDAR_APP',
          'DOCS_APP',
          'SHEETS_APP',
          'SLIDES_APP',
          'MEET_APP',
          'ASSISTIVE_SUGGESTION_APP',
          'CONTACTS_APP',
          'ACTIVITY_FEED_APP',
          'DRIVE_APP',
          'CHAT_IN_MEET_APP',
        ],
        {
          description:
            'Enum indicating which 1P App this is when app_type is GSUITE_APP. Determined & set by the 1P API as a convenience for all users of this identifier(Eg. clients, chime, backend etc.) to map to 1P properties.',
          default: undefined,
        },
      ),
    ),
    id: t.Optional(
      t.String({
        description:
          'Numeric identifier of the App. Set to Project number for 1/3P Apps. For Webhook, this is WebhookId. Determined & set by the 1P API from App credentials on the side channel.',
      }),
    ),
  },
  { description: 'Identifier of an App.' },
)

export const UserIdSchema = t.Object(
  {
    actingUserId: t.Optional(
      t.String({
        description:
          "Optional. Opaque, server-assigned ID of the user profile associated with App/user acting on behalf of the human user. This is currently only set when a 3P application is acting on the user's behalf.",
      }),
    ),
    id: t.Optional(t.String({ description: 'Opaque, server-assigned ID of the User.' })),
    originAppId: t.Optional(AppIdSchema),
    type: t.Optional(
      t.UnionEnum(['HUMAN', 'BOT'], {
        description:
          'Clients do not need to send UserType to Backend, but Backend will always send this field to clients per the following rule: 1. For HUMAN Ids, the field is empty but by default .getType() will return HUMAN. 2. For BOT Ids, the field is ALWAYS set to BOT.',
        default: undefined,
      }),
    ),
  },
  { description: 'Primary key for User resource.' },
)

export const MemberIdSchema = t.Object(
  { rosterId: t.Optional(RosterIdSchema), userId: t.Optional(UserIdSchema) },
  {
    description:
      'Eventually this can be updated to a oneOf User, Space (for nested spaces), Bots or Service, as and when these use cases come up.',
  },
)

export const AffectedMembershipSchema = t.Object(
  {
    affectedMember: t.Optional(MemberIdSchema),
    priorMembershipRole: t.Optional(
      t.UnionEnum(['ROLE_UNKNOWN', 'ROLE_NONE', 'ROLE_INVITEE', 'ROLE_MEMBER', 'ROLE_OWNER'], {
        default: undefined,
      }),
    ),
    priorMembershipState: t.Optional(
      t.UnionEnum(
        [
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ],
        { default: undefined },
      ),
    ),
    targetMembershipRole: t.Optional(
      t.UnionEnum(['ROLE_UNKNOWN', 'ROLE_NONE', 'ROLE_INVITEE', 'ROLE_MEMBER', 'ROLE_OWNER'], {
        default: undefined,
      }),
    ),
  },
  {
    description:
      "Earlier we used to populate just the affected_members list and inferred the new membership state (roles didn't exist back then) from the Type. go/dynamite-finra required backend to know the previous membership state to reconstruct membership history. The proper solution involved cleaning up up Type enum, but it was used in many, many places. This was added as a stop-gap solution to unblock FINRA without breaking everything. Later role update and target audience update started relying on this to communicate information to clients about what transition happened. So this is now required to be populated and should be in sync with affected_members for new messages.",
  },
)

export const AllAuthenticatedUsersProtoSchema = t.Object(
  {},
  {
    description:
      'Represents a principal who has authenticated as any kind of user which the application understands. This is typically used for "wiki-like" security, where anyone is allowed access so long as they can be held accountable for that access. Since the purpose is knowing whom to blame, it is up to the application to decide what kinds of users it knows how to blame. For example, an application might choose to include GAIA users in "all authenticated users", but not include MDB users. Nothing here.',
  },
)

export const DeleteMetadataSchema = t.Object(
  {},
  {
    description:
      'A message delete in Dynamite inserts a Babel-only item containing this field. This is only inserted for messages before the source-of-truth flip. See go/hsc-message-deletions for more details.',
  },
)

export const EditMetadataSchema = t.Object(
  {},
  { description: 'A message edit in Dynamite inserts a Babel-only item containing this field.' },
)

export const HangoutVideoEventMetadataSchema = t.Object(
  {
    hangoutVideoType: t.Optional(
      t.UnionEnum(['UNKNOWN_HANGOUT_VIDEO_EVENT_TYPE', 'VIDEO_START', 'VIDEO_END'], {
        default: undefined,
      }),
    ),
  },
  { description: 'A message representing the Hangout video start/end events in Babel' },
)

export const BabelPlaceholderMetadataSchema = t.Object(
  {
    deleteMetadata: t.Optional(DeleteMetadataSchema),
    editMetadata: t.Optional(EditMetadataSchema),
    hangoutVideoMetadata: t.Optional(HangoutVideoEventMetadataSchema),
  },
  {
    description:
      'Annotation metadata for Babel-only items that signals which type of placeholder message should be displayed in Babel clients.',
  },
)

export const CardCapabilityMetadataSchema = t.Object({
  requiredCapabilities: t.Optional(
    t.Array(t.UnionEnum(['UNKNOWN', 'SUPPORTS_BASE_CARDS'], { default: undefined }), {
      description: 'NEXT TAG : 2',
    }),
  ),
})

export const AppsDynamiteSharedTextSegmentSchema = t.Object(
  {
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Length of the segment in the text.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Start index (0-indexed and inclusive) of the segment in the text.',
      }),
    ),
  },
  { description: 'Defines a segment in a text.' },
)

export const AppsDynamiteSharedTextSegmentsWithDescriptionSchema = t.Object(
  {
    descriptionType: t.Optional(
      t.UnionEnum(['DESCRIPTION_TYPE_UNSPECIFIED', 'KEYWORD_MATCH'], { default: undefined }),
    ),
    textSegment: t.Optional(t.Array(AppsDynamiteSharedTextSegmentSchema)),
  },
  { description: 'Defines text segments with description type associated.' },
)

export const AppsDynamiteSharedTextWithDescriptionSchema = t.Object(
  {
    textBody: t.Optional(t.String()),
    textSegmentsWithDescription: t.Optional(
      t.Array(AppsDynamiteSharedTextSegmentsWithDescriptionSchema),
    ),
  },
  { description: 'Defines a text with descriptive text segments associated.' },
)

export const AppsDynamiteSharedMessageComponentSearchInfoSchema = t.Object(
  {
    matchedSearch: t.Optional(
      t.Boolean({ description: 'Whether the whole component matched the search.' }),
    ),
    titleTextWithDescription: t.Optional(AppsDynamiteSharedTextWithDescriptionSchema),
  },
  {
    description:
      'Metadata used to describe search information in a specific component of a chat message, for example an annotation or an attachment.',
  },
)

export const ConsentedAppUnfurlMetadataSchema = t.Object(
  { clientSpecifiedAppId: t.Optional(UserIdSchema) },
  { description: 'Annotation metadata app unfurl consent.' },
)

export const CustomerIdSchema = t.Object(
  { customerId: t.Optional(t.String()) },
  { description: 'Represents a GSuite customer ID. Obfuscated with CustomerIdObfuscator.' },
)

export const AppsDynamiteSharedCustomEmojiSchema = t.Object(
  {
    blobId: t.Optional(
      t.String({
        description:
          'ID for the underlying image data in Blobstore. This field should *only* be present in Spanner or within the server, but should not be exposed in public APIs.',
      }),
    ),
    contentType: t.Optional(
      t.String({
        description:
          'Content type of the file used to upload the emoji. Used for takeout. Written to Spanner when the emoji is created.',
      }),
    ),
    createTimeMicros: t.Optional(
      t.String({
        description:
          'Time when the Emoji was created, in microseconds. This field may be present in Spanner, within the server, or in public APIs.',
      }),
    ),
    creatorUserId: t.Optional(UserIdSchema),
    deleteTimeMicros: t.Optional(
      t.String({
        description:
          'Time when the emoji was deleted, in microseconds. This field may be present in Spanner, within the server, or in public APIs. Only present if the emoji has been deleted.',
      }),
    ),
    ephemeralUrl: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A short-lived URL clients can use for directly accessing a custom emoji image. This field is intended for API consumption, and should *never* be persisted to Spanner.',
        readOnly: true,
      }),
    ),
    ownerCustomerId: t.Optional(CustomerIdSchema),
    readToken: t.Optional(
      t.String({
        description:
          'Opaque token that clients use to construct the URL for accessing the custom emoji’s image data. This field is intended for API consumption, and should *never* be persisted to Spanner.',
      }),
    ),
    shortcode: t.Optional(
      t.String({
        description:
          'User-provided, human-readable ID for the custom emoji. Users are expected to observe this field in the UI instead of the UUID. This shortcode should be unique within an organization, but has no global uniqueness guarantees, unlike the UUID. This field should *never* be persisted to Spanner.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'EMOJI_STATE_UNSPECIFIED',
          'EMOJI_ENABLED',
          'EMOJI_SYSTEM_DISABLED',
          'EMOJI_HIDDEN',
          'EMOJI_DELETED',
        ],
        {
          description:
            'Snapshot of the current state of the emoji, which may differ from the source-of-truth in the CustomEmojis table. This field should *never* be persisted to Spanner.',
          default: undefined,
        },
      ),
    ),
    updateTimeMicros: t.Optional(t.String()),
    uuid: t.Optional(
      t.String({
        description:
          'Unique key for a custom emoji resource. Required. This field is *always* populated.',
      }),
    ),
  },
  {
    description:
      'Proto representation of a custom emoji. May be used in both APIs and in Spanner, but certain fields should be restricted to one or the other. See the per-field documentation for details. NEXT_TAG: 14',
  },
)

export const CustomEmojiMetadataSchema = t.Object({
  customEmoji: t.Optional(AppsDynamiteSharedCustomEmojiSchema),
})

export const DlpActionSchema = t.Object({
  actionType: t.Optional(
    t.UnionEnum(['NO_ACTION', 'BLOCK', 'AUDIT_ONLY', 'WARN'], { default: undefined }),
  ),
  unsafeHtmlMessageBody: t.Optional(
    t.String({ description: 'The custom error message defined by the customer administrator.' }),
  ),
})

export const DlpScanSummarySchema = t.Object(
  {
    dlpAction: t.Optional(DlpActionSchema),
    scanId: t.Optional(
      t.String({
        description:
          'The scan ID of the corresponding {@link DlpViolationScanRecord} in the {@link EphemeralDlpScans} Spanner table. This can be used to fetch additional details about the scan, e.g. for audit logging.',
      }),
    ),
    scanNotApplicableForContext: t.Optional(
      t.Boolean({
        description:
          'Indicates that was no attempt to scan a message or attachment because it was not applicable in the given context (e.g. atomic mutuate). If this is true, scan_outcome should not be set. This flag is used to identify messages that DLP did not attempt to scan for monitoring scan coverage. Contents that DLP attempted to scan but skipped can be identified by DlpScanOutcome.SCAN_SKIPPED_* reasons. DEPRECATED: The prober can determine this from the context.',
      }),
    ),
    scanOutcome: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The outcome of a DLP Scan. If this is set, scan_not_applicable_for_context should not be true.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'A summary of a DLP scan event. This is a summary and should contain the minimum amount of data required to identify and process DLP scans. It is written to Starcast and encoded & returned to the client on attachment upload.',
  },
)

export const DataLossPreventionMetadataSchema = t.Object(
  {
    dlpScanSummary: t.Optional(DlpScanSummarySchema),
    warnAcknowledged: t.Optional(
      t.Boolean({ description: 'Flag set by client on message resend to bypass WARN violation.' }),
    ),
  },
  {
    description:
      'Annotation metadata for Data Loss Prevention that pertains to DLP violation on message send or edit events. It is used for client -> BE communication and other downstream process in BE (e.g. storage and audit logging), and it should never be returned to the client.',
  },
)

export const TrustedResourceUrlProtoSchema = t.Object(
  {
    privateDoNotAccessOrElseTrustedResourceUrlWrappedValue: t.Optional(
      t.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    description:
      'Message containing a string that is safe to use in all URL contexts in DOM APIs and HTML documents; even where the referred-to resource is interpreted as code, e.g., as the src of a script element.',
  },
)

export const DmIdSchema = t.Object({
  dmId: t.Optional(
    t.String({ description: 'Unique server assigned Id, per Direct Message Space.' }),
  ),
})

export const SpaceIdSchema = t.Object(
  { spaceId: t.Optional(t.String({ description: 'Unique, immutable ID of the Space' })) },
  { description: 'Primary key for Space resource.' },
)

export const GroupIdSchema = t.Object(
  { dmId: t.Optional(DmIdSchema), spaceId: t.Optional(SpaceIdSchema) },
  {
    description:
      'Id representing a group that could be a space, a chat, or a direct message space. Which ID is set here will determine which group',
  },
)

export const AppsDynamiteSharedDimensionSchema = t.Object(
  {
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Dimension for the uploaded attachments.' },
)

export const TopicIdSchema = t.Object({
  groupId: t.Optional(GroupIdSchema),
  topicId: t.Optional(
    t.String({
      description:
        "Opaque, server-assigned ID of the Topic. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique. Internal usage: this field can be empty in the following cases: 1. To create the first message in a topic. 2. To list last N messages of a Space (regardless of topic).",
    }),
  ),
})

export const MessageParentIdSchema = t.Object(
  { topicId: t.Optional(TopicIdSchema) },
  {
    description:
      "Primary key identifying Message resource's immediate parent. For top-level Messages, either topic_id or chat_id is populated. For replies, message_id is populated with the topic Message's ID.",
  },
)

export const MessageIdSchema = t.Object(
  {
    messageId: t.Optional(
      t.String({
        description:
          "Opaque, server-assigned ID of the Message. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique.",
      }),
    ),
    parentId: t.Optional(MessageParentIdSchema),
  },
  { description: 'Primary key for Message resource.' },
)

export const AppsDynamiteSharedBackendUploadMetadataSchema = t.Object(
  {
    blobPath: t.Optional(t.String({ description: 'Blobstore path for the uploaded attachment' })),
    contentName: t.Optional(
      t.String({ description: 'The original file name for the content, not the full path.' }),
    ),
    contentSize: t.Optional(
      t.String({
        description:
          'Scotty reported content size by default. http://google3/uploader/agent/scotty_agent.proto?l=101&rcl=140889785',
      }),
    ),
    contentType: t.Optional(
      t.String({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      }),
    ),
    dlpScanOutcome: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The results of the Data Loss Prevention (DLP) scan of the attachment. DEPRECATED: use dlp_scan_summary instead.',
          default: undefined,
        },
      ),
    ),
    dlpScanSummary: t.Optional(DlpScanSummarySchema),
    groupId: t.Optional(GroupIdSchema),
    isClientSideTranscodedVideo: t.Optional(
      t.Boolean({
        description:
          'If the uploaded file is a video that has been transcoded on the client side Next tag: 18',
      }),
    ),
    originalDimension: t.Optional(AppsDynamiteSharedDimensionSchema),
    quoteReplyMessageId: t.Optional(MessageIdSchema),
    sha256: t.Optional(
      t.String({ format: 'byte', description: 'The SHA256 hash of the attachment bytes.' }),
    ),
    uploadIp: t.Optional(
      t.String({
        description:
          'User IP address at upload time. Ex. "123.1.2.3". Used by Ares abuse scanning.',
      }),
    ),
    uploadTimestampUsec: t.Optional(
      t.String({ description: 'Timestamp of when user finished uploading the content.' }),
    ),
    videoId: t.Optional(
      t.String({
        description:
          "VideoID of the video attachments. This ID shall meets the Youtube ID format of 16 hex characters. For example, '4c14b8825af6059b' is a valid ID.",
      }),
    ),
    videoThumbnailBlobId: t.Optional(
      t.String({ description: 'Full Blobstore ID for the video thumbnail.' }),
    ),
    virusScanResult: t.Optional(
      t.UnionEnum(['UNKNOWN_VIRUS_SCAN_RESULT', 'CLEAN', 'INFECTED', 'ERROR', 'POLICY_VIOLATION'], {
        description: 'Result for a virus scan.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata used only in Dynamite backend for uploaded attachments.' },
)

export const AuthorizedItemIdSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Serialized ID of the Drive resource' })),
    resourceKey: t.Optional(
      t.String({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      }),
    ),
  },
  {
    description:
      'A combination of an identifier for a Drive resource (e.g. file, folder, or drive) and any secrets needed to access it. The secrets should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  },
)

export const AppsDynamiteSharedDlpMetricsMetadataSchema = t.Object(
  {
    dlpStatus: t.Optional(
      t.UnionEnum(
        [
          'DLP_STATUS_UNKNOWN',
          'DLP_DISABLED',
          'DLP_ENABLED_NO_RULE_FETCH',
          'DLP_ENABLED_RULES_FETCHED_NO_RULES',
          'DLP_ENABLED_RULES_FETCHED_NO_APPLICABLE_RULES',
          'DLP_ENABLED_RULES_FETCHED_AND_EVALUATED',
          'DLP_ENABLED_SCAN_TIMEOUT',
          'DLP_ENABLED_SCAN_FAILED',
        ],
        {
          description:
            '[required] Describes the DLP status of message send and attachment upload events.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'LINT.IfChange' },
)

export const AppsDynamiteSharedVideoReferenceSchema = t.Object(
  {
    format: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Available transcode format. Value is defined in video/storage/proto/content_header.proto',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_STATUS',
          'SUCCESS',
          'ERROR',
          'NOT_APPLICABLE',
          'THUMBNAIL_SUCCESS',
          'GO_LIVE_SUCCESS',
        ],
        { description: 'Transcode status', default: undefined },
      ),
    ),
  },
  { description: 'Reference to a transcoded video attachment.' },
)

export const UploadMetadataSchema = t.Object(
  {
    attachmentToken: t.Optional(
      t.String({
        description:
          'Opaque token. Clients shall simply pass it back to the Backend. There is no guarantee the attachment_token returned on subsequent reads is the same even if nothing has changed. This field will NOT be saved into storage.',
      }),
    ),
    backendUploadMetadata: t.Optional(AppsDynamiteSharedBackendUploadMetadataSchema),
    clonedAuthorizedItemId: t.Optional(AuthorizedItemIdSchema),
    clonedDriveAction: t.Optional(
      t.UnionEnum(
        [
          'DRIVE_ACTION_UNSPECIFIED',
          'ADD_TO_DRIVE',
          'ORGANIZE',
          'ADD_SHORTCUT',
          'ADD_ANOTHER_SHORTCUT',
        ],
        {
          description:
            'DriveAction for organizing the cloned version of this upload in Drive, if the file has been added to Drive. This field is not set if the file has not been added to Drive. Additionally, this field is only set when part of a FileResult in a ListFilesResponse.',
          default: undefined,
        },
      ),
    ),
    clonedDriveId: t.Optional(
      t.String({
        description:
          'Reference to a Drive ID, if this upload file has been previously cloned to Drive. Note: this is deprecated in favor of the AuthorizedItemId below.',
      }),
    ),
    contentName: t.Optional(
      t.String({ description: 'The original file name for the content, not the full path.' }),
    ),
    contentType: t.Optional(
      t.String({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      }),
    ),
    dlpMetricsMetadata: t.Optional(AppsDynamiteSharedDlpMetricsMetadataSchema),
    latestVirusScanTimestamp: t.Optional(
      t.String({
        description: 'The timestamp of the most recent virus scan completed (in microseconds).',
      }),
    ),
    localId: t.Optional(
      t.String({
        description:
          'A copy of the LocalId in Annotation. This field is supposed to be filled by server only.',
      }),
    ),
    originalDimension: t.Optional(AppsDynamiteSharedDimensionSchema),
    videoReference: t.Optional(AppsDynamiteSharedVideoReferenceSchema),
    virusScanResult: t.Optional(
      t.UnionEnum(['UNKNOWN_VIRUS_SCAN_RESULT', 'CLEAN', 'INFECTED', 'ERROR', 'POLICY_VIOLATION'], {
        description:
          "Result for a virus scan. It's duplicated in the above field apps.dynamite.shared.BackendUploadMetadata",
        default: undefined,
      }),
    ),
  },
  { description: 'Annotation metadata for user Upload artifacts.' },
)

export const LegacyUploadMetadataSchema = t.Object(
  {
    legacyUniqueId: t.Optional(
      t.String({
        description:
          'A unique ID generated from legacy UploadMetadata. This is used for interopping URLs after uploading blob to shared drive. Links in Classic might break without this. go/drive-file-attachment-interop-from-dynamite.',
      }),
    ),
    uploadMetadata: t.Optional(UploadMetadataSchema),
  },
  { description: 'The original UploadMetadata that this DriveMetadata was converted from.' },
)

export const WrappedResourceKeySchema = t.Object(
  {
    resourceKey: t.Optional(
      t.String({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      }),
    ),
  },
  {
    description:
      'A wrapper around a raw resource key. The secret should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  },
)

export const DriveMetadataSchema = t.Object(
  {
    aclFixRequest: t.Optional(AclFixRequestSchema),
    aclFixStatus: t.Optional(AclFixStatusSchema),
    canEdit: t.Optional(t.Boolean({ description: 'Can the current user edit this resource' })),
    canShare: t.Optional(t.Boolean({ description: 'Can the current user share this resource' })),
    canView: t.Optional(t.Boolean({ description: 'Can the current user view this resource' })),
    driveAction: t.Optional(
      t.UnionEnum(
        [
          'DRIVE_ACTION_UNSPECIFIED',
          'ADD_TO_DRIVE',
          'ORGANIZE',
          'ADD_SHORTCUT',
          'ADD_ANOTHER_SHORTCUT',
        ],
        {
          description:
            'DriveAction for organizing this file in Drive. If the user does not have access to the Drive file, the value will be DriveAction.DRIVE_ACTION_UNSPECIFIED. This field is only set when part of a FileResult in a ListFilesResponse.',
          default: undefined,
        },
      ),
    ),
    driveState: t.Optional(
      t.UnionEnum(
        [
          'DRIVE_STATE_UNSPECIFIED',
          'IN_MY_DRIVE',
          'IN_TEAM_DRIVE',
          'SHARED_IN_DRIVE',
          'NOT_IN_DRIVE',
        ],
        { default: undefined },
      ),
    ),
    embedUrl: t.ReadonlyOptional(TrustedResourceUrlProtoSchema),
    encryptedDocId: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the Drive link contains an encrypted doc ID. If true, Dynamite should not attempt to query the doc ID in Drive Service. See go/docid-encryption for details.',
      }),
    ),
    encryptedResourceKey: t.Optional(
      t.String({
        description: 'This is deprecated and unneeded. TODO (b/182479059): Remove this.',
      }),
    ),
    externalMimetype: t.Optional(
      t.String({
        description:
          'External mimetype of the Drive Resource (Useful for creating Drive URL) See: http://b/35219462',
      }),
    ),
    id: t.Optional(t.String({ description: 'Drive resource ID of the artifact.' })),
    isDownloadRestricted: t.Optional(
      t.Boolean({
        description:
          'Deprecated. Whether the setting to restrict downloads is enabled for this file. This was previously used to determine whether to hide the download and print buttons in the UI, but is no longer used by clients, because Projector now independently queries Drive to ensure that we have the most up-to-date value.',
      }),
    ),
    isOwner: t.Optional(
      t.Boolean({
        description:
          "If the current user is the Drive file's owner. The field is currently only set for Annotations for the ListFiles action (as opposed to fetching Topics/Messages with Drive annotations).",
      }),
    ),
    legacyUploadMetadata: t.Optional(LegacyUploadMetadataSchema),
    mimetype: t.Optional(t.String({ description: 'Mimetype of the Drive Resource' })),
    organizationDisplayName: t.Optional(
      t.String({ description: 'The display name of the organization owning the Drive item.' }),
    ),
    shortcutAuthorizedItemId: t.Optional(AuthorizedItemIdSchema),
    shouldNotRender: t.Optional(
      t.Boolean({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      }),
    ),
    thumbnailHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Thumbnail image of the Drive Resource',
      }),
    ),
    thumbnailUrl: t.Optional(t.String({ description: 'Thumbnail image of the Drive Resource' })),
    thumbnailWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Thumbnail image of the Drive Resource',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the Drive Resource' })),
    urlFragment: t.Optional(
      t.String({
        description:
          'Url string fragment that generally indicates the specific location in the linked file. Example: #header=h.123abc456. If the fragment is not present this will not be present and therefore default to an empty string. The "#" will not be included.',
      }),
    ),
    wrappedResourceKey: t.Optional(WrappedResourceKeySchema),
  },
  { description: 'Annotation metadata for Drive artifacts.' },
)

export const FormatMetadataSchema = t.Object(
  {
    fontColor: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'Font color is set if and only if format_type is FONT_COLOR. The components are stored as (alpha << 24) | (red << 16) | (green << 8) | blue. Clients should always set the alpha component to 0xFF. NEXT TAG: 3',
      }),
    ),
    formatType: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'BOLD',
          'ITALIC',
          'STRIKE',
          'SOURCE_CODE',
          'MONOSPACE',
          'HIDDEN',
          'MONOSPACE_BLOCK',
          'UNDERLINE',
          'FONT_COLOR',
          'BULLETED_LIST',
          'BULLETED_LIST_ITEM',
          'CLIENT_HIDDEN',
        ],
        {
          description:
            'LINT.ThenChange(//depot/google3/apps/dynamite/v1/web/datakeys/annotated_span.proto)',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Annotation metadata for markup formatting' },
)

export const AppsDynamiteSharedRetentionSettingsSchema = t.Object(
  {
    expiryTimestamp: t.Optional(
      t.String({
        description:
          'The timestamp after which the message/topic should be removed, in microseconds since the epoch, when state == EPHEMERAL_ONE_DAY. The value should not be set in other cases.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['UNKNOWN_RETENTION_STATE', 'PERMANENT', 'EPHEMERAL_ONE_DAY'], {
        description: 'The retention state.',
        default: undefined,
      }),
    ),
  },
  { description: 'The settings of retention period of a message or topic.' },
)

export const GroupRetentionSettingsUpdatedMetaDataSchema = t.Object({
  initiator: t.Optional(UserIdSchema),
  retentionSettings: t.Optional(AppsDynamiteSharedRetentionSettingsSchema),
})

export const AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema = t.Object(
  {
    nudgeType: t.Optional(
      t.UnionEnum(['UNDEFINED', 'REPLY', 'FOLLOW_UP'], {
        description: 'Nudge type of the nudge feed item.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Existence of this attribute indicates that the AF item is for a message nudge item.',
  },
)

export const AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema = t.Object(
  {},
  {
    description:
      'Existence of this attribute indicates that the AF item is for message reactions, but it is intentionally left empty since the list of reactions can be found in the top-level Message.Reactions.',
  },
)

export const AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema = t.Object(
  {
    replyType: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'ROOT', 'FOLLOWER'], {
        description:
          "Reply type of the thread reply feed item. The field is not persisted in storage. It's populated when constructing Activity Feed payload.",
        default: undefined,
      }),
    ),
  },
  { description: 'Existence of this attribute indicates that the AF item is for thread reply.' },
)

export const AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'DIRECT', 'ALL'], {
        description: 'User mention type',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Existence of this attribute indicates that the AF item is for a user mention item.',
  },
)

export const AppsDynamiteSharedChatItemActivityInfoSchema = t.Object({
  feedItemNudge: t.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema),
  feedItemReactions: t.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema),
  feedItemThreadReply: t.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema),
  feedItemUserMention: t.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema),
})

export const AppsDynamiteSharedChatItemGroupInfoSchema = t.Object(
  {
    attributeCheckerGroupType: t.Optional(
      t.UnionEnum(
        [
          'ATTRIBUTE_CHECKER_GROUP_TYPE_UNSPECIFIED',
          'ONE_TO_ONE_HUMAN_DM',
          'ONE_TO_ONE_BOT_DM',
          'IMMUTABLE_MEMBERSHIP_GROUP_DM',
          'FLAT_ROOM',
          'THREADED_ROOM',
          'IMMUTABLE_MEMBERSHIP_HUMAN_DM',
          'POST_ROOM',
          'ACTIVITY_FEED',
        ],
        {
          description:
            'This is needed to determine what type of group the source message came from to support click-to-source.',
          default: undefined,
        },
      ),
    ),
    groupName: t.Optional(t.String()),
    groupReadTimeUsec: t.Optional(
      t.String({
        description:
          'Timestamp of when the group containing the message has been read by the user.',
      }),
    ),
    inlineThreadingEnabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the group has inline replies enabled. If enabled, clients will render the space with inline replies.',
      }),
    ),
  },
  {
    description:
      'Information about the space that the item originated from. This will be used to display Activity Feed items from rooms, and only contain the necessary information, such as the space name and group attributes. NEXT TAG: 6',
  },
)

export const AppsDynamiteSharedMessageInfoSchema = t.Object(
  {
    messageId: t.Optional(MessageIdSchema),
    messageType: t.Optional(
      t.UnionEnum(['MESSAGE_TYPE_UNSPECIFIED', 'INLINE_REPLY'], {
        description: 'The type of the source chat message.',
        default: undefined,
      }),
    ),
    topicReadTimeUsec: t.Optional(
      t.String({
        description:
          'Timestamp of when the topic containing the message has been read by the user. This is populated if the message references an inline reply, in which case the space may be marked as read but the topic still has unread messages.',
      }),
    ),
  },
  {
    description:
      'Information that references a Dynamite chat message. This is only used for Activity Feed messages.',
  },
)

export const AppsDynamiteSharedChatItemSchema = t.Object(
  {
    activityInfo: t.Optional(
      t.Array(AppsDynamiteSharedChatItemActivityInfoSchema, {
        description: 'Information needed to render the specific type of feed item.',
      }),
    ),
    groupInfo: t.Optional(AppsDynamiteSharedChatItemGroupInfoSchema),
    messageInfo: t.Optional(AppsDynamiteSharedMessageInfoSchema),
  },
  { description: 'Next Id: 5' },
)

export const UserInfoSchema = t.Object(
  {
    driveNotificationAvatarUrl: t.Optional(
      t.String({
        description:
          'Avatar url of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This should only be used to fetch user avatars when updater_to_show_email is not populated. This field is not set for non-Drive Notification items.',
      }),
    ),
    updaterCountDisplayType: t.Optional(
      t.UnionEnum(
        [
          'UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED',
          'NO_DISPLAY_COUNT',
          'EXACT_COUNT',
          'NONZERO_COUNT',
        ],
        { description: 'Describes how updater_count_to_show should be used.', default: undefined },
      ),
    ),
    updaterCountToShow: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of updaters for clients to show depending on UpdaterCountDisplayType.',
      }),
    ),
    updaterToShowEmail: t.Optional(
      t.String({
        description:
          'The email of the updater for clients to show used for Gmail items. For Drive Notifications, this is the email of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      }),
    ),
    updaterToShowGaiaId: t.Optional(
      t.String({
        description:
          'The gaia id of the updater for clients to show used for Gmail items. If the updater is an external user, the email field below should be populated.',
      }),
    ),
    updaterToShowName: t.Optional(
      t.String({
        description:
          'The display name of the updater for clients to show used for Gmail items. For non-Drive Notification items, this field will always be populated. If the display name cannot be found for the user, the fallback string will be the email address. For Drive Notification items, this is the name of the user who triggered the Drive notification email. This field will be populated if we can extract such information from the Drive Notification email. If the name cannot be extracted, then the email will be the fallback string, which is used as the display name text in the UI when needed. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      }),
    ),
    updaterToShowUserId: t.Optional(UserIdSchema),
  },
  { description: 'Contains info regarding the updater of an Activity Feed item. Next Id: 8' },
)

export const AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema = t.Object(
  {
    updaterCountDisplayType: t.Optional(
      t.UnionEnum(['UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED', 'EXACT_COUNT', 'NONZERO_COUNT'], {
        description: 'Describes how updater_count_to_show should be used.',
        default: undefined,
      }),
    ),
    updaterCountToShow: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of updaters for clients to show, currently set to the total number of updaters minus the one set in updater_to_show.',
      }),
    ),
    updaterToShow: t.Optional(UserIdSchema),
  },
  { description: 'UserId of the AF item updater to show and the updater count to show.' },
)

export const AppsDynamiteSharedActivityFeedAnnotationDataSchema = t.Object(
  {
    activityFeedMessageCreateTime: t.Optional(
      t.String({
        description:
          'Timestamp of when the Activity Feed message that contains this annotation was created. This is roughly when the activity happened, such as when a reaction happened, but will have at least some small delay, since the Activity Feed message is created asynchronously after. This timestamp should only be used for display when the activity create time is not available in the Chat UI, like the time of a reaction.',
      }),
    ),
    activityFeedMessageId: t.Optional(MessageIdSchema),
    chatItem: t.Optional(AppsDynamiteSharedChatItemSchema),
    sharedUserInfo: t.Optional(UserInfoSchema),
    userInfo: t.Optional(AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema),
  },
  { description: 'Next Id: 7' },
)

export const AppsDynamiteSharedAssistantDebugContextSchema = t.Object(
  {
    query: t.Optional(
      t.String({ description: 'The query that triggered the resulting suggestion.' }),
    ),
  },
  { description: 'Represents info regarding suggestion debug information.' },
)

export const AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema = t.Object(
  {
    feedbackChipType: t.Optional(
      t.UnionEnum(
        [
          'FEEDBACK_CHIP_TYPE_UNSPECIFIED',
          'WRONG_TRIGGER',
          'WRONG_FILE',
          'CORRECT_TRIGGER',
          'CORRECT_FILE',
          'DISRUPTIVE',
          'OTHER',
        ],
        { description: 'What type of chip to display', default: undefined },
      ),
    ),
    state: t.Optional(
      t.UnionEnum(['FEEDBACK_CHIP_STATE_UNSPECIFIED', 'SELECTED', 'UNSELECTED'], {
        description: 'Whether the chip has been selected',
        default: undefined,
      }),
    ),
  },
  { description: 'Suggestion chips for users to indicate positive or negative feedback' },
)

export const AppsDynamiteSharedAssistantFeedbackContextSchema = t.Object(
  {
    feedbackChips: t.Optional(
      t.Array(AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema, {
        description: 'Specifies a list of feedback chips to show',
      }),
    ),
    thumbsFeedback: t.Optional(
      t.UnionEnum(['THUMBS_FEEDBACK_UNSPECIFIED', 'NONE_SELECTED', 'UP', 'DOWN'], {
        description: 'Whether the thumbs feedback is provided',
        default: undefined,
      }),
    ),
  },
  { description: 'Data needed to render feedback on the Assistant card' },
)

export const AppsDynamiteSharedJustificationPersonSchema = t.Object(
  {
    isRecipient: t.Optional(
      t.Boolean({ description: 'Whether the person is the recipient of the suggestions.' }),
    ),
    user: t.Optional(UserIdSchema),
  },
  { description: 'Data for rendering a person associated with a document.' },
)

export const AppsDynamiteSharedJustificationSchema = t.Object(
  {
    actionTime: t.Optional(t.String({ description: 'Time the action took place.' })),
    actionType: t.Optional(
      t.UnionEnum(
        [
          'ACTION_TYPE_UNSPECIFIED',
          'COMMENTED',
          'CREATED',
          'EDITED',
          'PRESENTED',
          'SHARED',
          'VIEWED',
          'COMMENT_RESOLVED',
          'SENT',
        ],
        { description: 'Type of action performed on the document.', default: undefined },
      ),
    ),
    documentOwner: t.Optional(AppsDynamiteSharedJustificationPersonSchema),
    topics: t.Optional(
      t.Array(t.String(), {
        description:
          'Words or phrases from the user\'s query that describes the document content. (Ex: Users query is "Can you share the document about Bullseye?" the extracted topic would be "Bullseye").',
      }),
    ),
  },
  { description: 'Data for rendering a justification for a document.' },
)

export const AppsDynamiteSharedDocumentSchema = t.Object(
  {
    fileId: t.Optional(t.String({ description: 'Unique file ID.' })),
    justification: t.Optional(AppsDynamiteSharedJustificationSchema),
    lastModifiedTime: t.Optional(t.String({ description: 'Time the document was last modified.' })),
    mimeType: t.Optional(
      t.String({
        description: 'Used to determine which icon to render (e.g. docs, slides, sheets)',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the document.' })),
    url: t.Optional(t.String({ description: 'URL of the document.' })),
  },
  { description: 'Data for rendering a document.' },
)

export const AppsDynamiteSharedFindDocumentSuggestionSchema = t.Object(
  {
    documentSuggestions: t.Optional(
      t.Array(AppsDynamiteSharedDocumentSchema, {
        description: 'List of documents to render as suggestions.',
      }),
    ),
    showActionButtons: t.Optional(
      t.Boolean({
        description: 'Whether to show the action buttons in the card for the suggestions.',
      }),
    ),
  },
  { description: 'Data for a FindDocument suggestion type.' },
)

export const AppsDynamiteSharedAssistantSessionContextSchema = t.Object(
  {
    contextualSessionId: t.Optional(
      t.String({
        description:
          'Unique identifier populated by the contextual request handler for each vertical (Ex: File Suggestions, Smart Scheduling, etc.) that can be used to track sessions end-to-end. May span multiple users (sender-specific).',
      }),
    ),
  },
  { description: 'Session context specific for Assistant suggestions.' },
)

export const AppsDynamiteSharedAssistantSuggestionSchema = t.Object(
  {
    debugContext: t.Optional(AppsDynamiteSharedAssistantDebugContextSchema),
    feedbackContext: t.Optional(AppsDynamiteSharedAssistantFeedbackContextSchema),
    findDocumentSuggestion: t.Optional(AppsDynamiteSharedFindDocumentSuggestionSchema),
    serializedSuggestions: t.Optional(
      t.String({ description: 'String representation of the suggestions provided.' }),
    ),
    sessionContext: t.Optional(AppsDynamiteSharedAssistantSessionContextSchema),
  },
  { description: 'Data for an Assistant suggestion.' },
)

export const AppsDynamiteSharedAssistantUnfulfillableRequestSchema = t.Object(
  {},
  { description: 'Data for a response to an unfulfillable request.' },
)

export const AppsDynamiteSharedAssistantAnnotationDataSchema = t.Object(
  {
    suggestion: t.Optional(AppsDynamiteSharedAssistantSuggestionSchema),
    unfulfillable: t.Optional(AppsDynamiteSharedAssistantUnfulfillableRequestSchema),
  },
  {
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto Data used to render Assistant suggestions. See go/bullseye-rendering.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Day of month. Must be from 1 to 31 and valid for the year and month.',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Month of date. Must be from 1 to 12.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Year of date. Must be from 1 to 9999.',
      }),
    ),
  },
  {
    description:
      'Represents a whole calendar date, for example a date of birth. The time of day and time zone are either specified elsewhere or are not significant. The date is relative to the [Proleptic Gregorian Calendar](https://en.wikipedia.org/wiki/Proleptic_Gregorian_calendar). The date must be a valid calendar date between the year 1 and 9999.',
  },
)

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema = t.Object({
  allDay: t.Optional(DateSchema),
  timed: t.Optional(t.String({ description: 'Non all day event.' })),
})

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema = t.Object({
  endTime: t.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema),
  eventId: t.Optional(t.String({ description: 'ID of the event.' })),
  startTime: t.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema),
  title: t.Optional(
    t.String({ description: 'Title of the event (at the time the message was generated).' }),
  ),
})

export const AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema = t.Object(
  {},
  { description: 'Creation of an event (no extra data for now).' },
)

export const AppsDynamiteSharedCalendarEventAnnotationDataSchema = t.Object({
  calendarEvent: t.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema),
  eventCreation: t.Optional(AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema),
})

export const AppsDynamiteSharedMeetMetadataSchema = t.Object(
  {
    meetingCode: t.Optional(
      t.String({
        description:
          'Required. A globally unique code (e.g. "cxv-zbgj-wzw") that points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      }),
    ),
    meetingUrl: t.Optional(
      t.String({
        description:
          'Required. A URL, in the format "https://meet.google.com/*" (e.g. https://meet.google.com/cxv-zbgj-wzw), to identify and access the meeting space.',
      }),
    ),
  },
  {
    description: 'Metadata specific for a Meet call that are required to generate call artifacts.',
  },
)

export const AppsDynamiteSharedCallMetadataSchema = t.Object(
  { meetMetadata: t.Optional(AppsDynamiteSharedMeetMetadataSchema) },
  {
    description:
      'Metadata required to generate call artifacts. This can either be the metadata for a Meet or, in the future, Google Voice call.',
  },
)

export const AppsDynamiteSharedCallAnnotationDataSchema = t.Object(
  {
    callEndedTimestamp: t.Optional(
      t.String({
        description: 'Timestamp when the call ended. Used to render the call ended system message.',
      }),
    ),
    callMetadata: t.Optional(AppsDynamiteSharedCallMetadataSchema),
    callStatus: t.Optional(
      t.UnionEnum(['CALL_STATUS_UNSPECIFIED', 'CALL_STARTED', 'CALL_MISSED', 'CALL_ENDED'], {
        description:
          "Required. Indicates the call status for the space. Used to determine the chip's state.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Data used to render Meet or Google Voice chips in Chat. See go/dynamite-calling-artifacts-in-chat.',
  },
)

export const AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema = t.Object({
  oldAssignee: t.Optional(UserIdSchema),
})

export const AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema = t.Object({})

export const AppsDynamiteSharedTasksAnnotationDataCreationSchema = t.Object({})

export const AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema = t.Object({})

export const AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema = t.Object(
  {
    assignee: t.Optional(UserIdSchema),
    completed: t.Optional(t.Boolean({ description: 'Whether the task is marked as completed.' })),
    deleted: t.Optional(t.Boolean({ description: 'Whether the task is marked as deleted.' })),
    description: t.Optional(
      t.String({
        description:
          "The description of the task. If Task original description's length is greater than 1024, then Task BE sends the truncated description to Dynamite Integration Server.",
      }),
    ),
    startDate: t.Optional(DateSchema),
    startTime: t.Optional(
      t.String({
        description:
          'Set if the task has both a date and a time. Source of truth in Tasks BE: http://shortn/_u6cr0F5ttE',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the task.' })),
  },
  { description: 'All relevant task properties for a Chat message.' },
)

export const AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema = t.Object(
  {},
  {
    description:
      "Used for task card attachments on custom user messages that should be kept as is without generating an i18n event message, e.g. the user starts a conversation from an existing task. IMPORTANT: please don't populate this field yet as it could break existing flows until it's implemented. See code at http://shortn/_CM74CdENMx used by http://shortn/_5o85POJY8Q.",
  },
)

export const AppsDynamiteSharedTasksAnnotationDataSchema = t.Object(
  {
    assigneeChange: t.Optional(AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema),
    completionChange: t.Optional(AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema),
    creation: t.Optional(AppsDynamiteSharedTasksAnnotationDataCreationSchema),
    deletionChange: t.Optional(AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema),
    taskId: t.Optional(
      t.String({ description: 'ID of task. Will be used to create deep links to Tasks.' }),
    ),
    taskProperties: t.Optional(AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema),
    userDefinedMessage: t.Optional(AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema),
  },
  {
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto',
  },
)

export const GsuiteIntegrationMetadataSchema = t.Object(
  {
    activityFeedData: t.Optional(AppsDynamiteSharedActivityFeedAnnotationDataSchema),
    assistantData: t.Optional(AppsDynamiteSharedAssistantAnnotationDataSchema),
    calendarEventData: t.Optional(AppsDynamiteSharedCalendarEventAnnotationDataSchema),
    callData: t.Optional(AppsDynamiteSharedCallAnnotationDataSchema),
    clientType: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_CLIENT_TYPE',
          'MEET',
          'TASKS',
          'CALENDAR_EVENT',
          'ASSISTANT',
          'ACTIVITY_FEED_SERVICE',
        ],
        { default: undefined },
      ),
    ),
    indexableTexts: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of all strings that are to be indexed for this 1P chip. Each string in this list would be the contents of a single string field in the 1P chip. Eg. For Tasks[title = “hello world”, description = “good bye”]. If we want to index only the title, this would be set to [“hello world”]. If both title and description, then this would be [“hello world”, “good bye”]. Please make sure that the contents of this field is a subset of strings that are rendered as part of the 1P Chip.',
      }),
    ),
    tasksData: t.Optional(AppsDynamiteSharedTasksAnnotationDataSchema),
  },
  { description: 'Annotation metadata for a GsuiteIntegration artifact.' },
)

export const AppsDynamiteSharedUserBlockRelationshipSchema = t.Object(
  { hasBlockedRequester: t.Optional(t.Boolean()), isBlockedByRequester: t.Optional(t.Boolean()) },
  { description: 'User-block relationship' },
)

export const SupportUrlsSchema = t.Object(
  {
    adminConfigUrl: t.Optional(
      t.String({
        description:
          'Link to the admin configuration webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    deletionPolicyUrl: t.Optional(
      t.String({
        description:
          'Link to the deletion policy webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    gwmUrl: t.Optional(t.String({ description: 'Link to GWM page of the app. May be empty.' })),
    privacyPolicyUrl: t.Optional(
      t.String({ description: 'Link to the privacy policy webpage for the bot. May be empty.' }),
    ),
    setupUrl: t.Optional(
      t.String({
        description: 'Link to the setup webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    supportUrl: t.Optional(
      t.String({
        description: 'Link to the support webpage for the developer of the bot. May be empty.',
      }),
    ),
    tosUrl: t.Optional(
      t.String({ description: 'Link to the terms of service webpage for the bot. May be empty.' }),
    ),
  },
  { description: 'Urls with additional bot related information.' },
)

export const BotInfoSchema = t.Object(
  {
    appAllowlistStatus: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED_STATUS',
          'ALLOWED',
          'ALL_APPS_DISABLED_BY_ADMIN',
          'APP_NOT_ALLOWLISTED_BY_ADMIN',
        ],
        { default: undefined },
      ),
    ),
    appId: t.Optional(AppIdSchema),
    botAvatarUrl: t.Optional(
      t.String({
        description:
          'URL for the avatar picture of the User in dynamite. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries',
      }),
    ),
    botName: t.Optional(
      t.String({
        description:
          'Non-unique, user-defined display name of the Bot. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Short description for the bot.' })),
    developerName: t.Optional(t.String({ description: 'Name of bot developer.' })),
    marketPlaceBannerUrl: t.Optional(
      t.String({
        description: 'URL for the banner image in GSuite Market Place. The banner will be 220x140.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNKNOWN_STATUS', 'ENABLED', 'DISABLED_BY_DEVELOPER'], {
        description: 'Indicates whether bot is enabled/disabled.',
        default: undefined,
      }),
    ),
    supportHomeScreen: t.Optional(t.Boolean({ description: 'If the app supports a home screen.' })),
    supportUrls: t.Optional(SupportUrlsSchema),
    supportedUses: t.Optional(
      t.Array(
        t.UnionEnum(['UNKNOWN', 'CAN_ADD_TO_DM', 'CAN_ADD_TO_ROOM', 'CAN_ADD_TO_HUMAN_DM'], {
          default: undefined,
        }),
        {
          description:
            'The supported uses are limited according to the user that made the request. If the user does not have permission to use the bot, the list will be empty. This could occur for non whitelisted bots in the catalog.',
        },
      ),
    ),
  },
  { description: 'Bot-specific profile information.' },
)

export const AppsDynamiteSharedOrganizationInfoConsumerInfoSchema = t.Object(
  {},
  {
    description:
      'Intentionally empty. Used to disambiguate consumer and customer use cases in oneof below.',
  },
)

export const AppsDynamiteSharedOrganizationInfoCustomerInfoSchema = t.Object({
  customerId: t.Optional(CustomerIdSchema),
})

export const AppsDynamiteSharedOrganizationInfoSchema = t.Object(
  {
    consumerInfo: t.Optional(AppsDynamiteSharedOrganizationInfoConsumerInfoSchema),
    customerInfo: t.Optional(AppsDynamiteSharedOrganizationInfoCustomerInfoSchema),
  },
  { description: 'Contains info about the entity that something is, or is owned by.' },
)

export const AppsDynamiteSharedPhoneNumberSchema = t.Object({
  type: t.Optional(t.String({ description: 'The phone number type, e.g., work, mobile, etc.' })),
  value: t.Optional(t.String({ description: 'The actual phone number.' })),
})

export const UserSchema = t.Object(
  {
    avatarUrl: t.Optional(
      t.String({ description: 'URL for the avatar picture of the User in dynamite' }),
    ),
    blockRelationship: t.Optional(AppsDynamiteSharedUserBlockRelationshipSchema),
    botInfo: t.Optional(BotInfoSchema),
    deleted: t.Optional(
      t.Boolean({
        description:
          'Deleted flag, if true, means User has been soft-deleted/purged Deprecated. Use user_account_state field instead.',
      }),
    ),
    email: t.Optional(t.String({ description: 'Email ID of the user' })),
    firstName: t.Optional(t.String({ description: 'First or given name of the user' })),
    gender: t.Optional(t.String({ description: 'Gender of the user' })),
    id: t.Optional(UserIdSchema),
    isAnonymous: t.Optional(
      t.Boolean({
        description:
          'Set to true if none of the depending services (Gaia, PeopleApi) returns any info for this user.',
      }),
    ),
    lastName: t.Optional(t.String({ description: 'Last or family name of the user' })),
    name: t.Optional(
      t.String({ description: 'Non-unique, user-defined display name of the User' }),
    ),
    organizationInfo: t.Optional(AppsDynamiteSharedOrganizationInfoSchema),
    phoneNumber: t.Optional(
      t.Array(AppsDynamiteSharedPhoneNumberSchema, { description: 'Phone number(s) of the user' }),
    ),
    userAccountState: t.Optional(
      t.UnionEnum(
        ['UNKNOWN_USER_ACCOUNT_STATE', 'ENABLED', 'DISABLED', 'DELETED', 'TEMPORARY_UNAVAILABLE'],
        { description: "State of user's Gaia Account", default: undefined },
      ),
    ),
    userProfileVisibility: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_USER_PROFILE_VISIBILITY',
          'FULL_PROFILE',
          'PRIMARY_MAIL',
          'INVITEE_EMAIL',
          'DELETED_USER',
          'UNKNOWN_USER',
          'FAILURE',
        ],
        { description: "Visibility of user's Profile", default: undefined },
      ),
    ),
  },
  { description: 'User profile information. This user is not necessarily member of a space.' },
)

export const IncomingWebhookChangedMetadataSchema = t.Object(
  {
    incomingWebhookName: t.Optional(
      t.String({
        description:
          'The webhook name at the time of the change. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    initiatorId: t.Optional(UserIdSchema),
    initiatorProfile: t.Optional(UserSchema),
    obfuscatedIncomingWebhookId: t.Optional(
      t.String({
        description:
          'The webhook id of the incoming webhook in question. This field should not be used to load webhook information dynamically and is only present for debugging purposes. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    oldIncomingWebhookName: t.Optional(
      t.String({
        description:
          'Only populated for UPDATED_NAME and UPDATED_NAME_AND_AVATAR events, where the webhook name was changed. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'ADDED',
          'UPDATED',
          'REMOVED',
          'UPDATED_NAME',
          'UPDATED_AVATAR',
          'UPDATED_NAME_AND_AVATAR',
        ],
        {
          description: 'Used in Spanner storage, BE API responses and FE API responses.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Annotation metadata to display system messages for incoming webhook events. Next Tag: 7',
  },
)

export const PinnedItemIdSchema = t.Object({
  driveId: t.Optional(
    t.String({ description: 'Identifier for a Drive file (e.g. Docs, Sheets, Slides).' }),
  ),
})

export const IntegrationConfigMutationSchema = t.Object({
  addApp: t.Optional(AppIdSchema),
  addPinnedItem: t.Optional(PinnedItemIdSchema),
  removeApp: t.Optional(AppIdSchema),
  removePinnedItem: t.Optional(PinnedItemIdSchema),
})

export const IntegrationConfigUpdatedMetadataSchema = t.Object(
  {
    initiatorId: t.Optional(UserIdSchema),
    mutations: t.Optional(
      t.Array(IntegrationConfigMutationSchema, {
        description: 'A list of updates applied on the integration config.',
      }),
    ),
  },
  {
    description:
      'Annotation metadata to display system message for integration config updated event. This metadata is stored in spanner, and can be dispatched to clients without any field modification or transformation.',
  },
)

export const SafeUrlProtoSchema = t.Object(
  {
    privateDoNotAccessOrElseSafeUrlWrappedValue: t.Optional(
      t.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    description:
      'Message containing a string that is safe to use in URL contexts in DOM APIs and HTML documents, where the URL context does not refer to a resource that loads code.',
  },
)

export const InteractionDataSchema = t.Object(
  { url: t.Optional(SafeUrlProtoSchema) },
  {
    description:
      'Interaction data for an annotation, which may be supplemental to the metadata oneof. For example, this will contain the fully built navigation target for smart chips. NEXT TAG: 2',
  },
)

export const AppsDynamiteSharedSegmentedMembershipCountSchema = t.Object(
  {
    memberType: t.Optional(
      t.UnionEnum(['MEMBER_TYPE_UNSPECIFIED', 'HUMAN_USER', 'ROSTER_MEMBER'], {
        default: undefined,
      }),
    ),
    membershipCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'count of members with given type and state',
      }),
    ),
    membershipState: t.Optional(
      t.UnionEnum(
        [
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'Contains info on membership count for member types: HUMAN_USER, APP_USER & ROSTER_MEMBER different states: INVITED, JOINED',
  },
)

export const AppsDynamiteSharedSegmentedMembershipCountsSchema = t.Object({
  value: t.Optional(t.Array(AppsDynamiteSharedSegmentedMembershipCountSchema)),
})

export const RosterSchema = t.Object(
  {
    avatarUrl: t.Optional(t.String()),
    id: t.Optional(RosterIdSchema),
    isMembershipVisibleToCaller: t.Optional(
      t.Boolean({ description: 'Whether caller has visibility into members of the roster.' }),
    ),
    membershipCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    name: t.Optional(t.String()),
    rosterGaiaKey: t.Optional(
      t.String({
        description:
          'Roster gaia key, usually an email address. Set in looking up rosters response.',
      }),
    ),
    rosterState: t.Optional(
      t.UnionEnum(['ROSTER_STATE_UNKNOWN', 'ROSTER_ACTIVE', 'ROSTER_DELETED'], {
        description: 'Roster deletion state - considered active unless set to deleted',
        default: undefined,
      }),
    ),
    segmentedMembershipCounts: t.Optional(AppsDynamiteSharedSegmentedMembershipCountsSchema),
  },
  { description: 'Roster profile information.' },
)

export const MemberSchema = t.Object({
  roster: t.Optional(RosterSchema),
  user: t.Optional(UserSchema),
})

export const MembershipChangedMetadataSchema = t.Object(
  {
    affectedMemberProfiles: t.Optional(t.Array(MemberSchema)),
    affectedMembers: t.Optional(
      t.Array(MemberIdSchema, {
        description: 'List of users and rosters whose membership status changed.',
      }),
    ),
    affectedMemberships: t.Optional(t.Array(AffectedMembershipSchema)),
    initiator: t.Optional(UserIdSchema),
    initiatorProfile: t.Optional(UserSchema),
    initiatorType: t.Optional(
      t.UnionEnum(
        ['INITIATOR_TYPE_UNSPECIFIED', 'INITIATOR_TYPE_END_USER', 'INITIATOR_TYPE_ADMIN'],
        {
          description: 'The type of the user who initiated this membership change.',
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'INVITED',
          'JOINED',
          'ADDED',
          'REMOVED',
          'LEFT',
          'BOT_ADDED',
          'BOT_REMOVED',
          'KICKED_DUE_TO_OTR_CONFLICT',
          'ROLE_UPDATED',
          'ROLE_TARGET_AUDIENCE_UPDATED',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      'Annotation metadata to display system messages for membership changes. Next Tag: 8',
  },
)

export const ReadReceiptsSettingsUpdatedMetadataSchema = t.Object({
  readReceiptsEnabled: t.Optional(t.Boolean({ description: 'The new read receipts state.' })),
})

export const RequiredMessageFeaturesMetadataSchema = t.Object(
  {
    requiredFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'REQUIRED_FEATURE_UNSPECIFIED',
            'REQUIRED_FEATURE_MESSAGE_QUOTING',
            'REQUIRED_FEATURE_TOMBSTONES_IN_DMS_AND_UFRS',
            'REQUIRED_FEATURE_CUSTOM_HYPERLINK',
            'REQUIRED_FEATURE_SMART_CHIP',
          ],
          { default: undefined },
        ),
      ),
    ),
  },
  { description: 'A list of capabilities that are used in this message.' },
)

export const AppsDynamiteSharedGroupDetailsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A simple text that describes the purpose of a single Group, the general theme of the topics to be posted and/or the denominator of the Group participants.',
      }),
    ),
    guidelines: t.Optional(
      t.String({
        description:
          'A simple text describing the rules and expectations from members when participating in conversation.',
      }),
    ),
  },
  {
    description:
      'NEXT TAG: 3 A GroupDetails proto will store the information pertaining to single Group.',
  },
)

export const GroupDetailsUpdatedMetadataSchema = t.Object({
  newGroupDetails: t.Optional(AppsDynamiteSharedGroupDetailsSchema),
  prevGroupDetails: t.Optional(AppsDynamiteSharedGroupDetailsSchema),
})

export const RoomRenameMetadataSchema = t.Object({
  newName: t.Optional(t.String()),
  prevName: t.Optional(t.String({ description: 'NEXT_TAG: 3' })),
})

export const AppsDynamiteSharedGroupVisibilitySchema = t.Object({
  state: t.Optional(t.UnionEnum(['UNKNOWN', 'PRIVATE', 'PUBLIC'], { default: undefined })),
})

export const RoomUpdatedMetadataSchema = t.Object({
  groupDetailsMetadata: t.Optional(GroupDetailsUpdatedMetadataSchema),
  groupLinkSharingEnabled: t.Optional(t.Boolean()),
  initiator: t.Optional(UserSchema),
  initiatorType: t.Optional(
    t.UnionEnum(['INITIATOR_TYPE_UNSPECIFIED', 'INITIATOR_TYPE_END_USER', 'INITIATOR_TYPE_ADMIN'], {
      description: 'The type of the user who initiated this room update.',
      default: undefined,
    }),
  ),
  name: t.Optional(t.String({ description: 'What was updated in the room.' })),
  renameMetadata: t.Optional(RoomRenameMetadataSchema),
  visibility: t.Optional(AppsDynamiteSharedGroupVisibilitySchema),
})

export const SlashCommandMetadataSchema = t.Object(
  {
    argumentsHint: t.Optional(
      t.String({ description: 'Hint string for the arguments expected by the slash command.' }),
    ),
    commandId: t.Optional(t.String({ description: 'Unique id for the slash command.' })),
    commandName: t.Optional(t.String({ description: 'Name of the slash command.' })),
    id: t.Optional(UserIdSchema),
    triggersDialog: t.Optional(
      t.Boolean({ description: 'Whether or not this slash command should trigger a dialog.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE', 'FAILED_TO_ADD'], { default: undefined }),
    ),
  },
  { description: 'Annotation metadata for slash commands (/).' },
)

export const UrlMetadataSchema = t.Object(
  {
    domain: t.Optional(
      t.String({
        description: "Domain for this url. If it's an IP address the address is returned.",
      }),
    ),
    gwsUrl: t.Optional(SafeUrlProtoSchema),
    gwsUrlExpirationTimestamp: t.Optional(
      t.String({
        description: 'The expiration timestamp for GWS URL, only set when gws_url is set.',
      }),
    ),
    imageHeight: t.Optional(
      t.String({
        description:
          'Dimensions of the image: height. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      }),
    ),
    imageUrl: t.Optional(t.String({ description: 'Representative image of the website.' })),
    imageWidth: t.Optional(
      t.String({
        description:
          'Dimensions of the image: width. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      }),
    ),
    intImageHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Dimensions of the image: height.',
      }),
    ),
    intImageWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Dimensions of the image: width.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          "Mime type of the content (Currently mapped from Page Render Service ItemType) Note that this is not necessarily the mime type of the http resource. For example a text/html from youtube or vimeo may actually be classified as a video type. Then we shall mark it as video/* since we don't know exactly what type of video it is.",
      }),
    ),
    redirectUrl: t.Optional(SafeUrlProtoSchema),
    shouldNotRender: t.Optional(
      t.Boolean({
        description:
          'If the UrlMetadata is missing data for rendering a chip. Deprecated. Use Annotation.ChipRenderType instead.',
      }),
    ),
    snippet: t.Optional(t.String({ description: 'Snippet/small description of the weblink.' })),
    title: t.Optional(t.String({ description: 'Title of the Weblink.' })),
    url: t.Optional(SafeUrlProtoSchema),
    urlSource: t.Optional(
      t.UnionEnum(
        [
          'URL_SOURCE_UNKNOWN',
          'SERVER_SUPPLIED_POLICY_VIOLATION',
          'AUTO_DETECTED_PLAIN_TEXT',
          'RICH_TEXT',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      "Annotation metadata for a Weblink. In case of pasted link it can qualify to be other types in addition to being a URL - like DRIVE_DOC/DRIVE_SHEET and so on. The URL metadata will also be present and it's up to the client to decide which metadata to render it with. These fields are filled in using page render service.",
  },
)

export const InviteeInfoSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Email as typed by the user when invited to Room or DM. This value will be canonicalized and hashed before retained in storage.',
      }),
    ),
    userId: t.Optional(UserIdSchema),
  },
  { description: 'Invitee information from a Dynamite invitation. See go/dynamite-invitee-mgmt.' },
)

export const UserMentionMetadataSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Display name of the mentioned user. This field should remain empty when clients resolve a UserMention annotation. It will be filled in when a UserMention is generated by the Integration Server.',
      }),
    ),
    gender: t.Optional(
      t.String({
        description:
          'Gender of the mentioned user. One of "female", "male" or "other". Used for choosing accurate translations for strings that contain the UserMention, when these need to be constructed (e.g. task assignment update message). This field should remain empty when clients resolve a UserMention. It will be filled in when a UserMention is generated by the Integration Server.',
      }),
    ),
    id: t.Optional(UserIdSchema),
    inviteeInfo: t.Optional(InviteeInfoSchema),
    type: t.Optional(
      t.UnionEnum(
        ['TYPE_UNSPECIFIED', 'INVITE', 'UNINVITE', 'MENTION', 'MENTION_ALL', 'FAILED_TO_ADD'],
        { default: undefined },
      ),
    ),
    userMentionError: t.Optional(
      t.UnionEnum(['USER_MENTION_ERROR_UNSPECIFIED', 'MEMBERSHIP_LIMIT_EXCEEDED'], {
        description:
          'Specific reason for the user mention failing, for fine-grained processing by clients (i.e. specific error message for space limit exceeded case) IMPORTANT: Set this only for FAILED_TO_ADD case.',
        default: undefined,
      }),
    ),
  },
  { description: 'Annotation metadata for user mentions (+/@/-).' },
)

export const BroadcastAccessSchema = t.Object(
  {
    accessPolicy: t.Optional(
      t.UnionEnum(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC'], {
        description: "The policy that controls the broadcast's viewer access.",
        default: undefined,
      }),
    ),
    viewUrl: t.Optional(
      t.String({
        description:
          'A URL that can be used to access the broadcast of the meeting. This field will be empty if broadcast is not enabled. It will be populated by the backend. Clients cannot modify the value.',
      }),
    ),
  },
  { description: 'Broadcast access information of a meeting space.' },
)

export const UserDisplayInfoSchema = t.Object(
  {
    avatarUrl: t.Optional(t.String({ description: 'The avatar to show for this user' })),
    displayName: t.Optional(t.String({ description: 'The name to show for this user' })),
  },
  { description: 'Resource for displaying user info' },
)

export const WhiteboardInfoSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The Cosmo Id of the whiteboard document (Jam).' })),
    title: t.Optional(t.String({ description: 'Title of the whiteboard document.' })),
    uri: t.Optional(t.String({ description: 'The uri for whiteboard document.' })),
  },
  {
    description:
      'Information on a whiteboard attached to an active conference. A whiteboard is a Jam document.',
  },
)

export const DocumentInfoSchema = t.Object(
  { whiteboardInfo: t.Optional(WhiteboardInfoSchema) },
  { description: 'Information on a document attached to an active conference.' },
)

export const ReactionInfoSchema = t.Object(
  { emoji: t.Optional(t.String({ description: 'Unicode string representing a single emoji.' })) },
  { description: 'Contains information about an emoji reaction.' },
)

export const BroadcastStatsSchema = t.Object(
  {
    estimatedViewerCount: t.Optional(
      t.String({ description: 'Estimated concurrent viewer count.' }),
    ),
  },
  { description: 'Statistics of the broadcast session.' },
)

export const LanguageConfigSchema = t.Object(
  {
    spokenLanguages: t.Optional(
      t.Array(t.String(), { description: 'The spoken language(s) in BCP47 language code.' }),
    ),
  },
  { description: 'The language configuration for the session.' },
)

export const SessionStateInfoSchema = t.Object(
  {
    ackInfo: t.ReadonlyOptional(AckInfoSchema),
    languageConfig: t.Optional(LanguageConfigSchema),
    lastActorDeviceId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The device id of the actor is set if the current state is a result of a user action, is empty otherwise.',
        readOnly: true,
      }),
    ),
    maxEndTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The max end time of the session, at this time the session will be force stopped/terminated. Clients are expected to use this timestamp to warn users about the force stop.',
        readOnly: true,
      }),
    ),
    sessionState: t.Optional(
      t.UnionEnum(['SESSION_STATE_UNSPECIFIED', 'STARTING', 'ACTIVE', 'STOPPED'], {
        description: 'State of the session.',
        default: undefined,
      }),
    ),
    sessionStopReason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'SESSION_STOP_REASON_UNSPECIFIED',
          'USER_ACTION',
          'STOPPED_INITIALIZATION_FAILED',
          'STOPPED_TOO_LONG',
          'STOPPED_ALL_DEVICES_LEFT',
          'STOPPED_INTERNAL_FAILURES',
          'STOPPED_YOU_TUBE_LIVE_EVENT_ENDED',
        ],
        {
          description: 'Output only. The reason the session was transitioned to STOPPED state.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Information about the state of a (recording, broadcast, transcription...) session in a conference.',
  },
)

export const BroadcastSessionInfoSchema = t.Object(
  {
    broadcastSessionId: t.Optional(
      t.String({ description: 'A unique server-generated ID for the broadcast session.' }),
    ),
    broadcastStats: t.ReadonlyOptional(BroadcastStatsSchema),
    ingestionId: t.Optional(
      t.String({ description: 'Input only. Deprecated field, should not be used.' }),
    ),
    sessionStateInfo: t.Optional(SessionStateInfoSchema),
  },
  { description: 'Information about a broadcast session.' },
)

export const CoActivitySchema = t.Object(
  {
    activityTitle: t.Optional(
      t.String({
        description:
          'The title of the activity in this co-activity session. For example, this might be the title of the video being co-watched, or the name of the round of a game being co-played.',
      }),
    ),
    coActivityApp: t.Optional(
      t.UnionEnum(
        [
          'CO_ACTIVITY_APP_UNSPECIFIED',
          'CO_ACTIVITY_APP_YOU_TUBE_MAIN',
          'CO_ACTIVITY_APP_SPOTIFY',
          'CO_ACTIVITY_APP_UNO',
          'CO_ACTIVITY_APP_HEADSUP',
          'CO_ACTIVITY_APP_KAHOOT',
          'CO_ACTIVITY_APP_GQUEUES',
          'CO_ACTIVITY_APP_YOU_TUBE_MUSIC',
          'CO_ACTIVITY_APP_SAMSUNG_NOTES',
          'CO_ACTIVITY_APP_HAPPY_AARDVARK',
        ],
        { description: 'Identifies the app handling this co-activity.', default: undefined },
      ),
    ),
  },
  { description: 'Metadata about a co-activity session.' },
)

export const CollaborationSchema = t.Object(
  {
    attachmentId: t.Optional(t.String({ description: 'The attachment being collaborated on.' })),
    initiator: t.Optional(UserDisplayInfoSchema),
    uri: t.Optional(t.String({ description: 'The uri of the artifact being collaborated on.' })),
  },
  { description: 'Information about a collaboration session.' },
)

export const CseInfoSchema = t.Object(
  {
    cseDomain: t.Optional(
      t.String({
        description:
          'CSE domain name claimed by the meeting owner\'s company. This field is expected to be used for display purposes only, i.e., "Extra encryption added by $cse_domain". It can differ from the `cse_domain` as defined elsewhere on the User, in the case of cross-domain meetings.',
      }),
    ),
    wrappedKey: t.Optional(
      t.String({ format: 'byte', description: 'The wrapped CSE key used by this conference.' }),
    ),
  },
  { description: 'Information needed for Client-side Encryption.' },
)

export const PaygateInfoSchema = t.Object(
  {
    callEndingSoonWarningTime: t.Optional(
      t.String({
        description: 'Time when client should show message that the call is ending soon.',
      }),
    ),
    callEndingTime: t.Optional(
      t.String({
        description:
          'Time when the call will end if the user does not upgrade (after in-call upgrade support check has been implemented).',
      }),
    ),
    showUpgradePromos: t.Optional(
      t.Boolean({
        description:
          'This boolean is used by clients to decide whether the user should be shown promos to upgrade.',
      }),
    ),
  },
  {
    description:
      'Information provided to clients so that they can show upgrade promos and warnings on call ending early (for non-paying users).',
  },
)

export const PresenterSchema = t.Object(
  {
    byDeviceId: t.Optional(
      t.String({
        description:
          'The device resource name of the device which requested the current presenter to be set. This field can not be modified by clients.',
      }),
    ),
    copresenterDeviceIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The device resource names of other devices which can control the current presentation.',
      }),
    ),
    presenterDeviceId: t.Optional(
      t.String({ description: 'The device resource name of the currently presenting device.' }),
    ),
  },
  {
    description:
      'Presenter contains information about which device is currently presenting as well as which device requested the presenter to be set.',
  },
)

export const RecordingEventSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({
        description:
          'The initiator of the latest event of the recording. It will be set for all user events (`type` is 100-199) and unset for all server events (`type` is 200-299).',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'RECORDING_EVENT_UNSPECIFIED',
          'USER_ACTION',
          'STARTED_BY_USER',
          'STOPPED_BY_USER',
          'CANCELLED_BY_USER',
          'CANCELLED_INITIALIZATION_FAILED',
          'CANCELLED_INITIATOR_LEFT',
          'ACTIVE_ABOUT_TO_STOP_TOO_LONG',
          'STOPPED_TOO_LONG',
          'STOPPED_ALL_DEVICES_LEFT',
          'STOPPED_INTERNAL_FAILURES',
        ],
        { description: 'The type of event.', default: undefined },
      ),
    ),
  },
  { description: 'A recording event is something that happens to the recording in a conference.' },
)

export const RecordingInfoSchema = t.Object(
  {
    latestRecordingEvent: t.Optional(RecordingEventSchema),
    ownerDisplayName: t.Optional(
      t.String({
        description:
          'The display name of the owner of the recording output. Email notifications about uploaded recordings will also be sent to this owner.',
      }),
    ),
    producerDeviceId: t.Optional(
      t.String({
        description:
          'The device resource name of the producer device for the currently active recording. Note that, after the producer drops/leaves the conference, this field will be cleaned up by the server after a delay.',
      }),
    ),
    recordingApplicationType: t.Optional(
      t.UnionEnum(
        ['RECORDING_APPLICATION_TYPE_UNSPECIFIED', 'RECORDING', 'GLIVE_STREAM', 'BROADCAST'],
        {
          description:
            'The application type of the current active recording. `RECORDING_APPLICATION_TYPE_UNSPECIFIED` if `recording_status` is inactive.',
          default: undefined,
        },
      ),
    ),
    recordingId: t.Optional(
      t.String({
        description:
          'An identifier for the current recording, if any. This is returned whenever recording_status is either `RECORDING_STARTING` or `RECORDING_STARTED`.',
      }),
    ),
    recordingStatus: t.Optional(
      t.UnionEnum(
        ['RECORDING_UNSPECIFIED', 'RECORDING_INACTIVE', 'RECORDING_STARTING', 'RECORDING_STARTED'],
        {
          description:
            'The current status of the recording. This can be used by clients to show a recording dot or similar to indicated to the user that a recording is taking place.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'This message is deprecated, please use RecordingSessionInfo instead. Information about recording in the current conference.',
  },
)

export const RecordingSessionInfoSchema = t.Object(
  {
    ownerEmail: t.Optional(
      t.String({ description: 'Input only. Deprecated field, should not be used.' }),
    ),
    recordingSessionId: t.Optional(
      t.String({ description: 'A unique server-generated ID for the recording session.' }),
    ),
    sessionStateInfo: t.Optional(SessionStateInfoSchema),
  },
  { description: 'Information about a recording session.' },
)

export const CallSettingsSchema = t.Object(
  {
    accessLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the access lock is currently on or off.' }),
    ),
    accessType: t.Optional(
      t.UnionEnum(
        [
          'ACCESS_TYPE_UNSPECIFIED',
          'ACCESS_TYPE_OPEN',
          'ACCESS_TYPE_TRUSTED',
          'ACCESS_TYPE_RESTRICTED',
          'ACCESS_TYPE_CLOSED',
        ],
        { description: 'The current access type of the conference.', default: undefined },
      ),
    ),
    allowJoiningBeforeHost: t.Optional(
      t.Boolean({
        description: 'Whether users can join this conference before a host (Host or Cohost).',
      }),
    ),
    attendanceReportEnabled: t.Optional(
      t.Boolean({
        description: 'Indicates whether the attendance report is currently enabled or disabled.',
      }),
    ),
    audioLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the audio lock is currently on or off.' }),
    ),
    chatLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the chat lock is currently on or off.' }),
    ),
    cseEnabled: t.Optional(
      t.Boolean({ description: 'Whether Client-side Encryption is enabled for this conference.' }),
    ),
    moderationEnabled: t.Optional(
      t.Boolean({ description: 'Indicates whether moderation is currently on or off.' }),
    ),
    presentLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the present lock is currently on or off.' }),
    ),
    reactionsLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the reactions lock is currently on or off.' }),
    ),
    videoLock: t.Optional(
      t.Boolean({ description: 'Indicates whether the video lock is currently on or off.' }),
    ),
  },
  { description: 'Effective settings of the ongoing conference.' },
)

export const SessionEventSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({
        description:
          'The initiator of the latest event of the streaming session. It will be set for all user events (`type` is 100-199) and unset for all server events(`type` is 200-299).',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'EVENT_UNSPECIFIED',
          'STARTED_BY_USER',
          'STOPPED_BY_USER',
          'CANCELLED_BY_USER',
          'CANCELLED_INITIALIZATION_FAILED',
          'CANCELLED_INITIATOR_LEFT',
          'ACTIVE_ABOUT_TO_STOP_TOO_LONG',
          'STOPPED_TOO_LONG',
          'STOPPED_ALL_DEVICES_LEFT',
          'STOPPED_INTERNAL_FAILURES',
        ],
        { description: 'The type of event.', default: undefined },
      ),
    ),
  },
  {
    description:
      'A session event is something that happens to the streaming session in a conference.',
  },
)

export const StreamViewerStatsSchema = t.Object(
  {
    estimatedViewerCount: t.Optional(
      t.String({ description: 'The estimate of the current viewer count.' }),
    ),
  },
  { description: 'Information about viewers of the stream.' },
)

export const StreamingSessionInfoSchema = t.Object(
  {
    applicationType: t.Optional(
      t.UnionEnum(
        ['RECORDING_APPLICATION_TYPE_UNSPECIFIED', 'RECORDING', 'GLIVE_STREAM', 'BROADCAST'],
        {
          description: 'The application type of the current streaming session.',
          default: undefined,
        },
      ),
    ),
    latestSessionEvent: t.Optional(SessionEventSchema),
    ownerDisplayName: t.Optional(
      t.String({
        description:
          "The display name of the owner of the recording output. It's only set when there will be uploaded recordings. Currently, it's only set when application type is RECORDING or GLIVE_STREAM.",
      }),
    ),
    sessionId: t.Optional(
      t.String({
        description:
          'This is the REST name and unique identifier of this streaming session and has the form `spaces//recordings/` This is returned whenever status is either `STARTING` or `STARTED`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'INACTIVE', 'STARTING', 'LIVE'], {
        description:
          'The current status of this streaming session. This can be used by clients to show session status indicator and/or notification.',
        default: undefined,
      }),
    ),
    trainingEnabled: t.Optional(
      t.Boolean({
        description: 'When true, this recording may be used for training new transcription models.',
      }),
    ),
    viewerAccessPolicy: t.Optional(
      t.UnionEnum(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC'], {
        description:
          'The policy that controls who can view the broadcast. This setting applies for broadcast session.',
        default: undefined,
      }),
    ),
    viewerStats: t.Optional(StreamViewerStatsSchema),
  },
  { description: 'Information about a streaming session in conference.' },
)

export const TranscriptionSessionInfoSchema = t.Object(
  {
    sessionStateInfo: t.Optional(SessionStateInfoSchema),
    transcriptionSessionId: t.Optional(
      t.String({ description: 'A unique server-generated ID for the transcription session.' }),
    ),
  },
  { description: 'Information about a transcription session.' },
)

export const YouTubeBroadcastStatsSchema = t.Object(
  {
    estimatedViewerCount: t.Optional(
      t.String({ description: 'Estimated concurrent viewer count.' }),
    ),
  },
  { description: 'Statistics of the YouTube broadcast session.' },
)

export const YouTubeLiveBroadcastEventSchema = t.Object(
  {
    brandAccountGaiaId: t.Optional(
      t.String({
        description:
          'Input only. If the channel_id is for a YouTube Channel owned by a Brand Account, client is required to populate this field with the obfuscated gaia id of the Brand account when starting the broadcast.',
      }),
    ),
    broadcastId: t.Optional(
      t.String({
        description:
          'Input only. The broadcast id, used to control the lifecycle of the event on YouTube',
      }),
    ),
    channelId: t.Optional(
      t.String({ description: 'YouTube Channel associated with the broadcast.' }),
    ),
    viewUrl: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A URL that can be used to watch the meeting broadcast. Will be populated by the backend.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about the broadcast to YouTube.' },
)

export const YouTubeBroadcastSessionInfoSchema = t.Object(
  {
    broadcastStats: t.Optional(YouTubeBroadcastStatsSchema),
    sessionStateInfo: t.Optional(SessionStateInfoSchema),
    youTubeBroadcastSessionId: t.Optional(
      t.String({ description: 'A unique server-generated ID for the broadcast session.' }),
    ),
    youTubeLiveBroadcastEvent: t.Optional(YouTubeLiveBroadcastEventSchema),
  },
  { description: 'Information about a YouTube broadcast session.' },
)

export const CallInfoSchema = t.Object(
  {
    abuseReportingConfig: t.Optional(AbuseReportingConfigSchema),
    artifactOwner: t.ReadonlyOptional(UserDisplayInfoSchema),
    attachedDocuments: t.ReadonlyOptional(
      t.Array(DocumentInfoSchema, {
        description: 'Output only. Documents attached to an ongoing conference.',
        readOnly: true,
      }),
    ),
    availableAccessTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ACCESS_TYPE_UNSPECIFIED',
            'ACCESS_TYPE_OPEN',
            'ACCESS_TYPE_TRUSTED',
            'ACCESS_TYPE_RESTRICTED',
            'ACCESS_TYPE_CLOSED',
          ],
          { default: undefined },
        ),
        { description: 'List of available access types of the conference.' },
      ),
    ),
    availableReactions: t.ReadonlyOptional(
      t.Array(ReactionInfoSchema, {
        description:
          'Output only. The set of reactions that clients are allowed to send and can expect to receive. Note that a device in the conference should have the MAY_SEND_REACTIONS privilege to be able to send reactions.',
        readOnly: true,
      }),
    ),
    broadcastSessionInfo: t.Optional(BroadcastSessionInfoSchema),
    calendarEventId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The calendar event ID of a Google Calendar event that the meeting space is associated with. If the meeting space is not associated with an event in Google Calendar, this field is empty. For recurring events, it refers to the recurring instance associated with the current call, as determined by the server.',
        readOnly: true,
      }),
    ),
    coActivity: t.Optional(CoActivitySchema),
    collaboration: t.Optional(CollaborationSchema),
    cseInfo: t.Optional(CseInfoSchema),
    maxJoinedDevices: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The maximum number of devices that may be in the joined state simultaneously in this conference. This can be used by clients to guess whether it will be possible to join, but the only way to know is to try to join. It can also be used to inform users about the limit that is in effect. This limit is normally set when the conference is created and not changed during the lifetime of the conference. But there are some cases where it may change, so clients should be aware that the information may be stale.',
        readOnly: true,
      }),
    ),
    organizationName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The name or description of the organization or domain that the organizer belongs to. The expected use of this in clients is to present messages like "John Doe (outside of Google.com) is trying to join this call", where "Google.com" is the organization name. The field will be empty if the organization name could not be determined, possibly because of a backend error.',
        readOnly: true,
      }),
    ),
    paygateInfo: t.Optional(PaygateInfoSchema),
    presenter: t.Optional(PresenterSchema),
    recordingInfo: t.Optional(RecordingInfoSchema),
    recordingSessionInfo: t.Optional(RecordingSessionInfoSchema),
    settings: t.Optional(CallSettingsSchema),
    streamingSessions: t.ReadonlyOptional(
      t.Array(StreamingSessionInfoSchema, {
        description:
          "Output only. Info about streaming sessions (recording or broadcast) for this conference. This should contain all active sessions. Currently, it's guaranteed to have at most one recording and at most one broadcast (at most two sessions in total). For each application type (recording or broadcast), latest inactive session is included if there's no active one.",
        readOnly: true,
      }),
    ),
    transcriptionSessionInfo: t.Optional(TranscriptionSessionInfoSchema),
    viewerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of devices viewing the conference - MeetingDevices that are in VIEWER role and JOINED state in the conference.',
      }),
    ),
    youTubeBroadcastSessionInfos: t.Optional(
      t.Array(YouTubeBroadcastSessionInfoSchema, {
        description:
          'Information about active YouTube broadcast sessions in the ongoing conference.',
      }),
    ),
  },
  {
    description:
      'Contains information regarding an ongoing conference (aka call) for a meeting space.',
  },
)

export const GatewayAccessSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether third-party gateway accesses are enabled for this meeting space. If enabled, the actual access code can be retrieved by calling the GetGatewayAccess RPC method.',
      }),
    ),
  },
  { description: 'Details on the third-party interoperability settings for the meeting space.' },
)

export const GatewaySipAccessSchema = t.Object(
  {
    sipAccessCode: t.Optional(
      t.String({
        description:
          'Permanent numeric code for manual entry on specially configured devices, currently the same as the PSTN "Universal pin".',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'The SIP URI the conference can be reached through. The string is on one of the formats: "sip:@" "sips:@" where currently is the 13-digit universal pin (with the future option to support using a Meet meeting code as well), and is a valid address to be resolved using a DNS SRV lookup, or a dotted quad.',
      }),
    ),
  },
  { description: 'Details how to join the conference via a SIP gateway.' },
)

export const PhoneAccessSchema = t.Object(
  {
    formattedPhoneNumber: t.Optional(
      t.String({
        description:
          "The phone number to dial for this meeting space in INTERNATIONAL format. Full phone number with a leading '+' character and whitespace separations.",
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP 47/LDML language code for the language associated with this phone access. To be parsed by the i18n LanguageCode utility. Examples: "es-419" for Latin American Spanish, "fr-CA" for Canadian French.',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          "The phone number to dial for this meeting space in E.164 format. Full phone number with a leading '+' character.",
      }),
    ),
    pin: t.Optional(
      t.String({
        description:
          'The PIN that users must enter after dialing the given number. The PIN consists of only decimal digits and the length may vary.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'The CLDR/ISO 3166 region code for the country associated with this phone access. To be parsed by the i18n RegionCode utility. Example: "SE" for Sweden.',
      }),
    ),
  },
  {
    description:
      'Phone access contains information required to dial into a conference using a regional phone number and a PIN that is specific to that phone number.',
  },
)

export const SettingsSchema = t.Object(
  {
    accessLock: t.Optional(
      t.Boolean({
        description:
          'The access lock of the meeting space that lets hosts control who can join the meeting.',
      }),
    ),
    accessType: t.Optional(
      t.UnionEnum(
        [
          'ACCESS_TYPE_UNSPECIFIED',
          'ACCESS_TYPE_OPEN',
          'ACCESS_TYPE_TRUSTED',
          'ACCESS_TYPE_RESTRICTED',
          'ACCESS_TYPE_CLOSED',
        ],
        { description: 'The access type of the meeting space.', default: undefined },
      ),
    ),
    allowJoiningBeforeHost: t.Optional(
      t.Boolean({
        description: 'Whether users can join before host in the conferences of this meeting space.',
      }),
    ),
    attendanceReportEnabled: t.Optional(
      t.Boolean({ description: 'Whether attendance report is enabled for the meeting space.' }),
    ),
    chatLock: t.Optional(
      t.Boolean({
        description:
          'The chat lock of the meeting space that lets owner control whether the participants can send chat messages.',
      }),
    ),
    cohostArtifactSharingEnabled: t.Optional(
      t.Boolean({ description: 'Whether meeting artifacts will be shared with cohosts.' }),
    ),
    cseEnabled: t.Optional(
      t.Boolean({
        description: 'Whether Client-side Encryption is enabled for the meeting space.',
      }),
    ),
    defaultAsViewer: t.Optional(
      t.Boolean({ description: 'Whether the default role is viewer or not.' }),
    ),
    moderationEnabled: t.Optional(
      t.Boolean({ description: 'Indicates whether the meeting space is moderated.' }),
    ),
    presentLock: t.Optional(
      t.Boolean({
        description:
          'The present lock of the meeting space that lets owner control whether the participants can present their screen.',
      }),
    ),
    reactionsLock: t.Optional(
      t.Boolean({
        description:
          'The reactions lock of the meeting space that lets owner control whether the participants can send reactions.',
      }),
    ),
  },
  {
    description:
      'Settings of a meeting space that can be edited by users with corresponding manage privilege. These settings are always populated in responses.',
  },
)

export const UniversalPhoneAccessSchema = t.Object(
  {
    pin: t.Optional(
      t.String({
        description:
          'The PIN that users must enter after dialing a universal number. The pin consists of only decimal digits and the length may vary, though it generally is longer than a PhoneAccess.pin.',
      }),
    ),
    pstnInfoUrl: t.Optional(
      t.String({
        description:
          'This field has the same contents as the MeetingSpace.more_join_url field, and is included for compatibility reasons. Clients should use the other field instead. This field is deprecated and will be removed.',
      }),
    ),
  },
  {
    description:
      'Universal phone access contains information required to dial into a conference using one of a static list of phone numbers and a universal PIN. The phone number list is distributed separately.',
  },
)

export const MeetingSpaceSchema = t.Object(
  {
    acceptedNumberClass: t.Optional(
      t.Array(
        t.UnionEnum(['NUMBER_CLASS_UNSPECIFIED', 'LOW_COST', 'HIGH_COST', 'LEGACY'], {
          default: undefined,
        }),
        {
          description:
            'Which number classes are accepted by this meeting at the moment? When there is no ongoing conference, this field may change independent of the version number of the MeetingSpace. When a conference starts, this field will be locked to the value at that time, and then will be unlocked again at the end of the conference.',
        },
      ),
    ),
    broadcastAccess: t.Optional(BroadcastAccessSchema),
    callInfo: t.Optional(CallInfoSchema),
    gatewayAccess: t.Optional(GatewayAccessSchema),
    gatewaySipAccess: t.Optional(
      t.Array(GatewaySipAccessSchema, {
        description: 'The SIP based access methods that can be used to join the conference.',
      }),
    ),
    meetingAlias: t.Optional(
      t.String({
        description:
          'An optional alias for the meeting space. The alias can in some cases be resolved to the meeting space, similar to the meeting code. The limitation is that the user needs to be in the same meeting domain as the meeting space.',
      }),
    ),
    meetingCode: t.Optional(
      t.String({
        description:
          'A meeting code is a globally unique code which points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      }),
    ),
    meetingSpaceId: t.Optional(
      t.String({
        description:
          'A unique server-generated ID for the meeting space. This is the resource name of the meeting space resource and has the form `spaces/`, where is a sequence of characters in the [base64url set](https://tools.ietf.org/html/rfc4648#section-5), without any `=` characters.',
      }),
    ),
    meetingUrl: t.Optional(
      t.String({ description: 'A URL to identify and access the meeting space. Output only.' }),
    ),
    moreJoinUrl: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A URL that clients (e.g. Calendar) can use to show the web page with all join methods available for this meeting space. This link is also used in iOS universal links and Android intents, used for opening the "More ways to join" view in the Meet mobile apps. Example: https://tel.meet/mee-ting-cod?pin=1234567891011 Here, "pin" is the universal phone PIN. We include it explicitly to better support the offline case on the mobile. This is set when the meeting space has either a universal PIN or an interop PIN and clients who can show a "more ways to join" button should show it whenever this field is set.',
        readOnly: true,
      }),
    ),
    phoneAccess: t.Optional(
      t.Array(PhoneAccessSchema, {
        description: 'All regional phone access methods for this meeting space. Can be empty.',
      }),
    ),
    settings: t.Optional(SettingsSchema),
    universalPhoneAccess: t.Optional(UniversalPhoneAccessSchema),
  },
  {
    description:
      ' A meeting space is a persistent object that is the context for one or more calls. The meeting space is what makes users find each other when they want to meet and to find shared resources. With two exceptions, all the fields in the meeting space resource are visible publicly to any client, even anonymous users. The exceptions are that * The call_info field is only visible to clients that have a device (as indicated by the meeting token) in the JOINED or HIDDEN state. * The meeting_alias field will only be set for users who are in the same domain as the meeting space. The meeting space resource (outside call_info) should only contain information necessary to join a call in the meeting space, and not any other metadata about the meeting space, such as what organization it belongs to or things related to ongoing calls.',
  },
)

export const VideoCallMetadataSchema = t.Object({
  meetingSpace: t.Optional(MeetingSpaceSchema),
  shouldNotRender: t.Optional(
    t.Boolean({
      description:
        'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
    }),
  ),
  wasCreatedInCurrentGroup: t.Optional(
    t.Boolean({
      description: 'Whether this meeting space was created via Dynamite in this Dynamite group.',
    }),
  ),
})

export const YoutubeMetadataSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'YouTube resource ID of the artifact.' })),
    shouldNotRender: t.Optional(
      t.Boolean({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      }),
    ),
    startTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'YouTube query parameter for timestamp. YouTube specific flag that allows users to embed time token when sharing a link. This property contains parsed time token in seconds.',
      }),
    ),
  },
  { description: 'Annotation metadata for YouTube artifact.' },
)

export const AnnotationSchema = t.Object(
  {
    babelPlaceholderMetadata: t.Optional(BabelPlaceholderMetadataSchema),
    cardCapabilityMetadata: t.Optional(CardCapabilityMetadataSchema),
    chipRenderType: t.Optional(
      t.UnionEnum(
        ['CHIP_RENDER_TYPE_UNSPECIFIED', 'RENDER', 'RENDER_IF_POSSIBLE', 'DO_NOT_RENDER'],
        {
          description:
            'Whether the annotation should be rendered as a preview chip. If this is missing or unspecified, fallback to should_not_render on the metadata.',
          default: undefined,
        },
      ),
    ),
    componentSearchInfo: t.Optional(AppsDynamiteSharedMessageComponentSearchInfoSchema),
    consentedAppUnfurlMetadata: t.Optional(ConsentedAppUnfurlMetadataSchema),
    customEmojiMetadata: t.Optional(CustomEmojiMetadataSchema),
    dataLossPreventionMetadata: t.Optional(DataLossPreventionMetadataSchema),
    driveMetadata: t.Optional(DriveMetadataSchema),
    formatMetadata: t.Optional(FormatMetadataSchema),
    groupRetentionSettingsUpdated: t.Optional(GroupRetentionSettingsUpdatedMetaDataSchema),
    gsuiteIntegrationMetadata: t.Optional(GsuiteIntegrationMetadataSchema),
    incomingWebhookChangedMetadata: t.Optional(IncomingWebhookChangedMetadataSchema),
    inlineRenderFormat: t.Optional(
      t.UnionEnum(['INLINE_RENDER_FORMAT_UNSPECIFIED', 'SMART_CHIP'], {
        description: 'The inline render format of this annotation. go/drive-smart-chips-chat-v2.',
        default: undefined,
      }),
    ),
    integrationConfigUpdated: t.Optional(IntegrationConfigUpdatedMetadataSchema),
    interactionData: t.Optional(InteractionDataSchema),
    length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Length of the text_body substring beginning from start_index the Annotation corresponds to.',
      }),
    ),
    localId: t.Optional(
      t.String({
        description:
          "* A client-assigned ID for this annotation. This is helpful in matching the back-filled annotations to the original annotations on client side, without having to re-parse the message. There is no guarantee an annotation has a local_id, it's a purely client used and controlled field with no guarantee of uniqueness.",
      }),
    ),
    membershipChanged: t.Optional(MembershipChangedMetadataSchema),
    readReceiptsSettingsMetadata: t.Optional(ReadReceiptsSettingsUpdatedMetadataSchema),
    requiredMessageFeaturesMetadata: t.Optional(RequiredMessageFeaturesMetadataSchema),
    roomUpdated: t.Optional(RoomUpdatedMetadataSchema),
    serverInvalidated: t.Optional(
      t.Boolean({
        description:
          'Whether or not the annotation is invalidated by the server. Example of situations for invalidation include: when the URL is malformed, or when Drive item ID is rejected by Drive Service.',
      }),
    ),
    slashCommandMetadata: t.Optional(SlashCommandMetadataSchema),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Start index (0-indexed) of the Message text the Annotation corresponds to, inclusive.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of the Annotation.', default: undefined },
      ),
    ),
    uniqueId: t.Optional(
      t.String({
        description:
          '* A unique server-assigned ID for this annotation. This is helpful in matching annotation objects when fetched from service. All uploads should have a unique_id after the message they are attached to is successfully sent. Url annotations that originally were uploads (i.e. policy violations) will have a unique_id after the message they are attached to is successfully sent. No other url annotations should have a unique_id. All drive annotations should have a unique_id after the message they are attached to is successfully sent.',
      }),
    ),
    uploadMetadata: t.Optional(UploadMetadataSchema),
    urlMetadata: t.Optional(UrlMetadataSchema),
    userMentionMetadata: t.Optional(UserMentionMetadataSchema),
    videoCallMetadata: t.Optional(VideoCallMetadataSchema),
    youtubeMetadata: t.Optional(YoutubeMetadataSchema),
  },
  {
    description:
      'NOTE WHEN ADDING NEW PROTO FIELDS: Be sure to add datapol annotations to new fields with potential PII, so they get scrubbed when logging protos for errors. NEXT TAG: 32',
  },
)

export const AppsDynamiteSharedAppProfileSchema = t.Object(
  {
    avatarEmoji: t.Optional(t.String({ description: 'Displayed user avatar emoji.' })),
    avatarUrl: t.Optional(t.String({ description: 'Displayed user avatar url.' })),
    name: t.Optional(t.String({ description: 'Displayed user name.' })),
  },
  { description: 'Optional field for apps overriding display info' },
)

export const AppsDynamiteSharedEmojiSchema = t.Object({
  customEmoji: t.Optional(AppsDynamiteSharedCustomEmojiSchema),
  unicode: t.Optional(t.String({ description: 'A basic emoji represented by a unicode string.' })),
})

export const AppsDynamiteSharedAvatarInfoSchema = t.Object({
  emoji: t.Optional(AppsDynamiteSharedEmojiSchema),
})

export const AppsDynamiteSharedCardClickSuggestionSchema = t.Object(
  {
    actionId: t.Optional(
      t.String({
        description:
          'Identify the button/action that created the suggestion. A simple example would be a card button within the stream, or the id which can identify a specific suggestion.',
      }),
    ),
    suggestionMessageId: t.Optional(MessageIdSchema),
  },
  { description: 'Card click which identifies one suggestion provided by the app/bot.' },
)

export const AppsDynamiteSharedContentReportTypeSchema = t.Object(
  {
    systemViolation: t.Optional(
      t.UnionEnum(
        [
          'VIOLATION_UNSPECIFIED',
          'HARASSMENT',
          'DISCRIMINATION',
          'EXPLICIT_CONTENT',
          'SPAM',
          'CONFIDENTIAL_INFORMATION',
          'SENSITIVE_INFORMATION',
          'FRAUD',
          'MALWARE',
          'ILLEGAL_ACTIVITIES',
          'OTHER',
        ],
        {
          description:
            'Required. Google-defined system violation, covering the most common violations.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Denotes a type of content report a user can send.' },
)

export const AppsDynamiteSharedTasksMessageIntegrationPayloadSchema = t.Object(
  {},
  {
    description:
      'A payload containing Tasks metadata for rendering a live card. Currently not used by the Tasks integration.',
  },
)

export const AppsDynamiteSharedMessageIntegrationPayloadSchema = t.Object(
  {
    projectNumber: t.Optional(
      t.String({ description: 'Pantheon project number used to identify the calling app.' }),
    ),
    tasksMessageIntegrationPayload: t.Optional(
      AppsDynamiteSharedTasksMessageIntegrationPayloadSchema,
    ),
    type: t.Optional(
      t.UnionEnum(['PAYLOAD_TYPE_UNSPECIFIED', 'TASKS'], {
        description:
          "An enum indicating which 1P application's payload this is. This field is required to add 1P payload.",
        default: undefined,
      }),
    ),
  },
  {
    description: 'The payload(restricted to 1P applications) to be stored with a specific message.',
  },
)

export const AppsDynamiteSharedOriginAppSuggestionSchema = t.Object(
  {
    appId: t.Optional(AppIdSchema),
    cardClickSuggestion: t.Optional(AppsDynamiteSharedCardClickSuggestionSchema),
  },
  { description: 'Stores the suggestion provided by apps/bots.' },
)

export const AppsDynamiteSharedReactionSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of users who have reacted.',
    }),
  ),
  createTimestamp: t.Optional(
    t.String({ description: 'When the first emoji of this type was added.' }),
  ),
  currentUserParticipated: t.Optional(
    t.Boolean({
      description:
        'Whether the current user reacted using this emoji. Note: Unlike most properties of messages, this is different per-user.',
    }),
  ),
  emoji: t.Optional(AppsDynamiteSharedEmojiSchema),
})

export const AppsDynamiteSharedSpaceInfoSchema = t.Object(
  {
    avatarInfo: t.Optional(AppsDynamiteSharedAvatarInfoSchema),
    avatarUrl: t.Optional(t.String()),
    description: t.Optional(t.String()),
    groupId: t.Optional(GroupIdSchema),
    inviterEmail: t.Optional(
      t.String({
        description:
          'The email address of the user that invited the calling user to the room, if available. This field will only be populated for direct invites, it will be empty if the user was indirectly invited to the group.',
      }),
    ),
    isExternal: t.Optional(
      t.Boolean({ description: 'Whether this is a space that enables guest access' }),
    ),
    name: t.Optional(t.String()),
    numMembers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Deprecated. Use segmented_membership_counts instead which also includes other counts such as rosters.',
      }),
    ),
    segmentedMembershipCounts: t.Optional(AppsDynamiteSharedSegmentedMembershipCountsSchema),
    userMembershipState: t.Optional(
      t.UnionEnum(
        [
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ],
        { description: "searching user's membership state in this space", default: undefined },
      ),
    ),
  },
  { description: 'Defines the representation of a single matching space.' },
)

export const AppsDynamiteStorageActionActionParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The name of the parameter for the action script.' })),
    value: t.Optional(t.String({ description: 'The value of the parameter.' })),
  },
  {
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  },
)

export const AppsDynamiteStorageActionSchema = t.Object(
  {
    function: t.Optional(
      t.String({
        description:
          'Apps Script function to invoke when the containing element is clicked/activated.',
      }),
    ),
    interaction: t.Optional(
      t.UnionEnum(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG'], { default: undefined }),
    ),
    loadIndicator: t.Optional(t.UnionEnum(['SPINNER', 'NONE'], { default: undefined })),
    parameters: t.Optional(
      t.Array(AppsDynamiteStorageActionActionParameterSchema, {
        description: 'List of action parameters.',
      }),
    ),
    persistValues: t.Optional(
      t.Boolean({
        description:
          'Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. When using [LoadIndicator.NONE](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for actions, `persist_values` = `true`is recommended, as it ensures that any changes made by the user after form or on change actions are sent to the server are not overwritten by the response. If `false`, the form values are cleared when the action is triggered. When `persist_values` is set to `false`, it is strongly recommended that the card use [LoadIndicator.SPINNER](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for all actions, as this locks the UI to ensure no changes are made by the user while the action is being processed.',
      }),
    ),
  },
  {
    description:
      'An action that describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  },
)

export const ColorSchema = t.Object(
  {
    alpha: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export const AppsDynamiteStorageBorderStyleSchema = t.Object(
  {
    cornerRadius: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The corner radius for the border.',
      }),
    ),
    strokeColor: t.Optional(ColorSchema),
    type: t.Optional(
      t.UnionEnum(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE'], {
        description: 'The border type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the complete border style applied to widgets.' },
)

export const AppsDynamiteStorageMaterialIconSchema = t.Object(
  {
    fill: t.Optional(
      t.Boolean({
        description:
          'Whether it renders a filled icon. Default value is false. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
    grade: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol. Choose from {-25, 0, 200}. If absent, default value is 0. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The icon name defined in the [Google Material Icon](https://fonts.google.com/icons) in snake_case. e.g. "check_box". Any invalid name will be trimmed as empty string result in the icon falied to render.',
      }),
    ),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The stroke weight of the icon. Choose from {100, 200, 300, 400, 500, 600, 700}. If absent, default value is 400. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
  },
  {
    description:
      'A [Google Font Icon](https://fonts.google.com/icons), which includes over 2500+ options. For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048) with customized weight and grade, write { "name": "check_box", "fill": true, "weight": 300, "grade": -25 }',
  },
)

export const AppsDynamiteStorageIconSchema = t.Object({
  altText: t.Optional(
    t.String({
      description:
        "The description of the icon, used for accessibility. The default value is provided if you don't specify one.",
    }),
  ),
  iconUrl: t.Optional(t.String({ description: 'The icon specified by a URL.' })),
  imageType: t.Optional(
    t.UnionEnum(['SQUARE', 'CIRCLE'], {
      description:
        'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a standard icon.',
      default: undefined,
    }),
  ),
  knownIcon: t.Optional(
    t.String({ description: 'The icon specified by the string name of a list of known icons' }),
  ),
  materialIcon: t.Optional(AppsDynamiteStorageMaterialIconSchema),
})

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema =
  t.Object({
    iconUrl: t.Optional(t.String({ description: "Link to the resource's icon." })),
    mimeType: t.Optional(t.String({ description: 'MIME type of the content in resource_url.' })),
    resourceUrl: t.Optional(t.String()),
    title: t.Optional(t.String({ description: 'Title of the attachment.' })),
  })

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema =
  t.Object({
    addonAttachments: t.Optional(
      t.Array(
        AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema,
      ),
    ),
  })

export const AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema =
  t.Object({
    addAttendeeEmails: t.Optional(
      t.Array(t.String(), {
        description: 'A list of attendees to add to the Google Calendar event.',
      }),
    ),
  })

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema =
  t.Object(
    {
      accessCode: t.Optional(
        t.String({
          description: 'An access code for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      features: t.Optional(
        t.Array(t.UnionEnum(['UNKNOWN_FEATURE', 'TOLL', 'TOLL_FREE'], { default: undefined }), {
          description:
            'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features.',
        }),
      ),
      label: t.Optional(
        t.String({
          description:
            'The label of the entry point to display to the user. Maximum 512 characters long.',
        }),
      ),
      meetingCode: t.Optional(
        t.String({
          description: 'A meeting code for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      passcode: t.Optional(
        t.String({
          description: 'A passcode for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      password: t.Optional(
        t.String({
          description: 'A password for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      pin: t.Optional(
        t.String({
          description: 'A PIN for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      regionCode: t.Optional(
        t.String({
          description:
            'The CLDR/ISO 3166 region code for the country associated with this entry point. Applicable only to `Type.PHONE`.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['UNKNOWN', 'VIDEO', 'PHONE', 'MORE', 'SIP'], {
          description: 'The type of the entry point. Required.',
          default: undefined,
        }),
      ),
      uri: t.Optional(
        t.String({
          description:
            'A URI for joining the conference. Supports tel: and http(s): and should be at most 1300 characters long. Required.',
        }),
      ),
    },
    { description: 'A way to join the conference.' },
  )

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema =
  t.Object(
    {
      authenticationUrl: t.Optional(
        t.String({
          description:
            'If the error type is `AUTHENTICATION`, the add-on can provide a URL allowing users to log in. Maximum 1300 characters long.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          [
            'UNKNOWN',
            'AUTHENTICATION',
            'TEMPORARY',
            'PERMANENT',
            'PERMISSION_DENIED',
            'CONFERENCE_SOLUTION_FORBIDDEN',
          ],
          { description: 'The type of error. Required.', default: undefined },
        ),
      ),
    },
    { description: 'Represents an error that occurred during conference creation.' },
  )

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema =
  t.Object(
    {
      key: t.Optional(
        t.String({
          description: 'The key of the parameter. Maximum 50 characters long. Required.',
        }),
      ),
      value: t.Optional(
        t.String({
          description: 'The value of the parameter. Maximum 1024 characters long. Required.',
        }),
      ),
    },
    {
      description:
        "Solution-specific parameters that are persisted with the event data and, if an update or delete is needed, are passed to the add-on. For example: `[{key: 'sessionKey', value: '123'}, {key: 'meetingId', value: '456'}]`",
    },
  )

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema = t.Object(
  {
    conferenceId: t.Optional(
      t.String({
        description: 'Unique identifier for this conference data. Maximum 512 characters long.',
      }),
    ),
    conferenceSolutionId: t.Optional(
      t.String({
        description:
          "An identifier of the conferencing solution. Must match a value from the deployment's `calendar.conferenceSolution.id` field.",
      }),
    ),
    entryPoints: t.Optional(
      t.Array(
        AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema,
        { description: 'Entry points to the conference. Maximum 300 entry points are allowed.' },
      ),
    ),
    error: t.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema,
    ),
    note: t.Optional(
      t.String({
        description:
          'Additional notes (such as instructions from the administrator, legal notices) to display to the user. Can contain HTML. Max length 2048 characters.',
      }),
    ),
    parameters: t.Optional(
      t.Array(AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema, {
        description: 'Additional add-on parameters. Maximum 300 parameters are allowed.',
      }),
    ),
  },
  { description: 'Markup that defines conference data associated to a Google Calendar event.' },
)

export const AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema =
  t.Object({
    conferenceData: t.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema,
    ),
  })

export const CalendarClientActionMarkupSchema = t.Object({
  addAttachmentsActionMarkup: t.Optional(
    AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema,
  ),
  editAttendeesActionMarkup: t.Optional(
    AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema,
  ),
  editConferenceDataActionMarkup: t.Optional(
    AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema,
  ),
})

export const ChatClientActionMarkupSchema = t.Object(
  {},
  { description: 'Actions handled by Chat Clients.' },
)

export const RequestFileScopeSchema = t.Object({ itemId: t.Optional(t.String()) })

export const DriveClientActionMarkupSchema = t.Object({
  requestFileScope: t.Optional(RequestFileScopeSchema),
})

export const RequestFileScopeForActiveDocumentSchema = t.Object({})

export const EditorClientActionMarkupSchema = t.Object({
  requestFileScopeForActiveDocument: t.Optional(RequestFileScopeForActiveDocumentSchema),
})

export const OpenCreatedDraftActionMarkupSchema = t.Object({
  draftId: t.Optional(
    t.String({ description: 'The ID of the newly created draft in the form "r123".' }),
  ),
  draftStorageId: t.Optional(
    t.String({
      description: 'The server storage ID in hex format, for example,"15e9fa622ce1029d".',
    }),
  ),
  draftThreadId: t.Optional(
    t.String({
      description:
        'The ID of the thread containing the newly created draft, for example, "15e9fa622ce1029d".',
    }),
  ),
  draftThreadServerPermId: t.Optional(
    t.String({
      description:
        "The server permanent ID for the draft's thread. This field isn't set anywhere, and it's ignored when processing OpenCreatedDraftActionMarkup. Supply and use draftThreadStorageId instead.",
    }),
  ),
})

export const TaskActionMarkupSchema = t.Object({ reloadTasks: t.Optional(t.Boolean()) })

export const RecipientSchema = t.Object({ email: t.Optional(t.String()) })

export const UpdateBccRecipientsSchema = t.Object({
  bccRecipients: t.Optional(t.Array(RecipientSchema)),
})

export const InsertContentSchema = t.Object({
  content: t.Optional(t.String({ description: 'The content to be inserted.' })),
  contentType: t.Optional(
    t.UnionEnum(['UNSPECIFIED_CONTENT_TYPE', 'TEXT', 'MUTABLE_HTML', 'IMMUTABLE_HTML'], {
      description: 'The type of inserted content.',
      default: undefined,
    }),
  ),
  mimeType: t.Optional(
    t.UnionEnum(['UNSPECIFIED_EMAIL_MIME_TYPE', 'PLAIN_TEXT', 'HTML'], { default: undefined }),
  ),
})

export const UpdateBodySchema = t.Object({
  insertContents: t.Optional(
    t.Array(InsertContentSchema, {
      description:
        'A repeated field that contains a series of content to insert into the draft that the user is currently editing. The content can contain HTML content or plain text content.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      ['UNSPECIFIED_ACTION_TYPE', 'IN_PLACE_INSERT', 'INSERT_AT_START', 'INSERT_AT_END', 'REPLACE'],
      { default: undefined },
    ),
  ),
})

export const UpdateCcRecipientsSchema = t.Object({
  ccRecipients: t.Optional(t.Array(RecipientSchema)),
})

export const UpdateSubjectSchema = t.Object({ subject: t.Optional(t.String()) })

export const UpdateToRecipientsSchema = t.Object({
  toRecipients: t.Optional(t.Array(RecipientSchema)),
})

export const UpdateDraftActionMarkupSchema = t.Object({
  updateBccRecipients: t.Optional(UpdateBccRecipientsSchema),
  updateBody: t.Optional(UpdateBodySchema),
  updateCcRecipients: t.Optional(UpdateCcRecipientsSchema),
  updateSubject: t.Optional(UpdateSubjectSchema),
  updateToRecipients: t.Optional(UpdateToRecipientsSchema),
})

export const GmailClientActionMarkupSchema = t.Object({
  addonComposeUiActionMarkup: t.Optional(AddonComposeUiActionMarkupSchema),
  openCreatedDraftActionMarkup: t.Optional(OpenCreatedDraftActionMarkupSchema),
  taskAction: t.Optional(TaskActionMarkupSchema),
  updateDraftActionMarkup: t.Optional(UpdateDraftActionMarkupSchema),
})

export const CustomFunctionReturnValueMarkupSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({ description: 'The error message to show to the user if something went wrong.' }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'The result of a user running a custom function.' },
)

export const SheetsClientActionMarkupSchema = t.Object({
  customFunctionReturnValueMarkup: t.Optional(CustomFunctionReturnValueMarkupSchema),
})

export const HostAppActionMarkupSchema = t.Object(
  {
    calendarAction: t.Optional(CalendarClientActionMarkupSchema),
    chatAction: t.Optional(ChatClientActionMarkupSchema),
    driveAction: t.Optional(DriveClientActionMarkupSchema),
    editorAction: t.Optional(EditorClientActionMarkupSchema),
    gmailAction: t.Optional(GmailClientActionMarkupSchema),
    sheetsAction: t.Optional(SheetsClientActionMarkupSchema),
  },
  { description: 'Actions handled by individual host apps.' },
)

export const AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'A key for the intent extra data.' })),
    value: t.Optional(t.String({ description: 'Value for the given extra data key.' })),
  },
  {
    description:
      'Extra data for an android intent. Valid keys are defined in the hosting app contract.',
  },
)

export const AppsDynamiteStorageOpenLinkAppUriIntentSchema = t.Object(
  {
    extraData: t.Optional(
      t.Array(AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema, {
        description:
          'A list of extra data for the android intent. For example, for a calendar event edit intent, the event title information can be passed as extra data.',
      }),
    ),
    intentAction: t.Optional(
      t.String({
        description:
          'An android intent action string for the {@link android.content.Intent} object. For example: for the view intent action type, a valid value will be android.content.Intent.ACTION_VIEW.',
      }),
    ),
  },
  { description: 'Android intent.' },
)

export const AppsDynamiteStorageOpenLinkAppUriSchema = t.Object(
  {
    androidIntent: t.Optional(AppsDynamiteStorageOpenLinkAppUriIntentSchema),
    companionUri: t.Optional(
      t.String({
        description:
          'A companion uri string to be opened in the chat companion window. on the web.',
      }),
    ),
    iosUri: t.Optional(
      t.String({ description: 'A uri string to be opened in the corresponding iOS hosting app.' }),
    ),
  },
  { description: 'Represents the platform specific uri/intent to open for each client.' },
)

export const AppsDynamiteStorageOpenLinkSchema = t.Object({
  appUri: t.Optional(AppsDynamiteStorageOpenLinkAppUriSchema),
  onClose: t.Optional(t.UnionEnum(['NOTHING', 'RELOAD'], { default: undefined })),
  openAs: t.Optional(t.UnionEnum(['FULL_SIZE', 'OVERLAY'], { default: undefined })),
  url: t.Optional(t.String({ description: 'The URL to open.' })),
})

export const AppsDynamiteStorageOnClickSchema = t.Object({
  action: t.Optional(AppsDynamiteStorageActionSchema),
  hostAppAction: t.Optional(HostAppActionMarkupSchema),
  openDynamicLinkAction: t.Optional(AppsDynamiteStorageActionSchema),
  openLink: t.Optional(AppsDynamiteStorageOpenLinkSchema),
})

export const AppsDynamiteStorageButtonSchema = t.Object(
  {
    altText: t.Optional(
      t.String({
        description:
          'The alternative text used for accessibility. Has no effect when an icon is set; use `icon.alt_text` instead.',
      }),
    ),
    color: t.Optional(ColorSchema),
    disabled: t.Optional(
      t.Boolean({
        description:
          "If true, the button is displayed in a disabled state and doesn't respond to user actions.",
      }),
    ),
    icon: t.Optional(AppsDynamiteStorageIconSchema),
    onClick: t.Optional(AppsDynamiteStorageOnClickSchema),
    text: t.Optional(t.String({ description: 'The text of the button.' })),
  },
  { description: 'A button. Can be a text button or an image button.' },
)

export const AppsDynamiteStorageButtonListSchema = t.Object(
  { buttons: t.Optional(t.Array(AppsDynamiteStorageButtonSchema)) },
  { description: 'A list of buttons layed out horizontally.' },
)

export const AppsDynamiteStorageCardCardActionSchema = t.Object(
  {
    actionLabel: t.Optional(
      t.String({ description: 'The label that displays as the action menu item.' }),
    ),
    onClick: t.Optional(AppsDynamiteStorageOnClickSchema),
  },
  {
    description:
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser.',
  },
)

export const AppsDynamiteStorageCardCardHeaderSchema = t.Object({
  imageAltText: t.Optional(
    t.String({
      description: 'The alternative text of this image which is used for accessibility.',
    }),
  ),
  imageType: t.Optional(
    t.UnionEnum(['SQUARE', 'CIRCLE'], { description: "The image's type.", default: undefined }),
  ),
  imageUrl: t.Optional(t.String({ description: 'The URL of the image in the card header.' })),
  subtitle: t.Optional(t.String({ description: 'The subtitle of the card header.' })),
  title: t.Optional(
    t.String({
      description:
        'The title of the card header. The title must be specified. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
    }),
  ),
})

export const AppsDynamiteStorageDateTimePickerSchema = t.Object(
  {
    label: t.Optional(
      t.String({ description: 'The label for the field that displays to the user.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of the text input that's used in formInput, and uniquely identifies this input.",
      }),
    ),
    onChangeAction: t.Optional(AppsDynamiteStorageActionSchema),
    timezoneOffsetDate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If not set, it uses the user's time zone setting on the client side.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'], {
        description: 'The type of the date/time picker.',
        default: undefined,
      }),
    ),
    valueMsEpoch: t.Optional(
      t.String({
        description:
          'The value to display as the default value before user input or previous user input. It is represented in milliseconds (Epoch time). For `DATE_AND_TIME` type, the full epoch value is used. For `DATE_ONLY` type, only date of the epoch time is used. For `TIME_ONLY` type, only time of the epoch time is used. For example, you can set epoch time to `3 * 60 * 60 * 1000` to represent 3am.',
      }),
    ),
  },
  { description: 'The widget that lets users to specify a date and time.' },
)

export const AppsDynamiteStorageDecoratedTextSwitchControlSchema = t.Object({
  controlType: t.Optional(
    t.UnionEnum(['SWITCH', 'CHECKBOX', 'CHECK_BOX'], {
      description: 'The control type, either switch or checkbox.',
      default: undefined,
    }),
  ),
  name: t.Optional(
    t.String({ description: "The name of the switch widget that's used in formInput." }),
  ),
  onChangeAction: t.Optional(AppsDynamiteStorageActionSchema),
  selected: t.Optional(t.Boolean({ description: 'If the switch is selected.' })),
  value: t.Optional(t.String({ description: 'The value is what is passed back in the callback.' })),
})

export const AppsDynamiteStorageDecoratedTextSchema = t.Object(
  {
    bottomLabel: t.Optional(
      t.String({ description: 'The formatted text label that shows below the main text.' }),
    ),
    button: t.Optional(AppsDynamiteStorageButtonSchema),
    endIcon: t.Optional(AppsDynamiteStorageIconSchema),
    icon: t.Optional(AppsDynamiteStorageIconSchema),
    onClick: t.Optional(AppsDynamiteStorageOnClickSchema),
    startIcon: t.Optional(AppsDynamiteStorageIconSchema),
    switchControl: t.Optional(AppsDynamiteStorageDecoratedTextSwitchControlSchema),
    text: t.Optional(
      t.String({
        description: 'Required. The main widget formatted text. See Text formatting for details.',
      }),
    ),
    topLabel: t.Optional(
      t.String({ description: 'The formatted text label that shows above the main text.' }),
    ),
    wrapText: t.Optional(
      t.Boolean({
        description:
          'The wrap text setting. If `true`, the text is wrapped and displayed in multiline. Otherwise, the text is truncated.',
      }),
    ),
  },
  {
    description:
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget or a button after the text.',
  },
)

export const AppsDynamiteStorageImageSchema = t.Object(
  {
    altText: t.Optional(
      t.String({ description: 'The alternative text of this image, used for accessibility.' }),
    ),
    imageUrl: t.Optional(t.String({ description: 'An image URL.' })),
    onClick: t.Optional(AppsDynamiteStorageOnClickSchema),
  },
  { description: 'An image that is specified by a URL and can have an onClick action.' },
)

export const AppsDynamiteStorageSelectionInputSelectionItemSchema = t.Object(
  {
    selected: t.Optional(
      t.Boolean({
        description:
          'If more than one item is selected for `RADIO_BUTTON` and `DROPDOWN`, the first selected item is treated as selected and the ones after are ignored.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The text to be displayed.' })),
    value: t.Optional(
      t.String({
        description:
          'The value associated with this item. The client should use this as a form input value.',
      }),
    ),
  },
  {
    description:
      'The item in the switch control. A radio button, at most one of the items is selected.',
  },
)

export const AppsDynamiteStorageSelectionInputSchema = t.Object(
  {
    items: t.Optional(t.Array(AppsDynamiteStorageSelectionInputSelectionItemSchema)),
    label: t.Optional(
      t.String({ description: 'The label displayed ahead of the switch control.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the text input which is used in formInput.' }),
    ),
    onChangeAction: t.Optional(AppsDynamiteStorageActionSchema),
    type: t.Optional(
      t.UnionEnum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT'], {
        default: undefined,
      }),
    ),
  },
  {
    description:
      'A widget that creates a UI item (for example, a drop-down list) with options for users to select.',
  },
)

export const AppsDynamiteStorageSuggestionsSuggestionItemSchema = t.Object(
  { text: t.Optional(t.String()) },
  { description: 'A suggestion item. Only supports text for now.' },
)

export const AppsDynamiteStorageSuggestionsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(AppsDynamiteStorageSuggestionsSuggestionItemSchema, {
        description: 'A list of suggestions items which will be used in are used in autocomplete.',
      }),
    ),
  },
  {
    description:
      'A container wrapping elements necessary for showing suggestion items used in text input autocomplete.',
  },
)

export const AppsDynamiteStorageTextInputSchema = t.Object(
  {
    autoCompleteAction: t.Optional(AppsDynamiteStorageActionSchema),
    hintText: t.Optional(t.String({ description: 'The hint text.' })),
    initialSuggestions: t.Optional(AppsDynamiteStorageSuggestionsSchema),
    label: t.Optional(
      t.String({ description: 'At least one of label and hintText must be specified.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the text input which is used in formInput.' }),
    ),
    onChangeAction: t.Optional(AppsDynamiteStorageActionSchema),
    type: t.Optional(
      t.UnionEnum(['SINGLE_LINE', 'MULTIPLE_LINE'], {
        description: 'The style of the text, for example, a single line or multiple lines.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.String({ description: 'The default value when there is no input from the user.' }),
    ),
  },
  {
    description:
      'A text input is a UI item where users can input text. A text input can also have an onChange action and suggestions.',
  },
)

export const AppsDynamiteStorageTextParagraphSchema = t.Object(
  { text: t.Optional(t.String({ description: "The text that's shown in the widget." })) },
  {
    description:
      'A paragraph of text that supports formatting. See [Text formatting](workspace/add-ons/concepts/widgets#text_formatting") for details.',
  },
)

export const AppsDynamiteStorageColumnsColumnWidgetsSchema = t.Object(
  {
    buttonList: t.Optional(AppsDynamiteStorageButtonListSchema),
    dateTimePicker: t.Optional(AppsDynamiteStorageDateTimePickerSchema),
    decoratedText: t.Optional(AppsDynamiteStorageDecoratedTextSchema),
    image: t.Optional(AppsDynamiteStorageImageSchema),
    selectionInput: t.Optional(AppsDynamiteStorageSelectionInputSchema),
    textInput: t.Optional(AppsDynamiteStorageTextInputSchema),
    textParagraph: t.Optional(AppsDynamiteStorageTextParagraphSchema),
  },
  { description: 'LINT.IfChange The `column` widget can contain these widgets.' },
)

export const AppsDynamiteStorageColumnsColumnSchema = t.Object(
  {
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
        description: 'The horizontal alignment of the column.',
        default: undefined,
      }),
    ),
    horizontalSizeStyle: t.Optional(
      t.UnionEnum(
        ['HORIZONTAL_SIZE_STYLE_UNSPECIFIED', 'FILL_AVAILABLE_SPACE', 'FILL_MINIMUM_SPACE'],
        {
          description: 'Specifies how the column content is sized horizontally.',
          default: undefined,
        },
      ),
    ),
    verticalAlignment: t.Optional(
      t.UnionEnum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM'], {
        description: 'The vertical alignment of the column.',
        default: undefined,
      }),
    ),
    widgets: t.Optional(
      t.Array(AppsDynamiteStorageColumnsColumnWidgetsSchema, {
        description:
          'LINT.ThenChange(//depot/google3/google/apps/card/v1/card.proto) Array of widgets included in the column.',
      }),
    ),
  },
  { description: 'Represents a Column that consists of widgets stacked vertically.' },
)

export const AppsDynamiteStorageColumnsSchema = t.Object(
  {
    columnItems: t.Optional(
      t.Array(AppsDynamiteStorageColumnsColumnSchema, {
        description: 'Each card supports up to 2 columns.',
      }),
    ),
    wrapStyle: t.Optional(
      t.UnionEnum(['WRAP_STYLE_UNSPECIFIED', 'NOWRAP', 'WRAP'], {
        description: 'Controls how the column resizes based on screen width.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a Columns widget that displays a single row of columns.' },
)

export const AppsDynamiteStorageDividerSchema = t.Object(
  {},
  { description: 'A divider that appears in between widgets.' },
)

export const AppsDynamiteStorageImageCropStyleSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['IMAGE_CROP_TYPE_UNSPECIFIED', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'],
        { description: 'The crop type.', default: undefined },
      ),
    ),
  },
  { description: 'Represents the crop style applied to an image.' },
)

export const AppsDynamiteStorageImageComponentSchema = t.Object({
  altText: t.Optional(t.String({ description: 'The accessibility label for the image.' })),
  borderStyle: t.Optional(AppsDynamiteStorageBorderStyleSchema),
  cropStyle: t.Optional(AppsDynamiteStorageImageCropStyleSchema),
  imageUri: t.Optional(t.String({ description: 'The image URL.' })),
})

export const AppsDynamiteStorageGridGridItemSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent Grid's onClick callback parameters.",
      }),
    ),
    image: t.Optional(AppsDynamiteStorageImageComponentSchema),
    layout: t.Optional(
      t.UnionEnum(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE'], {
        description: 'The layout to use for the grid item.',
        default: undefined,
      }),
    ),
    subtitle: t.Optional(t.String({ description: "The grid item's subtitle." })),
    textAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
        description: "The horizontal alignment of the grid item's text.",
        default: undefined,
      }),
    ),
    title: t.Optional(t.String({ description: "The grid item's title." })),
  },
  { description: 'Represents a single item in the grid layout.' },
)

export const AppsDynamiteStorageGridSchema = t.Object(
  {
    borderStyle: t.Optional(AppsDynamiteStorageBorderStyleSchema),
    columnCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      }),
    ),
    items: t.Optional(
      t.Array(AppsDynamiteStorageGridGridItemSchema, {
        description: 'The items to display in the grid.',
      }),
    ),
    onClick: t.Optional(AppsDynamiteStorageOnClickSchema),
    title: t.Optional(t.String({ description: 'The text that displays in the grid header.' })),
  },
  { description: 'Represents a Grid widget that displays items in a configurable grid layout.' },
)

export const AppsDynamiteStorageWidgetSchema = t.Object(
  {
    buttonList: t.Optional(AppsDynamiteStorageButtonListSchema),
    columns: t.Optional(AppsDynamiteStorageColumnsSchema),
    dateTimePicker: t.Optional(AppsDynamiteStorageDateTimePickerSchema),
    decoratedText: t.Optional(AppsDynamiteStorageDecoratedTextSchema),
    divider: t.Optional(AppsDynamiteStorageDividerSchema),
    grid: t.Optional(AppsDynamiteStorageGridSchema),
    horizontalAlignment: t.Optional(
      t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
        description: 'The horizontal alignment of this widget.',
        default: undefined,
      }),
    ),
    image: t.Optional(AppsDynamiteStorageImageSchema),
    selectionInput: t.Optional(AppsDynamiteStorageSelectionInputSchema),
    textInput: t.Optional(AppsDynamiteStorageTextInputSchema),
    textParagraph: t.Optional(AppsDynamiteStorageTextParagraphSchema),
  },
  { description: 'A widget is a UI element that presents texts, images, etc.' },
)

export const AppsDynamiteStorageCardSectionSchema = t.Object(
  {
    collapsible: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this section is collapsible. If a section is collapsible, the description must be given.',
      }),
    ),
    header: t.Optional(
      t.String({ description: 'The header of the section. Formatted text is supported.' }),
    ),
    uncollapsibleWidgetsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of uncollapsible widgets. For example, when a section contains five widgets and the `numUncollapsibleWidget` is set to `2`, the first two widgets are always shown and the last three are collapsed as default. The `numUncollapsibleWidget` is taken into account only when collapsible is set to `true`.',
      }),
    ),
    widgets: t.Optional(
      t.Array(AppsDynamiteStorageWidgetSchema, {
        description: 'A section must contain at least 1 widget.',
      }),
    ),
  },
  {
    description:
      'A section contains a collection of widgets that are rendered vertically in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties, for example, float.',
  },
)

export const AppsDynamiteStorageCardSchema = t.Object(
  {
    cardActions: t.Optional(
      t.Array(AppsDynamiteStorageCardCardActionSchema, {
        description:
          'The actions of this card. They are added to a card\'s generated toolbar menu. For example, the following JSON constructs a card action menu with Settings and Send Feedback options: ``` "card_actions": [ { "actionLabel": "Setting", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      }),
    ),
    header: t.Optional(AppsDynamiteStorageCardCardHeaderSchema),
    name: t.Optional(
      t.String({
        description:
          'Name of the card, which is used as a identifier for the card in card navigation.',
      }),
    ),
    sections: t.Optional(
      t.Array(AppsDynamiteStorageCardSectionSchema, {
        description: 'Sections are separated by a line divider.',
      }),
    ),
  },
  {
    description:
      'A card is a UI element that can contain UI widgets such as text and images. For more information, see Cards . For example, the following JSON creates a card that has a header with the name, position, icons, and link for a contact, followed by a section with contact information like email and phone number. ``` { "header": { "title": "Heba Salam", "subtitle": "Software Engineer", "imageStyle": "ImageStyle.AVATAR", "imageUrl": "https://example.com/heba_salam.png", "imageAltText": "Avatar for Heba Salam" }, "sections" : [ { "header": "Contact Info", "widgets": [ { "decorated_text": { "icon": { "knownIcon": "EMAIL" }, "content": "heba.salam@example.com" } }, { "decoratedText": { "icon": { "knownIcon": "PERSON" }, "content": "Online" } }, { "decoratedText": { "icon": { "knownIcon": "PHONE" }, "content": "+1 (555) 555-1234" } }, { "buttons": [ { "textButton": { "text": "Share", }, "onClick": { "openLink": { "url": "https://example.com/share" } } }, { "textButton": { "text": "Edit", }, "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT" } ], "loadIndicator": "LoadIndicator.SPINNER" } } } ] } ], "collapsible": true, "uncollapsibleWidgetsCount": 3 } ], "cardActions": [ { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ], "name": "contact-card-K3wB6arF2H9L" } ```',
  },
)

export const AppsDynamiteV1ApiCompatV1ActionConfirmSchema = t.Object(
  {
    dismiss_text: t.Optional(t.String({ description: '"Cancel" button label.' })),
    ok_text: t.Optional(t.String({ description: '"OK" button label.' })),
    text: t.Optional(t.String({ description: 'Confirmation dialog body text.' })),
    title: t.Optional(t.String({ description: 'Confirmation dialog title.' })),
  },
  { description: 'Confirmation dialog config.' },
)

export const AppsDynamiteV1ApiCompatV1ActionSchema = t.Object(
  {
    confirm: t.Optional(AppsDynamiteV1ApiCompatV1ActionConfirmSchema),
    name: t.Optional(t.String({ description: 'Unique identifier for this action.' })),
    style: t.Optional(
      t.String({ description: 'Button style ("default", "primary", or "danger").' }),
    ),
    text: t.Optional(t.String({ description: 'User-facing label for the action.' })),
    type: t.Optional(t.String({ description: 'Action type - currently only "button".' })),
    value: t.Optional(
      t.String({
        description: 'Payload for this action. Will be sent to the action handler along with name.',
      }),
    ),
  },
  {
    description:
      'Interactive objects inside a message. Documentation: - https://api.slack.com/docs/message-buttons',
  },
)

export const AppsDynamiteV1ApiCompatV1FieldSchema = t.Object(
  {
    short: t.Optional(
      t.Boolean({ description: 'Whether the field can be shown side-by-side with another field.' }),
    ),
    title: t.Optional(t.String({ description: 'The heading text, shown in bold.' })),
    value: t.Optional(t.String({ description: 'The text value of the field.' })),
  },
  {
    description:
      'A column of text in an attachment. Documentation: - https://api.slack.com/docs/message-attachments',
  },
)

export const AppsDynamiteV1ApiCompatV1AttachmentSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(AppsDynamiteV1ApiCompatV1ActionSchema, {
        description: 'Array of actions (currently only buttons).',
      }),
    ),
    attachment_type: t.Optional(
      t.String({
        description:
          'Undocumented - used in interactive button examples. The only valid value appears to be "default".',
      }),
    ),
    author_icon: t.Optional(t.String({ description: 'Avatar URL for the user.' })),
    author_link: t.Optional(t.String({ description: 'URL that the user name should link to.' })),
    author_name: t.Optional(
      t.String({ description: 'User name to display as the author of the message.' }),
    ),
    callback_id: t.Optional(
      t.String({
        description:
          'Unique identifier for the collection of buttons within this attachment. Will be sent back to the action handler URL when a button is clicked.',
      }),
    ),
    color: t.Optional(
      t.String({ description: 'A color "bar" to display to the left of the attachment.' }),
    ),
    fallback: t.Optional(
      t.String({
        description: "Fallback plain-text string for clients that don't support attachments.",
      }),
    ),
    fields: t.Optional(
      t.Array(AppsDynamiteV1ApiCompatV1FieldSchema, {
        description: 'Columns of text inside the attachment body.',
      }),
    ),
    footer: t.Optional(
      t.String({ description: 'A string displayed at the bottom of the attachment.' }),
    ),
    footer_icon: t.Optional(
      t.String({ description: 'Avatar URL displayed to the left of the footer.' }),
    ),
    image_url: t.Optional(
      t.String({ description: 'URL of an image to display in an image chip.' }),
    ),
    mrkdwn_in: t.Optional(
      t.Array(t.String(), { description: 'List of fields to apply formatting to.' }),
    ),
    pretext: t.Optional(t.String({ description: 'A string to show above the attachment.' })),
    text: t.Optional(t.String({ description: 'Main text.' })),
    thumb_url: t.Optional(
      t.String({
        description: 'URL of a thumbnail image to display to the right of the attachment body.',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title string of this attachment.' })),
    title_link: t.Optional(t.String({ description: 'URL that the title string should link to.' })),
    ts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UNIX timestamp of the attachment.',
      }),
    ),
  },
  {
    description:
      'Richly formatted attachments. Documentation: - https://api.slack.com/docs/message-attachments',
  },
)

export const GoogleChatV1WidgetMarkupFormActionActionParameterSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The name of the parameter for the action script.' })),
    value: t.Optional(t.String({ description: 'The value of the parameter.' })),
  },
  {
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  },
)

export const GoogleChatV1WidgetMarkupFormActionSchema = t.Object(
  {
    actionMethodName: t.Optional(
      t.String({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. The same method name can be used for several elements that trigger a common behavior if desired.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleChatV1WidgetMarkupFormActionActionParameterSchema, {
        description: 'List of action parameters.',
      }),
    ),
  },
  {
    description:
      'A form action describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  },
)

export const GoogleChatV1WidgetMarkupOpenLinkSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The URL to open.' })) },
  { description: 'A link that opens a new window.' },
)

export const GoogleChatV1WidgetMarkupOnClickSchema = t.Object(
  {
    action: t.Optional(GoogleChatV1WidgetMarkupFormActionSchema),
    openLink: t.Optional(GoogleChatV1WidgetMarkupOpenLinkSchema),
  },
  { description: 'An onclick action (e.g. open a link).' },
)

export const GoogleChatV1ContextualAddOnMarkupCardCardActionSchema = t.Object(
  {
    actionLabel: t.Optional(
      t.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: t.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  {
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  },
)

export const GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema = t.Object({
  imageStyle: t.Optional(
    t.UnionEnum(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR'], {
      description: "The image's type (e.g. square border or circular border).",
      default: undefined,
    }),
  ),
  imageUrl: t.Optional(t.String({ description: 'The URL of the image in the card header.' })),
  subtitle: t.Optional(t.String({ description: 'The subtitle of the card header.' })),
  title: t.Optional(
    t.String({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines.',
    }),
  ),
})

export const GoogleChatV1WidgetMarkupImageButtonSchema = t.Object(
  {
    icon: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The icon specified by an enum that indices to an icon provided by Chat API.',
          default: undefined,
        },
      ),
    ),
    iconUrl: t.Optional(t.String({ description: 'The icon specified by a URL.' })),
    name: t.Optional(
      t.String({
        description:
          "The name of this image_button which will be used for accessibility. Default value will be provided if developers don't specify.",
      }),
    ),
    onClick: t.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  { description: 'An image button with an onclick action.' },
)

export const GoogleChatV1WidgetMarkupTextButtonSchema = t.Object(
  {
    onClick: t.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
    text: t.Optional(t.String({ description: 'The text of the button.' })),
  },
  { description: 'A button with text and onclick action.' },
)

export const GoogleChatV1WidgetMarkupButtonSchema = t.Object(
  {
    imageButton: t.Optional(GoogleChatV1WidgetMarkupImageButtonSchema),
    textButton: t.Optional(GoogleChatV1WidgetMarkupTextButtonSchema),
  },
  { description: 'A button. Can be a text button or an image button.' },
)

export const GoogleChatV1WidgetMarkupImageSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description:
          "The aspect ratio of this image (width/height). This field allows clients to reserve the right height for the image while waiting for it to load. It's not meant to override the native aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      }),
    ),
    imageUrl: t.Optional(t.String({ description: 'The URL of the image.' })),
    onClick: t.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  { description: 'An image that is specified by a URL and can have an onclick action.' },
)

export const GoogleChatV1WidgetMarkupKeyValueSchema = t.Object(
  {
    bottomLabel: t.Optional(
      t.String({ description: 'The text of the bottom label. Formatted text supported.' }),
    ),
    button: t.Optional(GoogleChatV1WidgetMarkupButtonSchema),
    content: t.Optional(
      t.String({
        description: 'The text of the content. Formatted text supported and always required.',
      }),
    ),
    contentMultiline: t.Optional(t.Boolean({ description: 'If the content should be multiline.' })),
    icon: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'An enum value that will be replaced by the Chat API with the corresponding icon image.',
          default: undefined,
        },
      ),
    ),
    iconUrl: t.Optional(t.String({ description: 'The icon specified by a URL.' })),
    onClick: t.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
    topLabel: t.Optional(
      t.String({ description: 'The text of the top label. Formatted text supported.' }),
    ),
  },
  {
    description:
      'A UI element contains a key (label) and a value (content). And this element may also contain some actions such as onclick button.',
  },
)

export const GoogleChatV1WidgetMarkupTextParagraphSchema = t.Object(
  { text: t.Optional(t.String()) },
  { description: 'A paragraph of text. Formatted text supported.' },
)

export const GoogleChatV1WidgetMarkupSchema = t.Object(
  {
    buttons: t.Optional(
      t.Array(GoogleChatV1WidgetMarkupButtonSchema, {
        description:
          'A list of buttons. Buttons is also oneof data and only one of these fields should be set.',
      }),
    ),
    image: t.Optional(GoogleChatV1WidgetMarkupImageSchema),
    keyValue: t.Optional(GoogleChatV1WidgetMarkupKeyValueSchema),
    textParagraph: t.Optional(GoogleChatV1WidgetMarkupTextParagraphSchema),
  },
  { description: 'A widget is a UI element that presents texts, images, etc.' },
)

export const GoogleChatV1ContextualAddOnMarkupCardSectionSchema = t.Object(
  {
    header: t.Optional(
      t.String({ description: 'The header of the section, text formatted supported.' }),
    ),
    widgets: t.Optional(
      t.Array(GoogleChatV1WidgetMarkupSchema, {
        description: 'A section must contain at least 1 widget.',
      }),
    ),
  },
  {
    description:
      'A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  },
)

export const GoogleChatV1ContextualAddOnMarkupCardSchema = t.Object(
  {
    cardActions: t.Optional(
      t.Array(GoogleChatV1ContextualAddOnMarkupCardCardActionSchema, {
        description: 'The actions of this card.',
      }),
    ),
    header: t.Optional(GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema),
    name: t.Optional(t.String({ description: 'Name of the card.' })),
    sections: t.Optional(
      t.Array(GoogleChatV1ContextualAddOnMarkupCardSectionSchema, {
        description: 'Sections are separated by a line divider.',
      }),
    ),
  },
  { description: 'A card is a UI element that can contain UI widgets such as texts, images.' },
)

export const GoogleChatV1ContextualAddOnMarkupSchema = t.Object(
  {
    cards: t.Optional(
      t.Array(GoogleChatV1ContextualAddOnMarkupCardSchema, {
        description: 'A list of cards. A card must contain a header and at least 1 section.',
      }),
    ),
  },
  { description: 'The markup for developers to specify the contents of a contextual AddOn.' },
)

export const FormActionSchema = t.Object({
  actionMethodName: t.Optional(
    t.String({
      description:
        "Apps script function that should be invoked in the developer's apps script when the containing element is clicked/activated.",
    }),
  ),
  loadIndicator: t.Optional(t.UnionEnum(['SPINNER', 'NONE'], { default: undefined })),
  parameters: t.Optional(t.Array(ActionParameterSchema)),
  persistValues: t.Optional(
    t.Boolean({
      description:
        'Indicates whether form values persist after the action. When false, the Apps Script is responsible for persisting values, by setting any form field values using the formInputs in the event. Disabling this behavior can be used if the add-on needs the ability to clear form fields, for example, as with persistent values, there is no means for clearing existing values. When disabling persistent values, it is strongly recommended that the add-on use LoadIndicator.SPINNER for all events, as this locks the UI to ensure no changes are made by the user while the action is being processed. When using LoadIndicator.NONE for any of the actions, persistent values are recommended, as it ensures that any changes made by the user after form / on change actions are sent to the server are not overwritten by the response. Persistent values disabled by default. While we recommend persistent values be used in the typical use case, we do not enable by default, as doing so would change the current behavior of existing add-ons in prod.',
    }),
  ),
})

export const OpenLinkSchema = t.Object({
  loadIndicator: t.Optional(
    t.UnionEnum(['NONE', 'SPINNER'], { description: 'Next available ID: 5', default: undefined }),
  ),
  onClose: t.Optional(t.UnionEnum(['NOTHING', 'RELOAD_ADD_ON'], { default: undefined })),
  openAs: t.Optional(t.UnionEnum(['FULL_SIZE', 'OVERLAY'], { default: undefined })),
  url: t.Optional(t.String()),
})

export const OnClickSchema = t.Object({
  action: t.Optional(FormActionSchema),
  link: t.Optional(
    t.String({
      description:
        'This can be used as a short form for OpenLink with the default OpenAs and OnClose. It may be undeprecated if this proves to be handy for developers.',
    }),
  ),
  openLink: t.Optional(OpenLinkSchema),
  openLinkAction: t.Optional(FormActionSchema),
})

export const CardActionSchema = t.Object(
  {
    actionLabel: t.Optional(
      t.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: t.Optional(OnClickSchema),
  },
  {
    description:
      'When an AddOn Card is shown in detailed view, a card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser.',
  },
)

export const ImageButtonSchema = t.Object({
  icon: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  iconUrl: t.Optional(t.String()),
  name: t.Optional(t.String()),
  onClick: t.Optional(OnClickSchema),
})

export const TextButtonSchema = t.Object({
  altText: t.Optional(
    t.String({ description: 'The alternative text used for accessibility Next field number: 7.' }),
  ),
  backgroundColor: t.Optional(
    t.String({
      description:
        "Optional color of the button's background in RAISE mode. The default is the secondary color from addon's manifest.",
    }),
  ),
  disabled: t.Optional(t.Boolean()),
  onClick: t.Optional(OnClickSchema),
  style: t.Optional(t.UnionEnum(['UNSPECIFIED', 'TEXT', 'FILLED'], { default: undefined })),
  text: t.Optional(t.String({ description: 'Text color can be set via HTML markup.' })),
})

export const ButtonSchema = t.Object({
  imageButton: t.Optional(ImageButtonSchema),
  textButton: t.Optional(TextButtonSchema),
})

export const FixedFooterSchema = t.Object(
  {
    buttons: t.Optional(t.Array(ButtonSchema)),
    primaryButton: t.Optional(TextButtonSchema),
    secondaryButton: t.Optional(TextButtonSchema),
  },
  { description: 'A persistent (sticky) footer that is added to the bottom of the card.' },
)

export const CardHeaderSchema = t.Object({
  imageAltText: t.Optional(
    t.String({
      description: 'The alternative text of this image which will be used for accessibility.',
    }),
  ),
  imageStyle: t.Optional(
    t.UnionEnum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'], {
      default: undefined,
    }),
  ),
  imageUrl: t.Optional(t.String()),
  subtitle: t.Optional(t.String()),
  title: t.Optional(
    t.String({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines. The header is rendered in collapsed and detailed view.',
    }),
  ),
})

export const DateTimePickerSchema = t.Object({
  label: t.Optional(
    t.String({ description: 'The label for the field, which is displayed to the user.' }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the text field which is used in FormInput, and uniquely identifies this input.',
    }),
  ),
  onChange: t.Optional(FormActionSchema),
  timezoneOffsetDate: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "The number representing the time-zone offset from UTC, in minutes. If set, the value_ms_epoch will be displayed in the specified time zone. If not set, it will use the user's timezone setting in client side.",
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['UNSPECIFIED_TYPE', 'DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'], {
      description: 'The type of the DateTimePicker.',
      default: undefined,
    }),
  ),
  valueMsEpoch: t.Optional(
    t.String({
      description:
        'The value to display which can be the default value before user input or previous user input. It is represented in milliseconds (Epoch time). - For DATE_AND_TIME type, the full epoch value is used. - For DATE_ONLY type, only date of the epoch time is used. - For TIME_ONLY type, only time of the epoch time is used. For example, you can set epoch time to 3 * 60 * 60 * 1000 to represent 3am.',
    }),
  ),
})

export const DividerSchema = t.Object({})

export const BorderStyleSchema = t.Object(
  {
    cornerRadius: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The corner radius for the border.',
      }),
    ),
    strokeColor: t.Optional(
      t.String({ description: 'The colors to use when the type is STROKE.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['BORDER_TYPE_NOT_SET', 'NO_BORDER', 'STROKE'], {
        description: 'The border type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a complete border style that can be applied to widgets.' },
)

export const ImageCropStyleSchema = t.Object(
  {
    aspectRatio: t.Optional(
      t.Number({
        format: 'double',
        description: 'The aspect ratio to use if the crop type is RECTANGLE_CUSTOM.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'], {
        description: 'The crop type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents a crop style that can be applied to an image.' },
)

export const ImageComponentSchema = t.Object(
  {
    altText: t.Optional(t.String()),
    borderStyle: t.Optional(BorderStyleSchema),
    cropStyle: t.Optional(ImageCropStyleSchema),
    imageUrl: t.Optional(t.String()),
  },
  {
    description:
      'NOTE: Through future refactoring work, this image component will eventually be used in the Image widget, and will likely replace the Icon proto as well.',
  },
)

export const GridItemSchema = t.Object({
  identifier: t.Optional(
    t.String({
      description:
        "A user-specified identifier for this grid item. This identifier will be returned in the parent Grid's on_click callback's parameters.",
    }),
  ),
  image: t.Optional(ImageComponentSchema),
  layout: t.Optional(t.UnionEnum(['NOT_SET', 'TEXT_BELOW', 'TEXT_ABOVE'], { default: undefined })),
  subtitle: t.Optional(t.String()),
  textAlignment: t.Optional(
    t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
      default: undefined,
    }),
  ),
  title: t.Optional(t.String({ description: 'Text properties.' })),
})

export const GridSchema = t.Object({
  borderStyle: t.Optional(BorderStyleSchema),
  items: t.Optional(t.Array(GridItemSchema, { description: 'The items to display in the grid.' })),
  numColumns: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of columns to display in the grid. Note that a default value will be used if this field is not specified, and that default value will be different depending on where the grid is shown (dialog vs companion).',
    }),
  ),
  onClick: t.Optional(OnClickSchema),
  title: t.Optional(t.String({ description: 'The text to display in the grid header.' })),
})

export const ImageSchema = t.Object({
  altText: t.Optional(
    t.String({
      description: 'The alternative text of this image which will be used for accessibility.',
    }),
  ),
  aspectRatio: t.Optional(
    t.Number({ format: 'double', description: 'The aspect ratio of this image (width/height).' }),
  ),
  imageUrl: t.Optional(
    t.String({
      description:
        'Image url specified by developers. Server side, we will wrap with FIFE so client apps can configure size/cropping/etc.',
    }),
  ),
  onClick: t.Optional(OnClickSchema),
})

export const ImageKeyValueSchema = t.Object(
  {
    icon: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    iconUrl: t.Optional(t.String()),
    onClick: t.Optional(OnClickSchema),
    text: t.Optional(t.String()),
  },
  { description: 'This is deprecated and please use KeyValue.' },
)

export const IconImageSchema = t.Object({
  altText: t.Optional(
    t.String({
      description: 'The alternative text of this icon_url which will be used for accessibility.',
    }),
  ),
  icon: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  iconUrl: t.Optional(t.String()),
  imageStyle: t.Optional(
    t.UnionEnum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'], {
      description:
        'The image cropping style. Note that icons with a CIRCLE style are rendered larger than the default icon size.',
      default: undefined,
    }),
  ),
})

export const SwitchWidgetSchema = t.Object({
  controlType: t.Optional(
    t.UnionEnum(['UNSPECIFIED', 'SWITCH', 'CHECKBOX'], { default: undefined }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the switch widget which is will be used in FormInput.' }),
  ),
  onChange: t.Optional(FormActionSchema),
  selected: t.Optional(t.Boolean()),
  value: t.Optional(
    t.String({ description: 'The value is what is passed back in apps script callback.' }),
  ),
})

export const KeyValueSchema = t.Object({
  bottomLabel: t.Optional(t.String({ description: 'Formatted text supported.' })),
  button: t.Optional(ButtonSchema),
  content: t.Optional(t.String({ description: 'Formatted text supported and always required.' })),
  contentMultiline: t.Optional(t.Boolean()),
  endIcon: t.Optional(IconImageSchema),
  icon: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  iconAltText: t.Optional(
    t.String({
      description: 'The alternative text of this icon_url which will be used for accessibility.',
    }),
  ),
  iconUrl: t.Optional(t.String()),
  imageStyle: t.Optional(
    t.UnionEnum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'], {
      default: undefined,
    }),
  ),
  onClick: t.Optional(OnClickSchema),
  startIcon: t.Optional(IconImageSchema),
  switchWidget: t.Optional(SwitchWidgetSchema),
  topLabel: t.Optional(t.String({ description: 'Formatted text supported.' })),
})

export const MenuItemSchema = t.Object({
  selected: t.Optional(t.Boolean()),
  text: t.Optional(t.String({ description: 'The text to be displayed.' })),
  value: t.Optional(
    t.String({
      description:
        'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
    }),
  ),
})

export const MenuSchema = t.Object(
  {
    items: t.Optional(t.Array(MenuItemSchema)),
    label: t.Optional(
      t.String({ description: 'Label used to be displayed ahead of the menu. It is optional.' }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the text field which is will be used in FormInput.' }),
    ),
    onChange: t.Optional(FormActionSchema),
  },
  {
    description: 'This is deprecated and please use SelectionControl by setting type to DROPDOWN.',
  },
)

export const SelectionItemSchema = t.Object({
  selected: t.Optional(
    t.Boolean({
      description:
        'If more than one items are selected for RADIO_BUTTON and DROPDOWN, the first selected item is treated as sElected and the after ones are all ignored.',
    }),
  ),
  text: t.Optional(t.String({ description: 'The text to be displayed.' })),
  value: t.Optional(
    t.String({
      description:
        'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
    }),
  ),
})

export const SelectionControlSchema = t.Object({
  items: t.Optional(
    t.Array(SelectionItemSchema, {
      description: 'For radio button, at most one of the items will be selected.',
    }),
  ),
  label: t.Optional(
    t.String({
      description: 'Label used to be displayed ahead of the selection control. It is optional.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'The name of the text field which is will be used in FormInput.' }),
  ),
  onChange: t.Optional(FormActionSchema),
  type: t.Optional(
    t.UnionEnum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN'], { default: undefined }),
  ),
})

export const AutoCompleteItemSchema = t.Object({ text: t.Optional(t.String()) })

export const AutoCompleteSchema = t.Object({ items: t.Optional(t.Array(AutoCompleteItemSchema)) })

export const TextFieldSchema = t.Object({
  autoComplete: t.Optional(AutoCompleteSchema),
  autoCompleteCallback: t.Optional(FormActionSchema),
  autoCompleteMultipleSelections: t.Optional(
    t.Boolean({ description: 'When set to true, a user can input multiple auto-complet items.' }),
  ),
  hintText: t.Optional(t.String()),
  label: t.Optional(
    t.String({
      description: 'One of label or hint_text is required to be specified by the developers.',
    }),
  ),
  maxLines: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  name: t.Optional(
    t.String({ description: 'The name of the text field which is will be used in FormInput.' }),
  ),
  onChange: t.Optional(FormActionSchema),
  type: t.Optional(t.UnionEnum(['SINGLE_LINE', 'MULTIPLE_LINE'], { default: undefined })),
  value: t.Optional(t.String({ description: 'The default value when no input from user.' })),
})

export const TextKeyValueSchema = t.Object(
  { key: t.Optional(t.String()), onClick: t.Optional(OnClickSchema), text: t.Optional(t.String()) },
  { description: 'This is deprecated and please use KeyValue.' },
)

export const TextParagraphSchema = t.Object({ text: t.Optional(t.String()) })

export const WidgetMarkupSchema = t.Object({
  buttons: t.Optional(
    t.Array(ButtonSchema, {
      description: 'buttons is also oneof data and only one of these fields should be set.',
    }),
  ),
  dateTimePicker: t.Optional(DateTimePickerSchema),
  divider: t.Optional(DividerSchema),
  grid: t.Optional(GridSchema),
  horizontalAlignment: t.Optional(
    t.UnionEnum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'], {
      description: 'The horizontal alignment of this widget.',
      default: undefined,
    }),
  ),
  image: t.Optional(ImageSchema),
  imageKeyValue: t.Optional(ImageKeyValueSchema),
  keyValue: t.Optional(KeyValueSchema),
  menu: t.Optional(MenuSchema),
  selectionControl: t.Optional(SelectionControlSchema),
  textField: t.Optional(TextFieldSchema),
  textKeyValue: t.Optional(TextKeyValueSchema),
  textParagraph: t.Optional(TextParagraphSchema),
})

export const SectionSchema = t.Object(
  {
    collapsable: t.Optional(
      t.Boolean({
        description:
          'Indicating whether this section is collapsable. If a section is collapsable, the description must be given.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The header of the section, text formatted supported.' }),
    ),
    numUncollapsableWidgets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of uncollapsable widgets. For example, when a section contains 5 widgets and the num_uncollapsable_widget are set to be 2, The first 2 widgets will always shown and the last 3 is collapsed as default. Only when collapsable is set to be true, the num_uncollapsable_widget will be taken into account.',
      }),
    ),
    widgets: t.Optional(
      t.Array(WidgetMarkupSchema, { description: 'A section must contain at least 1 widget.' }),
    ),
  },
  {
    description:
      'Sections are separated by a line divider. They contain a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, AddOns have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  },
)

export const CardSchema = t.Object({
  cardActions: t.Optional(t.Array(CardActionSchema)),
  displayStyle: t.Optional(
    t.UnionEnum(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE'], { default: undefined }),
  ),
  fixedFooter: t.Optional(FixedFooterSchema),
  header: t.Optional(CardHeaderSchema),
  name: t.Optional(
    t.String({ description: 'Name of the card used in CardNavigation.pop_to_card_name.' }),
  ),
  peekCardHeader: t.Optional(CardHeaderSchema),
  sections: t.Optional(t.Array(SectionSchema)),
})

export const ToolbarSchema = t.Object(
  {
    color: t.Optional(
      t.String({ description: 'Background color of the toolbar in RBG hex representation.' }),
    ),
    iconUrl: t.Optional(t.String()),
    name: t.Optional(t.String()),
  },
  {
    description:
      'The Toolbar markup has been deprecated. The information is now specified in the manifest.',
  },
)

export const ContextualAddOnMarkupSchema = t.Object(
  {
    cards: t.Optional(
      t.Array(CardSchema, { description: 'A card must contain a header and at least 1 section.' }),
    ),
    toolbar: t.Optional(ToolbarSchema),
  },
  {
    description:
      'The markup for developers to specify the contents of a contextual AddOn. A contextual AddOn is triggered in context of an email. For that email, there can be N items that are associated with the email (e.g. contacts, sales lead, meeting information). Each item is represented as a "card". A card has two views, collapsed and detailed. If there are more than 1 card, the cards are show as a list of collapsed views. The end user can expand into the detailed view for each of those cards. In the detailed view, developers have the freedom to use a variety of "widgets" to construct it. The model here is to restrict (make consistent for end users) the navigation of the N cards but providing developers the freedom to build the detailed view that can best represent their use case/content. Go http://go/aoig-widgets1 to see the mocks. Post v1, we plan to support new AddOn use cases that will require different and separate \'templates\'. For example, a compose triggered AddOn which will support a new set of use cases with different user interaction patterns. As a result, we will likely need a very different template than this one.',
  },
)

export const AttachmentSchema = t.Object(
  {
    addOnData: t.Optional(GoogleChatV1ContextualAddOnMarkupSchema),
    appId: t.Optional(UserIdSchema),
    attachmentId: t.Optional(
      t.String({ description: 'To identify an attachment within repeated in a message' }),
    ),
    cardAddOnData: t.Optional(AppsDynamiteStorageCardSchema),
    deprecatedAddOnData: t.Optional(ContextualAddOnMarkupSchema),
    slackData: t.Optional(AppsDynamiteV1ApiCompatV1AttachmentSchema),
    slackDataImageUrlHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The height of image url as fetched by fife. This field is asynchronously filled.',
      }),
    ),
  },
  { description: 'Attachments that follow the message text.' },
)

export const CaribouAttributeValueSchema = t.Object({
  booleanValue: t.Optional(
    t.Boolean({ description: 'Tags 1 through 15 are reserved for the most commonly used fields.' }),
  ),
  intValue: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  longValue: t.Optional(t.String()),
  rawByteValue: t.Optional(
    t.String({
      format: 'byte',
      description:
        'Generally, applications should avoid storing raw bytes and instead store structured data as protocol buffer extensions. This both reduces the amount of ad-hoc attribute parsing code as well as eliminates an intermediate copy of the data when deserializing the value. The rawByteValue field is mainly provided for compatibility with attributes stored before the introduction of the Attribute.Value.',
    }),
  ),
  stringValue: t.Optional(t.String()),
})

export const AttributeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute. Required - If a write is attempted with an empty string, the server will return an error.',
      }),
    ),
    value: t.Optional(CaribouAttributeValueSchema),
  },
  {
    description:
      'An Attribute is a piece of data attached an Item. Attributes are opaque to the Starbox and have no effect on, nor are they effected by, message storage, indexing, or search. ',
  },
)

export const MultiKeySchema = t.Object(
  {
    clientAssignedPermId: t.Optional(
      t.String({ description: 'A client-assigned string based key.' }),
    ),
    serverId: t.Optional(
      t.String({
        description:
          'A server-assigned ID. This ID must be used only by Gmail and is constructed using millesecond ts << 20 + randomness. The ID affects the sort order of the index.',
      }),
    ),
  },
  {
    description:
      'A union-like type for identifiying an object in storage. MultiKeys contain multiple key fields, each in a separate key space. At least one key field must be set. More than one key field may be set as long as all key values refer to the same object. All objects in storage have unique server_id keys. All MultiKeys returned from storage to storage clients will always have the server_id field set. When creating an object, if a MultiKey without a server_id is supplied to storage, the storage system will auto-assign a server ID to the new object. For all other storage requests (i.e. those not creating new objects), clients may omit server_id (as long as they supply another key). Instead of server ids, clients can specify string based client_assigned_perm_id keys. Mail message drafts are a prime example of these kinds of objects. Each time a user saves a new version of a draft, the storage system needs to create a new object with the updated draft content and needs to delete the object containing the old content. The new object gets a new SERVER_ID but should get the same CLIENT_ASSIGNED_PERM_ID as the now-deleted object containing the old content. Carrying forward the perm ID allows it to be used to consistently refer to the same logical object across revisions. These perm IDs save sync clients from having to deal with changing object IDs. For example, assume there\'s a mail message in storage with SERVER_ID = 123 and CLIENT_ASSIGNED_PERM_ID = "foo". The following are all valid ways of addressing the object using MultiKeys: 1) MultiKey { server_id = 123 } 2) MultiKey { server_id = 123, client_assigned_perm_id = "foo" } 3) MultiKey { client_assigned_perm_id = "foo" } Multikeys are never serialized in the storage. The individual keys are extracted and processed separately. Both the integer ids as well as string ids are indexed for efficient retrieval using the same fields in the backend. See go/tingle-multikeys for more information on background and motivation.',
  },
)

export const AttributeRemovedSchema = t.Object(
  { attributeId: t.Optional(t.String()), messageKeys: t.Optional(t.Array(MultiKeySchema)) },
  { description: 'An attribute was deleted from some (subset of the) messages in this thread.' },
)

export const AttributeSetSchema = t.Object(
  {
    attributeId: t.Optional(t.String()),
    attributeValue: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The serialized attribute_value as persisted in the storage layer. The application is responsible for deserializing it to an Attribute.Value if appropriate.',
      }),
    ),
    messageKeys: t.Optional(t.Array(MultiKeySchema)),
  },
  { description: 'An attribute was added to some (subset of the) messages in this thread.' },
)

export const AttributesSchema = t.Object({ attribute: t.Optional(t.Array(AttributeSchema)) })

export const AuditLoggingSettingsSchema = t.Object(
  {
    logAdminReadActions: t.Optional(
      t.Boolean({
        description:
          'Indicates whether audit logging is on/off for admin activity read APIs i.e. Get/List DataSources, Get/List SearchApplications etc.',
      }),
    ),
    logDataReadActions: t.Optional(
      t.Boolean({
        description:
          'Indicates whether audit logging is on/off for data access read APIs i.e. ListItems, GetItem etc.',
      }),
    ),
    logDataWriteActions: t.Optional(
      t.Boolean({
        description:
          'Indicates whether audit logging is on/off for data access write APIs i.e. IndexItem etc.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The resource name of the GCP Project to store audit logs. Cloud audit logging will be enabled after project_name has been updated through CustomerService. Format: projects/{project_id}',
      }),
    ),
  },
  { description: 'Represents the settings for Cloud audit logging' },
)

export const EventAnnotationSchema = t.Object({
  type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  value: t.Optional(t.String()),
})

export const ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema = t.Object(
  { filename: t.Optional(t.String()) },
  { description: 'An attachment uploaded in Dynamite and its filename.' },
)

export const ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema = t.Object(
  {},
  { description: 'A bot sent a message in Dynamite.' },
)

export const ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema = t.Object(
  {},
  { description: 'A Calendar event message in Dynamite.' },
)

export const ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema = t.Object(
  {},
  { description: 'A message was deleted in Dynamite.' },
)

export const ChatConserverDynamitePlaceholderMetadataEditMetadataSchema = t.Object(
  {},
  { description: 'An edit was made in Dynamite.' },
)

export const ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema = t.Object(
  {},
  { description: 'A Tasks message in Dynamite.' },
)

export const ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema = t.Object(
  { meetingUrl: t.Optional(t.String()) },
  { description: 'A Meet initiated in Dynamite and its URL.' },
)

export const ChatConserverDynamitePlaceholderMetadataSchema = t.Object(
  {
    attachmentMetadata: t.Optional(
      ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema,
    ),
    botMessageMetadata: t.Optional(
      ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema,
    ),
    calendarEventMetadata: t.Optional(
      ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema,
    ),
    deleteMetadata: t.Optional(ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema),
    editMetadata: t.Optional(ChatConserverDynamitePlaceholderMetadataEditMetadataSchema),
    spaceUrl: t.Optional(
      t.String({ description: 'The space URL embedded in the localized string.' }),
    ),
    tasksMetadata: t.Optional(ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema),
    videoCallMetadata: t.Optional(ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema),
  },
  {
    description:
      'Metadata used as inputs to the localization that is performed on Dynamite-originated messages that are incompatible with Hangouts clients. See go/localization-of-system-messages for more details.',
  },
)

export const GroupLinkSharingModificationEventSchema = t.Object({
  newStatus: t.Optional(
    t.UnionEnum(
      ['UNKNOWN_LINK_SHARING_STATUS', 'LINK_SHARING_ON', 'LINK_SHARING_OFF', 'NOT_AVAILABLE'],
      { default: undefined },
    ),
  ),
})

export const StoredParticipantIdSchema = t.Object({ gaiaId: t.Optional(t.String()) })

export const HangoutEventSchema = t.Object({
  hangoutDurationSecs: t.Optional(t.String()),
  mediaType: t.Optional(
    t.UnionEnum(['AUDIO_VIDEO', 'AUDIO_ONLY', 'PUSH_TO_TALK'], { default: undefined }),
  ),
  participantId: t.Optional(t.Array(StoredParticipantIdSchema)),
  type: t.Optional(
    t.UnionEnum(
      [
        'START_HANGOUT',
        'JOIN_HANGOUT',
        'LEAVE_HANGOUT',
        'END_HANGOUT',
        'HANGOUT_COMING_SOON',
        'ONGOING_HANGOUT',
      ],
      { default: undefined },
    ),
  ),
})

export const InviteAcceptedEventSchema = t.Object({
  participantId: t.Optional(t.Array(StoredParticipantIdSchema)),
})

export const MembershipChangeEventSchema = t.Object({
  leaveReason: t.Optional(
    t.UnionEnum(['LEAVE_REASON_UNKNOWN', 'FORCE_HISTORY_POLICY_CHANGE', 'USER_INITIATED'], {
      description: 'This should only be set when MembershipChange type is LEAVE.',
      default: undefined,
    }),
  ),
  participantId: t.Optional(t.Array(StoredParticipantIdSchema)),
  type: t.Optional(t.UnionEnum(['JOIN', 'LEAVE'], { default: undefined })),
})

export const OtrChatMessageEventSchema = t.Object({
  expirationTimestampUsec: t.Optional(t.String()),
  kansasRowId: t.Optional(t.String()),
  kansasVersionInfo: t.Optional(t.String()),
  messageOtrStatus: t.Optional(
    t.UnionEnum(['OFF_THE_RECORD', 'ON_THE_RECORD'], { default: undefined }),
  ),
})

export const OtrModificationEventSchema = t.Object({
  newOtrStatus: t.Optional(
    t.UnionEnum(['OFF_THE_RECORD', 'ON_THE_RECORD'], { default: undefined }),
  ),
  newOtrToggle: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
  oldOtrStatus: t.Optional(
    t.UnionEnum(['OFF_THE_RECORD', 'ON_THE_RECORD'], { default: undefined }),
  ),
  oldOtrToggle: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
})

export const RenameEventSchema = t.Object({
  newName: t.Optional(t.String()),
  originalName: t.Optional(t.String()),
})

export const ChatContentExtensionSchema = t.Object(
  {
    annotation: t.Optional(
      t.Array(EventAnnotationSchema, { description: 'Annotations to decorate this event.' }),
    ),
    dynamitePlaceholderMetadata: t.Optional(ChatConserverDynamitePlaceholderMetadataSchema),
    eventOtrStatus: t.Optional(
      t.UnionEnum(['OFF_THE_RECORD', 'ON_THE_RECORD'], {
        description:
          'Is this event OnTR or OffTR? Since some events can be ON_THE_RECORD and have an expiration_timestamp (for example enterprise retention users) we need to store the otr status.',
        default: undefined,
      }),
    ),
    groupLinkSharingModificationEvent: t.Optional(GroupLinkSharingModificationEventSchema),
    hangoutEvent: t.Optional(HangoutEventSchema),
    inviteAcceptedEvent: t.Optional(InviteAcceptedEventSchema),
    membershipChangeEvent: t.Optional(MembershipChangeEventSchema),
    otrChatMessageEvent: t.Optional(OtrChatMessageEventSchema),
    otrModificationEvent: t.Optional(OtrModificationEventSchema),
    renameEvent: t.Optional(RenameEventSchema),
  },
  { description: 'NEXT ID: 12' },
)

export const VoicePhoneNumberI18nDataSchema = t.Object({
  countryCode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The country calling code for this number, as defined by the ITU. For example, this would be 1 for NANPA countries, and 33 for France (for more info see i18n.phonenumbers.PhoneNumber.country_code).',
    }),
  ),
  internationalNumber: t.Optional(
    t.String({ description: 'Display number formatted using the INTERNATIONAL format.' }),
  ),
  isValid: t.Optional(
    t.Boolean({
      description:
        "When present, indicates the number is valid according to the libphonenumber's isValidNumber API (see https://code.google.com/p/libphonenumber/).",
    }),
  ),
  nationalNumber: t.Optional(
    t.String({ description: 'Display number formatted using the NATIONAL format.' }),
  ),
  regionCode: t.Optional(
    t.String({
      description:
        'A region (country, territory, continent, etc), as defined by Unicode\'s "CLDR", itself based on ISO 3166 (UN country codes). For details, see https://www.corp.google.com/~engdocs/java/com/google/i18n/identifiers/RegionCode.html',
    }),
  ),
  validationResult: t.Optional(
    t.UnionEnum(
      [
        'UNKNOWN',
        'IS_POSSIBLE',
        'INVALID_COUNTRY_CODE',
        'TOO_SHORT',
        'TOO_LONG',
        'IS_POSSIBLE_LOCAL_ONLY',
        'INVALID_LENGTH',
      ],
      {
        description:
          'When set to a non-default value, indicates the validation reason that is set when phone number is invalid (is_valid is false).',
        default: undefined,
      },
    ),
  ),
})

export const VoicePhoneNumberSchema = t.Object(
  {
    e164: t.Optional(
      t.String({
        description:
          'E.164 formatted full phone number with leading +. This field also represents encoded form of short telephone numbers in E.164 format. e.g. "911" is encoded as "+1911".',
      }),
    ),
    i18nData: t.Optional(VoicePhoneNumberI18nDataSchema),
  },
  {
    description:
      'Represents both long and short phone number that can be called or texted. Short telephone numbers are used to reach local services. Short numbers and their purpose differ from country to country. These numbers in US are in the form of N11 which is a three-digit abbreviated dialing telephone number.',
  },
)

export const DeliveryMediumSchema = t.Object({
  mediumType: t.Optional(
    t.UnionEnum(['UNKNOWN_MEDIUM', 'BABEL_MEDIUM', 'GOOGLE_VOICE_MEDIUM', 'LOCAL_SMS_MEDIUM'], {
      description:
        'Describes the medium the cent was sent/received. For example, if I receive an SMS via GV, the medium_type will be GV.',
      default: undefined,
    }),
  ),
  selfPhone: t.Optional(VoicePhoneNumberSchema),
})

export const PackagingServiceClientSchema = t.Object(
  {
    androidPackageName: t.Optional(
      t.String({ description: "Android app's package name to generate the deep-link URI." }),
    ),
    iosAppStoreId: t.Optional(
      t.String({
        description:
          "iOS app's App Store ID to generate the App Store URL when app is not installed on device.",
      }),
    ),
    iosBundleId: t.Optional(
      t.String({ description: "iOS app's bundle ID to generate the deep-link URI." }),
    ),
    type: t.Optional(
      t.UnionEnum(['ANDROID', 'IOS'], {
        description: 'Type of Google API Console client.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Developers register a client in Google API Console to get the deep-linking feature on Google+ posts or frames about their apps. The client data is stored in this proto.',
  },
)

export const DeepLinkDataSchema = t.Object(
  {
    appId: t.Optional(
      t.String({ description: 'Application ID (or project ID) from Google API Console.' }),
    ),
    client: t.Optional(
      t.Array(PackagingServiceClientSchema, {
        description:
          'The data for a Google API Console client is entered by a developer during client registration and is stored in PackagingService.',
      }),
    ),
    deepLinkId: t.Optional(
      t.String({
        description:
          'The ID for non-URL content. Embeds may either have no analogous web presence or prefer a native mobile experience if supported. In the case of no web presence, instead of setting the "url" field of an embed, such developers will set this field and other content fields, e.g. thumbnail, title, description. If set, this field is used to construct the deep-link URI. Note that the native experience is preferred over the web link and the web link is used as a fallback.',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'Analogous web presence. Used as desktop fallback or when no native link data is present.',
      }),
    ),
  },
  {
    description:
      "Deep-linking data is used to construct a deep-link URI for an activity or frame's embed, such that on click, the user is taken to the right place in a mobile app. If the app is not installed, the user is taken to the app store. If not on mobile, an analogous web uri is used.",
  },
)

export const ProvenanceSchema = t.Object(
  {
    annotationBlob: t.Optional(
      t.String({ format: 'byte', description: 'Annotation blob from Annotation Service.' }),
    ),
    canonicalUrl: t.Optional(
      t.String({
        description:
          'Canonical url of the retrieved_url, if one was resolved during retrieval, for example, if a rel="canonical" link tag was provided in the retrieved web page.',
      }),
    ),
    inputUrl: t.Optional(
      t.String({
        description:
          'The url originally passed in the PRS request, which should be used to re-discover the content. Note that this URL may be a forwarding service or link shortener (bit.ly), so it should not be assumed to be canonical, but should be used for navigation back to the original source of the itemscope.',
      }),
    ),
    itemtype: t.Optional(
      t.Array(t.String(), {
        description:
          'Contains exact types as parsed, whether or not we recognized that type at parse time. If an itemscope is created by merging SchemaOrg markup and open graph markup then the first itemtype would be schemaorg type, the second would be open graph and so on. example: http://schema.org/VideoObject, og:video.movie Plain text; usually a URL',
      }),
    ),
    retrievedTimestampMsec: t.Optional(
      t.String({ description: 'The server retrieved timestamp (in msec).' }),
    ),
    retrievedUrl: t.Optional(
      t.String({
        description:
          'The final URL that was the actual source of the itemscope, after any redirects.',
      }),
    ),
  },
  {
    description:
      'This field records where the ItemScope was retrieved, if it was created via a web fetch.',
  },
)

export const TransientDataSchema = t.Object(
  {},
  { description: 'Transient generic data that will not be saved on the server.' },
)

export const EmbedClientItemSchema = t.Object(
  {
    canonicalId: t.Optional(
      t.String({
        description:
          'The canonical ID of the embed. If absent, the canonical ID is equal to the ID; if present, then the canonical ID represents an "equivalence class" of embeds which really refer to the same object. (For example, the URLs http://www.foo.com/ and http://foo.com/ refer to the same object) This field may be updated periodically by background processes.',
      }),
    ),
    deepLinkData: t.Optional(DeepLinkDataSchema),
    id: t.Optional(
      t.String({
        description:
          'The ID of the embed. This corresponds to the schema.org ID, as represented in the ItemScope.id field.',
      }),
    ),
    provenance: t.Optional(ProvenanceSchema),
    renderId: t.Optional(
      t.String({
        description:
          'The ID used to identify the embed during rendering. This field will match ID, if set, otherwise it will be the ID of the parent activity. This field is only populated on the server for client use and is not persisted to storage.',
      }),
    ),
    signature: t.Optional(
      t.String({ description: 'Signature of the embed, used for verification.' }),
    ),
    transientData: t.Optional(TransientDataSchema),
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The first value in `type` determines which extension field will be set. When creating an EmbedClientItem, you only need to set the first (primary) type in this field. When the server receives the item, it will populate the full type list using the parent annotations in the ItemType enum.',
        },
      ),
    ),
  },
  {
    description:
      'Represents an embedded object in an update. This is a wrapper class that can contain a single specific item proto in an extension field. Think of it as a base class like `Message` in Java. Each item proto must declare that it extends this proto: message ExampleObject { option (item_type) = EXAMPLE_OBJECT; extend EmbedClientItem { optional ExampleObject example_object = ; } } See go/es-embeds for details.',
  },
)

export const SocialCommonAttachmentAttachmentSchema = t.Object(
  {
    embedItem: t.Optional(EmbedClientItemSchema),
    id: t.Optional(
      t.String({
        description:
          'An id to uniquely identify an attachment when several attachments are in a collection.',
      }),
    ),
  },
  {
    description:
      'An Attachment represents a linked entity associated with a piece of social content. This may be a 1st-party or 3rd-party entity. In the Papyrus context, an Attachment is part of a Cent, and sits alongside the main content of the cent, which is represented as a sequence of Segments. Right now an Attachment is just a wrapper around an Embed, but we provide the extra layer of abstraction since, as Embeds move to separate storage in Briefcase, we may want to add additional fields that are not part of the Embed proper, but that (for example) relate to the usage of the linked content within the particular post/cent.',
  },
)

export const FormattingSchema = t.Object(
  {
    bold: t.Optional(t.Boolean()),
    highlight: t.Optional(
      t.Boolean({
        description:
          'This indicates that the segment should be rendered as highlighted or visually emphasized.',
      }),
    ),
    italics: t.Optional(t.Boolean()),
    strikethrough: t.Optional(t.Boolean()),
    style: t.Optional(
      t.UnionEnum(['UNKNOWN_STYLE', 'HEADING_1', 'HEADING_2', 'HEADING_3', 'HEADING_4'], {
        description:
          'If set, this indicates that the segment should be rendered with the specified style. The absence of an explicit style represents "no style", i.e. the segment can be rendered with the default style chosen by the application.',
        default: undefined,
      }),
    ),
    underline: t.Optional(t.Boolean()),
  },
  { description: 'Formatting information for a segment.' },
)

export const HashtagDataSchema = t.Object(
  { searchText: t.Optional(t.String()) },
  {
    description:
      'Hashtag metadata, for HASHTAG segments. For a hashtag, the "text" field should contain the display text, and the search_text field should represent the topic being referenced, without the hash symbol; for example, we might have: text = "#Google" hashtag_data.search_text = "Google" Another example: text = "#pikachu" hashtag_data.search_text = "Pokemon" Both strings should be considered part of the searchable text. In go/sbe, both are indexed and searchable.',
  },
)

export const LinkDataSchema = t.Object(
  {
    attachment: t.Optional(SocialCommonAttachmentAttachmentSchema),
    attachmentRenderHint: t.Optional(
      t.UnionEnum(
        [
          'ATTACHMENT_RENDER_HINT_UNKNOWN',
          'ATTACHMENT_RENDER_HINT_AFTER',
          'ATTACHMENT_RENDER_HINT_INTERLEAVED',
        ],
        {
          description:
            'The hint to use when rendering the associated attachment. Ignored if there is no associated attachment.',
          default: undefined,
        },
      ),
    ),
    displayUrl: t.Optional(
      t.String({
        description:
          "If we wish to show the user a different (e.g. shortened) version of the URL for display purposes, then that version should be set here. If this field isn't set, link_target will be used for both purposes.",
      }),
    ),
    linkTarget: t.Optional(
      t.String({
        description:
          'link_target is the URL to navigate to when clicked. This could be the original URL, or a URL signed by the GWS URL signing service.',
      }),
    ),
    linkType: t.Optional(
      t.UnionEnum(['UNKNOWN_LINK_TYPE', 'SELF_LINK'], {
        description:
          'LinkType is an optional field that provides additional information regarding link target. For example, link type can be identified as the SELF_LINK when the request was executed from the same link as the link target.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Title is an optional field that provides a short string that describes the link or its destination. User interfaces often use title as a tooltip or for accessibility purposes. However, they are of course free to present this data in any form. This field is plain text.',
      }),
    ),
  },
  {
    description:
      'Link metadata, for LINK segments. Anchor text should be stored in the "text" field of the Segment, which can also serve as a fallback.',
  },
)

export const CapTokenHolderProtoSchema = t.Object(
  {
    tokenHmacSha1Prefix: t.Optional(
      t.String({
        format: 'byte',
        description:
          "The hash of the corresponding capability token. The value is defined to be identical to the one in acl.proto's CapTokenMetadata: 10-byte prefix of HMAC-SHA1 of the token. The HMAC key is the following fixed (non-secret) 512-bit value: 79b1c8f4 82baf523 b8a9ab4a e960f438 c45be041 11f1f222 e8a3f64d aeb05e3d c3576acc ec649194 aede422c 4e48e0d1 ff21234a a6ed6b49 a7fa592e efd7bba3",
      }),
    ),
  },
  {
    description:
      'Represents a principal which possesses a particular secret string whose cryptographic hash is specified here. CapTokens ("Capability Tokens") are used in ACLProto. It\'s expected that ACLs with CapTokenHolders will strongly enforce them by Keystore-wrapping crypto keys for the corresponding CapTokens.',
  },
)

export const ChatProtoSchema = t.Object(
  {
    chatId: t.Optional(
      t.String({
        description: 'Chat IDs consist of alphanumeric characters and colons. Currently required.',
      }),
    ),
    memberType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of Chat members to consider, e.g. "all members" vs. "invitee" These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See chat.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with chat. Currently required.',
      }),
    ),
  },
  {
    description:
      'Represents the invitees or other users associated with a Babel Chat (see http://goto/babel). Corresponds to GroupType CHAT in //social/graph/storage/proto/data.proto.',
  },
)

export const CircleProtoSchema = t.Object(
  {
    circleId: t.Optional(
      t.String({
        description:
          "Circle ID is unique only relative to the owner's Gaia ID. Currently required.",
      }),
    ),
    ownerGaiaId: t.Optional(
      t.String({ description: 'The owner of the circle. Currently required.' }),
    ),
    requiredConsistencyTimestampUsec: t.Optional(
      t.String({
        description:
          'If present, then tests for membership in this circle must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this circle supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      }),
    ),
  },
  {
    description:
      'Represents a Google+ Circle. Currently (12/2011), a Circle is identical to the ContactGroup with matching parameters, but Circle must only be used for true Circles and not other Focus groups, and should be preferred over ContactGroup where applicable. Soon it may become more efficient to check membership in a Circle than in a ContactGroup (see http://go/superglue). Support for this principal type is currently (12/2011) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  },
)

export const CloudPrincipalProtoSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'Format: "{identity-pool}:{subject}#" Details: go/cloud-principal-identifiers',
      }),
    ),
  },
  { description: 'Principal associated with a Cloud Principal representing third party user.' },
)

export const ContactGroupProtoSchema = t.Object(
  {
    groupId: t.Optional(
      t.String({ description: "Group ID is unique only relative to the owner's Gaia ID." }),
    ),
    ownerGaiaId: t.Optional(t.String()),
    requiredConsistencyTimestampUsec: t.Optional(
      t.String({
        description:
          'If present, then tests for membership in this ContactGroup must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this group supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      }),
    ),
  },
  {
    description:
      'A group of contacts for a given user, as described in http://cs/p#google3/focus/backend/proto/backend.proto Historically (and in still-existing ACLs), this was used to represent Google+ circles as well as contact groups, but this use is now deprecated. New code should use the CIRCLE principal type to represent Google+ circles.',
  },
)

export const EmailOwnerProtoSchema = t.Object(
  { email: t.Optional(t.String()) },
  {
    description:
      'Represents a verified owner of the given email address. Note that a single address may have many owners, and a single user may own many addresses. (All lower-case, in display form -- see com.google.gaia.client.GaiaEmail)',
  },
)

export const EventProtoSchema = t.Object(
  {
    eventId: t.Optional(
      t.String({
        description: 'Event IDs consist of alphanumeric characters and colons. Currently required.',
      }),
    ),
    memberType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of Event members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See event.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with event. Currently required.',
      }),
    ),
  },
  {
    description:
      'Represents the invitees or other users associated with a Google+ Event (see http://goto/events-backend-design).',
  },
)

export const GaiaGroupProtoSchema = t.Object({ groupId: t.Optional(t.String()) })

export const GaiaUserProtoSchema = t.Object(
  { userId: t.Optional(t.String()) },
  {
    description:
      'A Gaia account, which may represent a user, device, service account, etc. For prod (@prod.google.com) accounts, use MdbUserProto instead.',
  },
)

export const HostProtoSchema = t.Object(
  {
    hostName: t.Optional(t.String({ description: 'Lower-case, fully qualified hostname.' })),
    hostOwner: t.Optional(
      t.String({
        description:
          "If present, then any checks that compare this Principal to LOAS peer info must confirm the peer's machine owner is equal to 'host_owner'. If absent, then any peer machine owner is acceptable.",
      }),
    ),
  },
  {
    description:
      'Represents a single host. Optionally, the MDB owner of the host can be specified.',
  },
)

export const LdapGroupProtoSchema = t.Object({ groupName: t.Optional(t.String()) })

export const LdapUserProtoSchema = t.Object({ userName: t.Optional(t.String()) })

export const MdbGroupProtoSchema = t.Object(
  { groupName: t.Optional(t.String()) },
  {
    description:
      'An entity from the MDB namespace that is to be interpreted as a group. If using this for authorization, you should do an exact match of the peer role against group_name or any of the names in the Chubby expansion of the MDB group named group_name.',
  },
)

export const MdbUserProtoSchema = t.Object(
  {
    gaiaId: t.Optional(
      t.String({
        description:
          'Do not set this field. Contact credentials-eng@ if you believe you absolutely need to use it. This is the @prod.google.com Gaia ID that corresponds to the MDB user, see go/authn-merge for details. This field may always be safely ignored when performing an authorization check.',
      }),
    ),
    userName: t.Optional(t.String()),
  },
  {
    description:
      'An entity from the MDB namespace that is to be interpreted as a user. If using this for authorization, you should only do an exact match on the peer role against user_name.',
  },
)

export const OAuthConsumerProtoSchema = t.Object(
  { domain: t.Optional(t.String()) },
  {
    description:
      "Represents an OAuth consumer, a/k/a AuthSub target. These principals are identified by domain name (e.g., example.com). Historically, Dasher domain GAIA group IDs have been used instead, but that doesn't work: http://go/tricky-gaia-ids",
  },
)

export const PostiniUserProtoSchema = t.Object(
  { postiniUserId: t.Optional(t.String()) },
  {
    description:
      'See http://s/?fileprint=//depot/google3/security/authentication/postini/auth_token.proto',
  },
)

export const RbacRoleProtoSchema = t.Object(
  {
    name: t.Optional(t.String()),
    objectId: t.Optional(t.String()),
    rbacNamespace: t.Optional(t.String({ description: 'DEPRECATED as of 01.11.2019' })),
    rbacRoleName: t.Optional(
      t.String({
        description:
          'Format: "role/z?" - "role" is the Sphinx globally unique name of the Sphinx role that provisions the RBAC role. - "/z?" suffix indicates which Zanzibar environment stores the role membership data ("/zd": dev, "/zs": staging, "/zp": prod, "/zt": local test instance). Example: "mysystem_myrole/zp"',
      }),
    ),
  },
  {
    description:
      'Principal associated with a given RBAC role. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  },
)

export const RbacSubjectProtoSchema = t.Object(
  {
    username: t.Optional(
      t.String({ description: 'Format "username" without "@domain", e.g., "bogdand".' }),
    ),
  },
  {
    description:
      'Principal associated with a given RBAC subject. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  },
)

export const ResourceRoleProtoSchema = t.Object(
  {
    applicationId: t.Optional(t.String()),
    objectId: t.Optional(t.String()),
    objectPart: t.Optional(t.String()),
    roleId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  {
    description:
      "A type of sharing target that points to some resource's ACL. Used to refer to the set of Principals that have the given privilege ('role_id') for the given resource ('application_id', 'object_id', 'object_part'). The meaning of 'role_id' is interpreted only by implementations of AclRpcService and is usually dependent on 'application_id' All fields except object_part are required. If present, object_part must be non-empty.",
  },
)

export const SigningKeyPossessorProtoSchema = t.Object(
  {
    keymasterKeyType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'This value must be from the KeyMetadata.Type enum in keymaster.proto.',
      }),
    ),
    serializedVerificationKey: t.Optional(
      t.String({
        format: 'byte',
        description: 'The actual verification key bytes corresponding to the above type.',
      }),
    ),
    serializedVerificationKeyset: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The binary serialized Keymaster SerializedReader of a public keyset. The keyset must contain exactly one key. N.B.: If this field is populated, serialized_verification_key should be set to the empty string and keymaster_key_type should be set to zero.',
      }),
    ),
  },
  {
    description:
      'Represents a principal who possesses a signing key corresponding to the verification key or keyset described here.',
  },
)

export const SimpleSecretLabelProtoSchema = t.Object(
  {
    capabilityId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "***DEPRECATED (3-Oct-2011) *** This field should be deleted when code stops using CAP_TOKEN labels. Used when type = CAP_TOKEN. When a CAP_TOKEN label appears in a SimpleSecretHolder Principal, |capability_id| must be filled in to identify one of the capabilities on the ACL. When a CAP_TOKEN label appears in a SimpleSecret Authenticator, it is NOT necessary to fill in |capability_id| -- ACL Service will find the ID by searching all capabilities on the ACL for one associated with the token given by the SimpleSecret's secret data. If |capability_id| is specified, though, then the Authenticator will only be accepted if it actually matches that particular token ID.",
      }),
    ),
    genericLabel: t.Optional(
      t.String({ format: 'byte', description: 'Used when type = GENERIC_SECRET' }),
    ),
    inviteId: t.Optional(t.String({ description: 'Used when type == INVITE.' })),
    type: t.Optional(
      t.UnionEnum(['INVALID', 'AUTH_KEY', 'INVITE', 'GENERIC_SECRET', 'CAP_TOKEN', 'REKE'], {
        description: 'This is optional because required enums cannot be extended.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'SimpleSecretProto (in authenticator.proto) and SimpleSecretHolderProto (below) share the notion of a "label", which identifies a particular secret without (hopefully) revealing the secret. Note that a SimpleSecretLabel only disambiguates between secrets used to get access to some particular object. Two different secrets that apply to two different objects could have the same label. For example, in the common sharing model, each object has no more than one "auth key". Therefore, the label for an auth key simply has type = AUTH_KEY with no additional information. In theory, we could add some sort of resource ID to SimpleSecretLabel to make it more explicit. However, in practice, this is never really needed. A SimpleSecret for one object is never used to authorize a request on some other object, so there is no ambiguity. Also, since SimpleSecrets must obviously be unguessable, there is no risk that a SimpleSecret intended for one object will accidentally grant access to another.',
  },
)

export const SimpleSecretHolderProtoSchema = t.Object(
  { label: t.Optional(SimpleSecretLabelProtoSchema) },
  {
    description:
      'Represents a principal which possesses a particular, presumably secret, string. Useful for things like "auth keys," used for anonymous sharing. Since representing this principal with the actual secret included reveals the secret, it\'s best if the requisite condition is enforced in some other way, for example via Keystore wrapping attributes (Keystore will unwrap only if the specified secret, aka "attribute", is presented). All that\'s stored here is an identifying label.',
  },
)

export const SocialGraphNodeProtoSchema = t.Object(
  {
    sgnDomain: t.Optional(
      t.String({
        description:
          "The fields from ccc/socialgraph/socialgraphnode.proto:SgnNode that uniquely identify a social graph node. The 'ident' field is not included here because its value can be changed.",
      }),
    ),
    sgnPk: t.Optional(t.String()),
  },
  {
    description:
      'Represents a user pseudonym. Pseudonyms are linked accounts on Google and third-party services (e.g. YouTube or Twitter) and are described by a Social Graph Node.',
  },
)

export const SquareProtoSchema = t.Object(
  {
    memberType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The type of Square members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See square.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with square. Currently required.',
      }),
    ),
    squareId: t.Optional(t.String({ description: 'Currently required.' })),
  },
  {
    description:
      'Represents the set of members (of a given type) in a Google+ Square (see http://go/squares). A Square with default member_type is currently (1/2012) identical to the GaiaGroup with the same ID, but that is expected to change soon (see http://go/superglue). Support for this principal type is currently (1/2012) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  },
)

export const YoutubeUserProtoSchema = t.Object({ youtubeUserId: t.Optional(t.String()) })

export const ZwiebackSessionProtoSchema = t.Object(
  { zwiebackSessionId: t.Optional(t.String()) },
  {
    description:
      'See go/zwieback. New uses of Zwieback sessions must be approved via go/zwieback-request.',
  },
)

export const PrincipalProtoSchema = t.Object(
  {
    allAuthenticatedUsers: t.Optional(AllAuthenticatedUsersProtoSchema),
    capTokenHolder: t.Optional(CapTokenHolderProtoSchema),
    chat: t.Optional(ChatProtoSchema),
    circle: t.Optional(CircleProtoSchema),
    cloudPrincipal: t.Optional(CloudPrincipalProtoSchema),
    contactGroup: t.Optional(ContactGroupProtoSchema),
    emailOwner: t.Optional(EmailOwnerProtoSchema),
    event: t.Optional(EventProtoSchema),
    gaiaGroup: t.Optional(GaiaGroupProtoSchema),
    gaiaUser: t.Optional(GaiaUserProtoSchema),
    host: t.Optional(HostProtoSchema),
    ldapGroup: t.Optional(LdapGroupProtoSchema),
    ldapUser: t.Optional(LdapUserProtoSchema),
    mdbGroup: t.Optional(MdbGroupProtoSchema),
    mdbUser: t.Optional(MdbUserProtoSchema),
    oauthConsumer: t.Optional(OAuthConsumerProtoSchema),
    postiniUser: t.Optional(PostiniUserProtoSchema),
    rbacRole: t.Optional(RbacRoleProtoSchema),
    rbacSubject: t.Optional(RbacSubjectProtoSchema),
    resourceRole: t.Optional(ResourceRoleProtoSchema),
    scope: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'This is only optional because required enums cannot be extended. Currently required.',
          default: undefined,
        },
      ),
    ),
    signingKeyPossessor: t.Optional(SigningKeyPossessorProtoSchema),
    simpleSecretHolder: t.Optional(SimpleSecretHolderProtoSchema),
    socialGraphNode: t.Optional(SocialGraphNodeProtoSchema),
    square: t.Optional(SquareProtoSchema),
    youtubeUser: t.Optional(YoutubeUserProtoSchema),
    zwiebackSession: t.Optional(ZwiebackSessionProtoSchema),
  },
  {
    description:
      'A Principal represents something to which permissions are assigned, often but not always a user or group of some kind. It is most appropriate for use in ACLs and authorization checks. Callers should prefer to use the wrapper classes in google3/security/credentials/public/principal.h google3/java/com/google/security/credentials/Principal.java google3/security/credentials/go/principal.go unless direct proto access is essential. If you update this protocol buffer, please update the wrapper classes as well. LINT.IfChange',
  },
)

export const UserMentionDataSchema = t.Object(
  {
    email: t.Optional(t.String()),
    user: t.Optional(PrincipalProtoSchema),
    userGaiaId: t.Optional(t.String({ description: 'An unobfuscated gaia ID:' })),
    userId: t.Optional(t.String({ description: 'An obfuscated gaia ID:' })),
  },
  {
    description:
      'Person metadata, for USER_MENTION segments. Should always contain at least one of user_gaia_id, user_id, email or user. The exact set of populated fields may differ depending on the context and the level in the serving stack; for example, emails will be elided on the viewing path. But as a general rule, a proto having any one of the four is valid, subject to the standard constraints of the applied annotations -- that is, communication between servers and clients will ignore jspb.ignore fields, and communication between servers and other servers (or between servers and storage) will ignore client_only fields. For more on the annotations, see the comments in social/common/segment_annotations.proto',
  },
)

export const SegmentSchema = t.Object({
  formatting: t.Optional(FormattingSchema),
  hashtagData: t.Optional(HashtagDataSchema),
  linkData: t.Optional(LinkDataSchema),
  text: t.Optional(
    t.String({
      description:
        'Text content of the Segment. As a general rule, this field should contain the actual text that should be rendered in the UI. Thus, for a hashtag, it should be "#Foo", and for a link, it should be the display text. Clients that do not understand a particular segment type may use this text, along with the Formatting info below, as a fallback for display. The field is not required -- if all relevant information is carried in other metadata fields and there is no need for a fallback, or it is not practical for a fallback to be provided for any other reason, the field may be left blank. A standard example would be a user reference being transmitted between server layers, where a gaia-ID representation may be sufficient and there is no need for a textual fallback. In such a case, it would be valid and useful - though not required - for servers to compute and populate a fallback on the serving path.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['TEXT', 'LINE_BREAK', 'LINK', 'USER_MENTION', 'ALL_USER_MENTION', 'HASHTAG'], {
      description: 'Type of Segment.',
      default: undefined,
    }),
  ),
  userMentionData: t.Optional(UserMentionDataSchema),
})

export const ChatConserverMessageContentSchema = t.Object(
  {
    attachment: t.Optional(
      t.Array(SocialCommonAttachmentAttachmentSchema, {
        description:
          'Items attached to this message, such as photos. This should *NOT* be set by clients. It will be automatically set from media uploaded along with this request and using the information provided in existing_media.',
      }),
    ),
    segment: t.Optional(
      t.Array(SegmentSchema, {
        description:
          'The text part of the message content. Segments are concatenated together to yield the full message. A message can have zero or more segments.',
      }),
    ),
  },
  {
    description:
      'The content of a chat message, which includes 0 or more segments along with 0 or more embeds, which represent various attachment types (like photos).',
  },
)

export const BabelMessagePropsSchema = t.Object(
  {
    clientGeneratedId: t.Optional(
      t.String({
        description: 'Babel clients locally generate this ID to dedupe against the async fanout.',
      }),
    ),
    contentExtension: t.Optional(ChatContentExtensionSchema),
    deliveryMedium: t.Optional(DeliveryMediumSchema),
    eventId: t.Optional(
      t.String({
        description: 'Primary identifier used by Hangouts Classic for its events (messages).',
      }),
    ),
    messageContent: t.Optional(ChatConserverMessageContentSchema),
    wasUpdatedByBackfill: t.Optional(
      t.Boolean({
        description: 'Whether or not these message properties were backfilled by go/dinnertrain.',
      }),
    ),
  },
  {
    description:
      'Container for Babel (Hangouts Classic) only message properties. The properties here will not be consumed by Dynamite clients. They are relevant only for Hangouts Classic.',
  },
)

export const BooleanOperatorOptionsSchema = t.Object(
  {
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the boolean property. For example, if operatorName is *closed* and the property's name is *isClosed*, then queries like *closed:<value>* show results only where the value of the property named *isClosed* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for boolean properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const BooleanPropertyOptionsSchema = t.Object(
  { operatorOptions: t.Optional(BooleanOperatorOptionsSchema) },
  { description: 'The options for boolean properties.' },
)

export const BotResponseSchema = t.Object(
  {
    botId: t.Optional(UserIdSchema),
    requiredAction: t.Optional(
      t.UnionEnum(['UNKNOWN_SETUP_TYPE', 'CONFIGURATION', 'AUTHENTICATION'], {
        default: undefined,
      }),
    ),
    responseType: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN_RESPONSE_TYPE',
          'ERROR',
          'SETUP_REQUIRED',
          'DISABLED_BY_ADMIN',
          'DISABLED_BY_DEVELOPER',
          'PRIVATE',
          'APP_SUGGESTION',
        ],
        { default: undefined },
      ),
    ),
    setupUrl: t.Optional(t.String({ description: 'URL for setting up bot.' })),
  },
  {
    description:
      'Information about a bot response, branched from shared/bot_response.proto without frontend User proto as we never store it.',
  },
)

export const CheckAccessResponseSchema = t.Object({
  hasAccess: t.Optional(
    t.Boolean({ description: 'Returns true if principal has access. Returns false otherwise.' }),
  ),
})

export const OsVersionSchema = t.Object({
  majorVersion: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  minorVersion: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  tertiaryVersion: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const PossiblyTrimmedModelSchema = t.Object(
  { isTrimmed: t.Optional(t.Boolean()), model: t.Optional(t.String()) },
  {
    description:
      'This message contains either the device model, or a prefix of the device model (AKA a trimmed device model). The "is_trimmed" field indicates which one it is.',
  },
)

export const ImapSessionContextSchema = t.Object({
  app: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  deviceType: t.Optional(
    t.UnionEnum(
      [
        'UNKNOWN',
        'PC',
        'MOBILE',
        'TABLET',
        'PORTABLE_MEDIA_PLAYER',
        'TV',
        'GAME_CONSOLE',
        'MEDIA_PLAYER',
        'SMART_SPEAKER',
        'SMART_DISPLAY',
        'CONNECTED_HOME_OTHER',
        'WEARABLE',
        'GLASS',
        'CAR',
        'VR_HEADSET',
      ],
      { description: 'User agent information', default: undefined },
    ),
  ),
  guidFingerprint: t.Optional(
    t.String({
      description:
        'As agreed with Bond team, this holds the fingerprint of any "aguid" or "guid" provided by the ID command. The fingerprint should be calculated by fingerprint2011. Note that not all clients will provide aguid or guid through ID command.',
    }),
  ),
  os: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  osVersion: t.Optional(OsVersionSchema),
  possiblyTrimmedModel: t.Optional(PossiblyTrimmedModelSchema),
})

export const SessionContextSchema = t.Object({
  authTime: t.Optional(
    t.String({
      description:
        "Time at which this activity's session was authenticated, in seconds since the epoch.",
    }),
  ),
  delegateUserId: t.Optional(
    t.String({
      description:
        'Gaia ID of the authenticated user when delegate access is active. In such sessions the main gaia ID is that of the delegator, i.e. the account being accessed.',
    }),
  ),
  dusi: t.Optional(t.String({ description: 'Device User Session ID, see go/dusi.' })),
  imapSessionContext: t.Optional(ImapSessionContextSchema),
  oauthLoginId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'OAuth login ID.',
    }),
  ),
  oauthProjectId: t.Optional(
    t.String({
      description: 'The devconsole project ID of the developer who authenticated with OAuth.',
    }),
  ),
})

export const ClientContextSchema = t.Object(
  {
    clientOperationId: t.Optional(
      t.String({
        description:
          'The client operation to which this history record belongs. The notion of a client operation is provided to keep track of client operations which might span multiple transactions in the lower level.',
      }),
    ),
    clientType: t.Optional(t.String({ description: 'E.g. "pinto", "imap", "bigtop", "upload"' })),
    sessionContext: t.Optional(SessionContextSchema),
    userIp: t.Optional(
      t.String({ description: "Textual representation of the user's IP address, if available." }),
    ),
  },
  {
    description:
      'Represents the context of the client on behalf of which a HistoryRecord is produced. The ClientContext message can be used to hold context about the service client (e.g. the internal server making fusebox requests) or the user client (e.g. the IP address of the end user).',
  },
)

export const ClusterInfoSchema = t.Object(
  {
    clusterId: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of the highest priority clusters to which the thread belongs to. If this field is not present, the thread does not belong to any cluster and would be shown in the inbox, unclustered.',
      }),
    ),
    throttled: t.Optional(
      t.Boolean({
        description:
          'If the thread belongs to a grouped cluster and all of those clusters are throttled, then this field is set to true.',
      }),
    ),
  },
  {
    description:
      'ClusterInfo contains clustering related information for a particular thread that would be sent as part of the conversation view. Today, this information would be used by iOS notification server to identify whether the thread belongs to a cluster. If the thread belongs to a grouped cluster, it would identify whether the cluster is throttled.',
  },
)

export const CommunalLabelTagSchema = t.Object(
  {
    creatorUserId: t.Optional(
      t.String({
        description:
          'Gaia ID of the user who added the tag, if any. Not present for any tags automatically created by server-side processing.',
      }),
    ),
    labelId: t.Optional(
      t.String({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Example: "^*t_p" for "Pinned".',
      }),
    ),
  },
  {
    description:
      'An individual instance (or "tag") of a label configured as a communal type that\'s associated with a message.',
  },
)

export const ValueSchema = t.Object(
  {
    booleanValue: t.Optional(t.Boolean()),
    dateValue: t.Optional(DateSchema),
    doubleValue: t.Optional(t.Number({ format: 'double' })),
    integerValue: t.Optional(t.String()),
    stringValue: t.Optional(t.String()),
    timestampValue: t.Optional(t.String()),
  },
  { description: 'Definition of a single value with generic type.' },
)

export const ValueFilterSchema = t.Object({
  operatorName: t.Optional(
    t.String({
      description:
        'The `operator_name` applied to the query, such as *price_greater_than*. The filter can work against both types of filters defined in the schema for your data source: 1. `operator_name`, where the query filters results by the property that matches the value. 2. `greater_than_operator_name` or `less_than_operator_name` in your schema. The query filters the results for the property values that are greater than or less than the supplied value in the query.',
    }),
  ),
  value: t.Optional(ValueSchema),
})

export const CompositeFilterSchema = t.Recursive((Self) =>
  t.Object({
    logicOperator: t.Optional(
      t.UnionEnum(['AND', 'OR', 'NOT'], {
        description: 'The logic operator of the sub filter.',
        default: undefined,
      }),
    ),
    subFilters: t.Optional(
      t.Array(
        t.Object(
          { compositeFilter: t.Optional(Self), valueFilter: t.Optional(ValueFilterSchema) },
          {
            description:
              'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
          },
        ),
        { description: 'Sub filters.' },
      ),
    ),
  }),
)

export const FilterSchema = t.Object(
  {
    compositeFilter: t.Optional(CompositeFilterSchema),
    valueFilter: t.Optional(ValueFilterSchema),
  },
  {
    description:
      'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
  },
)

export const ContentReportJustificationSchema = t.Object({
  userJustification: t.Optional(
    t.String({
      description: 'Optional. User-generated free-text justification for the content report.',
    }),
  ),
})

export const ContentReportSchema = t.Object({
  reportCreateTimestamp: t.Optional(
    t.String({
      description:
        'The time at which the report is generated. Always populated when it is in a response.',
    }),
  ),
  reportJustification: t.Optional(ContentReportJustificationSchema),
  reportType: t.Optional(AppsDynamiteSharedContentReportTypeSchema),
  reporterUserId: t.Optional(UserIdSchema),
  revisionCreateTimestamp: t.Optional(
    t.String({
      description:
        "Create timestamp of the revisions of the message when it's reported. Always populated when it is in a response.",
    }),
  ),
})

export const ContentReportSummarySchema = t.Object(
  {
    numberReports: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of reports attached to this (revision of) message.',
      }),
    ),
    numberReportsAllRevisions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Totoal number of reports attached to all revisions of this message (i.e. since creation). Set only when the request asks for it.',
      }),
    ),
  },
  {
    description:
      'Summarized info of content reports. Usually less expensive to fetch than to fetch all detailed reports. Set only when the request asks for it.',
  },
)

export const ContextAttributeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute. It should not be empty. The maximum length is 32 characters. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The name will be normalized (lower-cased) before being matched.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'Text values of the attribute. The maximum number of elements is 10. The maximum length of an element in the array is 32 characters. The value will be normalized (lower-cased) before being matched.',
      }),
    ),
  },
  {
    description:
      'A named attribute associated with an item which can be used for influencing the ranking of the item based on the context in the request.',
  },
)

export const ItemCountByStatusSchema = t.Object({
  count: t.Optional(t.String({ description: 'Number of items matching the status code.' })),
  indexedItemsCount: t.Optional(
    t.String({
      description:
        'Number of items matching the status code for which billing is done. This excludes virtual container items from the total count. This count would not be applicable for items with ERROR or NEW_ITEM status code.',
    }),
  ),
  statusCode: t.Optional(
    t.UnionEnum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'], {
      description: 'Status of the items.',
      default: undefined,
    }),
  ),
})

export const CustomerIndexStatsSchema = t.Object(
  {
    date: t.Optional(DateSchema),
    itemCountByStatus: t.Optional(
      t.Array(ItemCountByStatusSchema, {
        description: 'Number of items aggregrated by status code.',
      }),
    ),
  },
  { description: 'Aggregation of items by status code as of the specified date.' },
)

export const QueryCountByStatusSchema = t.Object({
  count: t.Optional(t.String()),
  statusCode: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'This represents the http status code.',
    }),
  ),
})

export const CustomerQueryStatsSchema = t.Object({
  date: t.Optional(DateSchema),
  queryCountByStatus: t.Optional(t.Array(QueryCountByStatusSchema)),
})

export const CustomerSearchApplicationStatsSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'The count of search applications for the date.' })),
    date: t.Optional(DateSchema),
  },
  { description: 'Search application stats for a customer for the given date.' },
)

export const CustomerSessionStatsSchema = t.Object({
  date: t.Optional(DateSchema),
  searchSessionsCount: t.Optional(
    t.String({ description: 'The count of search sessions on the day' }),
  ),
})

export const VPCSettingsSchema = t.Object({
  project: t.Optional(
    t.String({
      description:
        'The resource name of the GCP Project to be used for VPC SC policy check. VPC security settings on this project will be honored for Cloud Search APIs after project_name has been updated through CustomerService. Format: projects/{project_id}',
    }),
  ),
})

export const CustomerSettingsSchema = t.Object(
  {
    auditLoggingSettings: t.Optional(AuditLoggingSettingsSchema),
    vpcSettings: t.Optional(VPCSettingsSchema),
  },
  { description: 'Represents settings at a customer level.' },
)

export const CustomerUserStatsSchema = t.Object({
  date: t.Optional(DateSchema),
  oneDayActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past one day' }),
  ),
  sevenDaysActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past seven days' }),
  ),
  thirtyDaysActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past thirty days' }),
  ),
})

export const GSuitePrincipalSchema = t.Object({
  gsuiteDomain: t.Optional(
    t.Boolean({
      description:
        'This principal represents all users of the Google Workspace domain of the customer.',
    }),
  ),
  gsuiteGroupEmail: t.Optional(
    t.String({ description: 'This principal references a Google Workspace group name.' }),
  ),
  gsuiteUserEmail: t.Optional(
    t.String({ description: 'This principal references a Google Workspace user account.' }),
  ),
})

export const DataSourceSchema = t.Object(
  {
    disableModifications: t.Optional(
      t.Boolean({
        description:
          'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
      }),
    ),
    disableServing: t.Optional(
      t.Boolean({ description: 'Disable serving any search or assist results.' }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. Display name of the datasource The maximum length is 300 characters.',
      }),
    ),
    indexingServiceAccounts: t.Optional(
      t.Array(t.String(), { description: 'List of service accounts that have indexing access.' }),
    ),
    itemsVisibility: t.Optional(
      t.Array(GSuitePrincipalSchema, {
        description:
          'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
      }),
    ),
    operationIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of the Long Running Operations (LROs) currently running for this schema.',
      }),
    ),
    returnThumbnailUrls: t.Optional(
      t.Boolean({
        description:
          'Can a user request to get thumbnail URI for Items indexed in this data source.',
      }),
    ),
    shortName: t.Optional(
      t.String({
        description:
          "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Datasource is a logical namespace for items to be indexed. All items must belong to a datasource. This is the prerequisite before items can be indexed into Cloud Search.',
  },
)

export const DataSourceIndexStatsSchema = t.Object(
  {
    date: t.Optional(DateSchema),
    itemCountByStatus: t.Optional(
      t.Array(ItemCountByStatusSchema, {
        description: 'Number of items aggregrated by status code.',
      }),
    ),
  },
  { description: 'Aggregation of items by status code as of the specified date.' },
)

export const FilterOptionsSchema = t.Object(
  {
    filter: t.Optional(FilterSchema),
    objectType: t.Optional(
      t.String({
        description:
          'If object_type is set, only objects of that type are returned. This should correspond to the name of the object that was registered within the definition of schema. The maximum length is 256 characters.',
      }),
    ),
  },
  { description: 'Filter options to be applied on query.' },
)

export const SourceSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Source name for content indexed by the Indexing API.' }),
    ),
    predefinedSource: t.Optional(
      t.UnionEnum(
        [
          'NONE',
          'QUERY_HISTORY',
          'PERSON',
          'GOOGLE_DRIVE',
          'GOOGLE_GMAIL',
          'GOOGLE_SITES',
          'GOOGLE_GROUPS',
          'GOOGLE_CALENDAR',
          'GOOGLE_KEEP',
        ],
        { description: 'Predefined content source for Google Apps.', default: undefined },
      ),
    ),
  },
  { description: 'Defines sources for the suggest/search APIs.' },
)

export const DataSourceRestrictionSchema = t.Object(
  {
    filterOptions: t.Optional(
      t.Array(FilterOptionsSchema, {
        description:
          'Filter options restricting the results. If multiple filters are present, they are grouped by object type before joining. Filters with the same object type are joined conjunctively, then the resulting expressions are joined disjunctively. The maximum number of elements is 20. NOTE: Suggest API supports only few filters at the moment: "objecttype", "type" and "mimetype". For now, schema specific filters cannot be used to filter suggestions.',
      }),
    ),
    source: t.Optional(SourceSchema),
  },
  { description: 'Restriction on Datasource.' },
)

export const DateOperatorOptionsSchema = t.Object(
  {
    greaterThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          'Indicates the actual string required in the query in order to isolate the date property. For example, suppose an issue tracking schema object has a property named *closeDate* that specifies an operator with an operatorName of *closedon*. For searches on that data, queries like *closedon:<value>* show results only where the value of the *closeDate* property matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the indexed datasource. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      }),
    ),
  },
  {
    description:
      'Optional. Provides a search operator for date properties. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const DatePropertyOptionsSchema = t.Object(
  { operatorOptions: t.Optional(DateOperatorOptionsSchema) },
  { description: 'The options for date properties.' },
)

export const DateValuesSchema = t.Object(
  { values: t.Optional(t.Array(DateSchema)) },
  { description: 'List of date values.' },
)

export const DebugOptionsSchema = t.Object(
  {
    enableDebugging: t.Optional(
      t.Boolean({
        description:
          'If you are asked by Google to help with debugging, set this field. Otherwise, ignore this field.',
      }),
    ),
  },
  { description: 'Shared request debug options for all cloudsearch RPC methods.' },
)

export const DeleteQueueItemsRequestSchema = t.Object({
  connectorName: t.Optional(
    t.String({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    }),
  ),
  debugOptions: t.Optional(DebugOptionsSchema),
  queue: t.Optional(t.String({ description: 'The name of a queue to delete items from.' })),
})

export const DisplayedPropertySchema = t.Object(
  {
    propertyName: t.Optional(
      t.String({
        description:
          'The name of the top-level property as defined in a property definition for the object. If the name is not a defined property in the schema, an error is given when attempting to update the schema.',
      }),
    ),
  },
  {
    description:
      'A reference to a top-level property within the object that should be displayed in search results. The values of the chosen properties is displayed in the search results along with the display label for that property if one is specified. If a display label is not specified, only the values is shown.',
  },
)

export const DoubleOperatorOptionsSchema = t.Object(
  {
    operatorName: t.Optional(
      t.String({
        description:
          'Indicates the operator name required in the query in order to use the double property in sorting or as a facet. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for double properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const DoublePropertyOptionsSchema = t.Object(
  { operatorOptions: t.Optional(DoubleOperatorOptionsSchema) },
  { description: 'The options for double properties.' },
)

export const DoubleValuesSchema = t.Object(
  { values: t.Optional(t.Array(t.Number({ format: 'double' }))) },
  { description: 'List of double values.' },
)

export const DriveFollowUpRestrictSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'FOLLOWUP_SUGGESTIONS', 'FOLLOWUP_ACTION_ITEMS'], {
        default: undefined,
      }),
    ),
  },
  { description: 'Drive follow-up search restricts (e.g. "followup:suggestions").' },
)

export const DriveLocationRestrictSchema = t.Object(
  { type: t.Optional(t.UnionEnum(['UNSPECIFIED', 'TRASHED', 'STARRED'], { default: undefined })) },
  { description: 'Drive location search restricts (e.g. "is:starred").' },
)

export const DriveMimeTypeRestrictSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        [
          'UNSPECIFIED',
          'PDF',
          'DOCUMENT',
          'PRESENTATION',
          'SPREADSHEET',
          'FORM',
          'DRAWING',
          'SCRIPT',
          'MAP',
          'IMAGE',
          'AUDIO',
          'VIDEO',
          'FOLDER',
          'ARCHIVE',
          'SITE',
        ],
        { default: undefined },
      ),
    ),
  },
  { description: 'Drive mime-type search restricts (e.g. "type:pdf").' },
)

export const DriveTimeSpanRestrictSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(
        ['UNSPECIFIED', 'TODAY', 'YESTERDAY', 'LAST_7_DAYS', 'LAST_30_DAYS', 'LAST_90_DAYS'],
        { default: undefined },
      ),
    ),
  },
  { description: 'The time span search restrict (e.g. "after:2017-09-11 before:2017-09-12").' },
)

export const DynamiteMessagesScoringInfoSchema = t.Object(
  {
    commonContactCount: t.Optional(t.String()),
    commonCountToContactListCountRatio: t.Optional(t.Number({ format: 'double' })),
    commonCountToMembershipCountRatio: t.Optional(t.Number({ format: 'double' })),
    creatorGaiaId: t.Optional(t.String()),
    creatorInSearcherContactList: t.Optional(t.Boolean()),
    crowdingMultiplier: t.Optional(t.Number({ format: 'double' })),
    dasContactCount: t.Optional(t.String()),
    finalScore: t.Optional(t.Number({ format: 'double' })),
    freshnessScore: t.Optional(t.Number({ format: 'double' })),
    joinedSpaceAffinityScore: t.Optional(t.Number({ format: 'double' })),
    lastReadTimestampAgeInDays: t.Optional(t.Number({ format: 'double' })),
    messageAgeInDays: t.Optional(t.Number({ format: 'double' })),
    messageSenderAffinityScore: t.Optional(t.Number({ format: 'double' })),
    spaceId: t.Optional(t.String()),
    spaceMembershipCount: t.Optional(t.String()),
    topicalityScore: t.Optional(t.Number({ format: 'double' })),
    unjoinedSpaceAffinityScore: t.Optional(t.Number({ format: 'double' })),
  },
  {
    description:
      'This is the proto for holding message level scoring information. This data is used for logging in query-api server and for testing purposes.',
  },
)

export const DynamiteSpacesScoringInfoSchema = t.Object(
  {
    affinityScore: t.Optional(t.Number({ format: 'double' })),
    commonContactCountAffinityScore: t.Optional(t.Number({ format: 'double' })),
    contactsIntersectionCount: t.Optional(t.Number({ format: 'double' })),
    finalScore: t.Optional(t.Number({ format: 'double' })),
    freshnessScore: t.Optional(t.Number({ format: 'double' })),
    joinedSpacesAffinityScore: t.Optional(t.Number({ format: 'double' })),
    lastMessagePostedTimestampSecs: t.Optional(t.String()),
    lastReadTimestampSecs: t.Optional(t.String()),
    memberCountScore: t.Optional(t.Number({ format: 'double' })),
    memberMetadataCount: t.Optional(t.Number({ format: 'double' })),
    messageScore: t.Optional(t.Number({ format: 'double' })),
    numAucContacts: t.Optional(t.String()),
    smallContactListAffinityScore: t.Optional(t.Number({ format: 'double' })),
    smallUnjoinedSpacesAffinityScore: t.Optional(t.Number({ format: 'double' })),
    spaceAgeInDays: t.Optional(t.Number({ format: 'double' })),
    spaceCreationTimestampSecs: t.Optional(t.String()),
    topicalityScore: t.Optional(t.Number({ format: 'double' })),
  },
  {
    description:
      'This is the proto for holding space level scoring information. This data is used for logging in query-api server and for testing purposes.',
  },
)

export const EmailAddressSchema = t.Object(
  {
    customType: t.Optional(
      t.String({
        description:
          'If the value of type is custom, this property contains the custom type string.',
      }),
    ),
    emailAddress: t.Optional(t.String({ description: 'The email address.' })),
    emailUrl: t.Optional(t.String({ description: 'The URL to send email.' })),
    primary: t.Optional(
      t.Boolean({
        description:
          "Indicates if this is the user's primary email. Only one entry can be marked as primary.",
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of the email account. Acceptable values are: "custom", "home", "other", "work".',
      }),
    ),
  },
  { description: "A person's email address." },
)

export const EnumOperatorOptionsSchema = t.Object(
  {
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the enum property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      "Used to provide a search operator for enum properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched. For example, if you provide no operator for a *priority* enum property with possible values *p0* and *p1*, a query that contains the term *p0* returns items that have *p0* as the value of the *priority* property, as well as any items that contain the string *p0* in other fields. If you provide an operator name for the enum, such as *priority*, then search users can use that operator to refine results to only items that have *p0* as this property's value, with the query *priority:p0*.",
  },
)

export const EnumValuePairSchema = t.Object(
  {
    integerValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The integer value of the EnumValuePair which must be non-negative. Optional.',
      }),
    ),
    stringValue: t.Optional(
      t.String({
        description: 'The string value of the EnumValuePair. The maximum length is 32 characters.',
      }),
    ),
  },
  {
    description:
      'The enumeration value pair defines two things: a required string value and an optional integer value. The string value defines the necessary query term required to retrieve that item, such as *p0* for a priority item. The integer value determines the ranking of that string value relative to other enumerated values for the same property. For example, you might associate *p0* with *0* and define another enum pair such as *p1* and *1*. You must use the integer value in combination with ordered ranking to set the ranking of a given value relative to other enumerated values for the same property name. Here, a ranking order of DESCENDING for *priority* properties results in a ranking boost for items indexed with a value of *p0* compared to items indexed with a value of *p1*. Without a specified ranking order, the integer value has no effect on item ranking.',
  },
)

export const EnumPropertyOptionsSchema = t.Object(
  {
    operatorOptions: t.Optional(EnumOperatorOptionsSchema),
    orderedRanking: t.Optional(
      t.UnionEnum(['NO_ORDER', 'ASCENDING', 'DESCENDING'], {
        description:
          'Used to specify the ordered ranking for the enumeration that determines how the integer values provided in the possible EnumValuePairs are used to rank results. If specified, integer values must be provided for all possible EnumValuePair values given for this property. Can only be used if isRepeatable is false.',
        default: undefined,
      }),
    ),
    possibleValues: t.Optional(
      t.Array(EnumValuePairSchema, {
        description:
          'The list of possible values for the enumeration property. All EnumValuePairs must provide a string value. If you specify an integer value for one EnumValuePair, then all possible EnumValuePairs must provide an integer value. Both the string value and integer value must be unique over all possible values. Once set, possible values cannot be removed or modified. If you supply an ordered ranking and think you might insert additional enum values in the future, leave gaps in the initial integer values to allow adding a value in between previously registered values. The maximum number of elements is 100.',
      }),
    ),
  },
  {
    description:
      'The options for enum properties, which allow you to define a restricted set of strings to match user queries, set rankings for those string values, and define an operator name to be paired with those strings so that users can narrow results to only items with a specific value. For example, for items in a request tracking system with priority information, you could define *p0* as an allowable enum value and tie this enum to the operator name *priority* so that search users could add *priority:p0* to their query to restrict the set of results to only those items indexed with the value *p0*.',
  },
)

export const EnumValuesSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), {
        description: 'The maximum allowable length for string values is 32 characters.',
      }),
    ),
  },
  { description: 'List of enum values.' },
)

export const ErrorMessageSchema = t.Object(
  { errorMessage: t.Optional(t.String()), source: t.Optional(SourceSchema) },
  { description: 'Error message per source response.' },
)

export const ErrorInfoSchema = t.Object(
  { errorMessages: t.Optional(t.Array(ErrorMessageSchema)) },
  { description: 'Error information about the response.' },
)

export const FacetBucketSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of results that match the bucket value. Counts are only returned for searches when count accuracy is ensured. Cloud Search does not guarantee facet counts for any query and facet counts might be present only intermittently, even for identical queries. Do not build dependencies on facet count existence; instead use facet ount percentages which are always returned.',
      }),
    ),
    filter: t.Optional(FilterSchema),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Percent of results that match the bucket value. The returned value is between (0-100], and is rounded down to an integer if fractional. If the value is not explicitly returned, it represents a percentage value that rounds to 0. Percentages are returned for all searches, but are an estimate. Because percentages are always returned, you should render percentages instead of counts.',
      }),
    ),
    value: t.Optional(ValueSchema),
  },
  {
    description:
      'A bucket in a facet is the basic unit of operation. A bucket can comprise either a single value OR a contiguous range of values, depending on the type of the field bucketed. FacetBucket is currently used only for returning the response object.',
  },
)

export const IntegerFacetingOptionsSchema = t.Object(
  {
    integerBuckets: t.Optional(
      t.Array(t.String(), {
        description:
          'Buckets for given integer values should be in strictly ascending order. For example, if values supplied are (1,5,10,100), the following facet buckets will be formed {<1, [1,5), [5-10), [10-100), >=100}.',
      }),
    ),
  },
  { description: 'Used to specify integer faceting options.' },
)

export const FacetOptionsSchema = t.Object(
  {
    integerFacetingOptions: t.Optional(IntegerFacetingOptionsSchema),
    numFacetBuckets: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of facet buckets that should be returned for this facet. Defaults to 10. Maximum value is 100.',
      }),
    ),
    objectType: t.Optional(
      t.String({
        description:
          'If object_type is set, only those objects of that type will be used to compute facets. If empty, then all objects will be used to compute facets.',
      }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      }),
    ),
    sourceName: t.Optional(
      t.String({
        description:
          'Source name to facet on. Format: datasources/{source_id} If empty, all data sources will be used.',
      }),
    ),
  },
  {
    description:
      'Specifies operators to return facet results for. There will be one FacetResult for every source_name/object_type/operator_name combination.',
  },
)

export const FacetResultSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(FacetBucketSchema, {
        description:
          'FacetBuckets for values in response containing at least a single result with the corresponding filter.',
      }),
    ),
    objectType: t.Optional(
      t.String({ description: 'Object type for which facet results are returned. Can be empty.' }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      }),
    ),
    sourceName: t.Optional(
      t.String({
        description: 'Source name for which facet results are returned. Will not be empty.',
      }),
    ),
  },
  { description: 'Source specific facet response' },
)

export const FieldViolationSchema = t.Object({
  description: t.Optional(t.String({ description: 'The description of the error.' })),
  field: t.Optional(t.String({ description: 'Path of field with violation.' })),
})

export const FilterCreatedSchema = t.Object({}, { description: 'A filter was created.' })

export const FilterDeletedSchema = t.Object({}, { description: 'A filter was deleted.' })

export const FilterUpdateSchema = t.Object(
  {
    filterCreated: t.Optional(FilterCreatedSchema),
    filterDeleted: t.Optional(FilterDeletedSchema),
    filterId: t.Optional(t.String()),
  },
  {
    description:
      'HistoryRecord for changes associated with a filter, namely: FILTER_CREATED FILTER_DELETED',
  },
)

export const ImapsyncFolderAttributeFolderMessageFlagsSchema = t.Object({
  flagged: t.Optional(t.Boolean({ description: 'Flagged state of the message.' })),
  seen: t.Optional(t.Boolean({ description: 'Seen state of the message.' })),
})

export const ImapsyncFolderAttributeFolderMessageSchema = t.Object({
  flags: t.Optional(ImapsyncFolderAttributeFolderMessageFlagsSchema),
  uid: t.Optional(t.String({ description: 'UID of the message.' })),
})

export const FolderSchema = t.Object({
  id: t.Optional(t.String({ description: 'Folder mapping id.' })),
  message: t.Optional(
    t.Array(ImapsyncFolderAttributeFolderMessageSchema, {
      description: 'One for each copy of the message in the IMAP folder.',
    }),
  ),
})

export const FolderAttributeSchema = t.Object(
  {
    folder: t.Optional(
      t.Array(FolderSchema, {
        description: 'List of all IMAP folders where the message presents.',
      }),
    ),
  },
  { description: 'This is the content of //imapsync/folder attribute.' },
)

export const FreshnessOptionsSchema = t.Object(
  {
    freshnessDuration: t.Optional(
      t.String({
        description:
          'The duration after which an object should be considered stale. The default value is 180 days (in seconds).',
      }),
    ),
    freshnessProperty: t.Optional(
      t.String({
        description:
          'This property indicates the freshness level of the object in the index. If set, this property must be a top-level property within the property definitions and it must be a timestamp type or date type. Otherwise, the Indexing API uses updateTime as the freshness indicator. The maximum length is 256 characters. When a property is used to calculate freshness, the value defaults to 2 years from the current time.',
      }),
    ),
  },
  {
    description:
      'Indicates which freshness property to use when adjusting search ranking for an item. Fresher, more recent dates indicate higher quality. Use the freshness option property that best works with your data. For fileshare documents, last modified time is most relevant. For calendar event data, the time when the event occurs is a more relevant freshness indicator. In this way, calendar events that occur closer to the time of the search query are considered higher quality and ranked accordingly.',
  },
)

export const ImapUidsReassignSchema = t.Object({
  labelId: t.Optional(t.String({ description: 'Label' })),
  messageId: t.Optional(t.Array(t.String(), { description: 'The message Ids' })),
})

export const ImapUpdateSchema = t.Object(
  { imapUidsReassign: t.Optional(ImapUidsReassignSchema) },
  { description: 'HistoryRecord for changes associated with IMAP, namely: IMAP_UIDS_REASSIGN' },
)

export const LabelCreatedSchema = t.Object({}, { description: 'A label was created.' })

export const LabelDeletedSchema = t.Object({}, { description: 'A label was deleted.' })

export const LabelRenamedSchema = t.Object(
  { oldCanonicalName: t.Optional(t.String()) },
  { description: 'A label was renamed.' },
)

export const LabelUpdatedSchema = t.Object(
  {},
  { description: 'A label pref was updated outside of a rename, create, or delete.' },
)

export const LabelUpdateSchema = t.Object(
  {
    canonicalName: t.Optional(t.String()),
    labelCreated: t.Optional(LabelCreatedSchema),
    labelDeleted: t.Optional(LabelDeletedSchema),
    labelId: t.Optional(t.String()),
    labelRenamed: t.Optional(LabelRenamedSchema),
    labelUpdated: t.Optional(LabelUpdatedSchema),
    syncId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  {
    description:
      'HistoryRecord for changes associated with a label, namely: LABEL_CREATED LABEL_DELETED LABEL_RENAMED LABEL_UPDATED',
  },
)

export const FuseboxPrefUpdatePreStateSchema = t.Object(
  { value: t.Optional(t.String({ format: 'byte' })) },
  { description: 'If the Value field is not set this means the pref did not exist.' },
)

export const PrefDeletedSchema = t.Object({}, { description: 'PREF_DELETED' })

export const PrefWrittenSchema = t.Object(
  { value: t.Optional(t.String({ format: 'byte' })) },
  { description: 'PREF_WRITTEN' },
)

export const PrefUpdateSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the affected preference.' })),
    preState: t.Optional(FuseboxPrefUpdatePreStateSchema),
    prefDeleted: t.Optional(PrefDeletedSchema),
    prefWritten: t.Optional(PrefWrittenSchema),
  },
  {
    description:
      'HistoryRecord for changes associated with prefs, namely: PREF_WRITTEN PREF_DELETED',
  },
)

export const LabelAddedSchema = t.Object(
  {
    labelId: t.Optional(t.String()),
    labelName: t.Optional(t.String()),
    messageKeys: t.Optional(t.Array(MultiKeySchema)),
    syncId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  { description: 'A label was added to some (subset of the) messages in this thread.' },
)

export const LabelRemovedSchema = t.Object(
  {
    labelId: t.Optional(t.String()),
    labelName: t.Optional(t.String()),
    messageKeys: t.Optional(t.Array(MultiKeySchema)),
    syncId: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  { description: 'A label was removed from some (subset of the) messages in this thread.' },
)

export const MessageAddedSchema = t.Object(
  {
    attributeIds: t.Optional(t.Array(t.String())),
    labelIds: t.Optional(t.Array(t.String())),
    messageKey: t.Optional(MultiKeySchema),
    syncIds: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'Note that there can be fewer sync ids than label ids.',
      }),
    ),
  },
  { description: 'A message was added. Specifying id and initial labels.' },
)

export const ImapSyncDeleteSchema = t.Object(
  { mappings: t.Optional(FolderAttributeSchema), msgId: t.Optional(t.String()) },
  {
    description:
      'Message delete history record extension that exports //imapsync/folder attribute of deleted messages which have ^is label.',
  },
)

export const WonderMessageMappingSchema = t.Object(
  {
    wonderCardMessageId: t.Optional(
      t.Array(t.String(), {
        description:
          'List of wonder card (client-generated) message IDs generated based on the original message.',
      }),
    ),
  },
  {
    description:
      'Card mapping attached to original message as an attribute stored at /wonder/message_mapping/{vertical} Next ID: 2',
  },
)

export const WonderCardDeleteSchema = t.Object(
  {
    messageMappings: t.Optional(
      t.Record(t.String(), WonderMessageMappingSchema, {
        description:
          'Contains <{@code WonderCardType} enum value, value of /wonder/message_mapping/{vertical} attribute of deleted message> pairs.',
      }),
    ),
    msgId: t.Optional(t.String({ description: 'Message ID of the original deleted message' })),
  },
  {
    description:
      'Message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have any smartmail label (eg. ^cob_sm_invoice). go/how-dd-card-deletion',
  },
)

export const MessageDeletedSchema = t.Object(
  {
    imapSyncMappings: t.Optional(
      t.Array(ImapSyncDeleteSchema, {
        description:
          "Value of coproc's message delete history record extension that exports /imapsync/folder attribute of deleted messages which have ^is label.",
      }),
    ),
    messageKeys: t.Optional(t.Array(MultiKeySchema)),
    wonderCardMappings: t.Optional(
      t.Array(WonderCardDeleteSchema, {
        description:
          "Value of coproc's message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have smartmail label (eg. ^cob_sm_invoice, etc).",
      }),
    ),
  },
  { description: 'Some (subset of the) messages in this thread were deleted.' },
)

export const PreStateSchema = t.Object(
  {
    labelIds: t.Optional(t.Array(t.String())),
    messageKey: t.Optional(MultiKeySchema),
    syncIds: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'Note that there can be fewer sync ids than label ids.',
      }),
    ),
    threadKey: t.Optional(MultiKeySchema),
  },
  {
    description:
      'State of the thread previous to the update. This really just describes the label state of all messages before the update.',
  },
)

export const ThreadKeySetSchema = t.Object(
  {
    messageKeys: t.Optional(
      t.Array(MultiKeySchema, { description: 'Messages on which the thread_key was changed.' }),
    ),
    newThreadKey: t.Optional(MultiKeySchema),
  },
  { description: 'The ThreadKey was set on some (subset of the) messages in this thread.' },
)

export const TopicStateSchema = t.Object(
  {
    labelIdMessageCount: t.Optional(
      t.Record(
        t.String(),
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        {
          description:
            'Map of label => count of topic constituent messages with label These only contain counts of labels that are relevant for topic normalization/denormalization. Eg. If a topic thread has 5 constituents, 4 of which are in inbox, this will contain ^i => 4. Some labels of interest are archive, inbox, trash, spam, etc.',
        },
      ),
    ),
    numConstituents: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of constituents for this entity.',
      }),
    ),
  },
  { description: 'State of an topic thread as maintained within Tingle.' },
)

export const TopicStateUpdateSchema = t.Object({ topicState: t.Optional(TopicStateSchema) })

export const ThreadUpdateSchema = t.Object(
  {
    attributeRemoved: t.Optional(AttributeRemovedSchema),
    attributeSet: t.Optional(AttributeSetSchema),
    labelAdded: t.Optional(LabelAddedSchema),
    labelRemoved: t.Optional(LabelRemovedSchema),
    lastHistoryRecordId: t.Optional(
      t.String({
        description: 'Indicates the record id of the last operation that modified this thread.',
      }),
    ),
    messageAdded: t.Optional(MessageAddedSchema),
    messageDeleted: t.Optional(MessageDeletedSchema),
    originalThreadKey: t.Optional(MultiKeySchema),
    preState: t.Optional(
      t.Array(PreStateSchema, {
        description:
          'The PreStates of all messages before the transaction. These are suppressed if the client requested that prestates not be included in the output of the GetHistoryRequest.',
      }),
    ),
    threadKey: t.Optional(MultiKeySchema),
    threadKeySet: t.Optional(ThreadKeySetSchema),
    threadLocator: t.Optional(t.String({ description: 'Thread PLID' })),
    topicStateUpdate: t.Optional(TopicStateUpdateSchema),
  },
  {
    description:
      'HistoryRecord for changes associated with a thread, namely: MESSAGE_ADDED MESSAGE_DELETED LABEL_ADDED LABEL_REMOVED ATTRIBUTE_SET ATTRIBUTE_REMOVED THREAD_KEY_SET All label_ids refer to the (unchanging) value as defined by the Label.id field in labels.proto. In particular, it is *not* the canonical_name.',
  },
)

export const TransactionContextSchema = t.Object(
  {
    endingRecordId: t.Optional(
      t.String({
        description:
          'The last HistoryRecord of the transaction. Note that this may correspond to a record that is filtered by Tingle (and thus not returned to the client). See http://b/9513464.',
      }),
    ),
    startingRecordId: t.Optional(
      t.String({
        description:
          'The first HistoryRecord of the transaction. Note that this may be a record of type INTERNAL.',
      }),
    ),
    writeTimestampUs: t.Optional(
      t.String({ description: 'The microsecond timestamp of the transaction.' }),
    ),
  },
  {
    description:
      'Storage information pertaining to the transaction with which a HistoryRecord is associated.',
  },
)

export const TransactionDebugInfoSchema = t.Object(
  {},
  {
    description:
      'HistoryRecord for debug info associated with the transaction, namely: TXN_DEBUG_INFO TODO(b/143845917) This is a short-term workaround for unblocking fusebox writes migration. Clean up the code or land a long-term solution after the rollout. go/diff-to-historyrecord',
  },
)

export const HistoryRecordSchema = t.Object({
  clientContext: t.Optional(ClientContextSchema),
  filterUpdate: t.Optional(FilterUpdateSchema),
  imapUpdate: t.Optional(ImapUpdateSchema),
  labelUpdate: t.Optional(LabelUpdateSchema),
  prefUpdate: t.Optional(PrefUpdateSchema),
  recordId: t.Optional(
    t.String({
      description:
        'Each HistoryRecord has a unique id. Ids are monotonically increasing, and not necessarily contiguous.',
    }),
  ),
  threadUpdate: t.Optional(ThreadUpdateSchema),
  transactionContext: t.Optional(TransactionContextSchema),
  txnDebugInfo: t.Optional(TransactionDebugInfoSchema),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const HistorySchema = t.Object(
  { record: t.Optional(t.Array(HistoryRecordSchema)) },
  { description: 'The most recent history records associated with the item.' },
)

export const LabelsSchema = t.Object({
  displayName: t.Optional(
    t.Array(t.String(), {
      description:
        'The display name of the labels. This is populated (instead of the id) when the request fetch_spec has LABEL_DISPLAY_NAMES.',
    }),
  ),
  id: t.Optional(
    t.Array(t.String(), {
      description: 'The ids of the labels attached to the Item, e.g. "^i", "^x_1"',
    }),
  ),
})

export const ReferenceSchema = t.Object(
  {
    blobId: t.Optional(t.String()),
    contentType: t.Optional(t.String()),
    hash: t.Optional(t.String()),
    key: t.Optional(t.String({ description: 'LINT.IfChange' })),
    name: t.Optional(
      t.String({
        description:
          'LINT.ThenChange(//depot/google3/storage/slice/production/gmail/ user_data_tables.pi)',
      }),
    ),
    size: t.Optional(t.String()),
  },
  {
    description:
      'All fields in this proto are now columns in spanner see google3/storage/slice/production/gmail/user_data_tables.pi for documentation.',
  },
)

export const ReferencesSchema = t.Object({ references: t.Optional(t.Array(ReferenceSchema)) })

export const MatchInfoSchema = t.Object({
  matchingImageReferenceKey: t.Optional(
    t.Array(t.String(), {
      description: 'Reference keys for image attachments that matches search query.',
    }),
  ),
})

export const ItemPartsSchema = t.Object(
  {},
  {
    description:
      'Container for type-specific extensions of an Item. This protobuf is defined in a separate file to allow types to reference/extend the message without depending on other fusebox protobufs. See items.proto.',
  },
)

export const JobsettedServerSpecSchema = t.Object(
  {
    portName: t.Optional(
      t.String({
        description: 'E.g. "gateway", "stubby" etc. Leave unset to use the default unnamed port.',
      }),
    ),
    serverName: t.Optional(
      t.String({ description: 'E.g. "satellite-server", "bigtop-sync", etc.' }),
    ),
  },
  { description: 'Identifies a jobsetted server as a target for Trigger dispatch.' },
)

export const MessageSetSchema = t.Object(
  {},
  { description: "This is proto2's version of MessageSet." },
)

export const RpcOptionsSchema = t.Object(
  { requestExtensions: t.Optional(MessageSetSchema) },
  { description: 'Options for Triggers dispatched via RPC.' },
)

export const TriggerActionSchema = t.Object({
  action: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  data: t.Optional(
    t.String({
      format: 'byte',
      description: 'Clients should use extensions on the Trigger message instead.',
    }),
  ),
  dataInt: t.Optional(t.String()),
})

export const TriggerKeySchema = t.Object(
  {
    instanceId: t.Optional(
      t.String({
        description:
          'Identifier to distinguish multiple Triggers of the same type (per message or per account).',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A non-empty string that identifies the type of Trigger. Triggers of the same type may be batched together. The universe of values for the type field should be finite as it is used as a stats key.',
      }),
    ),
  },
  {
    description:
      'A TriggerKey (type + instance_id) uniquely identifies a trigger within a message for a message-trigger and within an account for an account-trigger.',
  },
)

export const TriggerSchema = t.Object({
  actionType: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description:
        'Each dispatcher should use an enum to for the actions that it supports. If a dispatcher has only one action, this does not need to be set. (It can be expanded later, defining the default behaviour as type 0.) For purposes such as batching, the type of a trigger is (dispatcher, action_type).',
    }),
  ),
  batchTimeUs: t.Optional(
    t.String({
      description:
        'Maximum possible delay in micros that can be tolerated so triggers can be batched, which makes processing more efficient compared to firing triggers individually. Note that the actual fire time will be somewhere in the timerange interval [fire_time_us, fire_time_us + batch_time_us).',
    }),
  ),
  dispatchId: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Must be set for DISPATCHER_STUBBY_DISPATCHER.',
    }),
  ),
  dispatcher: t.Optional(
    t.UnionEnum(
      [
        'DISPATCHER_COPROC',
        'DISPATCHER_JOBSETTED_PRIMARY',
        'DISPATCHER_STRATUS',
        'DISPATCHER_TASKS_SERVER',
        'DISPATCHER_STUBBY_DISPATCHER',
        'DISPATCHER_CS',
      ],
      { description: 'Which server should interpret action_type.', default: undefined },
    ),
  ),
  fireTimeUs: t.Optional(
    t.String({
      description:
        'Earliest time to fire at in microseconds. The actual time that the trigger will fire will be in the timerange: [fire_time_us, fire_time_us + batch_time_us).',
    }),
  ),
  jobsettedServerSpec: t.Optional(JobsettedServerSpecSchema),
  key: t.Optional(t.String({ description: 'The trigger key, if applicable.' })),
  rpcOptions: t.Optional(RpcOptionsSchema),
  sliceFireTimeUs: t.Optional(
    t.String({
      description:
        'The slice_fire_time_us is automatically computed and stored as part of the trigger write. It represents the exact fire time at which the trigger will be queued to fire and will satisfy fire_time_us < slice_fire_time_us <= fire_time_us + batch_time_us Triggers have an index row in the slice trigger index with the row prefix matching this time. Note that this field is internal to gmail_cp and is ignored if set by external clients when adding / updating triggers.',
    }),
  ),
  triggerAction: t.Optional(TriggerActionSchema),
  triggerKey: t.Optional(TriggerKeySchema),
})

export const TriggersSchema = t.Object({
  triggers: t.Optional(t.Array(TriggerSchema, { description: 'A list of triggers.' })),
})

export const FuseboxItemSchema = t.Object(
  {
    attributes: t.Optional(AttributesSchema),
    creationTimeMicroseconds: t.Optional(
      t.String({ description: 'The creation time of the Item in micro seconds.' }),
    ),
    history: t.Optional(HistorySchema),
    itemKey: t.Optional(MultiKeySchema),
    labels: t.Optional(LabelsSchema),
    lastModificationTimeUs: t.Optional(
      t.String({
        description:
          'The modification time of the Item in micro seconds. Modifications to the message include label addition, deletion, etc.',
      }),
    ),
    lockerReferences: t.Optional(ReferencesSchema),
    matchInfo: t.Optional(MatchInfoSchema),
    parts: t.Optional(ItemPartsSchema),
    readTs: t.Optional(
      t.String({
        description:
          'The read timestamp at which this item was read. This is a temporary field used to check if two items streamed during dual reading were read at the same timestamp. This will be populated by Fusebox RPCs. "DO NOT USE UNLESS YOU TALK TO FUSEBOX TEAM (gmail-fusebox@)".',
      }),
    ),
    references: t.Optional(ReferencesSchema),
    snippet: t.Optional(
      t.String({ description: 'The snippet is a brief bit of text describing this item.' }),
    ),
    threadKey: t.Optional(MultiKeySchema),
    threadLocator: t.Optional(
      t.String({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      }),
    ),
    triggers: t.Optional(TriggersSchema),
    version: t.Optional(
      t.String({
        description: 'The latest history operation id that resulted in a mutation of the item.',
      }),
    ),
  },
  {
    description:
      'The Item message is the read interface for user data (traditionally referred to as a "message", such as a mail message or a chat message, but generalized to encompass other types such as tasks) and stored in Tingle. Each Item is associated with a single Thread. An Item contains three classes of data. (1): Item "fields" are common to items of all message types (e.g. mail, chat, task, etc.) and are identified by the ItemFieldSpec.FetchType enum when fetching Items. (2): Item "attributes" represent data associated with an Item that is stored on behalf of the client but to which the fusebox and storage layers are otherwise agnostic. (3): Item "parts" are application-defined protocol buffers that affect how the Item is indexed. Item parts are referenced as extensions to the ItemParts message. By default the application specifies the index terms associated with an Item part. For performance sensitive applications, the storage layer can be modified to understand and index data types natively.',
  },
)

export const RankSchema = t.Object(
  {
    primary: t.Optional(
      t.String({
        description:
          'The primary rank is the most significant rank member. This rank element should always be present. Items with higher primary rank are always considered of higher rank than those of lower primary rank.',
      }),
    ),
    secondary: t.Optional(
      t.String({
        description:
          'The secondary rank may be used to rank items of identical primary rank. This rank element should always be present.',
      }),
    ),
  },
  {
    description:
      'The rank contains a tuple of numbers which may be used as a general sort order. The rank should be treated as an ordered set of numbers, where the ordering is done in descending order of the most significant rank member. For example, given the following ranks described as (primary, secondary): (1,1), (1,2), (2,2) (2,1) The descending rank-order is: (2,2) > (2,1) > (1,2) > (1,1)',
  },
)

export const FuseboxItemThreadMatchInfoSchema = t.Object(
  {
    clusterId: t.Optional(
      t.String({
        description:
          'If SearchQuery.Options.Clustering is present, the query will be treated as a cluster query, and this field may be populated with the cluster ID of the cluster to which this thread belongs, if any. The cluster ID will be a label on the message.',
      }),
    ),
    lastMatchingItemId: t.Optional(
      t.String({
        description:
          'The server id of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
      }),
    ),
    lastMatchingItemKey: t.Optional(MultiKeySchema),
    matchingItemKey: t.Optional(
      t.Array(MultiKeySchema, {
        description:
          'If SearchQuery.Options.compute_matching_items_per_thread, this field will contain the keys of all items that matched the query, in ascending order. Note that this option requires extra computation.',
      }),
    ),
    rank: t.Optional(RankSchema),
  },
  {
    description:
      'In the context of a search, the MatchInfo contains information about which Items matched the query.',
  },
)

export const GetCustomerIndexStatsResponseSchema = t.Object({
  averageIndexedItemCount: t.Optional(
    t.String({
      description: 'Average item count for the given date range for which billing is done.',
    }),
  ),
  stats: t.Optional(
    t.Array(CustomerIndexStatsSchema, {
      description: 'Summary of indexed item counts, one for each day in the requested range.',
    }),
  ),
})

export const GetCustomerQueryStatsResponseSchema = t.Object({
  stats: t.Optional(t.Array(CustomerQueryStatsSchema)),
  totalQueryCount: t.Optional(
    t.String({
      description: 'Total successful query count (status code 200) for the given date range.',
    }),
  ),
})

export const GetCustomerSearchApplicationStatsResponseSchema = t.Object(
  {
    averageSearchApplicationCount: t.Optional(
      t.String({ description: 'Average search application count for the given date range.' }),
    ),
    stats: t.Optional(
      t.Array(CustomerSearchApplicationStatsSchema, {
        description: 'Search application stats by date.',
      }),
    ),
  },
  { description: 'Response format for search application stats for a customer.' },
)

export const GetCustomerSessionStatsResponseSchema = t.Object({
  stats: t.Optional(t.Array(CustomerSessionStatsSchema)),
})

export const GetCustomerUserStatsResponseSchema = t.Object({
  stats: t.Optional(t.Array(CustomerUserStatsSchema)),
})

export const GetDataSourceIndexStatsResponseSchema = t.Object({
  averageIndexedItemCount: t.Optional(
    t.String({
      description: 'Average item count for the given date range for which billing is done.',
    }),
  ),
  stats: t.Optional(
    t.Array(DataSourceIndexStatsSchema, {
      description: 'Summary of indexed item counts, one for each day in the requested range.',
    }),
  ),
})

export const SearchApplicationQueryStatsSchema = t.Object(
  {
    date: t.Optional(DateSchema),
    queryCountByStatus: t.Optional(t.Array(QueryCountByStatusSchema)),
  },
  { description: 'Search application level query stats per date' },
)

export const GetSearchApplicationQueryStatsResponseSchema = t.Object(
  {
    stats: t.Optional(
      t.Array(SearchApplicationQueryStatsSchema, {
        description: 'Query stats per date for a search application.',
      }),
    ),
    totalQueryCount: t.Optional(
      t.String({
        description: 'Total successful query count (status code 200) for the given date range.',
      }),
    ),
  },
  {
    description:
      'Response format for getting query stats for a search application between given dates.',
  },
)

export const SearchApplicationSessionStatsSchema = t.Object({
  date: t.Optional(DateSchema),
  searchSessionsCount: t.Optional(
    t.String({ description: 'The count of search sessions on the day' }),
  ),
})

export const GetSearchApplicationSessionStatsResponseSchema = t.Object({
  stats: t.Optional(t.Array(SearchApplicationSessionStatsSchema)),
})

export const SearchApplicationUserStatsSchema = t.Object({
  date: t.Optional(DateSchema),
  oneDayActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past one day' }),
  ),
  sevenDaysActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past seven days' }),
  ),
  thirtyDaysActiveUsersCount: t.Optional(
    t.String({ description: 'The count of unique active users in the past thirty days' }),
  ),
})

export const GetSearchApplicationUserStatsResponseSchema = t.Object({
  stats: t.Optional(t.Array(SearchApplicationUserStatsSchema)),
})

export const IdSchema = t.Object(
  {
    creatorUserId: t.Optional(
      t.String({
        description:
          'The User account in which the DirEntry was originally created. If name_space==GAIA, then it\'s the gaia_id of the user this id is referring to. This field should really be called the "bucket ID", not the creator ID. In some circumstances, such as copying a Google Docs file, a user can create an item in a different user\'s bucket, so it should not be relied upon for anything other than bucket location. To look up the requesting user who initially created item, use the `creator_id` DirEntry field instead.',
      }),
    ),
    localId: t.Optional(
      t.String({
        description:
          "The local identifier for the DirEntry (local to the creator's account). local_id + app_name is guaranteed to be unique within the creator account, but not across all User accounts. The string is case sensitive. Ignore if name_space==GAIA. NB For name_space==COSMO, all local_id's should be defined in google3/java/com/google/storage/cosmo/server/api/SpecialObjectIds.java as they have a special predefined meaning. See cosmo.client.CosmoIdFactory.createObjectId(long,String) for IMPORTANT recommendations when generating IDs.",
      }),
    ),
    nameSpace: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The name space in which this id is unique (typically the application that created it). Values should be drawn from the above enum, but for experimentation, use values greater than 1000.',
      }),
    ),
  },
  {
    description:
      'Identifies a particular object, including both Users and DirEntries. This Id is unique across the entire server instance, such as the production or qa instance.',
  },
)

export const ShareScopeSchema = t.Object({
  domain: t.Optional(
    t.String({
      description:
        'If scope is DOMAIN, this field contains the dasher domain, for example "google.com".',
    }),
  ),
  scope: t.Optional(
    t.UnionEnum(['UNKNOWN', 'PRIVATE', 'LIMITED', 'EXTENDED', 'DASHER_DOMAIN', 'PUBLIC'], {
      description: 'The scope to which the content was shared.',
      default: undefined,
    }),
  ),
})

export const GoogleDocsResultInfoSchema = t.Object(
  {
    attachmentSha1: t.Optional(
      t.String({ description: 'The SHA1 hash of the object in Drive, if any.' }),
    ),
    cosmoId: t.Optional(IdSchema),
    cosmoNameSpace: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For Cosmo objects, the Cosmo namespace the object was in. This allows downstream clients to identify whether a document was created in Writely or Kix, Presently or Punch, or whether it was uploaded from GDrive. See storage_cosmo.Id.NAME_SPACE for a list of all Cosmo name spaces.',
      }),
    ),
    encryptedId: t.Optional(
      t.String({
        description:
          'The encrypted (user-visible) id of this object. Knowing the id is sufficient to create a canonical URL for this document.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'The mimetype of the document.' })),
    shareScope: t.Optional(ShareScopeSchema),
  },
  {
    description:
      'A message containing information about a specific result. This information is passed to the scorer and beyond; in particular, GWS relies on it to format the result in the UI. Split from GoogleDocsMetadata in case we later want to reuse the message.',
  },
)

export const VideoInfoSchema = t.Object(
  {
    duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Duration of the video in milliseconds. This field can be absent for recently uploaded video or inaccurate sometimes.',
      }),
    ),
  },
  { description: 'Next tag: 2' },
)

export const TypeInfoSchema = t.Object(
  { videoInfo: t.Optional(VideoInfoSchema) },
  { description: 'Next tag: 2' },
)

export const GoogleDocsMetadataSchema = t.Object(
  {
    aclInfo: t.Optional(AclInfoSchema),
    documentType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The conceptual type (presentation, document, etc.) of this document.',
          default: undefined,
        },
      ),
    ),
    fileExtension: t.Optional(
      t.String({
        description:
          'The file extension of the document. NOTE: As of October 2018 this field is not backfilled for old documents.',
      }),
    ),
    lastContentModifiedTimestamp: t.Optional(
      t.String({
        description:
          'The last time this document was modified, in seconds since epoch. Only counts content modifications.',
      }),
    ),
    numSubscribers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Contains number of subscribers for the document.',
      }),
    ),
    numViewers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Size of untruncated viewers list.',
      }),
    ),
    resultInfo: t.Optional(GoogleDocsResultInfoSchema),
    typeInfo: t.Optional(TypeInfoSchema),
  },
  {
    description:
      'The corpus specific metadata for office-type documents, from Google Docs and other sources. This message is passed to the scorer and beyond. Next tag: 9',
  },
)

export const HtmlOperatorOptionsSchema = t.Object(
  {
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the html property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator return all items where *<value>* matches the value of any html properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for html properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const RetrievalImportanceSchema = t.Object({
  importance: t.Optional(
    t.UnionEnum(['DEFAULT', 'HIGHEST', 'HIGH', 'LOW', 'NONE'], {
      description:
        'Indicates the ranking importance given to property when it is matched during retrieval. Once set, the token importance of a property cannot be changed.',
      default: undefined,
    }),
  ),
})

export const HtmlPropertyOptionsSchema = t.Object(
  {
    operatorOptions: t.Optional(HtmlOperatorOptionsSchema),
    retrievalImportance: t.Optional(RetrievalImportanceSchema),
  },
  { description: 'The options for html properties.' },
)

export const HtmlValuesSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), {
        description: 'The maximum allowable length for html values is 2048 characters.',
      }),
    ),
  },
  { description: 'List of html values.' },
)

export const IndexItemOptionsSchema = t.Object({
  allowUnknownGsuitePrincipals: t.Optional(
    t.Boolean({
      description:
        'Specifies if the index request should allow Google Workspace principals that do not exist or are deleted.',
    }),
  ),
})

export const PrincipalSchema = t.Object(
  {
    groupResourceName: t.Optional(
      t.String({
        description:
          'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
      }),
    ),
    gsuitePrincipal: t.Optional(GSuitePrincipalSchema),
    userResourceName: t.Optional(
      t.String({
        description:
          'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
      }),
    ),
  },
  { description: 'Reference to a user, group, or domain.' },
)

export const ItemAclSchema = t.Object(
  {
    aclInheritanceType: t.Optional(
      t.UnionEnum(['NOT_APPLICABLE', 'CHILD_OVERRIDE', 'PARENT_OVERRIDE', 'BOTH_PERMIT'], {
        description:
          'Sets the type of access rules to apply when an item inherits its ACL from a parent. This should always be set in tandem with the inheritAclFrom field. Also, when the inheritAclFrom field is set, this field should be set to a valid AclInheritanceType.',
        default: undefined,
      }),
    ),
    deniedReaders: t.Optional(
      t.Array(PrincipalSchema, {
        description:
          'List of principals who are explicitly denied access to the item in search results. While principals are denied access by default, use denied readers to handle exceptions and override the list allowed readers. The maximum number of elements is 100.',
      }),
    ),
    inheritAclFrom: t.Optional(
      t.String({
        description:
          'The name of the item to inherit the Access Permission List (ACL) from. Note: ACL inheritance *only* provides access permissions to child items and does not define structural relationships, nor does it provide convenient ways to delete large groups of items. Deleting an ACL parent from the index only alters the access permissions of child items that reference the parent in the inheritAclFrom field. The item is still in the index, but may not visible in search results. By contrast, deletion of a container item also deletes all items that reference the container via the containerName field. The maximum length for this field is 1536 characters.',
      }),
    ),
    owners: t.Optional(
      t.Array(PrincipalSchema, {
        description:
          'Optional. List of owners for the item. This field has no bearing on document access permissions. It does, however, offer a slight ranking boosts items where the querying user is an owner. The maximum number of elements is 5.',
      }),
    ),
    readers: t.Optional(
      t.Array(PrincipalSchema, {
        description:
          'List of principals who are allowed to see the item in search results. Optional if inheriting permissions from another item or if the item is not intended to be visible, such as virtual containers. The maximum number of elements is 1000.',
      }),
    ),
  },
  {
    description:
      'Access control list information for the item. For more information see [Map ACLs](https://developers.google.com/cloud-search/docs/guides/acls).',
  },
)

export const UploadItemRefSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'The name of the content reference. The maximum length is 2048 characters.',
      }),
    ),
  },
  {
    description:
      'Represents an upload session reference. This reference is created via upload method. This reference is valid for 30 days after its creation. Updating of item content may refer to this uploaded content via contentDataRef.',
  },
)

export const ItemContentSchema = t.Object(
  {
    contentDataRef: t.Optional(UploadItemRefSchema),
    contentFormat: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'HTML', 'TEXT', 'RAW'], { default: undefined }),
    ),
    hash: t.Optional(
      t.String({
        description:
          'Hashing info calculated and provided by the API client for content. Can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    inlineContent: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Content that is supplied inlined within the update method. The maximum length is 102400 bytes (100 KiB).',
      }),
    ),
  },
  {
    description:
      'Content of an item to be indexed and surfaced by Cloud Search. Only UTF-8 encoded strings are allowed as inlineContent. If the content is uploaded and not binary, it must be UTF-8 encoded.',
  },
)

export const InteractionSchema = t.Object(
  {
    interactionTime: t.Optional(
      t.String({
        description:
          'The time when the user acted on the item. If multiple actions of the same type exist for a single user, only the most recent action is recorded.',
      }),
    ),
    principal: t.Optional(PrincipalSchema),
    type: t.Optional(t.UnionEnum(['UNSPECIFIED', 'VIEW', 'EDIT'], { default: undefined })),
  },
  { description: 'Represents an interaction between a user and an item.' },
)

export const SearchQualityMetadataSchema = t.Object(
  {
    quality: t.Optional(
      t.Number({
        format: 'double',
        description:
          'An indication of the quality of the item, used to influence search quality. Value should be between 0.0 (lowest quality) and 1.0 (highest quality). The default value is 0.0.',
      }),
    ),
  },
  { description: 'Additional search quality metadata of the item.' },
)

export const ItemMetadataSchema = t.Object(
  {
    containerName: t.Optional(
      t.String({
        description:
          'The name of the container for this item. Deletion of the container item leads to automatic deletion of this item. Note: ACLs are not inherited from a container item. To provide ACL inheritance for an item, use the inheritAclFrom field. The maximum length is 1536 characters.',
      }),
    ),
    contentLanguage: t.Optional(
      t.String({
        description:
          'The BCP-47 language code for the item, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. The maximum length is 32 characters.',
      }),
    ),
    contextAttributes: t.Optional(
      t.Array(ContextAttributeSchema, {
        description:
          'A set of named attributes associated with the item. This can be used for influencing the ranking of the item based on the context in the request. The maximum number of elements is 10.',
      }),
    ),
    createTime: t.Optional(
      t.String({ description: 'The time when the item was created in the source repository.' }),
    ),
    hash: t.Optional(
      t.String({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    interactions: t.Optional(
      t.Array(InteractionSchema, {
        description:
          'A list of interactions for the item. Interactions are used to improve Search quality, but are not exposed to end users. The maximum number of elements is 1000.',
      }),
    ),
    keywords: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional keywords or phrases that should match the item. Used internally for user generated content. The maximum number of elements is 100. The maximum length is 8192 characters.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'The original mime-type of ItemContent.content in the source repository. The maximum length is 256 characters.',
      }),
    ),
    objectType: t.Optional(
      t.String({
        description:
          "The type of the item. This should correspond to the name of an object definition in the schema registered for the data source. For example, if the schema for the data source contains an object definition with name 'document', then item indexing requests for objects of that type should set objectType to 'document'. The maximum length is 256 characters.",
      }),
    ),
    searchQualityMetadata: t.Optional(SearchQualityMetadataSchema),
    sourceRepositoryUrl: t.Optional(
      t.String({
        description:
          'Link to the source repository serving the data. Seach results apply this link to the title. Whitespace or special characters may cause Cloud Seach result links to trigger a redirect notice; to avoid this, encode the URL. The maximum length is 2048 characters.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of the item. If given, this will be the displayed title of the Search result. The maximum length is 2048 characters.',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'The time when the item was last modified in the source repository.',
      }),
    ),
  },
  { description: 'Available metadata fields for the item.' },
)

export const ProcessingErrorSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [
        'PROCESSING_ERROR_CODE_UNSPECIFIED',
        'MALFORMED_REQUEST',
        'UNSUPPORTED_CONTENT_FORMAT',
        'INDIRECT_BROKEN_ACL',
        'ACL_CYCLE',
      ],
      { description: 'Error code indicating the nature of the error.', default: undefined },
    ),
  ),
  errorMessage: t.Optional(t.String({ description: 'The description of the error.' })),
  fieldViolations: t.Optional(
    t.Array(FieldViolationSchema, {
      description:
        'In case the item fields are invalid, this field contains the details about the validation errors.',
    }),
  ),
})

export const RepositoryErrorSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        description:
          'Message that describes the error. The maximum allowable length of the message is 8192 characters.',
      }),
    ),
    httpStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Error codes. Matches the definition of HTTP status codes.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'UNKNOWN',
          'NETWORK_ERROR',
          'DNS_ERROR',
          'CONNECTION_ERROR',
          'AUTHENTICATION_ERROR',
          'AUTHORIZATION_ERROR',
          'SERVER_ERROR',
          'QUOTA_EXCEEDED',
          'SERVICE_UNAVAILABLE',
          'CLIENT_ERROR',
        ],
        { description: 'The type of error.', default: undefined },
      ),
    ),
  },
  { description: 'Errors when the connector is communicating to the source repository.' },
)

export const ItemStatusSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'], {
        description: 'Status code.',
        default: undefined,
      }),
    ),
    processingErrors: t.Optional(
      t.Array(ProcessingErrorSchema, {
        description: 'Error details in case the item is in ERROR state.',
      }),
    ),
    repositoryErrors: t.Optional(
      t.Array(RepositoryErrorSchema, { description: 'Repository error reported by connector.' }),
    ),
  },
  { description: "This contains item's status and any errors." },
)

export const IntegerValuesSchema = t.Object(
  { values: t.Optional(t.Array(t.String())) },
  { description: 'List of integer values.' },
)

export const TextValuesSchema = t.Object(
  {
    values: t.Optional(
      t.Array(t.String(), {
        description: 'The maximum allowable length for text values is 2048 characters.',
      }),
    ),
  },
  { description: 'List of text values.' },
)

export const TimestampValuesSchema = t.Object(
  { values: t.Optional(t.Array(t.String())) },
  { description: 'List of timestamp values.' },
)

const ObjectValuesModule = t.Module({
  ObjectValues: t.Object(
    { values: t.Optional(t.Array(t.Ref('StructuredDataObject'))) },
    { description: 'List of object values.' },
  ),
  NamedProperty: t.Object(
    {
      booleanValue: t.Optional(t.Boolean()),
      dateValues: t.Optional(DateValuesSchema),
      doubleValues: t.Optional(DoubleValuesSchema),
      enumValues: t.Optional(EnumValuesSchema),
      htmlValues: t.Optional(HtmlValuesSchema),
      integerValues: t.Optional(IntegerValuesSchema),
      name: t.Optional(
        t.String({
          description:
            'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
        }),
      ),
      objectValues: t.Optional(t.Ref('ObjectValues')),
      textValues: t.Optional(TextValuesSchema),
      timestampValues: t.Optional(TimestampValuesSchema),
    },
    {
      description:
        'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
    },
  ),
  StructuredDataObject: t.Object(
    {
      properties: t.Optional(
        t.Array(t.Ref('NamedProperty'), {
          description: 'The properties for the object. The maximum number of elements is 1000.',
        }),
      ),
    },
    { description: 'A structured data object consisting of named properties.' },
  ),
})

export const ObjectValuesSchema = ObjectValuesModule.Import('ObjectValues')

export const NamedPropertySchema = ObjectValuesModule.Import('NamedProperty')

export const StructuredDataObjectSchema = ObjectValuesModule.Import('StructuredDataObject')

export const ItemStructuredDataSchema = t.Object(
  {
    hash: t.Optional(
      t.String({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    object: t.Optional(StructuredDataObjectSchema),
  },
  { description: 'Available structured data fields for the item.' },
)

export const ItemSchema = t.Object(
  {
    acl: t.Optional(ItemAclSchema),
    content: t.Optional(ItemContentSchema),
    itemType: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'CONTENT_ITEM', 'CONTAINER_ITEM', 'VIRTUAL_CONTAINER_ITEM'], {
        description: 'The type for this item.',
        default: undefined,
      }),
    ),
    metadata: t.Optional(ItemMetadataSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the Item. Format: datasources/{source_id}/items/{item_id} This is a required field. The maximum length is 1536 characters.',
      }),
    ),
    payload: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Additional state connector can store for this item. The maximum length is 10000 bytes.',
      }),
    ),
    queue: t.Optional(
      t.String({
        description: 'Queue this item belongs to. The maximum length is 100 characters.',
      }),
    ),
    status: t.Optional(ItemStatusSchema),
    structuredData: t.Optional(ItemStructuredDataSchema),
    version: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Required. The indexing system stores the version from the datasource as a byte string and compares the Item version in the index to the version of the queued Item using lexical ordering. Cloud Search Indexing won't index or delete any queued item with a version value that is less than or equal to the version of the currently indexed item. The maximum length for this field is 1024 bytes. For information on how item version affects the deletion process, refer to [Handle revisions after manual deletes](https://developers.google.com/cloud-search/docs/guides/operations).",
      }),
    ),
  },
  {
    description:
      'Represents a single object that is an item in the search index, such as a file, folder, or a database record.',
  },
)

export const IndexItemRequestSchema = t.Object({
  connectorName: t.Optional(
    t.String({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    }),
  ),
  debugOptions: t.Optional(DebugOptionsSchema),
  indexItemOptions: t.Optional(IndexItemOptionsSchema),
  item: t.Optional(ItemSchema),
  mode: t.Optional(
    t.UnionEnum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'], {
      description: 'Required. The RequestMode for this request.',
      default: undefined,
    }),
  ),
})

export const InitializeCustomerRequestSchema = t.Object(
  {},
  { description: 'Request message for `InitializeCustomer` method.' },
)

export const IntegerOperatorOptionsSchema = t.Object(
  {
    greaterThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the greater-than operator. For example, if greaterThanOperatorName is *priorityabove* and the property's name is *priorityVal*, then queries like *priorityabove:<value>* show results only where the value of the property named *priorityVal* is greater than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the less-than operator. For example, if lessThanOperatorName is *prioritybelow* and the property's name is *priorityVal*, then queries like *prioritybelow:<value>* show results only where the value of the property named *priorityVal* is less than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for integer properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const IntegerPropertyOptionsSchema = t.Object(
  {
    integerFacetingOptions: t.Optional(IntegerFacetingOptionsSchema),
    maximumValue: t.Optional(
      t.String({
        description:
          'The maximum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values greater than the maximum are accepted and ranked with the same weight as items indexed with the maximum value.',
      }),
    ),
    minimumValue: t.Optional(
      t.String({
        description:
          'The minimum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values less than the minimum are accepted and ranked with the same weight as items indexed with the minimum value.',
      }),
    ),
    operatorOptions: t.Optional(IntegerOperatorOptionsSchema),
    orderedRanking: t.Optional(
      t.UnionEnum(['NO_ORDER', 'ASCENDING', 'DESCENDING'], {
        description:
          'Used to specify the ordered ranking for the integer. Can only be used if isRepeatable is false.',
        default: undefined,
      }),
    ),
  },
  { description: 'The options for integer properties.' },
)

export const ItemThreadSchema = t.Object(
  {
    clusterInfo: t.Optional(ClusterInfoSchema),
    item: t.Optional(
      t.Array(FuseboxItemSchema, {
        description:
          'The Items in the ItemThread. In the context of a search, the list of Items may be a subset of those that logically belong to the ItemThread. The details of which items are included are available in the ItemThreadView returned in the overall rpc response.',
      }),
    ),
    lastItemId: t.Optional(
      t.String({
        description:
          'The server id of the last item returned in the ItemThread. This can be deduced from the [item] list but is provided for convenience. When manually constructing an ItemThreadViewSpec to perform operations on the ItemThread, this value can be used as the [high_item_id_watermark].',
      }),
    ),
    matchInfo: t.Optional(FuseboxItemThreadMatchInfoSchema),
    snippet: t.Optional(
      t.String({
        description: 'A snippet summarizing the thread. This field is only populated for searches.',
      }),
    ),
    threadKey: t.Optional(MultiKeySchema),
    threadLocator: t.Optional(
      t.String({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      }),
    ),
    topicState: t.Optional(TopicStateSchema),
    version: t.Optional(
      t.String({
        description:
          'The latest history operation id that resulted in a mutation of any item in the thread.',
      }),
    ),
  },
  {
    description:
      'An ItemThread is an ordered list of Items. An ItemThread corresponds to a "conversation" in the context of mail. An Item belongs to exactly one ItemThread.',
  },
)

export const ListDataSourceResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  sources: t.Optional(t.Array(DataSourceSchema)),
})

export const ListItemNamesForUnmappedIdentityResponseSchema = t.Object({
  itemNames: t.Optional(t.Array(t.String())),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const ListItemsResponseSchema = t.Object({
  items: t.Optional(t.Array(ItemSchema)),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const QueryOperatorSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the operator' })),
    enumValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Potential list of values for the opeatror field. This field is only filled when we can safely enumerate all the possible values of this operator.',
      }),
    ),
    greaterThanOperatorName: t.Optional(
      t.String({
        description:
          'Indicates the operator name that can be used to isolate the property using the greater-than operator.',
      }),
    ),
    isFacetable: t.Optional(t.Boolean({ description: 'Can this operator be used to get facets.' })),
    isRepeatable: t.Optional(
      t.Boolean({ description: 'Indicates if multiple values can be set for this property.' }),
    ),
    isReturnable: t.Optional(
      t.Boolean({
        description:
          'Will the property associated with this facet be returned as part of search results.',
      }),
    ),
    isSortable: t.Optional(
      t.Boolean({ description: 'Can this operator be used to sort results.' }),
    ),
    isSuggestable: t.Optional(t.Boolean({ description: 'Can get suggestions for this field.' })),
    lessThanOperatorName: t.Optional(
      t.String({
        description:
          'Indicates the operator name that can be used to isolate the property using the less-than operator.',
      }),
    ),
    objectType: t.Optional(
      t.String({
        description:
          'The name of the object corresponding to the operator. This field is only filled for schema-specific operators, and is unset for common operators.',
      }),
    ),
    operatorName: t.Optional(t.String({ description: 'The name of the operator.' })),
    type: t.Optional(
      t.UnionEnum(
        ['UNKNOWN', 'INTEGER', 'DOUBLE', 'TIMESTAMP', 'BOOLEAN', 'ENUM', 'DATE', 'TEXT', 'HTML'],
        { description: 'The type of the operator.', default: undefined },
      ),
    ),
  },
  { description: 'The definition of a operator that can be used in a Search/Suggest request.' },
)

export const QuerySourceSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the data source.' })),
    operators: t.Optional(
      t.Array(QueryOperatorSchema, {
        description: 'List of all operators applicable for this source.',
      }),
    ),
    shortName: t.Optional(
      t.String({
        description:
          "A short name or alias for the source. This value can be used with the 'source' operator.",
      }),
    ),
    source: t.Optional(SourceSchema),
  },
  { description: 'List of sources that the user can search using the query API.' },
)

export const ListQuerySourcesResponseSchema = t.Object(
  { nextPageToken: t.Optional(t.String()), sources: t.Optional(t.Array(QuerySourceSchema)) },
  { description: 'List sources response.' },
)

export const SortOptionsSchema = t.Object({
  operatorName: t.Optional(
    t.String({
      description:
        'The name of the operator corresponding to the field to sort on. The corresponding property must be marked as sortable.',
    }),
  ),
  sortOrder: t.Optional(
    t.UnionEnum(['ASCENDING', 'DESCENDING'], {
      description: 'Ascending is the default sort order',
      default: undefined,
    }),
  ),
})

export const QueryInterpretationConfigSchema = t.Object(
  {
    forceDisableSupplementalResults: t.Optional(
      t.Boolean({
        description:
          'Set this flag to disable supplemental results retrieval, setting a flag here will not retrieve supplemental results for queries associated with a given search application. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for supplemental results.',
      }),
    ),
    forceVerbatimMode: t.Optional(
      t.Boolean({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental results retrieval, and usage of synonyms including custom ones. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for verbatim mode.',
      }),
    ),
  },
  { description: 'Default options to interpret user query.' },
)

export const ScoringConfigSchema = t.Object(
  {
    disableFreshness: t.Optional(
      t.Boolean({
        description:
          'Whether to use freshness as a ranking signal. By default, freshness is used as a ranking signal. Note that this setting is not available in the Admin UI.',
      }),
    ),
    disablePersonalization: t.Optional(
      t.Boolean({
        description:
          'Whether to personalize the results. By default, personal signals will be used to boost results.',
      }),
    ),
  },
  {
    description:
      'Scoring configurations for a source while processing a Search or Suggest request.',
  },
)

export const SourceCrowdingConfigSchema = t.Object(
  {
    numResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results allowed from a datasource in a result page as long as results from other sources are not exhausted. Value specified must not be negative. A default value is used if this value is equal to 0. To disable crowding, set the value greater than 100.',
      }),
    ),
    numSuggestions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of suggestions allowed from a source. No limits will be set on results if this value is less than or equal to 0.',
      }),
    ),
  },
  {
    description:
      'Set search results crowding limits. Crowding is a situation in which multiple results from the same source or host "crowd out" other results, diminishing the quality of search for users. To foster better search quality and source diversity in search results, you can set a condition to reduce repetitive results by source.',
  },
)

export const SourceScoringConfigSchema = t.Object(
  {
    sourceImportance: t.Optional(
      t.UnionEnum(['DEFAULT', 'LOW', 'HIGH'], {
        description: 'Importance of the source.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Set the scoring configuration. This allows modifying the ranking of results for a source.',
  },
)

export const SourceConfigSchema = t.Object(
  {
    crowdingConfig: t.Optional(SourceCrowdingConfigSchema),
    scoringConfig: t.Optional(SourceScoringConfigSchema),
    source: t.Optional(SourceSchema),
  },
  { description: 'Configurations for a source while processing a Search or Suggest request.' },
)

export const SearchApplicationSchema = t.Object(
  {
    dataSourceRestrictions: t.Optional(
      t.Array(DataSourceRestrictionSchema, {
        description:
          'Retrictions applied to the configurations. The maximum number of elements is 10.',
      }),
    ),
    defaultFacetOptions: t.Optional(
      t.Array(FacetOptionsSchema, {
        description:
          'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
      }),
    ),
    defaultSortOptions: t.Optional(SortOptionsSchema),
    displayName: t.Optional(
      t.String({
        description:
          'Display name of the Search Application. The maximum length is 300 characters.',
      }),
    ),
    enableAuditLog: t.Optional(
      t.Boolean({
        description:
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the Search Application. Format: searchapplications/{application_id}.',
      }),
    ),
    operationIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        readOnly: true,
      }),
    ),
    queryInterpretationConfig: t.Optional(QueryInterpretationConfigSchema),
    returnResultThumbnailUrls: t.Optional(
      t.Boolean({
        description:
          'With each result we should return the URI for its thumbnail (when applicable)',
      }),
    ),
    scoringConfig: t.Optional(ScoringConfigSchema),
    sourceConfig: t.Optional(
      t.Array(SourceConfigSchema, {
        description: 'Configuration for a sources specified in data_source_restrictions.',
      }),
    ),
  },
  { description: 'SearchApplication' },
)

export const ListSearchApplicationsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  searchApplications: t.Optional(t.Array(SearchApplicationSchema)),
})

export const UnmappedIdentitySchema = t.Object({
  externalIdentity: t.Optional(PrincipalSchema),
  resolutionStatusCode: t.Optional(
    t.UnionEnum(
      [
        'CODE_UNSPECIFIED',
        'NOT_FOUND',
        'IDENTITY_SOURCE_NOT_FOUND',
        'IDENTITY_SOURCE_MISCONFIGURED',
        'TOO_MANY_MAPPINGS_FOUND',
        'INTERNAL_ERROR',
      ],
      { description: 'The resolution status for the external identity.', default: undefined },
    ),
  ),
})

export const ListUnmappedIdentitiesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unmappedIdentities: t.Optional(t.Array(UnmappedIdentitySchema)),
})

export const MatchRangeSchema = t.Object(
  {
    end: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'End of the match in the snippet.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting position of the match in the snippet.',
      }),
    ),
  },
  { description: 'Matched range of a snippet [start, end).' },
)

export const MediaSchema = t.Object(
  { resourceName: t.Optional(t.String({ description: 'Name of the media resource.' })) },
  { description: 'Media resource.' },
)

export const MessageAttributesSchema = t.Object(
  {
    isTombstone: t.Optional(
      t.Boolean({ description: 'If true: message is a tombstone in the client. Default false.' }),
    ),
  },
  { description: 'Stores tombstone message attributes: go/tombstone-message-attributes-overview' },
)

export const PersonalLabelTagSchema = t.Object(
  {
    labelId: t.Optional(
      t.String({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Examples: "^t" for "Starred", "^nu" for "Nudged".',
      }),
    ),
  },
  {
    description:
      'An individual instance (or "tag") of a label configured as a personal type that\'s associated with a message.',
  },
)

export const PrivateMessageInfoSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(AnnotationSchema, { description: 'Annotations private to {@code userId}.' }),
    ),
    attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Attachments private to {@code userId}.' }),
    ),
    contextualAddOnMarkup: t.Optional(t.Array(GoogleChatV1ContextualAddOnMarkupSchema)),
    gsuiteIntegrationMetadata: t.Optional(t.Array(GsuiteIntegrationMetadataSchema)),
    text: t.Optional(
      t.String({
        description:
          'Text private to {@code user_id}. Initial restriction: Only one of public text or private text is rendered on the client. So if public text is set, private text is ignored.',
      }),
    ),
    userId: t.Optional(UserIdSchema),
  },
  {
    description:
      'Private message information specific to a given user. DEPRECATED: Use the privateMessageViewer field in CreateMessageInfo instead.',
  },
)

export const MessagePropsSchema = t.Object(
  { babelProps: t.Optional(BabelMessagePropsSchema) },
  {
    description:
      'Container for storing properties applicable to messages. For now (until storage consolidation is complete), it will only be used for babel props. In the future it could be used to house Dynamite properties for experimenting/rapid prototyping.',
  },
)

export const QuotedMessageMetadataSchema = t.Object(
  {
    annotations: t.ReadonlyOptional(
      t.Array(AnnotationSchema, {
        description: 'Output only. Snapshot of the annotations of the quoted message.',
        readOnly: true,
      }),
    ),
    appProfile: t.ReadonlyOptional(AppsDynamiteSharedAppProfileSchema),
    botAttachmentState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'BOT_ATTACHMENT_STATE_UNSPECIFIED',
          'BOT_ATTACHMENT_STATE_HAS_BOT_ATTACHMENT',
          'BOT_ATTACHMENT_STATE_NO_BOT_ATTACHMENT',
        ],
        {
          description:
            'Output only. The bot attachment state of the quoted message. Used by clients to display a bot attachment indicator in the UI.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    createTimeMicros: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the quoted message was posted in microseconds.',
        readOnly: true,
      }),
    ),
    creatorId: t.ReadonlyOptional(UserIdSchema),
    lastEditTimeMicros: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time when the quoted message was last edited by a user at the time when quoting action happens. Time is in microseconds.',
        readOnly: true,
      }),
    ),
    lastUpdateTimeWhenQuotedMicros: t.Optional(
      t.String({
        description:
          'The `last_update_time` of the original message when the client initiated the quote creation. This is derived from the request payload passed from clients. Used to fetch the quoted message contents at a specific time on the read path. This field is populated from storage directly.',
      }),
    ),
    messageId: t.Optional(MessageIdSchema),
    messageState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'MESSAGE_STATE_UNSPECIFIED',
          'MESSAGE_STATE_ACTIVE',
          'MESSAGE_STATE_DELETED',
          'MESSAGE_STATE_OTR_EDITED',
        ],
        {
          description:
            'Output only. The state of the quoted message. Used by clients to display tombstones for quotes that reference a deleted message.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    retentionSettings: t.ReadonlyOptional(AppsDynamiteSharedRetentionSettingsSchema),
    textBody: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Snapshot of the text body of the quoted message.',
        readOnly: true,
      }),
    ),
    updaterId: t.ReadonlyOptional(UserIdSchema),
    uploadMetadata: t.ReadonlyOptional(
      t.Array(UploadMetadataSchema, {
        description: 'Output only. Upload metadata of the quoted message.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Quote metadata: go/message-quoting-be-dd-v2. This proto is only used on the read path. For the request proto, refer to `QuotedMessagePayload`. Fields are either derived from storage directly from the Item this metadata belongs to, or is hydrated at read time from another Item read. Note: QuotedMessageMetadata proto is similar to Message proto with less field. Reasons to differtiate QuotedMessageMetadata from Message are: 1. Not all fields for original message is applicable for quoted message. (E.g. reactions, is_inline_reply, etc.), thus separting out for confusion. 2. We don't support nested message quoting. For more detailed discussion, please see http://shortn/_VsSXQb2C7P. For future reference: if your new feature/field will be supported in message quoting feature (go/chat-quoting-prd), you will need to add that field within QuotedMessageMetadata",
  },
)

export const TombstoneMetadataSchema = t.Object(
  {
    tombstoneType: t.Optional(
      t.UnionEnum(
        [
          'TOMBSTONE_UNSPECIFIED',
          'CREATOR',
          'ROOM_OWNER',
          'ADMIN',
          'APP_MESSAGE_EXPIRY',
          'CREATOR_VIA_APP',
          'ROOM_OWNER_VIA_APP',
        ],
        { description: 'Indicates the type of Tombstone.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Tombstoning is the act of leaving a contextual trace when deleting a message. See more: go/tombstone-prd, go/hub-dynamite-tombstones-server-design-v2.',
  },
)

export const MessageSchema = t.Object(
  {
    annotations: t.Optional(
      t.Array(AnnotationSchema, {
        description: 'Annotations parsed and extracted from the text body.',
      }),
    ),
    appProfile: t.Optional(AppsDynamiteSharedAppProfileSchema),
    attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Attachments parsed from incoming webhooks' }),
    ),
    attributes: t.Optional(MessageAttributesSchema),
    botResponses: t.Optional(
      t.Array(BotResponseSchema, {
        description: 'Responses from bots indicating if extra auth/config is needed.',
      }),
    ),
    communalLabels: t.Optional(
      t.Array(CommunalLabelTagSchema, {
        description:
          'Communal labels associated with a message. These exist on the message itself regardless of which user fetches them. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details.',
      }),
    ),
    contentReportSummary: t.ReadonlyOptional(ContentReportSummarySchema),
    createTime: t.Optional(
      t.String({ description: 'Time when the Message was posted in microseconds.' }),
    ),
    creatorId: t.Optional(UserIdSchema),
    deletableBy: t.Optional(
      t.UnionEnum(
        ['PERMISSION_UNSPECIFIED', 'PERMISSION_NO_ONE', 'PERMISSION_CREATOR', 'PERMISSION_MEMBER'],
        {
          description:
            'Indicates who can delete the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
          default: undefined,
        },
      ),
    ),
    deleteTime: t.Optional(
      t.String({
        description:
          'Time when the Message was deleted in microseconds. This field is set to nonzero value only for Messages deleted globally.',
      }),
    ),
    deleteTimeForRequester: t.Optional(
      t.String({
        description:
          'Time when the Message was per-user deleted by the message requester in microseconds. This field is set to nonzero value only for Message per-user deleted by the requester.',
      }),
    ),
    deletedByVault: t.Optional(
      t.Boolean({
        description:
          'Was this message deleted by Vault (Only used for Vault support) This is false if message is live or message was deleted by user.',
      }),
    ),
    dlpScanSummary: t.Optional(DlpScanSummarySchema),
    editableBy: t.Optional(
      t.UnionEnum(
        ['PERMISSION_UNSPECIFIED', 'PERMISSION_NO_ONE', 'PERMISSION_CREATOR', 'PERMISSION_MEMBER'],
        {
          description:
            'Indicates who can edit the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
          default: undefined,
        },
      ),
    ),
    fallbackText: t.Optional(
      t.String({
        description:
          'A plain-text description of the attachment, used when clients cannot display formatted attachment (e.g. mobile push notifications).',
      }),
    ),
    id: t.Optional(MessageIdSchema),
    isContentPurged: t.Optional(
      t.Boolean({
        description:
          'Whether the message is content purged. Content purged messages contain only data required for tombstone (see go/chat-infinite-tombstone). This field is only used by Vault to display tombstone and should only be set to true if the message is a tombstone.',
      }),
    ),
    isInlineReply: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates if the message is an inline reply. Set to true only if the message's ParentPath is non-NULL. Currently, only inline replies have non-NULL ParentPath. See go/chat-be-inline-reply-indicator.",
        readOnly: true,
      }),
    ),
    lastEditTime: t.Optional(
      t.String({
        description:
          'If the message was edited by a user, timestamp of the last edit, in microseconds.',
      }),
    ),
    lastUpdateTime: t.Optional(
      t.String({ description: 'Time when the Message text was last updated in microseconds.' }),
    ),
    localId: t.Optional(t.String({ description: 'A unique id specified on the client side.' })),
    messageIntegrationPayload: t.Optional(AppsDynamiteSharedMessageIntegrationPayloadSchema),
    messageOrigin: t.Optional(
      t.UnionEnum(
        [
          'ORIGIN_NOT_SET',
          'ORIGIN_DYNAMITE',
          'ORIGIN_BABEL_INTEROP_LIVE',
          'ORIGIN_BABEL_INTEROP_RETRY',
          'ORIGIN_BABEL',
          'ORIGIN_BABEL_DUAL_WRITE',
          'ORIGIN_BABEL_DUAL_WRITE_RETRY',
          'ORIGIN_BACKFILL_FROM_PAPYRUS',
          'ORIGIN_BACKFILL_FROM_GMAIL_ARCHIVE',
        ],
        { description: 'Where the message was posted from', default: undefined },
      ),
    ),
    messageState: t.Optional(
      t.UnionEnum(['PUBLIC', 'PRIVATE'], {
        description:
          'State of the message, indicating whether the message is visible to all members in the group or is only visible to the sender only, or the private_message_viewer if it is set.',
        default: undefined,
      }),
    ),
    originAppSuggestions: t.Optional(
      t.Array(AppsDynamiteSharedOriginAppSuggestionSchema, {
        description:
          'Indicates if this message contains any suggestions that were provided by any Apps.',
      }),
    ),
    personalLabels: t.Optional(
      t.Array(PersonalLabelTagSchema, {
        description:
          'Personal labels associated with a message for the viewing user. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details. NOTE: This will be unpopulated in the case of SpaceChangelog events.',
      }),
    ),
    privateMessageInfos: t.Optional(
      t.Array(PrivateMessageInfoSchema, {
        description:
          'A list of per-user private information. This is deprecated, because we no longer plan to support partially private messages or private messages for multiple users. The message_state and private_message_viewer fields should be sufficient for this infrastructure.',
      }),
    ),
    privateMessageViewer: t.Optional(UserIdSchema),
    props: t.Optional(MessagePropsSchema),
    quotedByState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'QUOTED_BY_STATE_UNSPECIFIED',
          'QUOTED_BY_STATE_HAS_BEEN_QUOTED',
          'QUOTED_BY_STATE_HAS_NOT_BEEN_QUOTED',
        ],
        {
          description:
            'Output only. Whether this message has been quoted by another message or not. Used by clients to handle message edit flows for messages that have been quoted.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    quotedMessageMetadata: t.ReadonlyOptional(QuotedMessageMetadataSchema),
    reactions: t.Optional(
      t.Array(AppsDynamiteSharedReactionSchema, {
        description:
          'A list of user reactions to this message. Ordered by the timestamp of the first reaction, ascending (oldest to newest).',
      }),
    ),
    reports: t.ReadonlyOptional(
      t.Array(ContentReportSchema, {
        description:
          'Output only. Details of content reports. Set only when the request asks for it.',
        readOnly: true,
      }),
    ),
    retentionSettings: t.Optional(AppsDynamiteSharedRetentionSettingsSchema),
    richTextFormattingType: t.Optional(
      t.UnionEnum(
        [
          'NONE',
          'MARKDOWN',
          'FORMAT_ANNOTATIONS',
          'FORMAT_ANNOTATIONS_IGNORED',
          'FORMAT_ANNOTATIONS_IGNORED_WITH_MARKDOWN',
        ],
        {
          description:
            'Used by clients to correctly log format type for message creation due to complexity with client side optimistic update (see go/content-metric-post-send-logging for details). Currently, only set by server in the message or topic creation path.',
          default: undefined,
        },
      ),
    ),
    secondaryMessageKey: t.Optional(
      t.String({
        description:
          'A client-specified string that can be used to uniquely identify a message in a space, in lieu of `id.message_id`.',
      }),
    ),
    textBody: t.Optional(t.String({ description: 'Plaintext body of the Message.' })),
    tombstoneMetadata: t.Optional(TombstoneMetadataSchema),
    updaterId: t.Optional(UserIdSchema),
    uploadMetadata: t.Optional(
      t.Array(UploadMetadataSchema, {
        description:
          'UploadMetadata b/36864213 is an ongoing effort to move UploadMetadata out of annotations field and save it to upload_metadata field only. After the migration, UploadMetadata will only be saved in this field.',
      }),
    ),
  },
  { description: 'Message posted to a Space.' },
)

export const MessageInfoSchema = t.Object({
  authorUserType: t.Optional(
    t.UnionEnum(['HUMAN', 'BOT'], {
      description: 'Message author’s user type (human/bot).',
      default: undefined,
    }),
  ),
  message: t.Optional(MessageSchema),
  searcherMembershipState: t.Optional(
    t.UnionEnum(
      ['MEMBER_UNKNOWN', 'MEMBER_INVITED', 'MEMBER_JOINED', 'MEMBER_NOT_A_MEMBER', 'MEMBER_FAILED'],
      {
        description: "Searcher's membership state in the space where the message is posted.",
        default: undefined,
      },
    ),
  ),
})

export const ResultDisplayFieldSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The display label for the property.' })),
    operatorName: t.Optional(t.String({ description: 'The operator name of the property.' })),
    property: t.Optional(NamedPropertySchema),
  },
  { description: 'Display Fields for Search Results' },
)

export const ResultDisplayLineSchema = t.Object(
  { fields: t.Optional(t.Array(ResultDisplayFieldSchema)) },
  { description: 'The collection of fields that make up a displayed line' },
)

export const ResultDisplayMetadataSchema = t.Object({
  metalines: t.Optional(
    t.Array(ResultDisplayLineSchema, {
      description: 'The metalines content to be displayed with the result.',
    }),
  ),
  objectTypeLabel: t.Optional(t.String({ description: 'The display label for the object.' })),
})

export const NameSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          "The read-only display name formatted according to the locale specified by the viewer's account or the `Accept-Language` HTTP header.",
      }),
    ),
  },
  { description: "A person's name." },
)

export const PhoneNumberSchema = t.Object(
  {
    phoneNumber: t.Optional(t.String({ description: 'The phone number of the person.' })),
    type: t.Optional(t.UnionEnum(['OTHER', 'MOBILE', 'OFFICE'], { default: undefined })),
  },
  { description: "A person's Phone Number" },
)

export const PhotoSchema = t.Object(
  { url: t.Optional(t.String({ description: 'The URL of the photo.' })) },
  { description: "A person's photo." },
)

export const PersonSchema = t.Object(
  {
    emailAddresses: t.Optional(
      t.Array(EmailAddressSchema, { description: "The person's email addresses" }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the person to provide information about. See [`People.get`](https://developers.google.com/people/api/rest/v1/people/get) from the Google People API.',
      }),
    ),
    obfuscatedId: t.Optional(t.String({ description: 'Obfuscated ID of a person.' })),
    personNames: t.Optional(t.Array(NameSchema, { description: "The person's name" })),
    phoneNumbers: t.Optional(
      t.Array(PhoneNumberSchema, { description: "The person's phone numbers" }),
    ),
    photos: t.Optional(
      t.Array(PhotoSchema, {
        description:
          "A person's read-only photo. A picture shown next to the person's name to help others recognize the person in search results.",
      }),
    ),
  },
  { description: 'Object to represent a person.' },
)

export const MetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description: 'The creation time for this document or object in the search result.',
      }),
    ),
    displayOptions: t.Optional(ResultDisplayMetadataSchema),
    fields: t.Optional(
      t.Array(NamedPropertySchema, {
        description: 'Indexed fields in structured data, returned as a generic named property.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'Mime type of the search result.' })),
    objectType: t.Optional(t.String({ description: 'Object type of the search result.' })),
    owner: t.Optional(PersonSchema),
    source: t.Optional(SourceSchema),
    thumbnailUrl: t.Optional(t.String({ description: 'The thumbnail URL of the result.' })),
    updateTime: t.Optional(
      t.String({
        description:
          'The last modified date for the object in the search result. If not set in the item, the value returned here is empty. When `updateTime` is used for calculating freshness and is not set, this value defaults to 2 years from the current time.',
      }),
    ),
  },
  { description: 'Metadata of a matched search result.' },
)

export const MetalineSchema = t.Object(
  {
    properties: t.Optional(
      t.Array(DisplayedPropertySchema, {
        description:
          'The list of displayed properties for the metaline. The maximum number of properties is 5.',
      }),
    ),
  },
  {
    description:
      'A metaline is a list of properties that are displayed along with the search result to provide context.',
  },
)

export const ObjectDisplayOptionsSchema = t.Object(
  {
    metalines: t.Optional(
      t.Array(MetalineSchema, {
        description:
          'Defines the properties that are displayed in the metalines of the search results. The property values are displayed in the order given here. If a property holds multiple values, all of the values are displayed before the next properties. For this reason, it is a good practice to specify singular properties before repeated properties in this list. All of the properties must set is_returnable to true. The maximum number of metalines is 3.',
      }),
    ),
    objectDisplayLabel: t.Optional(
      t.String({
        description:
          "The user friendly label to display in the search result to indicate the type of the item. This is OPTIONAL; if not provided, an object label isn't displayed on the context line of the search results. The maximum length is 64 characters.",
      }),
    ),
  },
  { description: 'The display options for an object.' },
)

export const ObjectOptionsSchema = t.Object(
  {
    displayOptions: t.Optional(ObjectDisplayOptionsSchema),
    freshnessOptions: t.Optional(FreshnessOptionsSchema),
    suggestionFilteringOperators: t.Optional(
      t.Array(t.String(), {
        description:
          'Operators that can be used to filter suggestions. For Suggest API, only operators mentioned here will be honored in the FilterOptions. Only TEXT and ENUM operators are supported. NOTE: "objecttype", "type" and "mimetype" are already supported. This property is to configure schema specific operators. Even though this is an array, only one operator can be specified. This is an array for future extensibility. Operators mapping to multiple properties within the same object are not supported. If the operator spans across different object types, this option has to be set once for each object definition.',
      }),
    ),
  },
  { description: 'The options for an object.' },
)

export const PropertyDisplayOptionsSchema = t.Object(
  {
    displayLabel: t.Optional(
      t.String({
        description:
          "The user friendly label for the property that is used if the property is specified to be displayed in ObjectDisplayOptions. If provided, the display label is shown in front of the property values when the property is part of the object display options. For example, if the property value is '1', the value by itself may not be useful context for the user. If the display name given was 'priority', then the user sees 'priority : 1' in the search results which provides clear context to search users. This is OPTIONAL; if not given, only the property values are displayed. The maximum length is 64 characters.",
      }),
    ),
  },
  { description: 'The display options for a property.' },
)

export const TextOperatorOptionsSchema = t.Object(
  {
    exactMatchWithOperator: t.Optional(
      t.Boolean({
        description:
          'If true, the text value is tokenized as one atomic value in operator searches and facet matches. For example, if the operator name is "genre" and the value is "science-fiction" the query restrictions "genre:science" and "genre:fiction" doesn\'t match the item; "genre:science-fiction" does. Text value matching is case-sensitive and does not remove special characters. If false, the text is tokenized. For example, if the value is "science-fiction" the queries "genre:science" and "genre:fiction" matches the item.',
      }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the text property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any text properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for text properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const TextPropertyOptionsSchema = t.Object(
  {
    operatorOptions: t.Optional(TextOperatorOptionsSchema),
    retrievalImportance: t.Optional(RetrievalImportanceSchema),
  },
  { description: 'The options for text properties.' },
)

export const TimestampOperatorOptionsSchema = t.Object(
  {
    greaterThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: t.Optional(
      t.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property. For example, if operatorName is *closedon* and the property's name is *closeDate*, then queries like *closedon:<value>* show results only where the value of the property named *closeDate* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    description:
      'Used to provide a search operator for timestamp properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export const TimestampPropertyOptionsSchema = t.Object(
  { operatorOptions: t.Optional(TimestampOperatorOptionsSchema) },
  { description: 'The options for timestamp properties.' },
)

export const ObjectPropertyOptionsSchema = t.Recursive((Self) =>
  t.Object(
    {
      subobjectProperties: t.Optional(
        t.Array(
          t.Object(
            {
              booleanPropertyOptions: t.Optional(BooleanPropertyOptionsSchema),
              datePropertyOptions: t.Optional(DatePropertyOptionsSchema),
              displayOptions: t.Optional(PropertyDisplayOptionsSchema),
              doublePropertyOptions: t.Optional(DoublePropertyOptionsSchema),
              enumPropertyOptions: t.Optional(EnumPropertyOptionsSchema),
              htmlPropertyOptions: t.Optional(HtmlPropertyOptionsSchema),
              integerPropertyOptions: t.Optional(IntegerPropertyOptionsSchema),
              isFacetable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
                }),
              ),
              isRepeatable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
                }),
              ),
              isReturnable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
                }),
              ),
              isSortable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
                }),
              ),
              isSuggestable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that the property can be used for generating query suggestions.',
                }),
              ),
              isWildcardSearchable: t.Optional(
                t.Boolean({
                  description:
                    'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
                }),
              ),
              name: t.Optional(
                t.String({
                  description:
                    'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
                }),
              ),
              objectPropertyOptions: t.Optional(Self),
              textPropertyOptions: t.Optional(TextPropertyOptionsSchema),
              timestampPropertyOptions: t.Optional(TimestampPropertyOptionsSchema),
            },
            { description: 'The definition of a property within an object.' },
          ),
          {
            description:
              'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
          },
        ),
      ),
    },
    { description: 'The options for object properties.' },
  ),
)

export const PropertyDefinitionSchema = t.Object(
  {
    booleanPropertyOptions: t.Optional(BooleanPropertyOptionsSchema),
    datePropertyOptions: t.Optional(DatePropertyOptionsSchema),
    displayOptions: t.Optional(PropertyDisplayOptionsSchema),
    doublePropertyOptions: t.Optional(DoublePropertyOptionsSchema),
    enumPropertyOptions: t.Optional(EnumPropertyOptionsSchema),
    htmlPropertyOptions: t.Optional(HtmlPropertyOptionsSchema),
    integerPropertyOptions: t.Optional(IntegerPropertyOptionsSchema),
    isFacetable: t.Optional(
      t.Boolean({
        description:
          'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
      }),
    ),
    isRepeatable: t.Optional(
      t.Boolean({
        description:
          'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
      }),
    ),
    isReturnable: t.Optional(
      t.Boolean({
        description:
          'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
      }),
    ),
    isSortable: t.Optional(
      t.Boolean({
        description:
          'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
      }),
    ),
    isSuggestable: t.Optional(
      t.Boolean({
        description: 'Indicates that the property can be used for generating query suggestions.',
      }),
    ),
    isWildcardSearchable: t.Optional(
      t.Boolean({
        description:
          'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      }),
    ),
    objectPropertyOptions: t.Optional(ObjectPropertyOptionsSchema),
    textPropertyOptions: t.Optional(TextPropertyOptionsSchema),
    timestampPropertyOptions: t.Optional(TimestampPropertyOptionsSchema),
  },
  { description: 'The definition of a property within an object.' },
)

export const ObjectDefinitionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name for the object, which then defines its type. Item indexing requests should set the objectType field equal to this value. For example, if *name* is *Document*, then indexing requests for items of type Document should set objectType equal to *Document*. Each object definition must be uniquely named within a schema. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      }),
    ),
    options: t.Optional(ObjectOptionsSchema),
    propertyDefinitions: t.Optional(
      t.Array(PropertyDefinitionSchema, {
        description:
          'The property definitions for the object. The maximum number of elements is 1000.',
      }),
    ),
  },
  { description: 'The definition for an object within a data source.' },
)

export const PeopleSuggestionSchema = t.Object(
  { person: t.Optional(PersonSchema) },
  { description: 'This field contains information about the person being suggested.' },
)

export const PollItemsRequestSchema = t.Object({
  connectorName: t.Optional(
    t.String({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    }),
  ),
  debugOptions: t.Optional(DebugOptionsSchema),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
    }),
  ),
  queue: t.Optional(
    t.String({
      description:
        "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
    }),
  ),
  statusCodes: t.Optional(
    t.Array(
      t.UnionEnum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'], {
        default: undefined,
      }),
      { description: 'Limit the items polled to the ones with these statuses.' },
    ),
  ),
})

export const PollItemsResponseSchema = t.Object({
  items: t.Optional(
    t.Array(ItemSchema, {
      description:
        'Set of items from the queue available for connector to process. These items have the following subset of fields populated: version metadata.hash structured_data.hash content.hash payload status queue',
    }),
  ),
})

export const PushItemSchema = t.Object(
  {
    contentHash: t.Optional(
      t.String({
        description:
          "Content hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    metadataHash: t.Optional(
      t.String({
        description:
          "The metadata hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    payload: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Provides additional document state information for the connector, such as an alternate repository ID and other metadata. The maximum length is 8192 bytes.',
      }),
    ),
    queue: t.Optional(
      t.String({
        description:
          'Queue to which this item belongs. The `default` queue is chosen if this field is not specified. The maximum length is 512 characters.',
      }),
    ),
    repositoryError: t.Optional(RepositoryErrorSchema),
    structuredDataHash: t.Optional(
      t.String({
        description:
          "Structured data hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['UNSPECIFIED', 'MODIFIED', 'NOT_MODIFIED', 'REPOSITORY_ERROR', 'REQUEUE'], {
        description: 'The type of the push operation that defines the push behavior.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents an item to be pushed to the indexing queue.' },
)

export const PushItemRequestSchema = t.Object({
  connectorName: t.Optional(
    t.String({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    }),
  ),
  debugOptions: t.Optional(DebugOptionsSchema),
  item: t.Optional(PushItemSchema),
})

export const QueryInterpretationSchema = t.Object({
  interpretationType: t.Optional(t.UnionEnum(['NONE', 'BLEND', 'REPLACE'], { default: undefined })),
  interpretedQuery: t.Optional(
    t.String({
      description:
        'The interpretation of the query used in search. For example, queries with natural language intent like "email from john" will be interpreted as "from:john source:mail". This field will not be filled when the reason is NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY.',
    }),
  ),
  reason: t.Optional(
    t.UnionEnum(
      [
        'UNSPECIFIED',
        'QUERY_HAS_NATURAL_LANGUAGE_INTENT',
        'NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY',
      ],
      {
        description:
          'The reason for interpretation of the query. This field will not be UNSPECIFIED if the interpretation type is not NONE.',
        default: undefined,
      },
    ),
  ),
})

export const QueryInterpretationOptionsSchema = t.Object(
  {
    disableNlInterpretation: t.Optional(
      t.Boolean({
        description:
          'Flag to disable natural language (NL) interpretation of queries. Default is false, Set to true to disable natural language interpretation. NL interpretation only applies to predefined datasources.',
      }),
    ),
    disableSupplementalResults: t.Optional(
      t.Boolean({
        description:
          'Use this flag to disable supplemental results for a query. Supplemental results setting chosen at SearchApplication level will take precedence if set to True.',
      }),
    ),
    enableVerbatimMode: t.Optional(
      t.Boolean({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental result retrieval, and usage of synonyms including custom ones. Nl interpretation will be disabled if either one of the two flags is true.',
      }),
    ),
  },
  { description: 'Options to interpret user query.' },
)

export const QueryItemSchema = t.Object(
  {
    isSynthetic: t.Optional(
      t.Boolean({
        description: 'True if the text was generated by means other than a previous user search.',
      }),
    ),
  },
  { description: 'Information relevant only to a query entry.' },
)

export const QuerySuggestionSchema = t.Object(
  {},
  {
    description:
      'This field does not contain anything as of now and is just used as an indicator that the suggest result was a phrase completion.',
  },
)

export const RequestOptionsSchema = t.Object(
  {
    debugOptions: t.Optional(DebugOptionsSchema),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. For translations. Set this field using the language set in browser or for the page. In the event that the user\'s language preference is known, set this field to the known user language. When specified, the documents in search results are biased towards the specified language. From Suggest API perspective, for 3p suggest this is used as a hint while making predictions to add language boosting.',
      }),
    ),
    searchApplicationId: t.Optional(
      t.String({
        description:
          'The ID generated when you create a search application using the [admin console](https://support.google.com/a/answer/9043922).',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Current user\'s time zone id, such as "America/Los_Angeles" or "Australia/Sydney". These IDs are defined by [Unicode Common Locale Data Repository (CLDR)](http://cldr.unicode.org/) project, and currently available in the file [timezone.xml](http://unicode.org/repos/cldr/trunk/common/bcp47/timezone.xml). This field is used to correctly interpret date and time queries. If this field is not specified, the default time zone (UTC) is used.',
      }),
    ),
  },
  { description: 'Shared request options for all RPC methods.' },
)

export const ResetSearchApplicationRequestSchema = t.Object({
  debugOptions: t.Optional(DebugOptionsSchema),
})

export const ResponseDebugInfoSchema = t.Object(
  {
    formattedDebugInfo: t.Optional(
      t.String({ description: 'General debug info formatted for display.' }),
    ),
  },
  { description: 'Debugging information about the response.' },
)

export const RestrictItemSchema = t.Object(
  {
    driveFollowUpRestrict: t.Optional(DriveFollowUpRestrictSchema),
    driveLocationRestrict: t.Optional(DriveLocationRestrictSchema),
    driveMimeTypeRestrict: t.Optional(DriveMimeTypeRestrictSchema),
    driveTimeSpanRestrict: t.Optional(DriveTimeSpanRestrictSchema),
    searchOperator: t.Optional(
      t.String({ description: 'The search restrict (e.g. "after:2017-09-11 before:2017-09-12").' }),
    ),
  },
  { description: 'Information relevant only to a restrict entry. NextId: 12' },
)

export const SourceResultCountSchema = t.Object(
  {
    hasMoreResults: t.Optional(
      t.Boolean({ description: 'Whether there are more search results for this source.' }),
    ),
    resultCountEstimate: t.Optional(
      t.String({ description: 'The estimated result count for this source.' }),
    ),
    resultCountExact: t.Optional(
      t.String({ description: 'The exact result count for this source.' }),
    ),
    source: t.Optional(SourceSchema),
  },
  { description: 'Per source result count information.' },
)

export const ResultCountsSchema = t.Object(
  {
    sourceResultCounts: t.Optional(
      t.Array(SourceResultCountSchema, {
        description: 'Result count information for each source with results.',
      }),
    ),
  },
  { description: 'Result count information' },
)

export const ResultDebugInfoSchema = t.Object(
  {
    formattedDebugInfo: t.Optional(
      t.String({ description: 'General debug info formatted for display.' }),
    ),
  },
  { description: 'Debugging information about the result.' },
)

export const SchemaSchema = t.Object(
  {
    objectDefinitions: t.Optional(
      t.Array(ObjectDefinitionSchema, {
        description:
          'The list of top-level objects for the data source. The maximum number of elements is 10.',
      }),
    ),
    operationIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of the Long Running Operations (LROs) currently running for this schema. After modifying the schema, wait for operations to complete before indexing additional content.',
      }),
    ),
  },
  { description: 'The schema definition for a data source.' },
)

export const SearchItemsByViewUrlRequestSchema = t.Object({
  debugOptions: t.Optional(DebugOptionsSchema),
  pageToken: t.Optional(
    t.String({
      description: 'The next_page_token value returned from a previous request, if any.',
    }),
  ),
  viewUrl: t.Optional(
    t.String({
      description:
        'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
    }),
  ),
})

export const SearchItemsByViewUrlResponseSchema = t.Object({
  items: t.Optional(t.Array(ItemSchema)),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
})

export const SearchRequestSchema = t.Object(
  {
    contextAttributes: t.Optional(
      t.Array(ContextAttributeSchema, {
        description:
          'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
      }),
    ),
    dataSourceRestrictions: t.Optional(
      t.Array(DataSourceRestrictionSchema, {
        description:
          'The sources to use for querying. If not specified, all data sources from the current search application are used.',
      }),
    ),
    facetOptions: t.Optional(t.Array(FacetOptionsSchema)),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
      }),
    ),
    queryInterpretationOptions: t.Optional(QueryInterpretationOptionsSchema),
    requestOptions: t.Optional(RequestOptionsSchema),
    sortOptions: t.Optional(SortOptionsSchema),
    start: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting index of the results.',
      }),
    ),
  },
  { description: 'The search API request.' },
)

export const SnippetSchema = t.Object(
  {
    matchRanges: t.Optional(
      t.Array(MatchRangeSchema, { description: 'The matched ranges in the snippet.' }),
    ),
    snippet: t.Optional(
      t.String({
        description:
          'The snippet of the document. The snippet of the document. May contain escaped HTML character that should be unescaped prior to rendering.',
      }),
    ),
  },
  {
    description:
      'Snippet of the search result, which summarizes the content of the resulting page.',
  },
)

export const SearchResultSchema = t.Recursive((Self) =>
  t.Object(
    {
      clusteredResults: t.Optional(
        t.Array(Self, {
          description:
            'If source is clustered, provide list of clustered results. There will only be one level of clustered results. If current source is not enabled for clustering, this field will be empty.',
        }),
      ),
      debugInfo: t.Optional(ResultDebugInfoSchema),
      metadata: t.Optional(MetadataSchema),
      snippet: t.Optional(SnippetSchema),
      title: t.Optional(t.String({ description: 'Title of the search result.' })),
      url: t.Optional(
        t.String({
          description:
            "The URL of the search result. The URL contains a Google redirect to the actual item. This URL is signed and shouldn't be changed.",
        }),
      ),
    },
    { description: 'Results containing indexed information for a document.' },
  ),
)

export const SpellResultSchema = t.Object({
  suggestedQuery: t.Optional(t.String({ description: 'The suggested spelling of the query.' })),
})

export const StructuredResultSchema = t.Object(
  { person: t.Optional(PersonSchema) },
  { description: 'Structured results that are returned as part of search request.' },
)

export const SearchResponseSchema = t.Object(
  {
    debugInfo: t.Optional(ResponseDebugInfoSchema),
    errorInfo: t.Optional(ErrorInfoSchema),
    facetResults: t.Optional(
      t.Array(FacetResultSchema, { description: 'Repeated facet results.' }),
    ),
    hasMoreResults: t.Optional(
      t.Boolean({ description: 'Whether there are more search results matching the query.' }),
    ),
    queryInterpretation: t.Optional(QueryInterpretationSchema),
    resultCountEstimate: t.Optional(
      t.String({ description: 'The estimated result count for this query.' }),
    ),
    resultCountExact: t.Optional(
      t.String({ description: 'The exact result count for this query.' }),
    ),
    resultCounts: t.Optional(ResultCountsSchema),
    results: t.Optional(
      t.Array(SearchResultSchema, { description: 'Results from a search query.' }),
    ),
    spellResults: t.Optional(
      t.Array(SpellResultSchema, { description: 'Suggested spelling for the query.' }),
    ),
    structuredResults: t.Optional(
      t.Array(StructuredResultSchema, {
        description:
          'Structured results for the user query. These results are not counted against the page_size.',
      }),
    ),
  },
  { description: 'The search API response.' },
)

export const StartUploadItemRequestSchema = t.Object(
  {
    connectorName: t.Optional(
      t.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: t.Optional(DebugOptionsSchema),
  },
  { description: 'Start upload file request.' },
)

export const SuggestRequestSchema = t.Object(
  {
    dataSourceRestrictions: t.Optional(
      t.Array(DataSourceRestrictionSchema, {
        description:
          'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
      }),
    ),
    requestOptions: t.Optional(RequestOptionsSchema),
  },
  { description: 'Request of suggest API.' },
)

export const SuggestResultSchema = t.Object(
  {
    peopleSuggestion: t.Optional(PeopleSuggestionSchema),
    querySuggestion: t.Optional(QuerySuggestionSchema),
    source: t.Optional(SourceSchema),
    suggestedQuery: t.Optional(
      t.String({
        description:
          'The suggested query that will be used for search, when the user clicks on the suggestion',
      }),
    ),
  },
  { description: 'One suggestion result.' },
)

export const SuggestResponseSchema = t.Object(
  {
    suggestResults: t.Optional(
      t.Array(SuggestResultSchema, { description: 'List of suggestions.' }),
    ),
  },
  { description: 'Response of the suggest API.' },
)

export const UnreserveItemsRequestSchema = t.Object({
  connectorName: t.Optional(
    t.String({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    }),
  ),
  debugOptions: t.Optional(DebugOptionsSchema),
  queue: t.Optional(t.String({ description: 'The name of a queue to unreserve items from.' })),
})

export const UpdateDataSourceRequestSchema = t.Object({
  debugOptions: t.Optional(DebugOptionsSchema),
  source: t.Optional(DataSourceSchema),
  updateMask: t.Optional(
    t.String({
      description:
        "Only applies to [`settings.datasources.patch`](https://developers.google.com/cloud-search/docs/reference/rest/v1/settings.datasources/patch). Update mask to control which fields to update. Example field paths: `name`, `displayName`. * If `update_mask` is non-empty, then only the fields specified in the `update_mask` are updated. * If you specify a field in the `update_mask`, but don't specify its value in the source, that field is cleared. * If the `update_mask` is not present or empty or has the value `*`, then all fields are updated.",
    }),
  ),
})

export const UpdateSchemaRequestSchema = t.Object({
  debugOptions: t.Optional(DebugOptionsSchema),
  schema: t.Optional(SchemaSchema),
  validateOnly: t.Optional(
    t.Boolean({
      description:
        'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
    }),
  ),
})
