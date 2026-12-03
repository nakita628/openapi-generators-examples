import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AbuseReportingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recordingAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Whether the current call may include video recordings in its abuse reports.',
          ),
        ),
        writtenUgcAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Whether the current call may include user generated content (chat, polls, Q&A...) in its abuse reports.',
          ),
        ),
      }),
    ),
    v.description('Abuse reporting configuration outlining what is supported in this conference.'),
  ),
  v.metadata({ ref: 'AbuseReportingConfig' }),
)

export type AbuseReportingConfig = v.InferOutput<typeof AbuseReportingConfigSchema>

export const AckInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        unackedDeviceCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Number of meeting devices that have not acked yet.'),
          v.metadata({ readOnly: true }),
        ),
        unackedDeviceIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. IDs of meeting devices (at most ten are provided) that have not acked yet.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Information about how devices in a meeting have acked for a session/operation.'),
  ),
  v.metadata({ ref: 'AckInfo' }),
)

export type AckInfo = v.InferOutput<typeof AckInfoSchema>

export const AclFixRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recipientEmails: v.pipe(
          v.array(v.string()),
          v.description(
            'For Spaces messages: This field is ignored. For DMs messages: The list of email addresses that should be added to the Drive item\'s ACL. In general, the list should not be empty when the boolean "should_fix" field is set; otherwise, the list should be empty. During transition - when clients do not specify this field but the "should_fix" is true, we follow the legacy behavior: share to all users in the DM regardless of emails. This behavior is being phased out.',
          ),
        ),
        role: v.picklist(['UNKNOWN', 'READER', 'COMMENTER', 'WRITER']),
        shouldFix: v.pipe(
          v.boolean(),
          v.description(
            "Whether to attempt to fix the ACL by adding the room or DM members to the Drive file's ACL.",
          ),
        ),
      }),
    ),
    v.description(
      "The request set by clients to instruct Backend how the user intend to fix the ACL. Technically it's not a request to ACL Fixer, because Backend uses /DriveService.Share to modify Drive ACLs.",
    ),
  ),
  v.metadata({ ref: 'AclFixRequest' }),
)

export type AclFixRequest = v.InferOutput<typeof AclFixRequestSchema>

export const AclFixStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fixability: v.picklist([
          'UNKNOWN',
          'ALREADY_ACCESSIBLE',
          'CAN_FIX',
          'CANNOT_FIX',
          'ACL_FIXER_ERROR',
        ]),
        fixableEmailAddress: v.pipe(
          v.array(v.string()),
          v.description(
            'List of recipient email addresses for which access can be granted. This field contains the same email addresses from the GetMessagePreviewMetadata request if all recipients can be successfully added to the ACL as determined by Drive ACL Fixer. For now, the field is non-empty if and only if the "fixability" value is "CAN_FIX".',
          ),
        ),
        outOfDomainWarningEmailAddress: v.pipe(
          v.array(v.string()),
          v.description(
            'List of recipient email addresses for which an out-of-domain-sharing warning must be shown, stating that these email addresses are not in the Google Apps organization that the requested item belong to. Empty if all recipients are in the same Google Apps organization.',
          ),
        ),
      }),
    ),
    v.description(
      'The message reconstructed based on information in the response of /PermissionFixOptionsService.Query (or the Apiary API that wraps it). Indicates the ability of the requester to change the access to the Drive file for the room roster or the DM members. Used in GetMessagePreviewMetadataResponse only.',
    ),
  ),
  v.metadata({ ref: 'AclFixStatus' }),
)

export type AclFixStatus = v.InferOutput<typeof AclFixStatusSchema>

export const AclInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of groups which have at least read access to the document.'),
        ),
        scope: v.pipe(
          v.picklist([
            'LIMITED',
            'DASHER_DOMAIN_WITH_LINK',
            'DASHER_DOMAIN',
            'PUBLIC_WITH_LINK',
            'PUBLIC',
            'TEAM_DRIVE',
          ]),
          v.description('The scope to which the content was shared.'),
        ),
        usersCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of users which have at least read access to the document.'),
        ),
      }),
    ),
    v.description('Next tag: 4'),
  ),
  v.metadata({ ref: 'AclInfo' }),
)

export type AclInfo = v.InferOutput<typeof AclInfoSchema>

export const ActionParameterSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ key: v.string(), value: v.string() })),
    v.description(
      'List of string parameters that developers can specify when the above action method (in apps script) is invoked. An example use case is for 3 snooze buttons: snooze now, snooze 1 day, snooze next week. Developers can have action method = snooze() and pass the snooze type and snooze time in list of string parameters.',
    ),
  ),
  v.metadata({ ref: 'ActionParameter' }),
)

export type ActionParameter = v.InferOutput<typeof ActionParameterSchema>

export const AddonComposeUiActionMarkupSchema = v.pipe(
  v.partial(v.object({ type: v.picklist(['UNSPECIFIED', 'DISMISS']) })),
  v.metadata({ ref: 'AddonComposeUiActionMarkup' }),
)

export type AddonComposeUiActionMarkup = v.InferOutput<typeof AddonComposeUiActionMarkupSchema>

export const RosterIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Opaque, server-assigned ID of the Roster.')),
      }),
    ),
    v.description('Primary key for Roster resource.'),
  ),
  v.metadata({ ref: 'RosterId' }),
)

export type RosterId = v.InferOutput<typeof RosterIdSchema>

export const AppIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appType: v.pipe(
          v.picklist(['APP_TYPE_UNSPECIFIED', 'APP', 'GSUITE_APP', 'INCOMING_WEBHOOK']),
          v.description('Enum indicating the type of App this is.'),
        ),
        gsuiteAppType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Enum indicating which 1P App this is when app_type is GSUITE_APP. Determined & set by the 1P API as a convenience for all users of this identifier(Eg. clients, chime, backend etc.) to map to 1P properties.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Numeric identifier of the App. Set to Project number for 1/3P Apps. For Webhook, this is WebhookId. Determined & set by the 1P API from App credentials on the side channel.',
          ),
        ),
      }),
    ),
    v.description('Identifier of an App.'),
  ),
  v.metadata({ ref: 'AppId' }),
)

export type AppId = v.InferOutput<typeof AppIdSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actingUserId: v.pipe(
          v.string(),
          v.description(
            "Optional. Opaque, server-assigned ID of the user profile associated with App/user acting on behalf of the human user. This is currently only set when a 3P application is acting on the user's behalf.",
          ),
        ),
        id: v.pipe(v.string(), v.description('Opaque, server-assigned ID of the User.')),
        originAppId: v.pipe(
          AppIdSchema,
          v.description(
            'Optional. Identifier of the App involved (directly or on behalf of a human creator) in creating this message. This is not set if the user posted a message directly, but is used in the case of, for example, a message being generated by a 1P integration based on a user action (creating an event, creating a task etc). This should only be used on the BE. For clients, please use the field in the FE message proto instead (google3/apps/dynamite/v1/frontend/api/message.proto?q=origin_app_id).',
          ),
        ),
        type: v.pipe(
          v.picklist(['HUMAN', 'BOT']),
          v.description(
            'Clients do not need to send UserType to Backend, but Backend will always send this field to clients per the following rule: 1. For HUMAN Ids, the field is empty but by default .getType() will return HUMAN. 2. For BOT Ids, the field is ALWAYS set to BOT.',
          ),
        ),
      }),
    ),
    v.description('Primary key for User resource.'),
  ),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const MemberIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rosterId: v.pipe(RosterIdSchema, v.description('Unique, immutable ID of the Roster.')),
        userId: v.pipe(UserIdSchema, v.description('Unique, immutable ID of the User.')),
      }),
    ),
    v.description(
      'Eventually this can be updated to a oneOf User, Space (for nested spaces), Bots or Service, as and when these use cases come up.',
    ),
  ),
  v.metadata({ ref: 'MemberId' }),
)

export type MemberId = v.InferOutput<typeof MemberIdSchema>

export const AffectedMembershipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affectedMember: MemberIdSchema,
        priorMembershipRole: v.picklist([
          'ROLE_UNKNOWN',
          'ROLE_NONE',
          'ROLE_INVITEE',
          'ROLE_MEMBER',
          'ROLE_OWNER',
        ]),
        priorMembershipState: v.picklist([
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ]),
        targetMembershipRole: v.picklist([
          'ROLE_UNKNOWN',
          'ROLE_NONE',
          'ROLE_INVITEE',
          'ROLE_MEMBER',
          'ROLE_OWNER',
        ]),
      }),
    ),
    v.description(
      "Earlier we used to populate just the affected_members list and inferred the new membership state (roles didn't exist back then) from the Type. go/dynamite-finra required backend to know the previous membership state to reconstruct membership history. The proper solution involved cleaning up up Type enum, but it was used in many, many places. This was added as a stop-gap solution to unblock FINRA without breaking everything. Later role update and target audience update started relying on this to communicate information to clients about what transition happened. So this is now required to be populated and should be in sync with affected_members for new messages.",
    ),
  ),
  v.metadata({ ref: 'AffectedMembership' }),
)

export type AffectedMembership = v.InferOutput<typeof AffectedMembershipSchema>

export const AllAuthenticatedUsersProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Represents a principal who has authenticated as any kind of user which the application understands. This is typically used for "wiki-like" security, where anyone is allowed access so long as they can be held accountable for that access. Since the purpose is knowing whom to blame, it is up to the application to decide what kinds of users it knows how to blame. For example, an application might choose to include GAIA users in "all authenticated users", but not include MDB users. Nothing here.',
    ),
  ),
  v.metadata({ ref: 'AllAuthenticatedUsersProto' }),
)

export type AllAuthenticatedUsersProto = v.InferOutput<typeof AllAuthenticatedUsersProtoSchema>

export const DeleteMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A message delete in Dynamite inserts a Babel-only item containing this field. This is only inserted for messages before the source-of-truth flip. See go/hsc-message-deletions for more details.',
    ),
  ),
  v.metadata({ ref: 'DeleteMetadata' }),
)

export type DeleteMetadata = v.InferOutput<typeof DeleteMetadataSchema>

export const EditMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('A message edit in Dynamite inserts a Babel-only item containing this field.'),
  ),
  v.metadata({ ref: 'EditMetadata' }),
)

export type EditMetadata = v.InferOutput<typeof EditMetadataSchema>

export const HangoutVideoEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hangoutVideoType: v.picklist([
          'UNKNOWN_HANGOUT_VIDEO_EVENT_TYPE',
          'VIDEO_START',
          'VIDEO_END',
        ]),
      }),
    ),
    v.description('A message representing the Hangout video start/end events in Babel'),
  ),
  v.metadata({ ref: 'HangoutVideoEventMetadata' }),
)

export type HangoutVideoEventMetadata = v.InferOutput<typeof HangoutVideoEventMetadataSchema>

export const BabelPlaceholderMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deleteMetadata: DeleteMetadataSchema,
        editMetadata: EditMetadataSchema,
        hangoutVideoMetadata: HangoutVideoEventMetadataSchema,
      }),
    ),
    v.description(
      'Annotation metadata for Babel-only items that signals which type of placeholder message should be displayed in Babel clients.',
    ),
  ),
  v.metadata({ ref: 'BabelPlaceholderMetadata' }),
)

export type BabelPlaceholderMetadata = v.InferOutput<typeof BabelPlaceholderMetadataSchema>

export const CardCapabilityMetadataSchema = v.pipe(
  v.partial(
    v.object({
      requiredCapabilities: v.pipe(
        v.array(v.picklist(['UNKNOWN', 'SUPPORTS_BASE_CARDS'])),
        v.description('NEXT TAG : 2'),
      ),
    }),
  ),
  v.metadata({ ref: 'CardCapabilityMetadata' }),
)

export type CardCapabilityMetadata = v.InferOutput<typeof CardCapabilityMetadataSchema>

export const AppsDynamiteSharedTextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        length: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Length of the segment in the text.'),
        ),
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Start index (0-indexed and inclusive) of the segment in the text.'),
        ),
      }),
    ),
    v.description('Defines a segment in a text.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTextSegment' }),
)

export type AppsDynamiteSharedTextSegment = v.InferOutput<
  typeof AppsDynamiteSharedTextSegmentSchema
>

export const AppsDynamiteSharedTextSegmentsWithDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        descriptionType: v.picklist(['DESCRIPTION_TYPE_UNSPECIFIED', 'KEYWORD_MATCH']),
        textSegment: v.array(AppsDynamiteSharedTextSegmentSchema),
      }),
    ),
    v.description('Defines text segments with description type associated.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTextSegmentsWithDescription' }),
)

export type AppsDynamiteSharedTextSegmentsWithDescription = v.InferOutput<
  typeof AppsDynamiteSharedTextSegmentsWithDescriptionSchema
>

export const AppsDynamiteSharedTextWithDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        textBody: v.string(),
        textSegmentsWithDescription: v.array(AppsDynamiteSharedTextSegmentsWithDescriptionSchema),
      }),
    ),
    v.description('Defines a text with descriptive text segments associated.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTextWithDescription' }),
)

export type AppsDynamiteSharedTextWithDescription = v.InferOutput<
  typeof AppsDynamiteSharedTextWithDescriptionSchema
>

export const AppsDynamiteSharedMessageComponentSearchInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchedSearch: v.pipe(
          v.boolean(),
          v.description('Whether the whole component matched the search.'),
        ),
        titleTextWithDescription: v.pipe(
          AppsDynamiteSharedTextWithDescriptionSchema,
          v.description(
            'Backend should always set TextWithDescription.text_body based on the title (or its snippet) of the annotation or attachment.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata used to describe search information in a specific component of a chat message, for example an annotation or an attachment.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedMessageComponentSearchInfo' }),
)

export type AppsDynamiteSharedMessageComponentSearchInfo = v.InferOutput<
  typeof AppsDynamiteSharedMessageComponentSearchInfoSchema
>

export const ConsentedAppUnfurlMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientSpecifiedAppId: v.pipe(
          UserIdSchema,
          v.description('Client specified AppId, which will not be sanitized and is untrusted.'),
        ),
      }),
    ),
    v.description('Annotation metadata app unfurl consent.'),
  ),
  v.metadata({ ref: 'ConsentedAppUnfurlMetadata' }),
)

export type ConsentedAppUnfurlMetadata = v.InferOutput<typeof ConsentedAppUnfurlMetadataSchema>

export const CustomerIdSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ customerId: v.string() })),
    v.description('Represents a GSuite customer ID. Obfuscated with CustomerIdObfuscator.'),
  ),
  v.metadata({ ref: 'CustomerId' }),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const AppsDynamiteSharedCustomEmojiSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobId: v.pipe(
          v.string(),
          v.description(
            'ID for the underlying image data in Blobstore. This field should *only* be present in Spanner or within the server, but should not be exposed in public APIs.',
          ),
        ),
        contentType: v.pipe(
          v.string(),
          v.description(
            'Content type of the file used to upload the emoji. Used for takeout. Written to Spanner when the emoji is created.',
          ),
        ),
        createTimeMicros: v.pipe(
          v.string(),
          v.description(
            'Time when the Emoji was created, in microseconds. This field may be present in Spanner, within the server, or in public APIs.',
          ),
        ),
        creatorUserId: v.pipe(
          UserIdSchema,
          v.description('This field should *never* be persisted to Spanner.'),
        ),
        deleteTimeMicros: v.pipe(
          v.string(),
          v.description(
            'Time when the emoji was deleted, in microseconds. This field may be present in Spanner, within the server, or in public APIs. Only present if the emoji has been deleted.',
          ),
        ),
        ephemeralUrl: v.pipe(
          v.string(),
          v.description(
            'Output only. A short-lived URL clients can use for directly accessing a custom emoji image. This field is intended for API consumption, and should *never* be persisted to Spanner.',
          ),
          v.metadata({ readOnly: true }),
        ),
        ownerCustomerId: v.pipe(
          CustomerIdSchema,
          v.description('This field should *never* be persisted to Spanner.'),
        ),
        readToken: v.pipe(
          v.string(),
          v.description(
            'Opaque token that clients use to construct the URL for accessing the custom emoji’s image data. This field is intended for API consumption, and should *never* be persisted to Spanner.',
          ),
        ),
        shortcode: v.pipe(
          v.string(),
          v.description(
            'User-provided, human-readable ID for the custom emoji. Users are expected to observe this field in the UI instead of the UUID. This shortcode should be unique within an organization, but has no global uniqueness guarantees, unlike the UUID. This field should *never* be persisted to Spanner.',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'EMOJI_STATE_UNSPECIFIED',
            'EMOJI_ENABLED',
            'EMOJI_SYSTEM_DISABLED',
            'EMOJI_HIDDEN',
            'EMOJI_DELETED',
          ]),
          v.description(
            'Snapshot of the current state of the emoji, which may differ from the source-of-truth in the CustomEmojis table. This field should *never* be persisted to Spanner.',
          ),
        ),
        updateTimeMicros: v.string(),
        uuid: v.pipe(
          v.string(),
          v.description(
            'Unique key for a custom emoji resource. Required. This field is *always* populated.',
          ),
        ),
      }),
    ),
    v.description(
      'Proto representation of a custom emoji. May be used in both APIs and in Spanner, but certain fields should be restricted to one or the other. See the per-field documentation for details. NEXT_TAG: 14',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCustomEmoji' }),
)

export type AppsDynamiteSharedCustomEmoji = v.InferOutput<
  typeof AppsDynamiteSharedCustomEmojiSchema
>

export const CustomEmojiMetadataSchema = v.pipe(
  v.partial(v.object({ customEmoji: AppsDynamiteSharedCustomEmojiSchema })),
  v.metadata({ ref: 'CustomEmojiMetadata' }),
)

export type CustomEmojiMetadata = v.InferOutput<typeof CustomEmojiMetadataSchema>

export const DlpActionSchema = v.pipe(
  v.partial(
    v.object({
      actionType: v.picklist(['NO_ACTION', 'BLOCK', 'AUDIT_ONLY', 'WARN']),
      unsafeHtmlMessageBody: v.pipe(
        v.string(),
        v.description('The custom error message defined by the customer administrator.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DlpAction' }),
)

export type DlpAction = v.InferOutput<typeof DlpActionSchema>

export const DlpScanSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dlpAction: DlpActionSchema,
        scanId: v.pipe(
          v.string(),
          v.description(
            'The scan ID of the corresponding {@link DlpViolationScanRecord} in the {@link EphemeralDlpScans} Spanner table. This can be used to fetch additional details about the scan, e.g. for audit logging.',
          ),
        ),
        scanNotApplicableForContext: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that was no attempt to scan a message or attachment because it was not applicable in the given context (e.g. atomic mutuate). If this is true, scan_outcome should not be set. This flag is used to identify messages that DLP did not attempt to scan for monitoring scan coverage. Contents that DLP attempted to scan but skipped can be identified by DlpScanOutcome.SCAN_SKIPPED_* reasons. DEPRECATED: The prober can determine this from the context.',
          ),
        ),
        scanOutcome: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The outcome of a DLP Scan. If this is set, scan_not_applicable_for_context should not be true.',
          ),
        ),
      }),
    ),
    v.description(
      'A summary of a DLP scan event. This is a summary and should contain the minimum amount of data required to identify and process DLP scans. It is written to Starcast and encoded & returned to the client on attachment upload.',
    ),
  ),
  v.metadata({ ref: 'DlpScanSummary' }),
)

export type DlpScanSummary = v.InferOutput<typeof DlpScanSummarySchema>

export const DataLossPreventionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dlpScanSummary: v.pipe(
          DlpScanSummarySchema,
          v.description(
            'The DLP scan summary that should only be set after the message is scanned in the Chat backend.',
          ),
        ),
        warnAcknowledged: v.pipe(
          v.boolean(),
          v.description('Flag set by client on message resend to bypass WARN violation.'),
        ),
      }),
    ),
    v.description(
      'Annotation metadata for Data Loss Prevention that pertains to DLP violation on message send or edit events. It is used for client -> BE communication and other downstream process in BE (e.g. storage and audit logging), and it should never be returned to the client.',
    ),
  ),
  v.metadata({ ref: 'DataLossPreventionMetadata' }),
)

export type DataLossPreventionMetadata = v.InferOutput<typeof DataLossPreventionMetadataSchema>

export const TrustedResourceUrlProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        privateDoNotAccessOrElseTrustedResourceUrlWrappedValue: v.pipe(
          v.string(),
          v.description(
            'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
          ),
        ),
      }),
    ),
    v.description(
      'Message containing a string that is safe to use in all URL contexts in DOM APIs and HTML documents; even where the referred-to resource is interpreted as code, e.g., as the src of a script element.',
    ),
  ),
  v.metadata({ ref: 'TrustedResourceUrlProto' }),
)

export type TrustedResourceUrlProto = v.InferOutput<typeof TrustedResourceUrlProtoSchema>

export const DmIdSchema = v.pipe(
  v.partial(
    v.object({
      dmId: v.pipe(
        v.string(),
        v.description('Unique server assigned Id, per Direct Message Space.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DmId' }),
)

export type DmId = v.InferOutput<typeof DmIdSchema>

export const SpaceIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ spaceId: v.pipe(v.string(), v.description('Unique, immutable ID of the Space')) }),
    ),
    v.description('Primary key for Space resource.'),
  ),
  v.metadata({ ref: 'SpaceId' }),
)

export type SpaceId = v.InferOutput<typeof SpaceIdSchema>

export const GroupIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dmId: v.pipe(DmIdSchema, v.description('Unique, immutable ID of the Direct Message Space')),
        spaceId: v.pipe(SpaceIdSchema, v.description('Unique, immutable ID of the Space')),
      }),
    ),
    v.description(
      'Id representing a group that could be a space, a chat, or a direct message space. Which ID is set here will determine which group',
    ),
  ),
  v.metadata({ ref: 'GroupId' }),
)

export type GroupId = v.InferOutput<typeof GroupIdSchema>

export const AppsDynamiteSharedDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description('Dimension for the uploaded attachments.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedDimension' }),
)

export type AppsDynamiteSharedDimension = v.InferOutput<typeof AppsDynamiteSharedDimensionSchema>

export const TopicIdSchema = v.pipe(
  v.partial(
    v.object({
      groupId: v.pipe(GroupIdSchema, v.description('The Space or DM that the topic belongs to.')),
      topicId: v.pipe(
        v.string(),
        v.description(
          "Opaque, server-assigned ID of the Topic. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique. Internal usage: this field can be empty in the following cases: 1. To create the first message in a topic. 2. To list last N messages of a Space (regardless of topic).",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TopicId' }),
)

export type TopicId = v.InferOutput<typeof TopicIdSchema>

export const MessageParentIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        topicId: v.pipe(
          TopicIdSchema,
          v.description('ID of the Topic this Message is posted to. NEXT TAG : 5'),
        ),
      }),
    ),
    v.description(
      "Primary key identifying Message resource's immediate parent. For top-level Messages, either topic_id or chat_id is populated. For replies, message_id is populated with the topic Message's ID.",
    ),
  ),
  v.metadata({ ref: 'MessageParentId' }),
)

export type MessageParentId = v.InferOutput<typeof MessageParentIdSchema>

export const MessageIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Opaque, server-assigned ID of the Message. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique.",
          ),
        ),
        parentId: v.pipe(
          MessageParentIdSchema,
          v.description("ID of the Message's immediate parent."),
        ),
      }),
    ),
    v.description('Primary key for Message resource.'),
  ),
  v.metadata({ ref: 'MessageId' }),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const AppsDynamiteSharedBackendUploadMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobPath: v.pipe(v.string(), v.description('Blobstore path for the uploaded attachment')),
        contentName: v.pipe(
          v.string(),
          v.description('The original file name for the content, not the full path.'),
        ),
        contentSize: v.pipe(
          v.string(),
          v.description(
            'Scotty reported content size by default. http://google3/uploader/agent/scotty_agent.proto?l=101&rcl=140889785',
          ),
        ),
        contentType: v.pipe(
          v.string(),
          v.description(
            "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
          ),
        ),
        dlpScanOutcome: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The results of the Data Loss Prevention (DLP) scan of the attachment. DEPRECATED: use dlp_scan_summary instead.',
          ),
        ),
        dlpScanSummary: v.pipe(
          DlpScanSummarySchema,
          v.description(
            'Summary of a Data Loss Prevention (DLP) scan of the attachment. Attachments are evaluated in the backend when they are uploaded.',
          ),
        ),
        groupId: v.pipe(
          GroupIdSchema,
          v.description('GroupId to which this attachment is uploaded.'),
        ),
        isClientSideTranscodedVideo: v.pipe(
          v.boolean(),
          v.description(
            'If the uploaded file is a video that has been transcoded on the client side Next tag: 18',
          ),
        ),
        originalDimension: v.pipe(
          AppsDynamiteSharedDimensionSchema,
          v.description('Original dimension of the content. Only set for image attachments.'),
        ),
        quoteReplyMessageId: v.pipe(
          MessageIdSchema,
          v.description(
            'The message id of a quote reply referencing this attachment. When present, this attachment has been quoted in a reply message. Normally, the attachment is fetched through the message id in the blob_path, but in the case of a quote reply, the blob_path would contain the quoted message id. Thus this message id field is needed to fetch the quote reply message instead. This field is conditionally populated at read time for quotes and never persisted in storage. See go/message-quoting-attachments for more context.',
          ),
        ),
        sha256: v.pipe(v.string(), v.description('The SHA256 hash of the attachment bytes.')),
        uploadIp: v.pipe(
          v.string(),
          v.description(
            'User IP address at upload time. Ex. "123.1.2.3". Used by Ares abuse scanning.',
          ),
        ),
        uploadTimestampUsec: v.pipe(
          v.string(),
          v.description('Timestamp of when user finished uploading the content.'),
        ),
        videoId: v.pipe(
          v.string(),
          v.description(
            "VideoID of the video attachments. This ID shall meets the Youtube ID format of 16 hex characters. For example, '4c14b8825af6059b' is a valid ID.",
          ),
        ),
        videoThumbnailBlobId: v.pipe(
          v.string(),
          v.description('Full Blobstore ID for the video thumbnail.'),
        ),
        virusScanResult: v.pipe(
          v.picklist([
            'UNKNOWN_VIRUS_SCAN_RESULT',
            'CLEAN',
            'INFECTED',
            'ERROR',
            'POLICY_VIOLATION',
          ]),
          v.description('Result for a virus scan.'),
        ),
      }),
    ),
    v.description('Metadata used only in Dynamite backend for uploaded attachments.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedBackendUploadMetadata' }),
)

export type AppsDynamiteSharedBackendUploadMetadata = v.InferOutput<
  typeof AppsDynamiteSharedBackendUploadMetadataSchema
>

export const AuthorizedItemIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Serialized ID of the Drive resource')),
        resourceKey: v.pipe(
          v.string(),
          v.description(
            'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
          ),
        ),
      }),
    ),
    v.description(
      'A combination of an identifier for a Drive resource (e.g. file, folder, or drive) and any secrets needed to access it. The secrets should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
    ),
  ),
  v.metadata({ ref: 'AuthorizedItemId' }),
)

export type AuthorizedItemId = v.InferOutput<typeof AuthorizedItemIdSchema>

export const AppsDynamiteSharedDlpMetricsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dlpStatus: v.pipe(
          v.picklist([
            'DLP_STATUS_UNKNOWN',
            'DLP_DISABLED',
            'DLP_ENABLED_NO_RULE_FETCH',
            'DLP_ENABLED_RULES_FETCHED_NO_RULES',
            'DLP_ENABLED_RULES_FETCHED_NO_APPLICABLE_RULES',
            'DLP_ENABLED_RULES_FETCHED_AND_EVALUATED',
            'DLP_ENABLED_SCAN_TIMEOUT',
            'DLP_ENABLED_SCAN_FAILED',
          ]),
          v.description(
            '[required] Describes the DLP status of message send and attachment upload events.',
          ),
        ),
      }),
    ),
    v.description('LINT.IfChange'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedDlpMetricsMetadata' }),
)

export type AppsDynamiteSharedDlpMetricsMetadata = v.InferOutput<
  typeof AppsDynamiteSharedDlpMetricsMetadataSchema
>

export const AppsDynamiteSharedVideoReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Available transcode format. Value is defined in video/storage/proto/content_header.proto',
          ),
        ),
        status: v.pipe(
          v.picklist([
            'UNKNOWN_STATUS',
            'SUCCESS',
            'ERROR',
            'NOT_APPLICABLE',
            'THUMBNAIL_SUCCESS',
            'GO_LIVE_SUCCESS',
          ]),
          v.description('Transcode status'),
        ),
      }),
    ),
    v.description('Reference to a transcoded video attachment.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedVideoReference' }),
)

export type AppsDynamiteSharedVideoReference = v.InferOutput<
  typeof AppsDynamiteSharedVideoReferenceSchema
>

export const UploadMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachmentToken: v.pipe(
          v.string(),
          v.description(
            'Opaque token. Clients shall simply pass it back to the Backend. There is no guarantee the attachment_token returned on subsequent reads is the same even if nothing has changed. This field will NOT be saved into storage.',
          ),
        ),
        backendUploadMetadata: v.pipe(
          AppsDynamiteSharedBackendUploadMetadataSchema,
          v.description(
            'Information about the uploaded attachment that is only used in Backend. This field will NOT be sent out of Google.',
          ),
        ),
        clonedAuthorizedItemId: v.pipe(
          AuthorizedItemIdSchema,
          v.description(
            'The "new" secure identifier for Drive files. Should be used instead of the deprecated string drive_id field above. This should only be set if the upload file has been added to Drive. Note that older Drive files that do not have a ResourceKey should still use this field, with the resource_key field unset.',
          ),
        ),
        clonedDriveAction: v.pipe(
          v.picklist([
            'DRIVE_ACTION_UNSPECIFIED',
            'ADD_TO_DRIVE',
            'ORGANIZE',
            'ADD_SHORTCUT',
            'ADD_ANOTHER_SHORTCUT',
          ]),
          v.description(
            'DriveAction for organizing the cloned version of this upload in Drive, if the file has been added to Drive. This field is not set if the file has not been added to Drive. Additionally, this field is only set when part of a FileResult in a ListFilesResponse.',
          ),
        ),
        clonedDriveId: v.pipe(
          v.string(),
          v.description(
            'Reference to a Drive ID, if this upload file has been previously cloned to Drive. Note: this is deprecated in favor of the AuthorizedItemId below.',
          ),
        ),
        contentName: v.pipe(
          v.string(),
          v.description('The original file name for the content, not the full path.'),
        ),
        contentType: v.pipe(
          v.string(),
          v.description(
            "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
          ),
        ),
        dlpMetricsMetadata: v.pipe(
          AppsDynamiteSharedDlpMetricsMetadataSchema,
          v.description('The metrics metadata of the Data Loss Prevention attachment scan.'),
        ),
        latestVirusScanTimestamp: v.pipe(
          v.string(),
          v.description('The timestamp of the most recent virus scan completed (in microseconds).'),
        ),
        localId: v.pipe(
          v.string(),
          v.description(
            'A copy of the LocalId in Annotation. This field is supposed to be filled by server only.',
          ),
        ),
        originalDimension: v.pipe(
          AppsDynamiteSharedDimensionSchema,
          v.description('Original dimension of the content. Only set for image attachments.'),
        ),
        videoReference: v.pipe(
          AppsDynamiteSharedVideoReferenceSchema,
          v.description(
            'Reference to a transcoded video attachment. Only set for video attachments.',
          ),
        ),
        virusScanResult: v.pipe(
          v.picklist([
            'UNKNOWN_VIRUS_SCAN_RESULT',
            'CLEAN',
            'INFECTED',
            'ERROR',
            'POLICY_VIOLATION',
          ]),
          v.description(
            "Result for a virus scan. It's duplicated in the above field apps.dynamite.shared.BackendUploadMetadata",
          ),
        ),
      }),
    ),
    v.description('Annotation metadata for user Upload artifacts.'),
  ),
  v.metadata({ ref: 'UploadMetadata' }),
)

export type UploadMetadata = v.InferOutput<typeof UploadMetadataSchema>

export const LegacyUploadMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        legacyUniqueId: v.pipe(
          v.string(),
          v.description(
            'A unique ID generated from legacy UploadMetadata. This is used for interopping URLs after uploading blob to shared drive. Links in Classic might break without this. go/drive-file-attachment-interop-from-dynamite.',
          ),
        ),
        uploadMetadata: v.pipe(
          UploadMetadataSchema,
          v.description(
            'The blob in this UploadMetadata has been uploaded to shared drive. This UploadMetadata is no longer attached to a message. go/shared-drive-data-migration.',
          ),
        ),
      }),
    ),
    v.description('The original UploadMetadata that this DriveMetadata was converted from.'),
  ),
  v.metadata({ ref: 'LegacyUploadMetadata' }),
)

export type LegacyUploadMetadata = v.InferOutput<typeof LegacyUploadMetadataSchema>

export const WrappedResourceKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceKey: v.pipe(
          v.string(),
          v.description(
            'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
          ),
        ),
      }),
    ),
    v.description(
      'A wrapper around a raw resource key. The secret should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
    ),
  ),
  v.metadata({ ref: 'WrappedResourceKey' }),
)

export type WrappedResourceKey = v.InferOutput<typeof WrappedResourceKeySchema>

export const DriveMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aclFixRequest: AclFixRequestSchema,
        aclFixStatus: AclFixStatusSchema,
        canEdit: v.pipe(v.boolean(), v.description('Can the current user edit this resource')),
        canShare: v.pipe(v.boolean(), v.description('Can the current user share this resource')),
        canView: v.pipe(v.boolean(), v.description('Can the current user view this resource')),
        driveAction: v.pipe(
          v.picklist([
            'DRIVE_ACTION_UNSPECIFIED',
            'ADD_TO_DRIVE',
            'ORGANIZE',
            'ADD_SHORTCUT',
            'ADD_ANOTHER_SHORTCUT',
          ]),
          v.description(
            'DriveAction for organizing this file in Drive. If the user does not have access to the Drive file, the value will be DriveAction.DRIVE_ACTION_UNSPECIFIED. This field is only set when part of a FileResult in a ListFilesResponse.',
          ),
        ),
        driveState: v.picklist([
          'DRIVE_STATE_UNSPECIFIED',
          'IN_MY_DRIVE',
          'IN_TEAM_DRIVE',
          'SHARED_IN_DRIVE',
          'NOT_IN_DRIVE',
        ]),
        embedUrl: v.pipe(
          TrustedResourceUrlProtoSchema,
          v.description('Output only. Trusted Resource URL for drive file embedding.'),
          v.metadata({ readOnly: true }),
        ),
        encryptedDocId: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the Drive link contains an encrypted doc ID. If true, Dynamite should not attempt to query the doc ID in Drive Service. See go/docid-encryption for details.',
          ),
        ),
        encryptedResourceKey: v.pipe(
          v.string(),
          v.description('This is deprecated and unneeded. TODO (b/182479059): Remove this.'),
        ),
        externalMimetype: v.pipe(
          v.string(),
          v.description(
            'External mimetype of the Drive Resource (Useful for creating Drive URL) See: http://b/35219462',
          ),
        ),
        id: v.pipe(v.string(), v.description('Drive resource ID of the artifact.')),
        isDownloadRestricted: v.pipe(
          v.boolean(),
          v.description(
            'Deprecated. Whether the setting to restrict downloads is enabled for this file. This was previously used to determine whether to hide the download and print buttons in the UI, but is no longer used by clients, because Projector now independently queries Drive to ensure that we have the most up-to-date value.',
          ),
        ),
        isOwner: v.pipe(
          v.boolean(),
          v.description(
            "If the current user is the Drive file's owner. The field is currently only set for Annotations for the ListFiles action (as opposed to fetching Topics/Messages with Drive annotations).",
          ),
        ),
        legacyUploadMetadata: v.pipe(
          LegacyUploadMetadataSchema,
          v.description('Only present if this DriveMetadata is converted from an UploadMetadata.'),
        ),
        mimetype: v.pipe(v.string(), v.description('Mimetype of the Drive Resource')),
        organizationDisplayName: v.pipe(
          v.string(),
          v.description('The display name of the organization owning the Drive item.'),
        ),
        shortcutAuthorizedItemId: v.pipe(
          AuthorizedItemIdSchema,
          v.description(
            'Shortcut ID of this drive file in the shared drive, which is associated with a named room this file was shared in. Shortcuts will not be created for DMs or unnamed rooms. This is populated after the DriveMetadata is migrated to shared drive. go/chat-shared-drive-uploads.',
          ),
        ),
        shouldNotRender: v.pipe(
          v.boolean(),
          v.description(
            'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
          ),
        ),
        thumbnailHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Thumbnail image of the Drive Resource'),
        ),
        thumbnailUrl: v.pipe(v.string(), v.description('Thumbnail image of the Drive Resource')),
        thumbnailWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Thumbnail image of the Drive Resource'),
        ),
        title: v.pipe(v.string(), v.description('Title of the Drive Resource')),
        urlFragment: v.pipe(
          v.string(),
          v.description(
            'Url string fragment that generally indicates the specific location in the linked file. Example: #header=h.123abc456. If the fragment is not present this will not be present and therefore default to an empty string. The "#" will not be included.',
          ),
        ),
        wrappedResourceKey: v.pipe(
          WrappedResourceKeySchema,
          v.description('This is considered SPII and should not be logged.'),
        ),
      }),
    ),
    v.description('Annotation metadata for Drive artifacts.'),
  ),
  v.metadata({ ref: 'DriveMetadata' }),
)

export type DriveMetadata = v.InferOutput<typeof DriveMetadataSchema>

export const FormatMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fontColor: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description(
            'Font color is set if and only if format_type is FONT_COLOR. The components are stored as (alpha << 24) | (red << 16) | (green << 8) | blue. Clients should always set the alpha component to 0xFF. NEXT TAG: 3',
          ),
        ),
        formatType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'LINT.ThenChange(//depot/google3/apps/dynamite/v1/web/datakeys/annotated_span.proto)',
          ),
        ),
      }),
    ),
    v.description('Annotation metadata for markup formatting'),
  ),
  v.metadata({ ref: 'FormatMetadata' }),
)

export type FormatMetadata = v.InferOutput<typeof FormatMetadataSchema>

export const AppsDynamiteSharedRetentionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expiryTimestamp: v.pipe(
          v.string(),
          v.description(
            'The timestamp after which the message/topic should be removed, in microseconds since the epoch, when state == EPHEMERAL_ONE_DAY. The value should not be set in other cases.',
          ),
        ),
        state: v.pipe(
          v.picklist(['UNKNOWN_RETENTION_STATE', 'PERMANENT', 'EPHEMERAL_ONE_DAY']),
          v.description('The retention state.'),
        ),
      }),
    ),
    v.description('The settings of retention period of a message or topic.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedRetentionSettings' }),
)

export type AppsDynamiteSharedRetentionSettings = v.InferOutput<
  typeof AppsDynamiteSharedRetentionSettingsSchema
>

export const GroupRetentionSettingsUpdatedMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      initiator: v.pipe(
        UserIdSchema,
        v.description('The user who triggered the retention settings update'),
      ),
      retentionSettings: v.pipe(
        AppsDynamiteSharedRetentionSettingsSchema,
        v.description('The updated space retention settings'),
      ),
    }),
  ),
  v.metadata({ ref: 'GroupRetentionSettingsUpdatedMetaData' }),
)

export type GroupRetentionSettingsUpdatedMetaData = v.InferOutput<
  typeof GroupRetentionSettingsUpdatedMetaDataSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nudgeType: v.pipe(
          v.picklist(['UNDEFINED', 'REPLY', 'FOLLOW_UP']),
          v.description('Nudge type of the nudge feed item.'),
        ),
      }),
    ),
    v.description(
      'Existence of this attribute indicates that the AF item is for a message nudge item.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemNudge' }),
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemNudge = v.InferOutput<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Existence of this attribute indicates that the AF item is for message reactions, but it is intentionally left empty since the list of reactions can be found in the top-level Message.Reactions.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemReactions' }),
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemReactions = v.InferOutput<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        replyType: v.pipe(
          v.picklist(['UNSPECIFIED', 'ROOT', 'FOLLOWER']),
          v.description(
            "Reply type of the thread reply feed item. The field is not persisted in storage. It's populated when constructing Activity Feed payload.",
          ),
        ),
      }),
    ),
    v.description('Existence of this attribute indicates that the AF item is for thread reply.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply' }),
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply = v.InferOutput<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'DIRECT', 'ALL']),
          v.description('User mention type'),
        ),
      }),
    ),
    v.description(
      'Existence of this attribute indicates that the AF item is for a user mention item.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention' }),
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention = v.InferOutput<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema
>

export const AppsDynamiteSharedChatItemActivityInfoSchema = v.pipe(
  v.partial(
    v.object({
      feedItemNudge: AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema,
      feedItemReactions: AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema,
      feedItemThreadReply: AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema,
      feedItemUserMention: AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema,
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemActivityInfo' }),
)

export type AppsDynamiteSharedChatItemActivityInfo = v.InferOutput<
  typeof AppsDynamiteSharedChatItemActivityInfoSchema
>

export const AppsDynamiteSharedChatItemGroupInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributeCheckerGroupType: v.pipe(
          v.picklist([
            'ATTRIBUTE_CHECKER_GROUP_TYPE_UNSPECIFIED',
            'ONE_TO_ONE_HUMAN_DM',
            'ONE_TO_ONE_BOT_DM',
            'IMMUTABLE_MEMBERSHIP_GROUP_DM',
            'FLAT_ROOM',
            'THREADED_ROOM',
            'IMMUTABLE_MEMBERSHIP_HUMAN_DM',
            'POST_ROOM',
            'ACTIVITY_FEED',
          ]),
          v.description(
            'This is needed to determine what type of group the source message came from to support click-to-source.',
          ),
        ),
        groupName: v.string(),
        groupReadTimeUsec: v.pipe(
          v.string(),
          v.description(
            'Timestamp of when the group containing the message has been read by the user.',
          ),
        ),
        inlineThreadingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the group has inline replies enabled. If enabled, clients will render the space with inline replies.',
          ),
        ),
      }),
    ),
    v.description(
      'Information about the space that the item originated from. This will be used to display Activity Feed items from rooms, and only contain the necessary information, such as the space name and group attributes. NEXT TAG: 6',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItemGroupInfo' }),
)

export type AppsDynamiteSharedChatItemGroupInfo = v.InferOutput<
  typeof AppsDynamiteSharedChatItemGroupInfoSchema
>

export const AppsDynamiteSharedMessageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        messageId: v.pipe(
          MessageIdSchema,
          v.description(
            'Id of the source chat message. This is kept here because the top-level message ID to refers the AF message ID.',
          ),
        ),
        messageType: v.pipe(
          v.picklist(['MESSAGE_TYPE_UNSPECIFIED', 'INLINE_REPLY']),
          v.description('The type of the source chat message.'),
        ),
        topicReadTimeUsec: v.pipe(
          v.string(),
          v.description(
            'Timestamp of when the topic containing the message has been read by the user. This is populated if the message references an inline reply, in which case the space may be marked as read but the topic still has unread messages.',
          ),
        ),
      }),
    ),
    v.description(
      'Information that references a Dynamite chat message. This is only used for Activity Feed messages.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedMessageInfo' }),
)

export type AppsDynamiteSharedMessageInfo = v.InferOutput<
  typeof AppsDynamiteSharedMessageInfoSchema
>

export const AppsDynamiteSharedChatItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityInfo: v.pipe(
          v.array(AppsDynamiteSharedChatItemActivityInfoSchema),
          v.description('Information needed to render the specific type of feed item.'),
        ),
        groupInfo: v.pipe(
          AppsDynamiteSharedChatItemGroupInfoSchema,
          v.description('Only populated on read path and should not be persisted in storage.'),
        ),
        messageInfo: v.pipe(
          AppsDynamiteSharedMessageInfoSchema,
          v.description(
            "Additional information about the original chat message that isn't captured in the top-level message proto.",
          ),
        ),
      }),
    ),
    v.description('Next Id: 5'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedChatItem' }),
)

export type AppsDynamiteSharedChatItem = v.InferOutput<typeof AppsDynamiteSharedChatItemSchema>

export const UserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        driveNotificationAvatarUrl: v.pipe(
          v.string(),
          v.description(
            'Avatar url of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This should only be used to fetch user avatars when updater_to_show_email is not populated. This field is not set for non-Drive Notification items.',
          ),
        ),
        updaterCountDisplayType: v.pipe(
          v.picklist([
            'UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED',
            'NO_DISPLAY_COUNT',
            'EXACT_COUNT',
            'NONZERO_COUNT',
          ]),
          v.description('Describes how updater_count_to_show should be used.'),
        ),
        updaterCountToShow: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of updaters for clients to show depending on UpdaterCountDisplayType.',
          ),
        ),
        updaterToShowEmail: v.pipe(
          v.string(),
          v.description(
            'The email of the updater for clients to show used for Gmail items. For Drive Notifications, this is the email of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
          ),
        ),
        updaterToShowGaiaId: v.pipe(
          v.string(),
          v.description(
            'The gaia id of the updater for clients to show used for Gmail items. If the updater is an external user, the email field below should be populated.',
          ),
        ),
        updaterToShowName: v.pipe(
          v.string(),
          v.description(
            'The display name of the updater for clients to show used for Gmail items. For non-Drive Notification items, this field will always be populated. If the display name cannot be found for the user, the fallback string will be the email address. For Drive Notification items, this is the name of the user who triggered the Drive notification email. This field will be populated if we can extract such information from the Drive Notification email. If the name cannot be extracted, then the email will be the fallback string, which is used as the display name text in the UI when needed. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
          ),
        ),
        updaterToShowUserId: v.pipe(
          UserIdSchema,
          v.description('The updater for clients to show used for Dynamite Chat items.'),
        ),
      }),
    ),
    v.description('Contains info regarding the updater of an Activity Feed item. Next Id: 8'),
  ),
  v.metadata({ ref: 'UserInfo' }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        updaterCountDisplayType: v.pipe(
          v.picklist(['UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED', 'EXACT_COUNT', 'NONZERO_COUNT']),
          v.description('Describes how updater_count_to_show should be used.'),
        ),
        updaterCountToShow: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of updaters for clients to show, currently set to the total number of updaters minus the one set in updater_to_show.',
          ),
        ),
        updaterToShow: v.pipe(UserIdSchema, v.description('The updater for clients to show.')),
      }),
    ),
    v.description('UserId of the AF item updater to show and the updater count to show.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedActivityFeedAnnotationDataUserInfo' }),
)

export type AppsDynamiteSharedActivityFeedAnnotationDataUserInfo = v.InferOutput<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema
>

export const AppsDynamiteSharedActivityFeedAnnotationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityFeedMessageCreateTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp of when the Activity Feed message that contains this annotation was created. This is roughly when the activity happened, such as when a reaction happened, but will have at least some small delay, since the Activity Feed message is created asynchronously after. This timestamp should only be used for display when the activity create time is not available in the Chat UI, like the time of a reaction.',
          ),
        ),
        activityFeedMessageId: v.pipe(
          MessageIdSchema,
          v.description(
            'Unique id of the Activity Feed message used by clients to implement click-to-source. This is the same messageId as the top-level id field for the Activity Feed item.',
          ),
        ),
        chatItem: AppsDynamiteSharedChatItemSchema,
        sharedUserInfo: v.pipe(
          UserInfoSchema,
          v.description('Only populated on read path and should not be persisted in storage.'),
        ),
        userInfo: v.pipe(
          AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema,
          v.description('Use shared_user_info instead.'),
        ),
      }),
    ),
    v.description('Next Id: 7'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedActivityFeedAnnotationData' }),
)

export type AppsDynamiteSharedActivityFeedAnnotationData = v.InferOutput<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataSchema
>

export const AppsDynamiteSharedAssistantDebugContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        query: v.pipe(
          v.string(),
          v.description('The query that triggered the resulting suggestion.'),
        ),
      }),
    ),
    v.description('Represents info regarding suggestion debug information.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantDebugContext' }),
)

export type AppsDynamiteSharedAssistantDebugContext = v.InferOutput<
  typeof AppsDynamiteSharedAssistantDebugContextSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedbackChipType: v.pipe(
          v.picklist([
            'FEEDBACK_CHIP_TYPE_UNSPECIFIED',
            'WRONG_TRIGGER',
            'WRONG_FILE',
            'CORRECT_TRIGGER',
            'CORRECT_FILE',
            'DISRUPTIVE',
            'OTHER',
          ]),
          v.description('What type of chip to display'),
        ),
        state: v.pipe(
          v.picklist(['FEEDBACK_CHIP_STATE_UNSPECIFIED', 'SELECTED', 'UNSELECTED']),
          v.description('Whether the chip has been selected'),
        ),
      }),
    ),
    v.description('Suggestion chips for users to indicate positive or negative feedback'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantFeedbackContextFeedbackChip' }),
)

export type AppsDynamiteSharedAssistantFeedbackContextFeedbackChip = v.InferOutput<
  typeof AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feedbackChips: v.pipe(
          v.array(AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema),
          v.description('Specifies a list of feedback chips to show'),
        ),
        thumbsFeedback: v.pipe(
          v.picklist(['THUMBS_FEEDBACK_UNSPECIFIED', 'NONE_SELECTED', 'UP', 'DOWN']),
          v.description('Whether the thumbs feedback is provided'),
        ),
      }),
    ),
    v.description('Data needed to render feedback on the Assistant card'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantFeedbackContext' }),
)

export type AppsDynamiteSharedAssistantFeedbackContext = v.InferOutput<
  typeof AppsDynamiteSharedAssistantFeedbackContextSchema
>

export const AppsDynamiteSharedJustificationPersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isRecipient: v.pipe(
          v.boolean(),
          v.description('Whether the person is the recipient of the suggestions.'),
        ),
        user: v.pipe(UserIdSchema, v.description('Obfuscated user ID.')),
      }),
    ),
    v.description('Data for rendering a person associated with a document.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedJustificationPerson' }),
)

export type AppsDynamiteSharedJustificationPerson = v.InferOutput<
  typeof AppsDynamiteSharedJustificationPersonSchema
>

export const AppsDynamiteSharedJustificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionTime: v.pipe(v.string(), v.description('Time the action took place.')),
        actionType: v.pipe(
          v.picklist([
            'ACTION_TYPE_UNSPECIFIED',
            'COMMENTED',
            'CREATED',
            'EDITED',
            'PRESENTED',
            'SHARED',
            'VIEWED',
            'COMMENT_RESOLVED',
            'SENT',
          ]),
          v.description('Type of action performed on the document.'),
        ),
        documentOwner: v.pipe(
          AppsDynamiteSharedJustificationPersonSchema,
          v.description('Owner of the document.'),
        ),
        topics: v.pipe(
          v.array(v.string()),
          v.description(
            'Words or phrases from the user\'s query that describes the document content. (Ex: Users query is "Can you share the document about Bullseye?" the extracted topic would be "Bullseye").',
          ),
        ),
      }),
    ),
    v.description('Data for rendering a justification for a document.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedJustification' }),
)

export type AppsDynamiteSharedJustification = v.InferOutput<
  typeof AppsDynamiteSharedJustificationSchema
>

export const AppsDynamiteSharedDocumentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileId: v.pipe(v.string(), v.description('Unique file ID.')),
        justification: v.pipe(
          AppsDynamiteSharedJustificationSchema,
          v.description('Justification to explain why this document is being suggested.'),
        ),
        lastModifiedTime: v.pipe(v.string(), v.description('Time the document was last modified.')),
        mimeType: v.pipe(
          v.string(),
          v.description('Used to determine which icon to render (e.g. docs, slides, sheets)'),
        ),
        title: v.pipe(v.string(), v.description('Title of the document.')),
        url: v.pipe(v.string(), v.description('URL of the document.')),
      }),
    ),
    v.description('Data for rendering a document.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedDocument' }),
)

export type AppsDynamiteSharedDocument = v.InferOutput<typeof AppsDynamiteSharedDocumentSchema>

export const AppsDynamiteSharedFindDocumentSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        documentSuggestions: v.pipe(
          v.array(AppsDynamiteSharedDocumentSchema),
          v.description('List of documents to render as suggestions.'),
        ),
        showActionButtons: v.pipe(
          v.boolean(),
          v.description('Whether to show the action buttons in the card for the suggestions.'),
        ),
      }),
    ),
    v.description('Data for a FindDocument suggestion type.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedFindDocumentSuggestion' }),
)

export type AppsDynamiteSharedFindDocumentSuggestion = v.InferOutput<
  typeof AppsDynamiteSharedFindDocumentSuggestionSchema
>

export const AppsDynamiteSharedAssistantSessionContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextualSessionId: v.pipe(
          v.string(),
          v.description(
            'Unique identifier populated by the contextual request handler for each vertical (Ex: File Suggestions, Smart Scheduling, etc.) that can be used to track sessions end-to-end. May span multiple users (sender-specific).',
          ),
        ),
      }),
    ),
    v.description('Session context specific for Assistant suggestions.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantSessionContext' }),
)

export type AppsDynamiteSharedAssistantSessionContext = v.InferOutput<
  typeof AppsDynamiteSharedAssistantSessionContextSchema
>

export const AppsDynamiteSharedAssistantSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        debugContext: v.pipe(
          AppsDynamiteSharedAssistantDebugContextSchema,
          v.description('Info regarding suggestion debug information.'),
        ),
        feedbackContext: v.pipe(
          AppsDynamiteSharedAssistantFeedbackContextSchema,
          v.description('Data for rendering feedback.'),
        ),
        findDocumentSuggestion: v.pipe(
          AppsDynamiteSharedFindDocumentSuggestionSchema,
          v.description('Suggestion type that suggests documents (docs, slides, sheets).'),
        ),
        serializedSuggestions: v.pipe(
          v.string(),
          v.description('String representation of the suggestions provided.'),
        ),
        sessionContext: v.pipe(
          AppsDynamiteSharedAssistantSessionContextSchema,
          v.description('Session context specific to the Assistant suggestion.'),
        ),
      }),
    ),
    v.description('Data for an Assistant suggestion.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantSuggestion' }),
)

export type AppsDynamiteSharedAssistantSuggestion = v.InferOutput<
  typeof AppsDynamiteSharedAssistantSuggestionSchema
>

export const AppsDynamiteSharedAssistantUnfulfillableRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Data for a response to an unfulfillable request.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantUnfulfillableRequest' }),
)

export type AppsDynamiteSharedAssistantUnfulfillableRequest = v.InferOutput<
  typeof AppsDynamiteSharedAssistantUnfulfillableRequestSchema
>

export const AppsDynamiteSharedAssistantAnnotationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestion: v.pipe(
          AppsDynamiteSharedAssistantSuggestionSchema,
          v.description('The suggestion to render in the card.'),
        ),
        unfulfillable: v.pipe(
          AppsDynamiteSharedAssistantUnfulfillableRequestSchema,
          v.description(
            'Set when the initial query was unfulfillable. Only an on-demand unfulfillable query will result in a response (not a proactive query). 1. On-demand: user explicitly invokes the bot 2. Proactive: bot makes proactive suggestion (when available) by listening to all user messages.',
          ),
        ),
      }),
    ),
    v.description(
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto Data used to render Assistant suggestions. See go/bullseye-rendering.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAssistantAnnotationData' }),
)

export type AppsDynamiteSharedAssistantAnnotationData = v.InferOutput<
  typeof AppsDynamiteSharedAssistantAnnotationDataSchema
>

export const DateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Day of month. Must be from 1 to 31 and valid for the year and month.'),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Month of date. Must be from 1 to 12.'),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Year of date. Must be from 1 to 9999.'),
        ),
      }),
    ),
    v.description(
      'Represents a whole calendar date, for example a date of birth. The time of day and time zone are either specified elsewhere or are not significant. The date is relative to the [Proleptic Gregorian Calendar](https://en.wikipedia.org/wiki/Proleptic_Gregorian_calendar). The date must be a valid calendar date between the year 1 and 9999.',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema = v.pipe(
  v.partial(
    v.object({
      allDay: v.pipe(DateSchema, v.description('All day event.')),
      timed: v.pipe(v.string(), v.description('Non all day event.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime' }),
)

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime = v.InferOutput<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema,
        v.description('The end time of the event.'),
      ),
      eventId: v.pipe(v.string(), v.description('ID of the event.')),
      startTime: v.pipe(
        AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema,
        v.description('The start time of the event.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('Title of the event (at the time the message was generated).'),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent' }),
)

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent = v.InferOutput<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Creation of an event (no extra data for now).')),
  v.metadata({ ref: 'AppsDynamiteSharedCalendarEventAnnotationDataEventCreation' }),
)

export type AppsDynamiteSharedCalendarEventAnnotationDataEventCreation = v.InferOutput<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataSchema = v.pipe(
  v.partial(
    v.object({
      calendarEvent: AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema,
      eventCreation: v.pipe(
        AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema,
        v.description('Notification about the creation of an event.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCalendarEventAnnotationData' }),
)

export type AppsDynamiteSharedCalendarEventAnnotationData = v.InferOutput<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataSchema
>

export const AppsDynamiteSharedMeetMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        meetingCode: v.pipe(
          v.string(),
          v.description(
            'Required. A globally unique code (e.g. "cxv-zbgj-wzw") that points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
          ),
        ),
        meetingUrl: v.pipe(
          v.string(),
          v.description(
            'Required. A URL, in the format "https://meet.google.com/*" (e.g. https://meet.google.com/cxv-zbgj-wzw), to identify and access the meeting space.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata specific for a Meet call that are required to generate call artifacts.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedMeetMetadata' }),
)

export type AppsDynamiteSharedMeetMetadata = v.InferOutput<
  typeof AppsDynamiteSharedMeetMetadataSchema
>

export const AppsDynamiteSharedCallMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        meetMetadata: v.pipe(
          AppsDynamiteSharedMeetMetadataSchema,
          v.description('Metadata specific for the Meet call.'),
        ),
      }),
    ),
    v.description(
      'Metadata required to generate call artifacts. This can either be the metadata for a Meet or, in the future, Google Voice call.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCallMetadata' }),
)

export type AppsDynamiteSharedCallMetadata = v.InferOutput<
  typeof AppsDynamiteSharedCallMetadataSchema
>

export const AppsDynamiteSharedCallAnnotationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        callEndedTimestamp: v.pipe(
          v.string(),
          v.description(
            'Timestamp when the call ended. Used to render the call ended system message.',
          ),
        ),
        callMetadata: v.pipe(
          AppsDynamiteSharedCallMetadataSchema,
          v.description(
            'Required. Call metadata required to create the call artifacts. For now, the metadata contains only the call id to identify the call. This field allows additional data (e.g. voice call type) to be added if needed in the future.',
          ),
        ),
        callStatus: v.pipe(
          v.picklist(['CALL_STATUS_UNSPECIFIED', 'CALL_STARTED', 'CALL_MISSED', 'CALL_ENDED']),
          v.description(
            "Required. Indicates the call status for the space. Used to determine the chip's state.",
          ),
        ),
      }),
    ),
    v.description(
      'Data used to render Meet or Google Voice chips in Chat. See go/dynamite-calling-artifacts-in-chat.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCallAnnotationData' }),
)

export type AppsDynamiteSharedCallAnnotationData = v.InferOutput<
  typeof AppsDynamiteSharedCallAnnotationDataSchema
>

export const AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema = v.pipe(
  v.partial(
    v.object({
      oldAssignee: v.pipe(
        UserIdSchema,
        v.description(
          'Obfuscated user ID of previous assignee. Not set if the task was originally not assigned.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataAssigneeChange' }),
)

export type AppsDynamiteSharedTasksAnnotationDataAssigneeChange = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataCompletionChange' }),
)

export type AppsDynamiteSharedTasksAnnotationDataCompletionChange = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCreationSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataCreation' }),
)

export type AppsDynamiteSharedTasksAnnotationDataCreation = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataCreationSchema
>

export const AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataDeletionChange' }),
)

export type AppsDynamiteSharedTasksAnnotationDataDeletionChange = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assignee: v.pipe(
          UserIdSchema,
          v.description(
            "Obfuscated user ID of new assignee. Not set if the task doesn't have an assignee.",
          ),
        ),
        completed: v.pipe(v.boolean(), v.description('Whether the task is marked as completed.')),
        deleted: v.pipe(v.boolean(), v.description('Whether the task is marked as deleted.')),
        description: v.pipe(
          v.string(),
          v.description(
            "The description of the task. If Task original description's length is greater than 1024, then Task BE sends the truncated description to Dynamite Integration Server.",
          ),
        ),
        startDate: v.pipe(
          DateSchema,
          v.description(
            'Set if the task has a date but no time. Source of truth in Tasks BE: http://shortn/_wyT7eB4Ixv',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Set if the task has both a date and a time. Source of truth in Tasks BE: http://shortn/_u6cr0F5ttE',
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the task.')),
      }),
    ),
    v.description('All relevant task properties for a Chat message.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataTaskProperties' }),
)

export type AppsDynamiteSharedTasksAnnotationDataTaskProperties = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema
>

export const AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "Used for task card attachments on custom user messages that should be kept as is without generating an i18n event message, e.g. the user starts a conversation from an existing task. IMPORTANT: please don't populate this field yet as it could break existing flows until it's implemented. See code at http://shortn/_CM74CdENMx used by http://shortn/_5o85POJY8Q.",
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage' }),
)

export type AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema
>

export const AppsDynamiteSharedTasksAnnotationDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assigneeChange: AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema,
        completionChange: AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema,
        creation: AppsDynamiteSharedTasksAnnotationDataCreationSchema,
        deletionChange: AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema,
        taskId: v.pipe(
          v.string(),
          v.description('ID of task. Will be used to create deep links to Tasks.'),
        ),
        taskProperties: v.pipe(
          AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema,
          v.description('Task properties after the update has been applied.'),
        ),
        userDefinedMessage: AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema,
      }),
    ),
    v.description(
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTasksAnnotationData' }),
)

export type AppsDynamiteSharedTasksAnnotationData = v.InferOutput<
  typeof AppsDynamiteSharedTasksAnnotationDataSchema
>

export const GsuiteIntegrationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityFeedData: AppsDynamiteSharedActivityFeedAnnotationDataSchema,
        assistantData: AppsDynamiteSharedAssistantAnnotationDataSchema,
        calendarEventData: AppsDynamiteSharedCalendarEventAnnotationDataSchema,
        callData: v.pipe(
          AppsDynamiteSharedCallAnnotationDataSchema,
          v.description('Data used to render call artifacts.'),
        ),
        clientType: v.picklist([
          'UNKNOWN_CLIENT_TYPE',
          'MEET',
          'TASKS',
          'CALENDAR_EVENT',
          'ASSISTANT',
          'ACTIVITY_FEED_SERVICE',
        ]),
        indexableTexts: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of all strings that are to be indexed for this 1P chip. Each string in this list would be the contents of a single string field in the 1P chip. Eg. For Tasks[title = “hello world”, description = “good bye”]. If we want to index only the title, this would be set to [“hello world”]. If both title and description, then this would be [“hello world”, “good bye”]. Please make sure that the contents of this field is a subset of strings that are rendered as part of the 1P Chip.',
          ),
        ),
        tasksData: AppsDynamiteSharedTasksAnnotationDataSchema,
      }),
    ),
    v.description('Annotation metadata for a GsuiteIntegration artifact.'),
  ),
  v.metadata({ ref: 'GsuiteIntegrationMetadata' }),
)

export type GsuiteIntegrationMetadata = v.InferOutput<typeof GsuiteIntegrationMetadataSchema>

export const AppsDynamiteSharedUserBlockRelationshipSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ hasBlockedRequester: v.boolean(), isBlockedByRequester: v.boolean() })),
    v.description('User-block relationship'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedUserBlockRelationship' }),
)

export type AppsDynamiteSharedUserBlockRelationship = v.InferOutput<
  typeof AppsDynamiteSharedUserBlockRelationshipSchema
>

export const SupportUrlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adminConfigUrl: v.pipe(
          v.string(),
          v.description(
            'Link to the admin configuration webpage for the bot. Configured by Pantheon, may be empty.',
          ),
        ),
        deletionPolicyUrl: v.pipe(
          v.string(),
          v.description(
            'Link to the deletion policy webpage for the bot. Configured by Pantheon, may be empty.',
          ),
        ),
        gwmUrl: v.pipe(v.string(), v.description('Link to GWM page of the app. May be empty.')),
        privacyPolicyUrl: v.pipe(
          v.string(),
          v.description('Link to the privacy policy webpage for the bot. May be empty.'),
        ),
        setupUrl: v.pipe(
          v.string(),
          v.description(
            'Link to the setup webpage for the bot. Configured by Pantheon, may be empty.',
          ),
        ),
        supportUrl: v.pipe(
          v.string(),
          v.description('Link to the support webpage for the developer of the bot. May be empty.'),
        ),
        tosUrl: v.pipe(
          v.string(),
          v.description('Link to the terms of service webpage for the bot. May be empty.'),
        ),
      }),
    ),
    v.description('Urls with additional bot related information.'),
  ),
  v.metadata({ ref: 'SupportUrls' }),
)

export type SupportUrls = v.InferOutput<typeof SupportUrlsSchema>

export const BotInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appAllowlistStatus: v.picklist([
          'UNSPECIFIED_STATUS',
          'ALLOWED',
          'ALL_APPS_DISABLED_BY_ADMIN',
          'APP_NOT_ALLOWLISTED_BY_ADMIN',
        ]),
        appId: v.pipe(
          AppIdSchema,
          v.description('Identifier of the application associated with the bot.'),
        ),
        botAvatarUrl: v.pipe(
          v.string(),
          v.description(
            'URL for the avatar picture of the User in dynamite. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries',
          ),
        ),
        botName: v.pipe(
          v.string(),
          v.description(
            'Non-unique, user-defined display name of the Bot. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries.',
          ),
        ),
        description: v.pipe(v.string(), v.description('Short description for the bot.')),
        developerName: v.pipe(v.string(), v.description('Name of bot developer.')),
        marketPlaceBannerUrl: v.pipe(
          v.string(),
          v.description(
            'URL for the banner image in GSuite Market Place. The banner will be 220x140.',
          ),
        ),
        status: v.pipe(
          v.picklist(['UNKNOWN_STATUS', 'ENABLED', 'DISABLED_BY_DEVELOPER']),
          v.description('Indicates whether bot is enabled/disabled.'),
        ),
        supportHomeScreen: v.pipe(v.boolean(), v.description('If the app supports a home screen.')),
        supportUrls: v.pipe(
          SupportUrlsSchema,
          v.description(
            'Urls with additional information related to the bot. This field should always be set even if all the fields within it are empty, so that it is convenient for clients to work with this field in javascript.',
          ),
        ),
        supportedUses: v.pipe(
          v.array(
            v.picklist(['UNKNOWN', 'CAN_ADD_TO_DM', 'CAN_ADD_TO_ROOM', 'CAN_ADD_TO_HUMAN_DM']),
          ),
          v.description(
            'The supported uses are limited according to the user that made the request. If the user does not have permission to use the bot, the list will be empty. This could occur for non whitelisted bots in the catalog.',
          ),
        ),
      }),
    ),
    v.description('Bot-specific profile information.'),
  ),
  v.metadata({ ref: 'BotInfo' }),
)

export type BotInfo = v.InferOutput<typeof BotInfoSchema>

export const AppsDynamiteSharedOrganizationInfoConsumerInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Intentionally empty. Used to disambiguate consumer and customer use cases in oneof below.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedOrganizationInfoConsumerInfo' }),
)

export type AppsDynamiteSharedOrganizationInfoConsumerInfo = v.InferOutput<
  typeof AppsDynamiteSharedOrganizationInfoConsumerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoCustomerInfoSchema = v.pipe(
  v.partial(v.object({ customerId: CustomerIdSchema })),
  v.metadata({ ref: 'AppsDynamiteSharedOrganizationInfoCustomerInfo' }),
)

export type AppsDynamiteSharedOrganizationInfoCustomerInfo = v.InferOutput<
  typeof AppsDynamiteSharedOrganizationInfoCustomerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consumerInfo: AppsDynamiteSharedOrganizationInfoConsumerInfoSchema,
        customerInfo: AppsDynamiteSharedOrganizationInfoCustomerInfoSchema,
      }),
    ),
    v.description('Contains info about the entity that something is, or is owned by.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedOrganizationInfo' }),
)

export type AppsDynamiteSharedOrganizationInfo = v.InferOutput<
  typeof AppsDynamiteSharedOrganizationInfoSchema
>

export const AppsDynamiteSharedPhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.string(), v.description('The phone number type, e.g., work, mobile, etc.')),
      value: v.pipe(v.string(), v.description('The actual phone number.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedPhoneNumber' }),
)

export type AppsDynamiteSharedPhoneNumber = v.InferOutput<
  typeof AppsDynamiteSharedPhoneNumberSchema
>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatarUrl: v.pipe(
          v.string(),
          v.description('URL for the avatar picture of the User in dynamite'),
        ),
        blockRelationship: v.pipe(
          AppsDynamiteSharedUserBlockRelationshipSchema,
          v.description(
            'Information about whether the user is blocked by requester and/or has blocked requester.',
          ),
        ),
        botInfo: v.pipe(
          BotInfoSchema,
          v.description('Bot-specific profile information. Leave it empty for human users.'),
        ),
        deleted: v.pipe(
          v.boolean(),
          v.description(
            'Deleted flag, if true, means User has been soft-deleted/purged Deprecated. Use user_account_state field instead.',
          ),
        ),
        email: v.pipe(v.string(), v.description('Email ID of the user')),
        firstName: v.pipe(v.string(), v.description('First or given name of the user')),
        gender: v.pipe(v.string(), v.description('Gender of the user')),
        id: v.pipe(UserIdSchema, v.description('UserId')),
        isAnonymous: v.pipe(
          v.boolean(),
          v.description(
            'Set to true if none of the depending services (Gaia, PeopleApi) returns any info for this user.',
          ),
        ),
        lastName: v.pipe(v.string(), v.description('Last or family name of the user')),
        name: v.pipe(
          v.string(),
          v.description('Non-unique, user-defined display name of the User'),
        ),
        organizationInfo: v.pipe(
          AppsDynamiteSharedOrganizationInfoSchema,
          v.description(
            'Information about whether the user is a consumer user, or the GSuite customer that they belong to.',
          ),
        ),
        phoneNumber: v.pipe(
          v.array(AppsDynamiteSharedPhoneNumberSchema),
          v.description('Phone number(s) of the user'),
        ),
        userAccountState: v.pipe(
          v.picklist([
            'UNKNOWN_USER_ACCOUNT_STATE',
            'ENABLED',
            'DISABLED',
            'DELETED',
            'TEMPORARY_UNAVAILABLE',
          ]),
          v.description("State of user's Gaia Account"),
        ),
        userProfileVisibility: v.pipe(
          v.picklist([
            'UNKNOWN_USER_PROFILE_VISIBILITY',
            'FULL_PROFILE',
            'PRIMARY_MAIL',
            'INVITEE_EMAIL',
            'DELETED_USER',
            'UNKNOWN_USER',
            'FAILURE',
          ]),
          v.description("Visibility of user's Profile"),
        ),
      }),
    ),
    v.description('User profile information. This user is not necessarily member of a space.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const IncomingWebhookChangedMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        incomingWebhookName: v.pipe(
          v.string(),
          v.description(
            'The webhook name at the time of the change. Used in Spanner storage, BE API responses and FE API responses.',
          ),
        ),
        initiatorId: v.pipe(
          UserIdSchema,
          v.description(
            'The user id of the user whose action triggered this system message. Used in Spanner storage, BE API responses and FE API responses.',
          ),
        ),
        initiatorProfile: v.pipe(
          UserSchema,
          v.description(
            'Complete profile when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in. Used in FE API responses.',
          ),
        ),
        obfuscatedIncomingWebhookId: v.pipe(
          v.string(),
          v.description(
            'The webhook id of the incoming webhook in question. This field should not be used to load webhook information dynamically and is only present for debugging purposes. Used in Spanner storage, BE API responses and FE API responses.',
          ),
        ),
        oldIncomingWebhookName: v.pipe(
          v.string(),
          v.description(
            'Only populated for UPDATED_NAME and UPDATED_NAME_AND_AVATAR events, where the webhook name was changed. Used in Spanner storage, BE API responses and FE API responses.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'ADDED',
            'UPDATED',
            'REMOVED',
            'UPDATED_NAME',
            'UPDATED_AVATAR',
            'UPDATED_NAME_AND_AVATAR',
          ]),
          v.description('Used in Spanner storage, BE API responses and FE API responses.'),
        ),
      }),
    ),
    v.description(
      'Annotation metadata to display system messages for incoming webhook events. Next Tag: 7',
    ),
  ),
  v.metadata({ ref: 'IncomingWebhookChangedMetadata' }),
)

export type IncomingWebhookChangedMetadata = v.InferOutput<
  typeof IncomingWebhookChangedMetadataSchema
>

export const PinnedItemIdSchema = v.pipe(
  v.partial(
    v.object({
      driveId: v.pipe(
        v.string(),
        v.description('Identifier for a Drive file (e.g. Docs, Sheets, Slides).'),
      ),
    }),
  ),
  v.metadata({ ref: 'PinnedItemId' }),
)

export type PinnedItemId = v.InferOutput<typeof PinnedItemIdSchema>

export const IntegrationConfigMutationSchema = v.pipe(
  v.partial(
    v.object({
      addApp: v.pipe(AppIdSchema, v.description('Add an app using its identifier.')),
      addPinnedItem: v.pipe(
        PinnedItemIdSchema,
        v.description('Add a pinned tab using its identifier.'),
      ),
      removeApp: v.pipe(AppIdSchema, v.description('Remove an active app using its identifier.')),
      removePinnedItem: v.pipe(
        PinnedItemIdSchema,
        v.description('Remove an active pinned tab using its identifier.'),
      ),
    }),
  ),
  v.metadata({ ref: 'IntegrationConfigMutation' }),
)

export type IntegrationConfigMutation = v.InferOutput<typeof IntegrationConfigMutationSchema>

export const IntegrationConfigUpdatedMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        initiatorId: v.pipe(
          UserIdSchema,
          v.description('The user whose action triggered this system message.'),
        ),
        mutations: v.pipe(
          v.array(IntegrationConfigMutationSchema),
          v.description('A list of updates applied on the integration config.'),
        ),
      }),
    ),
    v.description(
      'Annotation metadata to display system message for integration config updated event. This metadata is stored in spanner, and can be dispatched to clients without any field modification or transformation.',
    ),
  ),
  v.metadata({ ref: 'IntegrationConfigUpdatedMetadata' }),
)

export type IntegrationConfigUpdatedMetadata = v.InferOutput<
  typeof IntegrationConfigUpdatedMetadataSchema
>

export const SafeUrlProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        privateDoNotAccessOrElseSafeUrlWrappedValue: v.pipe(
          v.string(),
          v.description(
            'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
          ),
        ),
      }),
    ),
    v.description(
      'Message containing a string that is safe to use in URL contexts in DOM APIs and HTML documents, where the URL context does not refer to a resource that loads code.',
    ),
  ),
  v.metadata({ ref: 'SafeUrlProto' }),
)

export type SafeUrlProto = v.InferOutput<typeof SafeUrlProtoSchema>

export const InteractionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        url: v.pipe(
          SafeUrlProtoSchema,
          v.description(
            'A general navigation target associated with the annotation this message is contained in. For smart chips, this will be the destination of the tap/click target and will be returned by the server. For scenarios where the chip originated from a user-provided url, this value will be provided by clients; otherwise it will be built by the corresponding metadata parts.',
          ),
        ),
      }),
    ),
    v.description(
      'Interaction data for an annotation, which may be supplemental to the metadata oneof. For example, this will contain the fully built navigation target for smart chips. NEXT TAG: 2',
    ),
  ),
  v.metadata({ ref: 'InteractionData' }),
)

export type InteractionData = v.InferOutput<typeof InteractionDataSchema>

export const AppsDynamiteSharedSegmentedMembershipCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memberType: v.picklist(['MEMBER_TYPE_UNSPECIFIED', 'HUMAN_USER', 'ROSTER_MEMBER']),
        membershipCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('count of members with given type and state'),
        ),
        membershipState: v.picklist([
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ]),
      }),
    ),
    v.description(
      'Contains info on membership count for member types: HUMAN_USER, APP_USER & ROSTER_MEMBER different states: INVITED, JOINED',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedSegmentedMembershipCount' }),
)

export type AppsDynamiteSharedSegmentedMembershipCount = v.InferOutput<
  typeof AppsDynamiteSharedSegmentedMembershipCountSchema
>

export const AppsDynamiteSharedSegmentedMembershipCountsSchema = v.pipe(
  v.partial(v.object({ value: v.array(AppsDynamiteSharedSegmentedMembershipCountSchema) })),
  v.metadata({ ref: 'AppsDynamiteSharedSegmentedMembershipCounts' }),
)

export type AppsDynamiteSharedSegmentedMembershipCounts = v.InferOutput<
  typeof AppsDynamiteSharedSegmentedMembershipCountsSchema
>

export const RosterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatarUrl: v.string(),
        id: RosterIdSchema,
        isMembershipVisibleToCaller: v.pipe(
          v.boolean(),
          v.description('Whether caller has visibility into members of the roster.'),
        ),
        membershipCount: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        name: v.string(),
        rosterGaiaKey: v.pipe(
          v.string(),
          v.description(
            'Roster gaia key, usually an email address. Set in looking up rosters response.',
          ),
        ),
        rosterState: v.pipe(
          v.picklist(['ROSTER_STATE_UNKNOWN', 'ROSTER_ACTIVE', 'ROSTER_DELETED']),
          v.description('Roster deletion state - considered active unless set to deleted'),
        ),
        segmentedMembershipCounts: v.pipe(
          AppsDynamiteSharedSegmentedMembershipCountsSchema,
          v.description(
            'Roster membership count. May contain counts based on member type and membership state.',
          ),
        ),
      }),
    ),
    v.description('Roster profile information.'),
  ),
  v.metadata({ ref: 'Roster' }),
)

export type Roster = v.InferOutput<typeof RosterSchema>

export const MemberSchema = v.pipe(
  v.partial(v.object({ roster: RosterSchema, user: UserSchema })),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembershipChangedMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affectedMemberProfiles: v.array(MemberSchema),
        affectedMembers: v.pipe(
          v.array(MemberIdSchema),
          v.description('List of users and rosters whose membership status changed.'),
        ),
        affectedMemberships: v.array(AffectedMembershipSchema),
        initiator: v.pipe(
          UserIdSchema,
          v.description('The user whose action triggered this system message.'),
        ),
        initiatorProfile: v.pipe(
          UserSchema,
          v.description(
            'Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
          ),
        ),
        initiatorType: v.pipe(
          v.picklist([
            'INITIATOR_TYPE_UNSPECIFIED',
            'INITIATOR_TYPE_END_USER',
            'INITIATOR_TYPE_ADMIN',
          ]),
          v.description('The type of the user who initiated this membership change.'),
        ),
        type: v.picklist([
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
        ]),
      }),
    ),
    v.description(
      'Annotation metadata to display system messages for membership changes. Next Tag: 8',
    ),
  ),
  v.metadata({ ref: 'MembershipChangedMetadata' }),
)

export type MembershipChangedMetadata = v.InferOutput<typeof MembershipChangedMetadataSchema>

export const ReadReceiptsSettingsUpdatedMetadataSchema = v.pipe(
  v.partial(
    v.object({
      readReceiptsEnabled: v.pipe(v.boolean(), v.description('The new read receipts state.')),
    }),
  ),
  v.metadata({ ref: 'ReadReceiptsSettingsUpdatedMetadata' }),
)

export type ReadReceiptsSettingsUpdatedMetadata = v.InferOutput<
  typeof ReadReceiptsSettingsUpdatedMetadataSchema
>

export const RequiredMessageFeaturesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requiredFeatures: v.array(
          v.picklist([
            'REQUIRED_FEATURE_UNSPECIFIED',
            'REQUIRED_FEATURE_MESSAGE_QUOTING',
            'REQUIRED_FEATURE_TOMBSTONES_IN_DMS_AND_UFRS',
            'REQUIRED_FEATURE_CUSTOM_HYPERLINK',
            'REQUIRED_FEATURE_SMART_CHIP',
          ]),
        ),
      }),
    ),
    v.description('A list of capabilities that are used in this message.'),
  ),
  v.metadata({ ref: 'RequiredMessageFeaturesMetadata' }),
)

export type RequiredMessageFeaturesMetadata = v.InferOutput<
  typeof RequiredMessageFeaturesMetadataSchema
>

export const AppsDynamiteSharedGroupDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'A simple text that describes the purpose of a single Group, the general theme of the topics to be posted and/or the denominator of the Group participants.',
          ),
        ),
        guidelines: v.pipe(
          v.string(),
          v.description(
            'A simple text describing the rules and expectations from members when participating in conversation.',
          ),
        ),
      }),
    ),
    v.description(
      'NEXT TAG: 3 A GroupDetails proto will store the information pertaining to single Group.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedGroupDetails' }),
)

export type AppsDynamiteSharedGroupDetails = v.InferOutput<
  typeof AppsDynamiteSharedGroupDetailsSchema
>

export const GroupDetailsUpdatedMetadataSchema = v.pipe(
  v.partial(
    v.object({
      newGroupDetails: AppsDynamiteSharedGroupDetailsSchema,
      prevGroupDetails: AppsDynamiteSharedGroupDetailsSchema,
    }),
  ),
  v.metadata({ ref: 'GroupDetailsUpdatedMetadata' }),
)

export type GroupDetailsUpdatedMetadata = v.InferOutput<typeof GroupDetailsUpdatedMetadataSchema>

export const RoomRenameMetadataSchema = v.pipe(
  v.partial(
    v.object({ newName: v.string(), prevName: v.pipe(v.string(), v.description('NEXT_TAG: 3')) }),
  ),
  v.metadata({ ref: 'RoomRenameMetadata' }),
)

export type RoomRenameMetadata = v.InferOutput<typeof RoomRenameMetadataSchema>

export const AppsDynamiteSharedGroupVisibilitySchema = v.pipe(
  v.partial(v.object({ state: v.picklist(['UNKNOWN', 'PRIVATE', 'PUBLIC']) })),
  v.metadata({ ref: 'AppsDynamiteSharedGroupVisibility' }),
)

export type AppsDynamiteSharedGroupVisibility = v.InferOutput<
  typeof AppsDynamiteSharedGroupVisibilitySchema
>

export const RoomUpdatedMetadataSchema = v.pipe(
  v.partial(
    v.object({
      groupDetailsMetadata: GroupDetailsUpdatedMetadataSchema,
      groupLinkSharingEnabled: v.boolean(),
      initiator: v.pipe(
        UserSchema,
        v.description(
          'The user who initiated this room update. Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
        ),
      ),
      initiatorType: v.pipe(
        v.picklist([
          'INITIATOR_TYPE_UNSPECIFIED',
          'INITIATOR_TYPE_END_USER',
          'INITIATOR_TYPE_ADMIN',
        ]),
        v.description('The type of the user who initiated this room update.'),
      ),
      name: v.pipe(v.string(), v.description('What was updated in the room.')),
      renameMetadata: RoomRenameMetadataSchema,
      visibility: v.pipe(
        AppsDynamiteSharedGroupVisibilitySchema,
        v.description('DEPRECATED: See GroupVisibility proto definition.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RoomUpdatedMetadata' }),
)

export type RoomUpdatedMetadata = v.InferOutput<typeof RoomUpdatedMetadataSchema>

export const SlashCommandMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        argumentsHint: v.pipe(
          v.string(),
          v.description('Hint string for the arguments expected by the slash command.'),
        ),
        commandId: v.pipe(v.string(), v.description('Unique id for the slash command.')),
        commandName: v.pipe(v.string(), v.description('Name of the slash command.')),
        id: v.pipe(UserIdSchema, v.description('ID of the bot which owns the slash command.')),
        triggersDialog: v.pipe(
          v.boolean(),
          v.description('Whether or not this slash command should trigger a dialog.'),
        ),
        type: v.picklist(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE', 'FAILED_TO_ADD']),
      }),
    ),
    v.description('Annotation metadata for slash commands (/).'),
  ),
  v.metadata({ ref: 'SlashCommandMetadata' }),
)

export type SlashCommandMetadata = v.InferOutput<typeof SlashCommandMetadataSchema>

export const UrlMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description("Domain for this url. If it's an IP address the address is returned."),
        ),
        gwsUrl: v.pipe(SafeUrlProtoSchema, v.description('The signed GWS URL.')),
        gwsUrlExpirationTimestamp: v.pipe(
          v.string(),
          v.description('The expiration timestamp for GWS URL, only set when gws_url is set.'),
        ),
        imageHeight: v.pipe(
          v.string(),
          v.description(
            'Dimensions of the image: height. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
          ),
        ),
        imageUrl: v.pipe(v.string(), v.description('Representative image of the website.')),
        imageWidth: v.pipe(
          v.string(),
          v.description(
            'Dimensions of the image: width. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
          ),
        ),
        intImageHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Dimensions of the image: height.'),
        ),
        intImageWidth: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Dimensions of the image: width.'),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            "Mime type of the content (Currently mapped from Page Render Service ItemType) Note that this is not necessarily the mime type of the http resource. For example a text/html from youtube or vimeo may actually be classified as a video type. Then we shall mark it as video/* since we don't know exactly what type of video it is.",
          ),
        ),
        redirectUrl: v.pipe(
          SafeUrlProtoSchema,
          v.description('The stable redirect URL pointing to frontend server.'),
        ),
        shouldNotRender: v.pipe(
          v.boolean(),
          v.description(
            'If the UrlMetadata is missing data for rendering a chip. Deprecated. Use Annotation.ChipRenderType instead.',
          ),
        ),
        snippet: v.pipe(v.string(), v.description('Snippet/small description of the weblink.')),
        title: v.pipe(v.string(), v.description('Title of the Weblink.')),
        url: v.pipe(SafeUrlProtoSchema, v.description('The original URL.')),
        urlSource: v.picklist([
          'URL_SOURCE_UNKNOWN',
          'SERVER_SUPPLIED_POLICY_VIOLATION',
          'AUTO_DETECTED_PLAIN_TEXT',
          'RICH_TEXT',
        ]),
      }),
    ),
    v.description(
      "Annotation metadata for a Weblink. In case of pasted link it can qualify to be other types in addition to being a URL - like DRIVE_DOC/DRIVE_SHEET and so on. The URL metadata will also be present and it's up to the client to decide which metadata to render it with. These fields are filled in using page render service.",
    ),
  ),
  v.metadata({ ref: 'UrlMetadata' }),
)

export type UrlMetadata = v.InferOutput<typeof UrlMetadataSchema>

export const InviteeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'Email as typed by the user when invited to Room or DM. This value will be canonicalized and hashed before retained in storage.',
          ),
        ),
        userId: v.pipe(UserIdSchema, v.description('Unique, immutable ID of the User.')),
      }),
    ),
    v.description('Invitee information from a Dynamite invitation. See go/dynamite-invitee-mgmt.'),
  ),
  v.metadata({ ref: 'InviteeInfo' }),
)

export type InviteeInfo = v.InferOutput<typeof InviteeInfoSchema>

export const UserMentionMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            'Display name of the mentioned user. This field should remain empty when clients resolve a UserMention annotation. It will be filled in when a UserMention is generated by the Integration Server.',
          ),
        ),
        gender: v.pipe(
          v.string(),
          v.description(
            'Gender of the mentioned user. One of "female", "male" or "other". Used for choosing accurate translations for strings that contain the UserMention, when these need to be constructed (e.g. task assignment update message). This field should remain empty when clients resolve a UserMention. It will be filled in when a UserMention is generated by the Integration Server.',
          ),
        ),
        id: v.pipe(
          UserIdSchema,
          v.description(
            'To be deprecated. Use invitee_info field instead. ID of the User mentioned. This field should remain empty when type == MENTION_ALL.',
          ),
        ),
        inviteeInfo: v.pipe(
          InviteeInfoSchema,
          v.description(
            'Invitee UserId and email used when mentioned. This field should remain empty when type == MENTION_ALL. Invitee_info.email is only used when a user is @-mentioned with an email address, and it will be empty when clients get messages from Backend.',
          ),
        ),
        type: v.picklist([
          'TYPE_UNSPECIFIED',
          'INVITE',
          'UNINVITE',
          'MENTION',
          'MENTION_ALL',
          'FAILED_TO_ADD',
        ]),
        userMentionError: v.pipe(
          v.picklist(['USER_MENTION_ERROR_UNSPECIFIED', 'MEMBERSHIP_LIMIT_EXCEEDED']),
          v.description(
            'Specific reason for the user mention failing, for fine-grained processing by clients (i.e. specific error message for space limit exceeded case) IMPORTANT: Set this only for FAILED_TO_ADD case.',
          ),
        ),
      }),
    ),
    v.description('Annotation metadata for user mentions (+/@/-).'),
  ),
  v.metadata({ ref: 'UserMentionMetadata' }),
)

export type UserMentionMetadata = v.InferOutput<typeof UserMentionMetadataSchema>

export const BroadcastAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessPolicy: v.pipe(
          v.picklist(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC']),
          v.description("The policy that controls the broadcast's viewer access."),
        ),
        viewUrl: v.pipe(
          v.string(),
          v.description(
            'A URL that can be used to access the broadcast of the meeting. This field will be empty if broadcast is not enabled. It will be populated by the backend. Clients cannot modify the value.',
          ),
        ),
      }),
    ),
    v.description('Broadcast access information of a meeting space.'),
  ),
  v.metadata({ ref: 'BroadcastAccess' }),
)

export type BroadcastAccess = v.InferOutput<typeof BroadcastAccessSchema>

export const UserDisplayInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatarUrl: v.pipe(v.string(), v.description('The avatar to show for this user')),
        displayName: v.pipe(v.string(), v.description('The name to show for this user')),
      }),
    ),
    v.description('Resource for displaying user info'),
  ),
  v.metadata({ ref: 'UserDisplayInfo' }),
)

export type UserDisplayInfo = v.InferOutput<typeof UserDisplayInfoSchema>

export const WhiteboardInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The Cosmo Id of the whiteboard document (Jam).')),
        title: v.pipe(v.string(), v.description('Title of the whiteboard document.')),
        uri: v.pipe(v.string(), v.description('The uri for whiteboard document.')),
      }),
    ),
    v.description(
      'Information on a whiteboard attached to an active conference. A whiteboard is a Jam document.',
    ),
  ),
  v.metadata({ ref: 'WhiteboardInfo' }),
)

export type WhiteboardInfo = v.InferOutput<typeof WhiteboardInfoSchema>

export const DocumentInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        whiteboardInfo: v.pipe(WhiteboardInfoSchema, v.description('A whiteboard document.')),
      }),
    ),
    v.description('Information on a document attached to an active conference.'),
  ),
  v.metadata({ ref: 'DocumentInfo' }),
)

export type DocumentInfo = v.InferOutput<typeof DocumentInfoSchema>

export const ReactionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emoji: v.pipe(v.string(), v.description('Unicode string representing a single emoji.')),
      }),
    ),
    v.description('Contains information about an emoji reaction.'),
  ),
  v.metadata({ ref: 'ReactionInfo' }),
)

export type ReactionInfo = v.InferOutput<typeof ReactionInfoSchema>

export const BroadcastStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedViewerCount: v.pipe(
          v.string(),
          v.description('Estimated concurrent viewer count.'),
        ),
      }),
    ),
    v.description('Statistics of the broadcast session.'),
  ),
  v.metadata({ ref: 'BroadcastStats' }),
)

export type BroadcastStats = v.InferOutput<typeof BroadcastStatsSchema>

export const LanguageConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spokenLanguages: v.pipe(
          v.array(v.string()),
          v.description('The spoken language(s) in BCP47 language code.'),
        ),
      }),
    ),
    v.description('The language configuration for the session.'),
  ),
  v.metadata({ ref: 'LanguageConfig' }),
)

export type LanguageConfig = v.InferOutput<typeof LanguageConfigSchema>

export const SessionStateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ackInfo: v.pipe(
          AckInfoSchema,
          v.description('Output only. The ack info of the session.'),
          v.metadata({ readOnly: true }),
        ),
        languageConfig: v.pipe(
          LanguageConfigSchema,
          v.description(
            "Immutable. The language configuration used by this session. When empty, captions will be disabled. It's a required field for transcription sessions.",
          ),
        ),
        lastActorDeviceId: v.pipe(
          v.string(),
          v.description(
            'Output only. The device id of the actor is set if the current state is a result of a user action, is empty otherwise.',
          ),
          v.metadata({ readOnly: true }),
        ),
        maxEndTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The max end time of the session, at this time the session will be force stopped/terminated. Clients are expected to use this timestamp to warn users about the force stop.',
          ),
          v.metadata({ readOnly: true }),
        ),
        sessionState: v.pipe(
          v.picklist(['SESSION_STATE_UNSPECIFIED', 'STARTING', 'ACTIVE', 'STOPPED']),
          v.description('State of the session.'),
        ),
        sessionStopReason: v.pipe(
          v.picklist([
            'SESSION_STOP_REASON_UNSPECIFIED',
            'USER_ACTION',
            'STOPPED_INITIALIZATION_FAILED',
            'STOPPED_TOO_LONG',
            'STOPPED_ALL_DEVICES_LEFT',
            'STOPPED_INTERNAL_FAILURES',
            'STOPPED_YOU_TUBE_LIVE_EVENT_ENDED',
          ]),
          v.description('Output only. The reason the session was transitioned to STOPPED state.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Information about the state of a (recording, broadcast, transcription...) session in a conference.',
    ),
  ),
  v.metadata({ ref: 'SessionStateInfo' }),
)

export type SessionStateInfo = v.InferOutput<typeof SessionStateInfoSchema>

export const BroadcastSessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        broadcastSessionId: v.pipe(
          v.string(),
          v.description('A unique server-generated ID for the broadcast session.'),
        ),
        broadcastStats: v.pipe(
          BroadcastStatsSchema,
          v.description("Output only. Current broadcast session's statistics."),
          v.metadata({ readOnly: true }),
        ),
        ingestionId: v.pipe(
          v.string(),
          v.description('Input only. Deprecated field, should not be used.'),
        ),
        sessionStateInfo: v.pipe(
          SessionStateInfoSchema,
          v.description("Broadcast session's state information."),
        ),
      }),
    ),
    v.description('Information about a broadcast session.'),
  ),
  v.metadata({ ref: 'BroadcastSessionInfo' }),
)

export type BroadcastSessionInfo = v.InferOutput<typeof BroadcastSessionInfoSchema>

export const CoActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityTitle: v.pipe(
          v.string(),
          v.description(
            'The title of the activity in this co-activity session. For example, this might be the title of the video being co-watched, or the name of the round of a game being co-played.',
          ),
        ),
        coActivityApp: v.pipe(
          v.picklist([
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
          ]),
          v.description('Identifies the app handling this co-activity.'),
        ),
      }),
    ),
    v.description('Metadata about a co-activity session.'),
  ),
  v.metadata({ ref: 'CoActivity' }),
)

export type CoActivity = v.InferOutput<typeof CoActivitySchema>

export const CollaborationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachmentId: v.pipe(v.string(), v.description('The attachment being collaborated on.')),
        initiator: v.pipe(
          UserDisplayInfoSchema,
          v.description('Display info of the user who initiated the collaboration session.'),
        ),
        uri: v.pipe(v.string(), v.description('The uri of the artifact being collaborated on.')),
      }),
    ),
    v.description('Information about a collaboration session.'),
  ),
  v.metadata({ ref: 'Collaboration' }),
)

export type Collaboration = v.InferOutput<typeof CollaborationSchema>

export const CseInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cseDomain: v.pipe(
          v.string(),
          v.description(
            'CSE domain name claimed by the meeting owner\'s company. This field is expected to be used for display purposes only, i.e., "Extra encryption added by $cse_domain". It can differ from the `cse_domain` as defined elsewhere on the User, in the case of cross-domain meetings.',
          ),
        ),
        wrappedKey: v.pipe(
          v.string(),
          v.description('The wrapped CSE key used by this conference.'),
        ),
      }),
    ),
    v.description('Information needed for Client-side Encryption.'),
  ),
  v.metadata({ ref: 'CseInfo' }),
)

export type CseInfo = v.InferOutput<typeof CseInfoSchema>

export const PaygateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        callEndingSoonWarningTime: v.pipe(
          v.string(),
          v.description('Time when client should show message that the call is ending soon.'),
        ),
        callEndingTime: v.pipe(
          v.string(),
          v.description(
            'Time when the call will end if the user does not upgrade (after in-call upgrade support check has been implemented).',
          ),
        ),
        showUpgradePromos: v.pipe(
          v.boolean(),
          v.description(
            'This boolean is used by clients to decide whether the user should be shown promos to upgrade.',
          ),
        ),
      }),
    ),
    v.description(
      'Information provided to clients so that they can show upgrade promos and warnings on call ending early (for non-paying users).',
    ),
  ),
  v.metadata({ ref: 'PaygateInfo' }),
)

export type PaygateInfo = v.InferOutput<typeof PaygateInfoSchema>

export const PresenterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        byDeviceId: v.pipe(
          v.string(),
          v.description(
            'The device resource name of the device which requested the current presenter to be set. This field can not be modified by clients.',
          ),
        ),
        copresenterDeviceIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The device resource names of other devices which can control the current presentation.',
          ),
        ),
        presenterDeviceId: v.pipe(
          v.string(),
          v.description('The device resource name of the currently presenting device.'),
        ),
      }),
    ),
    v.description(
      'Presenter contains information about which device is currently presenting as well as which device requested the presenter to be set.',
    ),
  ),
  v.metadata({ ref: 'Presenter' }),
)

export type Presenter = v.InferOutput<typeof PresenterSchema>

export const RecordingEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.description(
            'The initiator of the latest event of the recording. It will be set for all user events (`type` is 100-199) and unset for all server events (`type` is 200-299).',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of event.'),
        ),
      }),
    ),
    v.description('A recording event is something that happens to the recording in a conference.'),
  ),
  v.metadata({ ref: 'RecordingEvent' }),
)

export type RecordingEvent = v.InferOutput<typeof RecordingEventSchema>

export const RecordingInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latestRecordingEvent: v.pipe(
          RecordingEventSchema,
          v.description(
            'The latest recording event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set if there is or was an active recording, which means there can be latest event when recording is INACTIVE.',
          ),
        ),
        ownerDisplayName: v.pipe(
          v.string(),
          v.description(
            'The display name of the owner of the recording output. Email notifications about uploaded recordings will also be sent to this owner.',
          ),
        ),
        producerDeviceId: v.pipe(
          v.string(),
          v.description(
            'The device resource name of the producer device for the currently active recording. Note that, after the producer drops/leaves the conference, this field will be cleaned up by the server after a delay.',
          ),
        ),
        recordingApplicationType: v.pipe(
          v.picklist([
            'RECORDING_APPLICATION_TYPE_UNSPECIFIED',
            'RECORDING',
            'GLIVE_STREAM',
            'BROADCAST',
          ]),
          v.description(
            'The application type of the current active recording. `RECORDING_APPLICATION_TYPE_UNSPECIFIED` if `recording_status` is inactive.',
          ),
        ),
        recordingId: v.pipe(
          v.string(),
          v.description(
            'An identifier for the current recording, if any. This is returned whenever recording_status is either `RECORDING_STARTING` or `RECORDING_STARTED`.',
          ),
        ),
        recordingStatus: v.pipe(
          v.picklist([
            'RECORDING_UNSPECIFIED',
            'RECORDING_INACTIVE',
            'RECORDING_STARTING',
            'RECORDING_STARTED',
          ]),
          v.description(
            'The current status of the recording. This can be used by clients to show a recording dot or similar to indicated to the user that a recording is taking place.',
          ),
        ),
      }),
    ),
    v.description(
      'This message is deprecated, please use RecordingSessionInfo instead. Information about recording in the current conference.',
    ),
  ),
  v.metadata({ ref: 'RecordingInfo' }),
)

export type RecordingInfo = v.InferOutput<typeof RecordingInfoSchema>

export const RecordingSessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ownerEmail: v.pipe(
          v.string(),
          v.description('Input only. Deprecated field, should not be used.'),
        ),
        recordingSessionId: v.pipe(
          v.string(),
          v.description('A unique server-generated ID for the recording session.'),
        ),
        sessionStateInfo: v.pipe(
          SessionStateInfoSchema,
          v.description("Recording session's state information."),
        ),
      }),
    ),
    v.description('Information about a recording session.'),
  ),
  v.metadata({ ref: 'RecordingSessionInfo' }),
)

export type RecordingSessionInfo = v.InferOutput<typeof RecordingSessionInfoSchema>

export const CallSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the access lock is currently on or off.'),
        ),
        accessType: v.pipe(
          v.picklist([
            'ACCESS_TYPE_UNSPECIFIED',
            'ACCESS_TYPE_OPEN',
            'ACCESS_TYPE_TRUSTED',
            'ACCESS_TYPE_RESTRICTED',
            'ACCESS_TYPE_CLOSED',
          ]),
          v.description('The current access type of the conference.'),
        ),
        allowJoiningBeforeHost: v.pipe(
          v.boolean(),
          v.description('Whether users can join this conference before a host (Host or Cohost).'),
        ),
        attendanceReportEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the attendance report is currently enabled or disabled.',
          ),
        ),
        audioLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the audio lock is currently on or off.'),
        ),
        chatLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the chat lock is currently on or off.'),
        ),
        cseEnabled: v.pipe(
          v.boolean(),
          v.description('Whether Client-side Encryption is enabled for this conference.'),
        ),
        moderationEnabled: v.pipe(
          v.boolean(),
          v.description('Indicates whether moderation is currently on or off.'),
        ),
        presentLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the present lock is currently on or off.'),
        ),
        reactionsLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the reactions lock is currently on or off.'),
        ),
        videoLock: v.pipe(
          v.boolean(),
          v.description('Indicates whether the video lock is currently on or off.'),
        ),
      }),
    ),
    v.description('Effective settings of the ongoing conference.'),
  ),
  v.metadata({ ref: 'CallSettings' }),
)

export type CallSettings = v.InferOutput<typeof CallSettingsSchema>

export const SessionEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.description(
            'The initiator of the latest event of the streaming session. It will be set for all user events (`type` is 100-199) and unset for all server events(`type` is 200-299).',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of event.'),
        ),
      }),
    ),
    v.description(
      'A session event is something that happens to the streaming session in a conference.',
    ),
  ),
  v.metadata({ ref: 'SessionEvent' }),
)

export type SessionEvent = v.InferOutput<typeof SessionEventSchema>

export const StreamViewerStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedViewerCount: v.pipe(
          v.string(),
          v.description('The estimate of the current viewer count.'),
        ),
      }),
    ),
    v.description('Information about viewers of the stream.'),
  ),
  v.metadata({ ref: 'StreamViewerStats' }),
)

export type StreamViewerStats = v.InferOutput<typeof StreamViewerStatsSchema>

export const StreamingSessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationType: v.pipe(
          v.picklist([
            'RECORDING_APPLICATION_TYPE_UNSPECIFIED',
            'RECORDING',
            'GLIVE_STREAM',
            'BROADCAST',
          ]),
          v.description('The application type of the current streaming session.'),
        ),
        latestSessionEvent: v.pipe(
          SessionEventSchema,
          v.description(
            'The latest streaming session event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set to a valid event and consistent with the status. It can be set when current session is inactive to indicate latest event that makes current session to become inactive.',
          ),
        ),
        ownerDisplayName: v.pipe(
          v.string(),
          v.description(
            "The display name of the owner of the recording output. It's only set when there will be uploaded recordings. Currently, it's only set when application type is RECORDING or GLIVE_STREAM.",
          ),
        ),
        sessionId: v.pipe(
          v.string(),
          v.description(
            'This is the REST name and unique identifier of this streaming session and has the form `spaces//recordings/` This is returned whenever status is either `STARTING` or `STARTED`.',
          ),
        ),
        status: v.pipe(
          v.picklist(['STATUS_UNSPECIFIED', 'INACTIVE', 'STARTING', 'LIVE']),
          v.description(
            'The current status of this streaming session. This can be used by clients to show session status indicator and/or notification.',
          ),
        ),
        trainingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'When true, this recording may be used for training new transcription models.',
          ),
        ),
        viewerAccessPolicy: v.pipe(
          v.picklist(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC']),
          v.description(
            'The policy that controls who can view the broadcast. This setting applies for broadcast session.',
          ),
        ),
        viewerStats: v.pipe(
          StreamViewerStatsSchema,
          v.description(
            'Contains information about viewers of the livestream. It is only set when application type is BROADCAST.',
          ),
        ),
      }),
    ),
    v.description('Information about a streaming session in conference.'),
  ),
  v.metadata({ ref: 'StreamingSessionInfo' }),
)

export type StreamingSessionInfo = v.InferOutput<typeof StreamingSessionInfoSchema>

export const TranscriptionSessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sessionStateInfo: v.pipe(
          SessionStateInfoSchema,
          v.description("Transcription session's state information."),
        ),
        transcriptionSessionId: v.pipe(
          v.string(),
          v.description('A unique server-generated ID for the transcription session.'),
        ),
      }),
    ),
    v.description('Information about a transcription session.'),
  ),
  v.metadata({ ref: 'TranscriptionSessionInfo' }),
)

export type TranscriptionSessionInfo = v.InferOutput<typeof TranscriptionSessionInfoSchema>

export const YouTubeBroadcastStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedViewerCount: v.pipe(
          v.string(),
          v.description('Estimated concurrent viewer count.'),
        ),
      }),
    ),
    v.description('Statistics of the YouTube broadcast session.'),
  ),
  v.metadata({ ref: 'YouTubeBroadcastStats' }),
)

export type YouTubeBroadcastStats = v.InferOutput<typeof YouTubeBroadcastStatsSchema>

export const YouTubeLiveBroadcastEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brandAccountGaiaId: v.pipe(
          v.string(),
          v.description(
            'Input only. If the channel_id is for a YouTube Channel owned by a Brand Account, client is required to populate this field with the obfuscated gaia id of the Brand account when starting the broadcast.',
          ),
        ),
        broadcastId: v.pipe(
          v.string(),
          v.description(
            'Input only. The broadcast id, used to control the lifecycle of the event on YouTube',
          ),
        ),
        channelId: v.pipe(
          v.string(),
          v.description('YouTube Channel associated with the broadcast.'),
        ),
        viewUrl: v.pipe(
          v.string(),
          v.description(
            'Output only. A URL that can be used to watch the meeting broadcast. Will be populated by the backend.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Information about the broadcast to YouTube.'),
  ),
  v.metadata({ ref: 'YouTubeLiveBroadcastEvent' }),
)

export type YouTubeLiveBroadcastEvent = v.InferOutput<typeof YouTubeLiveBroadcastEventSchema>

export const YouTubeBroadcastSessionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        broadcastStats: v.pipe(
          YouTubeBroadcastStatsSchema,
          v.description("Current broadcast session's statistics."),
        ),
        sessionStateInfo: v.pipe(
          SessionStateInfoSchema,
          v.description("YouTube broadcast session's state information."),
        ),
        youTubeBroadcastSessionId: v.pipe(
          v.string(),
          v.description('A unique server-generated ID for the broadcast session.'),
        ),
        youTubeLiveBroadcastEvent: v.pipe(
          YouTubeLiveBroadcastEventSchema,
          v.description('The YouTube Live broadcast event that is being streamed to.'),
        ),
      }),
    ),
    v.description('Information about a YouTube broadcast session.'),
  ),
  v.metadata({ ref: 'YouTubeBroadcastSessionInfo' }),
)

export type YouTubeBroadcastSessionInfo = v.InferOutput<typeof YouTubeBroadcastSessionInfoSchema>

export const CallInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        abuseReportingConfig: v.pipe(
          AbuseReportingConfigSchema,
          v.description('Abuse reporting configuration for the ongoing conference.'),
        ),
        artifactOwner: v.pipe(
          UserDisplayInfoSchema,
          v.description(
            'Output only. Display name of the owner of artifacts generated in this conference. The expected use of this in clients is to present info like "This recording will be sent to John Doe\'s Drive". This field can be empty if preferred display name determination fails for any reason.',
          ),
          v.metadata({ readOnly: true }),
        ),
        attachedDocuments: v.pipe(
          v.array(DocumentInfoSchema),
          v.description('Output only. Documents attached to an ongoing conference.'),
          v.metadata({ readOnly: true }),
        ),
        availableAccessTypes: v.pipe(
          v.array(
            v.picklist([
              'ACCESS_TYPE_UNSPECIFIED',
              'ACCESS_TYPE_OPEN',
              'ACCESS_TYPE_TRUSTED',
              'ACCESS_TYPE_RESTRICTED',
              'ACCESS_TYPE_CLOSED',
            ]),
          ),
          v.description('List of available access types of the conference.'),
        ),
        availableReactions: v.pipe(
          v.array(ReactionInfoSchema),
          v.description(
            'Output only. The set of reactions that clients are allowed to send and can expect to receive. Note that a device in the conference should have the MAY_SEND_REACTIONS privilege to be able to send reactions.',
          ),
          v.metadata({ readOnly: true }),
        ),
        broadcastSessionInfo: v.pipe(
          BroadcastSessionInfoSchema,
          v.description('Information about active broadcast session in the ongoing conference.'),
        ),
        calendarEventId: v.pipe(
          v.string(),
          v.description(
            'Output only. The calendar event ID of a Google Calendar event that the meeting space is associated with. If the meeting space is not associated with an event in Google Calendar, this field is empty. For recurring events, it refers to the recurring instance associated with the current call, as determined by the server.',
          ),
          v.metadata({ readOnly: true }),
        ),
        coActivity: v.pipe(
          CoActivitySchema,
          v.description(
            'The current co-activity session, or unset if there is none in progress. A co-activity session can be initiated by devices in JOINED state . Initiator of the co-activity is expected to populate this field to start the session. Once clients detect that the co-activity has finished, any JOINED device can clear this field to end the co-activity session. In the case of switching activities, the initiator of the new activity merely needs to override this with the new co-activity data, and all connected clients are expected to handle the transition gracefully.',
          ),
        ),
        collaboration: v.pipe(
          CollaborationSchema,
          v.description(
            'The current collaboration session, or unset if no collaboration is in progress.',
          ),
        ),
        cseInfo: v.pipe(
          CseInfoSchema,
          v.description('CSE information for the ongoing conference.'),
        ),
        maxJoinedDevices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The maximum number of devices that may be in the joined state simultaneously in this conference. This can be used by clients to guess whether it will be possible to join, but the only way to know is to try to join. It can also be used to inform users about the limit that is in effect. This limit is normally set when the conference is created and not changed during the lifetime of the conference. But there are some cases where it may change, so clients should be aware that the information may be stale.',
          ),
          v.metadata({ readOnly: true }),
        ),
        organizationName: v.pipe(
          v.string(),
          v.description(
            'Output only. The name or description of the organization or domain that the organizer belongs to. The expected use of this in clients is to present messages like "John Doe (outside of Google.com) is trying to join this call", where "Google.com" is the organization name. The field will be empty if the organization name could not be determined, possibly because of a backend error.',
          ),
          v.metadata({ readOnly: true }),
        ),
        paygateInfo: v.pipe(PaygateInfoSchema, v.description('Paygate information to clients.')),
        presenter: v.pipe(
          PresenterSchema,
          v.description(
            'The current presenter in the call, or unset if there is no current presenter. Clients can set this to change the presenter.',
          ),
        ),
        recordingInfo: v.pipe(
          RecordingInfoSchema,
          v.description(
            'Deprecated, use RecordingSessionInfo instead. Info about recording for this conference. This will always be set in server responses, with a valid recording status. This is superseded by streaming_sessions field, which contains the same information about this recording as well as additional information about other application type at the same time. This will be deprecated and removed at some point.',
          ),
        ),
        recordingSessionInfo: v.pipe(
          RecordingSessionInfoSchema,
          v.description('Information about active recording session in the ongoing conference.'),
        ),
        settings: v.pipe(CallSettingsSchema, v.description('Settings of the ongoing conference.')),
        streamingSessions: v.pipe(
          v.array(StreamingSessionInfoSchema),
          v.description(
            "Output only. Info about streaming sessions (recording or broadcast) for this conference. This should contain all active sessions. Currently, it's guaranteed to have at most one recording and at most one broadcast (at most two sessions in total). For each application type (recording or broadcast), latest inactive session is included if there's no active one.",
          ),
          v.metadata({ readOnly: true }),
        ),
        transcriptionSessionInfo: v.pipe(
          TranscriptionSessionInfoSchema,
          v.description(
            'Information about active transcription session in the ongoing conference.',
          ),
        ),
        viewerCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of devices viewing the conference - MeetingDevices that are in VIEWER role and JOINED state in the conference.',
          ),
        ),
        youTubeBroadcastSessionInfos: v.pipe(
          v.array(YouTubeBroadcastSessionInfoSchema),
          v.description(
            'Information about active YouTube broadcast sessions in the ongoing conference.',
          ),
        ),
      }),
    ),
    v.description(
      'Contains information regarding an ongoing conference (aka call) for a meeting space.',
    ),
  ),
  v.metadata({ ref: 'CallInfo' }),
)

export type CallInfo = v.InferOutput<typeof CallInfoSchema>

export const GatewayAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether third-party gateway accesses are enabled for this meeting space. If enabled, the actual access code can be retrieved by calling the GetGatewayAccess RPC method.',
          ),
        ),
      }),
    ),
    v.description('Details on the third-party interoperability settings for the meeting space.'),
  ),
  v.metadata({ ref: 'GatewayAccess' }),
)

export type GatewayAccess = v.InferOutput<typeof GatewayAccessSchema>

export const GatewaySipAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sipAccessCode: v.pipe(
          v.string(),
          v.description(
            'Permanent numeric code for manual entry on specially configured devices, currently the same as the PSTN "Universal pin".',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'The SIP URI the conference can be reached through. The string is on one of the formats: "sip:@" "sips:@" where currently is the 13-digit universal pin (with the future option to support using a Meet meeting code as well), and is a valid address to be resolved using a DNS SRV lookup, or a dotted quad.',
          ),
        ),
      }),
    ),
    v.description('Details how to join the conference via a SIP gateway.'),
  ),
  v.metadata({ ref: 'GatewaySipAccess' }),
)

export type GatewaySipAccess = v.InferOutput<typeof GatewaySipAccessSchema>

export const PhoneAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formattedPhoneNumber: v.pipe(
          v.string(),
          v.description(
            "The phone number to dial for this meeting space in INTERNATIONAL format. Full phone number with a leading '+' character and whitespace separations.",
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP 47/LDML language code for the language associated with this phone access. To be parsed by the i18n LanguageCode utility. Examples: "es-419" for Latin American Spanish, "fr-CA" for Canadian French.',
          ),
        ),
        phoneNumber: v.pipe(
          v.string(),
          v.description(
            "The phone number to dial for this meeting space in E.164 format. Full phone number with a leading '+' character.",
          ),
        ),
        pin: v.pipe(
          v.string(),
          v.description(
            'The PIN that users must enter after dialing the given number. The PIN consists of only decimal digits and the length may vary.',
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'The CLDR/ISO 3166 region code for the country associated with this phone access. To be parsed by the i18n RegionCode utility. Example: "SE" for Sweden.',
          ),
        ),
      }),
    ),
    v.description(
      'Phone access contains information required to dial into a conference using a regional phone number and a PIN that is specific to that phone number.',
    ),
  ),
  v.metadata({ ref: 'PhoneAccess' }),
)

export type PhoneAccess = v.InferOutput<typeof PhoneAccessSchema>

export const SettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessLock: v.pipe(
          v.boolean(),
          v.description(
            'The access lock of the meeting space that lets hosts control who can join the meeting.',
          ),
        ),
        accessType: v.pipe(
          v.picklist([
            'ACCESS_TYPE_UNSPECIFIED',
            'ACCESS_TYPE_OPEN',
            'ACCESS_TYPE_TRUSTED',
            'ACCESS_TYPE_RESTRICTED',
            'ACCESS_TYPE_CLOSED',
          ]),
          v.description('The access type of the meeting space.'),
        ),
        allowJoiningBeforeHost: v.pipe(
          v.boolean(),
          v.description(
            'Whether users can join before host in the conferences of this meeting space.',
          ),
        ),
        attendanceReportEnabled: v.pipe(
          v.boolean(),
          v.description('Whether attendance report is enabled for the meeting space.'),
        ),
        chatLock: v.pipe(
          v.boolean(),
          v.description(
            'The chat lock of the meeting space that lets owner control whether the participants can send chat messages.',
          ),
        ),
        cohostArtifactSharingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether meeting artifacts will be shared with cohosts.'),
        ),
        cseEnabled: v.pipe(
          v.boolean(),
          v.description('Whether Client-side Encryption is enabled for the meeting space.'),
        ),
        defaultAsViewer: v.pipe(
          v.boolean(),
          v.description('Whether the default role is viewer or not.'),
        ),
        moderationEnabled: v.pipe(
          v.boolean(),
          v.description('Indicates whether the meeting space is moderated.'),
        ),
        presentLock: v.pipe(
          v.boolean(),
          v.description(
            'The present lock of the meeting space that lets owner control whether the participants can present their screen.',
          ),
        ),
        reactionsLock: v.pipe(
          v.boolean(),
          v.description(
            'The reactions lock of the meeting space that lets owner control whether the participants can send reactions.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings of a meeting space that can be edited by users with corresponding manage privilege. These settings are always populated in responses.',
    ),
  ),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const UniversalPhoneAccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pin: v.pipe(
          v.string(),
          v.description(
            'The PIN that users must enter after dialing a universal number. The pin consists of only decimal digits and the length may vary, though it generally is longer than a PhoneAccess.pin.',
          ),
        ),
        pstnInfoUrl: v.pipe(
          v.string(),
          v.description(
            'This field has the same contents as the MeetingSpace.more_join_url field, and is included for compatibility reasons. Clients should use the other field instead. This field is deprecated and will be removed.',
          ),
        ),
      }),
    ),
    v.description(
      'Universal phone access contains information required to dial into a conference using one of a static list of phone numbers and a universal PIN. The phone number list is distributed separately.',
    ),
  ),
  v.metadata({ ref: 'UniversalPhoneAccess' }),
)

export type UniversalPhoneAccess = v.InferOutput<typeof UniversalPhoneAccessSchema>

export const MeetingSpaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acceptedNumberClass: v.pipe(
          v.array(v.picklist(['NUMBER_CLASS_UNSPECIFIED', 'LOW_COST', 'HIGH_COST', 'LEGACY'])),
          v.description(
            'Which number classes are accepted by this meeting at the moment? When there is no ongoing conference, this field may change independent of the version number of the MeetingSpace. When a conference starts, this field will be locked to the value at that time, and then will be unlocked again at the end of the conference.',
          ),
        ),
        broadcastAccess: v.pipe(
          BroadcastAccessSchema,
          v.description('Broadcast access information for this meeting space.'),
        ),
        callInfo: v.pipe(
          CallInfoSchema,
          v.description(
            'Information relevant to an ongoing conference. This field will be set in responses if the client requesting the meeting space has a device in one of the JOINED, HIDDEN, or MISSING_PREREQUISITES states. The field will also be set without a created device if the client requesting the meeting space is eligible to directly create a device in the JOINED state without knocking, eg a same-domain joiner. Can also only be updated by clients with a device in the JOINED state.',
          ),
        ),
        gatewayAccess: v.pipe(
          GatewayAccessSchema,
          v.description(
            'The interop gateway access information for the meeting space. A gateway access can be used when joining conferences from non-Google equipment through an interop gateway.',
          ),
        ),
        gatewaySipAccess: v.pipe(
          v.array(GatewaySipAccessSchema),
          v.description('The SIP based access methods that can be used to join the conference.'),
        ),
        meetingAlias: v.pipe(
          v.string(),
          v.description(
            'An optional alias for the meeting space. The alias can in some cases be resolved to the meeting space, similar to the meeting code. The limitation is that the user needs to be in the same meeting domain as the meeting space.',
          ),
        ),
        meetingCode: v.pipe(
          v.string(),
          v.description(
            'A meeting code is a globally unique code which points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
          ),
        ),
        meetingSpaceId: v.pipe(
          v.string(),
          v.description(
            'A unique server-generated ID for the meeting space. This is the resource name of the meeting space resource and has the form `spaces/`, where is a sequence of characters in the [base64url set](https://tools.ietf.org/html/rfc4648#section-5), without any `=` characters.',
          ),
        ),
        meetingUrl: v.pipe(
          v.string(),
          v.description('A URL to identify and access the meeting space. Output only.'),
        ),
        moreJoinUrl: v.pipe(
          v.string(),
          v.description(
            'Output only. A URL that clients (e.g. Calendar) can use to show the web page with all join methods available for this meeting space. This link is also used in iOS universal links and Android intents, used for opening the "More ways to join" view in the Meet mobile apps. Example: https://tel.meet/mee-ting-cod?pin=1234567891011 Here, "pin" is the universal phone PIN. We include it explicitly to better support the offline case on the mobile. This is set when the meeting space has either a universal PIN or an interop PIN and clients who can show a "more ways to join" button should show it whenever this field is set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        phoneAccess: v.pipe(
          v.array(PhoneAccessSchema),
          v.description('All regional phone access methods for this meeting space. Can be empty.'),
        ),
        settings: v.pipe(SettingsSchema, v.description('Settings of the meeting space.')),
        universalPhoneAccess: v.pipe(
          UniversalPhoneAccessSchema,
          v.description('A universal phone access method for this meeting space. Can be unset.'),
        ),
      }),
    ),
    v.description(
      ' A meeting space is a persistent object that is the context for one or more calls. The meeting space is what makes users find each other when they want to meet and to find shared resources. With two exceptions, all the fields in the meeting space resource are visible publicly to any client, even anonymous users. The exceptions are that * The call_info field is only visible to clients that have a device (as indicated by the meeting token) in the JOINED or HIDDEN state. * The meeting_alias field will only be set for users who are in the same domain as the meeting space. The meeting space resource (outside call_info) should only contain information necessary to join a call in the meeting space, and not any other metadata about the meeting space, such as what organization it belongs to or things related to ongoing calls.',
    ),
  ),
  v.metadata({ ref: 'MeetingSpace' }),
)

export type MeetingSpace = v.InferOutput<typeof MeetingSpaceSchema>

export const VideoCallMetadataSchema = v.pipe(
  v.partial(
    v.object({
      meetingSpace: v.pipe(MeetingSpaceSchema, v.description('Thor meeting space.')),
      shouldNotRender: v.pipe(
        v.boolean(),
        v.description(
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
        ),
      ),
      wasCreatedInCurrentGroup: v.pipe(
        v.boolean(),
        v.description(
          'Whether this meeting space was created via Dynamite in this Dynamite group.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VideoCallMetadata' }),
)

export type VideoCallMetadata = v.InferOutput<typeof VideoCallMetadataSchema>

export const YoutubeMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('YouTube resource ID of the artifact.')),
        shouldNotRender: v.pipe(
          v.boolean(),
          v.description(
            'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
          ),
        ),
        startTime: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'YouTube query parameter for timestamp. YouTube specific flag that allows users to embed time token when sharing a link. This property contains parsed time token in seconds.',
          ),
        ),
      }),
    ),
    v.description('Annotation metadata for YouTube artifact.'),
  ),
  v.metadata({ ref: 'YoutubeMetadata' }),
)

export type YoutubeMetadata = v.InferOutput<typeof YoutubeMetadataSchema>

export const AnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        babelPlaceholderMetadata: BabelPlaceholderMetadataSchema,
        cardCapabilityMetadata: v.pipe(
          CardCapabilityMetadataSchema,
          v.description(
            'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
          ),
        ),
        chipRenderType: v.pipe(
          v.picklist([
            'CHIP_RENDER_TYPE_UNSPECIFIED',
            'RENDER',
            'RENDER_IF_POSSIBLE',
            'DO_NOT_RENDER',
          ]),
          v.description(
            'Whether the annotation should be rendered as a preview chip. If this is missing or unspecified, fallback to should_not_render on the metadata.',
          ),
        ),
        componentSearchInfo: v.pipe(
          AppsDynamiteSharedMessageComponentSearchInfoSchema,
          v.description(
            'Contains additional metadata that further enhances the annotation when it is returned as part of search response. For example, this can be used to define how the annotation matches the search. Information can be used to highlight in rendering search results. The following are the different annotation text fields that can be highlighted by this field: 1. DriveMetadata.title 2. UploadMetadata.content_name 3. GsuiteIntegrationMetadata.TasksMessageIntegrationRenderData.title 4. GsuiteIntegrationMetadata.CalendarEventAnnotationData.title',
          ),
        ),
        consentedAppUnfurlMetadata: ConsentedAppUnfurlMetadataSchema,
        customEmojiMetadata: CustomEmojiMetadataSchema,
        dataLossPreventionMetadata: DataLossPreventionMetadataSchema,
        driveMetadata: v.pipe(DriveMetadataSchema, v.description('Chip annotations')),
        formatMetadata: FormatMetadataSchema,
        groupRetentionSettingsUpdated: GroupRetentionSettingsUpdatedMetaDataSchema,
        gsuiteIntegrationMetadata: v.pipe(
          GsuiteIntegrationMetadataSchema,
          v.description(
            'Metadata for 1P integrations like tasks, calendar. These are supported only through integration server as 1P integrations use the integration API (which in turn uses backend API with special permissions) to post messages. Clients should never set this. LINT.IfChange',
          ),
        ),
        incomingWebhookChangedMetadata: IncomingWebhookChangedMetadataSchema,
        inlineRenderFormat: v.pipe(
          v.picklist(['INLINE_RENDER_FORMAT_UNSPECIFIED', 'SMART_CHIP']),
          v.description(
            'The inline render format of this annotation. go/drive-smart-chips-chat-v2.',
          ),
        ),
        integrationConfigUpdated: v.pipe(
          IntegrationConfigUpdatedMetadataSchema,
          v.description(
            'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
          ),
        ),
        interactionData: v.pipe(
          InteractionDataSchema,
          v.description('Additional interaction data for this annotation.'),
        ),
        length: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Length of the text_body substring beginning from start_index the Annotation corresponds to.',
          ),
        ),
        localId: v.pipe(
          v.string(),
          v.description(
            "* A client-assigned ID for this annotation. This is helpful in matching the back-filled annotations to the original annotations on client side, without having to re-parse the message. There is no guarantee an annotation has a local_id, it's a purely client used and controlled field with no guarantee of uniqueness.",
          ),
        ),
        membershipChanged: v.pipe(
          MembershipChangedMetadataSchema,
          v.description(
            'Metadata for system messages. Clients should never set this. LINT.IfChange',
          ),
        ),
        readReceiptsSettingsMetadata: ReadReceiptsSettingsUpdatedMetadataSchema,
        requiredMessageFeaturesMetadata: v.pipe(
          RequiredMessageFeaturesMetadataSchema,
          v.description(
            'Metadata that defines all of the required features that must be rendered in the message. Clients can use this to see whether they support the entire message, or show a fallback chip otherwise. See go/message-quoting-client-to-server for details. LINT.ThenChange( //depot/google3/java/com/google/apps/dynamite/v1/allshared/parser/AnnotationSanitizer.java, //depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java, //depot/google3/java/com/google/caribou/eli/mediation/chat/AnnotationConverter.java )',
          ),
        ),
        roomUpdated: RoomUpdatedMetadataSchema,
        serverInvalidated: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not the annotation is invalidated by the server. Example of situations for invalidation include: when the URL is malformed, or when Drive item ID is rejected by Drive Service.',
          ),
        ),
        slashCommandMetadata: SlashCommandMetadataSchema,
        startIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Start index (0-indexed) of the Message text the Annotation corresponds to, inclusive.',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Type of the Annotation.'),
        ),
        uniqueId: v.pipe(
          v.string(),
          v.description(
            '* A unique server-assigned ID for this annotation. This is helpful in matching annotation objects when fetched from service. All uploads should have a unique_id after the message they are attached to is successfully sent. Url annotations that originally were uploads (i.e. policy violations) will have a unique_id after the message they are attached to is successfully sent. No other url annotations should have a unique_id. All drive annotations should have a unique_id after the message they are attached to is successfully sent.',
          ),
        ),
        uploadMetadata: UploadMetadataSchema,
        urlMetadata: UrlMetadataSchema,
        userMentionMetadata: v.pipe(
          UserMentionMetadataSchema,
          v.description(
            'Metadata that clients can set for annotations. LINT.IfChange In-text annotations',
          ),
        ),
        videoCallMetadata: VideoCallMetadataSchema,
        youtubeMetadata: YoutubeMetadataSchema,
      }),
    ),
    v.description(
      'NOTE WHEN ADDING NEW PROTO FIELDS: Be sure to add datapol annotations to new fields with potential PII, so they get scrubbed when logging protos for errors. NEXT TAG: 32',
    ),
  ),
  v.metadata({ ref: 'Annotation' }),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AppsDynamiteSharedAppProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatarEmoji: v.pipe(v.string(), v.description('Displayed user avatar emoji.')),
        avatarUrl: v.pipe(v.string(), v.description('Displayed user avatar url.')),
        name: v.pipe(v.string(), v.description('Displayed user name.')),
      }),
    ),
    v.description('Optional field for apps overriding display info'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedAppProfile' }),
)

export type AppsDynamiteSharedAppProfile = v.InferOutput<typeof AppsDynamiteSharedAppProfileSchema>

export const AppsDynamiteSharedEmojiSchema = v.pipe(
  v.partial(
    v.object({
      customEmoji: v.pipe(AppsDynamiteSharedCustomEmojiSchema, v.description('A custom emoji.')),
      unicode: v.pipe(v.string(), v.description('A basic emoji represented by a unicode string.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedEmoji' }),
)

export type AppsDynamiteSharedEmoji = v.InferOutput<typeof AppsDynamiteSharedEmojiSchema>

export const AppsDynamiteSharedAvatarInfoSchema = v.pipe(
  v.partial(v.object({ emoji: AppsDynamiteSharedEmojiSchema })),
  v.metadata({ ref: 'AppsDynamiteSharedAvatarInfo' }),
)

export type AppsDynamiteSharedAvatarInfo = v.InferOutput<typeof AppsDynamiteSharedAvatarInfoSchema>

export const AppsDynamiteSharedCardClickSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionId: v.pipe(
          v.string(),
          v.description(
            'Identify the button/action that created the suggestion. A simple example would be a card button within the stream, or the id which can identify a specific suggestion.',
          ),
        ),
        suggestionMessageId: v.pipe(
          MessageIdSchema,
          v.description('The message_id for the message that was posted by the app/bot.'),
        ),
      }),
    ),
    v.description('Card click which identifies one suggestion provided by the app/bot.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedCardClickSuggestion' }),
)

export type AppsDynamiteSharedCardClickSuggestion = v.InferOutput<
  typeof AppsDynamiteSharedCardClickSuggestionSchema
>

export const AppsDynamiteSharedContentReportTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        systemViolation: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Required. Google-defined system violation, covering the most common violations.',
          ),
        ),
      }),
    ),
    v.description('Denotes a type of content report a user can send.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedContentReportType' }),
)

export type AppsDynamiteSharedContentReportType = v.InferOutput<
  typeof AppsDynamiteSharedContentReportTypeSchema
>

export const AppsDynamiteSharedTasksMessageIntegrationPayloadSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A payload containing Tasks metadata for rendering a live card. Currently not used by the Tasks integration.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedTasksMessageIntegrationPayload' }),
)

export type AppsDynamiteSharedTasksMessageIntegrationPayload = v.InferOutput<
  typeof AppsDynamiteSharedTasksMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedMessageIntegrationPayloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        projectNumber: v.pipe(
          v.string(),
          v.description('Pantheon project number used to identify the calling app.'),
        ),
        tasksMessageIntegrationPayload: AppsDynamiteSharedTasksMessageIntegrationPayloadSchema,
        type: v.pipe(
          v.picklist(['PAYLOAD_TYPE_UNSPECIFIED', 'TASKS']),
          v.description(
            "An enum indicating which 1P application's payload this is. This field is required to add 1P payload.",
          ),
        ),
      }),
    ),
    v.description(
      'The payload(restricted to 1P applications) to be stored with a specific message.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedMessageIntegrationPayload' }),
)

export type AppsDynamiteSharedMessageIntegrationPayload = v.InferOutput<
  typeof AppsDynamiteSharedMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedOriginAppSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appId: AppIdSchema,
        cardClickSuggestion: AppsDynamiteSharedCardClickSuggestionSchema,
      }),
    ),
    v.description('Stores the suggestion provided by apps/bots.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedOriginAppSuggestion' }),
)

export type AppsDynamiteSharedOriginAppSuggestion = v.InferOutput<
  typeof AppsDynamiteSharedOriginAppSuggestionSchema
>

export const AppsDynamiteSharedReactionSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of users who have reacted.'),
      ),
      createTimestamp: v.pipe(
        v.string(),
        v.description('When the first emoji of this type was added.'),
      ),
      currentUserParticipated: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current user reacted using this emoji. Note: Unlike most properties of messages, this is different per-user.',
        ),
      ),
      emoji: AppsDynamiteSharedEmojiSchema,
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedReaction' }),
)

export type AppsDynamiteSharedReaction = v.InferOutput<typeof AppsDynamiteSharedReactionSchema>

export const AppsDynamiteSharedSpaceInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatarInfo: AppsDynamiteSharedAvatarInfoSchema,
        avatarUrl: v.string(),
        description: v.string(),
        groupId: GroupIdSchema,
        inviterEmail: v.pipe(
          v.string(),
          v.description(
            'The email address of the user that invited the calling user to the room, if available. This field will only be populated for direct invites, it will be empty if the user was indirectly invited to the group.',
          ),
        ),
        isExternal: v.pipe(
          v.boolean(),
          v.description('Whether this is a space that enables guest access'),
        ),
        name: v.string(),
        numMembers: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Deprecated. Use segmented_membership_counts instead which also includes other counts such as rosters.',
          ),
        ),
        segmentedMembershipCounts: v.pipe(
          AppsDynamiteSharedSegmentedMembershipCountsSchema,
          v.description('Member counts object with types of members and their respective counts.'),
        ),
        userMembershipState: v.pipe(
          v.picklist([
            'MEMBER_UNKNOWN',
            'MEMBER_INVITED',
            'MEMBER_JOINED',
            'MEMBER_NOT_A_MEMBER',
            'MEMBER_FAILED',
          ]),
          v.description("searching user's membership state in this space"),
        ),
      }),
    ),
    v.description('Defines the representation of a single matching space.'),
  ),
  v.metadata({ ref: 'AppsDynamiteSharedSpaceInfo' }),
)

export type AppsDynamiteSharedSpaceInfo = v.InferOutput<typeof AppsDynamiteSharedSpaceInfoSchema>

export const AppsDynamiteStorageActionActionParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('The name of the parameter for the action script.')),
        value: v.pipe(v.string(), v.description('The value of the parameter.')),
      }),
    ),
    v.description(
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageActionActionParameter' }),
)

export type AppsDynamiteStorageActionActionParameter = v.InferOutput<
  typeof AppsDynamiteStorageActionActionParameterSchema
>

export const AppsDynamiteStorageActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        function: v.pipe(
          v.string(),
          v.description(
            'Apps Script function to invoke when the containing element is clicked/activated.',
          ),
        ),
        interaction: v.picklist(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG']),
        loadIndicator: v.picklist(['SPINNER', 'NONE']),
        parameters: v.pipe(
          v.array(AppsDynamiteStorageActionActionParameterSchema),
          v.description('List of action parameters.'),
        ),
        persistValues: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. When using [LoadIndicator.NONE](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for actions, `persist_values` = `true`is recommended, as it ensures that any changes made by the user after form or on change actions are sent to the server are not overwritten by the response. If `false`, the form values are cleared when the action is triggered. When `persist_values` is set to `false`, it is strongly recommended that the card use [LoadIndicator.SPINNER](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for all actions, as this locks the UI to ensure no changes are made by the user while the action is being processed.',
          ),
        ),
      }),
    ),
    v.description(
      'An action that describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageAction' }),
)

export type AppsDynamiteStorageAction = v.InferOutput<typeof AppsDynamiteStorageActionSchema>

export const ColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alpha: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
          ),
        ),
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of blue in the color as a value in the interval [0, 1].'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of green in the color as a value in the interval [0, 1].'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of red in the color as a value in the interval [0, 1].'),
        ),
      }),
    ),
    v.description(
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
    ),
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const AppsDynamiteStorageBorderStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cornerRadius: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The corner radius for the border.'),
        ),
        strokeColor: v.pipe(
          ColorSchema,
          v.description('The colors to use when the type is `BORDER_TYPE_STROKE`.'),
        ),
        type: v.pipe(
          v.picklist(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE']),
          v.description('The border type.'),
        ),
      }),
    ),
    v.description('Represents the complete border style applied to widgets.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageBorderStyle' }),
)

export type AppsDynamiteStorageBorderStyle = v.InferOutput<
  typeof AppsDynamiteStorageBorderStyleSchema
>

export const AppsDynamiteStorageMaterialIconSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fill: v.pipe(
          v.boolean(),
          v.description(
            'Whether it renders a filled icon. Default value is false. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
          ),
        ),
        grade: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol. Choose from {-25, 0, 200}. If absent, default value is 0. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The icon name defined in the [Google Material Icon](https://fonts.google.com/icons) in snake_case. e.g. "check_box". Any invalid name will be trimmed as empty string result in the icon falied to render.',
          ),
        ),
        weight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The stroke weight of the icon. Choose from {100, 200, 300, 400, 500, 600, 700}. If absent, default value is 400. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
          ),
        ),
      }),
    ),
    v.description(
      'A [Google Font Icon](https://fonts.google.com/icons), which includes over 2500+ options. For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048) with customized weight and grade, write { "name": "check_box", "fill": true, "weight": 300, "grade": -25 }',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageMaterialIcon' }),
)

export type AppsDynamiteStorageMaterialIcon = v.InferOutput<
  typeof AppsDynamiteStorageMaterialIconSchema
>

export const AppsDynamiteStorageIconSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          "The description of the icon, used for accessibility. The default value is provided if you don't specify one.",
        ),
      ),
      iconUrl: v.pipe(v.string(), v.description('The icon specified by a URL.')),
      imageType: v.pipe(
        v.picklist(['SQUARE', 'CIRCLE']),
        v.description(
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a standard icon.',
        ),
      ),
      knownIcon: v.pipe(
        v.string(),
        v.description('The icon specified by the string name of a list of known icons'),
      ),
      materialIcon: v.pipe(
        AppsDynamiteStorageMaterialIconSchema,
        v.description(
          'Display one of the [Google Material Icons](https://fonts.google.com/icons). For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048), use "material_icon": { "name": "check_box" }',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageIcon' }),
)

export type AppsDynamiteStorageIcon = v.InferOutput<typeof AppsDynamiteStorageIconSchema>

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema =
  v.pipe(
    v.partial(
      v.object({
        iconUrl: v.pipe(v.string(), v.description("Link to the resource's icon.")),
        mimeType: v.pipe(v.string(), v.description('MIME type of the content in resource_url.')),
        resourceUrl: v.string(),
        title: v.pipe(v.string(), v.description('Title of the attachment.')),
      }),
    ),
    v.metadata({
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment',
    }),
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment =
  v.InferOutput<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema =
  v.pipe(
    v.partial(
      v.object({
        addonAttachments: v.array(
          AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema,
        ),
      }),
    ),
    v.metadata({ ref: 'AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup' }),
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup =
  v.InferOutput<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema = v.pipe(
  v.partial(
    v.object({
      addAttendeeEmails: v.pipe(
        v.array(v.string()),
        v.description('A list of attendees to add to the Google Calendar event.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup' }),
)

export type AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup = v.InferOutput<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          accessCode: v.pipe(
            v.string(),
            v.description(
              'An access code for accessing the conference. Maximum 128 characters long.',
            ),
          ),
          features: v.pipe(
            v.array(v.picklist(['UNKNOWN_FEATURE', 'TOLL', 'TOLL_FREE'])),
            v.description(
              'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features.',
            ),
          ),
          label: v.pipe(
            v.string(),
            v.description(
              'The label of the entry point to display to the user. Maximum 512 characters long.',
            ),
          ),
          meetingCode: v.pipe(
            v.string(),
            v.description(
              'A meeting code for accessing the conference. Maximum 128 characters long.',
            ),
          ),
          passcode: v.pipe(
            v.string(),
            v.description('A passcode for accessing the conference. Maximum 128 characters long.'),
          ),
          password: v.pipe(
            v.string(),
            v.description('A password for accessing the conference. Maximum 128 characters long.'),
          ),
          pin: v.pipe(
            v.string(),
            v.description('A PIN for accessing the conference. Maximum 128 characters long.'),
          ),
          regionCode: v.pipe(
            v.string(),
            v.description(
              'The CLDR/ISO 3166 region code for the country associated with this entry point. Applicable only to `Type.PHONE`.',
            ),
          ),
          type: v.pipe(
            v.picklist(['UNKNOWN', 'VIDEO', 'PHONE', 'MORE', 'SIP']),
            v.description('The type of the entry point. Required.'),
          ),
          uri: v.pipe(
            v.string(),
            v.description(
              'A URI for joining the conference. Supports tel: and http(s): and should be at most 1300 characters long. Required.',
            ),
          ),
        }),
      ),
      v.description('A way to join the conference.'),
    ),
    v.metadata({
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup',
    }),
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup =
  v.InferOutput<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authenticationUrl: v.pipe(
          v.string(),
          v.description(
            'If the error type is `AUTHENTICATION`, the add-on can provide a URL allowing users to log in. Maximum 1300 characters long.',
          ),
        ),
        type: v.pipe(
          v.picklist([
            'UNKNOWN',
            'AUTHENTICATION',
            'TEMPORARY',
            'PERMANENT',
            'PERMISSION_DENIED',
            'CONFERENCE_SOLUTION_FORBIDDEN',
          ]),
          v.description('The type of error. Required.'),
        ),
      }),
    ),
    v.description('Represents an error that occurred during conference creation.'),
  ),
  v.metadata({ ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError' }),
)

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError = v.InferOutput<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema =
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          key: v.pipe(
            v.string(),
            v.description('The key of the parameter. Maximum 50 characters long. Required.'),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the parameter. Maximum 1024 characters long. Required.'),
          ),
        }),
      ),
      v.description(
        "Solution-specific parameters that are persisted with the event data and, if an update or delete is needed, are passed to the add-on. For example: `[{key: 'sessionKey', value: '123'}, {key: 'meetingId', value: '456'}]`",
      ),
    ),
    v.metadata({
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter',
    }),
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter =
  v.InferOutput<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conferenceId: v.pipe(
          v.string(),
          v.description('Unique identifier for this conference data. Maximum 512 characters long.'),
        ),
        conferenceSolutionId: v.pipe(
          v.string(),
          v.description(
            "An identifier of the conferencing solution. Must match a value from the deployment's `calendar.conferenceSolution.id` field.",
          ),
        ),
        entryPoints: v.pipe(
          v.array(
            AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema,
          ),
          v.description('Entry points to the conference. Maximum 300 entry points are allowed.'),
        ),
        error: v.pipe(
          AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema,
          v.description('If set, it means an error occurred during conference creation.'),
        ),
        note: v.pipe(
          v.string(),
          v.description(
            'Additional notes (such as instructions from the administrator, legal notices) to display to the user. Can contain HTML. Max length 2048 characters.',
          ),
        ),
        parameters: v.pipe(
          v.array(
            AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema,
          ),
          v.description('Additional add-on parameters. Maximum 300 parameters are allowed.'),
        ),
      }),
    ),
    v.description('Markup that defines conference data associated to a Google Calendar event.'),
  ),
  v.metadata({ ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup' }),
)

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup = v.InferOutput<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema =
  v.pipe(
    v.partial(
      v.object({
        conferenceData: v.pipe(
          AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema,
          v.description('The conference data to add to the Google Calendar event.'),
        ),
      }),
    ),
    v.metadata({
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup',
    }),
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup =
  v.InferOutput<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema
  >

export const CalendarClientActionMarkupSchema = v.pipe(
  v.partial(
    v.object({
      addAttachmentsActionMarkup: v.pipe(
        AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema,
        v.description('An action that adds attachments to the Google Calendar event.'),
      ),
      editAttendeesActionMarkup: v.pipe(
        AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema,
        v.description('An action that adds attendees to the Google Calendar event.'),
      ),
      editConferenceDataActionMarkup: v.pipe(
        AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema,
        v.description('An action that adds conference data to the Google Calendar event.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CalendarClientActionMarkup' }),
)

export type CalendarClientActionMarkup = v.InferOutput<typeof CalendarClientActionMarkupSchema>

export const ChatClientActionMarkupSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Actions handled by Chat Clients.')),
  v.metadata({ ref: 'ChatClientActionMarkup' }),
)

export type ChatClientActionMarkup = v.InferOutput<typeof ChatClientActionMarkupSchema>

export const RequestFileScopeSchema = v.pipe(
  v.partial(v.object({ itemId: v.string() })),
  v.metadata({ ref: 'RequestFileScope' }),
)

export type RequestFileScope = v.InferOutput<typeof RequestFileScopeSchema>

export const DriveClientActionMarkupSchema = v.pipe(
  v.partial(v.object({ requestFileScope: RequestFileScopeSchema })),
  v.metadata({ ref: 'DriveClientActionMarkup' }),
)

export type DriveClientActionMarkup = v.InferOutput<typeof DriveClientActionMarkupSchema>

export const RequestFileScopeForActiveDocumentSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RequestFileScopeForActiveDocument' }),
)

export type RequestFileScopeForActiveDocument = v.InferOutput<
  typeof RequestFileScopeForActiveDocumentSchema
>

export const EditorClientActionMarkupSchema = v.pipe(
  v.partial(
    v.object({ requestFileScopeForActiveDocument: RequestFileScopeForActiveDocumentSchema }),
  ),
  v.metadata({ ref: 'EditorClientActionMarkup' }),
)

export type EditorClientActionMarkup = v.InferOutput<typeof EditorClientActionMarkupSchema>

export const OpenCreatedDraftActionMarkupSchema = v.pipe(
  v.partial(
    v.object({
      draftId: v.pipe(
        v.string(),
        v.description('The ID of the newly created draft in the form "r123".'),
      ),
      draftStorageId: v.pipe(
        v.string(),
        v.description('The server storage ID in hex format, for example,"15e9fa622ce1029d".'),
      ),
      draftThreadId: v.pipe(
        v.string(),
        v.description(
          'The ID of the thread containing the newly created draft, for example, "15e9fa622ce1029d".',
        ),
      ),
      draftThreadServerPermId: v.pipe(
        v.string(),
        v.description(
          "The server permanent ID for the draft's thread. This field isn't set anywhere, and it's ignored when processing OpenCreatedDraftActionMarkup. Supply and use draftThreadStorageId instead.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OpenCreatedDraftActionMarkup' }),
)

export type OpenCreatedDraftActionMarkup = v.InferOutput<typeof OpenCreatedDraftActionMarkupSchema>

export const TaskActionMarkupSchema = v.pipe(
  v.partial(v.object({ reloadTasks: v.boolean() })),
  v.metadata({ ref: 'TaskActionMarkup' }),
)

export type TaskActionMarkup = v.InferOutput<typeof TaskActionMarkupSchema>

export const RecipientSchema = v.pipe(
  v.partial(v.object({ email: v.string() })),
  v.metadata({ ref: 'Recipient' }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const UpdateBccRecipientsSchema = v.pipe(
  v.partial(v.object({ bccRecipients: v.array(RecipientSchema) })),
  v.metadata({ ref: 'UpdateBccRecipients' }),
)

export type UpdateBccRecipients = v.InferOutput<typeof UpdateBccRecipientsSchema>

export const InsertContentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('The content to be inserted.')),
      contentType: v.pipe(
        v.picklist(['UNSPECIFIED_CONTENT_TYPE', 'TEXT', 'MUTABLE_HTML', 'IMMUTABLE_HTML']),
        v.description('The type of inserted content.'),
      ),
      mimeType: v.picklist(['UNSPECIFIED_EMAIL_MIME_TYPE', 'PLAIN_TEXT', 'HTML']),
    }),
  ),
  v.metadata({ ref: 'InsertContent' }),
)

export type InsertContent = v.InferOutput<typeof InsertContentSchema>

export const UpdateBodySchema = v.pipe(
  v.partial(
    v.object({
      insertContents: v.pipe(
        v.array(InsertContentSchema),
        v.description(
          'A repeated field that contains a series of content to insert into the draft that the user is currently editing. The content can contain HTML content or plain text content.',
        ),
      ),
      type: v.picklist([
        'UNSPECIFIED_ACTION_TYPE',
        'IN_PLACE_INSERT',
        'INSERT_AT_START',
        'INSERT_AT_END',
        'REPLACE',
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBody' }),
)

export type UpdateBody = v.InferOutput<typeof UpdateBodySchema>

export const UpdateCcRecipientsSchema = v.pipe(
  v.partial(v.object({ ccRecipients: v.array(RecipientSchema) })),
  v.metadata({ ref: 'UpdateCcRecipients' }),
)

export type UpdateCcRecipients = v.InferOutput<typeof UpdateCcRecipientsSchema>

export const UpdateSubjectSchema = v.pipe(
  v.partial(v.object({ subject: v.string() })),
  v.metadata({ ref: 'UpdateSubject' }),
)

export type UpdateSubject = v.InferOutput<typeof UpdateSubjectSchema>

export const UpdateToRecipientsSchema = v.pipe(
  v.partial(v.object({ toRecipients: v.array(RecipientSchema) })),
  v.metadata({ ref: 'UpdateToRecipients' }),
)

export type UpdateToRecipients = v.InferOutput<typeof UpdateToRecipientsSchema>

export const UpdateDraftActionMarkupSchema = v.pipe(
  v.partial(
    v.object({
      updateBccRecipients: v.pipe(
        UpdateBccRecipientsSchema,
        v.description(
          'If set, replaces the existing Bcc recipients of the draft the user is currently editing.',
        ),
      ),
      updateBody: v.pipe(
        UpdateBodySchema,
        v.description(
          'A field that contains a series of update actions to perform on the draft body that the user is currently editing.',
        ),
      ),
      updateCcRecipients: v.pipe(
        UpdateCcRecipientsSchema,
        v.description(
          'If set, replaces the existing Cc recipients of the draft the user is currently editing.',
        ),
      ),
      updateSubject: v.pipe(
        UpdateSubjectSchema,
        v.description(
          'If set, replaces the existing subject of the draft the user is currently editing.',
        ),
      ),
      updateToRecipients: v.pipe(
        UpdateToRecipientsSchema,
        v.description(
          'If set, replaces the existing To recipients of the draft the user is currently editing.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateDraftActionMarkup' }),
)

export type UpdateDraftActionMarkup = v.InferOutput<typeof UpdateDraftActionMarkupSchema>

export const GmailClientActionMarkupSchema = v.pipe(
  v.partial(
    v.object({
      addonComposeUiActionMarkup: AddonComposeUiActionMarkupSchema,
      openCreatedDraftActionMarkup: OpenCreatedDraftActionMarkupSchema,
      taskAction: TaskActionMarkupSchema,
      updateDraftActionMarkup: UpdateDraftActionMarkupSchema,
    }),
  ),
  v.metadata({ ref: 'GmailClientActionMarkup' }),
)

export type GmailClientActionMarkup = v.InferOutput<typeof GmailClientActionMarkupSchema>

export const CustomFunctionReturnValueMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorMessage: v.pipe(
          v.string(),
          v.description('The error message to show to the user if something went wrong.'),
        ),
        value: v.pipe(
          v.any(),
          v.description('The value that resulted from running the custom function.'),
        ),
      }),
    ),
    v.description('The result of a user running a custom function.'),
  ),
  v.metadata({ ref: 'CustomFunctionReturnValueMarkup' }),
)

export type CustomFunctionReturnValueMarkup = v.InferOutput<
  typeof CustomFunctionReturnValueMarkupSchema
>

export const SheetsClientActionMarkupSchema = v.pipe(
  v.partial(v.object({ customFunctionReturnValueMarkup: CustomFunctionReturnValueMarkupSchema })),
  v.metadata({ ref: 'SheetsClientActionMarkup' }),
)

export type SheetsClientActionMarkup = v.InferOutput<typeof SheetsClientActionMarkupSchema>

export const HostAppActionMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        calendarAction: v.pipe(
          CalendarClientActionMarkupSchema,
          v.description('Actions handled by Calendar.'),
        ),
        chatAction: v.pipe(ChatClientActionMarkupSchema, v.description('Actions handled by Chat.')),
        driveAction: v.pipe(
          DriveClientActionMarkupSchema,
          v.description('Actions handled by Drive.'),
        ),
        editorAction: v.pipe(
          EditorClientActionMarkupSchema,
          v.description('Actions handled by Docs, Sheets, or Slides.'),
        ),
        gmailAction: v.pipe(
          GmailClientActionMarkupSchema,
          v.description('Actions handled by Gmail.'),
        ),
        sheetsAction: v.pipe(
          SheetsClientActionMarkupSchema,
          v.description('Actions handled by Sheets.'),
        ),
      }),
    ),
    v.description('Actions handled by individual host apps.'),
  ),
  v.metadata({ ref: 'HostAppActionMarkup' }),
)

export type HostAppActionMarkup = v.InferOutput<typeof HostAppActionMarkupSchema>

export const AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('A key for the intent extra data.')),
        value: v.pipe(v.string(), v.description('Value for the given extra data key.')),
      }),
    ),
    v.description(
      'Extra data for an android intent. Valid keys are defined in the hosting app contract.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageOpenLinkAppUriIntentExtraData' }),
)

export type AppsDynamiteStorageOpenLinkAppUriIntentExtraData = v.InferOutput<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema
>

export const AppsDynamiteStorageOpenLinkAppUriIntentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extraData: v.pipe(
          v.array(AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema),
          v.description(
            'A list of extra data for the android intent. For example, for a calendar event edit intent, the event title information can be passed as extra data.',
          ),
        ),
        intentAction: v.pipe(
          v.string(),
          v.description(
            'An android intent action string for the {@link android.content.Intent} object. For example: for the view intent action type, a valid value will be android.content.Intent.ACTION_VIEW.',
          ),
        ),
      }),
    ),
    v.description('Android intent.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageOpenLinkAppUriIntent' }),
)

export type AppsDynamiteStorageOpenLinkAppUriIntent = v.InferOutput<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentSchema
>

export const AppsDynamiteStorageOpenLinkAppUriSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidIntent: v.pipe(
          AppsDynamiteStorageOpenLinkAppUriIntentSchema,
          v.description('An intent object to be opened in the corresponding android hosting app.'),
        ),
        companionUri: v.pipe(
          v.string(),
          v.description(
            'A companion uri string to be opened in the chat companion window. on the web.',
          ),
        ),
        iosUri: v.pipe(
          v.string(),
          v.description('A uri string to be opened in the corresponding iOS hosting app.'),
        ),
      }),
    ),
    v.description('Represents the platform specific uri/intent to open for each client.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageOpenLinkAppUri' }),
)

export type AppsDynamiteStorageOpenLinkAppUri = v.InferOutput<
  typeof AppsDynamiteStorageOpenLinkAppUriSchema
>

export const AppsDynamiteStorageOpenLinkSchema = v.pipe(
  v.partial(
    v.object({
      appUri: v.pipe(
        AppsDynamiteStorageOpenLinkAppUriSchema,
        v.description(
          "Represents the platform specific uri/intent to open on each client. For example: A companion_url will open in a companion window on the web. An iOS URL and android intent will open in the corresponding hosting apps. If these platform specific URLs can't be handled correctly, i.e. if the companion isn't supported on web and the hosting apps aren't available on the mobile platforms then the `uri` will open in a new browser window on all the platforms.",
        ),
      ),
      onClose: v.picklist(['NOTHING', 'RELOAD']),
      openAs: v.picklist(['FULL_SIZE', 'OVERLAY']),
      url: v.pipe(v.string(), v.description('The URL to open.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageOpenLink' }),
)

export type AppsDynamiteStorageOpenLink = v.InferOutput<typeof AppsDynamiteStorageOpenLinkSchema>

export const AppsDynamiteStorageOnClickSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        AppsDynamiteStorageActionSchema,
        v.description('If specified, an action is triggered by this onClick.'),
      ),
      hostAppAction: v.pipe(
        HostAppActionMarkupSchema,
        v.description(
          'Triggers host app action on click directly without invoking form actions. This is currently not available to end-users and is used internal only.',
        ),
      ),
      openDynamicLinkAction: v.pipe(
        AppsDynamiteStorageActionSchema,
        v.description(
          'An add-on triggers this action when the action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
        ),
      ),
      openLink: v.pipe(
        AppsDynamiteStorageOpenLinkSchema,
        v.description('If specified, this onClick triggers an open link action.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageOnClick' }),
)

export type AppsDynamiteStorageOnClick = v.InferOutput<typeof AppsDynamiteStorageOnClickSchema>

export const AppsDynamiteStorageButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        altText: v.pipe(
          v.string(),
          v.description(
            'The alternative text used for accessibility. Has no effect when an icon is set; use `icon.alt_text` instead.',
          ),
        ),
        color: v.pipe(
          ColorSchema,
          v.description('If set, the button is filled with a solid background.'),
        ),
        disabled: v.pipe(
          v.boolean(),
          v.description(
            "If true, the button is displayed in a disabled state and doesn't respond to user actions.",
          ),
        ),
        icon: v.pipe(AppsDynamiteStorageIconSchema, v.description('The icon image.')),
        onClick: v.pipe(
          AppsDynamiteStorageOnClickSchema,
          v.description('The action to perform when the button is clicked.'),
        ),
        text: v.pipe(v.string(), v.description('The text of the button.')),
      }),
    ),
    v.description('A button. Can be a text button or an image button.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageButton' }),
)

export type AppsDynamiteStorageButton = v.InferOutput<typeof AppsDynamiteStorageButtonSchema>

export const AppsDynamiteStorageButtonListSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ buttons: v.array(AppsDynamiteStorageButtonSchema) })),
    v.description('A list of buttons layed out horizontally.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageButtonList' }),
)

export type AppsDynamiteStorageButtonList = v.InferOutput<
  typeof AppsDynamiteStorageButtonListSchema
>

export const AppsDynamiteStorageCardCardActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionLabel: v.pipe(
          v.string(),
          v.description('The label that displays as the action menu item.'),
        ),
        onClick: v.pipe(
          AppsDynamiteStorageOnClickSchema,
          v.description('The onclick action for this action item.'),
        ),
      }),
    ),
    v.description(
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageCardCardAction' }),
)

export type AppsDynamiteStorageCardCardAction = v.InferOutput<
  typeof AppsDynamiteStorageCardCardActionSchema
>

export const AppsDynamiteStorageCardCardHeaderSchema = v.pipe(
  v.partial(
    v.object({
      imageAltText: v.pipe(
        v.string(),
        v.description('The alternative text of this image which is used for accessibility.'),
      ),
      imageType: v.pipe(v.picklist(['SQUARE', 'CIRCLE']), v.description("The image's type.")),
      imageUrl: v.pipe(v.string(), v.description('The URL of the image in the card header.')),
      subtitle: v.pipe(v.string(), v.description('The subtitle of the card header.')),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the card header. The title must be specified. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageCardCardHeader' }),
)

export type AppsDynamiteStorageCardCardHeader = v.InferOutput<
  typeof AppsDynamiteStorageCardCardHeaderSchema
>

export const AppsDynamiteStorageDateTimePickerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(
          v.string(),
          v.description('The label for the field that displays to the user.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "The name of the text input that's used in formInput, and uniquely identifies this input.",
          ),
        ),
        onChangeAction: v.pipe(
          AppsDynamiteStorageActionSchema,
          v.description(
            'Triggered when the user clicks Save or Clear from the date/time picker dialog. This is only triggered if the value changed as a result of the Save/Clear operation.',
          ),
        ),
        timezoneOffsetDate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If not set, it uses the user's time zone setting on the client side.",
          ),
        ),
        type: v.pipe(
          v.picklist(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY']),
          v.description('The type of the date/time picker.'),
        ),
        valueMsEpoch: v.pipe(
          v.string(),
          v.description(
            'The value to display as the default value before user input or previous user input. It is represented in milliseconds (Epoch time). For `DATE_AND_TIME` type, the full epoch value is used. For `DATE_ONLY` type, only date of the epoch time is used. For `TIME_ONLY` type, only time of the epoch time is used. For example, you can set epoch time to `3 * 60 * 60 * 1000` to represent 3am.',
          ),
        ),
      }),
    ),
    v.description('The widget that lets users to specify a date and time.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageDateTimePicker' }),
)

export type AppsDynamiteStorageDateTimePicker = v.InferOutput<
  typeof AppsDynamiteStorageDateTimePickerSchema
>

export const AppsDynamiteStorageDecoratedTextSwitchControlSchema = v.pipe(
  v.partial(
    v.object({
      controlType: v.pipe(
        v.picklist(['SWITCH', 'CHECKBOX', 'CHECK_BOX']),
        v.description('The control type, either switch or checkbox.'),
      ),
      name: v.pipe(
        v.string(),
        v.description("The name of the switch widget that's used in formInput."),
      ),
      onChangeAction: v.pipe(
        AppsDynamiteStorageActionSchema,
        v.description('The action when the switch state is changed.'),
      ),
      selected: v.pipe(v.boolean(), v.description('If the switch is selected.')),
      value: v.pipe(v.string(), v.description('The value is what is passed back in the callback.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageDecoratedTextSwitchControl' }),
)

export type AppsDynamiteStorageDecoratedTextSwitchControl = v.InferOutput<
  typeof AppsDynamiteStorageDecoratedTextSwitchControlSchema
>

export const AppsDynamiteStorageDecoratedTextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottomLabel: v.pipe(
          v.string(),
          v.description('The formatted text label that shows below the main text.'),
        ),
        button: v.pipe(
          AppsDynamiteStorageButtonSchema,
          v.description('A button that can be clicked to trigger an action.'),
        ),
        endIcon: v.pipe(
          AppsDynamiteStorageIconSchema,
          v.description('An icon displayed after the text.'),
        ),
        icon: v.pipe(
          AppsDynamiteStorageIconSchema,
          v.description('Deprecated in favor of start_icon.'),
        ),
        onClick: v.pipe(
          AppsDynamiteStorageOnClickSchema,
          v.description('Only the top and bottom label and content region are clickable.'),
        ),
        startIcon: v.pipe(
          AppsDynamiteStorageIconSchema,
          v.description('The icon displayed in front of the text.'),
        ),
        switchControl: v.pipe(
          AppsDynamiteStorageDecoratedTextSwitchControlSchema,
          v.description('A switch widget can be clicked to change its state or trigger an action.'),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'Required. The main widget formatted text. See Text formatting for details.',
          ),
        ),
        topLabel: v.pipe(
          v.string(),
          v.description('The formatted text label that shows above the main text.'),
        ),
        wrapText: v.pipe(
          v.boolean(),
          v.description(
            'The wrap text setting. If `true`, the text is wrapped and displayed in multiline. Otherwise, the text is truncated.',
          ),
        ),
      }),
    ),
    v.description(
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget or a button after the text.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageDecoratedText' }),
)

export type AppsDynamiteStorageDecoratedText = v.InferOutput<
  typeof AppsDynamiteStorageDecoratedTextSchema
>

export const AppsDynamiteStorageImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        altText: v.pipe(
          v.string(),
          v.description('The alternative text of this image, used for accessibility.'),
        ),
        imageUrl: v.pipe(v.string(), v.description('An image URL.')),
        onClick: AppsDynamiteStorageOnClickSchema,
      }),
    ),
    v.description('An image that is specified by a URL and can have an onClick action.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageImage' }),
)

export type AppsDynamiteStorageImage = v.InferOutput<typeof AppsDynamiteStorageImageSchema>

export const AppsDynamiteStorageSelectionInputSelectionItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        selected: v.pipe(
          v.boolean(),
          v.description(
            'If more than one item is selected for `RADIO_BUTTON` and `DROPDOWN`, the first selected item is treated as selected and the ones after are ignored.',
          ),
        ),
        text: v.pipe(v.string(), v.description('The text to be displayed.')),
        value: v.pipe(
          v.string(),
          v.description(
            'The value associated with this item. The client should use this as a form input value.',
          ),
        ),
      }),
    ),
    v.description(
      'The item in the switch control. A radio button, at most one of the items is selected.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageSelectionInputSelectionItem' }),
)

export type AppsDynamiteStorageSelectionInputSelectionItem = v.InferOutput<
  typeof AppsDynamiteStorageSelectionInputSelectionItemSchema
>

export const AppsDynamiteStorageSelectionInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.array(AppsDynamiteStorageSelectionInputSelectionItemSchema),
        label: v.pipe(
          v.string(),
          v.description('The label displayed ahead of the switch control.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the text input which is used in formInput.'),
        ),
        onChangeAction: v.pipe(
          AppsDynamiteStorageActionSchema,
          v.description(
            'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button.',
          ),
        ),
        type: v.picklist(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT']),
      }),
    ),
    v.description(
      'A widget that creates a UI item (for example, a drop-down list) with options for users to select.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageSelectionInput' }),
)

export type AppsDynamiteStorageSelectionInput = v.InferOutput<
  typeof AppsDynamiteStorageSelectionInputSchema
>

export const AppsDynamiteStorageSuggestionsSuggestionItemSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ text: v.string() })),
    v.description('A suggestion item. Only supports text for now.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageSuggestionsSuggestionItem' }),
)

export type AppsDynamiteStorageSuggestionsSuggestionItem = v.InferOutput<
  typeof AppsDynamiteStorageSuggestionsSuggestionItemSchema
>

export const AppsDynamiteStorageSuggestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(
          v.array(AppsDynamiteStorageSuggestionsSuggestionItemSchema),
          v.description(
            'A list of suggestions items which will be used in are used in autocomplete.',
          ),
        ),
      }),
    ),
    v.description(
      'A container wrapping elements necessary for showing suggestion items used in text input autocomplete.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageSuggestions' }),
)

export type AppsDynamiteStorageSuggestions = v.InferOutput<
  typeof AppsDynamiteStorageSuggestionsSchema
>

export const AppsDynamiteStorageTextInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        autoCompleteAction: v.pipe(
          AppsDynamiteStorageActionSchema,
          v.description(
            "The refresh function that returns suggestions based on the user's input text. If the callback is not specified, autocomplete is done in client side based on the initial suggestion items.",
          ),
        ),
        hintText: v.pipe(v.string(), v.description('The hint text.')),
        initialSuggestions: v.pipe(
          AppsDynamiteStorageSuggestionsSchema,
          v.description('The initial suggestions made before any user input.'),
        ),
        label: v.pipe(
          v.string(),
          v.description('At least one of label and hintText must be specified.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the text input which is used in formInput.'),
        ),
        onChangeAction: v.pipe(
          AppsDynamiteStorageActionSchema,
          v.description('The onChange action, for example, invoke a function.'),
        ),
        type: v.pipe(
          v.picklist(['SINGLE_LINE', 'MULTIPLE_LINE']),
          v.description('The style of the text, for example, a single line or multiple lines.'),
        ),
        value: v.pipe(
          v.string(),
          v.description('The default value when there is no input from the user.'),
        ),
      }),
    ),
    v.description(
      'A text input is a UI item where users can input text. A text input can also have an onChange action and suggestions.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageTextInput' }),
)

export type AppsDynamiteStorageTextInput = v.InferOutput<typeof AppsDynamiteStorageTextInputSchema>

export const AppsDynamiteStorageTextParagraphSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ text: v.pipe(v.string(), v.description("The text that's shown in the widget.")) }),
    ),
    v.description(
      'A paragraph of text that supports formatting. See [Text formatting](workspace/add-ons/concepts/widgets#text_formatting") for details.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageTextParagraph' }),
)

export type AppsDynamiteStorageTextParagraph = v.InferOutput<
  typeof AppsDynamiteStorageTextParagraphSchema
>

export const AppsDynamiteStorageColumnsColumnWidgetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttonList: v.pipe(
          AppsDynamiteStorageButtonListSchema,
          v.description('ButtonList widget.'),
        ),
        dateTimePicker: v.pipe(
          AppsDynamiteStorageDateTimePickerSchema,
          v.description('DateTimePicker widget.'),
        ),
        decoratedText: v.pipe(
          AppsDynamiteStorageDecoratedTextSchema,
          v.description('DecoratedText widget.'),
        ),
        image: v.pipe(AppsDynamiteStorageImageSchema, v.description('Image widget.')),
        selectionInput: v.pipe(
          AppsDynamiteStorageSelectionInputSchema,
          v.description('SelectionInput widget.'),
        ),
        textInput: v.pipe(AppsDynamiteStorageTextInputSchema, v.description('TextInput widget.')),
        textParagraph: v.pipe(
          AppsDynamiteStorageTextParagraphSchema,
          v.description('Text paragraph widget.'),
        ),
      }),
    ),
    v.description('LINT.IfChange The `column` widget can contain these widgets.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageColumnsColumnWidgets' }),
)

export type AppsDynamiteStorageColumnsColumnWidgets = v.InferOutput<
  typeof AppsDynamiteStorageColumnsColumnWidgetsSchema
>

export const AppsDynamiteStorageColumnsColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
          v.description('The horizontal alignment of the column.'),
        ),
        horizontalSizeStyle: v.pipe(
          v.picklist([
            'HORIZONTAL_SIZE_STYLE_UNSPECIFIED',
            'FILL_AVAILABLE_SPACE',
            'FILL_MINIMUM_SPACE',
          ]),
          v.description('Specifies how the column content is sized horizontally.'),
        ),
        verticalAlignment: v.pipe(
          v.picklist(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM']),
          v.description('The vertical alignment of the column.'),
        ),
        widgets: v.pipe(
          v.array(AppsDynamiteStorageColumnsColumnWidgetsSchema),
          v.description(
            'LINT.ThenChange(//depot/google3/google/apps/card/v1/card.proto) Array of widgets included in the column.',
          ),
        ),
      }),
    ),
    v.description('Represents a Column that consists of widgets stacked vertically.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageColumnsColumn' }),
)

export type AppsDynamiteStorageColumnsColumn = v.InferOutput<
  typeof AppsDynamiteStorageColumnsColumnSchema
>

export const AppsDynamiteStorageColumnsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnItems: v.pipe(
          v.array(AppsDynamiteStorageColumnsColumnSchema),
          v.description('Each card supports up to 2 columns.'),
        ),
        wrapStyle: v.pipe(
          v.picklist(['WRAP_STYLE_UNSPECIFIED', 'NOWRAP', 'WRAP']),
          v.description('Controls how the column resizes based on screen width.'),
        ),
      }),
    ),
    v.description('Represents a Columns widget that displays a single row of columns.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageColumns' }),
)

export type AppsDynamiteStorageColumns = v.InferOutput<typeof AppsDynamiteStorageColumnsSchema>

export const AppsDynamiteStorageDividerSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A divider that appears in between widgets.')),
  v.metadata({ ref: 'AppsDynamiteStorageDivider' }),
)

export type AppsDynamiteStorageDivider = v.InferOutput<typeof AppsDynamiteStorageDividerSchema>

export const AppsDynamiteStorageImageCropStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aspectRatio: v.pipe(
          v.number(),
          v.description('The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`.'),
        ),
        type: v.pipe(
          v.picklist([
            'IMAGE_CROP_TYPE_UNSPECIFIED',
            'SQUARE',
            'CIRCLE',
            'RECTANGLE_CUSTOM',
            'RECTANGLE_4_3',
          ]),
          v.description('The crop type.'),
        ),
      }),
    ),
    v.description('Represents the crop style applied to an image.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageImageCropStyle' }),
)

export type AppsDynamiteStorageImageCropStyle = v.InferOutput<
  typeof AppsDynamiteStorageImageCropStyleSchema
>

export const AppsDynamiteStorageImageComponentSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(v.string(), v.description('The accessibility label for the image.')),
      borderStyle: v.pipe(
        AppsDynamiteStorageBorderStyleSchema,
        v.description('The border style to apply to the image.'),
      ),
      cropStyle: v.pipe(
        AppsDynamiteStorageImageCropStyleSchema,
        v.description('The crop style to apply to the image.'),
      ),
      imageUri: v.pipe(v.string(), v.description('The image URL.')),
    }),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageImageComponent' }),
)

export type AppsDynamiteStorageImageComponent = v.InferOutput<
  typeof AppsDynamiteStorageImageComponentSchema
>

export const AppsDynamiteStorageGridGridItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            "A user-specified identifier for this grid item. This identifier is returned in the parent Grid's onClick callback parameters.",
          ),
        ),
        image: v.pipe(
          AppsDynamiteStorageImageComponentSchema,
          v.description('The image that displays in the grid item.'),
        ),
        layout: v.pipe(
          v.picklist(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE']),
          v.description('The layout to use for the grid item.'),
        ),
        subtitle: v.pipe(v.string(), v.description("The grid item's subtitle.")),
        textAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
          v.description("The horizontal alignment of the grid item's text."),
        ),
        title: v.pipe(v.string(), v.description("The grid item's title.")),
      }),
    ),
    v.description('Represents a single item in the grid layout.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageGridGridItem' }),
)

export type AppsDynamiteStorageGridGridItem = v.InferOutput<
  typeof AppsDynamiteStorageGridGridItemSchema
>

export const AppsDynamiteStorageGridSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        borderStyle: v.pipe(
          AppsDynamiteStorageBorderStyleSchema,
          v.description('The border style to apply to each grid item.'),
        ),
        columnCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
          ),
        ),
        items: v.pipe(
          v.array(AppsDynamiteStorageGridGridItemSchema),
          v.description('The items to display in the grid.'),
        ),
        onClick: v.pipe(
          AppsDynamiteStorageOnClickSchema,
          v.description(
            "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
          ),
        ),
        title: v.pipe(v.string(), v.description('The text that displays in the grid header.')),
      }),
    ),
    v.description('Represents a Grid widget that displays items in a configurable grid layout.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageGrid' }),
)

export type AppsDynamiteStorageGrid = v.InferOutput<typeof AppsDynamiteStorageGridSchema>

export const AppsDynamiteStorageWidgetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttonList: v.pipe(
          AppsDynamiteStorageButtonListSchema,
          v.description(
            'A list of buttons. For example, the following JSON creates two buttons. The first is a filled text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ "button": { "text": "Edit", "Color": { "Red": 255 "Green": 255 "Blue": 255 } "disabled": true }, "button": { "icon": { "knownIcon": "INVITE" "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } }, ] } ```',
          ),
        ),
        columns: v.pipe(
          AppsDynamiteStorageColumnsSchema,
          v.description(
            'Displays a single row of columns with widgets stacked vertically in each column. For example, the following JSON creates a 2 column widget each containing a single item. ``` "columns": { "wrapStyle": "WRAP", "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph", } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph", } } ] }, ] } } ```',
          ),
        ),
        dateTimePicker: v.pipe(
          AppsDynamiteStorageDateTimePickerSchema,
          v.description(
            'Displays a selection/input widget for date/time. For example, the following JSON creates a date/time picker for an appointment time: ``` "date_time_picker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DateTimePickerType.DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
          ),
        ),
        decoratedText: v.pipe(
          AppsDynamiteStorageDecoratedTextSchema,
          v.description(
            'Displays a decorated text item in this widget. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "content": "heba.salam@example.com", "bottomLabel": "This is a new Email address!", "switchWidget": { "name": "has_send_welcome_email_to_heba_salam", "selected": false, "controlType": "ControlType.CHECKBOX" } } ```',
          ),
        ),
        divider: v.pipe(
          AppsDynamiteStorageDividerSchema,
          v.description(
            'Displays a divider. For example, the following JSON creates a divider: ``` "divider": { } ```',
          ),
        ),
        grid: v.pipe(
          AppsDynamiteStorageGridSchema,
          v.description(
            'Displays a grid with a collection of items. For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "numColumns": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4.0 }, "items": [ "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" ], "onClick": { "openLink": { "url":"https://www.example.com" } } } ```',
          ),
        ),
        horizontalAlignment: v.pipe(
          v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
          v.description('The horizontal alignment of this widget.'),
        ),
        image: v.pipe(
          AppsDynamiteStorageImageSchema,
          v.description(
            'Displays an image in this widget. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://example.com/heba_salam.png" "altText": "Avatar for Heba Salam" } ```',
          ),
        ),
        selectionInput: v.pipe(
          AppsDynamiteStorageSelectionInputSchema,
          v.description(
            'Displays a switch control in this widget. For example, the following JSON creates a dropdown selection for size: ``` "switchControl": { "name": "size", "label": "Size" "type": "SelectionType.DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
          ),
        ),
        textInput: v.pipe(
          AppsDynamiteStorageTextInputSchema,
          v.description(
            'Displays a text input in this widget. For example, the following JSON creates a text input for mail address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
          ),
        ),
        textParagraph: v.pipe(
          AppsDynamiteStorageTextParagraphSchema,
          v.description(
            'Displays a text paragraph in this widget. For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
          ),
        ),
      }),
    ),
    v.description('A widget is a UI element that presents texts, images, etc.'),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageWidget' }),
)

export type AppsDynamiteStorageWidget = v.InferOutput<typeof AppsDynamiteStorageWidgetSchema>

export const AppsDynamiteStorageCardSectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collapsible: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this section is collapsible. If a section is collapsible, the description must be given.',
          ),
        ),
        header: v.pipe(
          v.string(),
          v.description('The header of the section. Formatted text is supported.'),
        ),
        uncollapsibleWidgetsCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of uncollapsible widgets. For example, when a section contains five widgets and the `numUncollapsibleWidget` is set to `2`, the first two widgets are always shown and the last three are collapsed as default. The `numUncollapsibleWidget` is taken into account only when collapsible is set to `true`.',
          ),
        ),
        widgets: v.pipe(
          v.array(AppsDynamiteStorageWidgetSchema),
          v.description('A section must contain at least 1 widget.'),
        ),
      }),
    ),
    v.description(
      'A section contains a collection of widgets that are rendered vertically in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties, for example, float.',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageCardSection' }),
)

export type AppsDynamiteStorageCardSection = v.InferOutput<
  typeof AppsDynamiteStorageCardSectionSchema
>

export const AppsDynamiteStorageCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardActions: v.pipe(
          v.array(AppsDynamiteStorageCardCardActionSchema),
          v.description(
            'The actions of this card. They are added to a card\'s generated toolbar menu. For example, the following JSON constructs a card action menu with Settings and Send Feedback options: ``` "card_actions": [ { "actionLabel": "Setting", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
          ),
        ),
        header: v.pipe(
          AppsDynamiteStorageCardCardHeaderSchema,
          v.description('The header of the card. A header usually contains a title and an image.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the card, which is used as a identifier for the card in card navigation.',
          ),
        ),
        sections: v.pipe(
          v.array(AppsDynamiteStorageCardSectionSchema),
          v.description('Sections are separated by a line divider.'),
        ),
      }),
    ),
    v.description(
      'A card is a UI element that can contain UI widgets such as text and images. For more information, see Cards . For example, the following JSON creates a card that has a header with the name, position, icons, and link for a contact, followed by a section with contact information like email and phone number. ``` { "header": { "title": "Heba Salam", "subtitle": "Software Engineer", "imageStyle": "ImageStyle.AVATAR", "imageUrl": "https://example.com/heba_salam.png", "imageAltText": "Avatar for Heba Salam" }, "sections" : [ { "header": "Contact Info", "widgets": [ { "decorated_text": { "icon": { "knownIcon": "EMAIL" }, "content": "heba.salam@example.com" } }, { "decoratedText": { "icon": { "knownIcon": "PERSON" }, "content": "Online" } }, { "decoratedText": { "icon": { "knownIcon": "PHONE" }, "content": "+1 (555) 555-1234" } }, { "buttons": [ { "textButton": { "text": "Share", }, "onClick": { "openLink": { "url": "https://example.com/share" } } }, { "textButton": { "text": "Edit", }, "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT" } ], "loadIndicator": "LoadIndicator.SPINNER" } } } ] } ], "collapsible": true, "uncollapsibleWidgetsCount": 3 } ], "cardActions": [ { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ], "name": "contact-card-K3wB6arF2H9L" } ```',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteStorageCard' }),
)

export type AppsDynamiteStorageCard = v.InferOutput<typeof AppsDynamiteStorageCardSchema>

export const AppsDynamiteV1ApiCompatV1ActionConfirmSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dismiss_text: v.pipe(v.string(), v.description('"Cancel" button label.')),
        ok_text: v.pipe(v.string(), v.description('"OK" button label.')),
        text: v.pipe(v.string(), v.description('Confirmation dialog body text.')),
        title: v.pipe(v.string(), v.description('Confirmation dialog title.')),
      }),
    ),
    v.description('Confirmation dialog config.'),
  ),
  v.metadata({ ref: 'AppsDynamiteV1ApiCompatV1ActionConfirm' }),
)

export type AppsDynamiteV1ApiCompatV1ActionConfirm = v.InferOutput<
  typeof AppsDynamiteV1ApiCompatV1ActionConfirmSchema
>

export const AppsDynamiteV1ApiCompatV1ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confirm: v.pipe(
          AppsDynamiteV1ApiCompatV1ActionConfirmSchema,
          v.description('Confirmation dialog config.'),
        ),
        name: v.pipe(v.string(), v.description('Unique identifier for this action.')),
        style: v.pipe(
          v.string(),
          v.description('Button style ("default", "primary", or "danger").'),
        ),
        text: v.pipe(v.string(), v.description('User-facing label for the action.')),
        type: v.pipe(v.string(), v.description('Action type - currently only "button".')),
        value: v.pipe(
          v.string(),
          v.description(
            'Payload for this action. Will be sent to the action handler along with name.',
          ),
        ),
      }),
    ),
    v.description(
      'Interactive objects inside a message. Documentation: - https://api.slack.com/docs/message-buttons',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteV1ApiCompatV1Action' }),
)

export type AppsDynamiteV1ApiCompatV1Action = v.InferOutput<
  typeof AppsDynamiteV1ApiCompatV1ActionSchema
>

export const AppsDynamiteV1ApiCompatV1FieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        short: v.pipe(
          v.boolean(),
          v.description('Whether the field can be shown side-by-side with another field.'),
        ),
        title: v.pipe(v.string(), v.description('The heading text, shown in bold.')),
        value: v.pipe(v.string(), v.description('The text value of the field.')),
      }),
    ),
    v.description(
      'A column of text in an attachment. Documentation: - https://api.slack.com/docs/message-attachments',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteV1ApiCompatV1Field' }),
)

export type AppsDynamiteV1ApiCompatV1Field = v.InferOutput<
  typeof AppsDynamiteV1ApiCompatV1FieldSchema
>

export const AppsDynamiteV1ApiCompatV1AttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(AppsDynamiteV1ApiCompatV1ActionSchema),
          v.description('Array of actions (currently only buttons).'),
        ),
        attachment_type: v.pipe(
          v.string(),
          v.description(
            'Undocumented - used in interactive button examples. The only valid value appears to be "default".',
          ),
        ),
        author_icon: v.pipe(v.string(), v.description('Avatar URL for the user.')),
        author_link: v.pipe(v.string(), v.description('URL that the user name should link to.')),
        author_name: v.pipe(
          v.string(),
          v.description('User name to display as the author of the message.'),
        ),
        callback_id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the collection of buttons within this attachment. Will be sent back to the action handler URL when a button is clicked.',
          ),
        ),
        color: v.pipe(
          v.string(),
          v.description('A color "bar" to display to the left of the attachment.'),
        ),
        fallback: v.pipe(
          v.string(),
          v.description("Fallback plain-text string for clients that don't support attachments."),
        ),
        fields: v.pipe(
          v.array(AppsDynamiteV1ApiCompatV1FieldSchema),
          v.description('Columns of text inside the attachment body.'),
        ),
        footer: v.pipe(
          v.string(),
          v.description('A string displayed at the bottom of the attachment.'),
        ),
        footer_icon: v.pipe(
          v.string(),
          v.description('Avatar URL displayed to the left of the footer.'),
        ),
        image_url: v.pipe(
          v.string(),
          v.description('URL of an image to display in an image chip.'),
        ),
        mrkdwn_in: v.pipe(
          v.array(v.string()),
          v.description('List of fields to apply formatting to.'),
        ),
        pretext: v.pipe(v.string(), v.description('A string to show above the attachment.')),
        text: v.pipe(v.string(), v.description('Main text.')),
        thumb_url: v.pipe(
          v.string(),
          v.description('URL of a thumbnail image to display to the right of the attachment body.'),
        ),
        title: v.pipe(v.string(), v.description('Title string of this attachment.')),
        title_link: v.pipe(v.string(), v.description('URL that the title string should link to.')),
        ts: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UNIX timestamp of the attachment.'),
        ),
      }),
    ),
    v.description(
      'Richly formatted attachments. Documentation: - https://api.slack.com/docs/message-attachments',
    ),
  ),
  v.metadata({ ref: 'AppsDynamiteV1ApiCompatV1Attachment' }),
)

export type AppsDynamiteV1ApiCompatV1Attachment = v.InferOutput<
  typeof AppsDynamiteV1ApiCompatV1AttachmentSchema
>

export const GoogleChatV1WidgetMarkupFormActionActionParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(v.string(), v.description('The name of the parameter for the action script.')),
        value: v.pipe(v.string(), v.description('The value of the parameter.')),
      }),
    ),
    v.description(
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
    ),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupFormActionActionParameter' }),
)

export type GoogleChatV1WidgetMarkupFormActionActionParameter = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupFormActionActionParameterSchema
>

export const GoogleChatV1WidgetMarkupFormActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionMethodName: v.pipe(
          v.string(),
          v.description(
            'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. The same method name can be used for several elements that trigger a common behavior if desired.',
          ),
        ),
        parameters: v.pipe(
          v.array(GoogleChatV1WidgetMarkupFormActionActionParameterSchema),
          v.description('List of action parameters.'),
        ),
      }),
    ),
    v.description(
      'A form action describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
    ),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupFormAction' }),
)

export type GoogleChatV1WidgetMarkupFormAction = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupFormActionSchema
>

export const GoogleChatV1WidgetMarkupOpenLinkSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ url: v.pipe(v.string(), v.description('The URL to open.')) })),
    v.description('A link that opens a new window.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupOpenLink' }),
)

export type GoogleChatV1WidgetMarkupOpenLink = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupOpenLinkSchema
>

export const GoogleChatV1WidgetMarkupOnClickSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          GoogleChatV1WidgetMarkupFormActionSchema,
          v.description('A form action will be triggered by this onclick if specified.'),
        ),
        openLink: v.pipe(
          GoogleChatV1WidgetMarkupOpenLinkSchema,
          v.description('This onclick triggers an open link action if specified.'),
        ),
      }),
    ),
    v.description('An onclick action (e.g. open a link).'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupOnClick' }),
)

export type GoogleChatV1WidgetMarkupOnClick = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupOnClickSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardCardActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionLabel: v.pipe(
          v.string(),
          v.description('The label used to be displayed in the action menu item.'),
        ),
        onClick: v.pipe(
          GoogleChatV1WidgetMarkupOnClickSchema,
          v.description('The onclick action for this action item.'),
        ),
      }),
    ),
    v.description(
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
    ),
  ),
  v.metadata({ ref: 'GoogleChatV1ContextualAddOnMarkupCardCardAction' }),
)

export type GoogleChatV1ContextualAddOnMarkupCardCardAction = v.InferOutput<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardActionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema = v.pipe(
  v.partial(
    v.object({
      imageStyle: v.pipe(
        v.picklist(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR']),
        v.description("The image's type (e.g. square border or circular border)."),
      ),
      imageUrl: v.pipe(v.string(), v.description('The URL of the image in the card header.')),
      subtitle: v.pipe(v.string(), v.description('The subtitle of the card header.')),
      title: v.pipe(
        v.string(),
        v.description(
          'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleChatV1ContextualAddOnMarkupCardCardHeader' }),
)

export type GoogleChatV1ContextualAddOnMarkupCardCardHeader = v.InferOutput<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema
>

export const GoogleChatV1WidgetMarkupImageButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        icon: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The icon specified by an enum that indices to an icon provided by Chat API.',
          ),
        ),
        iconUrl: v.pipe(v.string(), v.description('The icon specified by a URL.')),
        name: v.pipe(
          v.string(),
          v.description(
            "The name of this image_button which will be used for accessibility. Default value will be provided if developers don't specify.",
          ),
        ),
        onClick: v.pipe(
          GoogleChatV1WidgetMarkupOnClickSchema,
          v.description('The onclick action.'),
        ),
      }),
    ),
    v.description('An image button with an onclick action.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupImageButton' }),
)

export type GoogleChatV1WidgetMarkupImageButton = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupImageButtonSchema
>

export const GoogleChatV1WidgetMarkupTextButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        onClick: v.pipe(
          GoogleChatV1WidgetMarkupOnClickSchema,
          v.description('The onclick action of the button.'),
        ),
        text: v.pipe(v.string(), v.description('The text of the button.')),
      }),
    ),
    v.description('A button with text and onclick action.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupTextButton' }),
)

export type GoogleChatV1WidgetMarkupTextButton = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupTextButtonSchema
>

export const GoogleChatV1WidgetMarkupButtonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageButton: v.pipe(
          GoogleChatV1WidgetMarkupImageButtonSchema,
          v.description('A button with image and onclick action.'),
        ),
        textButton: v.pipe(
          GoogleChatV1WidgetMarkupTextButtonSchema,
          v.description('A button with text and onclick action.'),
        ),
      }),
    ),
    v.description('A button. Can be a text button or an image button.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupButton' }),
)

export type GoogleChatV1WidgetMarkupButton = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupButtonSchema
>

export const GoogleChatV1WidgetMarkupImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aspectRatio: v.pipe(
          v.number(),
          v.description(
            "The aspect ratio of this image (width/height). This field allows clients to reserve the right height for the image while waiting for it to load. It's not meant to override the native aspect ratio of the image. If unset, the server fills it by prefetching the image.",
          ),
        ),
        imageUrl: v.pipe(v.string(), v.description('The URL of the image.')),
        onClick: v.pipe(
          GoogleChatV1WidgetMarkupOnClickSchema,
          v.description('The onclick action.'),
        ),
      }),
    ),
    v.description('An image that is specified by a URL and can have an onclick action.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupImage' }),
)

export type GoogleChatV1WidgetMarkupImage = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupImageSchema
>

export const GoogleChatV1WidgetMarkupKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottomLabel: v.pipe(
          v.string(),
          v.description('The text of the bottom label. Formatted text supported.'),
        ),
        button: v.pipe(
          GoogleChatV1WidgetMarkupButtonSchema,
          v.description('A button that can be clicked to trigger an action.'),
        ),
        content: v.pipe(
          v.string(),
          v.description('The text of the content. Formatted text supported and always required.'),
        ),
        contentMultiline: v.pipe(v.boolean(), v.description('If the content should be multiline.')),
        icon: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'An enum value that will be replaced by the Chat API with the corresponding icon image.',
          ),
        ),
        iconUrl: v.pipe(v.string(), v.description('The icon specified by a URL.')),
        onClick: v.pipe(
          GoogleChatV1WidgetMarkupOnClickSchema,
          v.description(
            'The onclick action. Only the top label, bottom label and content region are clickable.',
          ),
        ),
        topLabel: v.pipe(
          v.string(),
          v.description('The text of the top label. Formatted text supported.'),
        ),
      }),
    ),
    v.description(
      'A UI element contains a key (label) and a value (content). And this element may also contain some actions such as onclick button.',
    ),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupKeyValue' }),
)

export type GoogleChatV1WidgetMarkupKeyValue = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupKeyValueSchema
>

export const GoogleChatV1WidgetMarkupTextParagraphSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ text: v.string() })),
    v.description('A paragraph of text. Formatted text supported.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkupTextParagraph' }),
)

export type GoogleChatV1WidgetMarkupTextParagraph = v.InferOutput<
  typeof GoogleChatV1WidgetMarkupTextParagraphSchema
>

export const GoogleChatV1WidgetMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.pipe(
          v.array(GoogleChatV1WidgetMarkupButtonSchema),
          v.description(
            'A list of buttons. Buttons is also oneof data and only one of these fields should be set.',
          ),
        ),
        image: v.pipe(
          GoogleChatV1WidgetMarkupImageSchema,
          v.description('Display an image in this widget.'),
        ),
        keyValue: v.pipe(
          GoogleChatV1WidgetMarkupKeyValueSchema,
          v.description('Display a key value item in this widget.'),
        ),
        textParagraph: v.pipe(
          GoogleChatV1WidgetMarkupTextParagraphSchema,
          v.description('Display a text paragraph in this widget.'),
        ),
      }),
    ),
    v.description('A widget is a UI element that presents texts, images, etc.'),
  ),
  v.metadata({ ref: 'GoogleChatV1WidgetMarkup' }),
)

export type GoogleChatV1WidgetMarkup = v.InferOutput<typeof GoogleChatV1WidgetMarkupSchema>

export const GoogleChatV1ContextualAddOnMarkupCardSectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        header: v.pipe(
          v.string(),
          v.description('The header of the section, text formatted supported.'),
        ),
        widgets: v.pipe(
          v.array(GoogleChatV1WidgetMarkupSchema),
          v.description('A section must contain at least 1 widget.'),
        ),
      }),
    ),
    v.description(
      'A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
    ),
  ),
  v.metadata({ ref: 'GoogleChatV1ContextualAddOnMarkupCardSection' }),
)

export type GoogleChatV1ContextualAddOnMarkupCardSection = v.InferOutput<
  typeof GoogleChatV1ContextualAddOnMarkupCardSectionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cardActions: v.pipe(
          v.array(GoogleChatV1ContextualAddOnMarkupCardCardActionSchema),
          v.description('The actions of this card.'),
        ),
        header: v.pipe(
          GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema,
          v.description('The header of the card. A header usually contains a title and an image.'),
        ),
        name: v.pipe(v.string(), v.description('Name of the card.')),
        sections: v.pipe(
          v.array(GoogleChatV1ContextualAddOnMarkupCardSectionSchema),
          v.description('Sections are separated by a line divider.'),
        ),
      }),
    ),
    v.description('A card is a UI element that can contain UI widgets such as texts, images.'),
  ),
  v.metadata({ ref: 'GoogleChatV1ContextualAddOnMarkupCard' }),
)

export type GoogleChatV1ContextualAddOnMarkupCard = v.InferOutput<
  typeof GoogleChatV1ContextualAddOnMarkupCardSchema
>

export const GoogleChatV1ContextualAddOnMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cards: v.pipe(
          v.array(GoogleChatV1ContextualAddOnMarkupCardSchema),
          v.description('A list of cards. A card must contain a header and at least 1 section.'),
        ),
      }),
    ),
    v.description('The markup for developers to specify the contents of a contextual AddOn.'),
  ),
  v.metadata({ ref: 'GoogleChatV1ContextualAddOnMarkup' }),
)

export type GoogleChatV1ContextualAddOnMarkup = v.InferOutput<
  typeof GoogleChatV1ContextualAddOnMarkupSchema
>

export const FormActionSchema = v.pipe(
  v.partial(
    v.object({
      actionMethodName: v.pipe(
        v.string(),
        v.description(
          "Apps script function that should be invoked in the developer's apps script when the containing element is clicked/activated.",
        ),
      ),
      loadIndicator: v.picklist(['SPINNER', 'NONE']),
      parameters: v.array(ActionParameterSchema),
      persistValues: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether form values persist after the action. When false, the Apps Script is responsible for persisting values, by setting any form field values using the formInputs in the event. Disabling this behavior can be used if the add-on needs the ability to clear form fields, for example, as with persistent values, there is no means for clearing existing values. When disabling persistent values, it is strongly recommended that the add-on use LoadIndicator.SPINNER for all events, as this locks the UI to ensure no changes are made by the user while the action is being processed. When using LoadIndicator.NONE for any of the actions, persistent values are recommended, as it ensures that any changes made by the user after form / on change actions are sent to the server are not overwritten by the response. Persistent values disabled by default. While we recommend persistent values be used in the typical use case, we do not enable by default, as doing so would change the current behavior of existing add-ons in prod.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FormAction' }),
)

export type FormAction = v.InferOutput<typeof FormActionSchema>

export const OpenLinkSchema = v.pipe(
  v.partial(
    v.object({
      loadIndicator: v.pipe(v.picklist(['NONE', 'SPINNER']), v.description('Next available ID: 5')),
      onClose: v.picklist(['NOTHING', 'RELOAD_ADD_ON']),
      openAs: v.picklist(['FULL_SIZE', 'OVERLAY']),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'OpenLink' }),
)

export type OpenLink = v.InferOutput<typeof OpenLinkSchema>

export const OnClickSchema = v.pipe(
  v.partial(
    v.object({
      action: FormActionSchema,
      link: v.pipe(
        v.string(),
        v.description(
          'This can be used as a short form for OpenLink with the default OpenAs and OnClose. It may be undeprecated if this proves to be handy for developers.',
        ),
      ),
      openLink: OpenLinkSchema,
      openLinkAction: v.pipe(
        FormActionSchema,
        v.description(
          'An add-on triggers this action when the form action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OnClick' }),
)

export type OnClick = v.InferOutput<typeof OnClickSchema>

export const CardActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionLabel: v.pipe(
          v.string(),
          v.description('The label used to be displayed in the action menu item.'),
        ),
        onClick: OnClickSchema,
      }),
    ),
    v.description(
      'When an AddOn Card is shown in detailed view, a card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser.',
    ),
  ),
  v.metadata({ ref: 'CardAction' }),
)

export type CardAction = v.InferOutput<typeof CardActionSchema>

export const ImageButtonSchema = v.pipe(
  v.partial(
    v.object({
      icon: v.picklist([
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
      ]),
      iconUrl: v.string(),
      name: v.string(),
      onClick: OnClickSchema,
    }),
  ),
  v.metadata({ ref: 'ImageButton' }),
)

export type ImageButton = v.InferOutput<typeof ImageButtonSchema>

export const TextButtonSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description('The alternative text used for accessibility Next field number: 7.'),
      ),
      backgroundColor: v.pipe(
        v.string(),
        v.description(
          "Optional color of the button's background in RAISE mode. The default is the secondary color from addon's manifest.",
        ),
      ),
      disabled: v.boolean(),
      onClick: OnClickSchema,
      style: v.picklist(['UNSPECIFIED', 'TEXT', 'FILLED']),
      text: v.pipe(v.string(), v.description('Text color can be set via HTML markup.')),
    }),
  ),
  v.metadata({ ref: 'TextButton' }),
)

export type TextButton = v.InferOutput<typeof TextButtonSchema>

export const ButtonSchema = v.pipe(
  v.partial(v.object({ imageButton: ImageButtonSchema, textButton: TextButtonSchema })),
  v.metadata({ ref: 'Button' }),
)

export type Button = v.InferOutput<typeof ButtonSchema>

export const FixedFooterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buttons: v.array(ButtonSchema),
        primaryButton: TextButtonSchema,
        secondaryButton: TextButtonSchema,
      }),
    ),
    v.description('A persistent (sticky) footer that is added to the bottom of the card.'),
  ),
  v.metadata({ ref: 'FixedFooter' }),
)

export type FixedFooter = v.InferOutput<typeof FixedFooterSchema>

export const CardHeaderSchema = v.pipe(
  v.partial(
    v.object({
      imageAltText: v.pipe(
        v.string(),
        v.description('The alternative text of this image which will be used for accessibility.'),
      ),
      imageStyle: v.picklist([
        'CROP_TYPE_NOT_SET',
        'SQUARE',
        'CIRCLE',
        'RECTANGLE_CUSTOM',
        'RECTANGLE_4_3',
      ]),
      imageUrl: v.string(),
      subtitle: v.string(),
      title: v.pipe(
        v.string(),
        v.description(
          'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines. The header is rendered in collapsed and detailed view.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CardHeader' }),
)

export type CardHeader = v.InferOutput<typeof CardHeaderSchema>

export const DateTimePickerSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('The label for the field, which is displayed to the user.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the text field which is used in FormInput, and uniquely identifies this input.',
        ),
      ),
      onChange: v.pipe(
        FormActionSchema,
        v.description(
          'Triggered when the user clicks on the Save, or Clear button from the date / time picker dialog. Will only be triggered if the value changed as a result of the Save / Clear operation.',
        ),
      ),
      timezoneOffsetDate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The number representing the time-zone offset from UTC, in minutes. If set, the value_ms_epoch will be displayed in the specified time zone. If not set, it will use the user's timezone setting in client side.",
        ),
      ),
      type: v.pipe(
        v.picklist(['UNSPECIFIED_TYPE', 'DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY']),
        v.description('The type of the DateTimePicker.'),
      ),
      valueMsEpoch: v.pipe(
        v.string(),
        v.description(
          'The value to display which can be the default value before user input or previous user input. It is represented in milliseconds (Epoch time). - For DATE_AND_TIME type, the full epoch value is used. - For DATE_ONLY type, only date of the epoch time is used. - For TIME_ONLY type, only time of the epoch time is used. For example, you can set epoch time to 3 * 60 * 60 * 1000 to represent 3am.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DateTimePicker' }),
)

export type DateTimePicker = v.InferOutput<typeof DateTimePickerSchema>

export const DividerSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'Divider' }))

export type Divider = v.InferOutput<typeof DividerSchema>

export const BorderStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cornerRadius: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The corner radius for the border.'),
        ),
        strokeColor: v.pipe(
          v.string(),
          v.description('The colors to use when the type is STROKE.'),
        ),
        type: v.pipe(
          v.picklist(['BORDER_TYPE_NOT_SET', 'NO_BORDER', 'STROKE']),
          v.description('The border type.'),
        ),
      }),
    ),
    v.description('Represents a complete border style that can be applied to widgets.'),
  ),
  v.metadata({ ref: 'BorderStyle' }),
)

export type BorderStyle = v.InferOutput<typeof BorderStyleSchema>

export const ImageCropStyleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aspectRatio: v.pipe(
          v.number(),
          v.description('The aspect ratio to use if the crop type is RECTANGLE_CUSTOM.'),
        ),
        type: v.pipe(
          v.picklist([
            'CROP_TYPE_NOT_SET',
            'SQUARE',
            'CIRCLE',
            'RECTANGLE_CUSTOM',
            'RECTANGLE_4_3',
          ]),
          v.description('The crop type.'),
        ),
      }),
    ),
    v.description('Represents a crop style that can be applied to an image.'),
  ),
  v.metadata({ ref: 'ImageCropStyle' }),
)

export type ImageCropStyle = v.InferOutput<typeof ImageCropStyleSchema>

export const ImageComponentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        altText: v.string(),
        borderStyle: BorderStyleSchema,
        cropStyle: ImageCropStyleSchema,
        imageUrl: v.string(),
      }),
    ),
    v.description(
      'NOTE: Through future refactoring work, this image component will eventually be used in the Image widget, and will likely replace the Icon proto as well.',
    ),
  ),
  v.metadata({ ref: 'ImageComponent' }),
)

export type ImageComponent = v.InferOutput<typeof ImageComponentSchema>

export const GridItemSchema = v.pipe(
  v.partial(
    v.object({
      identifier: v.pipe(
        v.string(),
        v.description(
          "A user-specified identifier for this grid item. This identifier will be returned in the parent Grid's on_click callback's parameters.",
        ),
      ),
      image: ImageComponentSchema,
      layout: v.picklist(['NOT_SET', 'TEXT_BELOW', 'TEXT_ABOVE']),
      subtitle: v.string(),
      textAlignment: v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
      title: v.pipe(v.string(), v.description('Text properties.')),
    }),
  ),
  v.metadata({ ref: 'GridItem' }),
)

export type GridItem = v.InferOutput<typeof GridItemSchema>

export const GridSchema = v.pipe(
  v.partial(
    v.object({
      borderStyle: v.pipe(
        BorderStyleSchema,
        v.description('The border style to apply to each grid item.'),
      ),
      items: v.pipe(v.array(GridItemSchema), v.description('The items to display in the grid.')),
      numColumns: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of columns to display in the grid. Note that a default value will be used if this field is not specified, and that default value will be different depending on where the grid is shown (dialog vs companion).',
        ),
      ),
      onClick: v.pipe(
        OnClickSchema,
        v.description(
          "This callback will be reused by each individual GridItem, but with the item's identifier and index in the items list added to the callback's parameters.",
        ),
      ),
      title: v.pipe(v.string(), v.description('The text to display in the grid header.')),
    }),
  ),
  v.metadata({ ref: 'Grid' }),
)

export type Grid = v.InferOutput<typeof GridSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description('The alternative text of this image which will be used for accessibility.'),
      ),
      aspectRatio: v.pipe(
        v.number(),
        v.description('The aspect ratio of this image (width/height).'),
      ),
      imageUrl: v.pipe(
        v.string(),
        v.description(
          'Image url specified by developers. Server side, we will wrap with FIFE so client apps can configure size/cropping/etc.',
        ),
      ),
      onClick: OnClickSchema,
    }),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImageKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        icon: v.picklist([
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
        ]),
        iconUrl: v.string(),
        onClick: OnClickSchema,
        text: v.string(),
      }),
    ),
    v.description('This is deprecated and please use KeyValue.'),
  ),
  v.metadata({ ref: 'ImageKeyValue' }),
)

export type ImageKeyValue = v.InferOutput<typeof ImageKeyValueSchema>

export const IconImageSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          'The alternative text of this icon_url which will be used for accessibility.',
        ),
      ),
      icon: v.picklist([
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
      ]),
      iconUrl: v.string(),
      imageStyle: v.pipe(
        v.picklist(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3']),
        v.description(
          'The image cropping style. Note that icons with a CIRCLE style are rendered larger than the default icon size.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'IconImage' }),
)

export type IconImage = v.InferOutput<typeof IconImageSchema>

export const SwitchWidgetSchema = v.pipe(
  v.partial(
    v.object({
      controlType: v.picklist(['UNSPECIFIED', 'SWITCH', 'CHECKBOX']),
      name: v.pipe(
        v.string(),
        v.description('The name of the switch widget which is will be used in FormInput.'),
      ),
      onChange: FormActionSchema,
      selected: v.boolean(),
      value: v.pipe(
        v.string(),
        v.description('The value is what is passed back in apps script callback.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SwitchWidget' }),
)

export type SwitchWidget = v.InferOutput<typeof SwitchWidgetSchema>

export const KeyValueSchema = v.pipe(
  v.partial(
    v.object({
      bottomLabel: v.pipe(v.string(), v.description('Formatted text supported.')),
      button: ButtonSchema,
      content: v.pipe(v.string(), v.description('Formatted text supported and always required.')),
      contentMultiline: v.boolean(),
      endIcon: IconImageSchema,
      icon: v.picklist([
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
      ]),
      iconAltText: v.pipe(
        v.string(),
        v.description(
          'The alternative text of this icon_url which will be used for accessibility.',
        ),
      ),
      iconUrl: v.string(),
      imageStyle: v.picklist([
        'CROP_TYPE_NOT_SET',
        'SQUARE',
        'CIRCLE',
        'RECTANGLE_CUSTOM',
        'RECTANGLE_4_3',
      ]),
      onClick: v.pipe(
        OnClickSchema,
        v.description('Only the top/bottom label + content region is clickable.'),
      ),
      startIcon: v.pipe(
        IconImageSchema,
        v.description('The optional icon to display before the text content.'),
      ),
      switchWidget: SwitchWidgetSchema,
      topLabel: v.pipe(v.string(), v.description('Formatted text supported.')),
    }),
  ),
  v.metadata({ ref: 'KeyValue' }),
)

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const MenuItemSchema = v.pipe(
  v.partial(
    v.object({
      selected: v.boolean(),
      text: v.pipe(v.string(), v.description('The text to be displayed.')),
      value: v.pipe(
        v.string(),
        v.description(
          'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MenuItem' }),
)

export type MenuItem = v.InferOutput<typeof MenuItemSchema>

export const MenuSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.array(MenuItemSchema),
        label: v.pipe(
          v.string(),
          v.description('Label used to be displayed ahead of the menu. It is optional.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the text field which is will be used in FormInput.'),
        ),
        onChange: v.pipe(
          FormActionSchema,
          v.description(
            'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
          ),
        ),
      }),
    ),
    v.description(
      'This is deprecated and please use SelectionControl by setting type to DROPDOWN.',
    ),
  ),
  v.metadata({ ref: 'Menu' }),
)

export type Menu = v.InferOutput<typeof MenuSchema>

export const SelectionItemSchema = v.pipe(
  v.partial(
    v.object({
      selected: v.pipe(
        v.boolean(),
        v.description(
          'If more than one items are selected for RADIO_BUTTON and DROPDOWN, the first selected item is treated as sElected and the after ones are all ignored.',
        ),
      ),
      text: v.pipe(v.string(), v.description('The text to be displayed.')),
      value: v.pipe(
        v.string(),
        v.description(
          'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SelectionItem' }),
)

export type SelectionItem = v.InferOutput<typeof SelectionItemSchema>

export const SelectionControlSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(SelectionItemSchema),
        v.description('For radio button, at most one of the items will be selected.'),
      ),
      label: v.pipe(
        v.string(),
        v.description('Label used to be displayed ahead of the selection control. It is optional.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the text field which is will be used in FormInput.'),
      ),
      onChange: v.pipe(
        FormActionSchema,
        v.description(
          'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
        ),
      ),
      type: v.picklist(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN']),
    }),
  ),
  v.metadata({ ref: 'SelectionControl' }),
)

export type SelectionControl = v.InferOutput<typeof SelectionControlSchema>

export const AutoCompleteItemSchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.metadata({ ref: 'AutoCompleteItem' }),
)

export type AutoCompleteItem = v.InferOutput<typeof AutoCompleteItemSchema>

export const AutoCompleteSchema = v.pipe(
  v.partial(v.object({ items: v.array(AutoCompleteItemSchema) })),
  v.metadata({ ref: 'AutoComplete' }),
)

export type AutoComplete = v.InferOutput<typeof AutoCompleteSchema>

export const TextFieldSchema = v.pipe(
  v.partial(
    v.object({
      autoComplete: v.pipe(
        AutoCompleteSchema,
        v.description('The initial set of auto complete items without any user input.'),
      ),
      autoCompleteCallback: v.pipe(
        FormActionSchema,
        v.description(
          "The refresh function which returns AutoComplete based on the user's input text. If the callback is not specified, auto complete will be purely done in client side based on the auto_complete items.",
        ),
      ),
      autoCompleteMultipleSelections: v.pipe(
        v.boolean(),
        v.description('When set to true, a user can input multiple auto-complet items.'),
      ),
      hintText: v.string(),
      label: v.pipe(
        v.string(),
        v.description('One of label or hint_text is required to be specified by the developers.'),
      ),
      maxLines: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.pipe(
        v.string(),
        v.description('The name of the text field which is will be used in FormInput.'),
      ),
      onChange: FormActionSchema,
      type: v.picklist(['SINGLE_LINE', 'MULTIPLE_LINE']),
      value: v.pipe(v.string(), v.description('The default value when no input from user.')),
    }),
  ),
  v.metadata({ ref: 'TextField' }),
)

export type TextField = v.InferOutput<typeof TextFieldSchema>

export const TextKeyValueSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ key: v.string(), onClick: OnClickSchema, text: v.string() })),
    v.description('This is deprecated and please use KeyValue.'),
  ),
  v.metadata({ ref: 'TextKeyValue' }),
)

export type TextKeyValue = v.InferOutput<typeof TextKeyValueSchema>

export const TextParagraphSchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.metadata({ ref: 'TextParagraph' }),
)

export type TextParagraph = v.InferOutput<typeof TextParagraphSchema>

export const WidgetMarkupSchema = v.pipe(
  v.partial(
    v.object({
      buttons: v.pipe(
        v.array(ButtonSchema),
        v.description('buttons is also oneof data and only one of these fields should be set.'),
      ),
      dateTimePicker: DateTimePickerSchema,
      divider: DividerSchema,
      grid: GridSchema,
      horizontalAlignment: v.pipe(
        v.picklist(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END']),
        v.description('The horizontal alignment of this widget.'),
      ),
      image: ImageSchema,
      imageKeyValue: ImageKeyValueSchema,
      keyValue: KeyValueSchema,
      menu: v.pipe(MenuSchema, v.description('Input Widgets')),
      selectionControl: SelectionControlSchema,
      textField: TextFieldSchema,
      textKeyValue: TextKeyValueSchema,
      textParagraph: v.pipe(TextParagraphSchema, v.description('Read-only Widgets')),
    }),
  ),
  v.metadata({ ref: 'WidgetMarkup' }),
)

export type WidgetMarkup = v.InferOutput<typeof WidgetMarkupSchema>

export const SectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collapsable: v.pipe(
          v.boolean(),
          v.description(
            'Indicating whether this section is collapsable. If a section is collapsable, the description must be given.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The header of the section, text formatted supported.'),
        ),
        numUncollapsableWidgets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of uncollapsable widgets. For example, when a section contains 5 widgets and the num_uncollapsable_widget are set to be 2, The first 2 widgets will always shown and the last 3 is collapsed as default. Only when collapsable is set to be true, the num_uncollapsable_widget will be taken into account.',
          ),
        ),
        widgets: v.pipe(
          v.array(WidgetMarkupSchema),
          v.description('A section must contain at least 1 widget.'),
        ),
      }),
    ),
    v.description(
      'Sections are separated by a line divider. They contain a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, AddOns have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
    ),
  ),
  v.metadata({ ref: 'Section' }),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const CardSchema = v.pipe(
  v.partial(
    v.object({
      cardActions: v.array(CardActionSchema),
      displayStyle: v.picklist(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE']),
      fixedFooter: FixedFooterSchema,
      header: CardHeaderSchema,
      name: v.pipe(
        v.string(),
        v.description('Name of the card used in CardNavigation.pop_to_card_name.'),
      ),
      peekCardHeader: v.pipe(
        CardHeaderSchema,
        v.description(
          'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards.',
        ),
      ),
      sections: v.array(SectionSchema),
    }),
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const ToolbarSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        color: v.pipe(
          v.string(),
          v.description('Background color of the toolbar in RBG hex representation.'),
        ),
        iconUrl: v.string(),
        name: v.string(),
      }),
    ),
    v.description(
      'The Toolbar markup has been deprecated. The information is now specified in the manifest.',
    ),
  ),
  v.metadata({ ref: 'Toolbar' }),
)

export type Toolbar = v.InferOutput<typeof ToolbarSchema>

export const ContextualAddOnMarkupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cards: v.pipe(
          v.array(CardSchema),
          v.description('A card must contain a header and at least 1 section.'),
        ),
        toolbar: v.pipe(ToolbarSchema, v.description('Deprecated.')),
      }),
    ),
    v.description(
      'The markup for developers to specify the contents of a contextual AddOn. A contextual AddOn is triggered in context of an email. For that email, there can be N items that are associated with the email (e.g. contacts, sales lead, meeting information). Each item is represented as a "card". A card has two views, collapsed and detailed. If there are more than 1 card, the cards are show as a list of collapsed views. The end user can expand into the detailed view for each of those cards. In the detailed view, developers have the freedom to use a variety of "widgets" to construct it. The model here is to restrict (make consistent for end users) the navigation of the N cards but providing developers the freedom to build the detailed view that can best represent their use case/content. Go http://go/aoig-widgets1 to see the mocks. Post v1, we plan to support new AddOn use cases that will require different and separate \'templates\'. For example, a compose triggered AddOn which will support a new set of use cases with different user interaction patterns. As a result, we will likely need a very different template than this one.',
    ),
  ),
  v.metadata({ ref: 'ContextualAddOnMarkup' }),
)

export type ContextualAddOnMarkup = v.InferOutput<typeof ContextualAddOnMarkupSchema>

export const AttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addOnData: v.pipe(
          GoogleChatV1ContextualAddOnMarkupSchema,
          v.description('Revised version of Gmail AddOn attachment approved by API design review.'),
        ),
        appId: v.pipe(
          UserIdSchema,
          v.description(
            'The userId for the bot/app that created this data, to be used for attribution of attachments when the attachment was not created by the message sender.',
          ),
        ),
        attachmentId: v.pipe(
          v.string(),
          v.description('To identify an attachment within repeated in a message'),
        ),
        cardAddOnData: v.pipe(
          AppsDynamiteStorageCardSchema,
          v.description(
            'Card AddOn attachment with the possibility for specifying editable widgets.',
          ),
        ),
        deprecatedAddOnData: v.pipe(
          ContextualAddOnMarkupSchema,
          v.description('Deprecated version of Gmail AddOn attachment.'),
        ),
        slackData: v.pipe(
          AppsDynamiteV1ApiCompatV1AttachmentSchema,
          v.description('Slack attachment.'),
        ),
        slackDataImageUrlHeight: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The height of image url as fetched by fife. This field is asynchronously filled.',
          ),
        ),
      }),
    ),
    v.description('Attachments that follow the message text.'),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const CaribouAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      booleanValue: v.pipe(
        v.boolean(),
        v.description('Tags 1 through 15 are reserved for the most commonly used fields.'),
      ),
      intValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      longValue: v.string(),
      rawByteValue: v.pipe(
        v.string(),
        v.description(
          'Generally, applications should avoid storing raw bytes and instead store structured data as protocol buffer extensions. This both reduces the amount of ad-hoc attribute parsing code as well as eliminates an intermediate copy of the data when deserializing the value. The rawByteValue field is mainly provided for compatibility with attributes stored before the introduction of the Attribute.Value.',
        ),
      ),
      stringValue: v.string(),
    }),
  ),
  v.metadata({ ref: 'CaribouAttributeValue' }),
)

export type CaribouAttributeValue = v.InferOutput<typeof CaribouAttributeValueSchema>

export const AttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute. Required - If a write is attempted with an empty string, the server will return an error.',
          ),
        ),
        value: CaribouAttributeValueSchema,
      }),
    ),
    v.description(
      'An Attribute is a piece of data attached an Item. Attributes are opaque to the Starbox and have no effect on, nor are they effected by, message storage, indexing, or search. ',
    ),
  ),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const MultiKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientAssignedPermId: v.pipe(
          v.string(),
          v.description('A client-assigned string based key.'),
        ),
        serverId: v.pipe(
          v.string(),
          v.description(
            'A server-assigned ID. This ID must be used only by Gmail and is constructed using millesecond ts << 20 + randomness. The ID affects the sort order of the index.',
          ),
        ),
      }),
    ),
    v.description(
      'A union-like type for identifiying an object in storage. MultiKeys contain multiple key fields, each in a separate key space. At least one key field must be set. More than one key field may be set as long as all key values refer to the same object. All objects in storage have unique server_id keys. All MultiKeys returned from storage to storage clients will always have the server_id field set. When creating an object, if a MultiKey without a server_id is supplied to storage, the storage system will auto-assign a server ID to the new object. For all other storage requests (i.e. those not creating new objects), clients may omit server_id (as long as they supply another key). Instead of server ids, clients can specify string based client_assigned_perm_id keys. Mail message drafts are a prime example of these kinds of objects. Each time a user saves a new version of a draft, the storage system needs to create a new object with the updated draft content and needs to delete the object containing the old content. The new object gets a new SERVER_ID but should get the same CLIENT_ASSIGNED_PERM_ID as the now-deleted object containing the old content. Carrying forward the perm ID allows it to be used to consistently refer to the same logical object across revisions. These perm IDs save sync clients from having to deal with changing object IDs. For example, assume there\'s a mail message in storage with SERVER_ID = 123 and CLIENT_ASSIGNED_PERM_ID = "foo". The following are all valid ways of addressing the object using MultiKeys: 1) MultiKey { server_id = 123 } 2) MultiKey { server_id = 123, client_assigned_perm_id = "foo" } 3) MultiKey { client_assigned_perm_id = "foo" } Multikeys are never serialized in the storage. The individual keys are extracted and processed separately. Both the integer ids as well as string ids are indexed for efficient retrieval using the same fields in the backend. See go/tingle-multikeys for more information on background and motivation.',
    ),
  ),
  v.metadata({ ref: 'MultiKey' }),
)

export type MultiKey = v.InferOutput<typeof MultiKeySchema>

export const AttributeRemovedSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ attributeId: v.string(), messageKeys: v.array(MultiKeySchema) })),
    v.description('An attribute was deleted from some (subset of the) messages in this thread.'),
  ),
  v.metadata({ ref: 'AttributeRemoved' }),
)

export type AttributeRemoved = v.InferOutput<typeof AttributeRemovedSchema>

export const AttributeSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributeId: v.string(),
        attributeValue: v.pipe(
          v.string(),
          v.description(
            'The serialized attribute_value as persisted in the storage layer. The application is responsible for deserializing it to an Attribute.Value if appropriate.',
          ),
        ),
        messageKeys: v.array(MultiKeySchema),
      }),
    ),
    v.description('An attribute was added to some (subset of the) messages in this thread.'),
  ),
  v.metadata({ ref: 'AttributeSet' }),
)

export type AttributeSet = v.InferOutput<typeof AttributeSetSchema>

export const AttributesSchema = v.pipe(
  v.partial(v.object({ attribute: v.array(AttributeSchema) })),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const AuditLoggingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logAdminReadActions: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether audit logging is on/off for admin activity read APIs i.e. Get/List DataSources, Get/List SearchApplications etc.',
          ),
        ),
        logDataReadActions: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether audit logging is on/off for data access read APIs i.e. ListItems, GetItem etc.',
          ),
        ),
        logDataWriteActions: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether audit logging is on/off for data access write APIs i.e. IndexItem etc.',
          ),
        ),
        project: v.pipe(
          v.string(),
          v.description(
            'The resource name of the GCP Project to store audit logs. Cloud audit logging will be enabled after project_name has been updated through CustomerService. Format: projects/{project_id}',
          ),
        ),
      }),
    ),
    v.description('Represents the settings for Cloud audit logging'),
  ),
  v.metadata({ ref: 'AuditLoggingSettings' }),
)

export type AuditLoggingSettings = v.InferOutput<typeof AuditLoggingSettingsSchema>

export const EventAnnotationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'EventAnnotation' }),
)

export type EventAnnotation = v.InferOutput<typeof EventAnnotationSchema>

export const ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ filename: v.string() })),
    v.description('An attachment uploaded in Dynamite and its filename.'),
  ),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataAttachmentMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataAttachmentMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A bot sent a message in Dynamite.')),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataBotMessageMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataBotMessageMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A Calendar event message in Dynamite.')),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A message was deleted in Dynamite.')),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataDeleteMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataDeleteMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataEditMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('An edit was made in Dynamite.')),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataEditMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataEditMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataEditMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A Tasks message in Dynamite.')),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataTasksMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataTasksMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ meetingUrl: v.string() })),
    v.description('A Meet initiated in Dynamite and its URL.'),
  ),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadataVideoCallMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadataVideoCallMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachmentMetadata: ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema,
        botMessageMetadata: ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema,
        calendarEventMetadata: ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema,
        deleteMetadata: ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema,
        editMetadata: ChatConserverDynamitePlaceholderMetadataEditMetadataSchema,
        spaceUrl: v.pipe(
          v.string(),
          v.description('The space URL embedded in the localized string.'),
        ),
        tasksMetadata: ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema,
        videoCallMetadata: ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema,
      }),
    ),
    v.description(
      'Metadata used as inputs to the localization that is performed on Dynamite-originated messages that are incompatible with Hangouts clients. See go/localization-of-system-messages for more details.',
    ),
  ),
  v.metadata({ ref: 'ChatConserverDynamitePlaceholderMetadata' }),
)

export type ChatConserverDynamitePlaceholderMetadata = v.InferOutput<
  typeof ChatConserverDynamitePlaceholderMetadataSchema
>

export const GroupLinkSharingModificationEventSchema = v.pipe(
  v.partial(
    v.object({
      newStatus: v.picklist([
        'UNKNOWN_LINK_SHARING_STATUS',
        'LINK_SHARING_ON',
        'LINK_SHARING_OFF',
        'NOT_AVAILABLE',
      ]),
    }),
  ),
  v.metadata({ ref: 'GroupLinkSharingModificationEvent' }),
)

export type GroupLinkSharingModificationEvent = v.InferOutput<
  typeof GroupLinkSharingModificationEventSchema
>

export const StoredParticipantIdSchema = v.pipe(
  v.partial(v.object({ gaiaId: v.string() })),
  v.metadata({ ref: 'StoredParticipantId' }),
)

export type StoredParticipantId = v.InferOutput<typeof StoredParticipantIdSchema>

export const HangoutEventSchema = v.pipe(
  v.partial(
    v.object({
      hangoutDurationSecs: v.string(),
      mediaType: v.picklist(['AUDIO_VIDEO', 'AUDIO_ONLY', 'PUSH_TO_TALK']),
      participantId: v.array(StoredParticipantIdSchema),
      type: v.picklist([
        'START_HANGOUT',
        'JOIN_HANGOUT',
        'LEAVE_HANGOUT',
        'END_HANGOUT',
        'HANGOUT_COMING_SOON',
        'ONGOING_HANGOUT',
      ]),
    }),
  ),
  v.metadata({ ref: 'HangoutEvent' }),
)

export type HangoutEvent = v.InferOutput<typeof HangoutEventSchema>

export const InviteAcceptedEventSchema = v.pipe(
  v.partial(v.object({ participantId: v.array(StoredParticipantIdSchema) })),
  v.metadata({ ref: 'InviteAcceptedEvent' }),
)

export type InviteAcceptedEvent = v.InferOutput<typeof InviteAcceptedEventSchema>

export const MembershipChangeEventSchema = v.pipe(
  v.partial(
    v.object({
      leaveReason: v.pipe(
        v.picklist(['LEAVE_REASON_UNKNOWN', 'FORCE_HISTORY_POLICY_CHANGE', 'USER_INITIATED']),
        v.description('This should only be set when MembershipChange type is LEAVE.'),
      ),
      participantId: v.array(StoredParticipantIdSchema),
      type: v.picklist(['JOIN', 'LEAVE']),
    }),
  ),
  v.metadata({ ref: 'MembershipChangeEvent' }),
)

export type MembershipChangeEvent = v.InferOutput<typeof MembershipChangeEventSchema>

export const OtrChatMessageEventSchema = v.pipe(
  v.partial(
    v.object({
      expirationTimestampUsec: v.string(),
      kansasRowId: v.string(),
      kansasVersionInfo: v.string(),
      messageOtrStatus: v.picklist(['OFF_THE_RECORD', 'ON_THE_RECORD']),
    }),
  ),
  v.metadata({ ref: 'OtrChatMessageEvent' }),
)

export type OtrChatMessageEvent = v.InferOutput<typeof OtrChatMessageEventSchema>

export const OtrModificationEventSchema = v.pipe(
  v.partial(
    v.object({
      newOtrStatus: v.picklist(['OFF_THE_RECORD', 'ON_THE_RECORD']),
      newOtrToggle: v.picklist(['ENABLED', 'DISABLED']),
      oldOtrStatus: v.picklist(['OFF_THE_RECORD', 'ON_THE_RECORD']),
      oldOtrToggle: v.picklist(['ENABLED', 'DISABLED']),
    }),
  ),
  v.metadata({ ref: 'OtrModificationEvent' }),
)

export type OtrModificationEvent = v.InferOutput<typeof OtrModificationEventSchema>

export const RenameEventSchema = v.pipe(
  v.partial(v.object({ newName: v.string(), originalName: v.string() })),
  v.metadata({ ref: 'RenameEvent' }),
)

export type RenameEvent = v.InferOutput<typeof RenameEventSchema>

export const ChatContentExtensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotation: v.pipe(
          v.array(EventAnnotationSchema),
          v.description('Annotations to decorate this event.'),
        ),
        dynamitePlaceholderMetadata: v.pipe(
          ChatConserverDynamitePlaceholderMetadataSchema,
          v.description(
            'This metadata informs how the placeholder string will be localized dynamically in Hangouts. See go/localization-of-system-messages. This is only used as part of REGULAR_CHAT_MESSAGE events.',
          ),
        ),
        eventOtrStatus: v.pipe(
          v.picklist(['OFF_THE_RECORD', 'ON_THE_RECORD']),
          v.description(
            'Is this event OnTR or OffTR? Since some events can be ON_THE_RECORD and have an expiration_timestamp (for example enterprise retention users) we need to store the otr status.',
          ),
        ),
        groupLinkSharingModificationEvent: v.pipe(
          GroupLinkSharingModificationEventSchema,
          v.description('Group-link sharing toggle event.'),
        ),
        hangoutEvent: v.pipe(HangoutEventSchema, v.description('Audio/video Hangout event.')),
        inviteAcceptedEvent: v.pipe(
          InviteAcceptedEventSchema,
          v.description(
            'Invite accepted events. Note: this is only used ephemerally to sync to Gmail. No actual cent is stored in Papyrus.',
          ),
        ),
        membershipChangeEvent: v.pipe(
          MembershipChangeEventSchema,
          v.description('Join/leave events.'),
        ),
        otrChatMessageEvent: v.pipe(
          OtrChatMessageEventSchema,
          v.description('Metadata for off-the-record message.'),
        ),
        otrModificationEvent: OtrModificationEventSchema,
        renameEvent: RenameEventSchema,
      }),
    ),
    v.description('NEXT ID: 12'),
  ),
  v.metadata({ ref: 'ChatContentExtension' }),
)

export type ChatContentExtension = v.InferOutput<typeof ChatContentExtensionSchema>

export const VoicePhoneNumberI18nDataSchema = v.pipe(
  v.partial(
    v.object({
      countryCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The country calling code for this number, as defined by the ITU. For example, this would be 1 for NANPA countries, and 33 for France (for more info see i18n.phonenumbers.PhoneNumber.country_code).',
        ),
      ),
      internationalNumber: v.pipe(
        v.string(),
        v.description('Display number formatted using the INTERNATIONAL format.'),
      ),
      isValid: v.pipe(
        v.boolean(),
        v.description(
          "When present, indicates the number is valid according to the libphonenumber's isValidNumber API (see https://code.google.com/p/libphonenumber/).",
        ),
      ),
      nationalNumber: v.pipe(
        v.string(),
        v.description('Display number formatted using the NATIONAL format.'),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'A region (country, territory, continent, etc), as defined by Unicode\'s "CLDR", itself based on ISO 3166 (UN country codes). For details, see https://www.corp.google.com/~engdocs/java/com/google/i18n/identifiers/RegionCode.html',
        ),
      ),
      validationResult: v.pipe(
        v.picklist([
          'UNKNOWN',
          'IS_POSSIBLE',
          'INVALID_COUNTRY_CODE',
          'TOO_SHORT',
          'TOO_LONG',
          'IS_POSSIBLE_LOCAL_ONLY',
          'INVALID_LENGTH',
        ]),
        v.description(
          'When set to a non-default value, indicates the validation reason that is set when phone number is invalid (is_valid is false).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VoicePhoneNumberI18nData' }),
)

export type VoicePhoneNumberI18nData = v.InferOutput<typeof VoicePhoneNumberI18nDataSchema>

export const VoicePhoneNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        e164: v.pipe(
          v.string(),
          v.description(
            'E.164 formatted full phone number with leading +. This field also represents encoded form of short telephone numbers in E.164 format. e.g. "911" is encoded as "+1911".',
          ),
        ),
        i18nData: v.pipe(
          VoicePhoneNumberI18nDataSchema,
          v.description('Additional data that could be added using the libphonenumber API.'),
        ),
      }),
    ),
    v.description(
      'Represents both long and short phone number that can be called or texted. Short telephone numbers are used to reach local services. Short numbers and their purpose differ from country to country. These numbers in US are in the form of N11 which is a three-digit abbreviated dialing telephone number.',
    ),
  ),
  v.metadata({ ref: 'VoicePhoneNumber' }),
)

export type VoicePhoneNumber = v.InferOutput<typeof VoicePhoneNumberSchema>

export const DeliveryMediumSchema = v.pipe(
  v.partial(
    v.object({
      mediumType: v.pipe(
        v.picklist(['UNKNOWN_MEDIUM', 'BABEL_MEDIUM', 'GOOGLE_VOICE_MEDIUM', 'LOCAL_SMS_MEDIUM']),
        v.description(
          'Describes the medium the cent was sent/received. For example, if I receive an SMS via GV, the medium_type will be GV.',
        ),
      ),
      selfPhone: v.pipe(
        VoicePhoneNumberSchema,
        v.description(
          'In the case of multiple GV/native numbers, this defines the exact number to send from. It is used to differentiate mediums that have the same type, but different addresses (e.g. two android phones).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DeliveryMedium' }),
)

export type DeliveryMedium = v.InferOutput<typeof DeliveryMediumSchema>

export const PackagingServiceClientSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidPackageName: v.pipe(
          v.string(),
          v.description("Android app's package name to generate the deep-link URI."),
        ),
        iosAppStoreId: v.pipe(
          v.string(),
          v.description(
            "iOS app's App Store ID to generate the App Store URL when app is not installed on device.",
          ),
        ),
        iosBundleId: v.pipe(
          v.string(),
          v.description("iOS app's bundle ID to generate the deep-link URI."),
        ),
        type: v.pipe(
          v.picklist(['ANDROID', 'IOS']),
          v.description('Type of Google API Console client.'),
        ),
      }),
    ),
    v.description(
      'Developers register a client in Google API Console to get the deep-linking feature on Google+ posts or frames about their apps. The client data is stored in this proto.',
    ),
  ),
  v.metadata({ ref: 'PackagingServiceClient' }),
)

export type PackagingServiceClient = v.InferOutput<typeof PackagingServiceClientSchema>

export const DeepLinkDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appId: v.pipe(
          v.string(),
          v.description('Application ID (or project ID) from Google API Console.'),
        ),
        client: v.pipe(
          v.array(PackagingServiceClientSchema),
          v.description(
            'The data for a Google API Console client is entered by a developer during client registration and is stored in PackagingService.',
          ),
        ),
        deepLinkId: v.pipe(
          v.string(),
          v.description(
            'The ID for non-URL content. Embeds may either have no analogous web presence or prefer a native mobile experience if supported. In the case of no web presence, instead of setting the "url" field of an embed, such developers will set this field and other content fields, e.g. thumbnail, title, description. If set, this field is used to construct the deep-link URI. Note that the native experience is preferred over the web link and the web link is used as a fallback.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Analogous web presence. Used as desktop fallback or when no native link data is present.',
          ),
        ),
      }),
    ),
    v.description(
      "Deep-linking data is used to construct a deep-link URI for an activity or frame's embed, such that on click, the user is taken to the right place in a mobile app. If the app is not installed, the user is taken to the app store. If not on mobile, an analogous web uri is used.",
    ),
  ),
  v.metadata({ ref: 'DeepLinkData' }),
)

export type DeepLinkData = v.InferOutput<typeof DeepLinkDataSchema>

export const ProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationBlob: v.pipe(
          v.string(),
          v.description('Annotation blob from Annotation Service.'),
        ),
        canonicalUrl: v.pipe(
          v.string(),
          v.description(
            'Canonical url of the retrieved_url, if one was resolved during retrieval, for example, if a rel="canonical" link tag was provided in the retrieved web page.',
          ),
        ),
        inputUrl: v.pipe(
          v.string(),
          v.description(
            'The url originally passed in the PRS request, which should be used to re-discover the content. Note that this URL may be a forwarding service or link shortener (bit.ly), so it should not be assumed to be canonical, but should be used for navigation back to the original source of the itemscope.',
          ),
        ),
        itemtype: v.pipe(
          v.array(v.string()),
          v.description(
            'Contains exact types as parsed, whether or not we recognized that type at parse time. If an itemscope is created by merging SchemaOrg markup and open graph markup then the first itemtype would be schemaorg type, the second would be open graph and so on. example: http://schema.org/VideoObject, og:video.movie Plain text; usually a URL',
          ),
        ),
        retrievedTimestampMsec: v.pipe(
          v.string(),
          v.description('The server retrieved timestamp (in msec).'),
        ),
        retrievedUrl: v.pipe(
          v.string(),
          v.description(
            'The final URL that was the actual source of the itemscope, after any redirects.',
          ),
        ),
      }),
    ),
    v.description(
      'This field records where the ItemScope was retrieved, if it was created via a web fetch.',
    ),
  ),
  v.metadata({ ref: 'Provenance' }),
)

export type Provenance = v.InferOutput<typeof ProvenanceSchema>

export const TransientDataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Transient generic data that will not be saved on the server.'),
  ),
  v.metadata({ ref: 'TransientData' }),
)

export type TransientData = v.InferOutput<typeof TransientDataSchema>

export const EmbedClientItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canonicalId: v.pipe(
          v.string(),
          v.description(
            'The canonical ID of the embed. If absent, the canonical ID is equal to the ID; if present, then the canonical ID represents an "equivalence class" of embeds which really refer to the same object. (For example, the URLs http://www.foo.com/ and http://foo.com/ refer to the same object) This field may be updated periodically by background processes.',
          ),
        ),
        deepLinkData: v.pipe(
          DeepLinkDataSchema,
          v.description(
            "Deep-linking data to take the user to the right place in a mobile app. This is only used for preview and attribution. Links that are specific to a given embed type should live on that specific embed's proto by using Link. See http://goto.google.com/mariana-design.",
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'The ID of the embed. This corresponds to the schema.org ID, as represented in the ItemScope.id field.',
          ),
        ),
        provenance: v.pipe(
          ProvenanceSchema,
          v.description(
            "The provenance of the embed, populated when the embed originated from a web fetch. The provenance captures information about the web page the embed had originated, like the URL that was retrieved and the retrieved URL's canonical form. This is useful in the case where the URL shared by the URL redirects (e.g., in the case of a shortened URL).",
          ),
        ),
        renderId: v.pipe(
          v.string(),
          v.description(
            'The ID used to identify the embed during rendering. This field will match ID, if set, otherwise it will be the ID of the parent activity. This field is only populated on the server for client use and is not persisted to storage.',
          ),
        ),
        signature: v.pipe(
          v.string(),
          v.description('Signature of the embed, used for verification.'),
        ),
        transientData: v.pipe(
          TransientDataSchema,
          v.description('Transient generic data that will not be saved on the server.'),
        ),
        type: v.pipe(
          v.array(
            v.picklist([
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
            ]),
          ),
          v.description(
            'The first value in `type` determines which extension field will be set. When creating an EmbedClientItem, you only need to set the first (primary) type in this field. When the server receives the item, it will populate the full type list using the parent annotations in the ItemType enum.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents an embedded object in an update. This is a wrapper class that can contain a single specific item proto in an extension field. Think of it as a base class like `Message` in Java. Each item proto must declare that it extends this proto: message ExampleObject { option (item_type) = EXAMPLE_OBJECT; extend EmbedClientItem { optional ExampleObject example_object = ; } } See go/es-embeds for details.',
    ),
  ),
  v.metadata({ ref: 'EmbedClientItem' }),
)

export type EmbedClientItem = v.InferOutput<typeof EmbedClientItemSchema>

export const SocialCommonAttachmentAttachmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        embedItem: v.pipe(
          EmbedClientItemSchema,
          v.description('An embed represents an external entity. See go/es-embeds.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'An id to uniquely identify an attachment when several attachments are in a collection.',
          ),
        ),
      }),
    ),
    v.description(
      'An Attachment represents a linked entity associated with a piece of social content. This may be a 1st-party or 3rd-party entity. In the Papyrus context, an Attachment is part of a Cent, and sits alongside the main content of the cent, which is represented as a sequence of Segments. Right now an Attachment is just a wrapper around an Embed, but we provide the extra layer of abstraction since, as Embeds move to separate storage in Briefcase, we may want to add additional fields that are not part of the Embed proper, but that (for example) relate to the usage of the linked content within the particular post/cent.',
    ),
  ),
  v.metadata({ ref: 'SocialCommonAttachmentAttachment' }),
)

export type SocialCommonAttachmentAttachment = v.InferOutput<
  typeof SocialCommonAttachmentAttachmentSchema
>

export const FormattingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bold: v.boolean(),
        highlight: v.pipe(
          v.boolean(),
          v.description(
            'This indicates that the segment should be rendered as highlighted or visually emphasized.',
          ),
        ),
        italics: v.boolean(),
        strikethrough: v.boolean(),
        style: v.pipe(
          v.picklist(['UNKNOWN_STYLE', 'HEADING_1', 'HEADING_2', 'HEADING_3', 'HEADING_4']),
          v.description(
            'If set, this indicates that the segment should be rendered with the specified style. The absence of an explicit style represents "no style", i.e. the segment can be rendered with the default style chosen by the application.',
          ),
        ),
        underline: v.boolean(),
      }),
    ),
    v.description('Formatting information for a segment.'),
  ),
  v.metadata({ ref: 'Formatting' }),
)

export type Formatting = v.InferOutput<typeof FormattingSchema>

export const HashtagDataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ searchText: v.string() })),
    v.description(
      'Hashtag metadata, for HASHTAG segments. For a hashtag, the "text" field should contain the display text, and the search_text field should represent the topic being referenced, without the hash symbol; for example, we might have: text = "#Google" hashtag_data.search_text = "Google" Another example: text = "#pikachu" hashtag_data.search_text = "Pokemon" Both strings should be considered part of the searchable text. In go/sbe, both are indexed and searchable.',
    ),
  ),
  v.metadata({ ref: 'HashtagData' }),
)

export type HashtagData = v.InferOutput<typeof HashtagDataSchema>

export const LinkDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachment: v.pipe(
          SocialCommonAttachmentAttachmentSchema,
          v.description(
            'An Attachment represents the structured entity to which we are linking. It contains an Embed (apps/tacotown/proto/embeds/embed_client.proto) with fields specific to the appropriate type of linked entity. For example, if we are linking to a photo album, the Embed may include the album ID and gaia ID of the creator. Clients that understand the Embed type within the Attachment may construct and/or decorate their link appropriately e.g. to make use of type-specific functionality or first-party integrations. The link_target and (if appropriate) display_url fields must still be set even when an Attachment is present, so that clients who do not know how to interpret the Attachment can fall back to those fields, and render the Segment as an ordinary web link. N.B. Even when an Attachment is present, the intention of a "LINK" Segment is for the Segment to be presented inline with the rest of the text of a post or comment, with a clickable link or other UI suitable for inlining (though the client may modify the UI based on Attachment data, e.g. to add appropriate hovers, icons, etc.). When an entity is intended to be rendered separately from the main body of the post/comment, a separate Attachment proto can be added outside the set of Segments. N.B. Within the Attachment, fields of EmbedClientItem have their own visibility annotations, which should be enforced separately from Segment visibility annotations. See: apps/tacotown/proto/embeds/embed_annotations.proto',
          ),
        ),
        attachmentRenderHint: v.pipe(
          v.picklist([
            'ATTACHMENT_RENDER_HINT_UNKNOWN',
            'ATTACHMENT_RENDER_HINT_AFTER',
            'ATTACHMENT_RENDER_HINT_INTERLEAVED',
          ]),
          v.description(
            'The hint to use when rendering the associated attachment. Ignored if there is no associated attachment.',
          ),
        ),
        displayUrl: v.pipe(
          v.string(),
          v.description(
            "If we wish to show the user a different (e.g. shortened) version of the URL for display purposes, then that version should be set here. If this field isn't set, link_target will be used for both purposes.",
          ),
        ),
        linkTarget: v.pipe(
          v.string(),
          v.description(
            'link_target is the URL to navigate to when clicked. This could be the original URL, or a URL signed by the GWS URL signing service.',
          ),
        ),
        linkType: v.pipe(
          v.picklist(['UNKNOWN_LINK_TYPE', 'SELF_LINK']),
          v.description(
            'LinkType is an optional field that provides additional information regarding link target. For example, link type can be identified as the SELF_LINK when the request was executed from the same link as the link target.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Title is an optional field that provides a short string that describes the link or its destination. User interfaces often use title as a tooltip or for accessibility purposes. However, they are of course free to present this data in any form. This field is plain text.',
          ),
        ),
      }),
    ),
    v.description(
      'Link metadata, for LINK segments. Anchor text should be stored in the "text" field of the Segment, which can also serve as a fallback.',
    ),
  ),
  v.metadata({ ref: 'LinkData' }),
)

export type LinkData = v.InferOutput<typeof LinkDataSchema>

export const CapTokenHolderProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokenHmacSha1Prefix: v.pipe(
          v.string(),
          v.description(
            "The hash of the corresponding capability token. The value is defined to be identical to the one in acl.proto's CapTokenMetadata: 10-byte prefix of HMAC-SHA1 of the token. The HMAC key is the following fixed (non-secret) 512-bit value: 79b1c8f4 82baf523 b8a9ab4a e960f438 c45be041 11f1f222 e8a3f64d aeb05e3d c3576acc ec649194 aede422c 4e48e0d1 ff21234a a6ed6b49 a7fa592e efd7bba3",
          ),
        ),
      }),
    ),
    v.description(
      'Represents a principal which possesses a particular secret string whose cryptographic hash is specified here. CapTokens ("Capability Tokens") are used in ACLProto. It\'s expected that ACLs with CapTokenHolders will strongly enforce them by Keystore-wrapping crypto keys for the corresponding CapTokens.',
    ),
  ),
  v.metadata({ ref: 'CapTokenHolderProto' }),
)

export type CapTokenHolderProto = v.InferOutput<typeof CapTokenHolderProtoSchema>

export const ChatProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chatId: v.pipe(
          v.string(),
          v.description(
            'Chat IDs consist of alphanumeric characters and colons. Currently required.',
          ),
        ),
        memberType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The type of Chat members to consider, e.g. "all members" vs. "invitee" These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See chat.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with chat. Currently required.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the invitees or other users associated with a Babel Chat (see http://goto/babel). Corresponds to GroupType CHAT in //social/graph/storage/proto/data.proto.',
    ),
  ),
  v.metadata({ ref: 'ChatProto' }),
)

export type ChatProto = v.InferOutput<typeof ChatProtoSchema>

export const CircleProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        circleId: v.pipe(
          v.string(),
          v.description(
            "Circle ID is unique only relative to the owner's Gaia ID. Currently required.",
          ),
        ),
        ownerGaiaId: v.pipe(
          v.string(),
          v.description('The owner of the circle. Currently required.'),
        ),
        requiredConsistencyTimestampUsec: v.pipe(
          v.string(),
          v.description(
            'If present, then tests for membership in this circle must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this circle supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a Google+ Circle. Currently (12/2011), a Circle is identical to the ContactGroup with matching parameters, but Circle must only be used for true Circles and not other Focus groups, and should be preferred over ContactGroup where applicable. Soon it may become more efficient to check membership in a Circle than in a ContactGroup (see http://go/superglue). Support for this principal type is currently (12/2011) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
    ),
  ),
  v.metadata({ ref: 'CircleProto' }),
)

export type CircleProto = v.InferOutput<typeof CircleProtoSchema>

export const CloudPrincipalProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Format: "{identity-pool}:{subject}#" Details: go/cloud-principal-identifiers',
          ),
        ),
      }),
    ),
    v.description('Principal associated with a Cloud Principal representing third party user.'),
  ),
  v.metadata({ ref: 'CloudPrincipalProto' }),
)

export type CloudPrincipalProto = v.InferOutput<typeof CloudPrincipalProtoSchema>

export const ContactGroupProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupId: v.pipe(
          v.string(),
          v.description("Group ID is unique only relative to the owner's Gaia ID."),
        ),
        ownerGaiaId: v.string(),
        requiredConsistencyTimestampUsec: v.pipe(
          v.string(),
          v.description(
            'If present, then tests for membership in this ContactGroup must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this group supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
          ),
        ),
      }),
    ),
    v.description(
      'A group of contacts for a given user, as described in http://cs/p#google3/focus/backend/proto/backend.proto Historically (and in still-existing ACLs), this was used to represent Google+ circles as well as contact groups, but this use is now deprecated. New code should use the CIRCLE principal type to represent Google+ circles.',
    ),
  ),
  v.metadata({ ref: 'ContactGroupProto' }),
)

export type ContactGroupProto = v.InferOutput<typeof ContactGroupProtoSchema>

export const EmailOwnerProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ email: v.string() })),
    v.description(
      'Represents a verified owner of the given email address. Note that a single address may have many owners, and a single user may own many addresses. (All lower-case, in display form -- see com.google.gaia.client.GaiaEmail)',
    ),
  ),
  v.metadata({ ref: 'EmailOwnerProto' }),
)

export type EmailOwnerProto = v.InferOutput<typeof EmailOwnerProtoSchema>

export const EventProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventId: v.pipe(
          v.string(),
          v.description(
            'Event IDs consist of alphanumeric characters and colons. Currently required.',
          ),
        ),
        memberType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The type of Event members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See event.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with event. Currently required.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the invitees or other users associated with a Google+ Event (see http://goto/events-backend-design).',
    ),
  ),
  v.metadata({ ref: 'EventProto' }),
)

export type EventProto = v.InferOutput<typeof EventProtoSchema>

export const GaiaGroupProtoSchema = v.pipe(
  v.partial(v.object({ groupId: v.string() })),
  v.metadata({ ref: 'GaiaGroupProto' }),
)

export type GaiaGroupProto = v.InferOutput<typeof GaiaGroupProtoSchema>

export const GaiaUserProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ userId: v.string() })),
    v.description(
      'A Gaia account, which may represent a user, device, service account, etc. For prod (@prod.google.com) accounts, use MdbUserProto instead.',
    ),
  ),
  v.metadata({ ref: 'GaiaUserProto' }),
)

export type GaiaUserProto = v.InferOutput<typeof GaiaUserProtoSchema>

export const HostProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hostName: v.pipe(v.string(), v.description('Lower-case, fully qualified hostname.')),
        hostOwner: v.pipe(
          v.string(),
          v.description(
            "If present, then any checks that compare this Principal to LOAS peer info must confirm the peer's machine owner is equal to 'host_owner'. If absent, then any peer machine owner is acceptable.",
          ),
        ),
      }),
    ),
    v.description(
      'Represents a single host. Optionally, the MDB owner of the host can be specified.',
    ),
  ),
  v.metadata({ ref: 'HostProto' }),
)

export type HostProto = v.InferOutput<typeof HostProtoSchema>

export const LdapGroupProtoSchema = v.pipe(
  v.partial(v.object({ groupName: v.string() })),
  v.metadata({ ref: 'LdapGroupProto' }),
)

export type LdapGroupProto = v.InferOutput<typeof LdapGroupProtoSchema>

export const LdapUserProtoSchema = v.pipe(
  v.partial(v.object({ userName: v.string() })),
  v.metadata({ ref: 'LdapUserProto' }),
)

export type LdapUserProto = v.InferOutput<typeof LdapUserProtoSchema>

export const MdbGroupProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ groupName: v.string() })),
    v.description(
      'An entity from the MDB namespace that is to be interpreted as a group. If using this for authorization, you should do an exact match of the peer role against group_name or any of the names in the Chubby expansion of the MDB group named group_name.',
    ),
  ),
  v.metadata({ ref: 'MdbGroupProto' }),
)

export type MdbGroupProto = v.InferOutput<typeof MdbGroupProtoSchema>

export const MdbUserProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gaiaId: v.pipe(
          v.string(),
          v.description(
            'Do not set this field. Contact credentials-eng@ if you believe you absolutely need to use it. This is the @prod.google.com Gaia ID that corresponds to the MDB user, see go/authn-merge for details. This field may always be safely ignored when performing an authorization check.',
          ),
        ),
        userName: v.string(),
      }),
    ),
    v.description(
      'An entity from the MDB namespace that is to be interpreted as a user. If using this for authorization, you should only do an exact match on the peer role against user_name.',
    ),
  ),
  v.metadata({ ref: 'MdbUserProto' }),
)

export type MdbUserProto = v.InferOutput<typeof MdbUserProtoSchema>

export const OAuthConsumerProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ domain: v.string() })),
    v.description(
      "Represents an OAuth consumer, a/k/a AuthSub target. These principals are identified by domain name (e.g., example.com). Historically, Dasher domain GAIA group IDs have been used instead, but that doesn't work: http://go/tricky-gaia-ids",
    ),
  ),
  v.metadata({ ref: 'OAuthConsumerProto' }),
)

export type OAuthConsumerProto = v.InferOutput<typeof OAuthConsumerProtoSchema>

export const PostiniUserProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ postiniUserId: v.string() })),
    v.description(
      'See http://s/?fileprint=//depot/google3/security/authentication/postini/auth_token.proto',
    ),
  ),
  v.metadata({ ref: 'PostiniUserProto' }),
)

export type PostiniUserProto = v.InferOutput<typeof PostiniUserProtoSchema>

export const RbacRoleProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.string(),
        objectId: v.string(),
        rbacNamespace: v.pipe(v.string(), v.description('DEPRECATED as of 01.11.2019')),
        rbacRoleName: v.pipe(
          v.string(),
          v.description(
            'Format: "role/z?" - "role" is the Sphinx globally unique name of the Sphinx role that provisions the RBAC role. - "/z?" suffix indicates which Zanzibar environment stores the role membership data ("/zd": dev, "/zs": staging, "/zp": prod, "/zt": local test instance). Example: "mysystem_myrole/zp"',
          ),
        ),
      }),
    ),
    v.description(
      'Principal associated with a given RBAC role. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
    ),
  ),
  v.metadata({ ref: 'RbacRoleProto' }),
)

export type RbacRoleProto = v.InferOutput<typeof RbacRoleProtoSchema>

export const RbacSubjectProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        username: v.pipe(
          v.string(),
          v.description('Format "username" without "@domain", e.g., "bogdand".'),
        ),
      }),
    ),
    v.description(
      'Principal associated with a given RBAC subject. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
    ),
  ),
  v.metadata({ ref: 'RbacSubjectProto' }),
)

export type RbacSubjectProto = v.InferOutput<typeof RbacSubjectProtoSchema>

export const ResourceRoleProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationId: v.string(),
        objectId: v.string(),
        objectPart: v.string(),
        roleId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    ),
    v.description(
      "A type of sharing target that points to some resource's ACL. Used to refer to the set of Principals that have the given privilege ('role_id') for the given resource ('application_id', 'object_id', 'object_part'). The meaning of 'role_id' is interpreted only by implementations of AclRpcService and is usually dependent on 'application_id' All fields except object_part are required. If present, object_part must be non-empty.",
    ),
  ),
  v.metadata({ ref: 'ResourceRoleProto' }),
)

export type ResourceRoleProto = v.InferOutput<typeof ResourceRoleProtoSchema>

export const SigningKeyPossessorProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        keymasterKeyType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('This value must be from the KeyMetadata.Type enum in keymaster.proto.'),
        ),
        serializedVerificationKey: v.pipe(
          v.string(),
          v.description('The actual verification key bytes corresponding to the above type.'),
        ),
        serializedVerificationKeyset: v.pipe(
          v.string(),
          v.description(
            'The binary serialized Keymaster SerializedReader of a public keyset. The keyset must contain exactly one key. N.B.: If this field is populated, serialized_verification_key should be set to the empty string and keymaster_key_type should be set to zero.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a principal who possesses a signing key corresponding to the verification key or keyset described here.',
    ),
  ),
  v.metadata({ ref: 'SigningKeyPossessorProto' }),
)

export type SigningKeyPossessorProto = v.InferOutput<typeof SigningKeyPossessorProtoSchema>

export const SimpleSecretLabelProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        capabilityId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "***DEPRECATED (3-Oct-2011) *** This field should be deleted when code stops using CAP_TOKEN labels. Used when type = CAP_TOKEN. When a CAP_TOKEN label appears in a SimpleSecretHolder Principal, |capability_id| must be filled in to identify one of the capabilities on the ACL. When a CAP_TOKEN label appears in a SimpleSecret Authenticator, it is NOT necessary to fill in |capability_id| -- ACL Service will find the ID by searching all capabilities on the ACL for one associated with the token given by the SimpleSecret's secret data. If |capability_id| is specified, though, then the Authenticator will only be accepted if it actually matches that particular token ID.",
          ),
        ),
        genericLabel: v.pipe(v.string(), v.description('Used when type = GENERIC_SECRET')),
        inviteId: v.pipe(v.string(), v.description('Used when type == INVITE.')),
        type: v.pipe(
          v.picklist(['INVALID', 'AUTH_KEY', 'INVITE', 'GENERIC_SECRET', 'CAP_TOKEN', 'REKE']),
          v.description('This is optional because required enums cannot be extended.'),
        ),
      }),
    ),
    v.description(
      'SimpleSecretProto (in authenticator.proto) and SimpleSecretHolderProto (below) share the notion of a "label", which identifies a particular secret without (hopefully) revealing the secret. Note that a SimpleSecretLabel only disambiguates between secrets used to get access to some particular object. Two different secrets that apply to two different objects could have the same label. For example, in the common sharing model, each object has no more than one "auth key". Therefore, the label for an auth key simply has type = AUTH_KEY with no additional information. In theory, we could add some sort of resource ID to SimpleSecretLabel to make it more explicit. However, in practice, this is never really needed. A SimpleSecret for one object is never used to authorize a request on some other object, so there is no ambiguity. Also, since SimpleSecrets must obviously be unguessable, there is no risk that a SimpleSecret intended for one object will accidentally grant access to another.',
    ),
  ),
  v.metadata({ ref: 'SimpleSecretLabelProto' }),
)

export type SimpleSecretLabelProto = v.InferOutput<typeof SimpleSecretLabelProtoSchema>

export const SimpleSecretHolderProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(
          SimpleSecretLabelProtoSchema,
          v.description(
            'A descriptive label to help identify a relevant ACL entry or otherwise disambiguate this instance.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a principal which possesses a particular, presumably secret, string. Useful for things like "auth keys," used for anonymous sharing. Since representing this principal with the actual secret included reveals the secret, it\'s best if the requisite condition is enforced in some other way, for example via Keystore wrapping attributes (Keystore will unwrap only if the specified secret, aka "attribute", is presented). All that\'s stored here is an identifying label.',
    ),
  ),
  v.metadata({ ref: 'SimpleSecretHolderProto' }),
)

export type SimpleSecretHolderProto = v.InferOutput<typeof SimpleSecretHolderProtoSchema>

export const SocialGraphNodeProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sgnDomain: v.pipe(
          v.string(),
          v.description(
            "The fields from ccc/socialgraph/socialgraphnode.proto:SgnNode that uniquely identify a social graph node. The 'ident' field is not included here because its value can be changed.",
          ),
        ),
        sgnPk: v.string(),
      }),
    ),
    v.description(
      'Represents a user pseudonym. Pseudonyms are linked accounts on Google and third-party services (e.g. YouTube or Twitter) and are described by a Social Graph Node.',
    ),
  ),
  v.metadata({ ref: 'SocialGraphNodeProto' }),
)

export type SocialGraphNodeProto = v.InferOutput<typeof SocialGraphNodeProtoSchema>

export const SquareProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memberType: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The type of Square members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See square.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with square. Currently required.',
          ),
        ),
        squareId: v.pipe(v.string(), v.description('Currently required.')),
      }),
    ),
    v.description(
      'Represents the set of members (of a given type) in a Google+ Square (see http://go/squares). A Square with default member_type is currently (1/2012) identical to the GaiaGroup with the same ID, but that is expected to change soon (see http://go/superglue). Support for this principal type is currently (1/2012) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
    ),
  ),
  v.metadata({ ref: 'SquareProto' }),
)

export type SquareProto = v.InferOutput<typeof SquareProtoSchema>

export const YoutubeUserProtoSchema = v.pipe(
  v.partial(v.object({ youtubeUserId: v.string() })),
  v.metadata({ ref: 'YoutubeUserProto' }),
)

export type YoutubeUserProto = v.InferOutput<typeof YoutubeUserProtoSchema>

export const ZwiebackSessionProtoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ zwiebackSessionId: v.string() })),
    v.description(
      'See go/zwieback. New uses of Zwieback sessions must be approved via go/zwieback-request.',
    ),
  ),
  v.metadata({ ref: 'ZwiebackSessionProto' }),
)

export type ZwiebackSessionProto = v.InferOutput<typeof ZwiebackSessionProtoSchema>

export const PrincipalProtoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allAuthenticatedUsers: v.pipe(
          AllAuthenticatedUsersProtoSchema,
          v.description('scope = ALL_AUTHENTICATED_USERS'),
        ),
        capTokenHolder: v.pipe(
          CapTokenHolderProtoSchema,
          v.description('scope = CAP_TOKEN_HOLDER'),
        ),
        chat: v.pipe(ChatProtoSchema, v.description('scope = CHAT')),
        circle: v.pipe(CircleProtoSchema, v.description('scope = CIRCLE')),
        cloudPrincipal: v.pipe(CloudPrincipalProtoSchema, v.description('scope = CLOUD_PRINCIPAL')),
        contactGroup: v.pipe(ContactGroupProtoSchema, v.description('scope = CONTACT_GROUP')),
        emailOwner: v.pipe(EmailOwnerProtoSchema, v.description('scope = EMAIL_OWNER')),
        event: v.pipe(EventProtoSchema, v.description('scope = EVENT')),
        gaiaGroup: v.pipe(GaiaGroupProtoSchema, v.description('scope = GAIA_GROUP')),
        gaiaUser: v.pipe(GaiaUserProtoSchema, v.description('scope = GAIA_USER')),
        host: v.pipe(HostProtoSchema, v.description('scope = HOST')),
        ldapGroup: v.pipe(LdapGroupProtoSchema, v.description('scope = LDAP_GROUP')),
        ldapUser: v.pipe(LdapUserProtoSchema, v.description('scope = LDAP_USER')),
        mdbGroup: v.pipe(MdbGroupProtoSchema, v.description('scope = MDB_GROUP')),
        mdbUser: v.pipe(MdbUserProtoSchema, v.description('scope = MDB_USER')),
        oauthConsumer: v.pipe(OAuthConsumerProtoSchema, v.description('scope = OAUTH_CONSUMER;')),
        postiniUser: v.pipe(PostiniUserProtoSchema, v.description('scope = POSTINI_USER')),
        rbacRole: v.pipe(RbacRoleProtoSchema, v.description('scope = RBAC_ROLE')),
        rbacSubject: v.pipe(RbacSubjectProtoSchema, v.description('scope = RBAC_SUBJECT')),
        resourceRole: v.pipe(ResourceRoleProtoSchema, v.description('scope = RESOURCE_ROLE')),
        scope: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'This is only optional because required enums cannot be extended. Currently required.',
          ),
        ),
        signingKeyPossessor: v.pipe(
          SigningKeyPossessorProtoSchema,
          v.description('scope = SIGNING_KEY_POSSESSOR'),
        ),
        simpleSecretHolder: v.pipe(
          SimpleSecretHolderProtoSchema,
          v.description('scope = SIMPLE_SECRET_HOLDER'),
        ),
        socialGraphNode: v.pipe(
          SocialGraphNodeProtoSchema,
          v.description('scope = SOCIAL_GRAPH_NODE'),
        ),
        square: v.pipe(SquareProtoSchema, v.description('scope = SQUARE')),
        youtubeUser: v.pipe(YoutubeUserProtoSchema, v.description('scope = YOUTUBE_USER')),
        zwiebackSession: v.pipe(
          ZwiebackSessionProtoSchema,
          v.description('scope = ZWIEBACK_SESSION'),
        ),
      }),
    ),
    v.description(
      'A Principal represents something to which permissions are assigned, often but not always a user or group of some kind. It is most appropriate for use in ACLs and authorization checks. Callers should prefer to use the wrapper classes in google3/security/credentials/public/principal.h google3/java/com/google/security/credentials/Principal.java google3/security/credentials/go/principal.go unless direct proto access is essential. If you update this protocol buffer, please update the wrapper classes as well. LINT.IfChange',
    ),
  ),
  v.metadata({ ref: 'PrincipalProto' }),
)

export type PrincipalProto = v.InferOutput<typeof PrincipalProtoSchema>

export const UserMentionDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.string(),
        user: v.pipe(
          PrincipalProtoSchema,
          v.description(
            'If the principal is backed by a gaia id, DO NOT use this field. Use user_gaia_id/user_id fields instead.',
          ),
        ),
        userGaiaId: v.pipe(v.string(), v.description('An unobfuscated gaia ID:')),
        userId: v.pipe(v.string(), v.description('An obfuscated gaia ID:')),
      }),
    ),
    v.description(
      'Person metadata, for USER_MENTION segments. Should always contain at least one of user_gaia_id, user_id, email or user. The exact set of populated fields may differ depending on the context and the level in the serving stack; for example, emails will be elided on the viewing path. But as a general rule, a proto having any one of the four is valid, subject to the standard constraints of the applied annotations -- that is, communication between servers and clients will ignore jspb.ignore fields, and communication between servers and other servers (or between servers and storage) will ignore client_only fields. For more on the annotations, see the comments in social/common/segment_annotations.proto',
    ),
  ),
  v.metadata({ ref: 'UserMentionData' }),
)

export type UserMentionData = v.InferOutput<typeof UserMentionDataSchema>

export const SegmentSchema = v.pipe(
  v.partial(
    v.object({
      formatting: v.pipe(
        FormattingSchema,
        v.description(
          'Formatting to be applied when rendering the Segment. For all segment types, this is the standard way of representing that the Segment should be rendered in bold, italics, etc.',
        ),
      ),
      hashtagData: v.pipe(HashtagDataSchema, v.description('For HASHTAG type:')),
      linkData: v.pipe(
        LinkDataSchema,
        v.description(
          'Type-specific metadata. At most one of these should be populated, and the one that is populated should correspond to the type of the Segment. For LINK type:',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Text content of the Segment. As a general rule, this field should contain the actual text that should be rendered in the UI. Thus, for a hashtag, it should be "#Foo", and for a link, it should be the display text. Clients that do not understand a particular segment type may use this text, along with the Formatting info below, as a fallback for display. The field is not required -- if all relevant information is carried in other metadata fields and there is no need for a fallback, or it is not practical for a fallback to be provided for any other reason, the field may be left blank. A standard example would be a user reference being transmitted between server layers, where a gaia-ID representation may be sufficient and there is no need for a textual fallback. In such a case, it would be valid and useful - though not required - for servers to compute and populate a fallback on the serving path.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TEXT', 'LINE_BREAK', 'LINK', 'USER_MENTION', 'ALL_USER_MENTION', 'HASHTAG']),
        v.description('Type of Segment.'),
      ),
      userMentionData: v.pipe(UserMentionDataSchema, v.description('For USER_MENTION type:')),
    }),
  ),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const ChatConserverMessageContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachment: v.pipe(
          v.array(SocialCommonAttachmentAttachmentSchema),
          v.description(
            'Items attached to this message, such as photos. This should *NOT* be set by clients. It will be automatically set from media uploaded along with this request and using the information provided in existing_media.',
          ),
        ),
        segment: v.pipe(
          v.array(SegmentSchema),
          v.description(
            'The text part of the message content. Segments are concatenated together to yield the full message. A message can have zero or more segments.',
          ),
        ),
      }),
    ),
    v.description(
      'The content of a chat message, which includes 0 or more segments along with 0 or more embeds, which represent various attachment types (like photos).',
    ),
  ),
  v.metadata({ ref: 'ChatConserverMessageContent' }),
)

export type ChatConserverMessageContent = v.InferOutput<typeof ChatConserverMessageContentSchema>

export const BabelMessagePropsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientGeneratedId: v.pipe(
          v.string(),
          v.description(
            'Babel clients locally generate this ID to dedupe against the async fanout.',
          ),
        ),
        contentExtension: v.pipe(
          ChatContentExtensionSchema,
          v.description('Stores additional Babel-specific properties (such as event metadata).'),
        ),
        deliveryMedium: v.pipe(
          DeliveryMediumSchema,
          v.description('Stores the delivery source of messages (such as phone number for SMS).'),
        ),
        eventId: v.pipe(
          v.string(),
          v.description('Primary identifier used by Hangouts Classic for its events (messages).'),
        ),
        messageContent: v.pipe(
          ChatConserverMessageContentSchema,
          v.description('Stores message segments (text content) and attachments (media URLs).'),
        ),
        wasUpdatedByBackfill: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not these message properties were backfilled by go/dinnertrain.',
          ),
        ),
      }),
    ),
    v.description(
      'Container for Babel (Hangouts Classic) only message properties. The properties here will not be consumed by Dynamite clients. They are relevant only for Hangouts Classic.',
    ),
  ),
  v.metadata({ ref: 'BabelMessageProps' }),
)

export type BabelMessageProps = v.InferOutput<typeof BabelMessagePropsSchema>

export const BooleanOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the boolean property. For example, if operatorName is *closed* and the property's name is *isClosed*, then queries like *closed:<value>* show results only where the value of the property named *isClosed* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for boolean properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'BooleanOperatorOptions' }),
)

export type BooleanOperatorOptions = v.InferOutput<typeof BooleanOperatorOptionsSchema>

export const BooleanPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          BooleanOperatorOptionsSchema,
          v.description('If set, describes how the boolean should be used as a search operator.'),
        ),
      }),
    ),
    v.description('The options for boolean properties.'),
  ),
  v.metadata({ ref: 'BooleanPropertyOptions' }),
)

export type BooleanPropertyOptions = v.InferOutput<typeof BooleanPropertyOptionsSchema>

export const BotResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        botId: UserIdSchema,
        requiredAction: v.picklist(['UNKNOWN_SETUP_TYPE', 'CONFIGURATION', 'AUTHENTICATION']),
        responseType: v.picklist([
          'UNKNOWN_RESPONSE_TYPE',
          'ERROR',
          'SETUP_REQUIRED',
          'DISABLED_BY_ADMIN',
          'DISABLED_BY_DEVELOPER',
          'PRIVATE',
          'APP_SUGGESTION',
        ]),
        setupUrl: v.pipe(v.string(), v.description('URL for setting up bot.')),
      }),
    ),
    v.description(
      'Information about a bot response, branched from shared/bot_response.proto without frontend User proto as we never store it.',
    ),
  ),
  v.metadata({ ref: 'BotResponse' }),
)

export type BotResponse = v.InferOutput<typeof BotResponseSchema>

export const CheckAccessResponseSchema = v.pipe(
  v.partial(
    v.object({
      hasAccess: v.pipe(
        v.boolean(),
        v.description('Returns true if principal has access. Returns false otherwise.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CheckAccessResponse' }),
)

export type CheckAccessResponse = v.InferOutput<typeof CheckAccessResponseSchema>

export const OsVersionSchema = v.pipe(
  v.partial(
    v.object({
      majorVersion: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minorVersion: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      tertiaryVersion: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'OsVersion' }),
)

export type OsVersion = v.InferOutput<typeof OsVersionSchema>

export const PossiblyTrimmedModelSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ isTrimmed: v.boolean(), model: v.string() })),
    v.description(
      'This message contains either the device model, or a prefix of the device model (AKA a trimmed device model). The "is_trimmed" field indicates which one it is.',
    ),
  ),
  v.metadata({ ref: 'PossiblyTrimmedModel' }),
)

export type PossiblyTrimmedModel = v.InferOutput<typeof PossiblyTrimmedModelSchema>

export const ImapSessionContextSchema = v.pipe(
  v.partial(
    v.object({
      app: v.picklist([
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
      ]),
      deviceType: v.pipe(
        v.picklist([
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
        ]),
        v.description('User agent information'),
      ),
      guidFingerprint: v.pipe(
        v.string(),
        v.description(
          'As agreed with Bond team, this holds the fingerprint of any "aguid" or "guid" provided by the ID command. The fingerprint should be calculated by fingerprint2011. Note that not all clients will provide aguid or guid through ID command.',
        ),
      ),
      os: v.picklist([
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
      ]),
      osVersion: OsVersionSchema,
      possiblyTrimmedModel: PossiblyTrimmedModelSchema,
    }),
  ),
  v.metadata({ ref: 'ImapSessionContext' }),
)

export type ImapSessionContext = v.InferOutput<typeof ImapSessionContextSchema>

export const SessionContextSchema = v.pipe(
  v.partial(
    v.object({
      authTime: v.pipe(
        v.string(),
        v.description(
          "Time at which this activity's session was authenticated, in seconds since the epoch.",
        ),
      ),
      delegateUserId: v.pipe(
        v.string(),
        v.description(
          'Gaia ID of the authenticated user when delegate access is active. In such sessions the main gaia ID is that of the delegator, i.e. the account being accessed.',
        ),
      ),
      dusi: v.pipe(v.string(), v.description('Device User Session ID, see go/dusi.')),
      imapSessionContext: v.pipe(
        ImapSessionContextSchema,
        v.description('Imap session context for Bond/Gmail integration'),
      ),
      oauthLoginId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('OAuth login ID.'),
      ),
      oauthProjectId: v.pipe(
        v.string(),
        v.description('The devconsole project ID of the developer who authenticated with OAuth.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SessionContext' }),
)

export type SessionContext = v.InferOutput<typeof SessionContextSchema>

export const ClientContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientOperationId: v.pipe(
          v.string(),
          v.description(
            'The client operation to which this history record belongs. The notion of a client operation is provided to keep track of client operations which might span multiple transactions in the lower level.',
          ),
        ),
        clientType: v.pipe(v.string(), v.description('E.g. "pinto", "imap", "bigtop", "upload"')),
        sessionContext: v.pipe(
          SessionContextSchema,
          v.description(
            'Contains information about the session which created this history record. This will be empty if the history record was generated by an internal request.',
          ),
        ),
        userIp: v.pipe(
          v.string(),
          v.description("Textual representation of the user's IP address, if available."),
        ),
      }),
    ),
    v.description(
      'Represents the context of the client on behalf of which a HistoryRecord is produced. The ClientContext message can be used to hold context about the service client (e.g. the internal server making fusebox requests) or the user client (e.g. the IP address of the end user).',
    ),
  ),
  v.metadata({ ref: 'ClientContext' }),
)

export type ClientContext = v.InferOutput<typeof ClientContextSchema>

export const ClusterInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterId: v.pipe(
          v.array(v.string()),
          v.description(
            'IDs of the highest priority clusters to which the thread belongs to. If this field is not present, the thread does not belong to any cluster and would be shown in the inbox, unclustered.',
          ),
        ),
        throttled: v.pipe(
          v.boolean(),
          v.description(
            'If the thread belongs to a grouped cluster and all of those clusters are throttled, then this field is set to true.',
          ),
        ),
      }),
    ),
    v.description(
      'ClusterInfo contains clustering related information for a particular thread that would be sent as part of the conversation view. Today, this information would be used by iOS notification server to identify whether the thread belongs to a cluster. If the thread belongs to a grouped cluster, it would identify whether the cluster is throttled.',
    ),
  ),
  v.metadata({ ref: 'ClusterInfo' }),
)

export type ClusterInfo = v.InferOutput<typeof ClusterInfoSchema>

export const CommunalLabelTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creatorUserId: v.pipe(
          v.string(),
          v.description(
            'Gaia ID of the user who added the tag, if any. Not present for any tags automatically created by server-side processing.',
          ),
        ),
        labelId: v.pipe(
          v.string(),
          v.description(
            'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Example: "^*t_p" for "Pinned".',
          ),
        ),
      }),
    ),
    v.description(
      'An individual instance (or "tag") of a label configured as a communal type that\'s associated with a message.',
    ),
  ),
  v.metadata({ ref: 'CommunalLabelTag' }),
)

export type CommunalLabelTag = v.InferOutput<typeof CommunalLabelTagSchema>

export const ValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanValue: v.boolean(),
        dateValue: DateSchema,
        doubleValue: v.number(),
        integerValue: v.string(),
        stringValue: v.string(),
        timestampValue: v.string(),
      }),
    ),
    v.description('Definition of a single value with generic type.'),
  ),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const ValueFilterSchema = v.pipe(
  v.partial(
    v.object({
      operatorName: v.pipe(
        v.string(),
        v.description(
          'The `operator_name` applied to the query, such as *price_greater_than*. The filter can work against both types of filters defined in the schema for your data source: 1. `operator_name`, where the query filters results by the property that matches the value. 2. `greater_than_operator_name` or `less_than_operator_name` in your schema. The query filters the results for the property values that are greater than or less than the supplied value in the query.',
        ),
      ),
      value: v.pipe(ValueSchema, v.description('The value to be compared with.')),
    }),
  ),
  v.metadata({ ref: 'ValueFilter' }),
)

export type ValueFilter = v.InferOutput<typeof ValueFilterSchema>

type CompositeFilterType = {
  logicOperator?: 'AND' | 'OR' | 'NOT' | undefined
  subFilters?: v.InferOutput<typeof FilterSchema>[] | undefined
}

export const CompositeFilterSchema: v.GenericSchema<CompositeFilterType> = v.pipe(
  v.partial(
    v.object({
      logicOperator: v.pipe(
        v.picklist(['AND', 'OR', 'NOT']),
        v.description('The logic operator of the sub filter.'),
      ),
      subFilters: v.pipe(v.array(v.lazy(() => FilterSchema)), v.description('Sub filters.')),
    }),
  ),
  v.metadata({ ref: 'CompositeFilter' }),
)

export type CompositeFilter = v.InferOutput<typeof CompositeFilterSchema>

type FilterType = {
  compositeFilter?: v.InferOutput<typeof CompositeFilterSchema> | undefined
  valueFilter?: v.InferOutput<typeof ValueFilterSchema> | undefined
}

export const FilterSchema: v.GenericSchema<FilterType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        compositeFilter: v.lazy(() => CompositeFilterSchema),
        valueFilter: ValueFilterSchema,
      }),
    ),
    v.description(
      'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const ContentReportJustificationSchema = v.pipe(
  v.partial(
    v.object({
      userJustification: v.pipe(
        v.string(),
        v.description('Optional. User-generated free-text justification for the content report.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentReportJustification' }),
)

export type ContentReportJustification = v.InferOutput<typeof ContentReportJustificationSchema>

export const ContentReportSchema = v.pipe(
  v.partial(
    v.object({
      reportCreateTimestamp: v.pipe(
        v.string(),
        v.description(
          'The time at which the report is generated. Always populated when it is in a response.',
        ),
      ),
      reportJustification: v.pipe(
        ContentReportJustificationSchema,
        v.description('Additional user-provided justification on the report. Optional.'),
      ),
      reportType: v.pipe(
        AppsDynamiteSharedContentReportTypeSchema,
        v.description('Type of the report. Always populated when it is in a response.'),
      ),
      reporterUserId: v.pipe(
        UserIdSchema,
        v.description('User ID of the reporter. Always populated when it is in a response.'),
      ),
      revisionCreateTimestamp: v.pipe(
        v.string(),
        v.description(
          "Create timestamp of the revisions of the message when it's reported. Always populated when it is in a response.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentReport' }),
)

export type ContentReport = v.InferOutput<typeof ContentReportSchema>

export const ContentReportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        numberReports: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of reports attached to this (revision of) message.'),
        ),
        numberReportsAllRevisions: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Totoal number of reports attached to all revisions of this message (i.e. since creation). Set only when the request asks for it.',
          ),
        ),
      }),
    ),
    v.description(
      'Summarized info of content reports. Usually less expensive to fetch than to fetch all detailed reports. Set only when the request asks for it.',
    ),
  ),
  v.metadata({ ref: 'ContentReportSummary' }),
)

export type ContentReportSummary = v.InferOutput<typeof ContentReportSummarySchema>

export const ContextAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute. It should not be empty. The maximum length is 32 characters. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The name will be normalized (lower-cased) before being matched.',
          ),
        ),
        values: v.pipe(
          v.array(v.string()),
          v.description(
            'Text values of the attribute. The maximum number of elements is 10. The maximum length of an element in the array is 32 characters. The value will be normalized (lower-cased) before being matched.',
          ),
        ),
      }),
    ),
    v.description(
      'A named attribute associated with an item which can be used for influencing the ranking of the item based on the context in the request.',
    ),
  ),
  v.metadata({ ref: 'ContextAttribute' }),
)

export type ContextAttribute = v.InferOutput<typeof ContextAttributeSchema>

export const ItemCountByStatusSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('Number of items matching the status code.')),
      indexedItemsCount: v.pipe(
        v.string(),
        v.description(
          'Number of items matching the status code for which billing is done. This excludes virtual container items from the total count. This count would not be applicable for items with ERROR or NEW_ITEM status code.',
        ),
      ),
      statusCode: v.pipe(
        v.picklist(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED']),
        v.description('Status of the items.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ItemCountByStatus' }),
)

export type ItemCountByStatus = v.InferOutput<typeof ItemCountByStatusSchema>

export const CustomerIndexStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date: v.pipe(DateSchema, v.description('The date for which statistics were calculated.')),
        itemCountByStatus: v.pipe(
          v.array(ItemCountByStatusSchema),
          v.description('Number of items aggregrated by status code.'),
        ),
      }),
    ),
    v.description('Aggregation of items by status code as of the specified date.'),
  ),
  v.metadata({ ref: 'CustomerIndexStats' }),
)

export type CustomerIndexStats = v.InferOutput<typeof CustomerIndexStatsSchema>

export const QueryCountByStatusSchema = v.pipe(
  v.partial(
    v.object({
      count: v.string(),
      statusCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('This represents the http status code.'),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryCountByStatus' }),
)

export type QueryCountByStatus = v.InferOutput<typeof QueryCountByStatusSchema>

export const CustomerQueryStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
        ),
      ),
      queryCountByStatus: v.array(QueryCountByStatusSchema),
    }),
  ),
  v.metadata({ ref: 'CustomerQueryStats' }),
)

export type CustomerQueryStats = v.InferOutput<typeof CustomerQueryStatsSchema>

export const CustomerSearchApplicationStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(v.string(), v.description('The count of search applications for the date.')),
        date: v.pipe(
          DateSchema,
          v.description('The date for which search application stats were calculated.'),
        ),
      }),
    ),
    v.description('Search application stats for a customer for the given date.'),
  ),
  v.metadata({ ref: 'CustomerSearchApplicationStats' }),
)

export type CustomerSearchApplicationStats = v.InferOutput<
  typeof CustomerSearchApplicationStatsSchema
>

export const CustomerSessionStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
        ),
      ),
      searchSessionsCount: v.pipe(
        v.string(),
        v.description('The count of search sessions on the day'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerSessionStats' }),
)

export type CustomerSessionStats = v.InferOutput<typeof CustomerSessionStatsSchema>

export const VPCSettingsSchema = v.pipe(
  v.partial(
    v.object({
      project: v.pipe(
        v.string(),
        v.description(
          'The resource name of the GCP Project to be used for VPC SC policy check. VPC security settings on this project will be honored for Cloud Search APIs after project_name has been updated through CustomerService. Format: projects/{project_id}',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'VPCSettings' }),
)

export type VPCSettings = v.InferOutput<typeof VPCSettingsSchema>

export const CustomerSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auditLoggingSettings: v.pipe(
          AuditLoggingSettingsSchema,
          v.description(
            'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
          ),
        ),
        vpcSettings: v.pipe(
          VPCSettingsSchema,
          v.description(
            'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
          ),
        ),
      }),
    ),
    v.description('Represents settings at a customer level.'),
  ),
  v.metadata({ ref: 'CustomerSettings' }),
)

export type CustomerSettings = v.InferOutput<typeof CustomerSettingsSchema>

export const CustomerUserStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
        ),
      ),
      oneDayActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past one day'),
      ),
      sevenDaysActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past seven days'),
      ),
      thirtyDaysActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past thirty days'),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerUserStats' }),
)

export type CustomerUserStats = v.InferOutput<typeof CustomerUserStatsSchema>

export const GSuitePrincipalSchema = v.pipe(
  v.partial(
    v.object({
      gsuiteDomain: v.pipe(
        v.boolean(),
        v.description(
          'This principal represents all users of the Google Workspace domain of the customer.',
        ),
      ),
      gsuiteGroupEmail: v.pipe(
        v.string(),
        v.description('This principal references a Google Workspace group name.'),
      ),
      gsuiteUserEmail: v.pipe(
        v.string(),
        v.description('This principal references a Google Workspace user account.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GSuitePrincipal' }),
)

export type GSuitePrincipal = v.InferOutput<typeof GSuitePrincipalSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disableModifications: v.pipe(
          v.boolean(),
          v.description(
            'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
          ),
        ),
        disableServing: v.pipe(
          v.boolean(),
          v.description('Disable serving any search or assist results.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Required. Display name of the datasource The maximum length is 300 characters.',
          ),
        ),
        indexingServiceAccounts: v.pipe(
          v.array(v.string()),
          v.description('List of service accounts that have indexing access.'),
        ),
        itemsVisibility: v.pipe(
          v.array(GSuitePrincipalSchema),
          v.description(
            'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
          ),
        ),
        operationIds: v.pipe(
          v.array(v.string()),
          v.description(
            'IDs of the Long Running Operations (LROs) currently running for this schema.',
          ),
        ),
        returnThumbnailUrls: v.pipe(
          v.boolean(),
          v.description(
            'Can a user request to get thumbnail URI for Items indexed in this data source.',
          ),
        ),
        shortName: v.pipe(
          v.string(),
          v.description(
            "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Datasource is a logical namespace for items to be indexed. All items must belong to a datasource. This is the prerequisite before items can be indexed into Cloud Search.',
    ),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const DataSourceIndexStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          DateSchema,
          v.description(
            'The date for which index stats were calculated. If the date of request is not the current date then stats calculated on the next day are returned. Stats are calculated close to mid night in this case. If date of request is current date, then real time stats are returned.',
          ),
        ),
        itemCountByStatus: v.pipe(
          v.array(ItemCountByStatusSchema),
          v.description('Number of items aggregrated by status code.'),
        ),
      }),
    ),
    v.description('Aggregation of items by status code as of the specified date.'),
  ),
  v.metadata({ ref: 'DataSourceIndexStats' }),
)

export type DataSourceIndexStats = v.InferOutput<typeof DataSourceIndexStatsSchema>

export const FilterOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filter: v.pipe(
          FilterSchema,
          v.description('Generic filter to restrict the search, such as `lang:en`, `site:xyz`.'),
        ),
        objectType: v.pipe(
          v.string(),
          v.description(
            'If object_type is set, only objects of that type are returned. This should correspond to the name of the object that was registered within the definition of schema. The maximum length is 256 characters.',
          ),
        ),
      }),
    ),
    v.description('Filter options to be applied on query.'),
  ),
  v.metadata({ ref: 'FilterOptions' }),
)

export type FilterOptions = v.InferOutput<typeof FilterOptionsSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Source name for content indexed by the Indexing API.'),
        ),
        predefinedSource: v.pipe(
          v.picklist([
            'NONE',
            'QUERY_HISTORY',
            'PERSON',
            'GOOGLE_DRIVE',
            'GOOGLE_GMAIL',
            'GOOGLE_SITES',
            'GOOGLE_GROUPS',
            'GOOGLE_CALENDAR',
            'GOOGLE_KEEP',
          ]),
          v.description('Predefined content source for Google Apps.'),
        ),
      }),
    ),
    v.description('Defines sources for the suggest/search APIs.'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const DataSourceRestrictionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterOptions: v.pipe(
          v.array(FilterOptionsSchema),
          v.description(
            'Filter options restricting the results. If multiple filters are present, they are grouped by object type before joining. Filters with the same object type are joined conjunctively, then the resulting expressions are joined disjunctively. The maximum number of elements is 20. NOTE: Suggest API supports only few filters at the moment: "objecttype", "type" and "mimetype". For now, schema specific filters cannot be used to filter suggestions.',
          ),
        ),
        source: v.pipe(SourceSchema, v.description('The source of restriction.')),
      }),
    ),
    v.description('Restriction on Datasource.'),
  ),
  v.metadata({ ref: 'DataSourceRestriction' }),
)

export type DataSourceRestriction = v.InferOutput<typeof DataSourceRestrictionSchema>

export const DateOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        greaterThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the date property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        lessThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the date property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            'Indicates the actual string required in the query in order to isolate the date property. For example, suppose an issue tracking schema object has a property named *closeDate* that specifies an operator with an operatorName of *closedon*. For searches on that data, queries like *closedon:<value>* show results only where the value of the *closeDate* property matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the indexed datasource. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'Optional. Provides a search operator for date properties. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'DateOperatorOptions' }),
)

export type DateOperatorOptions = v.InferOutput<typeof DateOperatorOptionsSchema>

export const DatePropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          DateOperatorOptionsSchema,
          v.description('If set, describes how the date should be used as a search operator.'),
        ),
      }),
    ),
    v.description('The options for date properties.'),
  ),
  v.metadata({ ref: 'DatePropertyOptions' }),
)

export type DatePropertyOptions = v.InferOutput<typeof DatePropertyOptionsSchema>

export const DateValuesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ values: v.array(DateSchema) })),
    v.description('List of date values.'),
  ),
  v.metadata({ ref: 'DateValues' }),
)

export type DateValues = v.InferOutput<typeof DateValuesSchema>

export const DebugOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableDebugging: v.pipe(
          v.boolean(),
          v.description(
            'If you are asked by Google to help with debugging, set this field. Otherwise, ignore this field.',
          ),
        ),
      }),
    ),
    v.description('Shared request debug options for all cloudsearch RPC methods.'),
  ),
  v.metadata({ ref: 'DebugOptions' }),
)

export type DebugOptions = v.InferOutput<typeof DebugOptionsSchema>

export const DeleteQueueItemsRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectorName: v.pipe(
        v.string(),
        v.description(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
      ),
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      queue: v.pipe(v.string(), v.description('The name of a queue to delete items from.')),
    }),
  ),
  v.metadata({ ref: 'DeleteQueueItemsRequest' }),
)

export type DeleteQueueItemsRequest = v.InferOutput<typeof DeleteQueueItemsRequestSchema>

export const DisplayedPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        propertyName: v.pipe(
          v.string(),
          v.description(
            'The name of the top-level property as defined in a property definition for the object. If the name is not a defined property in the schema, an error is given when attempting to update the schema.',
          ),
        ),
      }),
    ),
    v.description(
      'A reference to a top-level property within the object that should be displayed in search results. The values of the chosen properties is displayed in the search results along with the display label for that property if one is specified. If a display label is not specified, only the values is shown.',
    ),
  ),
  v.metadata({ ref: 'DisplayedProperty' }),
)

export type DisplayedProperty = v.InferOutput<typeof DisplayedPropertySchema>

export const DoubleOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorName: v.pipe(
          v.string(),
          v.description(
            'Indicates the operator name required in the query in order to use the double property in sorting or as a facet. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for double properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'DoubleOperatorOptions' }),
)

export type DoubleOperatorOptions = v.InferOutput<typeof DoubleOperatorOptionsSchema>

export const DoublePropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          DoubleOperatorOptionsSchema,
          v.description('If set, describes how the double should be used as a search operator.'),
        ),
      }),
    ),
    v.description('The options for double properties.'),
  ),
  v.metadata({ ref: 'DoublePropertyOptions' }),
)

export type DoublePropertyOptions = v.InferOutput<typeof DoublePropertyOptionsSchema>

export const DoubleValuesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ values: v.array(v.number()) })),
    v.description('List of double values.'),
  ),
  v.metadata({ ref: 'DoubleValues' }),
)

export type DoubleValues = v.InferOutput<typeof DoubleValuesSchema>

export const DriveFollowUpRestrictSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.picklist(['UNSPECIFIED', 'FOLLOWUP_SUGGESTIONS', 'FOLLOWUP_ACTION_ITEMS']),
      }),
    ),
    v.description('Drive follow-up search restricts (e.g. "followup:suggestions").'),
  ),
  v.metadata({ ref: 'DriveFollowUpRestrict' }),
)

export type DriveFollowUpRestrict = v.InferOutput<typeof DriveFollowUpRestrictSchema>

export const DriveLocationRestrictSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ type: v.picklist(['UNSPECIFIED', 'TRASHED', 'STARRED']) })),
    v.description('Drive location search restricts (e.g. "is:starred").'),
  ),
  v.metadata({ ref: 'DriveLocationRestrict' }),
)

export type DriveLocationRestrict = v.InferOutput<typeof DriveLocationRestrictSchema>

export const DriveMimeTypeRestrictSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.picklist([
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
        ]),
      }),
    ),
    v.description('Drive mime-type search restricts (e.g. "type:pdf").'),
  ),
  v.metadata({ ref: 'DriveMimeTypeRestrict' }),
)

export type DriveMimeTypeRestrict = v.InferOutput<typeof DriveMimeTypeRestrictSchema>

export const DriveTimeSpanRestrictSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.picklist([
          'UNSPECIFIED',
          'TODAY',
          'YESTERDAY',
          'LAST_7_DAYS',
          'LAST_30_DAYS',
          'LAST_90_DAYS',
        ]),
      }),
    ),
    v.description('The time span search restrict (e.g. "after:2017-09-11 before:2017-09-12").'),
  ),
  v.metadata({ ref: 'DriveTimeSpanRestrict' }),
)

export type DriveTimeSpanRestrict = v.InferOutput<typeof DriveTimeSpanRestrictSchema>

export const DynamiteMessagesScoringInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonContactCount: v.string(),
        commonCountToContactListCountRatio: v.number(),
        commonCountToMembershipCountRatio: v.number(),
        creatorGaiaId: v.string(),
        creatorInSearcherContactList: v.boolean(),
        crowdingMultiplier: v.number(),
        dasContactCount: v.string(),
        finalScore: v.number(),
        freshnessScore: v.number(),
        joinedSpaceAffinityScore: v.number(),
        lastReadTimestampAgeInDays: v.number(),
        messageAgeInDays: v.number(),
        messageSenderAffinityScore: v.number(),
        spaceId: v.string(),
        spaceMembershipCount: v.string(),
        topicalityScore: v.number(),
        unjoinedSpaceAffinityScore: v.number(),
      }),
    ),
    v.description(
      'This is the proto for holding message level scoring information. This data is used for logging in query-api server and for testing purposes.',
    ),
  ),
  v.metadata({ ref: 'DynamiteMessagesScoringInfo' }),
)

export type DynamiteMessagesScoringInfo = v.InferOutput<typeof DynamiteMessagesScoringInfoSchema>

export const DynamiteSpacesScoringInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affinityScore: v.number(),
        commonContactCountAffinityScore: v.number(),
        contactsIntersectionCount: v.number(),
        finalScore: v.number(),
        freshnessScore: v.number(),
        joinedSpacesAffinityScore: v.number(),
        lastMessagePostedTimestampSecs: v.string(),
        lastReadTimestampSecs: v.string(),
        memberCountScore: v.number(),
        memberMetadataCount: v.number(),
        messageScore: v.number(),
        numAucContacts: v.string(),
        smallContactListAffinityScore: v.number(),
        smallUnjoinedSpacesAffinityScore: v.number(),
        spaceAgeInDays: v.number(),
        spaceCreationTimestampSecs: v.string(),
        topicalityScore: v.number(),
      }),
    ),
    v.description(
      'This is the proto for holding space level scoring information. This data is used for logging in query-api server and for testing purposes.',
    ),
  ),
  v.metadata({ ref: 'DynamiteSpacesScoringInfo' }),
)

export type DynamiteSpacesScoringInfo = v.InferOutput<typeof DynamiteSpacesScoringInfoSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customType: v.pipe(
          v.string(),
          v.description(
            'If the value of type is custom, this property contains the custom type string.',
          ),
        ),
        emailAddress: v.pipe(v.string(), v.description('The email address.')),
        emailUrl: v.pipe(v.string(), v.description('The URL to send email.')),
        primary: v.pipe(
          v.boolean(),
          v.description(
            "Indicates if this is the user's primary email. Only one entry can be marked as primary.",
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the email account. Acceptable values are: "custom", "home", "other", "work".',
          ),
        ),
      }),
    ),
    v.description("A person's email address."),
  ),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const EnumOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the enum property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      "Used to provide a search operator for enum properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched. For example, if you provide no operator for a *priority* enum property with possible values *p0* and *p1*, a query that contains the term *p0* returns items that have *p0* as the value of the *priority* property, as well as any items that contain the string *p0* in other fields. If you provide an operator name for the enum, such as *priority*, then search users can use that operator to refine results to only items that have *p0* as this property's value, with the query *priority:p0*.",
    ),
  ),
  v.metadata({ ref: 'EnumOperatorOptions' }),
)

export type EnumOperatorOptions = v.InferOutput<typeof EnumOperatorOptionsSchema>

export const EnumValuePairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerValue: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The integer value of the EnumValuePair which must be non-negative. Optional.',
          ),
        ),
        stringValue: v.pipe(
          v.string(),
          v.description(
            'The string value of the EnumValuePair. The maximum length is 32 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'The enumeration value pair defines two things: a required string value and an optional integer value. The string value defines the necessary query term required to retrieve that item, such as *p0* for a priority item. The integer value determines the ranking of that string value relative to other enumerated values for the same property. For example, you might associate *p0* with *0* and define another enum pair such as *p1* and *1*. You must use the integer value in combination with ordered ranking to set the ranking of a given value relative to other enumerated values for the same property name. Here, a ranking order of DESCENDING for *priority* properties results in a ranking boost for items indexed with a value of *p0* compared to items indexed with a value of *p1*. Without a specified ranking order, the integer value has no effect on item ranking.',
    ),
  ),
  v.metadata({ ref: 'EnumValuePair' }),
)

export type EnumValuePair = v.InferOutput<typeof EnumValuePairSchema>

export const EnumPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          EnumOperatorOptionsSchema,
          v.description('If set, describes how the enum should be used as a search operator.'),
        ),
        orderedRanking: v.pipe(
          v.picklist(['NO_ORDER', 'ASCENDING', 'DESCENDING']),
          v.description(
            'Used to specify the ordered ranking for the enumeration that determines how the integer values provided in the possible EnumValuePairs are used to rank results. If specified, integer values must be provided for all possible EnumValuePair values given for this property. Can only be used if isRepeatable is false.',
          ),
        ),
        possibleValues: v.pipe(
          v.array(EnumValuePairSchema),
          v.description(
            'The list of possible values for the enumeration property. All EnumValuePairs must provide a string value. If you specify an integer value for one EnumValuePair, then all possible EnumValuePairs must provide an integer value. Both the string value and integer value must be unique over all possible values. Once set, possible values cannot be removed or modified. If you supply an ordered ranking and think you might insert additional enum values in the future, leave gaps in the initial integer values to allow adding a value in between previously registered values. The maximum number of elements is 100.',
          ),
        ),
      }),
    ),
    v.description(
      'The options for enum properties, which allow you to define a restricted set of strings to match user queries, set rankings for those string values, and define an operator name to be paired with those strings so that users can narrow results to only items with a specific value. For example, for items in a request tracking system with priority information, you could define *p0* as an allowable enum value and tie this enum to the operator name *priority* so that search users could add *priority:p0* to their query to restrict the set of results to only those items indexed with the value *p0*.',
    ),
  ),
  v.metadata({ ref: 'EnumPropertyOptions' }),
)

export type EnumPropertyOptions = v.InferOutput<typeof EnumPropertyOptionsSchema>

export const EnumValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(v.string()),
          v.description('The maximum allowable length for string values is 32 characters.'),
        ),
      }),
    ),
    v.description('List of enum values.'),
  ),
  v.metadata({ ref: 'EnumValues' }),
)

export type EnumValues = v.InferOutput<typeof EnumValuesSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ errorMessage: v.string(), source: SourceSchema })),
    v.description('Error message per source response.'),
  ),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ errorMessages: v.array(ErrorMessageSchema) })),
    v.description('Error information about the response.'),
  ),
  v.metadata({ ref: 'ErrorInfo' }),
)

export type ErrorInfo = v.InferOutput<typeof ErrorInfoSchema>

export const FacetBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of results that match the bucket value. Counts are only returned for searches when count accuracy is ensured. Cloud Search does not guarantee facet counts for any query and facet counts might be present only intermittently, even for identical queries. Do not build dependencies on facet count existence; instead use facet ount percentages which are always returned.',
          ),
        ),
        filter: v.pipe(
          FilterSchema,
          v.description(
            'Filter to be passed in the search request if the corresponding bucket is selected.',
          ),
        ),
        percentage: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Percent of results that match the bucket value. The returned value is between (0-100], and is rounded down to an integer if fractional. If the value is not explicitly returned, it represents a percentage value that rounds to 0. Percentages are returned for all searches, but are an estimate. Because percentages are always returned, you should render percentages instead of counts.',
          ),
        ),
        value: ValueSchema,
      }),
    ),
    v.description(
      'A bucket in a facet is the basic unit of operation. A bucket can comprise either a single value OR a contiguous range of values, depending on the type of the field bucketed. FacetBucket is currently used only for returning the response object.',
    ),
  ),
  v.metadata({ ref: 'FacetBucket' }),
)

export type FacetBucket = v.InferOutput<typeof FacetBucketSchema>

export const IntegerFacetingOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerBuckets: v.pipe(
          v.array(v.string()),
          v.description(
            'Buckets for given integer values should be in strictly ascending order. For example, if values supplied are (1,5,10,100), the following facet buckets will be formed {<1, [1,5), [5-10), [10-100), >=100}.',
          ),
        ),
      }),
    ),
    v.description('Used to specify integer faceting options.'),
  ),
  v.metadata({ ref: 'IntegerFacetingOptions' }),
)

export type IntegerFacetingOptions = v.InferOutput<typeof IntegerFacetingOptionsSchema>

export const FacetOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerFacetingOptions: v.pipe(
          IntegerFacetingOptionsSchema,
          v.description(
            'If set, describes integer faceting options for the given integer property. The corresponding integer property in the schema should be marked isFacetable. The number of buckets returned would be minimum of this and num_facet_buckets.',
          ),
        ),
        numFacetBuckets: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of facet buckets that should be returned for this facet. Defaults to 10. Maximum value is 100.',
          ),
        ),
        objectType: v.pipe(
          v.string(),
          v.description(
            'If object_type is set, only those objects of that type will be used to compute facets. If empty, then all objects will be used to compute facets.',
          ),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
          ),
        ),
        sourceName: v.pipe(
          v.string(),
          v.description(
            'Source name to facet on. Format: datasources/{source_id} If empty, all data sources will be used.',
          ),
        ),
      }),
    ),
    v.description(
      'Specifies operators to return facet results for. There will be one FacetResult for every source_name/object_type/operator_name combination.',
    ),
  ),
  v.metadata({ ref: 'FacetOptions' }),
)

export type FacetOptions = v.InferOutput<typeof FacetOptionsSchema>

export const FacetResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buckets: v.pipe(
          v.array(FacetBucketSchema),
          v.description(
            'FacetBuckets for values in response containing at least a single result with the corresponding filter.',
          ),
        ),
        objectType: v.pipe(
          v.string(),
          v.description('Object type for which facet results are returned. Can be empty.'),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
          ),
        ),
        sourceName: v.pipe(
          v.string(),
          v.description('Source name for which facet results are returned. Will not be empty.'),
        ),
      }),
    ),
    v.description('Source specific facet response'),
  ),
  v.metadata({ ref: 'FacetResult' }),
)

export type FacetResult = v.InferOutput<typeof FacetResultSchema>

export const FieldViolationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the error.')),
      field: v.pipe(v.string(), v.description('Path of field with violation.')),
    }),
  ),
  v.metadata({ ref: 'FieldViolation' }),
)

export type FieldViolation = v.InferOutput<typeof FieldViolationSchema>

export const FilterCreatedSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A filter was created.')),
  v.metadata({ ref: 'FilterCreated' }),
)

export type FilterCreated = v.InferOutput<typeof FilterCreatedSchema>

export const FilterDeletedSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A filter was deleted.')),
  v.metadata({ ref: 'FilterDeleted' }),
)

export type FilterDeleted = v.InferOutput<typeof FilterDeletedSchema>

export const FilterUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filterCreated: FilterCreatedSchema,
        filterDeleted: FilterDeletedSchema,
        filterId: v.string(),
      }),
    ),
    v.description(
      'HistoryRecord for changes associated with a filter, namely: FILTER_CREATED FILTER_DELETED',
    ),
  ),
  v.metadata({ ref: 'FilterUpdate' }),
)

export type FilterUpdate = v.InferOutput<typeof FilterUpdateSchema>

export const ImapsyncFolderAttributeFolderMessageFlagsSchema = v.pipe(
  v.partial(
    v.object({
      flagged: v.pipe(v.boolean(), v.description('Flagged state of the message.')),
      seen: v.pipe(v.boolean(), v.description('Seen state of the message.')),
    }),
  ),
  v.metadata({ ref: 'ImapsyncFolderAttributeFolderMessageFlags' }),
)

export type ImapsyncFolderAttributeFolderMessageFlags = v.InferOutput<
  typeof ImapsyncFolderAttributeFolderMessageFlagsSchema
>

export const ImapsyncFolderAttributeFolderMessageSchema = v.pipe(
  v.partial(
    v.object({
      flags: v.pipe(
        ImapsyncFolderAttributeFolderMessageFlagsSchema,
        v.description('Flags of the message. Represents unseen and flagged state.'),
      ),
      uid: v.pipe(v.string(), v.description('UID of the message.')),
    }),
  ),
  v.metadata({ ref: 'ImapsyncFolderAttributeFolderMessage' }),
)

export type ImapsyncFolderAttributeFolderMessage = v.InferOutput<
  typeof ImapsyncFolderAttributeFolderMessageSchema
>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Folder mapping id.')),
      message: v.pipe(
        v.array(ImapsyncFolderAttributeFolderMessageSchema),
        v.description('One for each copy of the message in the IMAP folder.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const FolderAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        folder: v.pipe(
          v.array(FolderSchema),
          v.description('List of all IMAP folders where the message presents.'),
        ),
      }),
    ),
    v.description('This is the content of //imapsync/folder attribute.'),
  ),
  v.metadata({ ref: 'FolderAttribute' }),
)

export type FolderAttribute = v.InferOutput<typeof FolderAttributeSchema>

export const FreshnessOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        freshnessDuration: v.pipe(
          v.string(),
          v.description(
            'The duration after which an object should be considered stale. The default value is 180 days (in seconds).',
          ),
        ),
        freshnessProperty: v.pipe(
          v.string(),
          v.description(
            'This property indicates the freshness level of the object in the index. If set, this property must be a top-level property within the property definitions and it must be a timestamp type or date type. Otherwise, the Indexing API uses updateTime as the freshness indicator. The maximum length is 256 characters. When a property is used to calculate freshness, the value defaults to 2 years from the current time.',
          ),
        ),
      }),
    ),
    v.description(
      'Indicates which freshness property to use when adjusting search ranking for an item. Fresher, more recent dates indicate higher quality. Use the freshness option property that best works with your data. For fileshare documents, last modified time is most relevant. For calendar event data, the time when the event occurs is a more relevant freshness indicator. In this way, calendar events that occur closer to the time of the search query are considered higher quality and ranked accordingly.',
    ),
  ),
  v.metadata({ ref: 'FreshnessOptions' }),
)

export type FreshnessOptions = v.InferOutput<typeof FreshnessOptionsSchema>

export const ImapUidsReassignSchema = v.pipe(
  v.partial(
    v.object({
      labelId: v.pipe(v.string(), v.description('Label')),
      messageId: v.pipe(v.array(v.string()), v.description('The message Ids')),
    }),
  ),
  v.metadata({ ref: 'ImapUidsReassign' }),
)

export type ImapUidsReassign = v.InferOutput<typeof ImapUidsReassignSchema>

export const ImapUpdateSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ imapUidsReassign: ImapUidsReassignSchema })),
    v.description('HistoryRecord for changes associated with IMAP, namely: IMAP_UIDS_REASSIGN'),
  ),
  v.metadata({ ref: 'ImapUpdate' }),
)

export type ImapUpdate = v.InferOutput<typeof ImapUpdateSchema>

export const LabelCreatedSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A label was created.')),
  v.metadata({ ref: 'LabelCreated' }),
)

export type LabelCreated = v.InferOutput<typeof LabelCreatedSchema>

export const LabelDeletedSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('A label was deleted.')),
  v.metadata({ ref: 'LabelDeleted' }),
)

export type LabelDeleted = v.InferOutput<typeof LabelDeletedSchema>

export const LabelRenamedSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ oldCanonicalName: v.string() })),
    v.description('A label was renamed.'),
  ),
  v.metadata({ ref: 'LabelRenamed' }),
)

export type LabelRenamed = v.InferOutput<typeof LabelRenamedSchema>

export const LabelUpdatedSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('A label pref was updated outside of a rename, create, or delete.'),
  ),
  v.metadata({ ref: 'LabelUpdated' }),
)

export type LabelUpdated = v.InferOutput<typeof LabelUpdatedSchema>

export const LabelUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canonicalName: v.string(),
        labelCreated: LabelCreatedSchema,
        labelDeleted: LabelDeletedSchema,
        labelId: v.string(),
        labelRenamed: LabelRenamedSchema,
        labelUpdated: LabelUpdatedSchema,
        syncId: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      }),
    ),
    v.description(
      'HistoryRecord for changes associated with a label, namely: LABEL_CREATED LABEL_DELETED LABEL_RENAMED LABEL_UPDATED',
    ),
  ),
  v.metadata({ ref: 'LabelUpdate' }),
)

export type LabelUpdate = v.InferOutput<typeof LabelUpdateSchema>

export const FuseboxPrefUpdatePreStateSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ value: v.string() })),
    v.description('If the Value field is not set this means the pref did not exist.'),
  ),
  v.metadata({ ref: 'FuseboxPrefUpdatePreState' }),
)

export type FuseboxPrefUpdatePreState = v.InferOutput<typeof FuseboxPrefUpdatePreStateSchema>

export const PrefDeletedSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('PREF_DELETED')),
  v.metadata({ ref: 'PrefDeleted' }),
)

export type PrefDeleted = v.InferOutput<typeof PrefDeletedSchema>

export const PrefWrittenSchema = v.pipe(
  v.pipe(v.partial(v.object({ value: v.string() })), v.description('PREF_WRITTEN')),
  v.metadata({ ref: 'PrefWritten' }),
)

export type PrefWritten = v.InferOutput<typeof PrefWrittenSchema>

export const PrefUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the affected preference.')),
        preState: FuseboxPrefUpdatePreStateSchema,
        prefDeleted: PrefDeletedSchema,
        prefWritten: PrefWrittenSchema,
      }),
    ),
    v.description(
      'HistoryRecord for changes associated with prefs, namely: PREF_WRITTEN PREF_DELETED',
    ),
  ),
  v.metadata({ ref: 'PrefUpdate' }),
)

export type PrefUpdate = v.InferOutput<typeof PrefUpdateSchema>

export const LabelAddedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labelId: v.string(),
        labelName: v.string(),
        messageKeys: v.array(MultiKeySchema),
        syncId: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      }),
    ),
    v.description('A label was added to some (subset of the) messages in this thread.'),
  ),
  v.metadata({ ref: 'LabelAdded' }),
)

export type LabelAdded = v.InferOutput<typeof LabelAddedSchema>

export const LabelRemovedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labelId: v.string(),
        labelName: v.string(),
        messageKeys: v.array(MultiKeySchema),
        syncId: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      }),
    ),
    v.description('A label was removed from some (subset of the) messages in this thread.'),
  ),
  v.metadata({ ref: 'LabelRemoved' }),
)

export type LabelRemoved = v.InferOutput<typeof LabelRemovedSchema>

export const MessageAddedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributeIds: v.array(v.string()),
        labelIds: v.array(v.string()),
        messageKey: MultiKeySchema,
        syncIds: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
          v.description('Note that there can be fewer sync ids than label ids.'),
        ),
      }),
    ),
    v.description('A message was added. Specifying id and initial labels.'),
  ),
  v.metadata({ ref: 'MessageAdded' }),
)

export type MessageAdded = v.InferOutput<typeof MessageAddedSchema>

export const ImapSyncDeleteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mappings: v.pipe(
          FolderAttributeSchema,
          v.description('Contains the value of //imapsync/folder attribute of deleted message.'),
        ),
        msgId: v.string(),
      }),
    ),
    v.description(
      'Message delete history record extension that exports //imapsync/folder attribute of deleted messages which have ^is label.',
    ),
  ),
  v.metadata({ ref: 'ImapSyncDelete' }),
)

export type ImapSyncDelete = v.InferOutput<typeof ImapSyncDeleteSchema>

export const WonderMessageMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        wonderCardMessageId: v.pipe(
          v.array(v.string()),
          v.description(
            'List of wonder card (client-generated) message IDs generated based on the original message.',
          ),
        ),
      }),
    ),
    v.description(
      'Card mapping attached to original message as an attribute stored at /wonder/message_mapping/{vertical} Next ID: 2',
    ),
  ),
  v.metadata({ ref: 'WonderMessageMapping' }),
)

export type WonderMessageMapping = v.InferOutput<typeof WonderMessageMappingSchema>

export const WonderCardDeleteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        messageMappings: v.pipe(
          v.record(v.string(), WonderMessageMappingSchema),
          v.description(
            'Contains <{@code WonderCardType} enum value, value of /wonder/message_mapping/{vertical} attribute of deleted message> pairs.',
          ),
        ),
        msgId: v.pipe(v.string(), v.description('Message ID of the original deleted message')),
      }),
    ),
    v.description(
      'Message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have any smartmail label (eg. ^cob_sm_invoice). go/how-dd-card-deletion',
    ),
  ),
  v.metadata({ ref: 'WonderCardDelete' }),
)

export type WonderCardDelete = v.InferOutput<typeof WonderCardDeleteSchema>

export const MessageDeletedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imapSyncMappings: v.pipe(
          v.array(ImapSyncDeleteSchema),
          v.description(
            "Value of coproc's message delete history record extension that exports /imapsync/folder attribute of deleted messages which have ^is label.",
          ),
        ),
        messageKeys: v.array(MultiKeySchema),
        wonderCardMappings: v.pipe(
          v.array(WonderCardDeleteSchema),
          v.description(
            "Value of coproc's message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have smartmail label (eg. ^cob_sm_invoice, etc).",
          ),
        ),
      }),
    ),
    v.description('Some (subset of the) messages in this thread were deleted.'),
  ),
  v.metadata({ ref: 'MessageDeleted' }),
)

export type MessageDeleted = v.InferOutput<typeof MessageDeletedSchema>

export const PreStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labelIds: v.array(v.string()),
        messageKey: MultiKeySchema,
        syncIds: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
          v.description('Note that there can be fewer sync ids than label ids.'),
        ),
        threadKey: MultiKeySchema,
      }),
    ),
    v.description(
      'State of the thread previous to the update. This really just describes the label state of all messages before the update.',
    ),
  ),
  v.metadata({ ref: 'PreState' }),
)

export type PreState = v.InferOutput<typeof PreStateSchema>

export const ThreadKeySetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        messageKeys: v.pipe(
          v.array(MultiKeySchema),
          v.description('Messages on which the thread_key was changed.'),
        ),
        newThreadKey: v.pipe(MultiKeySchema, v.description('The new thread_key for this thread')),
      }),
    ),
    v.description('The ThreadKey was set on some (subset of the) messages in this thread.'),
  ),
  v.metadata({ ref: 'ThreadKeySet' }),
)

export type ThreadKeySet = v.InferOutput<typeof ThreadKeySetSchema>

export const TopicStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labelIdMessageCount: v.pipe(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Map of label => count of topic constituent messages with label These only contain counts of labels that are relevant for topic normalization/denormalization. Eg. If a topic thread has 5 constituents, 4 of which are in inbox, this will contain ^i => 4. Some labels of interest are archive, inbox, trash, spam, etc.',
          ),
        ),
        numConstituents: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of constituents for this entity.'),
        ),
      }),
    ),
    v.description('State of an topic thread as maintained within Tingle.'),
  ),
  v.metadata({ ref: 'TopicState' }),
)

export type TopicState = v.InferOutput<typeof TopicStateSchema>

export const TopicStateUpdateSchema = v.pipe(
  v.partial(v.object({ topicState: TopicStateSchema })),
  v.metadata({ ref: 'TopicStateUpdate' }),
)

export type TopicStateUpdate = v.InferOutput<typeof TopicStateUpdateSchema>

export const ThreadUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributeRemoved: AttributeRemovedSchema,
        attributeSet: AttributeSetSchema,
        labelAdded: LabelAddedSchema,
        labelRemoved: LabelRemovedSchema,
        lastHistoryRecordId: v.pipe(
          v.string(),
          v.description('Indicates the record id of the last operation that modified this thread.'),
        ),
        messageAdded: MessageAddedSchema,
        messageDeleted: MessageDeletedSchema,
        originalThreadKey: v.pipe(
          MultiKeySchema,
          v.description(
            'The first non-empty thread-key on any message in the thread (including deleted messages). This field has been introduced to maintain backward compatibility for clients that are not subthread aware.',
          ),
        ),
        preState: v.pipe(
          v.array(PreStateSchema),
          v.description(
            'The PreStates of all messages before the transaction. These are suppressed if the client requested that prestates not be included in the output of the GetHistoryRequest.',
          ),
        ),
        threadKey: v.pipe(MultiKeySchema, v.description('Affected thread')),
        threadKeySet: ThreadKeySetSchema,
        threadLocator: v.pipe(v.string(), v.description('Thread PLID')),
        topicStateUpdate: TopicStateUpdateSchema,
      }),
    ),
    v.description(
      'HistoryRecord for changes associated with a thread, namely: MESSAGE_ADDED MESSAGE_DELETED LABEL_ADDED LABEL_REMOVED ATTRIBUTE_SET ATTRIBUTE_REMOVED THREAD_KEY_SET All label_ids refer to the (unchanging) value as defined by the Label.id field in labels.proto. In particular, it is *not* the canonical_name.',
    ),
  ),
  v.metadata({ ref: 'ThreadUpdate' }),
)

export type ThreadUpdate = v.InferOutput<typeof ThreadUpdateSchema>

export const TransactionContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endingRecordId: v.pipe(
          v.string(),
          v.description(
            'The last HistoryRecord of the transaction. Note that this may correspond to a record that is filtered by Tingle (and thus not returned to the client). See http://b/9513464.',
          ),
        ),
        startingRecordId: v.pipe(
          v.string(),
          v.description(
            'The first HistoryRecord of the transaction. Note that this may be a record of type INTERNAL.',
          ),
        ),
        writeTimestampUs: v.pipe(
          v.string(),
          v.description('The microsecond timestamp of the transaction.'),
        ),
      }),
    ),
    v.description(
      'Storage information pertaining to the transaction with which a HistoryRecord is associated.',
    ),
  ),
  v.metadata({ ref: 'TransactionContext' }),
)

export type TransactionContext = v.InferOutput<typeof TransactionContextSchema>

export const TransactionDebugInfoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'HistoryRecord for debug info associated with the transaction, namely: TXN_DEBUG_INFO TODO(b/143845917) This is a short-term workaround for unblocking fusebox writes migration. Clean up the code or land a long-term solution after the rollout. go/diff-to-historyrecord',
    ),
  ),
  v.metadata({ ref: 'TransactionDebugInfo' }),
)

export type TransactionDebugInfo = v.InferOutput<typeof TransactionDebugInfoSchema>

export const HistoryRecordSchema = v.pipe(
  v.partial(
    v.object({
      clientContext: v.pipe(
        ClientContextSchema,
        v.description(
          'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
        ),
      ),
      filterUpdate: FilterUpdateSchema,
      imapUpdate: ImapUpdateSchema,
      labelUpdate: LabelUpdateSchema,
      prefUpdate: PrefUpdateSchema,
      recordId: v.pipe(
        v.string(),
        v.description(
          'Each HistoryRecord has a unique id. Ids are monotonically increasing, and not necessarily contiguous.',
        ),
      ),
      threadUpdate: ThreadUpdateSchema,
      transactionContext: v.pipe(
        TransactionContextSchema,
        v.description(
          'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
        ),
      ),
      txnDebugInfo: TransactionDebugInfoSchema,
      type: v.picklist([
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
      ]),
    }),
  ),
  v.metadata({ ref: 'HistoryRecord' }),
)

export type HistoryRecord = v.InferOutput<typeof HistoryRecordSchema>

export const HistorySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ record: v.array(HistoryRecordSchema) })),
    v.description('The most recent history records associated with the item.'),
  ),
  v.metadata({ ref: 'History' }),
)

export type History = v.InferOutput<typeof HistorySchema>

export const LabelsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.array(v.string()),
        v.description(
          'The display name of the labels. This is populated (instead of the id) when the request fetch_spec has LABEL_DISPLAY_NAMES.',
        ),
      ),
      id: v.pipe(
        v.array(v.string()),
        v.description('The ids of the labels attached to the Item, e.g. "^i", "^x_1"'),
      ),
    }),
  ),
  v.metadata({ ref: 'Labels' }),
)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobId: v.string(),
        contentType: v.string(),
        hash: v.string(),
        key: v.pipe(v.string(), v.description('LINT.IfChange')),
        name: v.pipe(
          v.string(),
          v.description(
            'LINT.ThenChange(//depot/google3/storage/slice/production/gmail/ user_data_tables.pi)',
          ),
        ),
        size: v.string(),
      }),
    ),
    v.description(
      'All fields in this proto are now columns in spanner see google3/storage/slice/production/gmail/user_data_tables.pi for documentation.',
    ),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ReferencesSchema = v.pipe(
  v.partial(v.object({ references: v.array(ReferenceSchema) })),
  v.metadata({ ref: 'References' }),
)

export type References = v.InferOutput<typeof ReferencesSchema>

export const MatchInfoSchema = v.pipe(
  v.partial(
    v.object({
      matchingImageReferenceKey: v.pipe(
        v.array(v.string()),
        v.description('Reference keys for image attachments that matches search query.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MatchInfo' }),
)

export type MatchInfo = v.InferOutput<typeof MatchInfoSchema>

export const ItemPartsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for type-specific extensions of an Item. This protobuf is defined in a separate file to allow types to reference/extend the message without depending on other fusebox protobufs. See items.proto.',
    ),
  ),
  v.metadata({ ref: 'ItemParts' }),
)

export type ItemParts = v.InferOutput<typeof ItemPartsSchema>

export const JobsettedServerSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        portName: v.pipe(
          v.string(),
          v.description(
            'E.g. "gateway", "stubby" etc. Leave unset to use the default unnamed port.',
          ),
        ),
        serverName: v.pipe(
          v.string(),
          v.description('E.g. "satellite-server", "bigtop-sync", etc.'),
        ),
      }),
    ),
    v.description('Identifies a jobsetted server as a target for Trigger dispatch.'),
  ),
  v.metadata({ ref: 'JobsettedServerSpec' }),
)

export type JobsettedServerSpec = v.InferOutput<typeof JobsettedServerSpecSchema>

export const MessageSetSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description("This is proto2's version of MessageSet.")),
  v.metadata({ ref: 'MessageSet' }),
)

export type MessageSet = v.InferOutput<typeof MessageSetSchema>

export const RpcOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requestExtensions: v.pipe(
          MessageSetSchema,
          v.description(
            "The RPC's request extensions (i.e. RPC::request_extensions(), a.k.a. the Stubby side channel) will be merged with the specified [request_extensions]. When Triggers are batched, the RPC's request extensions will be merged with all of the [request_extensions] of the Triggers in the batch. Note that merging of request extensions follows standard protocol buffer semantics; values of singular fields override previous values, and values of repeated fields are appended (In the case of Triggers, Triggers with later fire times will be merged after Triggers with earlier fire times in the same batch). It is not advised to specify extensions with repeated fields on batchable Triggers.",
          ),
        ),
      }),
    ),
    v.description('Options for Triggers dispatched via RPC.'),
  ),
  v.metadata({ ref: 'RpcOptions' }),
)

export type RpcOptions = v.InferOutput<typeof RpcOptionsSchema>

export const TriggerActionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.picklist([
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
      ]),
      data: v.pipe(
        v.string(),
        v.description('Clients should use extensions on the Trigger message instead.'),
      ),
      dataInt: v.string(),
    }),
  ),
  v.metadata({ ref: 'TriggerAction' }),
)

export type TriggerAction = v.InferOutput<typeof TriggerActionSchema>

export const TriggerKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instanceId: v.pipe(
          v.string(),
          v.description(
            'Identifier to distinguish multiple Triggers of the same type (per message or per account).',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A non-empty string that identifies the type of Trigger. Triggers of the same type may be batched together. The universe of values for the type field should be finite as it is used as a stats key.',
          ),
        ),
      }),
    ),
    v.description(
      'A TriggerKey (type + instance_id) uniquely identifies a trigger within a message for a message-trigger and within an account for an account-trigger.',
    ),
  ),
  v.metadata({ ref: 'TriggerKey' }),
)

export type TriggerKey = v.InferOutput<typeof TriggerKeySchema>

export const TriggerSchema = v.pipe(
  v.partial(
    v.object({
      actionType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Each dispatcher should use an enum to for the actions that it supports. If a dispatcher has only one action, this does not need to be set. (It can be expanded later, defining the default behaviour as type 0.) For purposes such as batching, the type of a trigger is (dispatcher, action_type).',
        ),
      ),
      batchTimeUs: v.pipe(
        v.string(),
        v.description(
          'Maximum possible delay in micros that can be tolerated so triggers can be batched, which makes processing more efficient compared to firing triggers individually. Note that the actual fire time will be somewhere in the timerange interval [fire_time_us, fire_time_us + batch_time_us).',
        ),
      ),
      dispatchId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('Must be set for DISPATCHER_STUBBY_DISPATCHER.'),
      ),
      dispatcher: v.pipe(
        v.picklist([
          'DISPATCHER_COPROC',
          'DISPATCHER_JOBSETTED_PRIMARY',
          'DISPATCHER_STRATUS',
          'DISPATCHER_TASKS_SERVER',
          'DISPATCHER_STUBBY_DISPATCHER',
          'DISPATCHER_CS',
        ]),
        v.description('Which server should interpret action_type.'),
      ),
      fireTimeUs: v.pipe(
        v.string(),
        v.description(
          'Earliest time to fire at in microseconds. The actual time that the trigger will fire will be in the timerange: [fire_time_us, fire_time_us + batch_time_us).',
        ),
      ),
      jobsettedServerSpec: v.pipe(
        JobsettedServerSpecSchema,
        v.description('Must be set for DISPATCHER_JOBSETTED_PRIMARY.'),
      ),
      key: v.pipe(v.string(), v.description('The trigger key, if applicable.')),
      rpcOptions: RpcOptionsSchema,
      sliceFireTimeUs: v.pipe(
        v.string(),
        v.description(
          'The slice_fire_time_us is automatically computed and stored as part of the trigger write. It represents the exact fire time at which the trigger will be queued to fire and will satisfy fire_time_us < slice_fire_time_us <= fire_time_us + batch_time_us Triggers have an index row in the slice trigger index with the row prefix matching this time. Note that this field is internal to gmail_cp and is ignored if set by external clients when adding / updating triggers.',
        ),
      ),
      triggerAction: v.pipe(
        TriggerActionSchema,
        v.description('Trigger action to perform. This should always be set.'),
      ),
      triggerKey: v.pipe(
        TriggerKeySchema,
        v.description(
          'The TriggerKey will uniquely determine a trigger within a given context. A context is a single message for message triggers or a single account for account triggers.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TriggersSchema = v.pipe(
  v.partial(
    v.object({ triggers: v.pipe(v.array(TriggerSchema), v.description('A list of triggers.')) }),
  ),
  v.metadata({ ref: 'Triggers' }),
)

export type Triggers = v.InferOutput<typeof TriggersSchema>

export const FuseboxItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: AttributesSchema,
        creationTimeMicroseconds: v.pipe(
          v.string(),
          v.description('The creation time of the Item in micro seconds.'),
        ),
        history: HistorySchema,
        itemKey: v.pipe(
          MultiKeySchema,
          v.description(
            'The key is used to refer to an item. Note that every field of the MultiKey is unique to the Item, and thus the Item can be looked up by any of the fields.',
          ),
        ),
        labels: LabelsSchema,
        lastModificationTimeUs: v.pipe(
          v.string(),
          v.description(
            'The modification time of the Item in micro seconds. Modifications to the message include label addition, deletion, etc.',
          ),
        ),
        lockerReferences: v.pipe(
          ReferencesSchema,
          v.description('go/lockpicker Locker counterpart of references.'),
        ),
        matchInfo: MatchInfoSchema,
        parts: v.pipe(
          ItemPartsSchema,
          v.description(
            'Type-specific data are represented as extensions to the ItemParts message.',
          ),
        ),
        readTs: v.pipe(
          v.string(),
          v.description(
            'The read timestamp at which this item was read. This is a temporary field used to check if two items streamed during dual reading were read at the same timestamp. This will be populated by Fusebox RPCs. "DO NOT USE UNLESS YOU TALK TO FUSEBOX TEAM (gmail-fusebox@)".',
          ),
        ),
        references: v.pipe(
          ReferencesSchema,
          v.description(
            'References to attachments, video attachments in Youtube and Hangout messages.',
          ),
        ),
        snippet: v.pipe(
          v.string(),
          v.description('The snippet is a brief bit of text describing this item.'),
        ),
        threadKey: v.pipe(
          MultiKeySchema,
          v.description('The key of the Thread with which this Item is associated.'),
        ),
        threadLocator: v.pipe(
          v.string(),
          v.description(
            'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
          ),
        ),
        triggers: TriggersSchema,
        version: v.pipe(
          v.string(),
          v.description('The latest history operation id that resulted in a mutation of the item.'),
        ),
      }),
    ),
    v.description(
      'The Item message is the read interface for user data (traditionally referred to as a "message", such as a mail message or a chat message, but generalized to encompass other types such as tasks) and stored in Tingle. Each Item is associated with a single Thread. An Item contains three classes of data. (1): Item "fields" are common to items of all message types (e.g. mail, chat, task, etc.) and are identified by the ItemFieldSpec.FetchType enum when fetching Items. (2): Item "attributes" represent data associated with an Item that is stored on behalf of the client but to which the fusebox and storage layers are otherwise agnostic. (3): Item "parts" are application-defined protocol buffers that affect how the Item is indexed. Item parts are referenced as extensions to the ItemParts message. By default the application specifies the index terms associated with an Item part. For performance sensitive applications, the storage layer can be modified to understand and index data types natively.',
    ),
  ),
  v.metadata({ ref: 'FuseboxItem' }),
)

export type FuseboxItem = v.InferOutput<typeof FuseboxItemSchema>

export const RankSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        primary: v.pipe(
          v.string(),
          v.description(
            'The primary rank is the most significant rank member. This rank element should always be present. Items with higher primary rank are always considered of higher rank than those of lower primary rank.',
          ),
        ),
        secondary: v.pipe(
          v.string(),
          v.description(
            'The secondary rank may be used to rank items of identical primary rank. This rank element should always be present.',
          ),
        ),
      }),
    ),
    v.description(
      'The rank contains a tuple of numbers which may be used as a general sort order. The rank should be treated as an ordered set of numbers, where the ordering is done in descending order of the most significant rank member. For example, given the following ranks described as (primary, secondary): (1,1), (1,2), (2,2) (2,1) The descending rank-order is: (2,2) > (2,1) > (1,2) > (1,1)',
    ),
  ),
  v.metadata({ ref: 'Rank' }),
)

export type Rank = v.InferOutput<typeof RankSchema>

export const FuseboxItemThreadMatchInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterId: v.pipe(
          v.string(),
          v.description(
            'If SearchQuery.Options.Clustering is present, the query will be treated as a cluster query, and this field may be populated with the cluster ID of the cluster to which this thread belongs, if any. The cluster ID will be a label on the message.',
          ),
        ),
        lastMatchingItemId: v.pipe(
          v.string(),
          v.description(
            'The server id of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
          ),
        ),
        lastMatchingItemKey: v.pipe(
          MultiKeySchema,
          v.description(
            'The MultiKey of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
          ),
        ),
        matchingItemKey: v.pipe(
          v.array(MultiKeySchema),
          v.description(
            'If SearchQuery.Options.compute_matching_items_per_thread, this field will contain the keys of all items that matched the query, in ascending order. Note that this option requires extra computation.',
          ),
        ),
        rank: v.pipe(
          RankSchema,
          v.description(
            'The rank of this ItemThread in the result set of the query. This rank may be used to sort ItemThreads in proper order. Ranks are specific to a query, and stable for a given query at a specific time.',
          ),
        ),
      }),
    ),
    v.description(
      'In the context of a search, the MatchInfo contains information about which Items matched the query.',
    ),
  ),
  v.metadata({ ref: 'FuseboxItemThreadMatchInfo' }),
)

export type FuseboxItemThreadMatchInfo = v.InferOutput<typeof FuseboxItemThreadMatchInfoSchema>

export const GetCustomerIndexStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      averageIndexedItemCount: v.pipe(
        v.string(),
        v.description('Average item count for the given date range for which billing is done.'),
      ),
      stats: v.pipe(
        v.array(CustomerIndexStatsSchema),
        v.description('Summary of indexed item counts, one for each day in the requested range.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetCustomerIndexStatsResponse' }),
)

export type GetCustomerIndexStatsResponse = v.InferOutput<
  typeof GetCustomerIndexStatsResponseSchema
>

export const GetCustomerQueryStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      stats: v.array(CustomerQueryStatsSchema),
      totalQueryCount: v.pipe(
        v.string(),
        v.description('Total successful query count (status code 200) for the given date range.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetCustomerQueryStatsResponse' }),
)

export type GetCustomerQueryStatsResponse = v.InferOutput<
  typeof GetCustomerQueryStatsResponseSchema
>

export const GetCustomerSearchApplicationStatsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        averageSearchApplicationCount: v.pipe(
          v.string(),
          v.description('Average search application count for the given date range.'),
        ),
        stats: v.pipe(
          v.array(CustomerSearchApplicationStatsSchema),
          v.description('Search application stats by date.'),
        ),
      }),
    ),
    v.description('Response format for search application stats for a customer.'),
  ),
  v.metadata({ ref: 'GetCustomerSearchApplicationStatsResponse' }),
)

export type GetCustomerSearchApplicationStatsResponse = v.InferOutput<
  typeof GetCustomerSearchApplicationStatsResponseSchema
>

export const GetCustomerSessionStatsResponseSchema = v.pipe(
  v.partial(v.object({ stats: v.array(CustomerSessionStatsSchema) })),
  v.metadata({ ref: 'GetCustomerSessionStatsResponse' }),
)

export type GetCustomerSessionStatsResponse = v.InferOutput<
  typeof GetCustomerSessionStatsResponseSchema
>

export const GetCustomerUserStatsResponseSchema = v.pipe(
  v.partial(v.object({ stats: v.array(CustomerUserStatsSchema) })),
  v.metadata({ ref: 'GetCustomerUserStatsResponse' }),
)

export type GetCustomerUserStatsResponse = v.InferOutput<typeof GetCustomerUserStatsResponseSchema>

export const GetDataSourceIndexStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      averageIndexedItemCount: v.pipe(
        v.string(),
        v.description('Average item count for the given date range for which billing is done.'),
      ),
      stats: v.pipe(
        v.array(DataSourceIndexStatsSchema),
        v.description('Summary of indexed item counts, one for each day in the requested range.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetDataSourceIndexStatsResponse' }),
)

export type GetDataSourceIndexStatsResponse = v.InferOutput<
  typeof GetDataSourceIndexStatsResponseSchema
>

export const SearchApplicationQueryStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          DateSchema,
          v.description(
            'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
          ),
        ),
        queryCountByStatus: v.array(QueryCountByStatusSchema),
      }),
    ),
    v.description('Search application level query stats per date'),
  ),
  v.metadata({ ref: 'SearchApplicationQueryStats' }),
)

export type SearchApplicationQueryStats = v.InferOutput<typeof SearchApplicationQueryStatsSchema>

export const GetSearchApplicationQueryStatsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stats: v.pipe(
          v.array(SearchApplicationQueryStatsSchema),
          v.description('Query stats per date for a search application.'),
        ),
        totalQueryCount: v.pipe(
          v.string(),
          v.description('Total successful query count (status code 200) for the given date range.'),
        ),
      }),
    ),
    v.description(
      'Response format for getting query stats for a search application between given dates.',
    ),
  ),
  v.metadata({ ref: 'GetSearchApplicationQueryStatsResponse' }),
)

export type GetSearchApplicationQueryStatsResponse = v.InferOutput<
  typeof GetSearchApplicationQueryStatsResponseSchema
>

export const SearchApplicationSessionStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
        ),
      ),
      searchSessionsCount: v.pipe(
        v.string(),
        v.description('The count of search sessions on the day'),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchApplicationSessionStats' }),
)

export type SearchApplicationSessionStats = v.InferOutput<
  typeof SearchApplicationSessionStatsSchema
>

export const GetSearchApplicationSessionStatsResponseSchema = v.pipe(
  v.partial(v.object({ stats: v.array(SearchApplicationSessionStatsSchema) })),
  v.metadata({ ref: 'GetSearchApplicationSessionStatsResponse' }),
)

export type GetSearchApplicationSessionStatsResponse = v.InferOutput<
  typeof GetSearchApplicationSessionStatsResponseSchema
>

export const SearchApplicationUserStatsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
        ),
      ),
      oneDayActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past one day'),
      ),
      sevenDaysActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past seven days'),
      ),
      thirtyDaysActiveUsersCount: v.pipe(
        v.string(),
        v.description('The count of unique active users in the past thirty days'),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchApplicationUserStats' }),
)

export type SearchApplicationUserStats = v.InferOutput<typeof SearchApplicationUserStatsSchema>

export const GetSearchApplicationUserStatsResponseSchema = v.pipe(
  v.partial(v.object({ stats: v.array(SearchApplicationUserStatsSchema) })),
  v.metadata({ ref: 'GetSearchApplicationUserStatsResponse' }),
)

export type GetSearchApplicationUserStatsResponse = v.InferOutput<
  typeof GetSearchApplicationUserStatsResponseSchema
>

export const IdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creatorUserId: v.pipe(
          v.string(),
          v.description(
            'The User account in which the DirEntry was originally created. If name_space==GAIA, then it\'s the gaia_id of the user this id is referring to. This field should really be called the "bucket ID", not the creator ID. In some circumstances, such as copying a Google Docs file, a user can create an item in a different user\'s bucket, so it should not be relied upon for anything other than bucket location. To look up the requesting user who initially created item, use the `creator_id` DirEntry field instead.',
          ),
        ),
        localId: v.pipe(
          v.string(),
          v.description(
            "The local identifier for the DirEntry (local to the creator's account). local_id + app_name is guaranteed to be unique within the creator account, but not across all User accounts. The string is case sensitive. Ignore if name_space==GAIA. NB For name_space==COSMO, all local_id's should be defined in google3/java/com/google/storage/cosmo/server/api/SpecialObjectIds.java as they have a special predefined meaning. See cosmo.client.CosmoIdFactory.createObjectId(long,String) for IMPORTANT recommendations when generating IDs.",
          ),
        ),
        nameSpace: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The name space in which this id is unique (typically the application that created it). Values should be drawn from the above enum, but for experimentation, use values greater than 1000.',
          ),
        ),
      }),
    ),
    v.description(
      'Identifies a particular object, including both Users and DirEntries. This Id is unique across the entire server instance, such as the production or qa instance.',
    ),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const ShareScopeSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description(
          'If scope is DOMAIN, this field contains the dasher domain, for example "google.com".',
        ),
      ),
      scope: v.pipe(
        v.picklist(['UNKNOWN', 'PRIVATE', 'LIMITED', 'EXTENDED', 'DASHER_DOMAIN', 'PUBLIC']),
        v.description('The scope to which the content was shared.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareScope' }),
)

export type ShareScope = v.InferOutput<typeof ShareScopeSchema>

export const GoogleDocsResultInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attachmentSha1: v.pipe(
          v.string(),
          v.description('The SHA1 hash of the object in Drive, if any.'),
        ),
        cosmoId: v.pipe(
          IdSchema,
          v.description(
            'The storage identifier for the object in Cosmo. This field is intended to used by Stratus/Moonshine integration only. It should not be exposed externally (please refer to encrypted_id for that purpose).',
          ),
        ),
        cosmoNameSpace: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'For Cosmo objects, the Cosmo namespace the object was in. This allows downstream clients to identify whether a document was created in Writely or Kix, Presently or Punch, or whether it was uploaded from GDrive. See storage_cosmo.Id.NAME_SPACE for a list of all Cosmo name spaces.',
          ),
        ),
        encryptedId: v.pipe(
          v.string(),
          v.description(
            'The encrypted (user-visible) id of this object. Knowing the id is sufficient to create a canonical URL for this document.',
          ),
        ),
        mimeType: v.pipe(v.string(), v.description('The mimetype of the document.')),
        shareScope: v.pipe(
          ShareScopeSchema,
          v.description('The visibility indicator in the UI will be based upon this.'),
        ),
      }),
    ),
    v.description(
      'A message containing information about a specific result. This information is passed to the scorer and beyond; in particular, GWS relies on it to format the result in the UI. Split from GoogleDocsMetadata in case we later want to reuse the message.',
    ),
  ),
  v.metadata({ ref: 'GoogleDocsResultInfo' }),
)

export type GoogleDocsResultInfo = v.InferOutput<typeof GoogleDocsResultInfoSchema>

export const VideoInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Duration of the video in milliseconds. This field can be absent for recently uploaded video or inaccurate sometimes.',
          ),
        ),
      }),
    ),
    v.description('Next tag: 2'),
  ),
  v.metadata({ ref: 'VideoInfo' }),
)

export type VideoInfo = v.InferOutput<typeof VideoInfoSchema>

export const TypeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        videoInfo: v.pipe(
          VideoInfoSchema,
          v.description('Contains additional video information only if document_type is VIDEO.'),
        ),
      }),
    ),
    v.description('Next tag: 2'),
  ),
  v.metadata({ ref: 'TypeInfo' }),
)

export type TypeInfo = v.InferOutput<typeof TypeInfoSchema>

export const GoogleDocsMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aclInfo: v.pipe(
          AclInfoSchema,
          v.description('Contains number of users and groups which can access the document.'),
        ),
        documentType: v.pipe(
          v.picklist([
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
          ]),
          v.description('The conceptual type (presentation, document, etc.) of this document.'),
        ),
        fileExtension: v.pipe(
          v.string(),
          v.description(
            'The file extension of the document. NOTE: As of October 2018 this field is not backfilled for old documents.',
          ),
        ),
        lastContentModifiedTimestamp: v.pipe(
          v.string(),
          v.description(
            'The last time this document was modified, in seconds since epoch. Only counts content modifications.',
          ),
        ),
        numSubscribers: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Contains number of subscribers for the document.'),
        ),
        numViewers: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Size of untruncated viewers list.'),
        ),
        resultInfo: v.pipe(
          GoogleDocsResultInfoSchema,
          v.description(
            "Additional per-result information, akin to Gmail's SingleThreadResponse. Note: GWS no longer seems to use this field, but there's still one reference to it for Scribe, so we can't remove it.",
          ),
        ),
        typeInfo: v.pipe(
          TypeInfoSchema,
          v.description(
            'Contains additional information about the document depending on its type.',
          ),
        ),
      }),
    ),
    v.description(
      'The corpus specific metadata for office-type documents, from Google Docs and other sources. This message is passed to the scorer and beyond. Next tag: 9',
    ),
  ),
  v.metadata({ ref: 'GoogleDocsMetadata' }),
)

export type GoogleDocsMetadata = v.InferOutput<typeof GoogleDocsMetadataSchema>

export const HtmlOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the html property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator return all items where *<value>* matches the value of any html properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for html properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'HtmlOperatorOptions' }),
)

export type HtmlOperatorOptions = v.InferOutput<typeof HtmlOperatorOptionsSchema>

export const RetrievalImportanceSchema = v.pipe(
  v.partial(
    v.object({
      importance: v.pipe(
        v.picklist(['DEFAULT', 'HIGHEST', 'HIGH', 'LOW', 'NONE']),
        v.description(
          'Indicates the ranking importance given to property when it is matched during retrieval. Once set, the token importance of a property cannot be changed.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RetrievalImportance' }),
)

export type RetrievalImportance = v.InferOutput<typeof RetrievalImportanceSchema>

export const HtmlPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          HtmlOperatorOptionsSchema,
          v.description('If set, describes how the property should be used as a search operator.'),
        ),
        retrievalImportance: v.pipe(
          RetrievalImportanceSchema,
          v.description(
            'Indicates the search quality importance of the tokens within the field when used for retrieval. Can only be set to DEFAULT or NONE.',
          ),
        ),
      }),
    ),
    v.description('The options for html properties.'),
  ),
  v.metadata({ ref: 'HtmlPropertyOptions' }),
)

export type HtmlPropertyOptions = v.InferOutput<typeof HtmlPropertyOptionsSchema>

export const HtmlValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(v.string()),
          v.description('The maximum allowable length for html values is 2048 characters.'),
        ),
      }),
    ),
    v.description('List of html values.'),
  ),
  v.metadata({ ref: 'HtmlValues' }),
)

export type HtmlValues = v.InferOutput<typeof HtmlValuesSchema>

export const IndexItemOptionsSchema = v.pipe(
  v.partial(
    v.object({
      allowUnknownGsuitePrincipals: v.pipe(
        v.boolean(),
        v.description(
          'Specifies if the index request should allow Google Workspace principals that do not exist or are deleted.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'IndexItemOptions' }),
)

export type IndexItemOptions = v.InferOutput<typeof IndexItemOptionsSchema>

export const PrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupResourceName: v.pipe(
          v.string(),
          v.description(
            'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
          ),
        ),
        gsuitePrincipal: v.pipe(
          GSuitePrincipalSchema,
          v.description('This principal is a Google Workspace user, group or domain.'),
        ),
        userResourceName: v.pipe(
          v.string(),
          v.description(
            'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
          ),
        ),
      }),
    ),
    v.description('Reference to a user, group, or domain.'),
  ),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const ItemAclSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aclInheritanceType: v.pipe(
          v.picklist(['NOT_APPLICABLE', 'CHILD_OVERRIDE', 'PARENT_OVERRIDE', 'BOTH_PERMIT']),
          v.description(
            'Sets the type of access rules to apply when an item inherits its ACL from a parent. This should always be set in tandem with the inheritAclFrom field. Also, when the inheritAclFrom field is set, this field should be set to a valid AclInheritanceType.',
          ),
        ),
        deniedReaders: v.pipe(
          v.array(PrincipalSchema),
          v.description(
            'List of principals who are explicitly denied access to the item in search results. While principals are denied access by default, use denied readers to handle exceptions and override the list allowed readers. The maximum number of elements is 100.',
          ),
        ),
        inheritAclFrom: v.pipe(
          v.string(),
          v.description(
            'The name of the item to inherit the Access Permission List (ACL) from. Note: ACL inheritance *only* provides access permissions to child items and does not define structural relationships, nor does it provide convenient ways to delete large groups of items. Deleting an ACL parent from the index only alters the access permissions of child items that reference the parent in the inheritAclFrom field. The item is still in the index, but may not visible in search results. By contrast, deletion of a container item also deletes all items that reference the container via the containerName field. The maximum length for this field is 1536 characters.',
          ),
        ),
        owners: v.pipe(
          v.array(PrincipalSchema),
          v.description(
            'Optional. List of owners for the item. This field has no bearing on document access permissions. It does, however, offer a slight ranking boosts items where the querying user is an owner. The maximum number of elements is 5.',
          ),
        ),
        readers: v.pipe(
          v.array(PrincipalSchema),
          v.description(
            'List of principals who are allowed to see the item in search results. Optional if inheriting permissions from another item or if the item is not intended to be visible, such as virtual containers. The maximum number of elements is 1000.',
          ),
        ),
      }),
    ),
    v.description(
      'Access control list information for the item. For more information see [Map ACLs](https://developers.google.com/cloud-search/docs/guides/acls).',
    ),
  ),
  v.metadata({ ref: 'ItemAcl' }),
)

export type ItemAcl = v.InferOutput<typeof ItemAclSchema>

export const UploadItemRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the content reference. The maximum length is 2048 characters.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents an upload session reference. This reference is created via upload method. This reference is valid for 30 days after its creation. Updating of item content may refer to this uploaded content via contentDataRef.',
    ),
  ),
  v.metadata({ ref: 'UploadItemRef' }),
)

export type UploadItemRef = v.InferOutput<typeof UploadItemRefSchema>

export const ItemContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentDataRef: v.pipe(
          UploadItemRefSchema,
          v.description('Upload reference ID of a previously uploaded content via write method.'),
        ),
        contentFormat: v.picklist(['UNSPECIFIED', 'HTML', 'TEXT', 'RAW']),
        hash: v.pipe(
          v.string(),
          v.description(
            'Hashing info calculated and provided by the API client for content. Can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
          ),
        ),
        inlineContent: v.pipe(
          v.string(),
          v.description(
            'Content that is supplied inlined within the update method. The maximum length is 102400 bytes (100 KiB).',
          ),
        ),
      }),
    ),
    v.description(
      'Content of an item to be indexed and surfaced by Cloud Search. Only UTF-8 encoded strings are allowed as inlineContent. If the content is uploaded and not binary, it must be UTF-8 encoded.',
    ),
  ),
  v.metadata({ ref: 'ItemContent' }),
)

export type ItemContent = v.InferOutput<typeof ItemContentSchema>

export const InteractionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        interactionTime: v.pipe(
          v.string(),
          v.description(
            'The time when the user acted on the item. If multiple actions of the same type exist for a single user, only the most recent action is recorded.',
          ),
        ),
        principal: v.pipe(PrincipalSchema, v.description('The user that acted on the item.')),
        type: v.picklist(['UNSPECIFIED', 'VIEW', 'EDIT']),
      }),
    ),
    v.description('Represents an interaction between a user and an item.'),
  ),
  v.metadata({ ref: 'Interaction' }),
)

export type Interaction = v.InferOutput<typeof InteractionSchema>

export const SearchQualityMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quality: v.pipe(
          v.number(),
          v.description(
            'An indication of the quality of the item, used to influence search quality. Value should be between 0.0 (lowest quality) and 1.0 (highest quality). The default value is 0.0.',
          ),
        ),
      }),
    ),
    v.description('Additional search quality metadata of the item.'),
  ),
  v.metadata({ ref: 'SearchQualityMetadata' }),
)

export type SearchQualityMetadata = v.InferOutput<typeof SearchQualityMetadataSchema>

export const ItemMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.pipe(
          v.string(),
          v.description(
            'The name of the container for this item. Deletion of the container item leads to automatic deletion of this item. Note: ACLs are not inherited from a container item. To provide ACL inheritance for an item, use the inheritAclFrom field. The maximum length is 1536 characters.',
          ),
        ),
        contentLanguage: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code for the item, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. The maximum length is 32 characters.',
          ),
        ),
        contextAttributes: v.pipe(
          v.array(ContextAttributeSchema),
          v.description(
            'A set of named attributes associated with the item. This can be used for influencing the ranking of the item based on the context in the request. The maximum number of elements is 10.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('The time when the item was created in the source repository.'),
        ),
        hash: v.pipe(
          v.string(),
          v.description(
            'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
          ),
        ),
        interactions: v.pipe(
          v.array(InteractionSchema),
          v.description(
            'A list of interactions for the item. Interactions are used to improve Search quality, but are not exposed to end users. The maximum number of elements is 1000.',
          ),
        ),
        keywords: v.pipe(
          v.array(v.string()),
          v.description(
            'Additional keywords or phrases that should match the item. Used internally for user generated content. The maximum number of elements is 100. The maximum length is 8192 characters.',
          ),
        ),
        mimeType: v.pipe(
          v.string(),
          v.description(
            'The original mime-type of ItemContent.content in the source repository. The maximum length is 256 characters.',
          ),
        ),
        objectType: v.pipe(
          v.string(),
          v.description(
            "The type of the item. This should correspond to the name of an object definition in the schema registered for the data source. For example, if the schema for the data source contains an object definition with name 'document', then item indexing requests for objects of that type should set objectType to 'document'. The maximum length is 256 characters.",
          ),
        ),
        searchQualityMetadata: v.pipe(
          SearchQualityMetadataSchema,
          v.description('Additional search quality metadata of the item'),
        ),
        sourceRepositoryUrl: v.pipe(
          v.string(),
          v.description(
            'Link to the source repository serving the data. Seach results apply this link to the title. Whitespace or special characters may cause Cloud Seach result links to trigger a redirect notice; to avoid this, encode the URL. The maximum length is 2048 characters.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'The title of the item. If given, this will be the displayed title of the Search result. The maximum length is 2048 characters.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('The time when the item was last modified in the source repository.'),
        ),
      }),
    ),
    v.description('Available metadata fields for the item.'),
  ),
  v.metadata({ ref: 'ItemMetadata' }),
)

export type ItemMetadata = v.InferOutput<typeof ItemMetadataSchema>

export const ProcessingErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'PROCESSING_ERROR_CODE_UNSPECIFIED',
          'MALFORMED_REQUEST',
          'UNSUPPORTED_CONTENT_FORMAT',
          'INDIRECT_BROKEN_ACL',
          'ACL_CYCLE',
        ]),
        v.description('Error code indicating the nature of the error.'),
      ),
      errorMessage: v.pipe(v.string(), v.description('The description of the error.')),
      fieldViolations: v.pipe(
        v.array(FieldViolationSchema),
        v.description(
          'In case the item fields are invalid, this field contains the details about the validation errors.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProcessingError' }),
)

export type ProcessingError = v.InferOutput<typeof ProcessingErrorSchema>

export const RepositoryErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorMessage: v.pipe(
          v.string(),
          v.description(
            'Message that describes the error. The maximum allowable length of the message is 8192 characters.',
          ),
        ),
        httpStatusCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Error codes. Matches the definition of HTTP status codes.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of error.'),
        ),
      }),
    ),
    v.description('Errors when the connector is communicating to the source repository.'),
  ),
  v.metadata({ ref: 'RepositoryError' }),
)

export type RepositoryError = v.InferOutput<typeof RepositoryErrorSchema>

export const ItemStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.picklist(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED']),
          v.description('Status code.'),
        ),
        processingErrors: v.pipe(
          v.array(ProcessingErrorSchema),
          v.description('Error details in case the item is in ERROR state.'),
        ),
        repositoryErrors: v.pipe(
          v.array(RepositoryErrorSchema),
          v.description('Repository error reported by connector.'),
        ),
      }),
    ),
    v.description("This contains item's status and any errors."),
  ),
  v.metadata({ ref: 'ItemStatus' }),
)

export type ItemStatus = v.InferOutput<typeof ItemStatusSchema>

export const IntegerValuesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ values: v.array(v.string()) })),
    v.description('List of integer values.'),
  ),
  v.metadata({ ref: 'IntegerValues' }),
)

export type IntegerValues = v.InferOutput<typeof IntegerValuesSchema>

export const TextValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(
          v.array(v.string()),
          v.description('The maximum allowable length for text values is 2048 characters.'),
        ),
      }),
    ),
    v.description('List of text values.'),
  ),
  v.metadata({ ref: 'TextValues' }),
)

export type TextValues = v.InferOutput<typeof TextValuesSchema>

export const TimestampValuesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ values: v.array(v.string()) })),
    v.description('List of timestamp values.'),
  ),
  v.metadata({ ref: 'TimestampValues' }),
)

export type TimestampValues = v.InferOutput<typeof TimestampValuesSchema>

type StructuredDataObjectType = {
  properties?: v.InferOutput<typeof NamedPropertySchema>[] | undefined
}

export const StructuredDataObjectSchema: v.GenericSchema<StructuredDataObjectType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          v.array(v.lazy(() => NamedPropertySchema)),
          v.description('The properties for the object. The maximum number of elements is 1000.'),
        ),
      }),
    ),
    v.description('A structured data object consisting of named properties.'),
  ),
  v.metadata({ ref: 'StructuredDataObject' }),
)

export type StructuredDataObject = v.InferOutput<typeof StructuredDataObjectSchema>

type NamedPropertyType = {
  booleanValue?: boolean | undefined
  dateValues?: v.InferOutput<typeof DateValuesSchema> | undefined
  doubleValues?: v.InferOutput<typeof DoubleValuesSchema> | undefined
  enumValues?: v.InferOutput<typeof EnumValuesSchema> | undefined
  htmlValues?: v.InferOutput<typeof HtmlValuesSchema> | undefined
  integerValues?: v.InferOutput<typeof IntegerValuesSchema> | undefined
  name?: string | undefined
  objectValues?: v.InferOutput<typeof ObjectValuesSchema> | undefined
  textValues?: v.InferOutput<typeof TextValuesSchema> | undefined
  timestampValues?: v.InferOutput<typeof TimestampValuesSchema> | undefined
}

export const NamedPropertySchema: v.GenericSchema<NamedPropertyType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanValue: v.boolean(),
        dateValues: DateValuesSchema,
        doubleValues: DoubleValuesSchema,
        enumValues: EnumValuesSchema,
        htmlValues: HtmlValuesSchema,
        integerValues: IntegerValuesSchema,
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
          ),
        ),
        objectValues: v.lazy(() => ObjectValuesSchema),
        textValues: TextValuesSchema,
        timestampValues: TimestampValuesSchema,
      }),
    ),
    v.description(
      'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
    ),
  ),
  v.metadata({ ref: 'NamedProperty' }),
)

export type NamedProperty = v.InferOutput<typeof NamedPropertySchema>

type ObjectValuesType = { values?: v.InferOutput<typeof StructuredDataObjectSchema>[] | undefined }

export const ObjectValuesSchema: v.GenericSchema<ObjectValuesType> = v.pipe(
  v.pipe(
    v.partial(v.object({ values: v.array(v.lazy(() => StructuredDataObjectSchema)) })),
    v.description('List of object values.'),
  ),
  v.metadata({ ref: 'ObjectValues' }),
)

export type ObjectValues = v.InferOutput<typeof ObjectValuesSchema>

export const ItemStructuredDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hash: v.pipe(
          v.string(),
          v.description(
            'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
          ),
        ),
        object: v.pipe(
          StructuredDataObjectSchema,
          v.description(
            'The structured data object that should conform to a registered object definition in the schema for the data source.',
          ),
        ),
      }),
    ),
    v.description('Available structured data fields for the item.'),
  ),
  v.metadata({ ref: 'ItemStructuredData' }),
)

export type ItemStructuredData = v.InferOutput<typeof ItemStructuredDataSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acl: v.pipe(ItemAclSchema, v.description('Access control list for this item.')),
        content: v.pipe(
          ItemContentSchema,
          v.description('Item content to be indexed and made text searchable.'),
        ),
        itemType: v.pipe(
          v.picklist(['UNSPECIFIED', 'CONTENT_ITEM', 'CONTAINER_ITEM', 'VIRTUAL_CONTAINER_ITEM']),
          v.description('The type for this item.'),
        ),
        metadata: v.pipe(ItemMetadataSchema, v.description('The metadata information.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the Item. Format: datasources/{source_id}/items/{item_id} This is a required field. The maximum length is 1536 characters.',
          ),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'Additional state connector can store for this item. The maximum length is 10000 bytes.',
          ),
        ),
        queue: v.pipe(
          v.string(),
          v.description('Queue this item belongs to. The maximum length is 100 characters.'),
        ),
        status: v.pipe(ItemStatusSchema, v.description('Status of the item. Output only field.')),
        structuredData: v.pipe(
          ItemStructuredDataSchema,
          v.description(
            'The structured data for the item that should conform to a registered object definition in the schema for the data source.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            "Required. The indexing system stores the version from the datasource as a byte string and compares the Item version in the index to the version of the queued Item using lexical ordering. Cloud Search Indexing won't index or delete any queued item with a version value that is less than or equal to the version of the currently indexed item. The maximum length for this field is 1024 bytes. For information on how item version affects the deletion process, refer to [Handle revisions after manual deletes](https://developers.google.com/cloud-search/docs/guides/operations).",
          ),
        ),
      }),
    ),
    v.description(
      'Represents a single object that is an item in the search index, such as a file, folder, or a database record.',
    ),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const IndexItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectorName: v.pipe(
        v.string(),
        v.description(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
      ),
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      indexItemOptions: IndexItemOptionsSchema,
      item: v.pipe(
        ItemSchema,
        v.description('The name of the item. Format: datasources/{source_id}/items/{item_id}'),
      ),
      mode: v.pipe(
        v.picklist(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']),
        v.description('Required. The RequestMode for this request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'IndexItemRequest' }),
)

export type IndexItemRequest = v.InferOutput<typeof IndexItemRequestSchema>

export const InitializeCustomerRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Request message for `InitializeCustomer` method.'),
  ),
  v.metadata({ ref: 'InitializeCustomerRequest' }),
)

export type InitializeCustomerRequest = v.InferOutput<typeof InitializeCustomerRequestSchema>

export const IntegerOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        greaterThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the integer property using the greater-than operator. For example, if greaterThanOperatorName is *priorityabove* and the property's name is *priorityVal*, then queries like *priorityabove:<value>* show results only where the value of the property named *priorityVal* is greater than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        lessThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the integer property using the less-than operator. For example, if lessThanOperatorName is *prioritybelow* and the property's name is *priorityVal*, then queries like *prioritybelow:<value>* show results only where the value of the property named *priorityVal* is less than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the integer property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for integer properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'IntegerOperatorOptions' }),
)

export type IntegerOperatorOptions = v.InferOutput<typeof IntegerOperatorOptionsSchema>

export const IntegerPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        integerFacetingOptions: v.pipe(
          IntegerFacetingOptionsSchema,
          v.description(
            'If set, describes integer faceting options for the given integer property. The corresponding integer property should be marked isFacetable.',
          ),
        ),
        maximumValue: v.pipe(
          v.string(),
          v.description(
            'The maximum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values greater than the maximum are accepted and ranked with the same weight as items indexed with the maximum value.',
          ),
        ),
        minimumValue: v.pipe(
          v.string(),
          v.description(
            'The minimum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values less than the minimum are accepted and ranked with the same weight as items indexed with the minimum value.',
          ),
        ),
        operatorOptions: v.pipe(
          IntegerOperatorOptionsSchema,
          v.description('If set, describes how the integer should be used as a search operator.'),
        ),
        orderedRanking: v.pipe(
          v.picklist(['NO_ORDER', 'ASCENDING', 'DESCENDING']),
          v.description(
            'Used to specify the ordered ranking for the integer. Can only be used if isRepeatable is false.',
          ),
        ),
      }),
    ),
    v.description('The options for integer properties.'),
  ),
  v.metadata({ ref: 'IntegerPropertyOptions' }),
)

export type IntegerPropertyOptions = v.InferOutput<typeof IntegerPropertyOptionsSchema>

export const ItemThreadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterInfo: ClusterInfoSchema,
        item: v.pipe(
          v.array(FuseboxItemSchema),
          v.description(
            'The Items in the ItemThread. In the context of a search, the list of Items may be a subset of those that logically belong to the ItemThread. The details of which items are included are available in the ItemThreadView returned in the overall rpc response.',
          ),
        ),
        lastItemId: v.pipe(
          v.string(),
          v.description(
            'The server id of the last item returned in the ItemThread. This can be deduced from the [item] list but is provided for convenience. When manually constructing an ItemThreadViewSpec to perform operations on the ItemThread, this value can be used as the [high_item_id_watermark].',
          ),
        ),
        matchInfo: FuseboxItemThreadMatchInfoSchema,
        snippet: v.pipe(
          v.string(),
          v.description(
            'A snippet summarizing the thread. This field is only populated for searches.',
          ),
        ),
        threadKey: v.pipe(
          MultiKeySchema,
          v.description(
            'The MultiKey that identifies this thread. This value never changes, i.e. remains constant across modifications to the thread, including addition, relabeling, or deletion of contained Items. As such, the thread key may not necessarily correspond to the key of an contained Item. Legacy note: The "server_id" of the thread key is equivalent to the notion of the "original thread id" in the CSS API.',
          ),
        ),
        threadLocator: v.pipe(
          v.string(),
          v.description(
            'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
          ),
        ),
        topicState: v.pipe(TopicStateSchema, v.description('Next available id : 10')),
        version: v.pipe(
          v.string(),
          v.description(
            'The latest history operation id that resulted in a mutation of any item in the thread.',
          ),
        ),
      }),
    ),
    v.description(
      'An ItemThread is an ordered list of Items. An ItemThread corresponds to a "conversation" in the context of mail. An Item belongs to exactly one ItemThread.',
    ),
  ),
  v.metadata({ ref: 'ItemThread' }),
)

export type ItemThread = v.InferOutput<typeof ItemThreadSchema>

export const ListDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      sources: v.array(DataSourceSchema),
    }),
  ),
  v.metadata({ ref: 'ListDataSourceResponse' }),
)

export type ListDataSourceResponse = v.InferOutput<typeof ListDataSourceResponseSchema>

export const ListItemNamesForUnmappedIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      itemNames: v.array(v.string()),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListItemNamesForUnmappedIdentityResponse' }),
)

export type ListItemNamesForUnmappedIdentityResponse = v.InferOutput<
  typeof ListItemNamesForUnmappedIdentityResponseSchema
>

export const ListItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.array(ItemSchema),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ListItemsResponse' }),
)

export type ListItemsResponse = v.InferOutput<typeof ListItemsResponseSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(OperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'ListOperationsResponse' }),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const QueryOperatorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Display name of the operator')),
        enumValues: v.pipe(
          v.array(v.string()),
          v.description(
            'Potential list of values for the opeatror field. This field is only filled when we can safely enumerate all the possible values of this operator.',
          ),
        ),
        greaterThanOperatorName: v.pipe(
          v.string(),
          v.description(
            'Indicates the operator name that can be used to isolate the property using the greater-than operator.',
          ),
        ),
        isFacetable: v.pipe(v.boolean(), v.description('Can this operator be used to get facets.')),
        isRepeatable: v.pipe(
          v.boolean(),
          v.description('Indicates if multiple values can be set for this property.'),
        ),
        isReturnable: v.pipe(
          v.boolean(),
          v.description(
            'Will the property associated with this facet be returned as part of search results.',
          ),
        ),
        isSortable: v.pipe(
          v.boolean(),
          v.description('Can this operator be used to sort results.'),
        ),
        isSuggestable: v.pipe(v.boolean(), v.description('Can get suggestions for this field.')),
        lessThanOperatorName: v.pipe(
          v.string(),
          v.description(
            'Indicates the operator name that can be used to isolate the property using the less-than operator.',
          ),
        ),
        objectType: v.pipe(
          v.string(),
          v.description(
            'The name of the object corresponding to the operator. This field is only filled for schema-specific operators, and is unset for common operators.',
          ),
        ),
        operatorName: v.pipe(v.string(), v.description('The name of the operator.')),
        type: v.pipe(
          v.picklist([
            'UNKNOWN',
            'INTEGER',
            'DOUBLE',
            'TIMESTAMP',
            'BOOLEAN',
            'ENUM',
            'DATE',
            'TEXT',
            'HTML',
          ]),
          v.description('The type of the operator.'),
        ),
      }),
    ),
    v.description('The definition of a operator that can be used in a Search/Suggest request.'),
  ),
  v.metadata({ ref: 'QueryOperator' }),
)

export type QueryOperator = v.InferOutput<typeof QueryOperatorSchema>

export const QuerySourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('Display name of the data source.')),
        operators: v.pipe(
          v.array(QueryOperatorSchema),
          v.description('List of all operators applicable for this source.'),
        ),
        shortName: v.pipe(
          v.string(),
          v.description(
            "A short name or alias for the source. This value can be used with the 'source' operator.",
          ),
        ),
        source: v.pipe(SourceSchema, v.description('The name of the source')),
      }),
    ),
    v.description('List of sources that the user can search using the query API.'),
  ),
  v.metadata({ ref: 'QuerySource' }),
)

export type QuerySource = v.InferOutput<typeof QuerySourceSchema>

export const ListQuerySourcesResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ nextPageToken: v.string(), sources: v.array(QuerySourceSchema) })),
    v.description('List sources response.'),
  ),
  v.metadata({ ref: 'ListQuerySourcesResponse' }),
)

export type ListQuerySourcesResponse = v.InferOutput<typeof ListQuerySourcesResponseSchema>

export const SortOptionsSchema = v.pipe(
  v.partial(
    v.object({
      operatorName: v.pipe(
        v.string(),
        v.description(
          'The name of the operator corresponding to the field to sort on. The corresponding property must be marked as sortable.',
        ),
      ),
      sortOrder: v.pipe(
        v.picklist(['ASCENDING', 'DESCENDING']),
        v.description('Ascending is the default sort order'),
      ),
    }),
  ),
  v.metadata({ ref: 'SortOptions' }),
)

export type SortOptions = v.InferOutput<typeof SortOptionsSchema>

export const QueryInterpretationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        forceDisableSupplementalResults: v.pipe(
          v.boolean(),
          v.description(
            'Set this flag to disable supplemental results retrieval, setting a flag here will not retrieve supplemental results for queries associated with a given search application. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for supplemental results.',
          ),
        ),
        forceVerbatimMode: v.pipe(
          v.boolean(),
          v.description(
            'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental results retrieval, and usage of synonyms including custom ones. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for verbatim mode.',
          ),
        ),
      }),
    ),
    v.description('Default options to interpret user query.'),
  ),
  v.metadata({ ref: 'QueryInterpretationConfig' }),
)

export type QueryInterpretationConfig = v.InferOutput<typeof QueryInterpretationConfigSchema>

export const ScoringConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disableFreshness: v.pipe(
          v.boolean(),
          v.description(
            'Whether to use freshness as a ranking signal. By default, freshness is used as a ranking signal. Note that this setting is not available in the Admin UI.',
          ),
        ),
        disablePersonalization: v.pipe(
          v.boolean(),
          v.description(
            'Whether to personalize the results. By default, personal signals will be used to boost results.',
          ),
        ),
      }),
    ),
    v.description(
      'Scoring configurations for a source while processing a Search or Suggest request.',
    ),
  ),
  v.metadata({ ref: 'ScoringConfig' }),
)

export type ScoringConfig = v.InferOutput<typeof ScoringConfigSchema>

export const SourceCrowdingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        numResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of results allowed from a datasource in a result page as long as results from other sources are not exhausted. Value specified must not be negative. A default value is used if this value is equal to 0. To disable crowding, set the value greater than 100.',
          ),
        ),
        numSuggestions: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of suggestions allowed from a source. No limits will be set on results if this value is less than or equal to 0.',
          ),
        ),
      }),
    ),
    v.description(
      'Set search results crowding limits. Crowding is a situation in which multiple results from the same source or host "crowd out" other results, diminishing the quality of search for users. To foster better search quality and source diversity in search results, you can set a condition to reduce repetitive results by source.',
    ),
  ),
  v.metadata({ ref: 'SourceCrowdingConfig' }),
)

export type SourceCrowdingConfig = v.InferOutput<typeof SourceCrowdingConfigSchema>

export const SourceScoringConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceImportance: v.pipe(
          v.picklist(['DEFAULT', 'LOW', 'HIGH']),
          v.description('Importance of the source.'),
        ),
      }),
    ),
    v.description(
      'Set the scoring configuration. This allows modifying the ranking of results for a source.',
    ),
  ),
  v.metadata({ ref: 'SourceScoringConfig' }),
)

export type SourceScoringConfig = v.InferOutput<typeof SourceScoringConfigSchema>

export const SourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        crowdingConfig: v.pipe(
          SourceCrowdingConfigSchema,
          v.description('The crowding configuration for the source.'),
        ),
        scoringConfig: v.pipe(
          SourceScoringConfigSchema,
          v.description('The scoring configuration for the source.'),
        ),
        source: v.pipe(
          SourceSchema,
          v.description('The source for which this configuration is to be used.'),
        ),
      }),
    ),
    v.description('Configurations for a source while processing a Search or Suggest request.'),
  ),
  v.metadata({ ref: 'SourceConfig' }),
)

export type SourceConfig = v.InferOutput<typeof SourceConfigSchema>

export const SearchApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceRestrictions: v.pipe(
          v.array(DataSourceRestrictionSchema),
          v.description(
            'Retrictions applied to the configurations. The maximum number of elements is 10.',
          ),
        ),
        defaultFacetOptions: v.pipe(
          v.array(FacetOptionsSchema),
          v.description(
            'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          ),
        ),
        defaultSortOptions: v.pipe(
          SortOptionsSchema,
          v.description('The default options for sorting the search results'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Display name of the Search Application. The maximum length is 300 characters.',
          ),
        ),
        enableAuditLog: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the Search Application. Format: searchapplications/{application_id}.',
          ),
        ),
        operationIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
          ),
          v.metadata({ readOnly: true }),
        ),
        queryInterpretationConfig: v.pipe(
          QueryInterpretationConfigSchema,
          v.description('The default options for query interpretation'),
        ),
        returnResultThumbnailUrls: v.pipe(
          v.boolean(),
          v.description(
            'With each result we should return the URI for its thumbnail (when applicable)',
          ),
        ),
        scoringConfig: v.pipe(
          ScoringConfigSchema,
          v.description('Configuration for ranking results.'),
        ),
        sourceConfig: v.pipe(
          v.array(SourceConfigSchema),
          v.description('Configuration for a sources specified in data_source_restrictions.'),
        ),
      }),
    ),
    v.description('SearchApplication'),
  ),
  v.metadata({ ref: 'SearchApplication' }),
)

export type SearchApplication = v.InferOutput<typeof SearchApplicationSchema>

export const ListSearchApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      searchApplications: v.array(SearchApplicationSchema),
    }),
  ),
  v.metadata({ ref: 'ListSearchApplicationsResponse' }),
)

export type ListSearchApplicationsResponse = v.InferOutput<
  typeof ListSearchApplicationsResponseSchema
>

export const UnmappedIdentitySchema = v.pipe(
  v.partial(
    v.object({
      externalIdentity: v.pipe(
        PrincipalSchema,
        v.description('The resource name for an external user.'),
      ),
      resolutionStatusCode: v.pipe(
        v.picklist([
          'CODE_UNSPECIFIED',
          'NOT_FOUND',
          'IDENTITY_SOURCE_NOT_FOUND',
          'IDENTITY_SOURCE_MISCONFIGURED',
          'TOO_MANY_MAPPINGS_FOUND',
          'INTERNAL_ERROR',
        ]),
        v.description('The resolution status for the external identity.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UnmappedIdentity' }),
)

export type UnmappedIdentity = v.InferOutput<typeof UnmappedIdentitySchema>

export const ListUnmappedIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unmappedIdentities: v.array(UnmappedIdentitySchema),
    }),
  ),
  v.metadata({ ref: 'ListUnmappedIdentitiesResponse' }),
)

export type ListUnmappedIdentitiesResponse = v.InferOutput<
  typeof ListUnmappedIdentitiesResponseSchema
>

export const MatchRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('End of the match in the snippet.'),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Starting position of the match in the snippet.'),
        ),
      }),
    ),
    v.description('Matched range of a snippet [start, end).'),
  ),
  v.metadata({ ref: 'MatchRange' }),
)

export type MatchRange = v.InferOutput<typeof MatchRangeSchema>

export const MediaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ resourceName: v.pipe(v.string(), v.description('Name of the media resource.')) }),
    ),
    v.description('Media resource.'),
  ),
  v.metadata({ ref: 'Media' }),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const MessageAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isTombstone: v.pipe(
          v.boolean(),
          v.description('If true: message is a tombstone in the client. Default false.'),
        ),
      }),
    ),
    v.description('Stores tombstone message attributes: go/tombstone-message-attributes-overview'),
  ),
  v.metadata({ ref: 'MessageAttributes' }),
)

export type MessageAttributes = v.InferOutput<typeof MessageAttributesSchema>

export const PersonalLabelTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labelId: v.pipe(
          v.string(),
          v.description(
            'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Examples: "^t" for "Starred", "^nu" for "Nudged".',
          ),
        ),
      }),
    ),
    v.description(
      'An individual instance (or "tag") of a label configured as a personal type that\'s associated with a message.',
    ),
  ),
  v.metadata({ ref: 'PersonalLabelTag' }),
)

export type PersonalLabelTag = v.InferOutput<typeof PersonalLabelTagSchema>

export const PrivateMessageInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.array(AnnotationSchema),
          v.description('Annotations private to {@code userId}.'),
        ),
        attachments: v.pipe(
          v.array(AttachmentSchema),
          v.description('Attachments private to {@code userId}.'),
        ),
        contextualAddOnMarkup: v.array(GoogleChatV1ContextualAddOnMarkupSchema),
        gsuiteIntegrationMetadata: v.array(GsuiteIntegrationMetadataSchema),
        text: v.pipe(
          v.string(),
          v.description(
            'Text private to {@code user_id}. Initial restriction: Only one of public text or private text is rendered on the client. So if public text is set, private text is ignored.',
          ),
        ),
        userId: v.pipe(
          UserIdSchema,
          v.description('Required. The elements in this struct are visible to this user.'),
        ),
      }),
    ),
    v.description(
      'Private message information specific to a given user. DEPRECATED: Use the privateMessageViewer field in CreateMessageInfo instead.',
    ),
  ),
  v.metadata({ ref: 'PrivateMessageInfo' }),
)

export type PrivateMessageInfo = v.InferOutput<typeof PrivateMessageInfoSchema>

export const MessagePropsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ babelProps: BabelMessagePropsSchema })),
    v.description(
      'Container for storing properties applicable to messages. For now (until storage consolidation is complete), it will only be used for babel props. In the future it could be used to house Dynamite properties for experimenting/rapid prototyping.',
    ),
  ),
  v.metadata({ ref: 'MessageProps' }),
)

export type MessageProps = v.InferOutput<typeof MessagePropsSchema>

export const QuotedMessageMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.array(AnnotationSchema),
          v.description('Output only. Snapshot of the annotations of the quoted message.'),
          v.metadata({ readOnly: true }),
        ),
        appProfile: v.pipe(
          AppsDynamiteSharedAppProfileSchema,
          v.description(
            'Output only. Custom display profile info for apps. Will be empty for real users.',
          ),
          v.metadata({ readOnly: true }),
        ),
        botAttachmentState: v.pipe(
          v.picklist([
            'BOT_ATTACHMENT_STATE_UNSPECIFIED',
            'BOT_ATTACHMENT_STATE_HAS_BOT_ATTACHMENT',
            'BOT_ATTACHMENT_STATE_NO_BOT_ATTACHMENT',
          ]),
          v.description(
            'Output only. The bot attachment state of the quoted message. Used by clients to display a bot attachment indicator in the UI.',
          ),
          v.metadata({ readOnly: true }),
        ),
        createTimeMicros: v.pipe(
          v.string(),
          v.description('Output only. Time when the quoted message was posted in microseconds.'),
          v.metadata({ readOnly: true }),
        ),
        creatorId: v.pipe(
          UserIdSchema,
          v.description(
            'Output only. ID of the User who posted the quoted message. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
          ),
          v.metadata({ readOnly: true }),
        ),
        lastEditTimeMicros: v.pipe(
          v.string(),
          v.description(
            'Output only. Time when the quoted message was last edited by a user at the time when quoting action happens. Time is in microseconds.',
          ),
          v.metadata({ readOnly: true }),
        ),
        lastUpdateTimeWhenQuotedMicros: v.pipe(
          v.string(),
          v.description(
            'The `last_update_time` of the original message when the client initiated the quote creation. This is derived from the request payload passed from clients. Used to fetch the quoted message contents at a specific time on the read path. This field is populated from storage directly.',
          ),
        ),
        messageId: v.pipe(
          MessageIdSchema,
          v.description(
            'MessageId of the original message that is being quoted. This is derived from the request payload passed from clients. This field is populated from storage directly.',
          ),
        ),
        messageState: v.pipe(
          v.picklist([
            'MESSAGE_STATE_UNSPECIFIED',
            'MESSAGE_STATE_ACTIVE',
            'MESSAGE_STATE_DELETED',
            'MESSAGE_STATE_OTR_EDITED',
          ]),
          v.description(
            'Output only. The state of the quoted message. Used by clients to display tombstones for quotes that reference a deleted message.',
          ),
          v.metadata({ readOnly: true }),
        ),
        retentionSettings: v.pipe(
          AppsDynamiteSharedRetentionSettingsSchema,
          v.description('Output only. The retention (OTR) settings of the quoted message.'),
          v.metadata({ readOnly: true }),
        ),
        textBody: v.pipe(
          v.string(),
          v.description('Output only. Snapshot of the text body of the quoted message.'),
          v.metadata({ readOnly: true }),
        ),
        updaterId: v.pipe(
          UserIdSchema,
          v.description(
            'Output only. ID of the User who last updated (created/edited/deleted) the quoted message at the time when quoting action happens. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uploadMetadata: v.pipe(
          v.array(UploadMetadataSchema),
          v.description('Output only. Upload metadata of the quoted message.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      "Quote metadata: go/message-quoting-be-dd-v2. This proto is only used on the read path. For the request proto, refer to `QuotedMessagePayload`. Fields are either derived from storage directly from the Item this metadata belongs to, or is hydrated at read time from another Item read. Note: QuotedMessageMetadata proto is similar to Message proto with less field. Reasons to differtiate QuotedMessageMetadata from Message are: 1. Not all fields for original message is applicable for quoted message. (E.g. reactions, is_inline_reply, etc.), thus separting out for confusion. 2. We don't support nested message quoting. For more detailed discussion, please see http://shortn/_VsSXQb2C7P. For future reference: if your new feature/field will be supported in message quoting feature (go/chat-quoting-prd), you will need to add that field within QuotedMessageMetadata",
    ),
  ),
  v.metadata({ ref: 'QuotedMessageMetadata' }),
)

export type QuotedMessageMetadata = v.InferOutput<typeof QuotedMessageMetadataSchema>

export const TombstoneMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tombstoneType: v.pipe(
          v.picklist([
            'TOMBSTONE_UNSPECIFIED',
            'CREATOR',
            'ROOM_OWNER',
            'ADMIN',
            'APP_MESSAGE_EXPIRY',
            'CREATOR_VIA_APP',
            'ROOM_OWNER_VIA_APP',
          ]),
          v.description('Indicates the type of Tombstone.'),
        ),
      }),
    ),
    v.description(
      'Tombstoning is the act of leaving a contextual trace when deleting a message. See more: go/tombstone-prd, go/hub-dynamite-tombstones-server-design-v2.',
    ),
  ),
  v.metadata({ ref: 'TombstoneMetadata' }),
)

export type TombstoneMetadata = v.InferOutput<typeof TombstoneMetadataSchema>

export const MessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.array(AnnotationSchema),
          v.description('Annotations parsed and extracted from the text body.'),
        ),
        appProfile: v.pipe(
          AppsDynamiteSharedAppProfileSchema,
          v.description(
            'Custom display profile info for apps. Leave the field empty for real users.',
          ),
        ),
        attachments: v.pipe(
          v.array(AttachmentSchema),
          v.description('Attachments parsed from incoming webhooks'),
        ),
        attributes: v.pipe(
          MessageAttributesSchema,
          v.description(
            'Lightweight message attributes which values are calculated and set in the servers.',
          ),
        ),
        botResponses: v.pipe(
          v.array(BotResponseSchema),
          v.description('Responses from bots indicating if extra auth/config is needed.'),
        ),
        communalLabels: v.pipe(
          v.array(CommunalLabelTagSchema),
          v.description(
            'Communal labels associated with a message. These exist on the message itself regardless of which user fetches them. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details.',
          ),
        ),
        contentReportSummary: v.pipe(ContentReportSummarySchema, v.metadata({ readOnly: true })),
        createTime: v.pipe(
          v.string(),
          v.description('Time when the Message was posted in microseconds.'),
        ),
        creatorId: v.pipe(
          UserIdSchema,
          v.description(
            'ID of the User who posted the Message. This includes information to identify if this was posted by an App on behalf of a user.',
          ),
        ),
        deletableBy: v.pipe(
          v.picklist([
            'PERMISSION_UNSPECIFIED',
            'PERMISSION_NO_ONE',
            'PERMISSION_CREATOR',
            'PERMISSION_MEMBER',
          ]),
          v.description(
            'Indicates who can delete the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
          ),
        ),
        deleteTime: v.pipe(
          v.string(),
          v.description(
            'Time when the Message was deleted in microseconds. This field is set to nonzero value only for Messages deleted globally.',
          ),
        ),
        deleteTimeForRequester: v.pipe(
          v.string(),
          v.description(
            'Time when the Message was per-user deleted by the message requester in microseconds. This field is set to nonzero value only for Message per-user deleted by the requester.',
          ),
        ),
        deletedByVault: v.pipe(
          v.boolean(),
          v.description(
            'Was this message deleted by Vault (Only used for Vault support) This is false if message is live or message was deleted by user.',
          ),
        ),
        dlpScanSummary: v.pipe(
          DlpScanSummarySchema,
          v.description(
            'Data Loss Prevention scan information for this message. Messages are evaluated in the backend on create message/topic and edit message actions. DEPRECATED: Use DATA_LOSS_PREVENTION Annotation.',
          ),
        ),
        editableBy: v.pipe(
          v.picklist([
            'PERMISSION_UNSPECIFIED',
            'PERMISSION_NO_ONE',
            'PERMISSION_CREATOR',
            'PERMISSION_MEMBER',
          ]),
          v.description(
            'Indicates who can edit the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
          ),
        ),
        fallbackText: v.pipe(
          v.string(),
          v.description(
            'A plain-text description of the attachment, used when clients cannot display formatted attachment (e.g. mobile push notifications).',
          ),
        ),
        id: v.pipe(MessageIdSchema, v.description('ID of the resource.')),
        isContentPurged: v.pipe(
          v.boolean(),
          v.description(
            'Whether the message is content purged. Content purged messages contain only data required for tombstone (see go/chat-infinite-tombstone). This field is only used by Vault to display tombstone and should only be set to true if the message is a tombstone.',
          ),
        ),
        isInlineReply: v.pipe(
          v.boolean(),
          v.description(
            "Output only. Indicates if the message is an inline reply. Set to true only if the message's ParentPath is non-NULL. Currently, only inline replies have non-NULL ParentPath. See go/chat-be-inline-reply-indicator.",
          ),
          v.metadata({ readOnly: true }),
        ),
        lastEditTime: v.pipe(
          v.string(),
          v.description(
            'If the message was edited by a user, timestamp of the last edit, in microseconds.',
          ),
        ),
        lastUpdateTime: v.pipe(
          v.string(),
          v.description('Time when the Message text was last updated in microseconds.'),
        ),
        localId: v.pipe(v.string(), v.description('A unique id specified on the client side.')),
        messageIntegrationPayload: v.pipe(
          AppsDynamiteSharedMessageIntegrationPayloadSchema,
          v.description(
            'An optional payload (restricted to 1P applications) that will be stored with this message. This can only be set by the 1P API and should be used to deliver additional data such a 1P sync version, 1P entity ID to the client for more advanced functionality [Eg. inform Group Tasks tab of new version while linking, fetch & render a live Task/Meet call tile].',
          ),
        ),
        messageOrigin: v.pipe(
          v.picklist([
            'ORIGIN_NOT_SET',
            'ORIGIN_DYNAMITE',
            'ORIGIN_BABEL_INTEROP_LIVE',
            'ORIGIN_BABEL_INTEROP_RETRY',
            'ORIGIN_BABEL',
            'ORIGIN_BABEL_DUAL_WRITE',
            'ORIGIN_BABEL_DUAL_WRITE_RETRY',
            'ORIGIN_BACKFILL_FROM_PAPYRUS',
            'ORIGIN_BACKFILL_FROM_GMAIL_ARCHIVE',
          ]),
          v.description('Where the message was posted from'),
        ),
        messageState: v.pipe(
          v.picklist(['PUBLIC', 'PRIVATE']),
          v.description(
            'State of the message, indicating whether the message is visible to all members in the group or is only visible to the sender only, or the private_message_viewer if it is set.',
          ),
        ),
        originAppSuggestions: v.pipe(
          v.array(AppsDynamiteSharedOriginAppSuggestionSchema),
          v.description(
            'Indicates if this message contains any suggestions that were provided by any Apps.',
          ),
        ),
        personalLabels: v.pipe(
          v.array(PersonalLabelTagSchema),
          v.description(
            'Personal labels associated with a message for the viewing user. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details. NOTE: This will be unpopulated in the case of SpaceChangelog events.',
          ),
        ),
        privateMessageInfos: v.pipe(
          v.array(PrivateMessageInfoSchema),
          v.description(
            'A list of per-user private information. This is deprecated, because we no longer plan to support partially private messages or private messages for multiple users. The message_state and private_message_viewer fields should be sufficient for this infrastructure.',
          ),
        ),
        privateMessageViewer: v.pipe(
          UserIdSchema,
          v.description(
            'Should only be set if the Message State is PRIVATE. If set, the message content is only visible to this user (and any apps associated with the message), as well as the message creator. If unset, a private message is visible to the message creator only.',
          ),
        ),
        props: v.pipe(
          MessagePropsSchema,
          v.description(
            'Contains additional (currently Hangouts Classic only) properties applicable to this message.',
          ),
        ),
        quotedByState: v.pipe(
          v.picklist([
            'QUOTED_BY_STATE_UNSPECIFIED',
            'QUOTED_BY_STATE_HAS_BEEN_QUOTED',
            'QUOTED_BY_STATE_HAS_NOT_BEEN_QUOTED',
          ]),
          v.description(
            'Output only. Whether this message has been quoted by another message or not. Used by clients to handle message edit flows for messages that have been quoted.',
          ),
          v.metadata({ readOnly: true }),
        ),
        quotedMessageMetadata: v.pipe(
          QuotedMessageMetadataSchema,
          v.description('Output only. Metadata for a message that is quoted by this message.'),
          v.metadata({ readOnly: true }),
        ),
        reactions: v.pipe(
          v.array(AppsDynamiteSharedReactionSchema),
          v.description(
            'A list of user reactions to this message. Ordered by the timestamp of the first reaction, ascending (oldest to newest).',
          ),
        ),
        reports: v.pipe(
          v.array(ContentReportSchema),
          v.description(
            'Output only. Details of content reports. Set only when the request asks for it.',
          ),
          v.metadata({ readOnly: true }),
        ),
        retentionSettings: v.pipe(
          AppsDynamiteSharedRetentionSettingsSchema,
          v.description('The retention settings of the message.'),
        ),
        richTextFormattingType: v.pipe(
          v.picklist([
            'NONE',
            'MARKDOWN',
            'FORMAT_ANNOTATIONS',
            'FORMAT_ANNOTATIONS_IGNORED',
            'FORMAT_ANNOTATIONS_IGNORED_WITH_MARKDOWN',
          ]),
          v.description(
            'Used by clients to correctly log format type for message creation due to complexity with client side optimistic update (see go/content-metric-post-send-logging for details). Currently, only set by server in the message or topic creation path.',
          ),
        ),
        secondaryMessageKey: v.pipe(
          v.string(),
          v.description(
            'A client-specified string that can be used to uniquely identify a message in a space, in lieu of `id.message_id`.',
          ),
        ),
        textBody: v.pipe(v.string(), v.description('Plaintext body of the Message.')),
        tombstoneMetadata: v.pipe(
          TombstoneMetadataSchema,
          v.description('Information for the stoning of a Message.'),
        ),
        updaterId: v.pipe(
          UserIdSchema,
          v.description(
            'ID of the User who last updated (created/edited/deleted) the Message. This includes information to identify if this was updated by an App on behalf of a user.',
          ),
        ),
        uploadMetadata: v.pipe(
          v.array(UploadMetadataSchema),
          v.description(
            'UploadMetadata b/36864213 is an ongoing effort to move UploadMetadata out of annotations field and save it to upload_metadata field only. After the migration, UploadMetadata will only be saved in this field.',
          ),
        ),
      }),
    ),
    v.description('Message posted to a Space.'),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageInfoSchema = v.pipe(
  v.partial(
    v.object({
      authorUserType: v.pipe(
        v.picklist(['HUMAN', 'BOT']),
        v.description('Message author’s user type (human/bot).'),
      ),
      message: v.pipe(MessageSchema, v.description('The content of a matching message.')),
      searcherMembershipState: v.pipe(
        v.picklist([
          'MEMBER_UNKNOWN',
          'MEMBER_INVITED',
          'MEMBER_JOINED',
          'MEMBER_NOT_A_MEMBER',
          'MEMBER_FAILED',
        ]),
        v.description("Searcher's membership state in the space where the message is posted."),
      ),
    }),
  ),
  v.metadata({ ref: 'MessageInfo' }),
)

export type MessageInfo = v.InferOutput<typeof MessageInfoSchema>

export const ResultDisplayFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('The display label for the property.')),
        operatorName: v.pipe(v.string(), v.description('The operator name of the property.')),
        property: v.pipe(
          NamedPropertySchema,
          v.description('The name value pair for the property.'),
        ),
      }),
    ),
    v.description('Display Fields for Search Results'),
  ),
  v.metadata({ ref: 'ResultDisplayField' }),
)

export type ResultDisplayField = v.InferOutput<typeof ResultDisplayFieldSchema>

export const ResultDisplayLineSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ fields: v.array(ResultDisplayFieldSchema) })),
    v.description('The collection of fields that make up a displayed line'),
  ),
  v.metadata({ ref: 'ResultDisplayLine' }),
)

export type ResultDisplayLine = v.InferOutput<typeof ResultDisplayLineSchema>

export const ResultDisplayMetadataSchema = v.pipe(
  v.partial(
    v.object({
      metalines: v.pipe(
        v.array(ResultDisplayLineSchema),
        v.description('The metalines content to be displayed with the result.'),
      ),
      objectTypeLabel: v.pipe(v.string(), v.description('The display label for the object.')),
    }),
  ),
  v.metadata({ ref: 'ResultDisplayMetadata' }),
)

export type ResultDisplayMetadata = v.InferOutput<typeof ResultDisplayMetadataSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description(
            "The read-only display name formatted according to the locale specified by the viewer's account or the `Accept-Language` HTTP header.",
          ),
        ),
      }),
    ),
    v.description("A person's name."),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phoneNumber: v.pipe(v.string(), v.description('The phone number of the person.')),
        type: v.picklist(['OTHER', 'MOBILE', 'OFFICE']),
      }),
    ),
    v.description("A person's Phone Number"),
  ),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const PhotoSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ url: v.pipe(v.string(), v.description('The URL of the photo.')) })),
    v.description("A person's photo."),
  ),
  v.metadata({ ref: 'Photo' }),
)

export type Photo = v.InferOutput<typeof PhotoSchema>

export const PersonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emailAddresses: v.pipe(
          v.array(EmailAddressSchema),
          v.description("The person's email addresses"),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the person to provide information about. See [`People.get`](https://developers.google.com/people/api/rest/v1/people/get) from the Google People API.',
          ),
        ),
        obfuscatedId: v.pipe(v.string(), v.description('Obfuscated ID of a person.')),
        personNames: v.pipe(v.array(NameSchema), v.description("The person's name")),
        phoneNumbers: v.pipe(
          v.array(PhoneNumberSchema),
          v.description("The person's phone numbers"),
        ),
        photos: v.pipe(
          v.array(PhotoSchema),
          v.description(
            "A person's read-only photo. A picture shown next to the person's name to help others recognize the person in search results.",
          ),
        ),
      }),
    ),
    v.description('Object to represent a person.'),
  ),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The creation time for this document or object in the search result.'),
        ),
        displayOptions: v.pipe(
          ResultDisplayMetadataSchema,
          v.description('Options that specify how to display a structured data search result.'),
        ),
        fields: v.pipe(
          v.array(NamedPropertySchema),
          v.description('Indexed fields in structured data, returned as a generic named property.'),
        ),
        mimeType: v.pipe(v.string(), v.description('Mime type of the search result.')),
        objectType: v.pipe(v.string(), v.description('Object type of the search result.')),
        owner: v.pipe(
          PersonSchema,
          v.description('Owner (usually creator) of the document or object of the search result.'),
        ),
        source: v.pipe(
          SourceSchema,
          v.description('The named source for the result, such as Gmail.'),
        ),
        thumbnailUrl: v.pipe(v.string(), v.description('The thumbnail URL of the result.')),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'The last modified date for the object in the search result. If not set in the item, the value returned here is empty. When `updateTime` is used for calculating freshness and is not set, this value defaults to 2 years from the current time.',
          ),
        ),
      }),
    ),
    v.description('Metadata of a matched search result.'),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetalineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          v.array(DisplayedPropertySchema),
          v.description(
            'The list of displayed properties for the metaline. The maximum number of properties is 5.',
          ),
        ),
      }),
    ),
    v.description(
      'A metaline is a list of properties that are displayed along with the search result to provide context.',
    ),
  ),
  v.metadata({ ref: 'Metaline' }),
)

export type Metaline = v.InferOutput<typeof MetalineSchema>

export const ObjectDisplayOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metalines: v.pipe(
          v.array(MetalineSchema),
          v.description(
            'Defines the properties that are displayed in the metalines of the search results. The property values are displayed in the order given here. If a property holds multiple values, all of the values are displayed before the next properties. For this reason, it is a good practice to specify singular properties before repeated properties in this list. All of the properties must set is_returnable to true. The maximum number of metalines is 3.',
          ),
        ),
        objectDisplayLabel: v.pipe(
          v.string(),
          v.description(
            "The user friendly label to display in the search result to indicate the type of the item. This is OPTIONAL; if not provided, an object label isn't displayed on the context line of the search results. The maximum length is 64 characters.",
          ),
        ),
      }),
    ),
    v.description('The display options for an object.'),
  ),
  v.metadata({ ref: 'ObjectDisplayOptions' }),
)

export type ObjectDisplayOptions = v.InferOutput<typeof ObjectDisplayOptionsSchema>

export const ObjectOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayOptions: v.pipe(
          ObjectDisplayOptionsSchema,
          v.description(
            'The options that determine how the object is displayed in the Cloud Search results page.',
          ),
        ),
        freshnessOptions: v.pipe(
          FreshnessOptionsSchema,
          v.description('The freshness options for an object.'),
        ),
        suggestionFilteringOperators: v.pipe(
          v.array(v.string()),
          v.description(
            'Operators that can be used to filter suggestions. For Suggest API, only operators mentioned here will be honored in the FilterOptions. Only TEXT and ENUM operators are supported. NOTE: "objecttype", "type" and "mimetype" are already supported. This property is to configure schema specific operators. Even though this is an array, only one operator can be specified. This is an array for future extensibility. Operators mapping to multiple properties within the same object are not supported. If the operator spans across different object types, this option has to be set once for each object definition.',
          ),
        ),
      }),
    ),
    v.description('The options for an object.'),
  ),
  v.metadata({ ref: 'ObjectOptions' }),
)

export type ObjectOptions = v.InferOutput<typeof ObjectOptionsSchema>

export const PropertyDisplayOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayLabel: v.pipe(
          v.string(),
          v.description(
            "The user friendly label for the property that is used if the property is specified to be displayed in ObjectDisplayOptions. If provided, the display label is shown in front of the property values when the property is part of the object display options. For example, if the property value is '1', the value by itself may not be useful context for the user. If the display name given was 'priority', then the user sees 'priority : 1' in the search results which provides clear context to search users. This is OPTIONAL; if not given, only the property values are displayed. The maximum length is 64 characters.",
          ),
        ),
      }),
    ),
    v.description('The display options for a property.'),
  ),
  v.metadata({ ref: 'PropertyDisplayOptions' }),
)

export type PropertyDisplayOptions = v.InferOutput<typeof PropertyDisplayOptionsSchema>

export const TextOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exactMatchWithOperator: v.pipe(
          v.boolean(),
          v.description(
            'If true, the text value is tokenized as one atomic value in operator searches and facet matches. For example, if the operator name is "genre" and the value is "science-fiction" the query restrictions "genre:science" and "genre:fiction" doesn\'t match the item; "genre:science-fiction" does. Text value matching is case-sensitive and does not remove special characters. If false, the text is tokenized. For example, if the value is "science-fiction" the queries "genre:science" and "genre:fiction" matches the item.',
          ),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the text property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any text properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for text properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'TextOperatorOptions' }),
)

export type TextOperatorOptions = v.InferOutput<typeof TextOperatorOptionsSchema>

export const TextPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          TextOperatorOptionsSchema,
          v.description('If set, describes how the property should be used as a search operator.'),
        ),
        retrievalImportance: v.pipe(
          RetrievalImportanceSchema,
          v.description(
            'Indicates the search quality importance of the tokens within the field when used for retrieval.',
          ),
        ),
      }),
    ),
    v.description('The options for text properties.'),
  ),
  v.metadata({ ref: 'TextPropertyOptions' }),
)

export type TextPropertyOptions = v.InferOutput<typeof TextPropertyOptionsSchema>

export const TimestampOperatorOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        greaterThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the timestamp property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        lessThanOperatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the timestamp property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
        operatorName: v.pipe(
          v.string(),
          v.description(
            "Indicates the operator name required in the query in order to isolate the timestamp property. For example, if operatorName is *closedon* and the property's name is *closeDate*, then queries like *closedon:<value>* show results only where the value of the property named *closeDate* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
          ),
        ),
      }),
    ),
    v.description(
      'Used to provide a search operator for timestamp properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
    ),
  ),
  v.metadata({ ref: 'TimestampOperatorOptions' }),
)

export type TimestampOperatorOptions = v.InferOutput<typeof TimestampOperatorOptionsSchema>

export const TimestampPropertyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        operatorOptions: v.pipe(
          TimestampOperatorOptionsSchema,
          v.description('If set, describes how the timestamp should be used as a search operator.'),
        ),
      }),
    ),
    v.description('The options for timestamp properties.'),
  ),
  v.metadata({ ref: 'TimestampPropertyOptions' }),
)

export type TimestampPropertyOptions = v.InferOutput<typeof TimestampPropertyOptionsSchema>

type PropertyDefinitionType = {
  booleanPropertyOptions?: v.InferOutput<typeof BooleanPropertyOptionsSchema> | undefined
  datePropertyOptions?: v.InferOutput<typeof DatePropertyOptionsSchema> | undefined
  displayOptions?: v.InferOutput<typeof PropertyDisplayOptionsSchema> | undefined
  doublePropertyOptions?: v.InferOutput<typeof DoublePropertyOptionsSchema> | undefined
  enumPropertyOptions?: v.InferOutput<typeof EnumPropertyOptionsSchema> | undefined
  htmlPropertyOptions?: v.InferOutput<typeof HtmlPropertyOptionsSchema> | undefined
  integerPropertyOptions?: v.InferOutput<typeof IntegerPropertyOptionsSchema> | undefined
  isFacetable?: boolean | undefined
  isRepeatable?: boolean | undefined
  isReturnable?: boolean | undefined
  isSortable?: boolean | undefined
  isSuggestable?: boolean | undefined
  isWildcardSearchable?: boolean | undefined
  name?: string | undefined
  objectPropertyOptions?: v.InferOutput<typeof ObjectPropertyOptionsSchema> | undefined
  textPropertyOptions?: v.InferOutput<typeof TextPropertyOptionsSchema> | undefined
  timestampPropertyOptions?: v.InferOutput<typeof TimestampPropertyOptionsSchema> | undefined
}

export const PropertyDefinitionSchema: v.GenericSchema<PropertyDefinitionType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanPropertyOptions: BooleanPropertyOptionsSchema,
        datePropertyOptions: DatePropertyOptionsSchema,
        displayOptions: v.pipe(
          PropertyDisplayOptionsSchema,
          v.description(
            "The options that determine how the property is displayed in the Cloud Search results page if it's specified to be displayed in the object's display options.",
          ),
        ),
        doublePropertyOptions: DoublePropertyOptionsSchema,
        enumPropertyOptions: EnumPropertyOptionsSchema,
        htmlPropertyOptions: HtmlPropertyOptionsSchema,
        integerPropertyOptions: IntegerPropertyOptionsSchema,
        isFacetable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
          ),
        ),
        isRepeatable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
          ),
        ),
        isReturnable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
          ),
        ),
        isSortable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
          ),
        ),
        isSuggestable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that the property can be used for generating query suggestions.',
          ),
        ),
        isWildcardSearchable: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
          ),
        ),
        objectPropertyOptions: v.lazy(() => ObjectPropertyOptionsSchema),
        textPropertyOptions: TextPropertyOptionsSchema,
        timestampPropertyOptions: TimestampPropertyOptionsSchema,
      }),
    ),
    v.description('The definition of a property within an object.'),
  ),
  v.metadata({ ref: 'PropertyDefinition' }),
)

export type PropertyDefinition = v.InferOutput<typeof PropertyDefinitionSchema>

type ObjectPropertyOptionsType = {
  subobjectProperties?: v.InferOutput<typeof PropertyDefinitionSchema>[] | undefined
}

export const ObjectPropertyOptionsSchema: v.GenericSchema<ObjectPropertyOptionsType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        subobjectProperties: v.pipe(
          v.array(v.lazy(() => PropertyDefinitionSchema)),
          v.description(
            'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
          ),
        ),
      }),
    ),
    v.description('The options for object properties.'),
  ),
  v.metadata({ ref: 'ObjectPropertyOptions' }),
)

export type ObjectPropertyOptions = v.InferOutput<typeof ObjectPropertyOptionsSchema>

export const ObjectDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name for the object, which then defines its type. Item indexing requests should set the objectType field equal to this value. For example, if *name* is *Document*, then indexing requests for items of type Document should set objectType equal to *Document*. Each object definition must be uniquely named within a schema. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
          ),
        ),
        options: v.pipe(
          ObjectOptionsSchema,
          v.description('The optional object-specific options.'),
        ),
        propertyDefinitions: v.pipe(
          v.array(PropertyDefinitionSchema),
          v.description(
            'The property definitions for the object. The maximum number of elements is 1000.',
          ),
        ),
      }),
    ),
    v.description('The definition for an object within a data source.'),
  ),
  v.metadata({ ref: 'ObjectDefinition' }),
)

export type ObjectDefinition = v.InferOutput<typeof ObjectDefinitionSchema>

export const PeopleSuggestionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        person: v.pipe(
          PersonSchema,
          v.description(
            'Suggested person. All fields of the person object might not be populated.',
          ),
        ),
      }),
    ),
    v.description('This field contains information about the person being suggested.'),
  ),
  v.metadata({ ref: 'PeopleSuggestion' }),
)

export type PeopleSuggestion = v.InferOutput<typeof PeopleSuggestionSchema>

export const PollItemsRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectorName: v.pipe(
        v.string(),
        v.description(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
      ),
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
        ),
      ),
      queue: v.pipe(
        v.string(),
        v.description(
          "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
        ),
      ),
      statusCodes: v.pipe(
        v.array(v.picklist(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'])),
        v.description('Limit the items polled to the ones with these statuses.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PollItemsRequest' }),
)

export type PollItemsRequest = v.InferOutput<typeof PollItemsRequestSchema>

export const PollItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(ItemSchema),
        v.description(
          'Set of items from the queue available for connector to process. These items have the following subset of fields populated: version metadata.hash structured_data.hash content.hash payload status queue',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PollItemsResponse' }),
)

export type PollItemsResponse = v.InferOutput<typeof PollItemsResponseSchema>

export const PushItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentHash: v.pipe(
          v.string(),
          v.description(
            "Content hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
          ),
        ),
        metadataHash: v.pipe(
          v.string(),
          v.description(
            "The metadata hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
          ),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'Provides additional document state information for the connector, such as an alternate repository ID and other metadata. The maximum length is 8192 bytes.',
          ),
        ),
        queue: v.pipe(
          v.string(),
          v.description(
            'Queue to which this item belongs. The `default` queue is chosen if this field is not specified. The maximum length is 512 characters.',
          ),
        ),
        repositoryError: v.pipe(
          RepositoryErrorSchema,
          v.description(
            'Populate this field to store Connector or repository error details. This information is displayed in the Admin Console. This field may only be populated when the Type is REPOSITORY_ERROR.',
          ),
        ),
        structuredDataHash: v.pipe(
          v.string(),
          v.description(
            "Structured data hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
          ),
        ),
        type: v.pipe(
          v.picklist(['UNSPECIFIED', 'MODIFIED', 'NOT_MODIFIED', 'REPOSITORY_ERROR', 'REQUEUE']),
          v.description('The type of the push operation that defines the push behavior.'),
        ),
      }),
    ),
    v.description('Represents an item to be pushed to the indexing queue.'),
  ),
  v.metadata({ ref: 'PushItem' }),
)

export type PushItem = v.InferOutput<typeof PushItemSchema>

export const PushItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectorName: v.pipe(
        v.string(),
        v.description(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
      ),
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      item: v.pipe(PushItemSchema, v.description('Item to push onto the queue.')),
    }),
  ),
  v.metadata({ ref: 'PushItemRequest' }),
)

export type PushItemRequest = v.InferOutput<typeof PushItemRequestSchema>

export const QueryInterpretationSchema = v.pipe(
  v.partial(
    v.object({
      interpretationType: v.picklist(['NONE', 'BLEND', 'REPLACE']),
      interpretedQuery: v.pipe(
        v.string(),
        v.description(
          'The interpretation of the query used in search. For example, queries with natural language intent like "email from john" will be interpreted as "from:john source:mail". This field will not be filled when the reason is NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY.',
        ),
      ),
      reason: v.pipe(
        v.picklist([
          'UNSPECIFIED',
          'QUERY_HAS_NATURAL_LANGUAGE_INTENT',
          'NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY',
        ]),
        v.description(
          'The reason for interpretation of the query. This field will not be UNSPECIFIED if the interpretation type is not NONE.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'QueryInterpretation' }),
)

export type QueryInterpretation = v.InferOutput<typeof QueryInterpretationSchema>

export const QueryInterpretationOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disableNlInterpretation: v.pipe(
          v.boolean(),
          v.description(
            'Flag to disable natural language (NL) interpretation of queries. Default is false, Set to true to disable natural language interpretation. NL interpretation only applies to predefined datasources.',
          ),
        ),
        disableSupplementalResults: v.pipe(
          v.boolean(),
          v.description(
            'Use this flag to disable supplemental results for a query. Supplemental results setting chosen at SearchApplication level will take precedence if set to True.',
          ),
        ),
        enableVerbatimMode: v.pipe(
          v.boolean(),
          v.description(
            'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental result retrieval, and usage of synonyms including custom ones. Nl interpretation will be disabled if either one of the two flags is true.',
          ),
        ),
      }),
    ),
    v.description('Options to interpret user query.'),
  ),
  v.metadata({ ref: 'QueryInterpretationOptions' }),
)

export type QueryInterpretationOptions = v.InferOutput<typeof QueryInterpretationOptionsSchema>

export const QueryItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isSynthetic: v.pipe(
          v.boolean(),
          v.description(
            'True if the text was generated by means other than a previous user search.',
          ),
        ),
      }),
    ),
    v.description('Information relevant only to a query entry.'),
  ),
  v.metadata({ ref: 'QueryItem' }),
)

export type QueryItem = v.InferOutput<typeof QueryItemSchema>

export const QuerySuggestionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'This field does not contain anything as of now and is just used as an indicator that the suggest result was a phrase completion.',
    ),
  ),
  v.metadata({ ref: 'QuerySuggestion' }),
)

export type QuerySuggestion = v.InferOutput<typeof QuerySuggestionSchema>

export const RequestOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        debugOptions: v.pipe(DebugOptionsSchema, v.description('Debug options of the request')),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. For translations. Set this field using the language set in browser or for the page. In the event that the user\'s language preference is known, set this field to the known user language. When specified, the documents in search results are biased towards the specified language. From Suggest API perspective, for 3p suggest this is used as a hint while making predictions to add language boosting.',
          ),
        ),
        searchApplicationId: v.pipe(
          v.string(),
          v.description(
            'The ID generated when you create a search application using the [admin console](https://support.google.com/a/answer/9043922).',
          ),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'Current user\'s time zone id, such as "America/Los_Angeles" or "Australia/Sydney". These IDs are defined by [Unicode Common Locale Data Repository (CLDR)](http://cldr.unicode.org/) project, and currently available in the file [timezone.xml](http://unicode.org/repos/cldr/trunk/common/bcp47/timezone.xml). This field is used to correctly interpret date and time queries. If this field is not specified, the default time zone (UTC) is used.',
          ),
        ),
      }),
    ),
    v.description('Shared request options for all RPC methods.'),
  ),
  v.metadata({ ref: 'RequestOptions' }),
)

export type RequestOptions = v.InferOutput<typeof RequestOptionsSchema>

export const ResetSearchApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({ debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')) }),
  ),
  v.metadata({ ref: 'ResetSearchApplicationRequest' }),
)

export type ResetSearchApplicationRequest = v.InferOutput<
  typeof ResetSearchApplicationRequestSchema
>

export const ResponseDebugInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formattedDebugInfo: v.pipe(
          v.string(),
          v.description('General debug info formatted for display.'),
        ),
      }),
    ),
    v.description('Debugging information about the response.'),
  ),
  v.metadata({ ref: 'ResponseDebugInfo' }),
)

export type ResponseDebugInfo = v.InferOutput<typeof ResponseDebugInfoSchema>

export const RestrictItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        driveFollowUpRestrict: DriveFollowUpRestrictSchema,
        driveLocationRestrict: DriveLocationRestrictSchema,
        driveMimeTypeRestrict: v.pipe(DriveMimeTypeRestrictSchema, v.description('Drive Types.')),
        driveTimeSpanRestrict: DriveTimeSpanRestrictSchema,
        searchOperator: v.pipe(
          v.string(),
          v.description('The search restrict (e.g. "after:2017-09-11 before:2017-09-12").'),
        ),
      }),
    ),
    v.description('Information relevant only to a restrict entry. NextId: 12'),
  ),
  v.metadata({ ref: 'RestrictItem' }),
)

export type RestrictItem = v.InferOutput<typeof RestrictItemSchema>

export const SourceResultCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasMoreResults: v.pipe(
          v.boolean(),
          v.description('Whether there are more search results for this source.'),
        ),
        resultCountEstimate: v.pipe(
          v.string(),
          v.description('The estimated result count for this source.'),
        ),
        resultCountExact: v.pipe(
          v.string(),
          v.description('The exact result count for this source.'),
        ),
        source: v.pipe(
          SourceSchema,
          v.description('The source the result count information is associated with.'),
        ),
      }),
    ),
    v.description('Per source result count information.'),
  ),
  v.metadata({ ref: 'SourceResultCount' }),
)

export type SourceResultCount = v.InferOutput<typeof SourceResultCountSchema>

export const ResultCountsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sourceResultCounts: v.pipe(
          v.array(SourceResultCountSchema),
          v.description('Result count information for each source with results.'),
        ),
      }),
    ),
    v.description('Result count information'),
  ),
  v.metadata({ ref: 'ResultCounts' }),
)

export type ResultCounts = v.InferOutput<typeof ResultCountsSchema>

export const ResultDebugInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formattedDebugInfo: v.pipe(
          v.string(),
          v.description('General debug info formatted for display.'),
        ),
      }),
    ),
    v.description('Debugging information about the result.'),
  ),
  v.metadata({ ref: 'ResultDebugInfo' }),
)

export type ResultDebugInfo = v.InferOutput<typeof ResultDebugInfoSchema>

export const SchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        objectDefinitions: v.pipe(
          v.array(ObjectDefinitionSchema),
          v.description(
            'The list of top-level objects for the data source. The maximum number of elements is 10.',
          ),
        ),
        operationIds: v.pipe(
          v.array(v.string()),
          v.description(
            'IDs of the Long Running Operations (LROs) currently running for this schema. After modifying the schema, wait for operations to complete before indexing additional content.',
          ),
        ),
      }),
    ),
    v.description('The schema definition for a data source.'),
  ),
  v.metadata({ ref: 'Schema' }),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const SearchItemsByViewUrlRequestSchema = v.pipe(
  v.partial(
    v.object({
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      pageToken: v.pipe(
        v.string(),
        v.description('The next_page_token value returned from a previous request, if any.'),
      ),
      viewUrl: v.pipe(
        v.string(),
        v.description(
          'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchItemsByViewUrlRequest' }),
)

export type SearchItemsByViewUrlRequest = v.InferOutput<typeof SearchItemsByViewUrlRequestSchema>

export const SearchItemsByViewUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.array(ItemSchema),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchItemsByViewUrlResponse' }),
)

export type SearchItemsByViewUrlResponse = v.InferOutput<typeof SearchItemsByViewUrlResponseSchema>

export const SearchRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contextAttributes: v.pipe(
          v.array(ContextAttributeSchema),
          v.description(
            'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
          ),
        ),
        dataSourceRestrictions: v.pipe(
          v.array(DataSourceRestrictionSchema),
          v.description(
            'The sources to use for querying. If not specified, all data sources from the current search application are used.',
          ),
        ),
        facetOptions: v.array(FacetOptionsSchema),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
          ),
        ),
        queryInterpretationOptions: v.pipe(
          QueryInterpretationOptionsSchema,
          v.description('Options to interpret the user query.'),
        ),
        requestOptions: v.pipe(
          RequestOptionsSchema,
          v.description('Request options, such as the search application and user timezone.'),
        ),
        sortOptions: v.pipe(
          SortOptionsSchema,
          v.description('The options for sorting the search results'),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Starting index of the results.'),
        ),
      }),
    ),
    v.description('The search API request.'),
  ),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SnippetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        matchRanges: v.pipe(
          v.array(MatchRangeSchema),
          v.description('The matched ranges in the snippet.'),
        ),
        snippet: v.pipe(
          v.string(),
          v.description(
            'The snippet of the document. The snippet of the document. May contain escaped HTML character that should be unescaped prior to rendering.',
          ),
        ),
      }),
    ),
    v.description(
      'Snippet of the search result, which summarizes the content of the resulting page.',
    ),
  ),
  v.metadata({ ref: 'Snippet' }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

type SearchResultType = {
  clusteredResults?: SearchResultType[] | undefined
  debugInfo?: v.InferOutput<typeof ResultDebugInfoSchema> | undefined
  metadata?: v.InferOutput<typeof MetadataSchema> | undefined
  snippet?: v.InferOutput<typeof SnippetSchema> | undefined
  title?: string | undefined
  url?: string | undefined
}

export const SearchResultSchema: v.GenericSchema<SearchResultType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusteredResults: v.pipe(
          v.array(v.lazy(() => SearchResultSchema)),
          v.description(
            'If source is clustered, provide list of clustered results. There will only be one level of clustered results. If current source is not enabled for clustering, this field will be empty.',
          ),
        ),
        debugInfo: v.pipe(
          ResultDebugInfoSchema,
          v.description('Debugging information about this search result.'),
        ),
        metadata: v.pipe(MetadataSchema, v.description('Metadata of the search result.')),
        snippet: v.pipe(
          SnippetSchema,
          v.description('The concatenation of all snippets (summaries) available for this result.'),
        ),
        title: v.pipe(v.string(), v.description('Title of the search result.')),
        url: v.pipe(
          v.string(),
          v.description(
            "The URL of the search result. The URL contains a Google redirect to the actual item. This URL is signed and shouldn't be changed.",
          ),
        ),
      }),
    ),
    v.description('Results containing indexed information for a document.'),
  ),
  v.metadata({ ref: 'SearchResult' }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const SpellResultSchema = v.pipe(
  v.partial(
    v.object({
      suggestedQuery: v.pipe(v.string(), v.description('The suggested spelling of the query.')),
    }),
  ),
  v.metadata({ ref: 'SpellResult' }),
)

export type SpellResult = v.InferOutput<typeof SpellResultSchema>

export const StructuredResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ person: v.pipe(PersonSchema, v.description('Representation of a person')) }),
    ),
    v.description('Structured results that are returned as part of search request.'),
  ),
  v.metadata({ ref: 'StructuredResult' }),
)

export type StructuredResult = v.InferOutput<typeof StructuredResultSchema>

export const SearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        debugInfo: v.pipe(
          ResponseDebugInfoSchema,
          v.description('Debugging information about the response.'),
        ),
        errorInfo: v.pipe(ErrorInfoSchema, v.description('Error information about the response.')),
        facetResults: v.pipe(v.array(FacetResultSchema), v.description('Repeated facet results.')),
        hasMoreResults: v.pipe(
          v.boolean(),
          v.description('Whether there are more search results matching the query.'),
        ),
        queryInterpretation: v.pipe(
          QueryInterpretationSchema,
          v.description(
            'Query interpretation result for user query. Empty if query interpretation is disabled.',
          ),
        ),
        resultCountEstimate: v.pipe(
          v.string(),
          v.description('The estimated result count for this query.'),
        ),
        resultCountExact: v.pipe(
          v.string(),
          v.description('The exact result count for this query.'),
        ),
        resultCounts: v.pipe(
          ResultCountsSchema,
          v.description('Expanded result count information.'),
        ),
        results: v.pipe(v.array(SearchResultSchema), v.description('Results from a search query.')),
        spellResults: v.pipe(
          v.array(SpellResultSchema),
          v.description('Suggested spelling for the query.'),
        ),
        structuredResults: v.pipe(
          v.array(StructuredResultSchema),
          v.description(
            'Structured results for the user query. These results are not counted against the page_size.',
          ),
        ),
      }),
    ),
    v.description('The search API response.'),
  ),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const StartUploadItemRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connectorName: v.pipe(
          v.string(),
          v.description(
            'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          ),
        ),
        debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      }),
    ),
    v.description('Start upload file request.'),
  ),
  v.metadata({ ref: 'StartUploadItemRequest' }),
)

export type StartUploadItemRequest = v.InferOutput<typeof StartUploadItemRequestSchema>

export const SuggestRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceRestrictions: v.pipe(
          v.array(DataSourceRestrictionSchema),
          v.description(
            'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description(
            'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
          ),
        ),
        requestOptions: v.pipe(
          RequestOptionsSchema,
          v.description('Request options, such as the search application and user timezone.'),
        ),
      }),
    ),
    v.description('Request of suggest API.'),
  ),
  v.metadata({ ref: 'SuggestRequest' }),
)

export type SuggestRequest = v.InferOutput<typeof SuggestRequestSchema>

export const SuggestResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        peopleSuggestion: v.pipe(
          PeopleSuggestionSchema,
          v.description(
            'This is present when the suggestion indicates a person. It contains more information about the person - like their email ID, name etc.',
          ),
        ),
        querySuggestion: v.pipe(
          QuerySuggestionSchema,
          v.description(
            'This field will be present if the suggested query is a word/phrase completion.',
          ),
        ),
        source: v.pipe(SourceSchema, v.description('The source of the suggestion.')),
        suggestedQuery: v.pipe(
          v.string(),
          v.description(
            'The suggested query that will be used for search, when the user clicks on the suggestion',
          ),
        ),
      }),
    ),
    v.description('One suggestion result.'),
  ),
  v.metadata({ ref: 'SuggestResult' }),
)

export type SuggestResult = v.InferOutput<typeof SuggestResultSchema>

export const SuggestResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        suggestResults: v.pipe(v.array(SuggestResultSchema), v.description('List of suggestions.')),
      }),
    ),
    v.description('Response of the suggest API.'),
  ),
  v.metadata({ ref: 'SuggestResponse' }),
)

export type SuggestResponse = v.InferOutput<typeof SuggestResponseSchema>

export const UnreserveItemsRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectorName: v.pipe(
        v.string(),
        v.description(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
      ),
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      queue: v.pipe(v.string(), v.description('The name of a queue to unreserve items from.')),
    }),
  ),
  v.metadata({ ref: 'UnreserveItemsRequest' }),
)

export type UnreserveItemsRequest = v.InferOutput<typeof UnreserveItemsRequestSchema>

export const UpdateDataSourceRequestSchema = v.pipe(
  v.partial(
    v.object({
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      source: DataSourceSchema,
      updateMask: v.pipe(
        v.string(),
        v.description(
          "Only applies to [`settings.datasources.patch`](https://developers.google.com/cloud-search/docs/reference/rest/v1/settings.datasources/patch). Update mask to control which fields to update. Example field paths: `name`, `displayName`. * If `update_mask` is non-empty, then only the fields specified in the `update_mask` are updated. * If you specify a field in the `update_mask`, but don't specify its value in the source, that field is cleared. * If the `update_mask` is not present or empty or has the value `*`, then all fields are updated.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateDataSourceRequest' }),
)

export type UpdateDataSourceRequest = v.InferOutput<typeof UpdateDataSourceRequestSchema>

export const UpdateSchemaRequestSchema = v.pipe(
  v.partial(
    v.object({
      debugOptions: v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
      schema: v.pipe(SchemaSchema, v.description('The new schema for the source.')),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateSchemaRequest' }),
)

export type UpdateSchemaRequest = v.InferOutput<typeof UpdateSchemaRequestSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
