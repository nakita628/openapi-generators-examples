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

export const AbuseReportingConfigSchema = Type.Object(
  {
    recordingAllowed: Type.Optional(
      Type.Boolean({
        description: 'Whether the current call may include video recordings in its abuse reports.',
      }),
    ),
    writtenUgcAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current call may include user generated content (chat, polls, Q&A...) in its abuse reports.',
      }),
    ),
  },
  {
    ref: 'AbuseReportingConfig',
    description: 'Abuse reporting configuration outlining what is supported in this conference.',
  },
)

export type AbuseReportingConfig = Static<typeof AbuseReportingConfigSchema>

export const AckInfoSchema = Type.Object(
  {
    unackedDeviceCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of meeting devices that have not acked yet.',
        readOnly: true,
      }),
    ),
    unackedDeviceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. IDs of meeting devices (at most ten are provided) that have not acked yet.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AckInfo',
    description: 'Information about how devices in a meeting have acked for a session/operation.',
  },
)

export type AckInfo = Static<typeof AckInfoSchema>

export const AclFixRequestSchema = Type.Object(
  {
    recipientEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For Spaces messages: This field is ignored. For DMs messages: The list of email addresses that should be added to the Drive item\'s ACL. In general, the list should not be empty when the boolean "should_fix" field is set; otherwise, the list should be empty. During transition - when clients do not specify this field but the "should_fix" is true, we follow the legacy behavior: share to all users in the DM regardless of emails. This behavior is being phased out.',
      }),
    ),
    role: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('READER'),
        Type.Literal('COMMENTER'),
        Type.Literal('WRITER'),
      ]),
    ),
    shouldFix: Type.Optional(
      Type.Boolean({
        description:
          "Whether to attempt to fix the ACL by adding the room or DM members to the Drive file's ACL.",
      }),
    ),
  },
  {
    ref: 'AclFixRequest',
    description:
      "The request set by clients to instruct Backend how the user intend to fix the ACL. Technically it's not a request to ACL Fixer, because Backend uses /DriveService.Share to modify Drive ACLs.",
  },
)

export type AclFixRequest = Static<typeof AclFixRequestSchema>

export const AclFixStatusSchema = Type.Object(
  {
    fixability: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('ALREADY_ACCESSIBLE'),
        Type.Literal('CAN_FIX'),
        Type.Literal('CANNOT_FIX'),
        Type.Literal('ACL_FIXER_ERROR'),
      ]),
    ),
    fixableEmailAddress: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of recipient email addresses for which access can be granted. This field contains the same email addresses from the GetMessagePreviewMetadata request if all recipients can be successfully added to the ACL as determined by Drive ACL Fixer. For now, the field is non-empty if and only if the "fixability" value is "CAN_FIX".',
      }),
    ),
    outOfDomainWarningEmailAddress: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of recipient email addresses for which an out-of-domain-sharing warning must be shown, stating that these email addresses are not in the Google Apps organization that the requested item belong to. Empty if all recipients are in the same Google Apps organization.',
      }),
    ),
  },
  {
    ref: 'AclFixStatus',
    description:
      'The message reconstructed based on information in the response of /PermissionFixOptionsService.Query (or the Apiary API that wraps it). Indicates the ability of the requester to change the access to the Drive file for the room roster or the DM members. Used in GetMessagePreviewMetadataResponse only.',
  },
)

export type AclFixStatus = Static<typeof AclFixStatusSchema>

export const AclInfoSchema = Type.Object(
  {
    groupsCount: Type.Optional(
      Type.Integer({
        description: 'Number of groups which have at least read access to the document.',
      }),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIMITED'),
          Type.Literal('DASHER_DOMAIN_WITH_LINK'),
          Type.Literal('DASHER_DOMAIN'),
          Type.Literal('PUBLIC_WITH_LINK'),
          Type.Literal('PUBLIC'),
          Type.Literal('TEAM_DRIVE'),
        ],
        { description: 'The scope to which the content was shared.' },
      ),
    ),
    usersCount: Type.Optional(
      Type.Integer({
        description: 'Number of users which have at least read access to the document.',
      }),
    ),
  },
  { ref: 'AclInfo', description: 'Next tag: 4' },
)

export type AclInfo = Static<typeof AclInfoSchema>

export const ActionParameterSchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  {
    ref: 'ActionParameter',
    description:
      'List of string parameters that developers can specify when the above action method (in apps script) is invoked. An example use case is for 3 snooze buttons: snooze now, snooze 1 day, snooze next week. Developers can have action method = snooze() and pass the snooze type and snooze time in list of string parameters.',
  },
)

export type ActionParameter = Static<typeof ActionParameterSchema>

export const AddonComposeUiActionMarkupSchema = Type.Object(
  { type: Type.Optional(Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('DISMISS')])) },
  { ref: 'AddonComposeUiActionMarkup' },
)

export type AddonComposeUiActionMarkup = Static<typeof AddonComposeUiActionMarkupSchema>

export const RosterIdSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'Opaque, server-assigned ID of the Roster.' })) },
  { ref: 'RosterId', description: 'Primary key for Roster resource.' },
)

export type RosterId = Static<typeof RosterIdSchema>

export const AppIdSchema = Type.Object(
  {
    appType: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_TYPE_UNSPECIFIED'),
          Type.Literal('APP'),
          Type.Literal('GSUITE_APP'),
          Type.Literal('INCOMING_WEBHOOK'),
        ],
        { description: 'Enum indicating the type of App this is.' },
      ),
    ),
    gsuiteAppType: Type.Optional(
      Type.Union(
        [
          Type.Literal('GSUITE_APP_TYPE_UNSPECIFIED'),
          Type.Literal('TASKS_APP'),
          Type.Literal('CALENDAR_APP'),
          Type.Literal('DOCS_APP'),
          Type.Literal('SHEETS_APP'),
          Type.Literal('SLIDES_APP'),
          Type.Literal('MEET_APP'),
          Type.Literal('ASSISTIVE_SUGGESTION_APP'),
          Type.Literal('CONTACTS_APP'),
          Type.Literal('ACTIVITY_FEED_APP'),
          Type.Literal('DRIVE_APP'),
          Type.Literal('CHAT_IN_MEET_APP'),
        ],
        {
          description:
            'Enum indicating which 1P App this is when app_type is GSUITE_APP. Determined & set by the 1P API as a convenience for all users of this identifier(Eg. clients, chime, backend etc.) to map to 1P properties.',
        },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Numeric identifier of the App. Set to Project number for 1/3P Apps. For Webhook, this is WebhookId. Determined & set by the 1P API from App credentials on the side channel.',
      }),
    ),
  },
  { ref: 'AppId', description: 'Identifier of an App.' },
)

export type AppId = Static<typeof AppIdSchema>

export const UserIdSchema = Type.Object(
  {
    actingUserId: Type.Optional(
      Type.String({
        description:
          "Optional. Opaque, server-assigned ID of the user profile associated with App/user acting on behalf of the human user. This is currently only set when a 3P application is acting on the user's behalf.",
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Opaque, server-assigned ID of the User.' })),
    originAppId: Type.Optional(AppIdSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('HUMAN'), Type.Literal('BOT')], {
        description:
          'Clients do not need to send UserType to Backend, but Backend will always send this field to clients per the following rule: 1. For HUMAN Ids, the field is empty but by default .getType() will return HUMAN. 2. For BOT Ids, the field is ALWAYS set to BOT.',
      }),
    ),
  },
  { ref: 'UserId', description: 'Primary key for User resource.' },
)

export type UserId = Static<typeof UserIdSchema>

export const MemberIdSchema = Type.Object(
  { rosterId: Type.Optional(RosterIdSchema), userId: Type.Optional(UserIdSchema) },
  {
    ref: 'MemberId',
    description:
      'Eventually this can be updated to a oneOf User, Space (for nested spaces), Bots or Service, as and when these use cases come up.',
  },
)

export type MemberId = Static<typeof MemberIdSchema>

export const AffectedMembershipSchema = Type.Object(
  {
    affectedMember: Type.Optional(MemberIdSchema),
    priorMembershipRole: Type.Optional(
      Type.Union([
        Type.Literal('ROLE_UNKNOWN'),
        Type.Literal('ROLE_NONE'),
        Type.Literal('ROLE_INVITEE'),
        Type.Literal('ROLE_MEMBER'),
        Type.Literal('ROLE_OWNER'),
      ]),
    ),
    priorMembershipState: Type.Optional(
      Type.Union([
        Type.Literal('MEMBER_UNKNOWN'),
        Type.Literal('MEMBER_INVITED'),
        Type.Literal('MEMBER_JOINED'),
        Type.Literal('MEMBER_NOT_A_MEMBER'),
        Type.Literal('MEMBER_FAILED'),
      ]),
    ),
    targetMembershipRole: Type.Optional(
      Type.Union([
        Type.Literal('ROLE_UNKNOWN'),
        Type.Literal('ROLE_NONE'),
        Type.Literal('ROLE_INVITEE'),
        Type.Literal('ROLE_MEMBER'),
        Type.Literal('ROLE_OWNER'),
      ]),
    ),
  },
  {
    ref: 'AffectedMembership',
    description:
      "Earlier we used to populate just the affected_members list and inferred the new membership state (roles didn't exist back then) from the Type. go/dynamite-finra required backend to know the previous membership state to reconstruct membership history. The proper solution involved cleaning up up Type enum, but it was used in many, many places. This was added as a stop-gap solution to unblock FINRA without breaking everything. Later role update and target audience update started relying on this to communicate information to clients about what transition happened. So this is now required to be populated and should be in sync with affected_members for new messages.",
  },
)

export type AffectedMembership = Static<typeof AffectedMembershipSchema>

export const AllAuthenticatedUsersProtoSchema = Type.Object(
  {},
  {
    ref: 'AllAuthenticatedUsersProto',
    description:
      'Represents a principal who has authenticated as any kind of user which the application understands. This is typically used for "wiki-like" security, where anyone is allowed access so long as they can be held accountable for that access. Since the purpose is knowing whom to blame, it is up to the application to decide what kinds of users it knows how to blame. For example, an application might choose to include GAIA users in "all authenticated users", but not include MDB users. Nothing here.',
  },
)

export type AllAuthenticatedUsersProto = Static<typeof AllAuthenticatedUsersProtoSchema>

export const DeleteMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteMetadata',
    description:
      'A message delete in Dynamite inserts a Babel-only item containing this field. This is only inserted for messages before the source-of-truth flip. See go/hsc-message-deletions for more details.',
  },
)

export type DeleteMetadata = Static<typeof DeleteMetadataSchema>

export const EditMetadataSchema = Type.Object(
  {},
  {
    ref: 'EditMetadata',
    description: 'A message edit in Dynamite inserts a Babel-only item containing this field.',
  },
)

export type EditMetadata = Static<typeof EditMetadataSchema>

export const HangoutVideoEventMetadataSchema = Type.Object(
  {
    hangoutVideoType: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_HANGOUT_VIDEO_EVENT_TYPE'),
        Type.Literal('VIDEO_START'),
        Type.Literal('VIDEO_END'),
      ]),
    ),
  },
  {
    ref: 'HangoutVideoEventMetadata',
    description: 'A message representing the Hangout video start/end events in Babel',
  },
)

export type HangoutVideoEventMetadata = Static<typeof HangoutVideoEventMetadataSchema>

export const BabelPlaceholderMetadataSchema = Type.Object(
  {
    deleteMetadata: Type.Optional(DeleteMetadataSchema),
    editMetadata: Type.Optional(EditMetadataSchema),
    hangoutVideoMetadata: Type.Optional(HangoutVideoEventMetadataSchema),
  },
  {
    ref: 'BabelPlaceholderMetadata',
    description:
      'Annotation metadata for Babel-only items that signals which type of placeholder message should be displayed in Babel clients.',
  },
)

export type BabelPlaceholderMetadata = Static<typeof BabelPlaceholderMetadataSchema>

export const CardCapabilityMetadataSchema = Type.Object(
  {
    requiredCapabilities: Type.Optional(
      Type.Array(Type.Union([Type.Literal('UNKNOWN'), Type.Literal('SUPPORTS_BASE_CARDS')]), {
        description: 'NEXT TAG : 2',
      }),
    ),
  },
  { ref: 'CardCapabilityMetadata' },
)

export type CardCapabilityMetadata = Static<typeof CardCapabilityMetadataSchema>

export const AppsDynamiteSharedTextSegmentSchema = Type.Object(
  {
    length: Type.Optional(Type.Integer({ description: 'Length of the segment in the text.' })),
    startIndex: Type.Optional(
      Type.Integer({
        description: 'Start index (0-indexed and inclusive) of the segment in the text.',
      }),
    ),
  },
  { ref: 'AppsDynamiteSharedTextSegment', description: 'Defines a segment in a text.' },
)

export type AppsDynamiteSharedTextSegment = Static<typeof AppsDynamiteSharedTextSegmentSchema>

export const AppsDynamiteSharedTextSegmentsWithDescriptionSchema = Type.Object(
  {
    descriptionType: Type.Optional(
      Type.Union([Type.Literal('DESCRIPTION_TYPE_UNSPECIFIED'), Type.Literal('KEYWORD_MATCH')]),
    ),
    textSegment: Type.Optional(Type.Array(AppsDynamiteSharedTextSegmentSchema)),
  },
  {
    ref: 'AppsDynamiteSharedTextSegmentsWithDescription',
    description: 'Defines text segments with description type associated.',
  },
)

export type AppsDynamiteSharedTextSegmentsWithDescription = Static<
  typeof AppsDynamiteSharedTextSegmentsWithDescriptionSchema
>

export const AppsDynamiteSharedTextWithDescriptionSchema = Type.Object(
  {
    textBody: Type.Optional(Type.String()),
    textSegmentsWithDescription: Type.Optional(
      Type.Array(AppsDynamiteSharedTextSegmentsWithDescriptionSchema),
    ),
  },
  {
    ref: 'AppsDynamiteSharedTextWithDescription',
    description: 'Defines a text with descriptive text segments associated.',
  },
)

export type AppsDynamiteSharedTextWithDescription = Static<
  typeof AppsDynamiteSharedTextWithDescriptionSchema
>

export const AppsDynamiteSharedMessageComponentSearchInfoSchema = Type.Object(
  {
    matchedSearch: Type.Optional(
      Type.Boolean({ description: 'Whether the whole component matched the search.' }),
    ),
    titleTextWithDescription: Type.Optional(AppsDynamiteSharedTextWithDescriptionSchema),
  },
  {
    ref: 'AppsDynamiteSharedMessageComponentSearchInfo',
    description:
      'Metadata used to describe search information in a specific component of a chat message, for example an annotation or an attachment.',
  },
)

export type AppsDynamiteSharedMessageComponentSearchInfo = Static<
  typeof AppsDynamiteSharedMessageComponentSearchInfoSchema
>

export const ConsentedAppUnfurlMetadataSchema = Type.Object(
  { clientSpecifiedAppId: Type.Optional(UserIdSchema) },
  { ref: 'ConsentedAppUnfurlMetadata', description: 'Annotation metadata app unfurl consent.' },
)

export type ConsentedAppUnfurlMetadata = Static<typeof ConsentedAppUnfurlMetadataSchema>

export const CustomerIdSchema = Type.Object(
  { customerId: Type.Optional(Type.String()) },
  {
    ref: 'CustomerId',
    description: 'Represents a GSuite customer ID. Obfuscated with CustomerIdObfuscator.',
  },
)

export type CustomerId = Static<typeof CustomerIdSchema>

export const AppsDynamiteSharedCustomEmojiSchema = Type.Object(
  {
    blobId: Type.Optional(
      Type.String({
        description:
          'ID for the underlying image data in Blobstore. This field should *only* be present in Spanner or within the server, but should not be exposed in public APIs.',
      }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          'Content type of the file used to upload the emoji. Used for takeout. Written to Spanner when the emoji is created.',
      }),
    ),
    createTimeMicros: Type.Optional(
      Type.String({
        description:
          'Time when the Emoji was created, in microseconds. This field may be present in Spanner, within the server, or in public APIs.',
      }),
    ),
    creatorUserId: Type.Optional(UserIdSchema),
    deleteTimeMicros: Type.Optional(
      Type.String({
        description:
          'Time when the emoji was deleted, in microseconds. This field may be present in Spanner, within the server, or in public APIs. Only present if the emoji has been deleted.',
      }),
    ),
    ephemeralUrl: Type.Optional(
      Type.String({
        description:
          'Output only. A short-lived URL clients can use for directly accessing a custom emoji image. This field is intended for API consumption, and should *never* be persisted to Spanner.',
        readOnly: true,
      }),
    ),
    ownerCustomerId: Type.Optional(CustomerIdSchema),
    readToken: Type.Optional(
      Type.String({
        description:
          'Opaque token that clients use to construct the URL for accessing the custom emoji’s image data. This field is intended for API consumption, and should *never* be persisted to Spanner.',
      }),
    ),
    shortcode: Type.Optional(
      Type.String({
        description:
          'User-provided, human-readable ID for the custom emoji. Users are expected to observe this field in the UI instead of the UUID. This shortcode should be unique within an organization, but has no global uniqueness guarantees, unlike the UUID. This field should *never* be persisted to Spanner.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('EMOJI_STATE_UNSPECIFIED'),
          Type.Literal('EMOJI_ENABLED'),
          Type.Literal('EMOJI_SYSTEM_DISABLED'),
          Type.Literal('EMOJI_HIDDEN'),
          Type.Literal('EMOJI_DELETED'),
        ],
        {
          description:
            'Snapshot of the current state of the emoji, which may differ from the source-of-truth in the CustomEmojis table. This field should *never* be persisted to Spanner.',
        },
      ),
    ),
    updateTimeMicros: Type.Optional(Type.String()),
    uuid: Type.Optional(
      Type.String({
        description:
          'Unique key for a custom emoji resource. Required. This field is *always* populated.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedCustomEmoji',
    description:
      'Proto representation of a custom emoji. May be used in both APIs and in Spanner, but certain fields should be restricted to one or the other. See the per-field documentation for details. NEXT_TAG: 14',
  },
)

export type AppsDynamiteSharedCustomEmoji = Static<typeof AppsDynamiteSharedCustomEmojiSchema>

export const CustomEmojiMetadataSchema = Type.Object(
  { customEmoji: Type.Optional(AppsDynamiteSharedCustomEmojiSchema) },
  { ref: 'CustomEmojiMetadata' },
)

export type CustomEmojiMetadata = Static<typeof CustomEmojiMetadataSchema>

export const DlpActionSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Union([
        Type.Literal('NO_ACTION'),
        Type.Literal('BLOCK'),
        Type.Literal('AUDIT_ONLY'),
        Type.Literal('WARN'),
      ]),
    ),
    unsafeHtmlMessageBody: Type.Optional(
      Type.String({
        description: 'The custom error message defined by the customer administrator.',
      }),
    ),
  },
  { ref: 'DlpAction' },
)

export type DlpAction = Static<typeof DlpActionSchema>

export const DlpScanSummarySchema = Type.Object(
  {
    dlpAction: Type.Optional(DlpActionSchema),
    scanId: Type.Optional(
      Type.String({
        description:
          'The scan ID of the corresponding {@link DlpViolationScanRecord} in the {@link EphemeralDlpScans} Spanner table. This can be used to fetch additional details about the scan, e.g. for audit logging.',
      }),
    ),
    scanNotApplicableForContext: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that was no attempt to scan a message or attachment because it was not applicable in the given context (e.g. atomic mutuate). If this is true, scan_outcome should not be set. This flag is used to identify messages that DLP did not attempt to scan for monitoring scan coverage. Contents that DLP attempted to scan but skipped can be identified by DlpScanOutcome.SCAN_SKIPPED_* reasons. DEPRECATED: The prober can determine this from the context.',
      }),
    ),
    scanOutcome: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCAN_UNKNOWN_OUTCOME'),
          Type.Literal('SCAN_SUCCEEDED_NO_VIOLATION'),
          Type.Literal('SCAN_SUCCEEDED_BLOCK'),
          Type.Literal('SCAN_SUCCEEDED_WARN'),
          Type.Literal('SCAN_SUCCEEDED_AUDIT_ONLY'),
          Type.Literal('SCAN_FAILURE_EXCEPTION'),
          Type.Literal('SCAN_FAILURE_RULE_FETCH_FAILED'),
          Type.Literal('SCAN_FAILURE_TIMEOUT'),
          Type.Literal('SCAN_FAILURE_ALL_RULES_FAILED'),
          Type.Literal('SCAN_FAILURE_ILLEGAL_STATE_FOR_ATTACHMENTS'),
          Type.Literal('SCAN_SKIPPED_EXPERIMENT_DISABLED'),
          Type.Literal('SCAN_SKIPPED_CONSUMER'),
          Type.Literal('SCAN_SKIPPED_NON_HUMAN_USER'),
          Type.Literal('SCAN_SKIPPED_NO_MESSAGE'),
          Type.Literal('SCAN_SKIPPED_USER_ACKNOWLEDGED_WARNING'),
          Type.Literal('SCAN_SKIPPED_MESSAGE_FROM_UNSUPPORTED_ORIGIN'),
          Type.Literal('SCAN_SKIPPED_MESSAGE_SENT_DURING_SPACE_MIGRATION'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_RULES_FOUND'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_ACTION_PARAMS'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_TRIGGER'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_PERMANENT_ERROR'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_EMPTY_RESPONSE'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_UNSUPPORTED_FILE_TYPE'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_NO_VIOLATION'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_BLOCK'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_WARN'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_AUDIT_ONLY'),
        ],
        {
          description:
            'The outcome of a DLP Scan. If this is set, scan_not_applicable_for_context should not be true.',
        },
      ),
    ),
  },
  {
    ref: 'DlpScanSummary',
    description:
      'A summary of a DLP scan event. This is a summary and should contain the minimum amount of data required to identify and process DLP scans. It is written to Starcast and encoded & returned to the client on attachment upload.',
  },
)

export type DlpScanSummary = Static<typeof DlpScanSummarySchema>

export const DataLossPreventionMetadataSchema = Type.Object(
  {
    dlpScanSummary: Type.Optional(DlpScanSummarySchema),
    warnAcknowledged: Type.Optional(
      Type.Boolean({
        description: 'Flag set by client on message resend to bypass WARN violation.',
      }),
    ),
  },
  {
    ref: 'DataLossPreventionMetadata',
    description:
      'Annotation metadata for Data Loss Prevention that pertains to DLP violation on message send or edit events. It is used for client -> BE communication and other downstream process in BE (e.g. storage and audit logging), and it should never be returned to the client.',
  },
)

export type DataLossPreventionMetadata = Static<typeof DataLossPreventionMetadataSchema>

export const TrustedResourceUrlProtoSchema = Type.Object(
  {
    privateDoNotAccessOrElseTrustedResourceUrlWrappedValue: Type.Optional(
      Type.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    ref: 'TrustedResourceUrlProto',
    description:
      'Message containing a string that is safe to use in all URL contexts in DOM APIs and HTML documents; even where the referred-to resource is interpreted as code, e.g., as the src of a script element.',
  },
)

export type TrustedResourceUrlProto = Static<typeof TrustedResourceUrlProtoSchema>

export const DmIdSchema = Type.Object(
  {
    dmId: Type.Optional(
      Type.String({ description: 'Unique server assigned Id, per Direct Message Space.' }),
    ),
  },
  { ref: 'DmId' },
)

export type DmId = Static<typeof DmIdSchema>

export const SpaceIdSchema = Type.Object(
  { spaceId: Type.Optional(Type.String({ description: 'Unique, immutable ID of the Space' })) },
  { ref: 'SpaceId', description: 'Primary key for Space resource.' },
)

export type SpaceId = Static<typeof SpaceIdSchema>

export const GroupIdSchema = Type.Object(
  { dmId: Type.Optional(DmIdSchema), spaceId: Type.Optional(SpaceIdSchema) },
  {
    ref: 'GroupId',
    description:
      'Id representing a group that could be a space, a chat, or a direct message space. Which ID is set here will determine which group',
  },
)

export type GroupId = Static<typeof GroupIdSchema>

export const AppsDynamiteSharedDimensionSchema = Type.Object(
  { height: Type.Optional(Type.Integer()), width: Type.Optional(Type.Integer()) },
  { ref: 'AppsDynamiteSharedDimension', description: 'Dimension for the uploaded attachments.' },
)

export type AppsDynamiteSharedDimension = Static<typeof AppsDynamiteSharedDimensionSchema>

export const TopicIdSchema = Type.Object(
  {
    groupId: Type.Optional(GroupIdSchema),
    topicId: Type.Optional(
      Type.String({
        description:
          "Opaque, server-assigned ID of the Topic. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique. Internal usage: this field can be empty in the following cases: 1. To create the first message in a topic. 2. To list last N messages of a Space (regardless of topic).",
      }),
    ),
  },
  { ref: 'TopicId' },
)

export type TopicId = Static<typeof TopicIdSchema>

export const MessageParentIdSchema = Type.Object(
  { topicId: Type.Optional(TopicIdSchema) },
  {
    ref: 'MessageParentId',
    description:
      "Primary key identifying Message resource's immediate parent. For top-level Messages, either topic_id or chat_id is populated. For replies, message_id is populated with the topic Message's ID.",
  },
)

export type MessageParentId = Static<typeof MessageParentIdSchema>

export const MessageIdSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.String({
        description:
          "Opaque, server-assigned ID of the Message. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique.",
      }),
    ),
    parentId: Type.Optional(MessageParentIdSchema),
  },
  { ref: 'MessageId', description: 'Primary key for Message resource.' },
)

export type MessageId = Static<typeof MessageIdSchema>

export const AppsDynamiteSharedBackendUploadMetadataSchema = Type.Object(
  {
    blobPath: Type.Optional(
      Type.String({ description: 'Blobstore path for the uploaded attachment' }),
    ),
    contentName: Type.Optional(
      Type.String({ description: 'The original file name for the content, not the full path.' }),
    ),
    contentSize: Type.Optional(
      Type.String({
        description:
          'Scotty reported content size by default. http://google3/uploader/agent/scotty_agent.proto?l=101&rcl=140889785',
      }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      }),
    ),
    dlpScanOutcome: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCAN_UNKNOWN_OUTCOME'),
          Type.Literal('SCAN_SUCCEEDED_NO_VIOLATION'),
          Type.Literal('SCAN_SUCCEEDED_BLOCK'),
          Type.Literal('SCAN_SUCCEEDED_WARN'),
          Type.Literal('SCAN_SUCCEEDED_AUDIT_ONLY'),
          Type.Literal('SCAN_FAILURE_EXCEPTION'),
          Type.Literal('SCAN_FAILURE_RULE_FETCH_FAILED'),
          Type.Literal('SCAN_FAILURE_TIMEOUT'),
          Type.Literal('SCAN_FAILURE_ALL_RULES_FAILED'),
          Type.Literal('SCAN_FAILURE_ILLEGAL_STATE_FOR_ATTACHMENTS'),
          Type.Literal('SCAN_SKIPPED_EXPERIMENT_DISABLED'),
          Type.Literal('SCAN_SKIPPED_CONSUMER'),
          Type.Literal('SCAN_SKIPPED_NON_HUMAN_USER'),
          Type.Literal('SCAN_SKIPPED_NO_MESSAGE'),
          Type.Literal('SCAN_SKIPPED_USER_ACKNOWLEDGED_WARNING'),
          Type.Literal('SCAN_SKIPPED_MESSAGE_FROM_UNSUPPORTED_ORIGIN'),
          Type.Literal('SCAN_SKIPPED_MESSAGE_SENT_DURING_SPACE_MIGRATION'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_RULES_FOUND'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_ACTION_PARAMS'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_NO_APPLICABLE_RULES_FOR_TRIGGER'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_PERMANENT_ERROR'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_CHANGELING_EMPTY_RESPONSE'),
          Type.Literal('SCAN_RULE_EVALUATION_SKIPPED_UNSUPPORTED_FILE_TYPE'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_NO_VIOLATION'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_BLOCK'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_WARN'),
          Type.Literal('SCAN_SUCCEEDED_WITH_FAILURES_AUDIT_ONLY'),
        ],
        {
          description:
            'The results of the Data Loss Prevention (DLP) scan of the attachment. DEPRECATED: use dlp_scan_summary instead.',
        },
      ),
    ),
    dlpScanSummary: Type.Optional(DlpScanSummarySchema),
    groupId: Type.Optional(GroupIdSchema),
    isClientSideTranscodedVideo: Type.Optional(
      Type.Boolean({
        description:
          'If the uploaded file is a video that has been transcoded on the client side Next tag: 18',
      }),
    ),
    originalDimension: Type.Optional(AppsDynamiteSharedDimensionSchema),
    quoteReplyMessageId: Type.Optional(MessageIdSchema),
    sha256: Type.Optional(Type.String({ description: 'The SHA256 hash of the attachment bytes.' })),
    uploadIp: Type.Optional(
      Type.String({
        description:
          'User IP address at upload time. Ex. "123.1.2.3". Used by Ares abuse scanning.',
      }),
    ),
    uploadTimestampUsec: Type.Optional(
      Type.String({ description: 'Timestamp of when user finished uploading the content.' }),
    ),
    videoId: Type.Optional(
      Type.String({
        description:
          "VideoID of the video attachments. This ID shall meets the Youtube ID format of 16 hex characters. For example, '4c14b8825af6059b' is a valid ID.",
      }),
    ),
    videoThumbnailBlobId: Type.Optional(
      Type.String({ description: 'Full Blobstore ID for the video thumbnail.' }),
    ),
    virusScanResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_VIRUS_SCAN_RESULT'),
          Type.Literal('CLEAN'),
          Type.Literal('INFECTED'),
          Type.Literal('ERROR'),
          Type.Literal('POLICY_VIOLATION'),
        ],
        { description: 'Result for a virus scan.' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedBackendUploadMetadata',
    description: 'Metadata used only in Dynamite backend for uploaded attachments.',
  },
)

export type AppsDynamiteSharedBackendUploadMetadata = Static<
  typeof AppsDynamiteSharedBackendUploadMetadataSchema
>

export const AuthorizedItemIdSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Serialized ID of the Drive resource' })),
    resourceKey: Type.Optional(
      Type.String({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      }),
    ),
  },
  {
    ref: 'AuthorizedItemId',
    description:
      'A combination of an identifier for a Drive resource (e.g. file, folder, or drive) and any secrets needed to access it. The secrets should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  },
)

export type AuthorizedItemId = Static<typeof AuthorizedItemIdSchema>

export const AppsDynamiteSharedDlpMetricsMetadataSchema = Type.Object(
  {
    dlpStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('DLP_STATUS_UNKNOWN'),
          Type.Literal('DLP_DISABLED'),
          Type.Literal('DLP_ENABLED_NO_RULE_FETCH'),
          Type.Literal('DLP_ENABLED_RULES_FETCHED_NO_RULES'),
          Type.Literal('DLP_ENABLED_RULES_FETCHED_NO_APPLICABLE_RULES'),
          Type.Literal('DLP_ENABLED_RULES_FETCHED_AND_EVALUATED'),
          Type.Literal('DLP_ENABLED_SCAN_TIMEOUT'),
          Type.Literal('DLP_ENABLED_SCAN_FAILED'),
        ],
        {
          description:
            '[required] Describes the DLP status of message send and attachment upload events.',
        },
      ),
    ),
  },
  { ref: 'AppsDynamiteSharedDlpMetricsMetadata', description: 'LINT.IfChange' },
)

export type AppsDynamiteSharedDlpMetricsMetadata = Static<
  typeof AppsDynamiteSharedDlpMetricsMetadataSchema
>

export const AppsDynamiteSharedVideoReferenceSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Available transcode format. Value is defined in video/storage/proto/content_header.proto',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_STATUS'),
          Type.Literal('SUCCESS'),
          Type.Literal('ERROR'),
          Type.Literal('NOT_APPLICABLE'),
          Type.Literal('THUMBNAIL_SUCCESS'),
          Type.Literal('GO_LIVE_SUCCESS'),
        ],
        { description: 'Transcode status' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedVideoReference',
    description: 'Reference to a transcoded video attachment.',
  },
)

export type AppsDynamiteSharedVideoReference = Static<typeof AppsDynamiteSharedVideoReferenceSchema>

export const UploadMetadataSchema = Type.Object(
  {
    attachmentToken: Type.Optional(
      Type.String({
        description:
          'Opaque token. Clients shall simply pass it back to the Backend. There is no guarantee the attachment_token returned on subsequent reads is the same even if nothing has changed. This field will NOT be saved into storage.',
      }),
    ),
    backendUploadMetadata: Type.Optional(AppsDynamiteSharedBackendUploadMetadataSchema),
    clonedAuthorizedItemId: Type.Optional(AuthorizedItemIdSchema),
    clonedDriveAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRIVE_ACTION_UNSPECIFIED'),
          Type.Literal('ADD_TO_DRIVE'),
          Type.Literal('ORGANIZE'),
          Type.Literal('ADD_SHORTCUT'),
          Type.Literal('ADD_ANOTHER_SHORTCUT'),
        ],
        {
          description:
            'DriveAction for organizing the cloned version of this upload in Drive, if the file has been added to Drive. This field is not set if the file has not been added to Drive. Additionally, this field is only set when part of a FileResult in a ListFilesResponse.',
        },
      ),
    ),
    clonedDriveId: Type.Optional(
      Type.String({
        description:
          'Reference to a Drive ID, if this upload file has been previously cloned to Drive. Note: this is deprecated in favor of the AuthorizedItemId below.',
      }),
    ),
    contentName: Type.Optional(
      Type.String({ description: 'The original file name for the content, not the full path.' }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      }),
    ),
    dlpMetricsMetadata: Type.Optional(AppsDynamiteSharedDlpMetricsMetadataSchema),
    latestVirusScanTimestamp: Type.Optional(
      Type.String({
        description: 'The timestamp of the most recent virus scan completed (in microseconds).',
      }),
    ),
    localId: Type.Optional(
      Type.String({
        description:
          'A copy of the LocalId in Annotation. This field is supposed to be filled by server only.',
      }),
    ),
    originalDimension: Type.Optional(AppsDynamiteSharedDimensionSchema),
    videoReference: Type.Optional(AppsDynamiteSharedVideoReferenceSchema),
    virusScanResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_VIRUS_SCAN_RESULT'),
          Type.Literal('CLEAN'),
          Type.Literal('INFECTED'),
          Type.Literal('ERROR'),
          Type.Literal('POLICY_VIOLATION'),
        ],
        {
          description:
            "Result for a virus scan. It's duplicated in the above field apps.dynamite.shared.BackendUploadMetadata",
        },
      ),
    ),
  },
  { ref: 'UploadMetadata', description: 'Annotation metadata for user Upload artifacts.' },
)

export type UploadMetadata = Static<typeof UploadMetadataSchema>

export const LegacyUploadMetadataSchema = Type.Object(
  {
    legacyUniqueId: Type.Optional(
      Type.String({
        description:
          'A unique ID generated from legacy UploadMetadata. This is used for interopping URLs after uploading blob to shared drive. Links in Classic might break without this. go/drive-file-attachment-interop-from-dynamite.',
      }),
    ),
    uploadMetadata: Type.Optional(UploadMetadataSchema),
  },
  {
    ref: 'LegacyUploadMetadata',
    description: 'The original UploadMetadata that this DriveMetadata was converted from.',
  },
)

export type LegacyUploadMetadata = Static<typeof LegacyUploadMetadataSchema>

export const WrappedResourceKeySchema = Type.Object(
  {
    resourceKey: Type.Optional(
      Type.String({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      }),
    ),
  },
  {
    ref: 'WrappedResourceKey',
    description:
      'A wrapper around a raw resource key. The secret should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  },
)

export type WrappedResourceKey = Static<typeof WrappedResourceKeySchema>

export const DriveMetadataSchema = Type.Object(
  {
    aclFixRequest: Type.Optional(AclFixRequestSchema),
    aclFixStatus: Type.Optional(AclFixStatusSchema),
    canEdit: Type.Optional(
      Type.Boolean({ description: 'Can the current user edit this resource' }),
    ),
    canShare: Type.Optional(
      Type.Boolean({ description: 'Can the current user share this resource' }),
    ),
    canView: Type.Optional(
      Type.Boolean({ description: 'Can the current user view this resource' }),
    ),
    driveAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRIVE_ACTION_UNSPECIFIED'),
          Type.Literal('ADD_TO_DRIVE'),
          Type.Literal('ORGANIZE'),
          Type.Literal('ADD_SHORTCUT'),
          Type.Literal('ADD_ANOTHER_SHORTCUT'),
        ],
        {
          description:
            'DriveAction for organizing this file in Drive. If the user does not have access to the Drive file, the value will be DriveAction.DRIVE_ACTION_UNSPECIFIED. This field is only set when part of a FileResult in a ListFilesResponse.',
        },
      ),
    ),
    driveState: Type.Optional(
      Type.Union([
        Type.Literal('DRIVE_STATE_UNSPECIFIED'),
        Type.Literal('IN_MY_DRIVE'),
        Type.Literal('IN_TEAM_DRIVE'),
        Type.Literal('SHARED_IN_DRIVE'),
        Type.Literal('NOT_IN_DRIVE'),
      ]),
    ),
    embedUrl: Type.Optional(TrustedResourceUrlProtoSchema),
    encryptedDocId: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the Drive link contains an encrypted doc ID. If true, Dynamite should not attempt to query the doc ID in Drive Service. See go/docid-encryption for details.',
      }),
    ),
    encryptedResourceKey: Type.Optional(
      Type.String({
        description: 'This is deprecated and unneeded. TODO (b/182479059): Remove this.',
      }),
    ),
    externalMimetype: Type.Optional(
      Type.String({
        description:
          'External mimetype of the Drive Resource (Useful for creating Drive URL) See: http://b/35219462',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Drive resource ID of the artifact.' })),
    isDownloadRestricted: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated. Whether the setting to restrict downloads is enabled for this file. This was previously used to determine whether to hide the download and print buttons in the UI, but is no longer used by clients, because Projector now independently queries Drive to ensure that we have the most up-to-date value.',
      }),
    ),
    isOwner: Type.Optional(
      Type.Boolean({
        description:
          "If the current user is the Drive file's owner. The field is currently only set for Annotations for the ListFiles action (as opposed to fetching Topics/Messages with Drive annotations).",
      }),
    ),
    legacyUploadMetadata: Type.Optional(LegacyUploadMetadataSchema),
    mimetype: Type.Optional(Type.String({ description: 'Mimetype of the Drive Resource' })),
    organizationDisplayName: Type.Optional(
      Type.String({ description: 'The display name of the organization owning the Drive item.' }),
    ),
    shortcutAuthorizedItemId: Type.Optional(AuthorizedItemIdSchema),
    shouldNotRender: Type.Optional(
      Type.Boolean({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      }),
    ),
    thumbnailHeight: Type.Optional(
      Type.Integer({ description: 'Thumbnail image of the Drive Resource' }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({ description: 'Thumbnail image of the Drive Resource' }),
    ),
    thumbnailWidth: Type.Optional(
      Type.Integer({ description: 'Thumbnail image of the Drive Resource' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the Drive Resource' })),
    urlFragment: Type.Optional(
      Type.String({
        description:
          'Url string fragment that generally indicates the specific location in the linked file. Example: #header=h.123abc456. If the fragment is not present this will not be present and therefore default to an empty string. The "#" will not be included.',
      }),
    ),
    wrappedResourceKey: Type.Optional(WrappedResourceKeySchema),
  },
  { ref: 'DriveMetadata', description: 'Annotation metadata for Drive artifacts.' },
)

export type DriveMetadata = Static<typeof DriveMetadataSchema>

export const FormatMetadataSchema = Type.Object(
  {
    fontColor: Type.Optional(
      Type.Integer({
        description:
          'Font color is set if and only if format_type is FONT_COLOR. The components are stored as (alpha << 24) | (red << 16) | (green << 8) | blue. Clients should always set the alpha component to 0xFF. NEXT TAG: 3',
      }),
    ),
    formatType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('BOLD'),
          Type.Literal('ITALIC'),
          Type.Literal('STRIKE'),
          Type.Literal('SOURCE_CODE'),
          Type.Literal('MONOSPACE'),
          Type.Literal('HIDDEN'),
          Type.Literal('MONOSPACE_BLOCK'),
          Type.Literal('UNDERLINE'),
          Type.Literal('FONT_COLOR'),
          Type.Literal('BULLETED_LIST'),
          Type.Literal('BULLETED_LIST_ITEM'),
          Type.Literal('CLIENT_HIDDEN'),
        ],
        {
          description:
            'LINT.ThenChange(//depot/google3/apps/dynamite/v1/web/datakeys/annotated_span.proto)',
        },
      ),
    ),
  },
  { ref: 'FormatMetadata', description: 'Annotation metadata for markup formatting' },
)

export type FormatMetadata = Static<typeof FormatMetadataSchema>

export const AppsDynamiteSharedRetentionSettingsSchema = Type.Object(
  {
    expiryTimestamp: Type.Optional(
      Type.String({
        description:
          'The timestamp after which the message/topic should be removed, in microseconds since the epoch, when state == EPHEMERAL_ONE_DAY. The value should not be set in other cases.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_RETENTION_STATE'),
          Type.Literal('PERMANENT'),
          Type.Literal('EPHEMERAL_ONE_DAY'),
        ],
        { description: 'The retention state.' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedRetentionSettings',
    description: 'The settings of retention period of a message or topic.',
  },
)

export type AppsDynamiteSharedRetentionSettings = Static<
  typeof AppsDynamiteSharedRetentionSettingsSchema
>

export const GroupRetentionSettingsUpdatedMetaDataSchema = Type.Object(
  {
    initiator: Type.Optional(UserIdSchema),
    retentionSettings: Type.Optional(AppsDynamiteSharedRetentionSettingsSchema),
  },
  { ref: 'GroupRetentionSettingsUpdatedMetaData' },
)

export type GroupRetentionSettingsUpdatedMetaData = Static<
  typeof GroupRetentionSettingsUpdatedMetaDataSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema = Type.Object(
  {
    nudgeType: Type.Optional(
      Type.Union([Type.Literal('UNDEFINED'), Type.Literal('REPLY'), Type.Literal('FOLLOW_UP')], {
        description: 'Nudge type of the nudge feed item.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemNudge',
    description:
      'Existence of this attribute indicates that the AF item is for a message nudge item.',
  },
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemNudge = Static<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemReactions',
    description:
      'Existence of this attribute indicates that the AF item is for message reactions, but it is intentionally left empty since the list of reactions can be found in the top-level Message.Reactions.',
  },
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemReactions = Static<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema = Type.Object(
  {
    replyType: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('ROOT'), Type.Literal('FOLLOWER')], {
        description:
          "Reply type of the thread reply feed item. The field is not persisted in storage. It's populated when constructing Activity Feed payload.",
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply',
    description: 'Existence of this attribute indicates that the AF item is for thread reply.',
  },
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply = Static<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('DIRECT'), Type.Literal('ALL')], {
        description: 'User mention type',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention',
    description:
      'Existence of this attribute indicates that the AF item is for a user mention item.',
  },
)

export type AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention = Static<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema
>

export const AppsDynamiteSharedChatItemActivityInfoSchema = Type.Object(
  {
    feedItemNudge: Type.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema),
    feedItemReactions: Type.Optional(AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema),
    feedItemThreadReply: Type.Optional(
      AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema,
    ),
    feedItemUserMention: Type.Optional(
      AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema,
    ),
  },
  { ref: 'AppsDynamiteSharedChatItemActivityInfo' },
)

export type AppsDynamiteSharedChatItemActivityInfo = Static<
  typeof AppsDynamiteSharedChatItemActivityInfoSchema
>

export const AppsDynamiteSharedChatItemGroupInfoSchema = Type.Object(
  {
    attributeCheckerGroupType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_CHECKER_GROUP_TYPE_UNSPECIFIED'),
          Type.Literal('ONE_TO_ONE_HUMAN_DM'),
          Type.Literal('ONE_TO_ONE_BOT_DM'),
          Type.Literal('IMMUTABLE_MEMBERSHIP_GROUP_DM'),
          Type.Literal('FLAT_ROOM'),
          Type.Literal('THREADED_ROOM'),
          Type.Literal('IMMUTABLE_MEMBERSHIP_HUMAN_DM'),
          Type.Literal('POST_ROOM'),
          Type.Literal('ACTIVITY_FEED'),
        ],
        {
          description:
            'This is needed to determine what type of group the source message came from to support click-to-source.',
        },
      ),
    ),
    groupName: Type.Optional(Type.String()),
    groupReadTimeUsec: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the group containing the message has been read by the user.',
      }),
    ),
    inlineThreadingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the group has inline replies enabled. If enabled, clients will render the space with inline replies.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedChatItemGroupInfo',
    description:
      'Information about the space that the item originated from. This will be used to display Activity Feed items from rooms, and only contain the necessary information, such as the space name and group attributes. NEXT TAG: 6',
  },
)

export type AppsDynamiteSharedChatItemGroupInfo = Static<
  typeof AppsDynamiteSharedChatItemGroupInfoSchema
>

export const AppsDynamiteSharedMessageInfoSchema = Type.Object(
  {
    messageId: Type.Optional(MessageIdSchema),
    messageType: Type.Optional(
      Type.Union([Type.Literal('MESSAGE_TYPE_UNSPECIFIED'), Type.Literal('INLINE_REPLY')], {
        description: 'The type of the source chat message.',
      }),
    ),
    topicReadTimeUsec: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the topic containing the message has been read by the user. This is populated if the message references an inline reply, in which case the space may be marked as read but the topic still has unread messages.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedMessageInfo',
    description:
      'Information that references a Dynamite chat message. This is only used for Activity Feed messages.',
  },
)

export type AppsDynamiteSharedMessageInfo = Static<typeof AppsDynamiteSharedMessageInfoSchema>

export const AppsDynamiteSharedChatItemSchema = Type.Object(
  {
    activityInfo: Type.Optional(
      Type.Array(AppsDynamiteSharedChatItemActivityInfoSchema, {
        description: 'Information needed to render the specific type of feed item.',
      }),
    ),
    groupInfo: Type.Optional(AppsDynamiteSharedChatItemGroupInfoSchema),
    messageInfo: Type.Optional(AppsDynamiteSharedMessageInfoSchema),
  },
  { ref: 'AppsDynamiteSharedChatItem', description: 'Next Id: 5' },
)

export type AppsDynamiteSharedChatItem = Static<typeof AppsDynamiteSharedChatItemSchema>

export const UserInfoSchema = Type.Object(
  {
    driveNotificationAvatarUrl: Type.Optional(
      Type.String({
        description:
          'Avatar url of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This should only be used to fetch user avatars when updater_to_show_email is not populated. This field is not set for non-Drive Notification items.',
      }),
    ),
    updaterCountDisplayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED'),
          Type.Literal('NO_DISPLAY_COUNT'),
          Type.Literal('EXACT_COUNT'),
          Type.Literal('NONZERO_COUNT'),
        ],
        { description: 'Describes how updater_count_to_show should be used.' },
      ),
    ),
    updaterCountToShow: Type.Optional(
      Type.Integer({
        description:
          'The number of updaters for clients to show depending on UpdaterCountDisplayType.',
      }),
    ),
    updaterToShowEmail: Type.Optional(
      Type.String({
        description:
          'The email of the updater for clients to show used for Gmail items. For Drive Notifications, this is the email of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      }),
    ),
    updaterToShowGaiaId: Type.Optional(
      Type.String({
        description:
          'The gaia id of the updater for clients to show used for Gmail items. If the updater is an external user, the email field below should be populated.',
      }),
    ),
    updaterToShowName: Type.Optional(
      Type.String({
        description:
          'The display name of the updater for clients to show used for Gmail items. For non-Drive Notification items, this field will always be populated. If the display name cannot be found for the user, the fallback string will be the email address. For Drive Notification items, this is the name of the user who triggered the Drive notification email. This field will be populated if we can extract such information from the Drive Notification email. If the name cannot be extracted, then the email will be the fallback string, which is used as the display name text in the UI when needed. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      }),
    ),
    updaterToShowUserId: Type.Optional(UserIdSchema),
  },
  {
    ref: 'UserInfo',
    description: 'Contains info regarding the updater of an Activity Feed item. Next Id: 8',
  },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema = Type.Object(
  {
    updaterCountDisplayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED'),
          Type.Literal('EXACT_COUNT'),
          Type.Literal('NONZERO_COUNT'),
        ],
        { description: 'Describes how updater_count_to_show should be used.' },
      ),
    ),
    updaterCountToShow: Type.Optional(
      Type.Integer({
        description:
          'The number of updaters for clients to show, currently set to the total number of updaters minus the one set in updater_to_show.',
      }),
    ),
    updaterToShow: Type.Optional(UserIdSchema),
  },
  {
    ref: 'AppsDynamiteSharedActivityFeedAnnotationDataUserInfo',
    description: 'UserId of the AF item updater to show and the updater count to show.',
  },
)

export type AppsDynamiteSharedActivityFeedAnnotationDataUserInfo = Static<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema
>

export const AppsDynamiteSharedActivityFeedAnnotationDataSchema = Type.Object(
  {
    activityFeedMessageCreateTime: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the Activity Feed message that contains this annotation was created. This is roughly when the activity happened, such as when a reaction happened, but will have at least some small delay, since the Activity Feed message is created asynchronously after. This timestamp should only be used for display when the activity create time is not available in the Chat UI, like the time of a reaction.',
      }),
    ),
    activityFeedMessageId: Type.Optional(MessageIdSchema),
    chatItem: Type.Optional(AppsDynamiteSharedChatItemSchema),
    sharedUserInfo: Type.Optional(UserInfoSchema),
    userInfo: Type.Optional(AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema),
  },
  { ref: 'AppsDynamiteSharedActivityFeedAnnotationData', description: 'Next Id: 7' },
)

export type AppsDynamiteSharedActivityFeedAnnotationData = Static<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataSchema
>

export const AppsDynamiteSharedAssistantDebugContextSchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({ description: 'The query that triggered the resulting suggestion.' }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedAssistantDebugContext',
    description: 'Represents info regarding suggestion debug information.',
  },
)

export type AppsDynamiteSharedAssistantDebugContext = Static<
  typeof AppsDynamiteSharedAssistantDebugContextSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema = Type.Object(
  {
    feedbackChipType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEEDBACK_CHIP_TYPE_UNSPECIFIED'),
          Type.Literal('WRONG_TRIGGER'),
          Type.Literal('WRONG_FILE'),
          Type.Literal('CORRECT_TRIGGER'),
          Type.Literal('CORRECT_FILE'),
          Type.Literal('DISRUPTIVE'),
          Type.Literal('OTHER'),
        ],
        { description: 'What type of chip to display' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEEDBACK_CHIP_STATE_UNSPECIFIED'),
          Type.Literal('SELECTED'),
          Type.Literal('UNSELECTED'),
        ],
        { description: 'Whether the chip has been selected' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedAssistantFeedbackContextFeedbackChip',
    description: 'Suggestion chips for users to indicate positive or negative feedback',
  },
)

export type AppsDynamiteSharedAssistantFeedbackContextFeedbackChip = Static<
  typeof AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextSchema = Type.Object(
  {
    feedbackChips: Type.Optional(
      Type.Array(AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema, {
        description: 'Specifies a list of feedback chips to show',
      }),
    ),
    thumbsFeedback: Type.Optional(
      Type.Union(
        [
          Type.Literal('THUMBS_FEEDBACK_UNSPECIFIED'),
          Type.Literal('NONE_SELECTED'),
          Type.Literal('UP'),
          Type.Literal('DOWN'),
        ],
        { description: 'Whether the thumbs feedback is provided' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedAssistantFeedbackContext',
    description: 'Data needed to render feedback on the Assistant card',
  },
)

export type AppsDynamiteSharedAssistantFeedbackContext = Static<
  typeof AppsDynamiteSharedAssistantFeedbackContextSchema
>

export const AppsDynamiteSharedJustificationPersonSchema = Type.Object(
  {
    isRecipient: Type.Optional(
      Type.Boolean({ description: 'Whether the person is the recipient of the suggestions.' }),
    ),
    user: Type.Optional(UserIdSchema),
  },
  {
    ref: 'AppsDynamiteSharedJustificationPerson',
    description: 'Data for rendering a person associated with a document.',
  },
)

export type AppsDynamiteSharedJustificationPerson = Static<
  typeof AppsDynamiteSharedJustificationPersonSchema
>

export const AppsDynamiteSharedJustificationSchema = Type.Object(
  {
    actionTime: Type.Optional(Type.String({ description: 'Time the action took place.' })),
    actionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTION_TYPE_UNSPECIFIED'),
          Type.Literal('COMMENTED'),
          Type.Literal('CREATED'),
          Type.Literal('EDITED'),
          Type.Literal('PRESENTED'),
          Type.Literal('SHARED'),
          Type.Literal('VIEWED'),
          Type.Literal('COMMENT_RESOLVED'),
          Type.Literal('SENT'),
        ],
        { description: 'Type of action performed on the document.' },
      ),
    ),
    documentOwner: Type.Optional(AppsDynamiteSharedJustificationPersonSchema),
    topics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Words or phrases from the user\'s query that describes the document content. (Ex: Users query is "Can you share the document about Bullseye?" the extracted topic would be "Bullseye").',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedJustification',
    description: 'Data for rendering a justification for a document.',
  },
)

export type AppsDynamiteSharedJustification = Static<typeof AppsDynamiteSharedJustificationSchema>

export const AppsDynamiteSharedDocumentSchema = Type.Object(
  {
    fileId: Type.Optional(Type.String({ description: 'Unique file ID.' })),
    justification: Type.Optional(AppsDynamiteSharedJustificationSchema),
    lastModifiedTime: Type.Optional(
      Type.String({ description: 'Time the document was last modified.' }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description: 'Used to determine which icon to render (e.g. docs, slides, sheets)',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the document.' })),
    url: Type.Optional(Type.String({ description: 'URL of the document.' })),
  },
  { ref: 'AppsDynamiteSharedDocument', description: 'Data for rendering a document.' },
)

export type AppsDynamiteSharedDocument = Static<typeof AppsDynamiteSharedDocumentSchema>

export const AppsDynamiteSharedFindDocumentSuggestionSchema = Type.Object(
  {
    documentSuggestions: Type.Optional(
      Type.Array(AppsDynamiteSharedDocumentSchema, {
        description: 'List of documents to render as suggestions.',
      }),
    ),
    showActionButtons: Type.Optional(
      Type.Boolean({
        description: 'Whether to show the action buttons in the card for the suggestions.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedFindDocumentSuggestion',
    description: 'Data for a FindDocument suggestion type.',
  },
)

export type AppsDynamiteSharedFindDocumentSuggestion = Static<
  typeof AppsDynamiteSharedFindDocumentSuggestionSchema
>

export const AppsDynamiteSharedAssistantSessionContextSchema = Type.Object(
  {
    contextualSessionId: Type.Optional(
      Type.String({
        description:
          'Unique identifier populated by the contextual request handler for each vertical (Ex: File Suggestions, Smart Scheduling, etc.) that can be used to track sessions end-to-end. May span multiple users (sender-specific).',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedAssistantSessionContext',
    description: 'Session context specific for Assistant suggestions.',
  },
)

export type AppsDynamiteSharedAssistantSessionContext = Static<
  typeof AppsDynamiteSharedAssistantSessionContextSchema
>

export const AppsDynamiteSharedAssistantSuggestionSchema = Type.Object(
  {
    debugContext: Type.Optional(AppsDynamiteSharedAssistantDebugContextSchema),
    feedbackContext: Type.Optional(AppsDynamiteSharedAssistantFeedbackContextSchema),
    findDocumentSuggestion: Type.Optional(AppsDynamiteSharedFindDocumentSuggestionSchema),
    serializedSuggestions: Type.Optional(
      Type.String({ description: 'String representation of the suggestions provided.' }),
    ),
    sessionContext: Type.Optional(AppsDynamiteSharedAssistantSessionContextSchema),
  },
  {
    ref: 'AppsDynamiteSharedAssistantSuggestion',
    description: 'Data for an Assistant suggestion.',
  },
)

export type AppsDynamiteSharedAssistantSuggestion = Static<
  typeof AppsDynamiteSharedAssistantSuggestionSchema
>

export const AppsDynamiteSharedAssistantUnfulfillableRequestSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedAssistantUnfulfillableRequest',
    description: 'Data for a response to an unfulfillable request.',
  },
)

export type AppsDynamiteSharedAssistantUnfulfillableRequest = Static<
  typeof AppsDynamiteSharedAssistantUnfulfillableRequestSchema
>

export const AppsDynamiteSharedAssistantAnnotationDataSchema = Type.Object(
  {
    suggestion: Type.Optional(AppsDynamiteSharedAssistantSuggestionSchema),
    unfulfillable: Type.Optional(AppsDynamiteSharedAssistantUnfulfillableRequestSchema),
  },
  {
    ref: 'AppsDynamiteSharedAssistantAnnotationData',
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto Data used to render Assistant suggestions. See go/bullseye-rendering.',
  },
)

export type AppsDynamiteSharedAssistantAnnotationData = Static<
  typeof AppsDynamiteSharedAssistantAnnotationDataSchema
>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description: 'Day of month. Must be from 1 to 31 and valid for the year and month.',
      }),
    ),
    month: Type.Optional(Type.Integer({ description: 'Month of date. Must be from 1 to 12.' })),
    year: Type.Optional(Type.Integer({ description: 'Year of date. Must be from 1 to 9999.' })),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole calendar date, for example a date of birth. The time of day and time zone are either specified elsewhere or are not significant. The date is relative to the [Proleptic Gregorian Calendar](https://en.wikipedia.org/wiki/Proleptic_Gregorian_calendar). The date must be a valid calendar date between the year 1 and 9999.',
  },
)

export type Date = Static<typeof DateSchema>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema = Type.Object(
  {
    allDay: Type.Optional(DateSchema),
    timed: Type.Optional(Type.String({ description: 'Non all day event.' })),
  },
  { ref: 'AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime' },
)

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime = Static<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema = Type.Object(
  {
    endTime: Type.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema),
    eventId: Type.Optional(Type.String({ description: 'ID of the event.' })),
    startTime: Type.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema),
    title: Type.Optional(
      Type.String({ description: 'Title of the event (at the time the message was generated).' }),
    ),
  },
  { ref: 'AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent' },
)

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent = Static<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedCalendarEventAnnotationDataEventCreation',
    description: 'Creation of an event (no extra data for now).',
  },
)

export type AppsDynamiteSharedCalendarEventAnnotationDataEventCreation = Static<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataSchema = Type.Object(
  {
    calendarEvent: Type.Optional(AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema),
    eventCreation: Type.Optional(AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema),
  },
  { ref: 'AppsDynamiteSharedCalendarEventAnnotationData' },
)

export type AppsDynamiteSharedCalendarEventAnnotationData = Static<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataSchema
>

export const AppsDynamiteSharedMeetMetadataSchema = Type.Object(
  {
    meetingCode: Type.Optional(
      Type.String({
        description:
          'Required. A globally unique code (e.g. "cxv-zbgj-wzw") that points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      }),
    ),
    meetingUrl: Type.Optional(
      Type.String({
        description:
          'Required. A URL, in the format "https://meet.google.com/*" (e.g. https://meet.google.com/cxv-zbgj-wzw), to identify and access the meeting space.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedMeetMetadata',
    description: 'Metadata specific for a Meet call that are required to generate call artifacts.',
  },
)

export type AppsDynamiteSharedMeetMetadata = Static<typeof AppsDynamiteSharedMeetMetadataSchema>

export const AppsDynamiteSharedCallMetadataSchema = Type.Object(
  { meetMetadata: Type.Optional(AppsDynamiteSharedMeetMetadataSchema) },
  {
    ref: 'AppsDynamiteSharedCallMetadata',
    description:
      'Metadata required to generate call artifacts. This can either be the metadata for a Meet or, in the future, Google Voice call.',
  },
)

export type AppsDynamiteSharedCallMetadata = Static<typeof AppsDynamiteSharedCallMetadataSchema>

export const AppsDynamiteSharedCallAnnotationDataSchema = Type.Object(
  {
    callEndedTimestamp: Type.Optional(
      Type.String({
        description: 'Timestamp when the call ended. Used to render the call ended system message.',
      }),
    ),
    callMetadata: Type.Optional(AppsDynamiteSharedCallMetadataSchema),
    callStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALL_STATUS_UNSPECIFIED'),
          Type.Literal('CALL_STARTED'),
          Type.Literal('CALL_MISSED'),
          Type.Literal('CALL_ENDED'),
        ],
        {
          description:
            "Required. Indicates the call status for the space. Used to determine the chip's state.",
        },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedCallAnnotationData',
    description:
      'Data used to render Meet or Google Voice chips in Chat. See go/dynamite-calling-artifacts-in-chat.',
  },
)

export type AppsDynamiteSharedCallAnnotationData = Static<
  typeof AppsDynamiteSharedCallAnnotationDataSchema
>

export const AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema = Type.Object(
  { oldAssignee: Type.Optional(UserIdSchema) },
  { ref: 'AppsDynamiteSharedTasksAnnotationDataAssigneeChange' },
)

export type AppsDynamiteSharedTasksAnnotationDataAssigneeChange = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema = Type.Object(
  {},
  { ref: 'AppsDynamiteSharedTasksAnnotationDataCompletionChange' },
)

export type AppsDynamiteSharedTasksAnnotationDataCompletionChange = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCreationSchema = Type.Object(
  {},
  { ref: 'AppsDynamiteSharedTasksAnnotationDataCreation' },
)

export type AppsDynamiteSharedTasksAnnotationDataCreation = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataCreationSchema
>

export const AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema = Type.Object(
  {},
  { ref: 'AppsDynamiteSharedTasksAnnotationDataDeletionChange' },
)

export type AppsDynamiteSharedTasksAnnotationDataDeletionChange = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema = Type.Object(
  {
    assignee: Type.Optional(UserIdSchema),
    completed: Type.Optional(
      Type.Boolean({ description: 'Whether the task is marked as completed.' }),
    ),
    deleted: Type.Optional(Type.Boolean({ description: 'Whether the task is marked as deleted.' })),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the task. If Task original description's length is greater than 1024, then Task BE sends the truncated description to Dynamite Integration Server.",
      }),
    ),
    startDate: Type.Optional(DateSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'Set if the task has both a date and a time. Source of truth in Tasks BE: http://shortn/_u6cr0F5ttE',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the task.' })),
  },
  {
    ref: 'AppsDynamiteSharedTasksAnnotationDataTaskProperties',
    description: 'All relevant task properties for a Chat message.',
  },
)

export type AppsDynamiteSharedTasksAnnotationDataTaskProperties = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema
>

export const AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage',
    description:
      "Used for task card attachments on custom user messages that should be kept as is without generating an i18n event message, e.g. the user starts a conversation from an existing task. IMPORTANT: please don't populate this field yet as it could break existing flows until it's implemented. See code at http://shortn/_CM74CdENMx used by http://shortn/_5o85POJY8Q.",
  },
)

export type AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema
>

export const AppsDynamiteSharedTasksAnnotationDataSchema = Type.Object(
  {
    assigneeChange: Type.Optional(AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema),
    completionChange: Type.Optional(AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema),
    creation: Type.Optional(AppsDynamiteSharedTasksAnnotationDataCreationSchema),
    deletionChange: Type.Optional(AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema),
    taskId: Type.Optional(
      Type.String({ description: 'ID of task. Will be used to create deep links to Tasks.' }),
    ),
    taskProperties: Type.Optional(AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema),
    userDefinedMessage: Type.Optional(
      AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema,
    ),
  },
  {
    ref: 'AppsDynamiteSharedTasksAnnotationData',
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto',
  },
)

export type AppsDynamiteSharedTasksAnnotationData = Static<
  typeof AppsDynamiteSharedTasksAnnotationDataSchema
>

export const GsuiteIntegrationMetadataSchema = Type.Object(
  {
    activityFeedData: Type.Optional(AppsDynamiteSharedActivityFeedAnnotationDataSchema),
    assistantData: Type.Optional(AppsDynamiteSharedAssistantAnnotationDataSchema),
    calendarEventData: Type.Optional(AppsDynamiteSharedCalendarEventAnnotationDataSchema),
    callData: Type.Optional(AppsDynamiteSharedCallAnnotationDataSchema),
    clientType: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_CLIENT_TYPE'),
        Type.Literal('MEET'),
        Type.Literal('TASKS'),
        Type.Literal('CALENDAR_EVENT'),
        Type.Literal('ASSISTANT'),
        Type.Literal('ACTIVITY_FEED_SERVICE'),
      ]),
    ),
    indexableTexts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of all strings that are to be indexed for this 1P chip. Each string in this list would be the contents of a single string field in the 1P chip. Eg. For Tasks[title = “hello world”, description = “good bye”]. If we want to index only the title, this would be set to [“hello world”]. If both title and description, then this would be [“hello world”, “good bye”]. Please make sure that the contents of this field is a subset of strings that are rendered as part of the 1P Chip.',
      }),
    ),
    tasksData: Type.Optional(AppsDynamiteSharedTasksAnnotationDataSchema),
  },
  {
    ref: 'GsuiteIntegrationMetadata',
    description: 'Annotation metadata for a GsuiteIntegration artifact.',
  },
)

export type GsuiteIntegrationMetadata = Static<typeof GsuiteIntegrationMetadataSchema>

export const AppsDynamiteSharedUserBlockRelationshipSchema = Type.Object(
  {
    hasBlockedRequester: Type.Optional(Type.Boolean()),
    isBlockedByRequester: Type.Optional(Type.Boolean()),
  },
  { ref: 'AppsDynamiteSharedUserBlockRelationship', description: 'User-block relationship' },
)

export type AppsDynamiteSharedUserBlockRelationship = Static<
  typeof AppsDynamiteSharedUserBlockRelationshipSchema
>

export const SupportUrlsSchema = Type.Object(
  {
    adminConfigUrl: Type.Optional(
      Type.String({
        description:
          'Link to the admin configuration webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    deletionPolicyUrl: Type.Optional(
      Type.String({
        description:
          'Link to the deletion policy webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    gwmUrl: Type.Optional(
      Type.String({ description: 'Link to GWM page of the app. May be empty.' }),
    ),
    privacyPolicyUrl: Type.Optional(
      Type.String({ description: 'Link to the privacy policy webpage for the bot. May be empty.' }),
    ),
    setupUrl: Type.Optional(
      Type.String({
        description: 'Link to the setup webpage for the bot. Configured by Pantheon, may be empty.',
      }),
    ),
    supportUrl: Type.Optional(
      Type.String({
        description: 'Link to the support webpage for the developer of the bot. May be empty.',
      }),
    ),
    tosUrl: Type.Optional(
      Type.String({
        description: 'Link to the terms of service webpage for the bot. May be empty.',
      }),
    ),
  },
  { ref: 'SupportUrls', description: 'Urls with additional bot related information.' },
)

export type SupportUrls = Static<typeof SupportUrlsSchema>

export const BotInfoSchema = Type.Object(
  {
    appAllowlistStatus: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_STATUS'),
        Type.Literal('ALLOWED'),
        Type.Literal('ALL_APPS_DISABLED_BY_ADMIN'),
        Type.Literal('APP_NOT_ALLOWLISTED_BY_ADMIN'),
      ]),
    ),
    appId: Type.Optional(AppIdSchema),
    botAvatarUrl: Type.Optional(
      Type.String({
        description:
          'URL for the avatar picture of the User in dynamite. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries',
      }),
    ),
    botName: Type.Optional(
      Type.String({
        description:
          'Non-unique, user-defined display name of the Bot. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Short description for the bot.' })),
    developerName: Type.Optional(Type.String({ description: 'Name of bot developer.' })),
    marketPlaceBannerUrl: Type.Optional(
      Type.String({
        description: 'URL for the banner image in GSuite Market Place. The banner will be 220x140.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_STATUS'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED_BY_DEVELOPER'),
        ],
        { description: 'Indicates whether bot is enabled/disabled.' },
      ),
    ),
    supportHomeScreen: Type.Optional(
      Type.Boolean({ description: 'If the app supports a home screen.' }),
    ),
    supportUrls: Type.Optional(SupportUrlsSchema),
    supportedUses: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNKNOWN'),
          Type.Literal('CAN_ADD_TO_DM'),
          Type.Literal('CAN_ADD_TO_ROOM'),
          Type.Literal('CAN_ADD_TO_HUMAN_DM'),
        ]),
        {
          description:
            'The supported uses are limited according to the user that made the request. If the user does not have permission to use the bot, the list will be empty. This could occur for non whitelisted bots in the catalog.',
        },
      ),
    ),
  },
  { ref: 'BotInfo', description: 'Bot-specific profile information.' },
)

export type BotInfo = Static<typeof BotInfoSchema>

export const AppsDynamiteSharedOrganizationInfoConsumerInfoSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedOrganizationInfoConsumerInfo',
    description:
      'Intentionally empty. Used to disambiguate consumer and customer use cases in oneof below.',
  },
)

export type AppsDynamiteSharedOrganizationInfoConsumerInfo = Static<
  typeof AppsDynamiteSharedOrganizationInfoConsumerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoCustomerInfoSchema = Type.Object(
  { customerId: Type.Optional(CustomerIdSchema) },
  { ref: 'AppsDynamiteSharedOrganizationInfoCustomerInfo' },
)

export type AppsDynamiteSharedOrganizationInfoCustomerInfo = Static<
  typeof AppsDynamiteSharedOrganizationInfoCustomerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoSchema = Type.Object(
  {
    consumerInfo: Type.Optional(AppsDynamiteSharedOrganizationInfoConsumerInfoSchema),
    customerInfo: Type.Optional(AppsDynamiteSharedOrganizationInfoCustomerInfoSchema),
  },
  {
    ref: 'AppsDynamiteSharedOrganizationInfo',
    description: 'Contains info about the entity that something is, or is owned by.',
  },
)

export type AppsDynamiteSharedOrganizationInfo = Static<
  typeof AppsDynamiteSharedOrganizationInfoSchema
>

export const AppsDynamiteSharedPhoneNumberSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'The phone number type, e.g., work, mobile, etc.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The actual phone number.' })),
  },
  { ref: 'AppsDynamiteSharedPhoneNumber' },
)

export type AppsDynamiteSharedPhoneNumber = Static<typeof AppsDynamiteSharedPhoneNumberSchema>

export const UserSchema = Type.Object(
  {
    avatarUrl: Type.Optional(
      Type.String({ description: 'URL for the avatar picture of the User in dynamite' }),
    ),
    blockRelationship: Type.Optional(AppsDynamiteSharedUserBlockRelationshipSchema),
    botInfo: Type.Optional(BotInfoSchema),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'Deleted flag, if true, means User has been soft-deleted/purged Deprecated. Use user_account_state field instead.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email ID of the user' })),
    firstName: Type.Optional(Type.String({ description: 'First or given name of the user' })),
    gender: Type.Optional(Type.String({ description: 'Gender of the user' })),
    id: Type.Optional(UserIdSchema),
    isAnonymous: Type.Optional(
      Type.Boolean({
        description:
          'Set to true if none of the depending services (Gaia, PeopleApi) returns any info for this user.',
      }),
    ),
    lastName: Type.Optional(Type.String({ description: 'Last or family name of the user' })),
    name: Type.Optional(
      Type.String({ description: 'Non-unique, user-defined display name of the User' }),
    ),
    organizationInfo: Type.Optional(AppsDynamiteSharedOrganizationInfoSchema),
    phoneNumber: Type.Optional(
      Type.Array(AppsDynamiteSharedPhoneNumberSchema, {
        description: 'Phone number(s) of the user',
      }),
    ),
    userAccountState: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_USER_ACCOUNT_STATE'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
          Type.Literal('TEMPORARY_UNAVAILABLE'),
        ],
        { description: "State of user's Gaia Account" },
      ),
    ),
    userProfileVisibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_USER_PROFILE_VISIBILITY'),
          Type.Literal('FULL_PROFILE'),
          Type.Literal('PRIMARY_MAIL'),
          Type.Literal('INVITEE_EMAIL'),
          Type.Literal('DELETED_USER'),
          Type.Literal('UNKNOWN_USER'),
          Type.Literal('FAILURE'),
        ],
        { description: "Visibility of user's Profile" },
      ),
    ),
  },
  {
    ref: 'User',
    description: 'User profile information. This user is not necessarily member of a space.',
  },
)

export type User = Static<typeof UserSchema>

export const IncomingWebhookChangedMetadataSchema = Type.Object(
  {
    incomingWebhookName: Type.Optional(
      Type.String({
        description:
          'The webhook name at the time of the change. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    initiatorId: Type.Optional(UserIdSchema),
    initiatorProfile: Type.Optional(UserSchema),
    obfuscatedIncomingWebhookId: Type.Optional(
      Type.String({
        description:
          'The webhook id of the incoming webhook in question. This field should not be used to load webhook information dynamically and is only present for debugging purposes. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    oldIncomingWebhookName: Type.Optional(
      Type.String({
        description:
          'Only populated for UPDATED_NAME and UPDATED_NAME_AND_AVATAR events, where the webhook name was changed. Used in Spanner storage, BE API responses and FE API responses.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('ADDED'),
          Type.Literal('UPDATED'),
          Type.Literal('REMOVED'),
          Type.Literal('UPDATED_NAME'),
          Type.Literal('UPDATED_AVATAR'),
          Type.Literal('UPDATED_NAME_AND_AVATAR'),
        ],
        { description: 'Used in Spanner storage, BE API responses and FE API responses.' },
      ),
    ),
  },
  {
    ref: 'IncomingWebhookChangedMetadata',
    description:
      'Annotation metadata to display system messages for incoming webhook events. Next Tag: 7',
  },
)

export type IncomingWebhookChangedMetadata = Static<typeof IncomingWebhookChangedMetadataSchema>

export const PinnedItemIdSchema = Type.Object(
  {
    driveId: Type.Optional(
      Type.String({ description: 'Identifier for a Drive file (e.g. Docs, Sheets, Slides).' }),
    ),
  },
  { ref: 'PinnedItemId' },
)

export type PinnedItemId = Static<typeof PinnedItemIdSchema>

export const IntegrationConfigMutationSchema = Type.Object(
  {
    addApp: Type.Optional(AppIdSchema),
    addPinnedItem: Type.Optional(PinnedItemIdSchema),
    removeApp: Type.Optional(AppIdSchema),
    removePinnedItem: Type.Optional(PinnedItemIdSchema),
  },
  { ref: 'IntegrationConfigMutation' },
)

export type IntegrationConfigMutation = Static<typeof IntegrationConfigMutationSchema>

export const IntegrationConfigUpdatedMetadataSchema = Type.Object(
  {
    initiatorId: Type.Optional(UserIdSchema),
    mutations: Type.Optional(
      Type.Array(IntegrationConfigMutationSchema, {
        description: 'A list of updates applied on the integration config.',
      }),
    ),
  },
  {
    ref: 'IntegrationConfigUpdatedMetadata',
    description:
      'Annotation metadata to display system message for integration config updated event. This metadata is stored in spanner, and can be dispatched to clients without any field modification or transformation.',
  },
)

export type IntegrationConfigUpdatedMetadata = Static<typeof IntegrationConfigUpdatedMetadataSchema>

export const SafeUrlProtoSchema = Type.Object(
  {
    privateDoNotAccessOrElseSafeUrlWrappedValue: Type.Optional(
      Type.String({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      }),
    ),
  },
  {
    ref: 'SafeUrlProto',
    description:
      'Message containing a string that is safe to use in URL contexts in DOM APIs and HTML documents, where the URL context does not refer to a resource that loads code.',
  },
)

export type SafeUrlProto = Static<typeof SafeUrlProtoSchema>

export const InteractionDataSchema = Type.Object(
  { url: Type.Optional(SafeUrlProtoSchema) },
  {
    ref: 'InteractionData',
    description:
      'Interaction data for an annotation, which may be supplemental to the metadata oneof. For example, this will contain the fully built navigation target for smart chips. NEXT TAG: 2',
  },
)

export type InteractionData = Static<typeof InteractionDataSchema>

export const AppsDynamiteSharedSegmentedMembershipCountSchema = Type.Object(
  {
    memberType: Type.Optional(
      Type.Union([
        Type.Literal('MEMBER_TYPE_UNSPECIFIED'),
        Type.Literal('HUMAN_USER'),
        Type.Literal('ROSTER_MEMBER'),
      ]),
    ),
    membershipCount: Type.Optional(
      Type.Integer({ description: 'count of members with given type and state' }),
    ),
    membershipState: Type.Optional(
      Type.Union([
        Type.Literal('MEMBER_UNKNOWN'),
        Type.Literal('MEMBER_INVITED'),
        Type.Literal('MEMBER_JOINED'),
        Type.Literal('MEMBER_NOT_A_MEMBER'),
        Type.Literal('MEMBER_FAILED'),
      ]),
    ),
  },
  {
    ref: 'AppsDynamiteSharedSegmentedMembershipCount',
    description:
      'Contains info on membership count for member types: HUMAN_USER, APP_USER & ROSTER_MEMBER different states: INVITED, JOINED',
  },
)

export type AppsDynamiteSharedSegmentedMembershipCount = Static<
  typeof AppsDynamiteSharedSegmentedMembershipCountSchema
>

export const AppsDynamiteSharedSegmentedMembershipCountsSchema = Type.Object(
  { value: Type.Optional(Type.Array(AppsDynamiteSharedSegmentedMembershipCountSchema)) },
  { ref: 'AppsDynamiteSharedSegmentedMembershipCounts' },
)

export type AppsDynamiteSharedSegmentedMembershipCounts = Static<
  typeof AppsDynamiteSharedSegmentedMembershipCountsSchema
>

export const RosterSchema = Type.Object(
  {
    avatarUrl: Type.Optional(Type.String()),
    id: Type.Optional(RosterIdSchema),
    isMembershipVisibleToCaller: Type.Optional(
      Type.Boolean({ description: 'Whether caller has visibility into members of the roster.' }),
    ),
    membershipCount: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    rosterGaiaKey: Type.Optional(
      Type.String({
        description:
          'Roster gaia key, usually an email address. Set in looking up rosters response.',
      }),
    ),
    rosterState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROSTER_STATE_UNKNOWN'),
          Type.Literal('ROSTER_ACTIVE'),
          Type.Literal('ROSTER_DELETED'),
        ],
        { description: 'Roster deletion state - considered active unless set to deleted' },
      ),
    ),
    segmentedMembershipCounts: Type.Optional(AppsDynamiteSharedSegmentedMembershipCountsSchema),
  },
  { ref: 'Roster', description: 'Roster profile information.' },
)

export type Roster = Static<typeof RosterSchema>

export const MemberSchema = Type.Object(
  { roster: Type.Optional(RosterSchema), user: Type.Optional(UserSchema) },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const MembershipChangedMetadataSchema = Type.Object(
  {
    affectedMemberProfiles: Type.Optional(Type.Array(MemberSchema)),
    affectedMembers: Type.Optional(
      Type.Array(MemberIdSchema, {
        description: 'List of users and rosters whose membership status changed.',
      }),
    ),
    affectedMemberships: Type.Optional(Type.Array(AffectedMembershipSchema)),
    initiator: Type.Optional(UserIdSchema),
    initiatorProfile: Type.Optional(UserSchema),
    initiatorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIATOR_TYPE_UNSPECIFIED'),
          Type.Literal('INITIATOR_TYPE_END_USER'),
          Type.Literal('INITIATOR_TYPE_ADMIN'),
        ],
        { description: 'The type of the user who initiated this membership change.' },
      ),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TYPE_UNSPECIFIED'),
        Type.Literal('INVITED'),
        Type.Literal('JOINED'),
        Type.Literal('ADDED'),
        Type.Literal('REMOVED'),
        Type.Literal('LEFT'),
        Type.Literal('BOT_ADDED'),
        Type.Literal('BOT_REMOVED'),
        Type.Literal('KICKED_DUE_TO_OTR_CONFLICT'),
        Type.Literal('ROLE_UPDATED'),
        Type.Literal('ROLE_TARGET_AUDIENCE_UPDATED'),
      ]),
    ),
  },
  {
    ref: 'MembershipChangedMetadata',
    description:
      'Annotation metadata to display system messages for membership changes. Next Tag: 8',
  },
)

export type MembershipChangedMetadata = Static<typeof MembershipChangedMetadataSchema>

export const ReadReceiptsSettingsUpdatedMetadataSchema = Type.Object(
  {
    readReceiptsEnabled: Type.Optional(
      Type.Boolean({ description: 'The new read receipts state.' }),
    ),
  },
  { ref: 'ReadReceiptsSettingsUpdatedMetadata' },
)

export type ReadReceiptsSettingsUpdatedMetadata = Static<
  typeof ReadReceiptsSettingsUpdatedMetadataSchema
>

export const RequiredMessageFeaturesMetadataSchema = Type.Object(
  {
    requiredFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('REQUIRED_FEATURE_UNSPECIFIED'),
          Type.Literal('REQUIRED_FEATURE_MESSAGE_QUOTING'),
          Type.Literal('REQUIRED_FEATURE_TOMBSTONES_IN_DMS_AND_UFRS'),
          Type.Literal('REQUIRED_FEATURE_CUSTOM_HYPERLINK'),
          Type.Literal('REQUIRED_FEATURE_SMART_CHIP'),
        ]),
      ),
    ),
  },
  {
    ref: 'RequiredMessageFeaturesMetadata',
    description: 'A list of capabilities that are used in this message.',
  },
)

export type RequiredMessageFeaturesMetadata = Static<typeof RequiredMessageFeaturesMetadataSchema>

export const AppsDynamiteSharedGroupDetailsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A simple text that describes the purpose of a single Group, the general theme of the topics to be posted and/or the denominator of the Group participants.',
      }),
    ),
    guidelines: Type.Optional(
      Type.String({
        description:
          'A simple text describing the rules and expectations from members when participating in conversation.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedGroupDetails',
    description:
      'NEXT TAG: 3 A GroupDetails proto will store the information pertaining to single Group.',
  },
)

export type AppsDynamiteSharedGroupDetails = Static<typeof AppsDynamiteSharedGroupDetailsSchema>

export const GroupDetailsUpdatedMetadataSchema = Type.Object(
  {
    newGroupDetails: Type.Optional(AppsDynamiteSharedGroupDetailsSchema),
    prevGroupDetails: Type.Optional(AppsDynamiteSharedGroupDetailsSchema),
  },
  { ref: 'GroupDetailsUpdatedMetadata' },
)

export type GroupDetailsUpdatedMetadata = Static<typeof GroupDetailsUpdatedMetadataSchema>

export const RoomRenameMetadataSchema = Type.Object(
  {
    newName: Type.Optional(Type.String()),
    prevName: Type.Optional(Type.String({ description: 'NEXT_TAG: 3' })),
  },
  { ref: 'RoomRenameMetadata' },
)

export type RoomRenameMetadata = Static<typeof RoomRenameMetadataSchema>

export const AppsDynamiteSharedGroupVisibilitySchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('PRIVATE'), Type.Literal('PUBLIC')]),
    ),
  },
  { ref: 'AppsDynamiteSharedGroupVisibility' },
)

export type AppsDynamiteSharedGroupVisibility = Static<
  typeof AppsDynamiteSharedGroupVisibilitySchema
>

export const RoomUpdatedMetadataSchema = Type.Object(
  {
    groupDetailsMetadata: Type.Optional(GroupDetailsUpdatedMetadataSchema),
    groupLinkSharingEnabled: Type.Optional(Type.Boolean()),
    initiator: Type.Optional(UserSchema),
    initiatorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INITIATOR_TYPE_UNSPECIFIED'),
          Type.Literal('INITIATOR_TYPE_END_USER'),
          Type.Literal('INITIATOR_TYPE_ADMIN'),
        ],
        { description: 'The type of the user who initiated this room update.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'What was updated in the room.' })),
    renameMetadata: Type.Optional(RoomRenameMetadataSchema),
    visibility: Type.Optional(AppsDynamiteSharedGroupVisibilitySchema),
  },
  { ref: 'RoomUpdatedMetadata' },
)

export type RoomUpdatedMetadata = Static<typeof RoomUpdatedMetadataSchema>

export const SlashCommandMetadataSchema = Type.Object(
  {
    argumentsHint: Type.Optional(
      Type.String({ description: 'Hint string for the arguments expected by the slash command.' }),
    ),
    commandId: Type.Optional(Type.String({ description: 'Unique id for the slash command.' })),
    commandName: Type.Optional(Type.String({ description: 'Name of the slash command.' })),
    id: Type.Optional(UserIdSchema),
    triggersDialog: Type.Optional(
      Type.Boolean({ description: 'Whether or not this slash command should trigger a dialog.' }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TYPE_UNSPECIFIED'),
        Type.Literal('ADD'),
        Type.Literal('INVOKE'),
        Type.Literal('FAILED_TO_ADD'),
      ]),
    ),
  },
  { ref: 'SlashCommandMetadata', description: 'Annotation metadata for slash commands (/).' },
)

export type SlashCommandMetadata = Static<typeof SlashCommandMetadataSchema>

export const UrlMetadataSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        description: "Domain for this url. If it's an IP address the address is returned.",
      }),
    ),
    gwsUrl: Type.Optional(SafeUrlProtoSchema),
    gwsUrlExpirationTimestamp: Type.Optional(
      Type.String({
        description: 'The expiration timestamp for GWS URL, only set when gws_url is set.',
      }),
    ),
    imageHeight: Type.Optional(
      Type.String({
        description:
          'Dimensions of the image: height. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      }),
    ),
    imageUrl: Type.Optional(Type.String({ description: 'Representative image of the website.' })),
    imageWidth: Type.Optional(
      Type.String({
        description:
          'Dimensions of the image: width. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      }),
    ),
    intImageHeight: Type.Optional(
      Type.Integer({ description: 'Dimensions of the image: height.' }),
    ),
    intImageWidth: Type.Optional(Type.Integer({ description: 'Dimensions of the image: width.' })),
    mimeType: Type.Optional(
      Type.String({
        description:
          "Mime type of the content (Currently mapped from Page Render Service ItemType) Note that this is not necessarily the mime type of the http resource. For example a text/html from youtube or vimeo may actually be classified as a video type. Then we shall mark it as video/* since we don't know exactly what type of video it is.",
      }),
    ),
    redirectUrl: Type.Optional(SafeUrlProtoSchema),
    shouldNotRender: Type.Optional(
      Type.Boolean({
        description:
          'If the UrlMetadata is missing data for rendering a chip. Deprecated. Use Annotation.ChipRenderType instead.',
      }),
    ),
    snippet: Type.Optional(
      Type.String({ description: 'Snippet/small description of the weblink.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the Weblink.' })),
    url: Type.Optional(SafeUrlProtoSchema),
    urlSource: Type.Optional(
      Type.Union([
        Type.Literal('URL_SOURCE_UNKNOWN'),
        Type.Literal('SERVER_SUPPLIED_POLICY_VIOLATION'),
        Type.Literal('AUTO_DETECTED_PLAIN_TEXT'),
        Type.Literal('RICH_TEXT'),
      ]),
    ),
  },
  {
    ref: 'UrlMetadata',
    description:
      "Annotation metadata for a Weblink. In case of pasted link it can qualify to be other types in addition to being a URL - like DRIVE_DOC/DRIVE_SHEET and so on. The URL metadata will also be present and it's up to the client to decide which metadata to render it with. These fields are filled in using page render service.",
  },
)

export type UrlMetadata = Static<typeof UrlMetadataSchema>

export const InviteeInfoSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Email as typed by the user when invited to Room or DM. This value will be canonicalized and hashed before retained in storage.',
      }),
    ),
    userId: Type.Optional(UserIdSchema),
  },
  {
    ref: 'InviteeInfo',
    description: 'Invitee information from a Dynamite invitation. See go/dynamite-invitee-mgmt.',
  },
)

export type InviteeInfo = Static<typeof InviteeInfoSchema>

export const UserMentionMetadataSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name of the mentioned user. This field should remain empty when clients resolve a UserMention annotation. It will be filled in when a UserMention is generated by the Integration Server.',
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          'Gender of the mentioned user. One of "female", "male" or "other". Used for choosing accurate translations for strings that contain the UserMention, when these need to be constructed (e.g. task assignment update message). This field should remain empty when clients resolve a UserMention. It will be filled in when a UserMention is generated by the Integration Server.',
      }),
    ),
    id: Type.Optional(UserIdSchema),
    inviteeInfo: Type.Optional(InviteeInfoSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('TYPE_UNSPECIFIED'),
        Type.Literal('INVITE'),
        Type.Literal('UNINVITE'),
        Type.Literal('MENTION'),
        Type.Literal('MENTION_ALL'),
        Type.Literal('FAILED_TO_ADD'),
      ]),
    ),
    userMentionError: Type.Optional(
      Type.Union(
        [Type.Literal('USER_MENTION_ERROR_UNSPECIFIED'), Type.Literal('MEMBERSHIP_LIMIT_EXCEEDED')],
        {
          description:
            'Specific reason for the user mention failing, for fine-grained processing by clients (i.e. specific error message for space limit exceeded case) IMPORTANT: Set this only for FAILED_TO_ADD case.',
        },
      ),
    ),
  },
  { ref: 'UserMentionMetadata', description: 'Annotation metadata for user mentions (+/@/-).' },
)

export type UserMentionMetadata = Static<typeof UserMentionMetadataSchema>

export const BroadcastAccessSchema = Type.Object(
  {
    accessPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('BROADCASTING_ACCESS_POLICY_UNSPECIFIED'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('PUBLIC'),
        ],
        { description: "The policy that controls the broadcast's viewer access." },
      ),
    ),
    viewUrl: Type.Optional(
      Type.String({
        description:
          'A URL that can be used to access the broadcast of the meeting. This field will be empty if broadcast is not enabled. It will be populated by the backend. Clients cannot modify the value.',
      }),
    ),
  },
  { ref: 'BroadcastAccess', description: 'Broadcast access information of a meeting space.' },
)

export type BroadcastAccess = Static<typeof BroadcastAccessSchema>

export const UserDisplayInfoSchema = Type.Object(
  {
    avatarUrl: Type.Optional(Type.String({ description: 'The avatar to show for this user' })),
    displayName: Type.Optional(Type.String({ description: 'The name to show for this user' })),
  },
  { ref: 'UserDisplayInfo', description: 'Resource for displaying user info' },
)

export type UserDisplayInfo = Static<typeof UserDisplayInfoSchema>

export const WhiteboardInfoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The Cosmo Id of the whiteboard document (Jam).' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the whiteboard document.' })),
    uri: Type.Optional(Type.String({ description: 'The uri for whiteboard document.' })),
  },
  {
    ref: 'WhiteboardInfo',
    description:
      'Information on a whiteboard attached to an active conference. A whiteboard is a Jam document.',
  },
)

export type WhiteboardInfo = Static<typeof WhiteboardInfoSchema>

export const DocumentInfoSchema = Type.Object(
  { whiteboardInfo: Type.Optional(WhiteboardInfoSchema) },
  {
    ref: 'DocumentInfo',
    description: 'Information on a document attached to an active conference.',
  },
)

export type DocumentInfo = Static<typeof DocumentInfoSchema>

export const ReactionInfoSchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.String({ description: 'Unicode string representing a single emoji.' }),
    ),
  },
  { ref: 'ReactionInfo', description: 'Contains information about an emoji reaction.' },
)

export type ReactionInfo = Static<typeof ReactionInfoSchema>

export const BroadcastStatsSchema = Type.Object(
  {
    estimatedViewerCount: Type.Optional(
      Type.String({ description: 'Estimated concurrent viewer count.' }),
    ),
  },
  { ref: 'BroadcastStats', description: 'Statistics of the broadcast session.' },
)

export type BroadcastStats = Static<typeof BroadcastStatsSchema>

export const LanguageConfigSchema = Type.Object(
  {
    spokenLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'The spoken language(s) in BCP47 language code.' }),
    ),
  },
  { ref: 'LanguageConfig', description: 'The language configuration for the session.' },
)

export type LanguageConfig = Static<typeof LanguageConfigSchema>

export const SessionStateInfoSchema = Type.Object(
  {
    ackInfo: Type.Optional(AckInfoSchema),
    languageConfig: Type.Optional(LanguageConfigSchema),
    lastActorDeviceId: Type.Optional(
      Type.String({
        description:
          'Output only. The device id of the actor is set if the current state is a result of a user action, is empty otherwise.',
        readOnly: true,
      }),
    ),
    maxEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. The max end time of the session, at this time the session will be force stopped/terminated. Clients are expected to use this timestamp to warn users about the force stop.',
        readOnly: true,
      }),
    ),
    sessionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SESSION_STATE_UNSPECIFIED'),
          Type.Literal('STARTING'),
          Type.Literal('ACTIVE'),
          Type.Literal('STOPPED'),
        ],
        { description: 'State of the session.' },
      ),
    ),
    sessionStopReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SESSION_STOP_REASON_UNSPECIFIED'),
          Type.Literal('USER_ACTION'),
          Type.Literal('STOPPED_INITIALIZATION_FAILED'),
          Type.Literal('STOPPED_TOO_LONG'),
          Type.Literal('STOPPED_ALL_DEVICES_LEFT'),
          Type.Literal('STOPPED_INTERNAL_FAILURES'),
          Type.Literal('STOPPED_YOU_TUBE_LIVE_EVENT_ENDED'),
        ],
        {
          description: 'Output only. The reason the session was transitioned to STOPPED state.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'SessionStateInfo',
    description:
      'Information about the state of a (recording, broadcast, transcription...) session in a conference.',
  },
)

export type SessionStateInfo = Static<typeof SessionStateInfoSchema>

export const BroadcastSessionInfoSchema = Type.Object(
  {
    broadcastSessionId: Type.Optional(
      Type.String({ description: 'A unique server-generated ID for the broadcast session.' }),
    ),
    broadcastStats: Type.Optional(BroadcastStatsSchema),
    ingestionId: Type.Optional(
      Type.String({ description: 'Input only. Deprecated field, should not be used.' }),
    ),
    sessionStateInfo: Type.Optional(SessionStateInfoSchema),
  },
  { ref: 'BroadcastSessionInfo', description: 'Information about a broadcast session.' },
)

export type BroadcastSessionInfo = Static<typeof BroadcastSessionInfoSchema>

export const CoActivitySchema = Type.Object(
  {
    activityTitle: Type.Optional(
      Type.String({
        description:
          'The title of the activity in this co-activity session. For example, this might be the title of the video being co-watched, or the name of the round of a game being co-played.',
      }),
    ),
    coActivityApp: Type.Optional(
      Type.Union(
        [
          Type.Literal('CO_ACTIVITY_APP_UNSPECIFIED'),
          Type.Literal('CO_ACTIVITY_APP_YOU_TUBE_MAIN'),
          Type.Literal('CO_ACTIVITY_APP_SPOTIFY'),
          Type.Literal('CO_ACTIVITY_APP_UNO'),
          Type.Literal('CO_ACTIVITY_APP_HEADSUP'),
          Type.Literal('CO_ACTIVITY_APP_KAHOOT'),
          Type.Literal('CO_ACTIVITY_APP_GQUEUES'),
          Type.Literal('CO_ACTIVITY_APP_YOU_TUBE_MUSIC'),
          Type.Literal('CO_ACTIVITY_APP_SAMSUNG_NOTES'),
          Type.Literal('CO_ACTIVITY_APP_HAPPY_AARDVARK'),
        ],
        { description: 'Identifies the app handling this co-activity.' },
      ),
    ),
  },
  { ref: 'CoActivity', description: 'Metadata about a co-activity session.' },
)

export type CoActivity = Static<typeof CoActivitySchema>

export const CollaborationSchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.String({ description: 'The attachment being collaborated on.' }),
    ),
    initiator: Type.Optional(UserDisplayInfoSchema),
    uri: Type.Optional(
      Type.String({ description: 'The uri of the artifact being collaborated on.' }),
    ),
  },
  { ref: 'Collaboration', description: 'Information about a collaboration session.' },
)

export type Collaboration = Static<typeof CollaborationSchema>

export const CseInfoSchema = Type.Object(
  {
    cseDomain: Type.Optional(
      Type.String({
        description:
          'CSE domain name claimed by the meeting owner\'s company. This field is expected to be used for display purposes only, i.e., "Extra encryption added by $cse_domain". It can differ from the `cse_domain` as defined elsewhere on the User, in the case of cross-domain meetings.',
      }),
    ),
    wrappedKey: Type.Optional(
      Type.String({ description: 'The wrapped CSE key used by this conference.' }),
    ),
  },
  { ref: 'CseInfo', description: 'Information needed for Client-side Encryption.' },
)

export type CseInfo = Static<typeof CseInfoSchema>

export const PaygateInfoSchema = Type.Object(
  {
    callEndingSoonWarningTime: Type.Optional(
      Type.String({
        description: 'Time when client should show message that the call is ending soon.',
      }),
    ),
    callEndingTime: Type.Optional(
      Type.String({
        description:
          'Time when the call will end if the user does not upgrade (after in-call upgrade support check has been implemented).',
      }),
    ),
    showUpgradePromos: Type.Optional(
      Type.Boolean({
        description:
          'This boolean is used by clients to decide whether the user should be shown promos to upgrade.',
      }),
    ),
  },
  {
    ref: 'PaygateInfo',
    description:
      'Information provided to clients so that they can show upgrade promos and warnings on call ending early (for non-paying users).',
  },
)

export type PaygateInfo = Static<typeof PaygateInfoSchema>

export const PresenterSchema = Type.Object(
  {
    byDeviceId: Type.Optional(
      Type.String({
        description:
          'The device resource name of the device which requested the current presenter to be set. This field can not be modified by clients.',
      }),
    ),
    copresenterDeviceIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The device resource names of other devices which can control the current presentation.',
      }),
    ),
    presenterDeviceId: Type.Optional(
      Type.String({ description: 'The device resource name of the currently presenting device.' }),
    ),
  },
  {
    ref: 'Presenter',
    description:
      'Presenter contains information about which device is currently presenting as well as which device requested the presenter to be set.',
  },
)

export type Presenter = Static<typeof PresenterSchema>

export const RecordingEventSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'The initiator of the latest event of the recording. It will be set for all user events (`type` is 100-199) and unset for all server events (`type` is 200-299).',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECORDING_EVENT_UNSPECIFIED'),
          Type.Literal('USER_ACTION'),
          Type.Literal('STARTED_BY_USER'),
          Type.Literal('STOPPED_BY_USER'),
          Type.Literal('CANCELLED_BY_USER'),
          Type.Literal('CANCELLED_INITIALIZATION_FAILED'),
          Type.Literal('CANCELLED_INITIATOR_LEFT'),
          Type.Literal('ACTIVE_ABOUT_TO_STOP_TOO_LONG'),
          Type.Literal('STOPPED_TOO_LONG'),
          Type.Literal('STOPPED_ALL_DEVICES_LEFT'),
          Type.Literal('STOPPED_INTERNAL_FAILURES'),
        ],
        { description: 'The type of event.' },
      ),
    ),
  },
  {
    ref: 'RecordingEvent',
    description: 'A recording event is something that happens to the recording in a conference.',
  },
)

export type RecordingEvent = Static<typeof RecordingEventSchema>

export const RecordingInfoSchema = Type.Object(
  {
    latestRecordingEvent: Type.Optional(RecordingEventSchema),
    ownerDisplayName: Type.Optional(
      Type.String({
        description:
          'The display name of the owner of the recording output. Email notifications about uploaded recordings will also be sent to this owner.',
      }),
    ),
    producerDeviceId: Type.Optional(
      Type.String({
        description:
          'The device resource name of the producer device for the currently active recording. Note that, after the producer drops/leaves the conference, this field will be cleaned up by the server after a delay.',
      }),
    ),
    recordingApplicationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECORDING_APPLICATION_TYPE_UNSPECIFIED'),
          Type.Literal('RECORDING'),
          Type.Literal('GLIVE_STREAM'),
          Type.Literal('BROADCAST'),
        ],
        {
          description:
            'The application type of the current active recording. `RECORDING_APPLICATION_TYPE_UNSPECIFIED` if `recording_status` is inactive.',
        },
      ),
    ),
    recordingId: Type.Optional(
      Type.String({
        description:
          'An identifier for the current recording, if any. This is returned whenever recording_status is either `RECORDING_STARTING` or `RECORDING_STARTED`.',
      }),
    ),
    recordingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECORDING_UNSPECIFIED'),
          Type.Literal('RECORDING_INACTIVE'),
          Type.Literal('RECORDING_STARTING'),
          Type.Literal('RECORDING_STARTED'),
        ],
        {
          description:
            'The current status of the recording. This can be used by clients to show a recording dot or similar to indicated to the user that a recording is taking place.',
        },
      ),
    ),
  },
  {
    ref: 'RecordingInfo',
    description:
      'This message is deprecated, please use RecordingSessionInfo instead. Information about recording in the current conference.',
  },
)

export type RecordingInfo = Static<typeof RecordingInfoSchema>

export const RecordingSessionInfoSchema = Type.Object(
  {
    ownerEmail: Type.Optional(
      Type.String({ description: 'Input only. Deprecated field, should not be used.' }),
    ),
    recordingSessionId: Type.Optional(
      Type.String({ description: 'A unique server-generated ID for the recording session.' }),
    ),
    sessionStateInfo: Type.Optional(SessionStateInfoSchema),
  },
  { ref: 'RecordingSessionInfo', description: 'Information about a recording session.' },
)

export type RecordingSessionInfo = Static<typeof RecordingSessionInfoSchema>

export const CallSettingsSchema = Type.Object(
  {
    accessLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the access lock is currently on or off.' }),
    ),
    accessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCESS_TYPE_UNSPECIFIED'),
          Type.Literal('ACCESS_TYPE_OPEN'),
          Type.Literal('ACCESS_TYPE_TRUSTED'),
          Type.Literal('ACCESS_TYPE_RESTRICTED'),
          Type.Literal('ACCESS_TYPE_CLOSED'),
        ],
        { description: 'The current access type of the conference.' },
      ),
    ),
    allowJoiningBeforeHost: Type.Optional(
      Type.Boolean({
        description: 'Whether users can join this conference before a host (Host or Cohost).',
      }),
    ),
    attendanceReportEnabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the attendance report is currently enabled or disabled.',
      }),
    ),
    audioLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the audio lock is currently on or off.' }),
    ),
    chatLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the chat lock is currently on or off.' }),
    ),
    cseEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether Client-side Encryption is enabled for this conference.',
      }),
    ),
    moderationEnabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether moderation is currently on or off.' }),
    ),
    presentLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the present lock is currently on or off.' }),
    ),
    reactionsLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the reactions lock is currently on or off.' }),
    ),
    videoLock: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the video lock is currently on or off.' }),
    ),
  },
  { ref: 'CallSettings', description: 'Effective settings of the ongoing conference.' },
)

export type CallSettings = Static<typeof CallSettingsSchema>

export const SessionEventSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'The initiator of the latest event of the streaming session. It will be set for all user events (`type` is 100-199) and unset for all server events(`type` is 200-299).',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_UNSPECIFIED'),
          Type.Literal('STARTED_BY_USER'),
          Type.Literal('STOPPED_BY_USER'),
          Type.Literal('CANCELLED_BY_USER'),
          Type.Literal('CANCELLED_INITIALIZATION_FAILED'),
          Type.Literal('CANCELLED_INITIATOR_LEFT'),
          Type.Literal('ACTIVE_ABOUT_TO_STOP_TOO_LONG'),
          Type.Literal('STOPPED_TOO_LONG'),
          Type.Literal('STOPPED_ALL_DEVICES_LEFT'),
          Type.Literal('STOPPED_INTERNAL_FAILURES'),
        ],
        { description: 'The type of event.' },
      ),
    ),
  },
  {
    ref: 'SessionEvent',
    description:
      'A session event is something that happens to the streaming session in a conference.',
  },
)

export type SessionEvent = Static<typeof SessionEventSchema>

export const StreamViewerStatsSchema = Type.Object(
  {
    estimatedViewerCount: Type.Optional(
      Type.String({ description: 'The estimate of the current viewer count.' }),
    ),
  },
  { ref: 'StreamViewerStats', description: 'Information about viewers of the stream.' },
)

export type StreamViewerStats = Static<typeof StreamViewerStatsSchema>

export const StreamingSessionInfoSchema = Type.Object(
  {
    applicationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECORDING_APPLICATION_TYPE_UNSPECIFIED'),
          Type.Literal('RECORDING'),
          Type.Literal('GLIVE_STREAM'),
          Type.Literal('BROADCAST'),
        ],
        { description: 'The application type of the current streaming session.' },
      ),
    ),
    latestSessionEvent: Type.Optional(SessionEventSchema),
    ownerDisplayName: Type.Optional(
      Type.String({
        description:
          "The display name of the owner of the recording output. It's only set when there will be uploaded recordings. Currently, it's only set when application type is RECORDING or GLIVE_STREAM.",
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'This is the REST name and unique identifier of this streaming session and has the form `spaces//recordings/` This is returned whenever status is either `STARTING` or `STARTED`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('INACTIVE'),
          Type.Literal('STARTING'),
          Type.Literal('LIVE'),
        ],
        {
          description:
            'The current status of this streaming session. This can be used by clients to show session status indicator and/or notification.',
        },
      ),
    ),
    trainingEnabled: Type.Optional(
      Type.Boolean({
        description: 'When true, this recording may be used for training new transcription models.',
      }),
    ),
    viewerAccessPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('BROADCASTING_ACCESS_POLICY_UNSPECIFIED'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('PUBLIC'),
        ],
        {
          description:
            'The policy that controls who can view the broadcast. This setting applies for broadcast session.',
        },
      ),
    ),
    viewerStats: Type.Optional(StreamViewerStatsSchema),
  },
  {
    ref: 'StreamingSessionInfo',
    description: 'Information about a streaming session in conference.',
  },
)

export type StreamingSessionInfo = Static<typeof StreamingSessionInfoSchema>

export const TranscriptionSessionInfoSchema = Type.Object(
  {
    sessionStateInfo: Type.Optional(SessionStateInfoSchema),
    transcriptionSessionId: Type.Optional(
      Type.String({ description: 'A unique server-generated ID for the transcription session.' }),
    ),
  },
  { ref: 'TranscriptionSessionInfo', description: 'Information about a transcription session.' },
)

export type TranscriptionSessionInfo = Static<typeof TranscriptionSessionInfoSchema>

export const YouTubeBroadcastStatsSchema = Type.Object(
  {
    estimatedViewerCount: Type.Optional(
      Type.String({ description: 'Estimated concurrent viewer count.' }),
    ),
  },
  { ref: 'YouTubeBroadcastStats', description: 'Statistics of the YouTube broadcast session.' },
)

export type YouTubeBroadcastStats = Static<typeof YouTubeBroadcastStatsSchema>

export const YouTubeLiveBroadcastEventSchema = Type.Object(
  {
    brandAccountGaiaId: Type.Optional(
      Type.String({
        description:
          'Input only. If the channel_id is for a YouTube Channel owned by a Brand Account, client is required to populate this field with the obfuscated gaia id of the Brand account when starting the broadcast.',
      }),
    ),
    broadcastId: Type.Optional(
      Type.String({
        description:
          'Input only. The broadcast id, used to control the lifecycle of the event on YouTube',
      }),
    ),
    channelId: Type.Optional(
      Type.String({ description: 'YouTube Channel associated with the broadcast.' }),
    ),
    viewUrl: Type.Optional(
      Type.String({
        description:
          'Output only. A URL that can be used to watch the meeting broadcast. Will be populated by the backend.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'YouTubeLiveBroadcastEvent', description: 'Information about the broadcast to YouTube.' },
)

export type YouTubeLiveBroadcastEvent = Static<typeof YouTubeLiveBroadcastEventSchema>

export const YouTubeBroadcastSessionInfoSchema = Type.Object(
  {
    broadcastStats: Type.Optional(YouTubeBroadcastStatsSchema),
    sessionStateInfo: Type.Optional(SessionStateInfoSchema),
    youTubeBroadcastSessionId: Type.Optional(
      Type.String({ description: 'A unique server-generated ID for the broadcast session.' }),
    ),
    youTubeLiveBroadcastEvent: Type.Optional(YouTubeLiveBroadcastEventSchema),
  },
  {
    ref: 'YouTubeBroadcastSessionInfo',
    description: 'Information about a YouTube broadcast session.',
  },
)

export type YouTubeBroadcastSessionInfo = Static<typeof YouTubeBroadcastSessionInfoSchema>

export const CallInfoSchema = Type.Object(
  {
    abuseReportingConfig: Type.Optional(AbuseReportingConfigSchema),
    artifactOwner: Type.Optional(UserDisplayInfoSchema),
    attachedDocuments: Type.Optional(
      Type.Array(DocumentInfoSchema, {
        description: 'Output only. Documents attached to an ongoing conference.',
        readOnly: true,
      }),
    ),
    availableAccessTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ACCESS_TYPE_UNSPECIFIED'),
          Type.Literal('ACCESS_TYPE_OPEN'),
          Type.Literal('ACCESS_TYPE_TRUSTED'),
          Type.Literal('ACCESS_TYPE_RESTRICTED'),
          Type.Literal('ACCESS_TYPE_CLOSED'),
        ]),
        { description: 'List of available access types of the conference.' },
      ),
    ),
    availableReactions: Type.Optional(
      Type.Array(ReactionInfoSchema, {
        description:
          'Output only. The set of reactions that clients are allowed to send and can expect to receive. Note that a device in the conference should have the MAY_SEND_REACTIONS privilege to be able to send reactions.',
        readOnly: true,
      }),
    ),
    broadcastSessionInfo: Type.Optional(BroadcastSessionInfoSchema),
    calendarEventId: Type.Optional(
      Type.String({
        description:
          'Output only. The calendar event ID of a Google Calendar event that the meeting space is associated with. If the meeting space is not associated with an event in Google Calendar, this field is empty. For recurring events, it refers to the recurring instance associated with the current call, as determined by the server.',
        readOnly: true,
      }),
    ),
    coActivity: Type.Optional(CoActivitySchema),
    collaboration: Type.Optional(CollaborationSchema),
    cseInfo: Type.Optional(CseInfoSchema),
    maxJoinedDevices: Type.Optional(
      Type.Integer({
        description:
          'Output only. The maximum number of devices that may be in the joined state simultaneously in this conference. This can be used by clients to guess whether it will be possible to join, but the only way to know is to try to join. It can also be used to inform users about the limit that is in effect. This limit is normally set when the conference is created and not changed during the lifetime of the conference. But there are some cases where it may change, so clients should be aware that the information may be stale.',
        readOnly: true,
      }),
    ),
    organizationName: Type.Optional(
      Type.String({
        description:
          'Output only. The name or description of the organization or domain that the organizer belongs to. The expected use of this in clients is to present messages like "John Doe (outside of Google.com) is trying to join this call", where "Google.com" is the organization name. The field will be empty if the organization name could not be determined, possibly because of a backend error.',
        readOnly: true,
      }),
    ),
    paygateInfo: Type.Optional(PaygateInfoSchema),
    presenter: Type.Optional(PresenterSchema),
    recordingInfo: Type.Optional(RecordingInfoSchema),
    recordingSessionInfo: Type.Optional(RecordingSessionInfoSchema),
    settings: Type.Optional(CallSettingsSchema),
    streamingSessions: Type.Optional(
      Type.Array(StreamingSessionInfoSchema, {
        description:
          "Output only. Info about streaming sessions (recording or broadcast) for this conference. This should contain all active sessions. Currently, it's guaranteed to have at most one recording and at most one broadcast (at most two sessions in total). For each application type (recording or broadcast), latest inactive session is included if there's no active one.",
        readOnly: true,
      }),
    ),
    transcriptionSessionInfo: Type.Optional(TranscriptionSessionInfoSchema),
    viewerCount: Type.Optional(
      Type.Integer({
        description:
          'The number of devices viewing the conference - MeetingDevices that are in VIEWER role and JOINED state in the conference.',
      }),
    ),
    youTubeBroadcastSessionInfos: Type.Optional(
      Type.Array(YouTubeBroadcastSessionInfoSchema, {
        description:
          'Information about active YouTube broadcast sessions in the ongoing conference.',
      }),
    ),
  },
  {
    ref: 'CallInfo',
    description:
      'Contains information regarding an ongoing conference (aka call) for a meeting space.',
  },
)

export type CallInfo = Static<typeof CallInfoSchema>

export const GatewayAccessSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether third-party gateway accesses are enabled for this meeting space. If enabled, the actual access code can be retrieved by calling the GetGatewayAccess RPC method.',
      }),
    ),
  },
  {
    ref: 'GatewayAccess',
    description: 'Details on the third-party interoperability settings for the meeting space.',
  },
)

export type GatewayAccess = Static<typeof GatewayAccessSchema>

export const GatewaySipAccessSchema = Type.Object(
  {
    sipAccessCode: Type.Optional(
      Type.String({
        description:
          'Permanent numeric code for manual entry on specially configured devices, currently the same as the PSTN "Universal pin".',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'The SIP URI the conference can be reached through. The string is on one of the formats: "sip:@" "sips:@" where currently is the 13-digit universal pin (with the future option to support using a Meet meeting code as well), and is a valid address to be resolved using a DNS SRV lookup, or a dotted quad.',
      }),
    ),
  },
  { ref: 'GatewaySipAccess', description: 'Details how to join the conference via a SIP gateway.' },
)

export type GatewaySipAccess = Static<typeof GatewaySipAccessSchema>

export const PhoneAccessSchema = Type.Object(
  {
    formattedPhoneNumber: Type.Optional(
      Type.String({
        description:
          "The phone number to dial for this meeting space in INTERNATIONAL format. Full phone number with a leading '+' character and whitespace separations.",
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP 47/LDML language code for the language associated with this phone access. To be parsed by the i18n LanguageCode utility. Examples: "es-419" for Latin American Spanish, "fr-CA" for Canadian French.',
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({
        description:
          "The phone number to dial for this meeting space in E.164 format. Full phone number with a leading '+' character.",
      }),
    ),
    pin: Type.Optional(
      Type.String({
        description:
          'The PIN that users must enter after dialing the given number. The PIN consists of only decimal digits and the length may vary.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'The CLDR/ISO 3166 region code for the country associated with this phone access. To be parsed by the i18n RegionCode utility. Example: "SE" for Sweden.',
      }),
    ),
  },
  {
    ref: 'PhoneAccess',
    description:
      'Phone access contains information required to dial into a conference using a regional phone number and a PIN that is specific to that phone number.',
  },
)

export type PhoneAccess = Static<typeof PhoneAccessSchema>

export const SettingsSchema = Type.Object(
  {
    accessLock: Type.Optional(
      Type.Boolean({
        description:
          'The access lock of the meeting space that lets hosts control who can join the meeting.',
      }),
    ),
    accessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCESS_TYPE_UNSPECIFIED'),
          Type.Literal('ACCESS_TYPE_OPEN'),
          Type.Literal('ACCESS_TYPE_TRUSTED'),
          Type.Literal('ACCESS_TYPE_RESTRICTED'),
          Type.Literal('ACCESS_TYPE_CLOSED'),
        ],
        { description: 'The access type of the meeting space.' },
      ),
    ),
    allowJoiningBeforeHost: Type.Optional(
      Type.Boolean({
        description: 'Whether users can join before host in the conferences of this meeting space.',
      }),
    ),
    attendanceReportEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether attendance report is enabled for the meeting space.' }),
    ),
    chatLock: Type.Optional(
      Type.Boolean({
        description:
          'The chat lock of the meeting space that lets owner control whether the participants can send chat messages.',
      }),
    ),
    cohostArtifactSharingEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether meeting artifacts will be shared with cohosts.' }),
    ),
    cseEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether Client-side Encryption is enabled for the meeting space.',
      }),
    ),
    defaultAsViewer: Type.Optional(
      Type.Boolean({ description: 'Whether the default role is viewer or not.' }),
    ),
    moderationEnabled: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the meeting space is moderated.' }),
    ),
    presentLock: Type.Optional(
      Type.Boolean({
        description:
          'The present lock of the meeting space that lets owner control whether the participants can present their screen.',
      }),
    ),
    reactionsLock: Type.Optional(
      Type.Boolean({
        description:
          'The reactions lock of the meeting space that lets owner control whether the participants can send reactions.',
      }),
    ),
  },
  {
    ref: 'Settings',
    description:
      'Settings of a meeting space that can be edited by users with corresponding manage privilege. These settings are always populated in responses.',
  },
)

export type Settings = Static<typeof SettingsSchema>

export const UniversalPhoneAccessSchema = Type.Object(
  {
    pin: Type.Optional(
      Type.String({
        description:
          'The PIN that users must enter after dialing a universal number. The pin consists of only decimal digits and the length may vary, though it generally is longer than a PhoneAccess.pin.',
      }),
    ),
    pstnInfoUrl: Type.Optional(
      Type.String({
        description:
          'This field has the same contents as the MeetingSpace.more_join_url field, and is included for compatibility reasons. Clients should use the other field instead. This field is deprecated and will be removed.',
      }),
    ),
  },
  {
    ref: 'UniversalPhoneAccess',
    description:
      'Universal phone access contains information required to dial into a conference using one of a static list of phone numbers and a universal PIN. The phone number list is distributed separately.',
  },
)

export type UniversalPhoneAccess = Static<typeof UniversalPhoneAccessSchema>

export const MeetingSpaceSchema = Type.Object(
  {
    acceptedNumberClass: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NUMBER_CLASS_UNSPECIFIED'),
          Type.Literal('LOW_COST'),
          Type.Literal('HIGH_COST'),
          Type.Literal('LEGACY'),
        ]),
        {
          description:
            'Which number classes are accepted by this meeting at the moment? When there is no ongoing conference, this field may change independent of the version number of the MeetingSpace. When a conference starts, this field will be locked to the value at that time, and then will be unlocked again at the end of the conference.',
        },
      ),
    ),
    broadcastAccess: Type.Optional(BroadcastAccessSchema),
    callInfo: Type.Optional(CallInfoSchema),
    gatewayAccess: Type.Optional(GatewayAccessSchema),
    gatewaySipAccess: Type.Optional(
      Type.Array(GatewaySipAccessSchema, {
        description: 'The SIP based access methods that can be used to join the conference.',
      }),
    ),
    meetingAlias: Type.Optional(
      Type.String({
        description:
          'An optional alias for the meeting space. The alias can in some cases be resolved to the meeting space, similar to the meeting code. The limitation is that the user needs to be in the same meeting domain as the meeting space.',
      }),
    ),
    meetingCode: Type.Optional(
      Type.String({
        description:
          'A meeting code is a globally unique code which points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      }),
    ),
    meetingSpaceId: Type.Optional(
      Type.String({
        description:
          'A unique server-generated ID for the meeting space. This is the resource name of the meeting space resource and has the form `spaces/`, where is a sequence of characters in the [base64url set](https://tools.ietf.org/html/rfc4648#section-5), without any `=` characters.',
      }),
    ),
    meetingUrl: Type.Optional(
      Type.String({ description: 'A URL to identify and access the meeting space. Output only.' }),
    ),
    moreJoinUrl: Type.Optional(
      Type.String({
        description:
          'Output only. A URL that clients (e.g. Calendar) can use to show the web page with all join methods available for this meeting space. This link is also used in iOS universal links and Android intents, used for opening the "More ways to join" view in the Meet mobile apps. Example: https://tel.meet/mee-ting-cod?pin=1234567891011 Here, "pin" is the universal phone PIN. We include it explicitly to better support the offline case on the mobile. This is set when the meeting space has either a universal PIN or an interop PIN and clients who can show a "more ways to join" button should show it whenever this field is set.',
        readOnly: true,
      }),
    ),
    phoneAccess: Type.Optional(
      Type.Array(PhoneAccessSchema, {
        description: 'All regional phone access methods for this meeting space. Can be empty.',
      }),
    ),
    settings: Type.Optional(SettingsSchema),
    universalPhoneAccess: Type.Optional(UniversalPhoneAccessSchema),
  },
  {
    ref: 'MeetingSpace',
    description:
      ' A meeting space is a persistent object that is the context for one or more calls. The meeting space is what makes users find each other when they want to meet and to find shared resources. With two exceptions, all the fields in the meeting space resource are visible publicly to any client, even anonymous users. The exceptions are that * The call_info field is only visible to clients that have a device (as indicated by the meeting token) in the JOINED or HIDDEN state. * The meeting_alias field will only be set for users who are in the same domain as the meeting space. The meeting space resource (outside call_info) should only contain information necessary to join a call in the meeting space, and not any other metadata about the meeting space, such as what organization it belongs to or things related to ongoing calls.',
  },
)

export type MeetingSpace = Static<typeof MeetingSpaceSchema>

export const VideoCallMetadataSchema = Type.Object(
  {
    meetingSpace: Type.Optional(MeetingSpaceSchema),
    shouldNotRender: Type.Optional(
      Type.Boolean({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      }),
    ),
    wasCreatedInCurrentGroup: Type.Optional(
      Type.Boolean({
        description: 'Whether this meeting space was created via Dynamite in this Dynamite group.',
      }),
    ),
  },
  { ref: 'VideoCallMetadata' },
)

export type VideoCallMetadata = Static<typeof VideoCallMetadataSchema>

export const YoutubeMetadataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'YouTube resource ID of the artifact.' })),
    shouldNotRender: Type.Optional(
      Type.Boolean({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      }),
    ),
    startTime: Type.Optional(
      Type.Integer({
        description:
          'YouTube query parameter for timestamp. YouTube specific flag that allows users to embed time token when sharing a link. This property contains parsed time token in seconds.',
      }),
    ),
  },
  { ref: 'YoutubeMetadata', description: 'Annotation metadata for YouTube artifact.' },
)

export type YoutubeMetadata = Static<typeof YoutubeMetadataSchema>

export const AnnotationSchema = Type.Object(
  {
    babelPlaceholderMetadata: Type.Optional(BabelPlaceholderMetadataSchema),
    cardCapabilityMetadata: Type.Optional(CardCapabilityMetadataSchema),
    chipRenderType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHIP_RENDER_TYPE_UNSPECIFIED'),
          Type.Literal('RENDER'),
          Type.Literal('RENDER_IF_POSSIBLE'),
          Type.Literal('DO_NOT_RENDER'),
        ],
        {
          description:
            'Whether the annotation should be rendered as a preview chip. If this is missing or unspecified, fallback to should_not_render on the metadata.',
        },
      ),
    ),
    componentSearchInfo: Type.Optional(AppsDynamiteSharedMessageComponentSearchInfoSchema),
    consentedAppUnfurlMetadata: Type.Optional(ConsentedAppUnfurlMetadataSchema),
    customEmojiMetadata: Type.Optional(CustomEmojiMetadataSchema),
    dataLossPreventionMetadata: Type.Optional(DataLossPreventionMetadataSchema),
    driveMetadata: Type.Optional(DriveMetadataSchema),
    formatMetadata: Type.Optional(FormatMetadataSchema),
    groupRetentionSettingsUpdated: Type.Optional(GroupRetentionSettingsUpdatedMetaDataSchema),
    gsuiteIntegrationMetadata: Type.Optional(GsuiteIntegrationMetadataSchema),
    incomingWebhookChangedMetadata: Type.Optional(IncomingWebhookChangedMetadataSchema),
    inlineRenderFormat: Type.Optional(
      Type.Union([Type.Literal('INLINE_RENDER_FORMAT_UNSPECIFIED'), Type.Literal('SMART_CHIP')], {
        description: 'The inline render format of this annotation. go/drive-smart-chips-chat-v2.',
      }),
    ),
    integrationConfigUpdated: Type.Optional(IntegrationConfigUpdatedMetadataSchema),
    interactionData: Type.Optional(InteractionDataSchema),
    length: Type.Optional(
      Type.Integer({
        description:
          'Length of the text_body substring beginning from start_index the Annotation corresponds to.',
      }),
    ),
    localId: Type.Optional(
      Type.String({
        description:
          "* A client-assigned ID for this annotation. This is helpful in matching the back-filled annotations to the original annotations on client side, without having to re-parse the message. There is no guarantee an annotation has a local_id, it's a purely client used and controlled field with no guarantee of uniqueness.",
      }),
    ),
    membershipChanged: Type.Optional(MembershipChangedMetadataSchema),
    readReceiptsSettingsMetadata: Type.Optional(ReadReceiptsSettingsUpdatedMetadataSchema),
    requiredMessageFeaturesMetadata: Type.Optional(RequiredMessageFeaturesMetadataSchema),
    roomUpdated: Type.Optional(RoomUpdatedMetadataSchema),
    serverInvalidated: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the annotation is invalidated by the server. Example of situations for invalidation include: when the URL is malformed, or when Drive item ID is rejected by Drive Service.',
      }),
    ),
    slashCommandMetadata: Type.Optional(SlashCommandMetadataSchema),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'Start index (0-indexed) of the Message text the Annotation corresponds to, inclusive.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('URL'),
          Type.Literal('DRIVE_FILE'),
          Type.Literal('DRIVE_DOC'),
          Type.Literal('DRIVE_SHEET'),
          Type.Literal('DRIVE_SLIDE'),
          Type.Literal('DRIVE_FORM'),
          Type.Literal('USER_MENTION'),
          Type.Literal('SLASH_COMMAND'),
          Type.Literal('CONSENTED_APP_UNFURL'),
          Type.Literal('VIDEO'),
          Type.Literal('FORMAT_DATA'),
          Type.Literal('IMAGE'),
          Type.Literal('PDF'),
          Type.Literal('VIDEO_CALL'),
          Type.Literal('UPLOAD_METADATA'),
          Type.Literal('GSUITE_INTEGRATION'),
          Type.Literal('CUSTOM_EMOJI'),
          Type.Literal('CARD_CAPABILITY'),
          Type.Literal('DATA_LOSS_PREVENTION'),
          Type.Literal('REQUIRED_MESSAGE_FEATURES_METADATA'),
          Type.Literal('MEMBERSHIP_CHANGED'),
          Type.Literal('ROOM_UPDATED'),
          Type.Literal('GROUP_RETENTION_SETTINGS_UPDATED'),
          Type.Literal('BABEL_PLACEHOLDER'),
          Type.Literal('READ_RECEIPTS_SETTINGS_UPDATED'),
          Type.Literal('INCOMING_WEBHOOK_CHANGED'),
          Type.Literal('INTEGRATION_CONFIG_UPDATED'),
          Type.Literal('INVITATION'),
        ],
        { description: 'Type of the Annotation.' },
      ),
    ),
    uniqueId: Type.Optional(
      Type.String({
        description:
          '* A unique server-assigned ID for this annotation. This is helpful in matching annotation objects when fetched from service. All uploads should have a unique_id after the message they are attached to is successfully sent. Url annotations that originally were uploads (i.e. policy violations) will have a unique_id after the message they are attached to is successfully sent. No other url annotations should have a unique_id. All drive annotations should have a unique_id after the message they are attached to is successfully sent.',
      }),
    ),
    uploadMetadata: Type.Optional(UploadMetadataSchema),
    urlMetadata: Type.Optional(UrlMetadataSchema),
    userMentionMetadata: Type.Optional(UserMentionMetadataSchema),
    videoCallMetadata: Type.Optional(VideoCallMetadataSchema),
    youtubeMetadata: Type.Optional(YoutubeMetadataSchema),
  },
  {
    ref: 'Annotation',
    description:
      'NOTE WHEN ADDING NEW PROTO FIELDS: Be sure to add datapol annotations to new fields with potential PII, so they get scrubbed when logging protos for errors. NEXT TAG: 32',
  },
)

export type Annotation = Static<typeof AnnotationSchema>

export const AppsDynamiteSharedAppProfileSchema = Type.Object(
  {
    avatarEmoji: Type.Optional(Type.String({ description: 'Displayed user avatar emoji.' })),
    avatarUrl: Type.Optional(Type.String({ description: 'Displayed user avatar url.' })),
    name: Type.Optional(Type.String({ description: 'Displayed user name.' })),
  },
  {
    ref: 'AppsDynamiteSharedAppProfile',
    description: 'Optional field for apps overriding display info',
  },
)

export type AppsDynamiteSharedAppProfile = Static<typeof AppsDynamiteSharedAppProfileSchema>

export const AppsDynamiteSharedEmojiSchema = Type.Object(
  {
    customEmoji: Type.Optional(AppsDynamiteSharedCustomEmojiSchema),
    unicode: Type.Optional(
      Type.String({ description: 'A basic emoji represented by a unicode string.' }),
    ),
  },
  { ref: 'AppsDynamiteSharedEmoji' },
)

export type AppsDynamiteSharedEmoji = Static<typeof AppsDynamiteSharedEmojiSchema>

export const AppsDynamiteSharedAvatarInfoSchema = Type.Object(
  { emoji: Type.Optional(AppsDynamiteSharedEmojiSchema) },
  { ref: 'AppsDynamiteSharedAvatarInfo' },
)

export type AppsDynamiteSharedAvatarInfo = Static<typeof AppsDynamiteSharedAvatarInfoSchema>

export const AppsDynamiteSharedCardClickSuggestionSchema = Type.Object(
  {
    actionId: Type.Optional(
      Type.String({
        description:
          'Identify the button/action that created the suggestion. A simple example would be a card button within the stream, or the id which can identify a specific suggestion.',
      }),
    ),
    suggestionMessageId: Type.Optional(MessageIdSchema),
  },
  {
    ref: 'AppsDynamiteSharedCardClickSuggestion',
    description: 'Card click which identifies one suggestion provided by the app/bot.',
  },
)

export type AppsDynamiteSharedCardClickSuggestion = Static<
  typeof AppsDynamiteSharedCardClickSuggestionSchema
>

export const AppsDynamiteSharedContentReportTypeSchema = Type.Object(
  {
    systemViolation: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIOLATION_UNSPECIFIED'),
          Type.Literal('HARASSMENT'),
          Type.Literal('DISCRIMINATION'),
          Type.Literal('EXPLICIT_CONTENT'),
          Type.Literal('SPAM'),
          Type.Literal('CONFIDENTIAL_INFORMATION'),
          Type.Literal('SENSITIVE_INFORMATION'),
          Type.Literal('FRAUD'),
          Type.Literal('MALWARE'),
          Type.Literal('ILLEGAL_ACTIVITIES'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'Required. Google-defined system violation, covering the most common violations.',
        },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedContentReportType',
    description: 'Denotes a type of content report a user can send.',
  },
)

export type AppsDynamiteSharedContentReportType = Static<
  typeof AppsDynamiteSharedContentReportTypeSchema
>

export const AppsDynamiteSharedTasksMessageIntegrationPayloadSchema = Type.Object(
  {},
  {
    ref: 'AppsDynamiteSharedTasksMessageIntegrationPayload',
    description:
      'A payload containing Tasks metadata for rendering a live card. Currently not used by the Tasks integration.',
  },
)

export type AppsDynamiteSharedTasksMessageIntegrationPayload = Static<
  typeof AppsDynamiteSharedTasksMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedMessageIntegrationPayloadSchema = Type.Object(
  {
    projectNumber: Type.Optional(
      Type.String({ description: 'Pantheon project number used to identify the calling app.' }),
    ),
    tasksMessageIntegrationPayload: Type.Optional(
      AppsDynamiteSharedTasksMessageIntegrationPayloadSchema,
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('PAYLOAD_TYPE_UNSPECIFIED'), Type.Literal('TASKS')], {
        description:
          "An enum indicating which 1P application's payload this is. This field is required to add 1P payload.",
      }),
    ),
  },
  {
    ref: 'AppsDynamiteSharedMessageIntegrationPayload',
    description: 'The payload(restricted to 1P applications) to be stored with a specific message.',
  },
)

export type AppsDynamiteSharedMessageIntegrationPayload = Static<
  typeof AppsDynamiteSharedMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedOriginAppSuggestionSchema = Type.Object(
  {
    appId: Type.Optional(AppIdSchema),
    cardClickSuggestion: Type.Optional(AppsDynamiteSharedCardClickSuggestionSchema),
  },
  {
    ref: 'AppsDynamiteSharedOriginAppSuggestion',
    description: 'Stores the suggestion provided by apps/bots.',
  },
)

export type AppsDynamiteSharedOriginAppSuggestion = Static<
  typeof AppsDynamiteSharedOriginAppSuggestionSchema
>

export const AppsDynamiteSharedReactionSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The total number of users who have reacted.' }),
    ),
    createTimestamp: Type.Optional(
      Type.String({ description: 'When the first emoji of this type was added.' }),
    ),
    currentUserParticipated: Type.Optional(
      Type.Boolean({
        description:
          'Whether the current user reacted using this emoji. Note: Unlike most properties of messages, this is different per-user.',
      }),
    ),
    emoji: Type.Optional(AppsDynamiteSharedEmojiSchema),
  },
  { ref: 'AppsDynamiteSharedReaction' },
)

export type AppsDynamiteSharedReaction = Static<typeof AppsDynamiteSharedReactionSchema>

export const AppsDynamiteSharedSpaceInfoSchema = Type.Object(
  {
    avatarInfo: Type.Optional(AppsDynamiteSharedAvatarInfoSchema),
    avatarUrl: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    groupId: Type.Optional(GroupIdSchema),
    inviterEmail: Type.Optional(
      Type.String({
        description:
          'The email address of the user that invited the calling user to the room, if available. This field will only be populated for direct invites, it will be empty if the user was indirectly invited to the group.',
      }),
    ),
    isExternal: Type.Optional(
      Type.Boolean({ description: 'Whether this is a space that enables guest access' }),
    ),
    name: Type.Optional(Type.String()),
    numMembers: Type.Optional(
      Type.Integer({
        description:
          'Deprecated. Use segmented_membership_counts instead which also includes other counts such as rosters.',
      }),
    ),
    segmentedMembershipCounts: Type.Optional(AppsDynamiteSharedSegmentedMembershipCountsSchema),
    userMembershipState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMBER_UNKNOWN'),
          Type.Literal('MEMBER_INVITED'),
          Type.Literal('MEMBER_JOINED'),
          Type.Literal('MEMBER_NOT_A_MEMBER'),
          Type.Literal('MEMBER_FAILED'),
        ],
        { description: "searching user's membership state in this space" },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteSharedSpaceInfo',
    description: 'Defines the representation of a single matching space.',
  },
)

export type AppsDynamiteSharedSpaceInfo = Static<typeof AppsDynamiteSharedSpaceInfoSchema>

export const AppsDynamiteStorageActionActionParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The name of the parameter for the action script.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the parameter.' })),
  },
  {
    ref: 'AppsDynamiteStorageActionActionParameter',
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  },
)

export type AppsDynamiteStorageActionActionParameter = Static<
  typeof AppsDynamiteStorageActionActionParameterSchema
>

export const AppsDynamiteStorageActionSchema = Type.Object(
  {
    function: Type.Optional(
      Type.String({
        description:
          'Apps Script function to invoke when the containing element is clicked/activated.',
      }),
    ),
    interaction: Type.Optional(
      Type.Union([Type.Literal('INTERACTION_UNSPECIFIED'), Type.Literal('OPEN_DIALOG')]),
    ),
    loadIndicator: Type.Optional(Type.Union([Type.Literal('SPINNER'), Type.Literal('NONE')])),
    parameters: Type.Optional(
      Type.Array(AppsDynamiteStorageActionActionParameterSchema, {
        description: 'List of action parameters.',
      }),
    ),
    persistValues: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. When using [LoadIndicator.NONE](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for actions, `persist_values` = `true`is recommended, as it ensures that any changes made by the user after form or on change actions are sent to the server are not overwritten by the response. If `false`, the form values are cleared when the action is triggered. When `persist_values` is set to `false`, it is strongly recommended that the card use [LoadIndicator.SPINNER](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for all actions, as this locks the UI to ensure no changes are made by the user while the action is being processed.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageAction',
    description:
      'An action that describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  },
)

export type AppsDynamiteStorageAction = Static<typeof AppsDynamiteStorageActionSchema>

export const ColorSchema = Type.Object(
  {
    alpha: Type.Optional(
      Type.Number({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      }),
    ),
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  {
    ref: 'Color',
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  },
)

export type Color = Static<typeof ColorSchema>

export const AppsDynamiteStorageBorderStyleSchema = Type.Object(
  {
    cornerRadius: Type.Optional(Type.Integer({ description: 'The corner radius for the border.' })),
    strokeColor: Type.Optional(ColorSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BORDER_TYPE_UNSPECIFIED'),
          Type.Literal('NO_BORDER'),
          Type.Literal('STROKE'),
        ],
        { description: 'The border type.' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteStorageBorderStyle',
    description: 'Represents the complete border style applied to widgets.',
  },
)

export type AppsDynamiteStorageBorderStyle = Static<typeof AppsDynamiteStorageBorderStyleSchema>

export const AppsDynamiteStorageMaterialIconSchema = Type.Object(
  {
    fill: Type.Optional(
      Type.Boolean({
        description:
          'Whether it renders a filled icon. Default value is false. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
    grade: Type.Optional(
      Type.Integer({
        description:
          'Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol. Choose from {-25, 0, 200}. If absent, default value is 0. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The icon name defined in the [Google Material Icon](https://fonts.google.com/icons) in snake_case. e.g. "check_box". Any invalid name will be trimmed as empty string result in the icon falied to render.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'The stroke weight of the icon. Choose from {100, 200, 300, 400, 500, 600, 700}. If absent, default value is 400. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageMaterialIcon',
    description:
      'A [Google Font Icon](https://fonts.google.com/icons), which includes over 2500+ options. For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048) with customized weight and grade, write { "name": "check_box", "fill": true, "weight": 300, "grade": -25 }',
  },
)

export type AppsDynamiteStorageMaterialIcon = Static<typeof AppsDynamiteStorageMaterialIconSchema>

export const AppsDynamiteStorageIconSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description:
          "The description of the icon, used for accessibility. The default value is provided if you don't specify one.",
      }),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The icon specified by a URL.' })),
    imageType: Type.Optional(
      Type.Union([Type.Literal('SQUARE'), Type.Literal('CIRCLE')], {
        description:
          'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a standard icon.',
      }),
    ),
    knownIcon: Type.Optional(
      Type.String({
        description: 'The icon specified by the string name of a list of known icons',
      }),
    ),
    materialIcon: Type.Optional(AppsDynamiteStorageMaterialIconSchema),
  },
  { ref: 'AppsDynamiteStorageIcon' },
)

export type AppsDynamiteStorageIcon = Static<typeof AppsDynamiteStorageIconSchema>

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema =
  Type.Object(
    {
      iconUrl: Type.Optional(Type.String({ description: "Link to the resource's icon." })),
      mimeType: Type.Optional(
        Type.String({ description: 'MIME type of the content in resource_url.' }),
      ),
      resourceUrl: Type.Optional(Type.String()),
      title: Type.Optional(Type.String({ description: 'Title of the attachment.' })),
    },
    {
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment',
    },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment =
  Static<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema =
  Type.Object(
    {
      addonAttachments: Type.Optional(
        Type.Array(
          AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema,
        ),
      ),
    },
    { ref: 'AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup' },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema =
  Type.Object(
    {
      addAttendeeEmails: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A list of attendees to add to the Google Calendar event.',
        }),
      ),
    },
    { ref: 'AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup' },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema =
  Type.Object(
    {
      accessCode: Type.Optional(
        Type.String({
          description: 'An access code for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      features: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('UNKNOWN_FEATURE'),
            Type.Literal('TOLL'),
            Type.Literal('TOLL_FREE'),
          ]),
          {
            description:
              'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features.',
          },
        ),
      ),
      label: Type.Optional(
        Type.String({
          description:
            'The label of the entry point to display to the user. Maximum 512 characters long.',
        }),
      ),
      meetingCode: Type.Optional(
        Type.String({
          description: 'A meeting code for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      passcode: Type.Optional(
        Type.String({
          description: 'A passcode for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      password: Type.Optional(
        Type.String({
          description: 'A password for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      pin: Type.Optional(
        Type.String({
          description: 'A PIN for accessing the conference. Maximum 128 characters long.',
        }),
      ),
      regionCode: Type.Optional(
        Type.String({
          description:
            'The CLDR/ISO 3166 region code for the country associated with this entry point. Applicable only to `Type.PHONE`.',
        }),
      ),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('UNKNOWN'),
            Type.Literal('VIDEO'),
            Type.Literal('PHONE'),
            Type.Literal('MORE'),
            Type.Literal('SIP'),
          ],
          { description: 'The type of the entry point. Required.' },
        ),
      ),
      uri: Type.Optional(
        Type.String({
          description:
            'A URI for joining the conference. Supports tel: and http(s): and should be at most 1300 characters long. Required.',
        }),
      ),
    },
    {
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup',
      description: 'A way to join the conference.',
    },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup =
  Static<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema =
  Type.Object(
    {
      authenticationUrl: Type.Optional(
        Type.String({
          description:
            'If the error type is `AUTHENTICATION`, the add-on can provide a URL allowing users to log in. Maximum 1300 characters long.',
        }),
      ),
      type: Type.Optional(
        Type.Union(
          [
            Type.Literal('UNKNOWN'),
            Type.Literal('AUTHENTICATION'),
            Type.Literal('TEMPORARY'),
            Type.Literal('PERMANENT'),
            Type.Literal('PERMISSION_DENIED'),
            Type.Literal('CONFERENCE_SOLUTION_FORBIDDEN'),
          ],
          { description: 'The type of error. Required.' },
        ),
      ),
    },
    {
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError',
      description: 'Represents an error that occurred during conference creation.',
    },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema =
  Type.Object(
    {
      key: Type.Optional(
        Type.String({
          description: 'The key of the parameter. Maximum 50 characters long. Required.',
        }),
      ),
      value: Type.Optional(
        Type.String({
          description: 'The value of the parameter. Maximum 1024 characters long. Required.',
        }),
      ),
    },
    {
      ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter',
      description:
        "Solution-specific parameters that are persisted with the event data and, if an update or delete is needed, are passed to the add-on. For example: `[{key: 'sessionKey', value: '123'}, {key: 'meetingId', value: '456'}]`",
    },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema = Type.Object(
  {
    conferenceId: Type.Optional(
      Type.String({
        description: 'Unique identifier for this conference data. Maximum 512 characters long.',
      }),
    ),
    conferenceSolutionId: Type.Optional(
      Type.String({
        description:
          "An identifier of the conferencing solution. Must match a value from the deployment's `calendar.conferenceSolution.id` field.",
      }),
    ),
    entryPoints: Type.Optional(
      Type.Array(
        AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema,
        { description: 'Entry points to the conference. Maximum 300 entry points are allowed.' },
      ),
    ),
    error: Type.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema,
    ),
    note: Type.Optional(
      Type.String({
        description:
          'Additional notes (such as instructions from the administrator, legal notices) to display to the user. Can contain HTML. Max length 2048 characters.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(
        AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema,
        { description: 'Additional add-on parameters. Maximum 300 parameters are allowed.' },
      ),
    ),
  },
  {
    ref: 'AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup',
    description: 'Markup that defines conference data associated to a Google Calendar event.',
  },
)

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema =
  Type.Object(
    {
      conferenceData: Type.Optional(
        AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema,
      ),
    },
    { ref: 'AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup' },
  )

export type AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup = Static<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema
>

export const CalendarClientActionMarkupSchema = Type.Object(
  {
    addAttachmentsActionMarkup: Type.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema,
    ),
    editAttendeesActionMarkup: Type.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema,
    ),
    editConferenceDataActionMarkup: Type.Optional(
      AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema,
    ),
  },
  { ref: 'CalendarClientActionMarkup' },
)

export type CalendarClientActionMarkup = Static<typeof CalendarClientActionMarkupSchema>

export const ChatClientActionMarkupSchema = Type.Object(
  {},
  { ref: 'ChatClientActionMarkup', description: 'Actions handled by Chat Clients.' },
)

export type ChatClientActionMarkup = Static<typeof ChatClientActionMarkupSchema>

export const RequestFileScopeSchema = Type.Object(
  { itemId: Type.Optional(Type.String()) },
  { ref: 'RequestFileScope' },
)

export type RequestFileScope = Static<typeof RequestFileScopeSchema>

export const DriveClientActionMarkupSchema = Type.Object(
  { requestFileScope: Type.Optional(RequestFileScopeSchema) },
  { ref: 'DriveClientActionMarkup' },
)

export type DriveClientActionMarkup = Static<typeof DriveClientActionMarkupSchema>

export const RequestFileScopeForActiveDocumentSchema = Type.Object(
  {},
  { ref: 'RequestFileScopeForActiveDocument' },
)

export type RequestFileScopeForActiveDocument = Static<
  typeof RequestFileScopeForActiveDocumentSchema
>

export const EditorClientActionMarkupSchema = Type.Object(
  { requestFileScopeForActiveDocument: Type.Optional(RequestFileScopeForActiveDocumentSchema) },
  { ref: 'EditorClientActionMarkup' },
)

export type EditorClientActionMarkup = Static<typeof EditorClientActionMarkupSchema>

export const OpenCreatedDraftActionMarkupSchema = Type.Object(
  {
    draftId: Type.Optional(
      Type.String({ description: 'The ID of the newly created draft in the form "r123".' }),
    ),
    draftStorageId: Type.Optional(
      Type.String({
        description: 'The server storage ID in hex format, for example,"15e9fa622ce1029d".',
      }),
    ),
    draftThreadId: Type.Optional(
      Type.String({
        description:
          'The ID of the thread containing the newly created draft, for example, "15e9fa622ce1029d".',
      }),
    ),
    draftThreadServerPermId: Type.Optional(
      Type.String({
        description:
          "The server permanent ID for the draft's thread. This field isn't set anywhere, and it's ignored when processing OpenCreatedDraftActionMarkup. Supply and use draftThreadStorageId instead.",
      }),
    ),
  },
  { ref: 'OpenCreatedDraftActionMarkup' },
)

export type OpenCreatedDraftActionMarkup = Static<typeof OpenCreatedDraftActionMarkupSchema>

export const TaskActionMarkupSchema = Type.Object(
  { reloadTasks: Type.Optional(Type.Boolean()) },
  { ref: 'TaskActionMarkup' },
)

export type TaskActionMarkup = Static<typeof TaskActionMarkupSchema>

export const RecipientSchema = Type.Object(
  { email: Type.Optional(Type.String()) },
  { ref: 'Recipient' },
)

export type Recipient = Static<typeof RecipientSchema>

export const UpdateBccRecipientsSchema = Type.Object(
  { bccRecipients: Type.Optional(Type.Array(RecipientSchema)) },
  { ref: 'UpdateBccRecipients' },
)

export type UpdateBccRecipients = Static<typeof UpdateBccRecipientsSchema>

export const InsertContentSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The content to be inserted.' })),
    contentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_CONTENT_TYPE'),
          Type.Literal('TEXT'),
          Type.Literal('MUTABLE_HTML'),
          Type.Literal('IMMUTABLE_HTML'),
        ],
        { description: 'The type of inserted content.' },
      ),
    ),
    mimeType: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_EMAIL_MIME_TYPE'),
        Type.Literal('PLAIN_TEXT'),
        Type.Literal('HTML'),
      ]),
    ),
  },
  { ref: 'InsertContent' },
)

export type InsertContent = Static<typeof InsertContentSchema>

export const UpdateBodySchema = Type.Object(
  {
    insertContents: Type.Optional(
      Type.Array(InsertContentSchema, {
        description:
          'A repeated field that contains a series of content to insert into the draft that the user is currently editing. The content can contain HTML content or plain text content.',
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED_ACTION_TYPE'),
        Type.Literal('IN_PLACE_INSERT'),
        Type.Literal('INSERT_AT_START'),
        Type.Literal('INSERT_AT_END'),
        Type.Literal('REPLACE'),
      ]),
    ),
  },
  { ref: 'UpdateBody' },
)

export type UpdateBody = Static<typeof UpdateBodySchema>

export const UpdateCcRecipientsSchema = Type.Object(
  { ccRecipients: Type.Optional(Type.Array(RecipientSchema)) },
  { ref: 'UpdateCcRecipients' },
)

export type UpdateCcRecipients = Static<typeof UpdateCcRecipientsSchema>

export const UpdateSubjectSchema = Type.Object(
  { subject: Type.Optional(Type.String()) },
  { ref: 'UpdateSubject' },
)

export type UpdateSubject = Static<typeof UpdateSubjectSchema>

export const UpdateToRecipientsSchema = Type.Object(
  { toRecipients: Type.Optional(Type.Array(RecipientSchema)) },
  { ref: 'UpdateToRecipients' },
)

export type UpdateToRecipients = Static<typeof UpdateToRecipientsSchema>

export const UpdateDraftActionMarkupSchema = Type.Object(
  {
    updateBccRecipients: Type.Optional(UpdateBccRecipientsSchema),
    updateBody: Type.Optional(UpdateBodySchema),
    updateCcRecipients: Type.Optional(UpdateCcRecipientsSchema),
    updateSubject: Type.Optional(UpdateSubjectSchema),
    updateToRecipients: Type.Optional(UpdateToRecipientsSchema),
  },
  { ref: 'UpdateDraftActionMarkup' },
)

export type UpdateDraftActionMarkup = Static<typeof UpdateDraftActionMarkupSchema>

export const GmailClientActionMarkupSchema = Type.Object(
  {
    addonComposeUiActionMarkup: Type.Optional(AddonComposeUiActionMarkupSchema),
    openCreatedDraftActionMarkup: Type.Optional(OpenCreatedDraftActionMarkupSchema),
    taskAction: Type.Optional(TaskActionMarkupSchema),
    updateDraftActionMarkup: Type.Optional(UpdateDraftActionMarkupSchema),
  },
  { ref: 'GmailClientActionMarkup' },
)

export type GmailClientActionMarkup = Static<typeof GmailClientActionMarkupSchema>

export const CustomFunctionReturnValueMarkupSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description: 'The error message to show to the user if something went wrong.',
      }),
    ),
    value: Type.Optional(
      Type.Any({ description: 'The value that resulted from running the custom function.' }),
    ),
  },
  {
    ref: 'CustomFunctionReturnValueMarkup',
    description: 'The result of a user running a custom function.',
  },
)

export type CustomFunctionReturnValueMarkup = Static<typeof CustomFunctionReturnValueMarkupSchema>

export const SheetsClientActionMarkupSchema = Type.Object(
  { customFunctionReturnValueMarkup: Type.Optional(CustomFunctionReturnValueMarkupSchema) },
  { ref: 'SheetsClientActionMarkup' },
)

export type SheetsClientActionMarkup = Static<typeof SheetsClientActionMarkupSchema>

export const HostAppActionMarkupSchema = Type.Object(
  {
    calendarAction: Type.Optional(CalendarClientActionMarkupSchema),
    chatAction: Type.Optional(ChatClientActionMarkupSchema),
    driveAction: Type.Optional(DriveClientActionMarkupSchema),
    editorAction: Type.Optional(EditorClientActionMarkupSchema),
    gmailAction: Type.Optional(GmailClientActionMarkupSchema),
    sheetsAction: Type.Optional(SheetsClientActionMarkupSchema),
  },
  { ref: 'HostAppActionMarkup', description: 'Actions handled by individual host apps.' },
)

export type HostAppActionMarkup = Static<typeof HostAppActionMarkupSchema>

export const AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'A key for the intent extra data.' })),
    value: Type.Optional(Type.String({ description: 'Value for the given extra data key.' })),
  },
  {
    ref: 'AppsDynamiteStorageOpenLinkAppUriIntentExtraData',
    description:
      'Extra data for an android intent. Valid keys are defined in the hosting app contract.',
  },
)

export type AppsDynamiteStorageOpenLinkAppUriIntentExtraData = Static<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema
>

export const AppsDynamiteStorageOpenLinkAppUriIntentSchema = Type.Object(
  {
    extraData: Type.Optional(
      Type.Array(AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema, {
        description:
          'A list of extra data for the android intent. For example, for a calendar event edit intent, the event title information can be passed as extra data.',
      }),
    ),
    intentAction: Type.Optional(
      Type.String({
        description:
          'An android intent action string for the {@link android.content.Intent} object. For example: for the view intent action type, a valid value will be android.content.Intent.ACTION_VIEW.',
      }),
    ),
  },
  { ref: 'AppsDynamiteStorageOpenLinkAppUriIntent', description: 'Android intent.' },
)

export type AppsDynamiteStorageOpenLinkAppUriIntent = Static<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentSchema
>

export const AppsDynamiteStorageOpenLinkAppUriSchema = Type.Object(
  {
    androidIntent: Type.Optional(AppsDynamiteStorageOpenLinkAppUriIntentSchema),
    companionUri: Type.Optional(
      Type.String({
        description:
          'A companion uri string to be opened in the chat companion window. on the web.',
      }),
    ),
    iosUri: Type.Optional(
      Type.String({
        description: 'A uri string to be opened in the corresponding iOS hosting app.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageOpenLinkAppUri',
    description: 'Represents the platform specific uri/intent to open for each client.',
  },
)

export type AppsDynamiteStorageOpenLinkAppUri = Static<
  typeof AppsDynamiteStorageOpenLinkAppUriSchema
>

export const AppsDynamiteStorageOpenLinkSchema = Type.Object(
  {
    appUri: Type.Optional(AppsDynamiteStorageOpenLinkAppUriSchema),
    onClose: Type.Optional(Type.Union([Type.Literal('NOTHING'), Type.Literal('RELOAD')])),
    openAs: Type.Optional(Type.Union([Type.Literal('FULL_SIZE'), Type.Literal('OVERLAY')])),
    url: Type.Optional(Type.String({ description: 'The URL to open.' })),
  },
  { ref: 'AppsDynamiteStorageOpenLink' },
)

export type AppsDynamiteStorageOpenLink = Static<typeof AppsDynamiteStorageOpenLinkSchema>

export const AppsDynamiteStorageOnClickSchema = Type.Object(
  {
    action: Type.Optional(AppsDynamiteStorageActionSchema),
    hostAppAction: Type.Optional(HostAppActionMarkupSchema),
    openDynamicLinkAction: Type.Optional(AppsDynamiteStorageActionSchema),
    openLink: Type.Optional(AppsDynamiteStorageOpenLinkSchema),
  },
  { ref: 'AppsDynamiteStorageOnClick' },
)

export type AppsDynamiteStorageOnClick = Static<typeof AppsDynamiteStorageOnClickSchema>

export const AppsDynamiteStorageButtonSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description:
          'The alternative text used for accessibility. Has no effect when an icon is set; use `icon.alt_text` instead.',
      }),
    ),
    color: Type.Optional(ColorSchema),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          "If true, the button is displayed in a disabled state and doesn't respond to user actions.",
      }),
    ),
    icon: Type.Optional(AppsDynamiteStorageIconSchema),
    onClick: Type.Optional(AppsDynamiteStorageOnClickSchema),
    text: Type.Optional(Type.String({ description: 'The text of the button.' })),
  },
  {
    ref: 'AppsDynamiteStorageButton',
    description: 'A button. Can be a text button or an image button.',
  },
)

export type AppsDynamiteStorageButton = Static<typeof AppsDynamiteStorageButtonSchema>

export const AppsDynamiteStorageButtonListSchema = Type.Object(
  { buttons: Type.Optional(Type.Array(AppsDynamiteStorageButtonSchema)) },
  {
    ref: 'AppsDynamiteStorageButtonList',
    description: 'A list of buttons layed out horizontally.',
  },
)

export type AppsDynamiteStorageButtonList = Static<typeof AppsDynamiteStorageButtonListSchema>

export const AppsDynamiteStorageCardCardActionSchema = Type.Object(
  {
    actionLabel: Type.Optional(
      Type.String({ description: 'The label that displays as the action menu item.' }),
    ),
    onClick: Type.Optional(AppsDynamiteStorageOnClickSchema),
  },
  {
    ref: 'AppsDynamiteStorageCardCardAction',
    description:
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser.',
  },
)

export type AppsDynamiteStorageCardCardAction = Static<
  typeof AppsDynamiteStorageCardCardActionSchema
>

export const AppsDynamiteStorageCardCardHeaderSchema = Type.Object(
  {
    imageAltText: Type.Optional(
      Type.String({
        description: 'The alternative text of this image which is used for accessibility.',
      }),
    ),
    imageType: Type.Optional(
      Type.Union([Type.Literal('SQUARE'), Type.Literal('CIRCLE')], {
        description: "The image's type.",
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({ description: 'The URL of the image in the card header.' }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the card header.' })),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the card header. The title must be specified. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
      }),
    ),
  },
  { ref: 'AppsDynamiteStorageCardCardHeader' },
)

export type AppsDynamiteStorageCardCardHeader = Static<
  typeof AppsDynamiteStorageCardCardHeaderSchema
>

export const AppsDynamiteStorageDateTimePickerSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({ description: 'The label for the field that displays to the user.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The name of the text input that's used in formInput, and uniquely identifies this input.",
      }),
    ),
    onChangeAction: Type.Optional(AppsDynamiteStorageActionSchema),
    timezoneOffsetDate: Type.Optional(
      Type.Integer({
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If not set, it uses the user's time zone setting on the client side.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('DATE_AND_TIME'), Type.Literal('DATE_ONLY'), Type.Literal('TIME_ONLY')],
        { description: 'The type of the date/time picker.' },
      ),
    ),
    valueMsEpoch: Type.Optional(
      Type.String({
        description:
          'The value to display as the default value before user input or previous user input. It is represented in milliseconds (Epoch time). For `DATE_AND_TIME` type, the full epoch value is used. For `DATE_ONLY` type, only date of the epoch time is used. For `TIME_ONLY` type, only time of the epoch time is used. For example, you can set epoch time to `3 * 60 * 60 * 1000` to represent 3am.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageDateTimePicker',
    description: 'The widget that lets users to specify a date and time.',
  },
)

export type AppsDynamiteStorageDateTimePicker = Static<
  typeof AppsDynamiteStorageDateTimePickerSchema
>

export const AppsDynamiteStorageDecoratedTextSwitchControlSchema = Type.Object(
  {
    controlType: Type.Optional(
      Type.Union([Type.Literal('SWITCH'), Type.Literal('CHECKBOX'), Type.Literal('CHECK_BOX')], {
        description: 'The control type, either switch or checkbox.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: "The name of the switch widget that's used in formInput." }),
    ),
    onChangeAction: Type.Optional(AppsDynamiteStorageActionSchema),
    selected: Type.Optional(Type.Boolean({ description: 'If the switch is selected.' })),
    value: Type.Optional(
      Type.String({ description: 'The value is what is passed back in the callback.' }),
    ),
  },
  { ref: 'AppsDynamiteStorageDecoratedTextSwitchControl' },
)

export type AppsDynamiteStorageDecoratedTextSwitchControl = Static<
  typeof AppsDynamiteStorageDecoratedTextSwitchControlSchema
>

export const AppsDynamiteStorageDecoratedTextSchema = Type.Object(
  {
    bottomLabel: Type.Optional(
      Type.String({ description: 'The formatted text label that shows below the main text.' }),
    ),
    button: Type.Optional(AppsDynamiteStorageButtonSchema),
    endIcon: Type.Optional(AppsDynamiteStorageIconSchema),
    icon: Type.Optional(AppsDynamiteStorageIconSchema),
    onClick: Type.Optional(AppsDynamiteStorageOnClickSchema),
    startIcon: Type.Optional(AppsDynamiteStorageIconSchema),
    switchControl: Type.Optional(AppsDynamiteStorageDecoratedTextSwitchControlSchema),
    text: Type.Optional(
      Type.String({
        description: 'Required. The main widget formatted text. See Text formatting for details.',
      }),
    ),
    topLabel: Type.Optional(
      Type.String({ description: 'The formatted text label that shows above the main text.' }),
    ),
    wrapText: Type.Optional(
      Type.Boolean({
        description:
          'The wrap text setting. If `true`, the text is wrapped and displayed in multiline. Otherwise, the text is truncated.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageDecoratedText',
    description:
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget or a button after the text.',
  },
)

export type AppsDynamiteStorageDecoratedText = Static<typeof AppsDynamiteStorageDecoratedTextSchema>

export const AppsDynamiteStorageImageSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({ description: 'The alternative text of this image, used for accessibility.' }),
    ),
    imageUrl: Type.Optional(Type.String({ description: 'An image URL.' })),
    onClick: Type.Optional(AppsDynamiteStorageOnClickSchema),
  },
  {
    ref: 'AppsDynamiteStorageImage',
    description: 'An image that is specified by a URL and can have an onClick action.',
  },
)

export type AppsDynamiteStorageImage = Static<typeof AppsDynamiteStorageImageSchema>

export const AppsDynamiteStorageSelectionInputSelectionItemSchema = Type.Object(
  {
    selected: Type.Optional(
      Type.Boolean({
        description:
          'If more than one item is selected for `RADIO_BUTTON` and `DROPDOWN`, the first selected item is treated as selected and the ones after are ignored.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The text to be displayed.' })),
    value: Type.Optional(
      Type.String({
        description:
          'The value associated with this item. The client should use this as a form input value.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageSelectionInputSelectionItem',
    description:
      'The item in the switch control. A radio button, at most one of the items is selected.',
  },
)

export type AppsDynamiteStorageSelectionInputSelectionItem = Static<
  typeof AppsDynamiteStorageSelectionInputSelectionItemSchema
>

export const AppsDynamiteStorageSelectionInputSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(AppsDynamiteStorageSelectionInputSelectionItemSchema)),
    label: Type.Optional(
      Type.String({ description: 'The label displayed ahead of the switch control.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the text input which is used in formInput.' }),
    ),
    onChangeAction: Type.Optional(AppsDynamiteStorageActionSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('CHECK_BOX'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SWITCH'),
        Type.Literal('DROPDOWN'),
        Type.Literal('MULTI_SELECT'),
      ]),
    ),
  },
  {
    ref: 'AppsDynamiteStorageSelectionInput',
    description:
      'A widget that creates a UI item (for example, a drop-down list) with options for users to select.',
  },
)

export type AppsDynamiteStorageSelectionInput = Static<
  typeof AppsDynamiteStorageSelectionInputSchema
>

export const AppsDynamiteStorageSuggestionsSuggestionItemSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  {
    ref: 'AppsDynamiteStorageSuggestionsSuggestionItem',
    description: 'A suggestion item. Only supports text for now.',
  },
)

export type AppsDynamiteStorageSuggestionsSuggestionItem = Static<
  typeof AppsDynamiteStorageSuggestionsSuggestionItemSchema
>

export const AppsDynamiteStorageSuggestionsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(AppsDynamiteStorageSuggestionsSuggestionItemSchema, {
        description: 'A list of suggestions items which will be used in are used in autocomplete.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageSuggestions',
    description:
      'A container wrapping elements necessary for showing suggestion items used in text input autocomplete.',
  },
)

export type AppsDynamiteStorageSuggestions = Static<typeof AppsDynamiteStorageSuggestionsSchema>

export const AppsDynamiteStorageTextInputSchema = Type.Object(
  {
    autoCompleteAction: Type.Optional(AppsDynamiteStorageActionSchema),
    hintText: Type.Optional(Type.String({ description: 'The hint text.' })),
    initialSuggestions: Type.Optional(AppsDynamiteStorageSuggestionsSchema),
    label: Type.Optional(
      Type.String({ description: 'At least one of label and hintText must be specified.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the text input which is used in formInput.' }),
    ),
    onChangeAction: Type.Optional(AppsDynamiteStorageActionSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('SINGLE_LINE'), Type.Literal('MULTIPLE_LINE')], {
        description: 'The style of the text, for example, a single line or multiple lines.',
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The default value when there is no input from the user.' }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageTextInput',
    description:
      'A text input is a UI item where users can input text. A text input can also have an onChange action and suggestions.',
  },
)

export type AppsDynamiteStorageTextInput = Static<typeof AppsDynamiteStorageTextInputSchema>

export const AppsDynamiteStorageTextParagraphSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: "The text that's shown in the widget." })) },
  {
    ref: 'AppsDynamiteStorageTextParagraph',
    description:
      'A paragraph of text that supports formatting. See [Text formatting](workspace/add-ons/concepts/widgets#text_formatting") for details.',
  },
)

export type AppsDynamiteStorageTextParagraph = Static<typeof AppsDynamiteStorageTextParagraphSchema>

export const AppsDynamiteStorageColumnsColumnWidgetsSchema = Type.Object(
  {
    buttonList: Type.Optional(AppsDynamiteStorageButtonListSchema),
    dateTimePicker: Type.Optional(AppsDynamiteStorageDateTimePickerSchema),
    decoratedText: Type.Optional(AppsDynamiteStorageDecoratedTextSchema),
    image: Type.Optional(AppsDynamiteStorageImageSchema),
    selectionInput: Type.Optional(AppsDynamiteStorageSelectionInputSchema),
    textInput: Type.Optional(AppsDynamiteStorageTextInputSchema),
    textParagraph: Type.Optional(AppsDynamiteStorageTextParagraphSchema),
  },
  {
    ref: 'AppsDynamiteStorageColumnsColumnWidgets',
    description: 'LINT.IfChange The `column` widget can contain these widgets.',
  },
)

export type AppsDynamiteStorageColumnsColumnWidgets = Static<
  typeof AppsDynamiteStorageColumnsColumnWidgetsSchema
>

export const AppsDynamiteStorageColumnsColumnSchema = Type.Object(
  {
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        { description: 'The horizontal alignment of the column.' },
      ),
    ),
    horizontalSizeStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_SIZE_STYLE_UNSPECIFIED'),
          Type.Literal('FILL_AVAILABLE_SPACE'),
          Type.Literal('FILL_MINIMUM_SPACE'),
        ],
        { description: 'Specifies how the column content is sized horizontally.' },
      ),
    ),
    verticalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERTICAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('CENTER'),
          Type.Literal('TOP'),
          Type.Literal('BOTTOM'),
        ],
        { description: 'The vertical alignment of the column.' },
      ),
    ),
    widgets: Type.Optional(
      Type.Array(AppsDynamiteStorageColumnsColumnWidgetsSchema, {
        description:
          'LINT.ThenChange(//depot/google3/google/apps/card/v1/card.proto) Array of widgets included in the column.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageColumnsColumn',
    description: 'Represents a Column that consists of widgets stacked vertically.',
  },
)

export type AppsDynamiteStorageColumnsColumn = Static<typeof AppsDynamiteStorageColumnsColumnSchema>

export const AppsDynamiteStorageColumnsSchema = Type.Object(
  {
    columnItems: Type.Optional(
      Type.Array(AppsDynamiteStorageColumnsColumnSchema, {
        description: 'Each card supports up to 2 columns.',
      }),
    ),
    wrapStyle: Type.Optional(
      Type.Union(
        [Type.Literal('WRAP_STYLE_UNSPECIFIED'), Type.Literal('NOWRAP'), Type.Literal('WRAP')],
        { description: 'Controls how the column resizes based on screen width.' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteStorageColumns',
    description: 'Represents a Columns widget that displays a single row of columns.',
  },
)

export type AppsDynamiteStorageColumns = Static<typeof AppsDynamiteStorageColumnsSchema>

export const AppsDynamiteStorageDividerSchema = Type.Object(
  {},
  { ref: 'AppsDynamiteStorageDivider', description: 'A divider that appears in between widgets.' },
)

export type AppsDynamiteStorageDivider = Static<typeof AppsDynamiteStorageDividerSchema>

export const AppsDynamiteStorageImageCropStyleSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({
        description: 'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMAGE_CROP_TYPE_UNSPECIFIED'),
          Type.Literal('SQUARE'),
          Type.Literal('CIRCLE'),
          Type.Literal('RECTANGLE_CUSTOM'),
          Type.Literal('RECTANGLE_4_3'),
        ],
        { description: 'The crop type.' },
      ),
    ),
  },
  {
    ref: 'AppsDynamiteStorageImageCropStyle',
    description: 'Represents the crop style applied to an image.',
  },
)

export type AppsDynamiteStorageImageCropStyle = Static<
  typeof AppsDynamiteStorageImageCropStyleSchema
>

export const AppsDynamiteStorageImageComponentSchema = Type.Object(
  {
    altText: Type.Optional(Type.String({ description: 'The accessibility label for the image.' })),
    borderStyle: Type.Optional(AppsDynamiteStorageBorderStyleSchema),
    cropStyle: Type.Optional(AppsDynamiteStorageImageCropStyleSchema),
    imageUri: Type.Optional(Type.String({ description: 'The image URL.' })),
  },
  { ref: 'AppsDynamiteStorageImageComponent' },
)

export type AppsDynamiteStorageImageComponent = Static<
  typeof AppsDynamiteStorageImageComponentSchema
>

export const AppsDynamiteStorageGridGridItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent Grid's onClick callback parameters.",
      }),
    ),
    image: Type.Optional(AppsDynamiteStorageImageComponentSchema),
    layout: Type.Optional(
      Type.Union(
        [
          Type.Literal('GRID_ITEM_LAYOUT_UNSPECIFIED'),
          Type.Literal('TEXT_BELOW'),
          Type.Literal('TEXT_ABOVE'),
        ],
        { description: 'The layout to use for the grid item.' },
      ),
    ),
    subtitle: Type.Optional(Type.String({ description: "The grid item's subtitle." })),
    textAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        { description: "The horizontal alignment of the grid item's text." },
      ),
    ),
    title: Type.Optional(Type.String({ description: "The grid item's title." })),
  },
  {
    ref: 'AppsDynamiteStorageGridGridItem',
    description: 'Represents a single item in the grid layout.',
  },
)

export type AppsDynamiteStorageGridGridItem = Static<typeof AppsDynamiteStorageGridGridItemSchema>

export const AppsDynamiteStorageGridSchema = Type.Object(
  {
    borderStyle: Type.Optional(AppsDynamiteStorageBorderStyleSchema),
    columnCount: Type.Optional(
      Type.Integer({
        description:
          "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      }),
    ),
    items: Type.Optional(
      Type.Array(AppsDynamiteStorageGridGridItemSchema, {
        description: 'The items to display in the grid.',
      }),
    ),
    onClick: Type.Optional(AppsDynamiteStorageOnClickSchema),
    title: Type.Optional(
      Type.String({ description: 'The text that displays in the grid header.' }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageGrid',
    description: 'Represents a Grid widget that displays items in a configurable grid layout.',
  },
)

export type AppsDynamiteStorageGrid = Static<typeof AppsDynamiteStorageGridSchema>

export const AppsDynamiteStorageWidgetSchema = Type.Object(
  {
    buttonList: Type.Optional(AppsDynamiteStorageButtonListSchema),
    columns: Type.Optional(AppsDynamiteStorageColumnsSchema),
    dateTimePicker: Type.Optional(AppsDynamiteStorageDateTimePickerSchema),
    decoratedText: Type.Optional(AppsDynamiteStorageDecoratedTextSchema),
    divider: Type.Optional(AppsDynamiteStorageDividerSchema),
    grid: Type.Optional(AppsDynamiteStorageGridSchema),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        { description: 'The horizontal alignment of this widget.' },
      ),
    ),
    image: Type.Optional(AppsDynamiteStorageImageSchema),
    selectionInput: Type.Optional(AppsDynamiteStorageSelectionInputSchema),
    textInput: Type.Optional(AppsDynamiteStorageTextInputSchema),
    textParagraph: Type.Optional(AppsDynamiteStorageTextParagraphSchema),
  },
  {
    ref: 'AppsDynamiteStorageWidget',
    description: 'A widget is a UI element that presents texts, images, etc.',
  },
)

export type AppsDynamiteStorageWidget = Static<typeof AppsDynamiteStorageWidgetSchema>

export const AppsDynamiteStorageCardSectionSchema = Type.Object(
  {
    collapsible: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this section is collapsible. If a section is collapsible, the description must be given.',
      }),
    ),
    header: Type.Optional(
      Type.String({ description: 'The header of the section. Formatted text is supported.' }),
    ),
    uncollapsibleWidgetsCount: Type.Optional(
      Type.Integer({
        description:
          'The number of uncollapsible widgets. For example, when a section contains five widgets and the `numUncollapsibleWidget` is set to `2`, the first two widgets are always shown and the last three are collapsed as default. The `numUncollapsibleWidget` is taken into account only when collapsible is set to `true`.',
      }),
    ),
    widgets: Type.Optional(
      Type.Array(AppsDynamiteStorageWidgetSchema, {
        description: 'A section must contain at least 1 widget.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageCardSection',
    description:
      'A section contains a collection of widgets that are rendered vertically in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties, for example, float.',
  },
)

export type AppsDynamiteStorageCardSection = Static<typeof AppsDynamiteStorageCardSectionSchema>

export const AppsDynamiteStorageCardSchema = Type.Object(
  {
    cardActions: Type.Optional(
      Type.Array(AppsDynamiteStorageCardCardActionSchema, {
        description:
          'The actions of this card. They are added to a card\'s generated toolbar menu. For example, the following JSON constructs a card action menu with Settings and Send Feedback options: ``` "card_actions": [ { "actionLabel": "Setting", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      }),
    ),
    header: Type.Optional(AppsDynamiteStorageCardCardHeaderSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the card, which is used as a identifier for the card in card navigation.',
      }),
    ),
    sections: Type.Optional(
      Type.Array(AppsDynamiteStorageCardSectionSchema, {
        description: 'Sections are separated by a line divider.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteStorageCard',
    description:
      'A card is a UI element that can contain UI widgets such as text and images. For more information, see Cards . For example, the following JSON creates a card that has a header with the name, position, icons, and link for a contact, followed by a section with contact information like email and phone number. ``` { "header": { "title": "Heba Salam", "subtitle": "Software Engineer", "imageStyle": "ImageStyle.AVATAR", "imageUrl": "https://example.com/heba_salam.png", "imageAltText": "Avatar for Heba Salam" }, "sections" : [ { "header": "Contact Info", "widgets": [ { "decorated_text": { "icon": { "knownIcon": "EMAIL" }, "content": "heba.salam@example.com" } }, { "decoratedText": { "icon": { "knownIcon": "PERSON" }, "content": "Online" } }, { "decoratedText": { "icon": { "knownIcon": "PHONE" }, "content": "+1 (555) 555-1234" } }, { "buttons": [ { "textButton": { "text": "Share", }, "onClick": { "openLink": { "url": "https://example.com/share" } } }, { "textButton": { "text": "Edit", }, "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT" } ], "loadIndicator": "LoadIndicator.SPINNER" } } } ] } ], "collapsible": true, "uncollapsibleWidgetsCount": 3 } ], "cardActions": [ { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ], "name": "contact-card-K3wB6arF2H9L" } ```',
  },
)

export type AppsDynamiteStorageCard = Static<typeof AppsDynamiteStorageCardSchema>

export const AppsDynamiteV1ApiCompatV1ActionConfirmSchema = Type.Object(
  {
    dismiss_text: Type.Optional(Type.String({ description: '"Cancel" button label.' })),
    ok_text: Type.Optional(Type.String({ description: '"OK" button label.' })),
    text: Type.Optional(Type.String({ description: 'Confirmation dialog body text.' })),
    title: Type.Optional(Type.String({ description: 'Confirmation dialog title.' })),
  },
  { ref: 'AppsDynamiteV1ApiCompatV1ActionConfirm', description: 'Confirmation dialog config.' },
)

export type AppsDynamiteV1ApiCompatV1ActionConfirm = Static<
  typeof AppsDynamiteV1ApiCompatV1ActionConfirmSchema
>

export const AppsDynamiteV1ApiCompatV1ActionSchema = Type.Object(
  {
    confirm: Type.Optional(AppsDynamiteV1ApiCompatV1ActionConfirmSchema),
    name: Type.Optional(Type.String({ description: 'Unique identifier for this action.' })),
    style: Type.Optional(
      Type.String({ description: 'Button style ("default", "primary", or "danger").' }),
    ),
    text: Type.Optional(Type.String({ description: 'User-facing label for the action.' })),
    type: Type.Optional(Type.String({ description: 'Action type - currently only "button".' })),
    value: Type.Optional(
      Type.String({
        description: 'Payload for this action. Will be sent to the action handler along with name.',
      }),
    ),
  },
  {
    ref: 'AppsDynamiteV1ApiCompatV1Action',
    description:
      'Interactive objects inside a message. Documentation: - https://api.slack.com/docs/message-buttons',
  },
)

export type AppsDynamiteV1ApiCompatV1Action = Static<typeof AppsDynamiteV1ApiCompatV1ActionSchema>

export const AppsDynamiteV1ApiCompatV1FieldSchema = Type.Object(
  {
    short: Type.Optional(
      Type.Boolean({
        description: 'Whether the field can be shown side-by-side with another field.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The heading text, shown in bold.' })),
    value: Type.Optional(Type.String({ description: 'The text value of the field.' })),
  },
  {
    ref: 'AppsDynamiteV1ApiCompatV1Field',
    description:
      'A column of text in an attachment. Documentation: - https://api.slack.com/docs/message-attachments',
  },
)

export type AppsDynamiteV1ApiCompatV1Field = Static<typeof AppsDynamiteV1ApiCompatV1FieldSchema>

export const AppsDynamiteV1ApiCompatV1AttachmentSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(AppsDynamiteV1ApiCompatV1ActionSchema, {
        description: 'Array of actions (currently only buttons).',
      }),
    ),
    attachment_type: Type.Optional(
      Type.String({
        description:
          'Undocumented - used in interactive button examples. The only valid value appears to be "default".',
      }),
    ),
    author_icon: Type.Optional(Type.String({ description: 'Avatar URL for the user.' })),
    author_link: Type.Optional(
      Type.String({ description: 'URL that the user name should link to.' }),
    ),
    author_name: Type.Optional(
      Type.String({ description: 'User name to display as the author of the message.' }),
    ),
    callback_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the collection of buttons within this attachment. Will be sent back to the action handler URL when a button is clicked.',
      }),
    ),
    color: Type.Optional(
      Type.String({ description: 'A color "bar" to display to the left of the attachment.' }),
    ),
    fallback: Type.Optional(
      Type.String({
        description: "Fallback plain-text string for clients that don't support attachments.",
      }),
    ),
    fields: Type.Optional(
      Type.Array(AppsDynamiteV1ApiCompatV1FieldSchema, {
        description: 'Columns of text inside the attachment body.',
      }),
    ),
    footer: Type.Optional(
      Type.String({ description: 'A string displayed at the bottom of the attachment.' }),
    ),
    footer_icon: Type.Optional(
      Type.String({ description: 'Avatar URL displayed to the left of the footer.' }),
    ),
    image_url: Type.Optional(
      Type.String({ description: 'URL of an image to display in an image chip.' }),
    ),
    mrkdwn_in: Type.Optional(
      Type.Array(Type.String(), { description: 'List of fields to apply formatting to.' }),
    ),
    pretext: Type.Optional(Type.String({ description: 'A string to show above the attachment.' })),
    text: Type.Optional(Type.String({ description: 'Main text.' })),
    thumb_url: Type.Optional(
      Type.String({
        description: 'URL of a thumbnail image to display to the right of the attachment body.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title string of this attachment.' })),
    title_link: Type.Optional(
      Type.String({ description: 'URL that the title string should link to.' }),
    ),
    ts: Type.Optional(Type.Integer({ description: 'UNIX timestamp of the attachment.' })),
  },
  {
    ref: 'AppsDynamiteV1ApiCompatV1Attachment',
    description:
      'Richly formatted attachments. Documentation: - https://api.slack.com/docs/message-attachments',
  },
)

export type AppsDynamiteV1ApiCompatV1Attachment = Static<
  typeof AppsDynamiteV1ApiCompatV1AttachmentSchema
>

export const GoogleChatV1WidgetMarkupFormActionActionParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The name of the parameter for the action script.' }),
    ),
    value: Type.Optional(Type.String({ description: 'The value of the parameter.' })),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupFormActionActionParameter',
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  },
)

export type GoogleChatV1WidgetMarkupFormActionActionParameter = Static<
  typeof GoogleChatV1WidgetMarkupFormActionActionParameterSchema
>

export const GoogleChatV1WidgetMarkupFormActionSchema = Type.Object(
  {
    actionMethodName: Type.Optional(
      Type.String({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. The same method name can be used for several elements that trigger a common behavior if desired.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleChatV1WidgetMarkupFormActionActionParameterSchema, {
        description: 'List of action parameters.',
      }),
    ),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupFormAction',
    description:
      'A form action describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  },
)

export type GoogleChatV1WidgetMarkupFormAction = Static<
  typeof GoogleChatV1WidgetMarkupFormActionSchema
>

export const GoogleChatV1WidgetMarkupOpenLinkSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The URL to open.' })) },
  { ref: 'GoogleChatV1WidgetMarkupOpenLink', description: 'A link that opens a new window.' },
)

export type GoogleChatV1WidgetMarkupOpenLink = Static<typeof GoogleChatV1WidgetMarkupOpenLinkSchema>

export const GoogleChatV1WidgetMarkupOnClickSchema = Type.Object(
  {
    action: Type.Optional(GoogleChatV1WidgetMarkupFormActionSchema),
    openLink: Type.Optional(GoogleChatV1WidgetMarkupOpenLinkSchema),
  },
  { ref: 'GoogleChatV1WidgetMarkupOnClick', description: 'An onclick action (e.g. open a link).' },
)

export type GoogleChatV1WidgetMarkupOnClick = Static<typeof GoogleChatV1WidgetMarkupOnClickSchema>

export const GoogleChatV1ContextualAddOnMarkupCardCardActionSchema = Type.Object(
  {
    actionLabel: Type.Optional(
      Type.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: Type.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  {
    ref: 'GoogleChatV1ContextualAddOnMarkupCardCardAction',
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  },
)

export type GoogleChatV1ContextualAddOnMarkupCardCardAction = Static<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardActionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema = Type.Object(
  {
    imageStyle: Type.Optional(
      Type.Union(
        [Type.Literal('IMAGE_STYLE_UNSPECIFIED'), Type.Literal('IMAGE'), Type.Literal('AVATAR')],
        { description: "The image's type (e.g. square border or circular border)." },
      ),
    ),
    imageUrl: Type.Optional(
      Type.String({ description: 'The URL of the image in the card header.' }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the card header.' })),
    title: Type.Optional(
      Type.String({
        description:
          'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines.',
      }),
    ),
  },
  { ref: 'GoogleChatV1ContextualAddOnMarkupCardCardHeader' },
)

export type GoogleChatV1ContextualAddOnMarkupCardCardHeader = Static<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema
>

export const GoogleChatV1WidgetMarkupImageButtonSchema = Type.Object(
  {
    icon: Type.Optional(
      Type.Union(
        [
          Type.Literal('ICON_UNSPECIFIED'),
          Type.Literal('AIRPLANE'),
          Type.Literal('BOOKMARK'),
          Type.Literal('BUS'),
          Type.Literal('CAR'),
          Type.Literal('CLOCK'),
          Type.Literal('CONFIRMATION_NUMBER_ICON'),
          Type.Literal('DOLLAR'),
          Type.Literal('DESCRIPTION'),
          Type.Literal('EMAIL'),
          Type.Literal('EVENT_PERFORMER'),
          Type.Literal('EVENT_SEAT'),
          Type.Literal('FLIGHT_ARRIVAL'),
          Type.Literal('FLIGHT_DEPARTURE'),
          Type.Literal('HOTEL'),
          Type.Literal('HOTEL_ROOM_TYPE'),
          Type.Literal('INVITE'),
          Type.Literal('MAP_PIN'),
          Type.Literal('MEMBERSHIP'),
          Type.Literal('MULTIPLE_PEOPLE'),
          Type.Literal('OFFER'),
          Type.Literal('PERSON'),
          Type.Literal('PHONE'),
          Type.Literal('RESTAURANT_ICON'),
          Type.Literal('SHOPPING_CART'),
          Type.Literal('STAR'),
          Type.Literal('STORE'),
          Type.Literal('TICKET'),
          Type.Literal('TRAIN'),
          Type.Literal('VIDEO_CAMERA'),
          Type.Literal('VIDEO_PLAY'),
        ],
        {
          description:
            'The icon specified by an enum that indices to an icon provided by Chat API.',
        },
      ),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The icon specified by a URL.' })),
    name: Type.Optional(
      Type.String({
        description:
          "The name of this image_button which will be used for accessibility. Default value will be provided if developers don't specify.",
      }),
    ),
    onClick: Type.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupImageButton',
    description: 'An image button with an onclick action.',
  },
)

export type GoogleChatV1WidgetMarkupImageButton = Static<
  typeof GoogleChatV1WidgetMarkupImageButtonSchema
>

export const GoogleChatV1WidgetMarkupTextButtonSchema = Type.Object(
  {
    onClick: Type.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
    text: Type.Optional(Type.String({ description: 'The text of the button.' })),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupTextButton',
    description: 'A button with text and onclick action.',
  },
)

export type GoogleChatV1WidgetMarkupTextButton = Static<
  typeof GoogleChatV1WidgetMarkupTextButtonSchema
>

export const GoogleChatV1WidgetMarkupButtonSchema = Type.Object(
  {
    imageButton: Type.Optional(GoogleChatV1WidgetMarkupImageButtonSchema),
    textButton: Type.Optional(GoogleChatV1WidgetMarkupTextButtonSchema),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupButton',
    description: 'A button. Can be a text button or an image button.',
  },
)

export type GoogleChatV1WidgetMarkupButton = Static<typeof GoogleChatV1WidgetMarkupButtonSchema>

export const GoogleChatV1WidgetMarkupImageSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({
        description:
          "The aspect ratio of this image (width/height). This field allows clients to reserve the right height for the image while waiting for it to load. It's not meant to override the native aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      }),
    ),
    imageUrl: Type.Optional(Type.String({ description: 'The URL of the image.' })),
    onClick: Type.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupImage',
    description: 'An image that is specified by a URL and can have an onclick action.',
  },
)

export type GoogleChatV1WidgetMarkupImage = Static<typeof GoogleChatV1WidgetMarkupImageSchema>

export const GoogleChatV1WidgetMarkupKeyValueSchema = Type.Object(
  {
    bottomLabel: Type.Optional(
      Type.String({ description: 'The text of the bottom label. Formatted text supported.' }),
    ),
    button: Type.Optional(GoogleChatV1WidgetMarkupButtonSchema),
    content: Type.Optional(
      Type.String({
        description: 'The text of the content. Formatted text supported and always required.',
      }),
    ),
    contentMultiline: Type.Optional(
      Type.Boolean({ description: 'If the content should be multiline.' }),
    ),
    icon: Type.Optional(
      Type.Union(
        [
          Type.Literal('ICON_UNSPECIFIED'),
          Type.Literal('AIRPLANE'),
          Type.Literal('BOOKMARK'),
          Type.Literal('BUS'),
          Type.Literal('CAR'),
          Type.Literal('CLOCK'),
          Type.Literal('CONFIRMATION_NUMBER_ICON'),
          Type.Literal('DOLLAR'),
          Type.Literal('DESCRIPTION'),
          Type.Literal('EMAIL'),
          Type.Literal('EVENT_PERFORMER'),
          Type.Literal('EVENT_SEAT'),
          Type.Literal('FLIGHT_ARRIVAL'),
          Type.Literal('FLIGHT_DEPARTURE'),
          Type.Literal('HOTEL'),
          Type.Literal('HOTEL_ROOM_TYPE'),
          Type.Literal('INVITE'),
          Type.Literal('MAP_PIN'),
          Type.Literal('MEMBERSHIP'),
          Type.Literal('MULTIPLE_PEOPLE'),
          Type.Literal('OFFER'),
          Type.Literal('PERSON'),
          Type.Literal('PHONE'),
          Type.Literal('RESTAURANT_ICON'),
          Type.Literal('SHOPPING_CART'),
          Type.Literal('STAR'),
          Type.Literal('STORE'),
          Type.Literal('TICKET'),
          Type.Literal('TRAIN'),
          Type.Literal('VIDEO_CAMERA'),
          Type.Literal('VIDEO_PLAY'),
        ],
        {
          description:
            'An enum value that will be replaced by the Chat API with the corresponding icon image.',
        },
      ),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The icon specified by a URL.' })),
    onClick: Type.Optional(GoogleChatV1WidgetMarkupOnClickSchema),
    topLabel: Type.Optional(
      Type.String({ description: 'The text of the top label. Formatted text supported.' }),
    ),
  },
  {
    ref: 'GoogleChatV1WidgetMarkupKeyValue',
    description:
      'A UI element contains a key (label) and a value (content). And this element may also contain some actions such as onclick button.',
  },
)

export type GoogleChatV1WidgetMarkupKeyValue = Static<typeof GoogleChatV1WidgetMarkupKeyValueSchema>

export const GoogleChatV1WidgetMarkupTextParagraphSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  {
    ref: 'GoogleChatV1WidgetMarkupTextParagraph',
    description: 'A paragraph of text. Formatted text supported.',
  },
)

export type GoogleChatV1WidgetMarkupTextParagraph = Static<
  typeof GoogleChatV1WidgetMarkupTextParagraphSchema
>

export const GoogleChatV1WidgetMarkupSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(GoogleChatV1WidgetMarkupButtonSchema, {
        description:
          'A list of buttons. Buttons is also oneof data and only one of these fields should be set.',
      }),
    ),
    image: Type.Optional(GoogleChatV1WidgetMarkupImageSchema),
    keyValue: Type.Optional(GoogleChatV1WidgetMarkupKeyValueSchema),
    textParagraph: Type.Optional(GoogleChatV1WidgetMarkupTextParagraphSchema),
  },
  {
    ref: 'GoogleChatV1WidgetMarkup',
    description: 'A widget is a UI element that presents texts, images, etc.',
  },
)

export type GoogleChatV1WidgetMarkup = Static<typeof GoogleChatV1WidgetMarkupSchema>

export const GoogleChatV1ContextualAddOnMarkupCardSectionSchema = Type.Object(
  {
    header: Type.Optional(
      Type.String({ description: 'The header of the section, text formatted supported.' }),
    ),
    widgets: Type.Optional(
      Type.Array(GoogleChatV1WidgetMarkupSchema, {
        description: 'A section must contain at least 1 widget.',
      }),
    ),
  },
  {
    ref: 'GoogleChatV1ContextualAddOnMarkupCardSection',
    description:
      'A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  },
)

export type GoogleChatV1ContextualAddOnMarkupCardSection = Static<
  typeof GoogleChatV1ContextualAddOnMarkupCardSectionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardSchema = Type.Object(
  {
    cardActions: Type.Optional(
      Type.Array(GoogleChatV1ContextualAddOnMarkupCardCardActionSchema, {
        description: 'The actions of this card.',
      }),
    ),
    header: Type.Optional(GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema),
    name: Type.Optional(Type.String({ description: 'Name of the card.' })),
    sections: Type.Optional(
      Type.Array(GoogleChatV1ContextualAddOnMarkupCardSectionSchema, {
        description: 'Sections are separated by a line divider.',
      }),
    ),
  },
  {
    ref: 'GoogleChatV1ContextualAddOnMarkupCard',
    description: 'A card is a UI element that can contain UI widgets such as texts, images.',
  },
)

export type GoogleChatV1ContextualAddOnMarkupCard = Static<
  typeof GoogleChatV1ContextualAddOnMarkupCardSchema
>

export const GoogleChatV1ContextualAddOnMarkupSchema = Type.Object(
  {
    cards: Type.Optional(
      Type.Array(GoogleChatV1ContextualAddOnMarkupCardSchema, {
        description: 'A list of cards. A card must contain a header and at least 1 section.',
      }),
    ),
  },
  {
    ref: 'GoogleChatV1ContextualAddOnMarkup',
    description: 'The markup for developers to specify the contents of a contextual AddOn.',
  },
)

export type GoogleChatV1ContextualAddOnMarkup = Static<
  typeof GoogleChatV1ContextualAddOnMarkupSchema
>

export const FormActionSchema = Type.Object(
  {
    actionMethodName: Type.Optional(
      Type.String({
        description:
          "Apps script function that should be invoked in the developer's apps script when the containing element is clicked/activated.",
      }),
    ),
    loadIndicator: Type.Optional(Type.Union([Type.Literal('SPINNER'), Type.Literal('NONE')])),
    parameters: Type.Optional(Type.Array(ActionParameterSchema)),
    persistValues: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether form values persist after the action. When false, the Apps Script is responsible for persisting values, by setting any form field values using the formInputs in the event. Disabling this behavior can be used if the add-on needs the ability to clear form fields, for example, as with persistent values, there is no means for clearing existing values. When disabling persistent values, it is strongly recommended that the add-on use LoadIndicator.SPINNER for all events, as this locks the UI to ensure no changes are made by the user while the action is being processed. When using LoadIndicator.NONE for any of the actions, persistent values are recommended, as it ensures that any changes made by the user after form / on change actions are sent to the server are not overwritten by the response. Persistent values disabled by default. While we recommend persistent values be used in the typical use case, we do not enable by default, as doing so would change the current behavior of existing add-ons in prod.',
      }),
    ),
  },
  { ref: 'FormAction' },
)

export type FormAction = Static<typeof FormActionSchema>

export const OpenLinkSchema = Type.Object(
  {
    loadIndicator: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('SPINNER')], {
        description: 'Next available ID: 5',
      }),
    ),
    onClose: Type.Optional(Type.Union([Type.Literal('NOTHING'), Type.Literal('RELOAD_ADD_ON')])),
    openAs: Type.Optional(Type.Union([Type.Literal('FULL_SIZE'), Type.Literal('OVERLAY')])),
    url: Type.Optional(Type.String()),
  },
  { ref: 'OpenLink' },
)

export type OpenLink = Static<typeof OpenLinkSchema>

export const OnClickSchema = Type.Object(
  {
    action: Type.Optional(FormActionSchema),
    link: Type.Optional(
      Type.String({
        description:
          'This can be used as a short form for OpenLink with the default OpenAs and OnClose. It may be undeprecated if this proves to be handy for developers.',
      }),
    ),
    openLink: Type.Optional(OpenLinkSchema),
    openLinkAction: Type.Optional(FormActionSchema),
  },
  { ref: 'OnClick' },
)

export type OnClick = Static<typeof OnClickSchema>

export const CardActionSchema = Type.Object(
  {
    actionLabel: Type.Optional(
      Type.String({ description: 'The label used to be displayed in the action menu item.' }),
    ),
    onClick: Type.Optional(OnClickSchema),
  },
  {
    ref: 'CardAction',
    description:
      'When an AddOn Card is shown in detailed view, a card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser.',
  },
)

export type CardAction = Static<typeof CardActionSchema>

export const ImageButtonSchema = Type.Object(
  {
    icon: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('AIRPLANE'),
        Type.Literal('BOOKMARK'),
        Type.Literal('BUS'),
        Type.Literal('CAR'),
        Type.Literal('CLOCK'),
        Type.Literal('CONFIRMATION_NUMBER_ICON'),
        Type.Literal('DOLLAR'),
        Type.Literal('DESCRIPTION'),
        Type.Literal('EDIT'),
        Type.Literal('EDIT_NOTE'),
        Type.Literal('EMAIL'),
        Type.Literal('EVENT_PERFORMER'),
        Type.Literal('EVENT_SEAT'),
        Type.Literal('FLIGHT_ARRIVAL'),
        Type.Literal('FLIGHT_DEPARTURE'),
        Type.Literal('HOTEL'),
        Type.Literal('HOTEL_ROOM_TYPE'),
        Type.Literal('INVITE'),
        Type.Literal('MAP_PIN'),
        Type.Literal('MEMBERSHIP'),
        Type.Literal('MULTIPLE_PEOPLE'),
        Type.Literal('OFFER'),
        Type.Literal('OPEN_IN_NEW'),
        Type.Literal('PERSON'),
        Type.Literal('PHONE'),
        Type.Literal('RESTAURANT_ICON'),
        Type.Literal('SHOPPING_CART'),
        Type.Literal('STAR'),
        Type.Literal('STORE'),
        Type.Literal('TICKET'),
        Type.Literal('TRAIN'),
        Type.Literal('VIDEO_CAMERA'),
        Type.Literal('VIDEO_PLAY'),
      ]),
    ),
    iconUrl: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    onClick: Type.Optional(OnClickSchema),
  },
  { ref: 'ImageButton' },
)

export type ImageButton = Static<typeof ImageButtonSchema>

export const TextButtonSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description: 'The alternative text used for accessibility Next field number: 7.',
      }),
    ),
    backgroundColor: Type.Optional(
      Type.String({
        description:
          "Optional color of the button's background in RAISE mode. The default is the secondary color from addon's manifest.",
      }),
    ),
    disabled: Type.Optional(Type.Boolean()),
    onClick: Type.Optional(OnClickSchema),
    style: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('TEXT'), Type.Literal('FILLED')]),
    ),
    text: Type.Optional(Type.String({ description: 'Text color can be set via HTML markup.' })),
  },
  { ref: 'TextButton' },
)

export type TextButton = Static<typeof TextButtonSchema>

export const ButtonSchema = Type.Object(
  { imageButton: Type.Optional(ImageButtonSchema), textButton: Type.Optional(TextButtonSchema) },
  { ref: 'Button' },
)

export type Button = Static<typeof ButtonSchema>

export const FixedFooterSchema = Type.Object(
  {
    buttons: Type.Optional(Type.Array(ButtonSchema)),
    primaryButton: Type.Optional(TextButtonSchema),
    secondaryButton: Type.Optional(TextButtonSchema),
  },
  {
    ref: 'FixedFooter',
    description: 'A persistent (sticky) footer that is added to the bottom of the card.',
  },
)

export type FixedFooter = Static<typeof FixedFooterSchema>

export const CardHeaderSchema = Type.Object(
  {
    imageAltText: Type.Optional(
      Type.String({
        description: 'The alternative text of this image which will be used for accessibility.',
      }),
    ),
    imageStyle: Type.Optional(
      Type.Union([
        Type.Literal('CROP_TYPE_NOT_SET'),
        Type.Literal('SQUARE'),
        Type.Literal('CIRCLE'),
        Type.Literal('RECTANGLE_CUSTOM'),
        Type.Literal('RECTANGLE_4_3'),
      ]),
    ),
    imageUrl: Type.Optional(Type.String()),
    subtitle: Type.Optional(Type.String()),
    title: Type.Optional(
      Type.String({
        description:
          'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines. The header is rendered in collapsed and detailed view.',
      }),
    ),
  },
  { ref: 'CardHeader' },
)

export type CardHeader = Static<typeof CardHeaderSchema>

export const DateTimePickerSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({ description: 'The label for the field, which is displayed to the user.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the text field which is used in FormInput, and uniquely identifies this input.',
      }),
    ),
    onChange: Type.Optional(FormActionSchema),
    timezoneOffsetDate: Type.Optional(
      Type.Integer({
        description:
          "The number representing the time-zone offset from UTC, in minutes. If set, the value_ms_epoch will be displayed in the specified time zone. If not set, it will use the user's timezone setting in client side.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_TYPE'),
          Type.Literal('DATE_AND_TIME'),
          Type.Literal('DATE_ONLY'),
          Type.Literal('TIME_ONLY'),
        ],
        { description: 'The type of the DateTimePicker.' },
      ),
    ),
    valueMsEpoch: Type.Optional(
      Type.String({
        description:
          'The value to display which can be the default value before user input or previous user input. It is represented in milliseconds (Epoch time). - For DATE_AND_TIME type, the full epoch value is used. - For DATE_ONLY type, only date of the epoch time is used. - For TIME_ONLY type, only time of the epoch time is used. For example, you can set epoch time to 3 * 60 * 60 * 1000 to represent 3am.',
      }),
    ),
  },
  { ref: 'DateTimePicker' },
)

export type DateTimePicker = Static<typeof DateTimePickerSchema>

export const DividerSchema = Type.Object({}, { ref: 'Divider' })

export type Divider = Static<typeof DividerSchema>

export const BorderStyleSchema = Type.Object(
  {
    cornerRadius: Type.Optional(Type.Integer({ description: 'The corner radius for the border.' })),
    strokeColor: Type.Optional(
      Type.String({ description: 'The colors to use when the type is STROKE.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('BORDER_TYPE_NOT_SET'), Type.Literal('NO_BORDER'), Type.Literal('STROKE')],
        { description: 'The border type.' },
      ),
    ),
  },
  {
    ref: 'BorderStyle',
    description: 'Represents a complete border style that can be applied to widgets.',
  },
)

export type BorderStyle = Static<typeof BorderStyleSchema>

export const ImageCropStyleSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Number({ description: 'The aspect ratio to use if the crop type is RECTANGLE_CUSTOM.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CROP_TYPE_NOT_SET'),
          Type.Literal('SQUARE'),
          Type.Literal('CIRCLE'),
          Type.Literal('RECTANGLE_CUSTOM'),
          Type.Literal('RECTANGLE_4_3'),
        ],
        { description: 'The crop type.' },
      ),
    ),
  },
  {
    ref: 'ImageCropStyle',
    description: 'Represents a crop style that can be applied to an image.',
  },
)

export type ImageCropStyle = Static<typeof ImageCropStyleSchema>

export const ImageComponentSchema = Type.Object(
  {
    altText: Type.Optional(Type.String()),
    borderStyle: Type.Optional(BorderStyleSchema),
    cropStyle: Type.Optional(ImageCropStyleSchema),
    imageUrl: Type.Optional(Type.String()),
  },
  {
    ref: 'ImageComponent',
    description:
      'NOTE: Through future refactoring work, this image component will eventually be used in the Image widget, and will likely replace the Icon proto as well.',
  },
)

export type ImageComponent = Static<typeof ImageComponentSchema>

export const GridItemSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({
        description:
          "A user-specified identifier for this grid item. This identifier will be returned in the parent Grid's on_click callback's parameters.",
      }),
    ),
    image: Type.Optional(ImageComponentSchema),
    layout: Type.Optional(
      Type.Union([Type.Literal('NOT_SET'), Type.Literal('TEXT_BELOW'), Type.Literal('TEXT_ABOVE')]),
    ),
    subtitle: Type.Optional(Type.String()),
    textAlignment: Type.Optional(
      Type.Union([
        Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
        Type.Literal('START'),
        Type.Literal('CENTER'),
        Type.Literal('END'),
      ]),
    ),
    title: Type.Optional(Type.String({ description: 'Text properties.' })),
  },
  { ref: 'GridItem' },
)

export type GridItem = Static<typeof GridItemSchema>

export const GridSchema = Type.Object(
  {
    borderStyle: Type.Optional(BorderStyleSchema),
    items: Type.Optional(
      Type.Array(GridItemSchema, { description: 'The items to display in the grid.' }),
    ),
    numColumns: Type.Optional(
      Type.Integer({
        description:
          'The number of columns to display in the grid. Note that a default value will be used if this field is not specified, and that default value will be different depending on where the grid is shown (dialog vs companion).',
      }),
    ),
    onClick: Type.Optional(OnClickSchema),
    title: Type.Optional(Type.String({ description: 'The text to display in the grid header.' })),
  },
  { ref: 'Grid' },
)

export type Grid = Static<typeof GridSchema>

export const ImageSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description: 'The alternative text of this image which will be used for accessibility.',
      }),
    ),
    aspectRatio: Type.Optional(
      Type.Number({ description: 'The aspect ratio of this image (width/height).' }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description:
          'Image url specified by developers. Server side, we will wrap with FIFE so client apps can configure size/cropping/etc.',
      }),
    ),
    onClick: Type.Optional(OnClickSchema),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const ImageKeyValueSchema = Type.Object(
  {
    icon: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('AIRPLANE'),
        Type.Literal('BOOKMARK'),
        Type.Literal('BUS'),
        Type.Literal('CAR'),
        Type.Literal('CLOCK'),
        Type.Literal('CONFIRMATION_NUMBER_ICON'),
        Type.Literal('DOLLAR'),
        Type.Literal('DESCRIPTION'),
        Type.Literal('EDIT'),
        Type.Literal('EDIT_NOTE'),
        Type.Literal('EMAIL'),
        Type.Literal('EVENT_PERFORMER'),
        Type.Literal('EVENT_SEAT'),
        Type.Literal('FLIGHT_ARRIVAL'),
        Type.Literal('FLIGHT_DEPARTURE'),
        Type.Literal('HOTEL'),
        Type.Literal('HOTEL_ROOM_TYPE'),
        Type.Literal('INVITE'),
        Type.Literal('MAP_PIN'),
        Type.Literal('MEMBERSHIP'),
        Type.Literal('MULTIPLE_PEOPLE'),
        Type.Literal('OFFER'),
        Type.Literal('OPEN_IN_NEW'),
        Type.Literal('PERSON'),
        Type.Literal('PHONE'),
        Type.Literal('RESTAURANT_ICON'),
        Type.Literal('SHOPPING_CART'),
        Type.Literal('STAR'),
        Type.Literal('STORE'),
        Type.Literal('TICKET'),
        Type.Literal('TRAIN'),
        Type.Literal('VIDEO_CAMERA'),
        Type.Literal('VIDEO_PLAY'),
      ]),
    ),
    iconUrl: Type.Optional(Type.String()),
    onClick: Type.Optional(OnClickSchema),
    text: Type.Optional(Type.String()),
  },
  { ref: 'ImageKeyValue', description: 'This is deprecated and please use KeyValue.' },
)

export type ImageKeyValue = Static<typeof ImageKeyValueSchema>

export const IconImageSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description: 'The alternative text of this icon_url which will be used for accessibility.',
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('AIRPLANE'),
        Type.Literal('BOOKMARK'),
        Type.Literal('BUS'),
        Type.Literal('CAR'),
        Type.Literal('CLOCK'),
        Type.Literal('CONFIRMATION_NUMBER_ICON'),
        Type.Literal('DOLLAR'),
        Type.Literal('DESCRIPTION'),
        Type.Literal('EDIT'),
        Type.Literal('EDIT_NOTE'),
        Type.Literal('EMAIL'),
        Type.Literal('EVENT_PERFORMER'),
        Type.Literal('EVENT_SEAT'),
        Type.Literal('FLIGHT_ARRIVAL'),
        Type.Literal('FLIGHT_DEPARTURE'),
        Type.Literal('HOTEL'),
        Type.Literal('HOTEL_ROOM_TYPE'),
        Type.Literal('INVITE'),
        Type.Literal('MAP_PIN'),
        Type.Literal('MEMBERSHIP'),
        Type.Literal('MULTIPLE_PEOPLE'),
        Type.Literal('OFFER'),
        Type.Literal('OPEN_IN_NEW'),
        Type.Literal('PERSON'),
        Type.Literal('PHONE'),
        Type.Literal('RESTAURANT_ICON'),
        Type.Literal('SHOPPING_CART'),
        Type.Literal('STAR'),
        Type.Literal('STORE'),
        Type.Literal('TICKET'),
        Type.Literal('TRAIN'),
        Type.Literal('VIDEO_CAMERA'),
        Type.Literal('VIDEO_PLAY'),
      ]),
    ),
    iconUrl: Type.Optional(Type.String()),
    imageStyle: Type.Optional(
      Type.Union(
        [
          Type.Literal('CROP_TYPE_NOT_SET'),
          Type.Literal('SQUARE'),
          Type.Literal('CIRCLE'),
          Type.Literal('RECTANGLE_CUSTOM'),
          Type.Literal('RECTANGLE_4_3'),
        ],
        {
          description:
            'The image cropping style. Note that icons with a CIRCLE style are rendered larger than the default icon size.',
        },
      ),
    ),
  },
  { ref: 'IconImage' },
)

export type IconImage = Static<typeof IconImageSchema>

export const SwitchWidgetSchema = Type.Object(
  {
    controlType: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('SWITCH'), Type.Literal('CHECKBOX')]),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the switch widget which is will be used in FormInput.',
      }),
    ),
    onChange: Type.Optional(FormActionSchema),
    selected: Type.Optional(Type.Boolean()),
    value: Type.Optional(
      Type.String({ description: 'The value is what is passed back in apps script callback.' }),
    ),
  },
  { ref: 'SwitchWidget' },
)

export type SwitchWidget = Static<typeof SwitchWidgetSchema>

export const KeyValueSchema = Type.Object(
  {
    bottomLabel: Type.Optional(Type.String({ description: 'Formatted text supported.' })),
    button: Type.Optional(ButtonSchema),
    content: Type.Optional(
      Type.String({ description: 'Formatted text supported and always required.' }),
    ),
    contentMultiline: Type.Optional(Type.Boolean()),
    endIcon: Type.Optional(IconImageSchema),
    icon: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('AIRPLANE'),
        Type.Literal('BOOKMARK'),
        Type.Literal('BUS'),
        Type.Literal('CAR'),
        Type.Literal('CLOCK'),
        Type.Literal('CONFIRMATION_NUMBER_ICON'),
        Type.Literal('DOLLAR'),
        Type.Literal('DESCRIPTION'),
        Type.Literal('EDIT'),
        Type.Literal('EDIT_NOTE'),
        Type.Literal('EMAIL'),
        Type.Literal('EVENT_PERFORMER'),
        Type.Literal('EVENT_SEAT'),
        Type.Literal('FLIGHT_ARRIVAL'),
        Type.Literal('FLIGHT_DEPARTURE'),
        Type.Literal('HOTEL'),
        Type.Literal('HOTEL_ROOM_TYPE'),
        Type.Literal('INVITE'),
        Type.Literal('MAP_PIN'),
        Type.Literal('MEMBERSHIP'),
        Type.Literal('MULTIPLE_PEOPLE'),
        Type.Literal('OFFER'),
        Type.Literal('OPEN_IN_NEW'),
        Type.Literal('PERSON'),
        Type.Literal('PHONE'),
        Type.Literal('RESTAURANT_ICON'),
        Type.Literal('SHOPPING_CART'),
        Type.Literal('STAR'),
        Type.Literal('STORE'),
        Type.Literal('TICKET'),
        Type.Literal('TRAIN'),
        Type.Literal('VIDEO_CAMERA'),
        Type.Literal('VIDEO_PLAY'),
      ]),
    ),
    iconAltText: Type.Optional(
      Type.String({
        description: 'The alternative text of this icon_url which will be used for accessibility.',
      }),
    ),
    iconUrl: Type.Optional(Type.String()),
    imageStyle: Type.Optional(
      Type.Union([
        Type.Literal('CROP_TYPE_NOT_SET'),
        Type.Literal('SQUARE'),
        Type.Literal('CIRCLE'),
        Type.Literal('RECTANGLE_CUSTOM'),
        Type.Literal('RECTANGLE_4_3'),
      ]),
    ),
    onClick: Type.Optional(OnClickSchema),
    startIcon: Type.Optional(IconImageSchema),
    switchWidget: Type.Optional(SwitchWidgetSchema),
    topLabel: Type.Optional(Type.String({ description: 'Formatted text supported.' })),
  },
  { ref: 'KeyValue' },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const MenuItemSchema = Type.Object(
  {
    selected: Type.Optional(Type.Boolean()),
    text: Type.Optional(Type.String({ description: 'The text to be displayed.' })),
    value: Type.Optional(
      Type.String({
        description:
          'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
      }),
    ),
  },
  { ref: 'MenuItem' },
)

export type MenuItem = Static<typeof MenuItemSchema>

export const MenuSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(MenuItemSchema)),
    label: Type.Optional(
      Type.String({ description: 'Label used to be displayed ahead of the menu. It is optional.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the text field which is will be used in FormInput.',
      }),
    ),
    onChange: Type.Optional(FormActionSchema),
  },
  {
    ref: 'Menu',
    description: 'This is deprecated and please use SelectionControl by setting type to DROPDOWN.',
  },
)

export type Menu = Static<typeof MenuSchema>

export const SelectionItemSchema = Type.Object(
  {
    selected: Type.Optional(
      Type.Boolean({
        description:
          'If more than one items are selected for RADIO_BUTTON and DROPDOWN, the first selected item is treated as sElected and the after ones are all ignored.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The text to be displayed.' })),
    value: Type.Optional(
      Type.String({
        description:
          'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
      }),
    ),
  },
  { ref: 'SelectionItem' },
)

export type SelectionItem = Static<typeof SelectionItemSchema>

export const SelectionControlSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(SelectionItemSchema, {
        description: 'For radio button, at most one of the items will be selected.',
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'Label used to be displayed ahead of the selection control. It is optional.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the text field which is will be used in FormInput.',
      }),
    ),
    onChange: Type.Optional(FormActionSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('CHECK_BOX'),
        Type.Literal('RADIO_BUTTON'),
        Type.Literal('SWITCH'),
        Type.Literal('DROPDOWN'),
      ]),
    ),
  },
  { ref: 'SelectionControl' },
)

export type SelectionControl = Static<typeof SelectionControlSchema>

export const AutoCompleteItemSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  { ref: 'AutoCompleteItem' },
)

export type AutoCompleteItem = Static<typeof AutoCompleteItemSchema>

export const AutoCompleteSchema = Type.Object(
  { items: Type.Optional(Type.Array(AutoCompleteItemSchema)) },
  { ref: 'AutoComplete' },
)

export type AutoComplete = Static<typeof AutoCompleteSchema>

export const TextFieldSchema = Type.Object(
  {
    autoComplete: Type.Optional(AutoCompleteSchema),
    autoCompleteCallback: Type.Optional(FormActionSchema),
    autoCompleteMultipleSelections: Type.Optional(
      Type.Boolean({
        description: 'When set to true, a user can input multiple auto-complet items.',
      }),
    ),
    hintText: Type.Optional(Type.String()),
    label: Type.Optional(
      Type.String({
        description: 'One of label or hint_text is required to be specified by the developers.',
      }),
    ),
    maxLines: Type.Optional(Type.Integer()),
    name: Type.Optional(
      Type.String({
        description: 'The name of the text field which is will be used in FormInput.',
      }),
    ),
    onChange: Type.Optional(FormActionSchema),
    type: Type.Optional(Type.Union([Type.Literal('SINGLE_LINE'), Type.Literal('MULTIPLE_LINE')])),
    value: Type.Optional(
      Type.String({ description: 'The default value when no input from user.' }),
    ),
  },
  { ref: 'TextField' },
)

export type TextField = Static<typeof TextFieldSchema>

export const TextKeyValueSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    onClick: Type.Optional(OnClickSchema),
    text: Type.Optional(Type.String()),
  },
  { ref: 'TextKeyValue', description: 'This is deprecated and please use KeyValue.' },
)

export type TextKeyValue = Static<typeof TextKeyValueSchema>

export const TextParagraphSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  { ref: 'TextParagraph' },
)

export type TextParagraph = Static<typeof TextParagraphSchema>

export const WidgetMarkupSchema = Type.Object(
  {
    buttons: Type.Optional(
      Type.Array(ButtonSchema, {
        description: 'buttons is also oneof data and only one of these fields should be set.',
      }),
    ),
    dateTimePicker: Type.Optional(DateTimePickerSchema),
    divider: Type.Optional(DividerSchema),
    grid: Type.Optional(GridSchema),
    horizontalAlignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('HORIZONTAL_ALIGNMENT_UNSPECIFIED'),
          Type.Literal('START'),
          Type.Literal('CENTER'),
          Type.Literal('END'),
        ],
        { description: 'The horizontal alignment of this widget.' },
      ),
    ),
    image: Type.Optional(ImageSchema),
    imageKeyValue: Type.Optional(ImageKeyValueSchema),
    keyValue: Type.Optional(KeyValueSchema),
    menu: Type.Optional(MenuSchema),
    selectionControl: Type.Optional(SelectionControlSchema),
    textField: Type.Optional(TextFieldSchema),
    textKeyValue: Type.Optional(TextKeyValueSchema),
    textParagraph: Type.Optional(TextParagraphSchema),
  },
  { ref: 'WidgetMarkup' },
)

export type WidgetMarkup = Static<typeof WidgetMarkupSchema>

export const SectionSchema = Type.Object(
  {
    collapsable: Type.Optional(
      Type.Boolean({
        description:
          'Indicating whether this section is collapsable. If a section is collapsable, the description must be given.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The header of the section, text formatted supported.' }),
    ),
    numUncollapsableWidgets: Type.Optional(
      Type.Integer({
        description:
          'The number of uncollapsable widgets. For example, when a section contains 5 widgets and the num_uncollapsable_widget are set to be 2, The first 2 widgets will always shown and the last 3 is collapsed as default. Only when collapsable is set to be true, the num_uncollapsable_widget will be taken into account.',
      }),
    ),
    widgets: Type.Optional(
      Type.Array(WidgetMarkupSchema, { description: 'A section must contain at least 1 widget.' }),
    ),
  },
  {
    ref: 'Section',
    description:
      'Sections are separated by a line divider. They contain a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, AddOns have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  },
)

export type Section = Static<typeof SectionSchema>

export const CardSchema = Type.Object(
  {
    cardActions: Type.Optional(Type.Array(CardActionSchema)),
    displayStyle: Type.Optional(
      Type.Union([
        Type.Literal('DISPLAY_STYLE_UNSPECIFIED'),
        Type.Literal('PEEK'),
        Type.Literal('REPLACE'),
      ]),
    ),
    fixedFooter: Type.Optional(FixedFooterSchema),
    header: Type.Optional(CardHeaderSchema),
    name: Type.Optional(
      Type.String({ description: 'Name of the card used in CardNavigation.pop_to_card_name.' }),
    ),
    peekCardHeader: Type.Optional(CardHeaderSchema),
    sections: Type.Optional(Type.Array(SectionSchema)),
  },
  { ref: 'Card' },
)

export type Card = Static<typeof CardSchema>

export const ToolbarSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'Background color of the toolbar in RBG hex representation.' }),
    ),
    iconUrl: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  {
    ref: 'Toolbar',
    description:
      'The Toolbar markup has been deprecated. The information is now specified in the manifest.',
  },
)

export type Toolbar = Static<typeof ToolbarSchema>

export const ContextualAddOnMarkupSchema = Type.Object(
  {
    cards: Type.Optional(
      Type.Array(CardSchema, {
        description: 'A card must contain a header and at least 1 section.',
      }),
    ),
    toolbar: Type.Optional(ToolbarSchema),
  },
  {
    ref: 'ContextualAddOnMarkup',
    description:
      'The markup for developers to specify the contents of a contextual AddOn. A contextual AddOn is triggered in context of an email. For that email, there can be N items that are associated with the email (e.g. contacts, sales lead, meeting information). Each item is represented as a "card". A card has two views, collapsed and detailed. If there are more than 1 card, the cards are show as a list of collapsed views. The end user can expand into the detailed view for each of those cards. In the detailed view, developers have the freedom to use a variety of "widgets" to construct it. The model here is to restrict (make consistent for end users) the navigation of the N cards but providing developers the freedom to build the detailed view that can best represent their use case/content. Go http://go/aoig-widgets1 to see the mocks. Post v1, we plan to support new AddOn use cases that will require different and separate \'templates\'. For example, a compose triggered AddOn which will support a new set of use cases with different user interaction patterns. As a result, we will likely need a very different template than this one.',
  },
)

export type ContextualAddOnMarkup = Static<typeof ContextualAddOnMarkupSchema>

export const AttachmentSchema = Type.Object(
  {
    addOnData: Type.Optional(GoogleChatV1ContextualAddOnMarkupSchema),
    appId: Type.Optional(UserIdSchema),
    attachmentId: Type.Optional(
      Type.String({ description: 'To identify an attachment within repeated in a message' }),
    ),
    cardAddOnData: Type.Optional(AppsDynamiteStorageCardSchema),
    deprecatedAddOnData: Type.Optional(ContextualAddOnMarkupSchema),
    slackData: Type.Optional(AppsDynamiteV1ApiCompatV1AttachmentSchema),
    slackDataImageUrlHeight: Type.Optional(
      Type.Integer({
        description:
          'The height of image url as fetched by fife. This field is asynchronously filled.',
      }),
    ),
  },
  { ref: 'Attachment', description: 'Attachments that follow the message text.' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const CaribouAttributeValueSchema = Type.Object(
  {
    booleanValue: Type.Optional(
      Type.Boolean({
        description: 'Tags 1 through 15 are reserved for the most commonly used fields.',
      }),
    ),
    intValue: Type.Optional(Type.Integer()),
    longValue: Type.Optional(Type.String()),
    rawByteValue: Type.Optional(
      Type.String({
        description:
          'Generally, applications should avoid storing raw bytes and instead store structured data as protocol buffer extensions. This both reduces the amount of ad-hoc attribute parsing code as well as eliminates an intermediate copy of the data when deserializing the value. The rawByteValue field is mainly provided for compatibility with attributes stored before the introduction of the Attribute.Value.',
      }),
    ),
    stringValue: Type.Optional(Type.String()),
  },
  { ref: 'CaribouAttributeValue' },
)

export type CaribouAttributeValue = Static<typeof CaribouAttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute. Required - If a write is attempted with an empty string, the server will return an error.',
      }),
    ),
    value: Type.Optional(CaribouAttributeValueSchema),
  },
  {
    ref: 'Attribute',
    description:
      'An Attribute is a piece of data attached an Item. Attributes are opaque to the Starbox and have no effect on, nor are they effected by, message storage, indexing, or search. ',
  },
)

export type Attribute = Static<typeof AttributeSchema>

export const MultiKeySchema = Type.Object(
  {
    clientAssignedPermId: Type.Optional(
      Type.String({ description: 'A client-assigned string based key.' }),
    ),
    serverId: Type.Optional(
      Type.String({
        description:
          'A server-assigned ID. This ID must be used only by Gmail and is constructed using millesecond ts << 20 + randomness. The ID affects the sort order of the index.',
      }),
    ),
  },
  {
    ref: 'MultiKey',
    description:
      'A union-like type for identifiying an object in storage. MultiKeys contain multiple key fields, each in a separate key space. At least one key field must be set. More than one key field may be set as long as all key values refer to the same object. All objects in storage have unique server_id keys. All MultiKeys returned from storage to storage clients will always have the server_id field set. When creating an object, if a MultiKey without a server_id is supplied to storage, the storage system will auto-assign a server ID to the new object. For all other storage requests (i.e. those not creating new objects), clients may omit server_id (as long as they supply another key). Instead of server ids, clients can specify string based client_assigned_perm_id keys. Mail message drafts are a prime example of these kinds of objects. Each time a user saves a new version of a draft, the storage system needs to create a new object with the updated draft content and needs to delete the object containing the old content. The new object gets a new SERVER_ID but should get the same CLIENT_ASSIGNED_PERM_ID as the now-deleted object containing the old content. Carrying forward the perm ID allows it to be used to consistently refer to the same logical object across revisions. These perm IDs save sync clients from having to deal with changing object IDs. For example, assume there\'s a mail message in storage with SERVER_ID = 123 and CLIENT_ASSIGNED_PERM_ID = "foo". The following are all valid ways of addressing the object using MultiKeys: 1) MultiKey { server_id = 123 } 2) MultiKey { server_id = 123, client_assigned_perm_id = "foo" } 3) MultiKey { client_assigned_perm_id = "foo" } Multikeys are never serialized in the storage. The individual keys are extracted and processed separately. Both the integer ids as well as string ids are indexed for efficient retrieval using the same fields in the backend. See go/tingle-multikeys for more information on background and motivation.',
  },
)

export type MultiKey = Static<typeof MultiKeySchema>

export const AttributeRemovedSchema = Type.Object(
  {
    attributeId: Type.Optional(Type.String()),
    messageKeys: Type.Optional(Type.Array(MultiKeySchema)),
  },
  {
    ref: 'AttributeRemoved',
    description: 'An attribute was deleted from some (subset of the) messages in this thread.',
  },
)

export type AttributeRemoved = Static<typeof AttributeRemovedSchema>

export const AttributeSetSchema = Type.Object(
  {
    attributeId: Type.Optional(Type.String()),
    attributeValue: Type.Optional(
      Type.String({
        description:
          'The serialized attribute_value as persisted in the storage layer. The application is responsible for deserializing it to an Attribute.Value if appropriate.',
      }),
    ),
    messageKeys: Type.Optional(Type.Array(MultiKeySchema)),
  },
  {
    ref: 'AttributeSet',
    description: 'An attribute was added to some (subset of the) messages in this thread.',
  },
)

export type AttributeSet = Static<typeof AttributeSetSchema>

export const AttributesSchema = Type.Object(
  { attribute: Type.Optional(Type.Array(AttributeSchema)) },
  { ref: 'Attributes' },
)

export type Attributes = Static<typeof AttributesSchema>

export const AuditLoggingSettingsSchema = Type.Object(
  {
    logAdminReadActions: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether audit logging is on/off for admin activity read APIs i.e. Get/List DataSources, Get/List SearchApplications etc.',
      }),
    ),
    logDataReadActions: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether audit logging is on/off for data access read APIs i.e. ListItems, GetItem etc.',
      }),
    ),
    logDataWriteActions: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether audit logging is on/off for data access write APIs i.e. IndexItem etc.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The resource name of the GCP Project to store audit logs. Cloud audit logging will be enabled after project_name has been updated through CustomerService. Format: projects/{project_id}',
      }),
    ),
  },
  { ref: 'AuditLoggingSettings', description: 'Represents the settings for Cloud audit logging' },
)

export type AuditLoggingSettings = Static<typeof AuditLoggingSettingsSchema>

export const EventAnnotationSchema = Type.Object(
  { type: Type.Optional(Type.Integer()), value: Type.Optional(Type.String()) },
  { ref: 'EventAnnotation' },
)

export type EventAnnotation = Static<typeof EventAnnotationSchema>

export const ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema = Type.Object(
  { filename: Type.Optional(Type.String()) },
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataAttachmentMetadata',
    description: 'An attachment uploaded in Dynamite and its filename.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataAttachmentMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema = Type.Object(
  {},
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataBotMessageMetadata',
    description: 'A bot sent a message in Dynamite.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataBotMessageMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema = Type.Object(
  {},
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata',
    description: 'A Calendar event message in Dynamite.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema = Type.Object(
  {},
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataDeleteMetadata',
    description: 'A message was deleted in Dynamite.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataDeleteMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataEditMetadataSchema = Type.Object(
  {},
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataEditMetadata',
    description: 'An edit was made in Dynamite.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataEditMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataEditMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema = Type.Object(
  {},
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataTasksMetadata',
    description: 'A Tasks message in Dynamite.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataTasksMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema = Type.Object(
  { meetingUrl: Type.Optional(Type.String()) },
  {
    ref: 'ChatConserverDynamitePlaceholderMetadataVideoCallMetadata',
    description: 'A Meet initiated in Dynamite and its URL.',
  },
)

export type ChatConserverDynamitePlaceholderMetadataVideoCallMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataSchema = Type.Object(
  {
    attachmentMetadata: Type.Optional(
      ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema,
    ),
    botMessageMetadata: Type.Optional(
      ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema,
    ),
    calendarEventMetadata: Type.Optional(
      ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema,
    ),
    deleteMetadata: Type.Optional(ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema),
    editMetadata: Type.Optional(ChatConserverDynamitePlaceholderMetadataEditMetadataSchema),
    spaceUrl: Type.Optional(
      Type.String({ description: 'The space URL embedded in the localized string.' }),
    ),
    tasksMetadata: Type.Optional(ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema),
    videoCallMetadata: Type.Optional(
      ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema,
    ),
  },
  {
    ref: 'ChatConserverDynamitePlaceholderMetadata',
    description:
      'Metadata used as inputs to the localization that is performed on Dynamite-originated messages that are incompatible with Hangouts clients. See go/localization-of-system-messages for more details.',
  },
)

export type ChatConserverDynamitePlaceholderMetadata = Static<
  typeof ChatConserverDynamitePlaceholderMetadataSchema
>

export const GroupLinkSharingModificationEventSchema = Type.Object(
  {
    newStatus: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_LINK_SHARING_STATUS'),
        Type.Literal('LINK_SHARING_ON'),
        Type.Literal('LINK_SHARING_OFF'),
        Type.Literal('NOT_AVAILABLE'),
      ]),
    ),
  },
  { ref: 'GroupLinkSharingModificationEvent' },
)

export type GroupLinkSharingModificationEvent = Static<
  typeof GroupLinkSharingModificationEventSchema
>

export const StoredParticipantIdSchema = Type.Object(
  { gaiaId: Type.Optional(Type.String()) },
  { ref: 'StoredParticipantId' },
)

export type StoredParticipantId = Static<typeof StoredParticipantIdSchema>

export const HangoutEventSchema = Type.Object(
  {
    hangoutDurationSecs: Type.Optional(Type.String()),
    mediaType: Type.Optional(
      Type.Union([
        Type.Literal('AUDIO_VIDEO'),
        Type.Literal('AUDIO_ONLY'),
        Type.Literal('PUSH_TO_TALK'),
      ]),
    ),
    participantId: Type.Optional(Type.Array(StoredParticipantIdSchema)),
    type: Type.Optional(
      Type.Union([
        Type.Literal('START_HANGOUT'),
        Type.Literal('JOIN_HANGOUT'),
        Type.Literal('LEAVE_HANGOUT'),
        Type.Literal('END_HANGOUT'),
        Type.Literal('HANGOUT_COMING_SOON'),
        Type.Literal('ONGOING_HANGOUT'),
      ]),
    ),
  },
  { ref: 'HangoutEvent' },
)

export type HangoutEvent = Static<typeof HangoutEventSchema>

export const InviteAcceptedEventSchema = Type.Object(
  { participantId: Type.Optional(Type.Array(StoredParticipantIdSchema)) },
  { ref: 'InviteAcceptedEvent' },
)

export type InviteAcceptedEvent = Static<typeof InviteAcceptedEventSchema>

export const MembershipChangeEventSchema = Type.Object(
  {
    leaveReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('LEAVE_REASON_UNKNOWN'),
          Type.Literal('FORCE_HISTORY_POLICY_CHANGE'),
          Type.Literal('USER_INITIATED'),
        ],
        { description: 'This should only be set when MembershipChange type is LEAVE.' },
      ),
    ),
    participantId: Type.Optional(Type.Array(StoredParticipantIdSchema)),
    type: Type.Optional(Type.Union([Type.Literal('JOIN'), Type.Literal('LEAVE')])),
  },
  { ref: 'MembershipChangeEvent' },
)

export type MembershipChangeEvent = Static<typeof MembershipChangeEventSchema>

export const OtrChatMessageEventSchema = Type.Object(
  {
    expirationTimestampUsec: Type.Optional(Type.String()),
    kansasRowId: Type.Optional(Type.String()),
    kansasVersionInfo: Type.Optional(Type.String()),
    messageOtrStatus: Type.Optional(
      Type.Union([Type.Literal('OFF_THE_RECORD'), Type.Literal('ON_THE_RECORD')]),
    ),
  },
  { ref: 'OtrChatMessageEvent' },
)

export type OtrChatMessageEvent = Static<typeof OtrChatMessageEventSchema>

export const OtrModificationEventSchema = Type.Object(
  {
    newOtrStatus: Type.Optional(
      Type.Union([Type.Literal('OFF_THE_RECORD'), Type.Literal('ON_THE_RECORD')]),
    ),
    newOtrToggle: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
    oldOtrStatus: Type.Optional(
      Type.Union([Type.Literal('OFF_THE_RECORD'), Type.Literal('ON_THE_RECORD')]),
    ),
    oldOtrToggle: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
  },
  { ref: 'OtrModificationEvent' },
)

export type OtrModificationEvent = Static<typeof OtrModificationEventSchema>

export const RenameEventSchema = Type.Object(
  { newName: Type.Optional(Type.String()), originalName: Type.Optional(Type.String()) },
  { ref: 'RenameEvent' },
)

export type RenameEvent = Static<typeof RenameEventSchema>

export const ChatContentExtensionSchema = Type.Object(
  {
    annotation: Type.Optional(
      Type.Array(EventAnnotationSchema, { description: 'Annotations to decorate this event.' }),
    ),
    dynamitePlaceholderMetadata: Type.Optional(ChatConserverDynamitePlaceholderMetadataSchema),
    eventOtrStatus: Type.Optional(
      Type.Union([Type.Literal('OFF_THE_RECORD'), Type.Literal('ON_THE_RECORD')], {
        description:
          'Is this event OnTR or OffTR? Since some events can be ON_THE_RECORD and have an expiration_timestamp (for example enterprise retention users) we need to store the otr status.',
      }),
    ),
    groupLinkSharingModificationEvent: Type.Optional(GroupLinkSharingModificationEventSchema),
    hangoutEvent: Type.Optional(HangoutEventSchema),
    inviteAcceptedEvent: Type.Optional(InviteAcceptedEventSchema),
    membershipChangeEvent: Type.Optional(MembershipChangeEventSchema),
    otrChatMessageEvent: Type.Optional(OtrChatMessageEventSchema),
    otrModificationEvent: Type.Optional(OtrModificationEventSchema),
    renameEvent: Type.Optional(RenameEventSchema),
  },
  { ref: 'ChatContentExtension', description: 'NEXT ID: 12' },
)

export type ChatContentExtension = Static<typeof ChatContentExtensionSchema>

export const VoicePhoneNumberI18nDataSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.Integer({
        description:
          'The country calling code for this number, as defined by the ITU. For example, this would be 1 for NANPA countries, and 33 for France (for more info see i18n.phonenumbers.PhoneNumber.country_code).',
      }),
    ),
    internationalNumber: Type.Optional(
      Type.String({ description: 'Display number formatted using the INTERNATIONAL format.' }),
    ),
    isValid: Type.Optional(
      Type.Boolean({
        description:
          "When present, indicates the number is valid according to the libphonenumber's isValidNumber API (see https://code.google.com/p/libphonenumber/).",
      }),
    ),
    nationalNumber: Type.Optional(
      Type.String({ description: 'Display number formatted using the NATIONAL format.' }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'A region (country, territory, continent, etc), as defined by Unicode\'s "CLDR", itself based on ISO 3166 (UN country codes). For details, see https://www.corp.google.com/~engdocs/java/com/google/i18n/identifiers/RegionCode.html',
      }),
    ),
    validationResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('IS_POSSIBLE'),
          Type.Literal('INVALID_COUNTRY_CODE'),
          Type.Literal('TOO_SHORT'),
          Type.Literal('TOO_LONG'),
          Type.Literal('IS_POSSIBLE_LOCAL_ONLY'),
          Type.Literal('INVALID_LENGTH'),
        ],
        {
          description:
            'When set to a non-default value, indicates the validation reason that is set when phone number is invalid (is_valid is false).',
        },
      ),
    ),
  },
  { ref: 'VoicePhoneNumberI18nData' },
)

export type VoicePhoneNumberI18nData = Static<typeof VoicePhoneNumberI18nDataSchema>

export const VoicePhoneNumberSchema = Type.Object(
  {
    e164: Type.Optional(
      Type.String({
        description:
          'E.164 formatted full phone number with leading +. This field also represents encoded form of short telephone numbers in E.164 format. e.g. "911" is encoded as "+1911".',
      }),
    ),
    i18nData: Type.Optional(VoicePhoneNumberI18nDataSchema),
  },
  {
    ref: 'VoicePhoneNumber',
    description:
      'Represents both long and short phone number that can be called or texted. Short telephone numbers are used to reach local services. Short numbers and their purpose differ from country to country. These numbers in US are in the form of N11 which is a three-digit abbreviated dialing telephone number.',
  },
)

export type VoicePhoneNumber = Static<typeof VoicePhoneNumberSchema>

export const DeliveryMediumSchema = Type.Object(
  {
    mediumType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_MEDIUM'),
          Type.Literal('BABEL_MEDIUM'),
          Type.Literal('GOOGLE_VOICE_MEDIUM'),
          Type.Literal('LOCAL_SMS_MEDIUM'),
        ],
        {
          description:
            'Describes the medium the cent was sent/received. For example, if I receive an SMS via GV, the medium_type will be GV.',
        },
      ),
    ),
    selfPhone: Type.Optional(VoicePhoneNumberSchema),
  },
  { ref: 'DeliveryMedium' },
)

export type DeliveryMedium = Static<typeof DeliveryMediumSchema>

export const PackagingServiceClientSchema = Type.Object(
  {
    androidPackageName: Type.Optional(
      Type.String({ description: "Android app's package name to generate the deep-link URI." }),
    ),
    iosAppStoreId: Type.Optional(
      Type.String({
        description:
          "iOS app's App Store ID to generate the App Store URL when app is not installed on device.",
      }),
    ),
    iosBundleId: Type.Optional(
      Type.String({ description: "iOS app's bundle ID to generate the deep-link URI." }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('ANDROID'), Type.Literal('IOS')], {
        description: 'Type of Google API Console client.',
      }),
    ),
  },
  {
    ref: 'PackagingServiceClient',
    description:
      'Developers register a client in Google API Console to get the deep-linking feature on Google+ posts or frames about their apps. The client data is stored in this proto.',
  },
)

export type PackagingServiceClient = Static<typeof PackagingServiceClientSchema>

export const DeepLinkDataSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({ description: 'Application ID (or project ID) from Google API Console.' }),
    ),
    client: Type.Optional(
      Type.Array(PackagingServiceClientSchema, {
        description:
          'The data for a Google API Console client is entered by a developer during client registration and is stored in PackagingService.',
      }),
    ),
    deepLinkId: Type.Optional(
      Type.String({
        description:
          'The ID for non-URL content. Embeds may either have no analogous web presence or prefer a native mobile experience if supported. In the case of no web presence, instead of setting the "url" field of an embed, such developers will set this field and other content fields, e.g. thumbnail, title, description. If set, this field is used to construct the deep-link URI. Note that the native experience is preferred over the web link and the web link is used as a fallback.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Analogous web presence. Used as desktop fallback or when no native link data is present.',
      }),
    ),
  },
  {
    ref: 'DeepLinkData',
    description:
      "Deep-linking data is used to construct a deep-link URI for an activity or frame's embed, such that on click, the user is taken to the right place in a mobile app. If the app is not installed, the user is taken to the app store. If not on mobile, an analogous web uri is used.",
  },
)

export type DeepLinkData = Static<typeof DeepLinkDataSchema>

export const ProvenanceSchema = Type.Object(
  {
    annotationBlob: Type.Optional(
      Type.String({ description: 'Annotation blob from Annotation Service.' }),
    ),
    canonicalUrl: Type.Optional(
      Type.String({
        description:
          'Canonical url of the retrieved_url, if one was resolved during retrieval, for example, if a rel="canonical" link tag was provided in the retrieved web page.',
      }),
    ),
    inputUrl: Type.Optional(
      Type.String({
        description:
          'The url originally passed in the PRS request, which should be used to re-discover the content. Note that this URL may be a forwarding service or link shortener (bit.ly), so it should not be assumed to be canonical, but should be used for navigation back to the original source of the itemscope.',
      }),
    ),
    itemtype: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contains exact types as parsed, whether or not we recognized that type at parse time. If an itemscope is created by merging SchemaOrg markup and open graph markup then the first itemtype would be schemaorg type, the second would be open graph and so on. example: http://schema.org/VideoObject, og:video.movie Plain text; usually a URL',
      }),
    ),
    retrievedTimestampMsec: Type.Optional(
      Type.String({ description: 'The server retrieved timestamp (in msec).' }),
    ),
    retrievedUrl: Type.Optional(
      Type.String({
        description:
          'The final URL that was the actual source of the itemscope, after any redirects.',
      }),
    ),
  },
  {
    ref: 'Provenance',
    description:
      'This field records where the ItemScope was retrieved, if it was created via a web fetch.',
  },
)

export type Provenance = Static<typeof ProvenanceSchema>

export const TransientDataSchema = Type.Object(
  {},
  {
    ref: 'TransientData',
    description: 'Transient generic data that will not be saved on the server.',
  },
)

export type TransientData = Static<typeof TransientDataSchema>

export const EmbedClientItemSchema = Type.Object(
  {
    canonicalId: Type.Optional(
      Type.String({
        description:
          'The canonical ID of the embed. If absent, the canonical ID is equal to the ID; if present, then the canonical ID represents an "equivalence class" of embeds which really refer to the same object. (For example, the URLs http://www.foo.com/ and http://foo.com/ refer to the same object) This field may be updated periodically by background processes.',
      }),
    ),
    deepLinkData: Type.Optional(DeepLinkDataSchema),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the embed. This corresponds to the schema.org ID, as represented in the ItemScope.id field.',
      }),
    ),
    provenance: Type.Optional(ProvenanceSchema),
    renderId: Type.Optional(
      Type.String({
        description:
          'The ID used to identify the embed during rendering. This field will match ID, if set, otherwise it will be the ID of the parent activity. This field is only populated on the server for client use and is not persisted to storage.',
      }),
    ),
    signature: Type.Optional(
      Type.String({ description: 'Signature of the embed, used for verification.' }),
    ),
    transientData: Type.Optional(TransientDataSchema),
    type: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNKNOWN'),
          Type.Literal('ACTION_V2'),
          Type.Literal('ADD_ACTION_V2'),
          Type.Literal('AGGREGATE_RATING_V2'),
          Type.Literal('ARTICLE_V2'),
          Type.Literal('ASSESS_ACTION_V2'),
          Type.Literal('AUDIO_OBJECT_V2'),
          Type.Literal('BASIC_INTERACTION_V2'),
          Type.Literal('BLOG_POSTING_V2'),
          Type.Literal('BLOG_V2'),
          Type.Literal('BOOK_V2'),
          Type.Literal('BUY_ACTION_V2'),
          Type.Literal('CHECK_IN_ACTION_V2'),
          Type.Literal('CHECKIN_V2'),
          Type.Literal('COLLEXION_V2'),
          Type.Literal('COMMENT_ACTION_V2'),
          Type.Literal('COMMENT_V2'),
          Type.Literal('COMMUNICATE_ACTION_V2'),
          Type.Literal('CONSUME_ACTION_V2'),
          Type.Literal('CREATE_ACTION_V2'),
          Type.Literal('CREATIVE_WORK_V2'),
          Type.Literal('DISCOVER_ACTION_V2'),
          Type.Literal('DOCUMENT_OBJECT_V2'),
          Type.Literal('DRAWING_OBJECT_V2'),
          Type.Literal('DRIVE_OBJECT_V2'),
          Type.Literal('EMOTISHARE_V2'),
          Type.Literal('ENTRY_POINT_V2'),
          Type.Literal('EVENT_TIME_V2'),
          Type.Literal('EVENT_V2'),
          Type.Literal('FILE_OBJECT_V2'),
          Type.Literal('FIND_ACTION_V2'),
          Type.Literal('FINANCIAL_QUOTE_V2'),
          Type.Literal('FORM_OBJECT_V2'),
          Type.Literal('GEO_COORDINATES_V2'),
          Type.Literal('GOOGLE_OFFER_V2'),
          Type.Literal('HANGOUT_CHAT_MESSAGE'),
          Type.Literal('HANGOUT_QUOTE'),
          Type.Literal('HANGOUT_V2'),
          Type.Literal('HOA_PLUS_EVENT_V2'),
          Type.Literal('IMAGE_OBJECT_V2'),
          Type.Literal('INTERACT_ACTION_V2'),
          Type.Literal('INTERACTION_V2'),
          Type.Literal('LISTEN_ACTION_V2'),
          Type.Literal('LOCAL_BUSINESS_V2'),
          Type.Literal('LOCAL_PLUS_PHOTO_ALBUM_V2'),
          Type.Literal('MAGAZINE_V2'),
          Type.Literal('MEDIA_OBJECT_V2'),
          Type.Literal('MOBILE_APPLICATION_V2'),
          Type.Literal('MOVIE_V2'),
          Type.Literal('MUSIC_ALBUM_V2'),
          Type.Literal('MUSIC_GROUP_V2'),
          Type.Literal('MUSIC_PLAYLIST_V2'),
          Type.Literal('MUSIC_RECORDING_V2'),
          Type.Literal('NEWS_ARTICLE_V2'),
          Type.Literal('OFFER_V2'),
          Type.Literal('ORGANIZATION_V2'),
          Type.Literal('ORGANIZE_ACTION_V2'),
          Type.Literal('PERSON_V2'),
          Type.Literal('PLACE_REVIEW_V2'),
          Type.Literal('PLACE_V2'),
          Type.Literal('PLAN_ACTION_V2'),
          Type.Literal('PLAY_MUSIC_ALBUM_V2'),
          Type.Literal('PLAY_MUSIC_TRACK_V2'),
          Type.Literal('PLAY_OBJECT_V2'),
          Type.Literal('PLUS_AUDIO_V2'),
          Type.Literal('PLUS_EVENT_V2'),
          Type.Literal('PLUS_MEDIA_COLLECTION_V2'),
          Type.Literal('PLUS_MEDIA_OBJECT_V2'),
          Type.Literal('PLUS_PAGE_V2'),
          Type.Literal('PLUS_PHOTOS_ADDED_TO_COLLECTION_V2'),
          Type.Literal('PLUS_PHOTO_ALBUM_V2'),
          Type.Literal('PLUS_PHOTO_COLLECTION_V2'),
          Type.Literal('PLUS_PHOTO_V2'),
          Type.Literal('PLUS_POST_V2'),
          Type.Literal('PLUS_RESHARE_V2'),
          Type.Literal('PLUS_SOFTWARE_APPLICATION_V2'),
          Type.Literal('POLL_OPTION_V2'),
          Type.Literal('POLL_V2'),
          Type.Literal('POSTAL_ADDRESS_V2'),
          Type.Literal('PRESENTATION_OBJECT_V2'),
          Type.Literal('PRODUCT_REVIEW_V2'),
          Type.Literal('RATING_V2'),
          Type.Literal('REACT_ACTION_V2'),
          Type.Literal('RESERVATION_V2'),
          Type.Literal('RESERVE_ACTION_V2'),
          Type.Literal('REVIEW_V2'),
          Type.Literal('REVIEW_ACTION_V2'),
          Type.Literal('SOFTWARE_APPLICATION_V2'),
          Type.Literal('SPREADSHEET_OBJECT_V2'),
          Type.Literal('SQUARE_INVITE_V2'),
          Type.Literal('SQUARE_V2'),
          Type.Literal('STICKER_V2'),
          Type.Literal('STORY_V2'),
          Type.Literal('THING_V2'),
          Type.Literal('TRADE_ACTION_V2'),
          Type.Literal('DEPRECATED_TOUR_OBJECT_V2'),
          Type.Literal('TV_EPISODE_V2'),
          Type.Literal('TV_SERIES_V2'),
          Type.Literal('UPDATE_ACTION_V2'),
          Type.Literal('VIEW_ACTION_V2'),
          Type.Literal('VIDEO_OBJECT_V2'),
          Type.Literal('VIDEO_GALLERY_V2'),
          Type.Literal('WANT_ACTION_V2'),
          Type.Literal('WEB_PAGE_V2'),
          Type.Literal('WRITE_ACTION_V2'),
          Type.Literal('YOUTUBE_CHANNEL_V2'),
          Type.Literal('GOOGLE_USER_PHOTO_V2'),
          Type.Literal('GOOGLE_USER_PHOTO_ALBUM'),
          Type.Literal('GOOGLE_PHOTO_RECIPE'),
          Type.Literal('THING'),
          Type.Literal('CREATIVE_WORK'),
          Type.Literal('EVENT'),
          Type.Literal('INTANGIBLE'),
          Type.Literal('ORGANIZATION'),
          Type.Literal('PERSON'),
          Type.Literal('PLACE'),
          Type.Literal('PRODUCT'),
          Type.Literal('ARTICLE'),
          Type.Literal('BLOG_POSTING'),
          Type.Literal('NEWS_ARTICLE'),
          Type.Literal('SCHOLARLY_ARTICLE'),
          Type.Literal('BLOG'),
          Type.Literal('BOOK'),
          Type.Literal('COMMENT'),
          Type.Literal('ITEM_LIST'),
          Type.Literal('MAP'),
          Type.Literal('MEDIA_OBJECT'),
          Type.Literal('AUDIO_OBJECT'),
          Type.Literal('IMAGE_OBJECT'),
          Type.Literal('MUSIC_VIDEO_OBJECT'),
          Type.Literal('VIDEO_OBJECT'),
          Type.Literal('MOVIE'),
          Type.Literal('MUSIC_PLAYLIST'),
          Type.Literal('MUSIC_ALBUM'),
          Type.Literal('MUSIC_RECORDING'),
          Type.Literal('PAINTING'),
          Type.Literal('PHOTOGRAPH'),
          Type.Literal('RECIPE'),
          Type.Literal('REVIEW'),
          Type.Literal('SCULPTURE'),
          Type.Literal('SOFTWARE_APPLICATION'),
          Type.Literal('MOBILE_APPLICATION'),
          Type.Literal('WEB_APPLICATION'),
          Type.Literal('TV_EPISODE'),
          Type.Literal('TV_SEASON'),
          Type.Literal('TV_SERIES'),
          Type.Literal('WEB_PAGE'),
          Type.Literal('ABOUT_PAGE'),
          Type.Literal('CHECKOUT_PAGE'),
          Type.Literal('COLLECTION_PAGE'),
          Type.Literal('IMAGE_GALLERY'),
          Type.Literal('VIDEO_GALLERY'),
          Type.Literal('CONTACT_PAGE'),
          Type.Literal('ITEM_PAGE'),
          Type.Literal('PROFILE_PAGE'),
          Type.Literal('SEARCH_RESULTS_PAGE'),
          Type.Literal('WEB_PAGE_ELEMENT'),
          Type.Literal('SITE_NAVIGATION_ELEMENT'),
          Type.Literal('TABLE'),
          Type.Literal('WP_AD_BLOCK'),
          Type.Literal('WP_FOOTER'),
          Type.Literal('WP_HEADER'),
          Type.Literal('WP_SIDEBAR'),
          Type.Literal('APP_INVITE'),
          Type.Literal('EMOTISHARE'),
          Type.Literal('BUSINESS_EVENT'),
          Type.Literal('CHILDRENS_EVENT'),
          Type.Literal('COMEDY_EVENT'),
          Type.Literal('DANCE_EVENT'),
          Type.Literal('EDUCATION_EVENT'),
          Type.Literal('FESTIVAL'),
          Type.Literal('FOOD_EVENT'),
          Type.Literal('LITERARY_EVENT'),
          Type.Literal('MUSIC_EVENT'),
          Type.Literal('SALE_EVENT'),
          Type.Literal('SOCIAL_EVENT'),
          Type.Literal('SPORTS_EVENT'),
          Type.Literal('THEATER_EVENT'),
          Type.Literal('VISUAL_ARTS_EVENT'),
          Type.Literal('RESERVATION'),
          Type.Literal('TRAVEL_EVENT'),
          Type.Literal('CORPORATION'),
          Type.Literal('EDUCATIONAL_ORGANIZATION'),
          Type.Literal('COLLEGE_OR_UNIVERSITY'),
          Type.Literal('ELEMENTARY_SCHOOL'),
          Type.Literal('HIGH_SCHOOL'),
          Type.Literal('MIDDLE_SCHOOL'),
          Type.Literal('PRESCHOOL'),
          Type.Literal('SCHOOL'),
          Type.Literal('GOVERNMENT_ORGANIZATION'),
          Type.Literal('LOCAL_BUSINESS'),
          Type.Literal('ANIMAL_SHELTER'),
          Type.Literal('AUTOMOTIVE_BUSINESS'),
          Type.Literal('AUTO_BODY_SHOP'),
          Type.Literal('AUTO_DEALER'),
          Type.Literal('AUTO_PARTS_STORE'),
          Type.Literal('AUTO_RENTAL'),
          Type.Literal('AUTO_REPAIR'),
          Type.Literal('AUTO_WASH'),
          Type.Literal('GAS_STATION'),
          Type.Literal('MOTORCYCLE_DEALER'),
          Type.Literal('MOTORCYCLE_REPAIR'),
          Type.Literal('CHILD_CARE'),
          Type.Literal('DRY_CLEANING_OR_LAUNDRY'),
          Type.Literal('EMERGENCY_SERVICE'),
          Type.Literal('FIRE_STATION'),
          Type.Literal('HOSPITAL'),
          Type.Literal('POLICE_STATION'),
          Type.Literal('EMPLOYMENT_AGENGY'),
          Type.Literal('ENTERTAINMENT_BUSINESS'),
          Type.Literal('ADULT_ENTERTAINMENT'),
          Type.Literal('AMUSEMENT_PARK'),
          Type.Literal('ART_GALLERY'),
          Type.Literal('CASINO'),
          Type.Literal('COMEDY_CLUB'),
          Type.Literal('MOVIE_THEATER'),
          Type.Literal('NIGHT_CLUB'),
          Type.Literal('FINANCIAL_SERVICE'),
          Type.Literal('ACCOUNTING_SERVICE'),
          Type.Literal('AUTOMATED_TELLER'),
          Type.Literal('BANK_OR_CREDIT_UNION'),
          Type.Literal('INSURANCE_AGENCY'),
          Type.Literal('FOOD_ESTABLISHMENT'),
          Type.Literal('BAKERY'),
          Type.Literal('BAR_OR_PUB'),
          Type.Literal('BREWERY'),
          Type.Literal('CAFE_OR_COFFEE_SHOP'),
          Type.Literal('FAST_FOOD_RESTAURANT'),
          Type.Literal('ICE_CREAM_SHOP'),
          Type.Literal('RESTAURANT'),
          Type.Literal('WINERY'),
          Type.Literal('GOVERNMENT_OFFICE'),
          Type.Literal('POST_OFFICE'),
          Type.Literal('HEALTH_AND_BEAUTY_BUSINESS'),
          Type.Literal('BEAUTY_SALON'),
          Type.Literal('DAY_SPA'),
          Type.Literal('HAIR_SALON'),
          Type.Literal('HEALTH_CLUB'),
          Type.Literal('NAIL_SALON'),
          Type.Literal('TATTOO_PARLOR'),
          Type.Literal('HOME_AND_CONSTRUCTION_BUSINESS'),
          Type.Literal('ELECTRICIAN'),
          Type.Literal('GENERAL_CONTRACTOR'),
          Type.Literal('HVAC_BUSINESS'),
          Type.Literal('HOUSE_PAINTER'),
          Type.Literal('LOCKSMITH'),
          Type.Literal('MOVING_COMPANY'),
          Type.Literal('PLUMBER'),
          Type.Literal('ROOFING_CONTRACTOR'),
          Type.Literal('INTERNET_CAFE'),
          Type.Literal('LIBRARY'),
          Type.Literal('LODGING_BUSINESS'),
          Type.Literal('BED_AND_BREAKFAST'),
          Type.Literal('HOSTEL'),
          Type.Literal('HOTEL'),
          Type.Literal('MOTEL'),
          Type.Literal('MEDICAL_ORGANIZATION'),
          Type.Literal('DENTIST'),
          Type.Literal('MEDICAL_CLINIC'),
          Type.Literal('OPTICIAN'),
          Type.Literal('PHARMACY'),
          Type.Literal('PHYSICIAN'),
          Type.Literal('VETERINARY_CARE'),
          Type.Literal('PROFESSIONAL_SERVICE'),
          Type.Literal('ATTORNEY'),
          Type.Literal('NOTARY'),
          Type.Literal('RADIO_STATION'),
          Type.Literal('REAL_ESTATE_AGENT'),
          Type.Literal('RECYCLING_CENTER'),
          Type.Literal('SELF_STORAGE'),
          Type.Literal('SHOPPING_CENTER'),
          Type.Literal('SPORTS_ACTIVITY_LOCATION'),
          Type.Literal('BOWLING_ALLEY'),
          Type.Literal('EXERCISE_GYM'),
          Type.Literal('GOLF_COURSE'),
          Type.Literal('PUBLIC_SWIMMING_POOL'),
          Type.Literal('SKI_RESORT'),
          Type.Literal('SPORTS_CLUB'),
          Type.Literal('STADIUM_OR_ARENA'),
          Type.Literal('TENNIS_COMPLEX'),
          Type.Literal('STORE'),
          Type.Literal('BIKE_STORE'),
          Type.Literal('BOOK_STORE'),
          Type.Literal('CLOTHING_STORE'),
          Type.Literal('COMPUTER_STORE'),
          Type.Literal('CONVENIENCE_STORE'),
          Type.Literal('DEPARTMENT_STORE'),
          Type.Literal('ELECTRONICS_STORE'),
          Type.Literal('FLORIST'),
          Type.Literal('FURNITURE_STORE'),
          Type.Literal('GARDEN_STORE'),
          Type.Literal('GROCERY_STORE'),
          Type.Literal('HARDWARE_STORE'),
          Type.Literal('HOBBY_SHOP'),
          Type.Literal('HOME_GOODS_STORE'),
          Type.Literal('JEWELRY_STORE'),
          Type.Literal('LIQUOR_STORE'),
          Type.Literal('MENS_CLOTHING_STORE'),
          Type.Literal('MOBILE_PHONE_STORE'),
          Type.Literal('MOVIE_RENTAL_STORE'),
          Type.Literal('MUSIC_STORE'),
          Type.Literal('OFFICE_EQUIPMENT_STORE'),
          Type.Literal('OUTLET_STORE'),
          Type.Literal('PAWN_SHOP'),
          Type.Literal('PET_STORE'),
          Type.Literal('SHOE_STORE'),
          Type.Literal('SPORTING_GOODS_STORE'),
          Type.Literal('TIRE_SHOP'),
          Type.Literal('TOY_STORE'),
          Type.Literal('WHOLESALE_STORE'),
          Type.Literal('TELEVISION_STATION'),
          Type.Literal('TOURIST_INFORMATION_CENTER'),
          Type.Literal('TRAVEL_AGENCY'),
          Type.Literal('PERFORMING_GROUP'),
          Type.Literal('MUSIC_GROUP'),
          Type.Literal('ADMINISTRATIVE_AREA'),
          Type.Literal('CITY'),
          Type.Literal('COUNTRY'),
          Type.Literal('STATE'),
          Type.Literal('CIVIC_STRUCTURE'),
          Type.Literal('AIRPORT'),
          Type.Literal('AQUARIUM'),
          Type.Literal('BEACH'),
          Type.Literal('BUS_STATION'),
          Type.Literal('BUS_STOP'),
          Type.Literal('CAMPGROUND'),
          Type.Literal('CEMETERY'),
          Type.Literal('CREMATORIUM'),
          Type.Literal('EVENT_VENUE'),
          Type.Literal('GOVERNMENT_BUILDING'),
          Type.Literal('CITY_HALL'),
          Type.Literal('COURTHOUSE'),
          Type.Literal('DEFENCE_ESTABLISHMENT'),
          Type.Literal('EMBASSY'),
          Type.Literal('LEGISLATIVE_BUILDING'),
          Type.Literal('MUSEUM'),
          Type.Literal('MUSIC_VENUE'),
          Type.Literal('PARK'),
          Type.Literal('PARKING_FACILITY'),
          Type.Literal('PERFORMING_ARTS_THEATER'),
          Type.Literal('PLACE_OF_WORSHIP'),
          Type.Literal('BUDDHIST_TEMPLE'),
          Type.Literal('CATHOLIC_CHURCH'),
          Type.Literal('CHURCH'),
          Type.Literal('HINDU_TEMPLE'),
          Type.Literal('MOSQUE'),
          Type.Literal('SYNAGOGUE'),
          Type.Literal('PLAYGROUND'),
          Type.Literal('R_V_PARK'),
          Type.Literal('RESIDENCE'),
          Type.Literal('APARTMENT_COMPLEX'),
          Type.Literal('GATED_RESIDENCE_COMMUNITY'),
          Type.Literal('SINGLE_FAMILY_RESIDENCE'),
          Type.Literal('TOURIST_ATTRACTION'),
          Type.Literal('SUBWAY_STATION'),
          Type.Literal('TAXI_STAND'),
          Type.Literal('TRAIN_STATION'),
          Type.Literal('ZOO'),
          Type.Literal('LANDFORM'),
          Type.Literal('BODY_OF_WATER'),
          Type.Literal('CANAL'),
          Type.Literal('LAKE_BODY_OF_WATER'),
          Type.Literal('OCEAN_BODY_OF_WATER'),
          Type.Literal('POND'),
          Type.Literal('RESERVOIR'),
          Type.Literal('RIVER_BODY_OF_WATER'),
          Type.Literal('SEA_BODY_OF_WATER'),
          Type.Literal('WATERFALL'),
          Type.Literal('CONTINENT'),
          Type.Literal('MOUNTAIN'),
          Type.Literal('VOLCANO'),
          Type.Literal('LANDMARKS_OR_HISTORICAL_BUILDINGS'),
          Type.Literal('USER_INTERACTION'),
          Type.Literal('USER_PLUS_ONES'),
          Type.Literal('ENUMERATION'),
          Type.Literal('BOOK_FORMAT_TYPE'),
          Type.Literal('ITEM_AVAILABILITY'),
          Type.Literal('OFFER_ITEM_CONDITION'),
          Type.Literal('JOB_POSTING'),
          Type.Literal('LANGUAGE'),
          Type.Literal('OFFER'),
          Type.Literal('QUANTITY'),
          Type.Literal('DISTANCE'),
          Type.Literal('DURATION'),
          Type.Literal('ENERGY'),
          Type.Literal('MASS'),
          Type.Literal('RATING'),
          Type.Literal('AGGREGATE_RATING'),
          Type.Literal('STRUCTURED_VALUE'),
          Type.Literal('CONTACT_POINT'),
          Type.Literal('POSTAL_ADDRESS'),
          Type.Literal('GEO_COORDINATES'),
          Type.Literal('GEO_SHAPE'),
          Type.Literal('NUTRITION_INFORMATION'),
          Type.Literal('PRESENTATION_OBJECT'),
          Type.Literal('DOCUMENT_OBJECT'),
          Type.Literal('SPREADSHEET_OBJECT'),
          Type.Literal('FORM_OBJECT'),
          Type.Literal('DRAWING_OBJECT'),
          Type.Literal('PLACE_REVIEW'),
          Type.Literal('FILE_OBJECT'),
          Type.Literal('PLAY_MUSIC_TRACK'),
          Type.Literal('PLAY_MUSIC_ALBUM'),
          Type.Literal('MAGAZINE'),
          Type.Literal('CAROUSEL_FRAME'),
          Type.Literal('PLUS_EVENT'),
          Type.Literal('HANGOUT'),
          Type.Literal('HANGOUT_BROADCAST'),
          Type.Literal('HANGOUT_CONSUMER'),
          Type.Literal('CHECKIN'),
          Type.Literal('EXAMPLE_OBJECT'),
          Type.Literal('SQUARE'),
          Type.Literal('SQUARE_INVITE'),
          Type.Literal('PLUS_PHOTO'),
          Type.Literal('PLUS_PHOTO_ALBUM'),
          Type.Literal('LOCAL_PLUS_PHOTO_ALBUM'),
          Type.Literal('PRODUCT_REVIEW'),
          Type.Literal('FINANCIAL_QUOTE'),
          Type.Literal('DEPRECATED_TOUR_OBJECT'),
          Type.Literal('PLUS_PAGE'),
          Type.Literal('GOOGLE_CHART'),
          Type.Literal('PLUS_PHOTOS_ADDED_TO_COLLECTION'),
          Type.Literal('RECOMMENDED_PEOPLE'),
          Type.Literal('PLUS_POST'),
          Type.Literal('DATE'),
          Type.Literal('DRIVE_OBJECT_COLLECTION'),
          Type.Literal('NEWS_MEDIA_ORGANIZATION'),
          Type.Literal('DYNAMITE_ATTACHMENT_METADATA'),
          Type.Literal('DYNAMITE_MESSAGE_METADATA'),
        ]),
        {
          description:
            'The first value in `type` determines which extension field will be set. When creating an EmbedClientItem, you only need to set the first (primary) type in this field. When the server receives the item, it will populate the full type list using the parent annotations in the ItemType enum.',
        },
      ),
    ),
  },
  {
    ref: 'EmbedClientItem',
    description:
      'Represents an embedded object in an update. This is a wrapper class that can contain a single specific item proto in an extension field. Think of it as a base class like `Message` in Java. Each item proto must declare that it extends this proto: message ExampleObject { option (item_type) = EXAMPLE_OBJECT; extend EmbedClientItem { optional ExampleObject example_object = ; } } See go/es-embeds for details.',
  },
)

export type EmbedClientItem = Static<typeof EmbedClientItemSchema>

export const SocialCommonAttachmentAttachmentSchema = Type.Object(
  {
    embedItem: Type.Optional(EmbedClientItemSchema),
    id: Type.Optional(
      Type.String({
        description:
          'An id to uniquely identify an attachment when several attachments are in a collection.',
      }),
    ),
  },
  {
    ref: 'SocialCommonAttachmentAttachment',
    description:
      'An Attachment represents a linked entity associated with a piece of social content. This may be a 1st-party or 3rd-party entity. In the Papyrus context, an Attachment is part of a Cent, and sits alongside the main content of the cent, which is represented as a sequence of Segments. Right now an Attachment is just a wrapper around an Embed, but we provide the extra layer of abstraction since, as Embeds move to separate storage in Briefcase, we may want to add additional fields that are not part of the Embed proper, but that (for example) relate to the usage of the linked content within the particular post/cent.',
  },
)

export type SocialCommonAttachmentAttachment = Static<typeof SocialCommonAttachmentAttachmentSchema>

export const FormattingSchema = Type.Object(
  {
    bold: Type.Optional(Type.Boolean()),
    highlight: Type.Optional(
      Type.Boolean({
        description:
          'This indicates that the segment should be rendered as highlighted or visually emphasized.',
      }),
    ),
    italics: Type.Optional(Type.Boolean()),
    strikethrough: Type.Optional(Type.Boolean()),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN_STYLE'),
          Type.Literal('HEADING_1'),
          Type.Literal('HEADING_2'),
          Type.Literal('HEADING_3'),
          Type.Literal('HEADING_4'),
        ],
        {
          description:
            'If set, this indicates that the segment should be rendered with the specified style. The absence of an explicit style represents "no style", i.e. the segment can be rendered with the default style chosen by the application.',
        },
      ),
    ),
    underline: Type.Optional(Type.Boolean()),
  },
  { ref: 'Formatting', description: 'Formatting information for a segment.' },
)

export type Formatting = Static<typeof FormattingSchema>

export const HashtagDataSchema = Type.Object(
  { searchText: Type.Optional(Type.String()) },
  {
    ref: 'HashtagData',
    description:
      'Hashtag metadata, for HASHTAG segments. For a hashtag, the "text" field should contain the display text, and the search_text field should represent the topic being referenced, without the hash symbol; for example, we might have: text = "#Google" hashtag_data.search_text = "Google" Another example: text = "#pikachu" hashtag_data.search_text = "Pokemon" Both strings should be considered part of the searchable text. In go/sbe, both are indexed and searchable.',
  },
)

export type HashtagData = Static<typeof HashtagDataSchema>

export const LinkDataSchema = Type.Object(
  {
    attachment: Type.Optional(SocialCommonAttachmentAttachmentSchema),
    attachmentRenderHint: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACHMENT_RENDER_HINT_UNKNOWN'),
          Type.Literal('ATTACHMENT_RENDER_HINT_AFTER'),
          Type.Literal('ATTACHMENT_RENDER_HINT_INTERLEAVED'),
        ],
        {
          description:
            'The hint to use when rendering the associated attachment. Ignored if there is no associated attachment.',
        },
      ),
    ),
    displayUrl: Type.Optional(
      Type.String({
        description:
          "If we wish to show the user a different (e.g. shortened) version of the URL for display purposes, then that version should be set here. If this field isn't set, link_target will be used for both purposes.",
      }),
    ),
    linkTarget: Type.Optional(
      Type.String({
        description:
          'link_target is the URL to navigate to when clicked. This could be the original URL, or a URL signed by the GWS URL signing service.',
      }),
    ),
    linkType: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN_LINK_TYPE'), Type.Literal('SELF_LINK')], {
        description:
          'LinkType is an optional field that provides additional information regarding link target. For example, link type can be identified as the SELF_LINK when the request was executed from the same link as the link target.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Title is an optional field that provides a short string that describes the link or its destination. User interfaces often use title as a tooltip or for accessibility purposes. However, they are of course free to present this data in any form. This field is plain text.',
      }),
    ),
  },
  {
    ref: 'LinkData',
    description:
      'Link metadata, for LINK segments. Anchor text should be stored in the "text" field of the Segment, which can also serve as a fallback.',
  },
)

export type LinkData = Static<typeof LinkDataSchema>

export const CapTokenHolderProtoSchema = Type.Object(
  {
    tokenHmacSha1Prefix: Type.Optional(
      Type.String({
        description:
          "The hash of the corresponding capability token. The value is defined to be identical to the one in acl.proto's CapTokenMetadata: 10-byte prefix of HMAC-SHA1 of the token. The HMAC key is the following fixed (non-secret) 512-bit value: 79b1c8f4 82baf523 b8a9ab4a e960f438 c45be041 11f1f222 e8a3f64d aeb05e3d c3576acc ec649194 aede422c 4e48e0d1 ff21234a a6ed6b49 a7fa592e efd7bba3",
      }),
    ),
  },
  {
    ref: 'CapTokenHolderProto',
    description:
      'Represents a principal which possesses a particular secret string whose cryptographic hash is specified here. CapTokens ("Capability Tokens") are used in ACLProto. It\'s expected that ACLs with CapTokenHolders will strongly enforce them by Keystore-wrapping crypto keys for the corresponding CapTokens.',
  },
)

export type CapTokenHolderProto = Static<typeof CapTokenHolderProtoSchema>

export const ChatProtoSchema = Type.Object(
  {
    chatId: Type.Optional(
      Type.String({
        description: 'Chat IDs consist of alphanumeric characters and colons. Currently required.',
      }),
    ),
    memberType: Type.Optional(
      Type.Integer({
        description:
          'The type of Chat members to consider, e.g. "all members" vs. "invitee" These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See chat.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with chat. Currently required.',
      }),
    ),
  },
  {
    ref: 'ChatProto',
    description:
      'Represents the invitees or other users associated with a Babel Chat (see http://goto/babel). Corresponds to GroupType CHAT in //social/graph/storage/proto/data.proto.',
  },
)

export type ChatProto = Static<typeof ChatProtoSchema>

export const CircleProtoSchema = Type.Object(
  {
    circleId: Type.Optional(
      Type.String({
        description:
          "Circle ID is unique only relative to the owner's Gaia ID. Currently required.",
      }),
    ),
    ownerGaiaId: Type.Optional(
      Type.String({ description: 'The owner of the circle. Currently required.' }),
    ),
    requiredConsistencyTimestampUsec: Type.Optional(
      Type.String({
        description:
          'If present, then tests for membership in this circle must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this circle supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      }),
    ),
  },
  {
    ref: 'CircleProto',
    description:
      'Represents a Google+ Circle. Currently (12/2011), a Circle is identical to the ContactGroup with matching parameters, but Circle must only be used for true Circles and not other Focus groups, and should be preferred over ContactGroup where applicable. Soon it may become more efficient to check membership in a Circle than in a ContactGroup (see http://go/superglue). Support for this principal type is currently (12/2011) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  },
)

export type CircleProto = Static<typeof CircleProtoSchema>

export const CloudPrincipalProtoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Format: "{identity-pool}:{subject}#" Details: go/cloud-principal-identifiers',
      }),
    ),
  },
  {
    ref: 'CloudPrincipalProto',
    description: 'Principal associated with a Cloud Principal representing third party user.',
  },
)

export type CloudPrincipalProto = Static<typeof CloudPrincipalProtoSchema>

export const ContactGroupProtoSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.String({ description: "Group ID is unique only relative to the owner's Gaia ID." }),
    ),
    ownerGaiaId: Type.Optional(Type.String()),
    requiredConsistencyTimestampUsec: Type.Optional(
      Type.String({
        description:
          'If present, then tests for membership in this ContactGroup must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this group supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      }),
    ),
  },
  {
    ref: 'ContactGroupProto',
    description:
      'A group of contacts for a given user, as described in http://cs/p#google3/focus/backend/proto/backend.proto Historically (and in still-existing ACLs), this was used to represent Google+ circles as well as contact groups, but this use is now deprecated. New code should use the CIRCLE principal type to represent Google+ circles.',
  },
)

export type ContactGroupProto = Static<typeof ContactGroupProtoSchema>

export const EmailOwnerProtoSchema = Type.Object(
  { email: Type.Optional(Type.String()) },
  {
    ref: 'EmailOwnerProto',
    description:
      'Represents a verified owner of the given email address. Note that a single address may have many owners, and a single user may own many addresses. (All lower-case, in display form -- see com.google.gaia.client.GaiaEmail)',
  },
)

export type EmailOwnerProto = Static<typeof EmailOwnerProtoSchema>

export const EventProtoSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.String({
        description: 'Event IDs consist of alphanumeric characters and colons. Currently required.',
      }),
    ),
    memberType: Type.Optional(
      Type.Integer({
        description:
          'The type of Event members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See event.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with event. Currently required.',
      }),
    ),
  },
  {
    ref: 'EventProto',
    description:
      'Represents the invitees or other users associated with a Google+ Event (see http://goto/events-backend-design).',
  },
)

export type EventProto = Static<typeof EventProtoSchema>

export const GaiaGroupProtoSchema = Type.Object(
  { groupId: Type.Optional(Type.String()) },
  { ref: 'GaiaGroupProto' },
)

export type GaiaGroupProto = Static<typeof GaiaGroupProtoSchema>

export const GaiaUserProtoSchema = Type.Object(
  { userId: Type.Optional(Type.String()) },
  {
    ref: 'GaiaUserProto',
    description:
      'A Gaia account, which may represent a user, device, service account, etc. For prod (@prod.google.com) accounts, use MdbUserProto instead.',
  },
)

export type GaiaUserProto = Static<typeof GaiaUserProtoSchema>

export const HostProtoSchema = Type.Object(
  {
    hostName: Type.Optional(Type.String({ description: 'Lower-case, fully qualified hostname.' })),
    hostOwner: Type.Optional(
      Type.String({
        description:
          "If present, then any checks that compare this Principal to LOAS peer info must confirm the peer's machine owner is equal to 'host_owner'. If absent, then any peer machine owner is acceptable.",
      }),
    ),
  },
  {
    ref: 'HostProto',
    description:
      'Represents a single host. Optionally, the MDB owner of the host can be specified.',
  },
)

export type HostProto = Static<typeof HostProtoSchema>

export const LdapGroupProtoSchema = Type.Object(
  { groupName: Type.Optional(Type.String()) },
  { ref: 'LdapGroupProto' },
)

export type LdapGroupProto = Static<typeof LdapGroupProtoSchema>

export const LdapUserProtoSchema = Type.Object(
  { userName: Type.Optional(Type.String()) },
  { ref: 'LdapUserProto' },
)

export type LdapUserProto = Static<typeof LdapUserProtoSchema>

export const MdbGroupProtoSchema = Type.Object(
  { groupName: Type.Optional(Type.String()) },
  {
    ref: 'MdbGroupProto',
    description:
      'An entity from the MDB namespace that is to be interpreted as a group. If using this for authorization, you should do an exact match of the peer role against group_name or any of the names in the Chubby expansion of the MDB group named group_name.',
  },
)

export type MdbGroupProto = Static<typeof MdbGroupProtoSchema>

export const MdbUserProtoSchema = Type.Object(
  {
    gaiaId: Type.Optional(
      Type.String({
        description:
          'Do not set this field. Contact credentials-eng@ if you believe you absolutely need to use it. This is the @prod.google.com Gaia ID that corresponds to the MDB user, see go/authn-merge for details. This field may always be safely ignored when performing an authorization check.',
      }),
    ),
    userName: Type.Optional(Type.String()),
  },
  {
    ref: 'MdbUserProto',
    description:
      'An entity from the MDB namespace that is to be interpreted as a user. If using this for authorization, you should only do an exact match on the peer role against user_name.',
  },
)

export type MdbUserProto = Static<typeof MdbUserProtoSchema>

export const OAuthConsumerProtoSchema = Type.Object(
  { domain: Type.Optional(Type.String()) },
  {
    ref: 'OAuthConsumerProto',
    description:
      "Represents an OAuth consumer, a/k/a AuthSub target. These principals are identified by domain name (e.g., example.com). Historically, Dasher domain GAIA group IDs have been used instead, but that doesn't work: http://go/tricky-gaia-ids",
  },
)

export type OAuthConsumerProto = Static<typeof OAuthConsumerProtoSchema>

export const PostiniUserProtoSchema = Type.Object(
  { postiniUserId: Type.Optional(Type.String()) },
  {
    ref: 'PostiniUserProto',
    description:
      'See http://s/?fileprint=//depot/google3/security/authentication/postini/auth_token.proto',
  },
)

export type PostiniUserProto = Static<typeof PostiniUserProtoSchema>

export const RbacRoleProtoSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    objectId: Type.Optional(Type.String()),
    rbacNamespace: Type.Optional(Type.String({ description: 'DEPRECATED as of 01.11.2019' })),
    rbacRoleName: Type.Optional(
      Type.String({
        description:
          'Format: "role/z?" - "role" is the Sphinx globally unique name of the Sphinx role that provisions the RBAC role. - "/z?" suffix indicates which Zanzibar environment stores the role membership data ("/zd": dev, "/zs": staging, "/zp": prod, "/zt": local test instance). Example: "mysystem_myrole/zp"',
      }),
    ),
  },
  {
    ref: 'RbacRoleProto',
    description:
      'Principal associated with a given RBAC role. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  },
)

export type RbacRoleProto = Static<typeof RbacRoleProtoSchema>

export const RbacSubjectProtoSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({ description: 'Format "username" without "@domain", e.g., "bogdand".' }),
    ),
  },
  {
    ref: 'RbacSubjectProto',
    description:
      'Principal associated with a given RBAC subject. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  },
)

export type RbacSubjectProto = Static<typeof RbacSubjectProtoSchema>

export const ResourceRoleProtoSchema = Type.Object(
  {
    applicationId: Type.Optional(Type.String()),
    objectId: Type.Optional(Type.String()),
    objectPart: Type.Optional(Type.String()),
    roleId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ResourceRoleProto',
    description:
      "A type of sharing target that points to some resource's ACL. Used to refer to the set of Principals that have the given privilege ('role_id') for the given resource ('application_id', 'object_id', 'object_part'). The meaning of 'role_id' is interpreted only by implementations of AclRpcService and is usually dependent on 'application_id' All fields except object_part are required. If present, object_part must be non-empty.",
  },
)

export type ResourceRoleProto = Static<typeof ResourceRoleProtoSchema>

export const SigningKeyPossessorProtoSchema = Type.Object(
  {
    keymasterKeyType: Type.Optional(
      Type.Integer({
        description: 'This value must be from the KeyMetadata.Type enum in keymaster.proto.',
      }),
    ),
    serializedVerificationKey: Type.Optional(
      Type.String({
        description: 'The actual verification key bytes corresponding to the above type.',
      }),
    ),
    serializedVerificationKeyset: Type.Optional(
      Type.String({
        description:
          'The binary serialized Keymaster SerializedReader of a public keyset. The keyset must contain exactly one key. N.B.: If this field is populated, serialized_verification_key should be set to the empty string and keymaster_key_type should be set to zero.',
      }),
    ),
  },
  {
    ref: 'SigningKeyPossessorProto',
    description:
      'Represents a principal who possesses a signing key corresponding to the verification key or keyset described here.',
  },
)

export type SigningKeyPossessorProto = Static<typeof SigningKeyPossessorProtoSchema>

export const SimpleSecretLabelProtoSchema = Type.Object(
  {
    capabilityId: Type.Optional(
      Type.Integer({
        description:
          "***DEPRECATED (3-Oct-2011) *** This field should be deleted when code stops using CAP_TOKEN labels. Used when type = CAP_TOKEN. When a CAP_TOKEN label appears in a SimpleSecretHolder Principal, |capability_id| must be filled in to identify one of the capabilities on the ACL. When a CAP_TOKEN label appears in a SimpleSecret Authenticator, it is NOT necessary to fill in |capability_id| -- ACL Service will find the ID by searching all capabilities on the ACL for one associated with the token given by the SimpleSecret's secret data. If |capability_id| is specified, though, then the Authenticator will only be accepted if it actually matches that particular token ID.",
      }),
    ),
    genericLabel: Type.Optional(Type.String({ description: 'Used when type = GENERIC_SECRET' })),
    inviteId: Type.Optional(Type.String({ description: 'Used when type == INVITE.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID'),
          Type.Literal('AUTH_KEY'),
          Type.Literal('INVITE'),
          Type.Literal('GENERIC_SECRET'),
          Type.Literal('CAP_TOKEN'),
          Type.Literal('REKE'),
        ],
        { description: 'This is optional because required enums cannot be extended.' },
      ),
    ),
  },
  {
    ref: 'SimpleSecretLabelProto',
    description:
      'SimpleSecretProto (in authenticator.proto) and SimpleSecretHolderProto (below) share the notion of a "label", which identifies a particular secret without (hopefully) revealing the secret. Note that a SimpleSecretLabel only disambiguates between secrets used to get access to some particular object. Two different secrets that apply to two different objects could have the same label. For example, in the common sharing model, each object has no more than one "auth key". Therefore, the label for an auth key simply has type = AUTH_KEY with no additional information. In theory, we could add some sort of resource ID to SimpleSecretLabel to make it more explicit. However, in practice, this is never really needed. A SimpleSecret for one object is never used to authorize a request on some other object, so there is no ambiguity. Also, since SimpleSecrets must obviously be unguessable, there is no risk that a SimpleSecret intended for one object will accidentally grant access to another.',
  },
)

export type SimpleSecretLabelProto = Static<typeof SimpleSecretLabelProtoSchema>

export const SimpleSecretHolderProtoSchema = Type.Object(
  { label: Type.Optional(SimpleSecretLabelProtoSchema) },
  {
    ref: 'SimpleSecretHolderProto',
    description:
      'Represents a principal which possesses a particular, presumably secret, string. Useful for things like "auth keys," used for anonymous sharing. Since representing this principal with the actual secret included reveals the secret, it\'s best if the requisite condition is enforced in some other way, for example via Keystore wrapping attributes (Keystore will unwrap only if the specified secret, aka "attribute", is presented). All that\'s stored here is an identifying label.',
  },
)

export type SimpleSecretHolderProto = Static<typeof SimpleSecretHolderProtoSchema>

export const SocialGraphNodeProtoSchema = Type.Object(
  {
    sgnDomain: Type.Optional(
      Type.String({
        description:
          "The fields from ccc/socialgraph/socialgraphnode.proto:SgnNode that uniquely identify a social graph node. The 'ident' field is not included here because its value can be changed.",
      }),
    ),
    sgnPk: Type.Optional(Type.String()),
  },
  {
    ref: 'SocialGraphNodeProto',
    description:
      'Represents a user pseudonym. Pseudonyms are linked accounts on Google and third-party services (e.g. YouTube or Twitter) and are described by a Social Graph Node.',
  },
)

export type SocialGraphNodeProto = Static<typeof SocialGraphNodeProtoSchema>

export const SquareProtoSchema = Type.Object(
  {
    memberType: Type.Optional(
      Type.Integer({
        description:
          'The type of Square members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See square.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with square. Currently required.',
      }),
    ),
    squareId: Type.Optional(Type.String({ description: 'Currently required.' })),
  },
  {
    ref: 'SquareProto',
    description:
      'Represents the set of members (of a given type) in a Google+ Square (see http://go/squares). A Square with default member_type is currently (1/2012) identical to the GaiaGroup with the same ID, but that is expected to change soon (see http://go/superglue). Support for this principal type is currently (1/2012) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  },
)

export type SquareProto = Static<typeof SquareProtoSchema>

export const YoutubeUserProtoSchema = Type.Object(
  { youtubeUserId: Type.Optional(Type.String()) },
  { ref: 'YoutubeUserProto' },
)

export type YoutubeUserProto = Static<typeof YoutubeUserProtoSchema>

export const ZwiebackSessionProtoSchema = Type.Object(
  { zwiebackSessionId: Type.Optional(Type.String()) },
  {
    ref: 'ZwiebackSessionProto',
    description:
      'See go/zwieback. New uses of Zwieback sessions must be approved via go/zwieback-request.',
  },
)

export type ZwiebackSessionProto = Static<typeof ZwiebackSessionProtoSchema>

export const PrincipalProtoSchema = Type.Object(
  {
    allAuthenticatedUsers: Type.Optional(AllAuthenticatedUsersProtoSchema),
    capTokenHolder: Type.Optional(CapTokenHolderProtoSchema),
    chat: Type.Optional(ChatProtoSchema),
    circle: Type.Optional(CircleProtoSchema),
    cloudPrincipal: Type.Optional(CloudPrincipalProtoSchema),
    contactGroup: Type.Optional(ContactGroupProtoSchema),
    emailOwner: Type.Optional(EmailOwnerProtoSchema),
    event: Type.Optional(EventProtoSchema),
    gaiaGroup: Type.Optional(GaiaGroupProtoSchema),
    gaiaUser: Type.Optional(GaiaUserProtoSchema),
    host: Type.Optional(HostProtoSchema),
    ldapGroup: Type.Optional(LdapGroupProtoSchema),
    ldapUser: Type.Optional(LdapUserProtoSchema),
    mdbGroup: Type.Optional(MdbGroupProtoSchema),
    mdbUser: Type.Optional(MdbUserProtoSchema),
    oauthConsumer: Type.Optional(OAuthConsumerProtoSchema),
    postiniUser: Type.Optional(PostiniUserProtoSchema),
    rbacRole: Type.Optional(RbacRoleProtoSchema),
    rbacSubject: Type.Optional(RbacSubjectProtoSchema),
    resourceRole: Type.Optional(ResourceRoleProtoSchema),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('INVALID'),
          Type.Literal('GAIA_USER'),
          Type.Literal('GAIA_GROUP'),
          Type.Literal('LDAP_USER'),
          Type.Literal('LDAP_GROUP'),
          Type.Literal('MDB_USER'),
          Type.Literal('MDB_GROUP'),
          Type.Literal('POSTINI_USER'),
          Type.Literal('CONTACT_GROUP'),
          Type.Literal('SIMPLE_SECRET_HOLDER'),
          Type.Literal('SIGNING_KEY_POSSESSOR'),
          Type.Literal('ALL_AUTHENTICATED_USERS'),
          Type.Literal('OAUTH_CONSUMER'),
          Type.Literal('HOST'),
          Type.Literal('SOCIAL_GRAPH_NODE'),
          Type.Literal('EMAIL_OWNER'),
          Type.Literal('CAP_TOKEN_HOLDER'),
          Type.Literal('CIRCLE'),
          Type.Literal('SQUARE'),
          Type.Literal('EVENT'),
          Type.Literal('RESOURCE_ROLE'),
          Type.Literal('CHAT'),
          Type.Literal('YOUTUBE_USER'),
          Type.Literal('UNUSED_ZWIEBACK_SESSION'),
          Type.Literal('ZWIEBACK_SESSION'),
          Type.Literal('RBAC_ROLE'),
          Type.Literal('RBAC_SUBJECT'),
          Type.Literal('CLOUD_PRINCIPAL'),
        ],
        {
          description:
            'This is only optional because required enums cannot be extended. Currently required.',
        },
      ),
    ),
    signingKeyPossessor: Type.Optional(SigningKeyPossessorProtoSchema),
    simpleSecretHolder: Type.Optional(SimpleSecretHolderProtoSchema),
    socialGraphNode: Type.Optional(SocialGraphNodeProtoSchema),
    square: Type.Optional(SquareProtoSchema),
    youtubeUser: Type.Optional(YoutubeUserProtoSchema),
    zwiebackSession: Type.Optional(ZwiebackSessionProtoSchema),
  },
  {
    ref: 'PrincipalProto',
    description:
      'A Principal represents something to which permissions are assigned, often but not always a user or group of some kind. It is most appropriate for use in ACLs and authorization checks. Callers should prefer to use the wrapper classes in google3/security/credentials/public/principal.h google3/java/com/google/security/credentials/Principal.java google3/security/credentials/go/principal.go unless direct proto access is essential. If you update this protocol buffer, please update the wrapper classes as well. LINT.IfChange',
  },
)

export type PrincipalProto = Static<typeof PrincipalProtoSchema>

export const UserMentionDataSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    user: Type.Optional(PrincipalProtoSchema),
    userGaiaId: Type.Optional(Type.String({ description: 'An unobfuscated gaia ID:' })),
    userId: Type.Optional(Type.String({ description: 'An obfuscated gaia ID:' })),
  },
  {
    ref: 'UserMentionData',
    description:
      'Person metadata, for USER_MENTION segments. Should always contain at least one of user_gaia_id, user_id, email or user. The exact set of populated fields may differ depending on the context and the level in the serving stack; for example, emails will be elided on the viewing path. But as a general rule, a proto having any one of the four is valid, subject to the standard constraints of the applied annotations -- that is, communication between servers and clients will ignore jspb.ignore fields, and communication between servers and other servers (or between servers and storage) will ignore client_only fields. For more on the annotations, see the comments in social/common/segment_annotations.proto',
  },
)

export type UserMentionData = Static<typeof UserMentionDataSchema>

export const SegmentSchema = Type.Object(
  {
    formatting: Type.Optional(FormattingSchema),
    hashtagData: Type.Optional(HashtagDataSchema),
    linkData: Type.Optional(LinkDataSchema),
    text: Type.Optional(
      Type.String({
        description:
          'Text content of the Segment. As a general rule, this field should contain the actual text that should be rendered in the UI. Thus, for a hashtag, it should be "#Foo", and for a link, it should be the display text. Clients that do not understand a particular segment type may use this text, along with the Formatting info below, as a fallback for display. The field is not required -- if all relevant information is carried in other metadata fields and there is no need for a fallback, or it is not practical for a fallback to be provided for any other reason, the field may be left blank. A standard example would be a user reference being transmitted between server layers, where a gaia-ID representation may be sufficient and there is no need for a textual fallback. In such a case, it would be valid and useful - though not required - for servers to compute and populate a fallback on the serving path.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEXT'),
          Type.Literal('LINE_BREAK'),
          Type.Literal('LINK'),
          Type.Literal('USER_MENTION'),
          Type.Literal('ALL_USER_MENTION'),
          Type.Literal('HASHTAG'),
        ],
        { description: 'Type of Segment.' },
      ),
    ),
    userMentionData: Type.Optional(UserMentionDataSchema),
  },
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const ChatConserverMessageContentSchema = Type.Object(
  {
    attachment: Type.Optional(
      Type.Array(SocialCommonAttachmentAttachmentSchema, {
        description:
          'Items attached to this message, such as photos. This should *NOT* be set by clients. It will be automatically set from media uploaded along with this request and using the information provided in existing_media.',
      }),
    ),
    segment: Type.Optional(
      Type.Array(SegmentSchema, {
        description:
          'The text part of the message content. Segments are concatenated together to yield the full message. A message can have zero or more segments.',
      }),
    ),
  },
  {
    ref: 'ChatConserverMessageContent',
    description:
      'The content of a chat message, which includes 0 or more segments along with 0 or more embeds, which represent various attachment types (like photos).',
  },
)

export type ChatConserverMessageContent = Static<typeof ChatConserverMessageContentSchema>

export const BabelMessagePropsSchema = Type.Object(
  {
    clientGeneratedId: Type.Optional(
      Type.String({
        description: 'Babel clients locally generate this ID to dedupe against the async fanout.',
      }),
    ),
    contentExtension: Type.Optional(ChatContentExtensionSchema),
    deliveryMedium: Type.Optional(DeliveryMediumSchema),
    eventId: Type.Optional(
      Type.String({
        description: 'Primary identifier used by Hangouts Classic for its events (messages).',
      }),
    ),
    messageContent: Type.Optional(ChatConserverMessageContentSchema),
    wasUpdatedByBackfill: Type.Optional(
      Type.Boolean({
        description: 'Whether or not these message properties were backfilled by go/dinnertrain.',
      }),
    ),
  },
  {
    ref: 'BabelMessageProps',
    description:
      'Container for Babel (Hangouts Classic) only message properties. The properties here will not be consumed by Dynamite clients. They are relevant only for Hangouts Classic.',
  },
)

export type BabelMessageProps = Static<typeof BabelMessagePropsSchema>

export const BooleanOperatorOptionsSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the boolean property. For example, if operatorName is *closed* and the property's name is *isClosed*, then queries like *closed:<value>* show results only where the value of the property named *isClosed* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'BooleanOperatorOptions',
    description:
      'Used to provide a search operator for boolean properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type BooleanOperatorOptions = Static<typeof BooleanOperatorOptionsSchema>

export const BooleanPropertyOptionsSchema = Type.Object(
  { operatorOptions: Type.Optional(BooleanOperatorOptionsSchema) },
  { ref: 'BooleanPropertyOptions', description: 'The options for boolean properties.' },
)

export type BooleanPropertyOptions = Static<typeof BooleanPropertyOptionsSchema>

export const BotResponseSchema = Type.Object(
  {
    botId: Type.Optional(UserIdSchema),
    requiredAction: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_SETUP_TYPE'),
        Type.Literal('CONFIGURATION'),
        Type.Literal('AUTHENTICATION'),
      ]),
    ),
    responseType: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_RESPONSE_TYPE'),
        Type.Literal('ERROR'),
        Type.Literal('SETUP_REQUIRED'),
        Type.Literal('DISABLED_BY_ADMIN'),
        Type.Literal('DISABLED_BY_DEVELOPER'),
        Type.Literal('PRIVATE'),
        Type.Literal('APP_SUGGESTION'),
      ]),
    ),
    setupUrl: Type.Optional(Type.String({ description: 'URL for setting up bot.' })),
  },
  {
    ref: 'BotResponse',
    description:
      'Information about a bot response, branched from shared/bot_response.proto without frontend User proto as we never store it.',
  },
)

export type BotResponse = Static<typeof BotResponseSchema>

export const CheckAccessResponseSchema = Type.Object(
  {
    hasAccess: Type.Optional(
      Type.Boolean({
        description: 'Returns true if principal has access. Returns false otherwise.',
      }),
    ),
  },
  { ref: 'CheckAccessResponse' },
)

export type CheckAccessResponse = Static<typeof CheckAccessResponseSchema>

export const OsVersionSchema = Type.Object(
  {
    majorVersion: Type.Optional(Type.Integer()),
    minorVersion: Type.Optional(Type.Integer()),
    tertiaryVersion: Type.Optional(Type.Integer()),
  },
  { ref: 'OsVersion' },
)

export type OsVersion = Static<typeof OsVersionSchema>

export const PossiblyTrimmedModelSchema = Type.Object(
  { isTrimmed: Type.Optional(Type.Boolean()), model: Type.Optional(Type.String()) },
  {
    ref: 'PossiblyTrimmedModel',
    description:
      'This message contains either the device model, or a prefix of the device model (AKA a trimmed device model). The "is_trimmed" field indicates which one it is.',
  },
)

export type PossiblyTrimmedModel = Static<typeof PossiblyTrimmedModelSchema>

export const ImapSessionContextSchema = Type.Object(
  {
    app: Type.Optional(
      Type.Union([
        Type.Literal('OTHER_APP'),
        Type.Literal('CHROME'),
        Type.Literal('FIREFOX'),
        Type.Literal('MSIE'),
        Type.Literal('SAFARI'),
        Type.Literal('OPERA'),
        Type.Literal('EDGE'),
        Type.Literal('MSIE_COMPATIBILITY'),
        Type.Literal('OTHER_BROWSER'),
        Type.Literal('SAMSUNG_BROWSER'),
        Type.Literal('UC_BROWSER'),
        Type.Literal('ANDROID_BROWSER'),
        Type.Literal('YANDEX_BROWSER'),
        Type.Literal('SILK_BROWSER'),
        Type.Literal('COC_COC_BROWSER'),
        Type.Literal('MAX_BROWSER_APP_VALUE'),
        Type.Literal('GMAIL_APP'),
        Type.Literal('GMAIL_INBOX_APP'),
        Type.Literal('ANDROID_EMAIL_APP'),
        Type.Literal('SAMSUNG_MAIL_APP'),
        Type.Literal('MOTO_EMAIL_APP'),
        Type.Literal('BOXER_APP'),
        Type.Literal('LIMILABS_MAIL_DLL'),
        Type.Literal('BIS_APP'),
        Type.Literal('OUTLOOK_MAIL_APP'),
        Type.Literal('APPLE_NATIVE_APP'),
        Type.Literal('CHROME_WEBVIEW_APP'),
        Type.Literal('SAFARI_WEBVIEW_APP'),
        Type.Literal('CHROME_SYNC_APP'),
        Type.Literal('GSA_APP'),
        Type.Literal('GMM_APP'),
        Type.Literal('CALENDAR_APP'),
        Type.Literal('PLUS_APP'),
        Type.Literal('HANGOUTS_APP'),
        Type.Literal('HANGOUTS_MEET_APP'),
        Type.Literal('JAMBOARD_APP'),
        Type.Literal('VOICE_APP'),
        Type.Literal('PHOTOS_APP'),
        Type.Literal('DRIVE_SYNC_APP'),
        Type.Literal('DRIVE_APP'),
        Type.Literal('DOCS_APP'),
        Type.Literal('SHEETS_APP'),
        Type.Literal('SLIDES_APP'),
        Type.Literal('KEEP_APP'),
        Type.Literal('WHATS_APP_IN_DRIVE_APP'),
        Type.Literal('TRANSLATE_APP'),
        Type.Literal('YOUTUBE_APP'),
        Type.Literal('YOUTUBE_MUSIC_APP'),
        Type.Literal('YOUTUBE_GAMING_APP'),
        Type.Literal('YOUTUBE_KIDS_APP'),
        Type.Literal('YOUTUBE_CAPTURE_APP'),
        Type.Literal('YOUTUBE_CREATOR_APP'),
        Type.Literal('YOUTUBE_GO_APP'),
        Type.Literal('YOUTUBE_TV_APP'),
        Type.Literal('YOUTUBE_VR_APP'),
        Type.Literal('PLAY_APP'),
        Type.Literal('PLAY_MUSIC_APP'),
        Type.Literal('PLAY_BOOKS_APP'),
        Type.Literal('PLAY_MOVIES_APP'),
        Type.Literal('PLAY_NEWSSTAND_APP'),
        Type.Literal('PLAY_GAMES_APP'),
        Type.Literal('POKEMON_GO_APP'),
        Type.Literal('ALLO_APP'),
        Type.Literal('DUO_APP'),
        Type.Literal('CLASSROOM_APP'),
        Type.Literal('TRIPS_APP'),
        Type.Literal('GOOGLE_PAY_APP'),
        Type.Literal('WAZE_APP'),
        Type.Literal('ASSISTANT_APP'),
        Type.Literal('GBOARD_APP'),
        Type.Literal('NEWS_APP'),
        Type.Literal('HOME_APP'),
        Type.Literal('EARTH_APP'),
        Type.Literal('STREET_VIEW_APP'),
        Type.Literal('TEZ_APP'),
        Type.Literal('GOOGLE_ANALYTICS_APP'),
        Type.Literal('ADSENSE_APP'),
        Type.Literal('ADWORDS_APP'),
        Type.Literal('EXPRESS_APP'),
        Type.Literal('WEAR_APP'),
        Type.Literal('GOOGLE_MY_BUSINESS_APP'),
        Type.Literal('FAMILY_LINK_APP'),
        Type.Literal('OPINION_REWARDS_APP'),
        Type.Literal('WALLET_APP'),
        Type.Literal('ARTS_AND_CULTURE_APP'),
        Type.Literal('ANDROID_DEVICE_MANAGER_APP'),
        Type.Literal('GOOGLE_GO_APP'),
        Type.Literal('FILES_GO_APP'),
        Type.Literal('DATALLY_APP'),
        Type.Literal('WIFI_APP'),
        Type.Literal('STADIA_APP'),
        Type.Literal('BATTLESTAR_APP'),
        Type.Literal('SMART_LOCK_APP'),
        Type.Literal('LOGDOG_APP'),
        Type.Literal('DEPRECATED_MAC_OSX_MAIL_APP'),
        Type.Literal('DEPRECATED_IOS_MAIL_APP'),
      ]),
    ),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PC'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
          Type.Literal('PORTABLE_MEDIA_PLAYER'),
          Type.Literal('TV'),
          Type.Literal('GAME_CONSOLE'),
          Type.Literal('MEDIA_PLAYER'),
          Type.Literal('SMART_SPEAKER'),
          Type.Literal('SMART_DISPLAY'),
          Type.Literal('CONNECTED_HOME_OTHER'),
          Type.Literal('WEARABLE'),
          Type.Literal('GLASS'),
          Type.Literal('CAR'),
          Type.Literal('VR_HEADSET'),
        ],
        { description: 'User agent information' },
      ),
    ),
    guidFingerprint: Type.Optional(
      Type.String({
        description:
          'As agreed with Bond team, this holds the fingerprint of any "aguid" or "guid" provided by the ID command. The fingerprint should be calculated by fingerprint2011. Note that not all clients will provide aguid or guid through ID command.',
      }),
    ),
    os: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_OS'),
        Type.Literal('ANDROID_OS'),
        Type.Literal('IOS_OS'),
        Type.Literal('BLACKBERRY_OS'),
        Type.Literal('WIN_PHONE_OS'),
        Type.Literal('FIRE_OS'),
        Type.Literal('MAX_MOBILE_OS_VALUE'),
        Type.Literal('WINDOWS_OS'),
        Type.Literal('LINUX_OS'),
        Type.Literal('MAC_OS'),
        Type.Literal('CHROME_OS'),
        Type.Literal('PLAYSTATION_OS'),
        Type.Literal('XBOX_OS'),
        Type.Literal('TIZEN_OS'),
        Type.Literal('APPLE_TV_OS'),
        Type.Literal('KAI_OS'),
        Type.Literal('ANDROID_THINGS_OS'),
        Type.Literal('CAST_OS'),
        Type.Literal('STADIA_OS'),
      ]),
    ),
    osVersion: Type.Optional(OsVersionSchema),
    possiblyTrimmedModel: Type.Optional(PossiblyTrimmedModelSchema),
  },
  { ref: 'ImapSessionContext' },
)

export type ImapSessionContext = Static<typeof ImapSessionContextSchema>

export const SessionContextSchema = Type.Object(
  {
    authTime: Type.Optional(
      Type.String({
        description:
          "Time at which this activity's session was authenticated, in seconds since the epoch.",
      }),
    ),
    delegateUserId: Type.Optional(
      Type.String({
        description:
          'Gaia ID of the authenticated user when delegate access is active. In such sessions the main gaia ID is that of the delegator, i.e. the account being accessed.',
      }),
    ),
    dusi: Type.Optional(Type.String({ description: 'Device User Session ID, see go/dusi.' })),
    imapSessionContext: Type.Optional(ImapSessionContextSchema),
    oauthLoginId: Type.Optional(Type.Integer({ description: 'OAuth login ID.' })),
    oauthProjectId: Type.Optional(
      Type.String({
        description: 'The devconsole project ID of the developer who authenticated with OAuth.',
      }),
    ),
  },
  { ref: 'SessionContext' },
)

export type SessionContext = Static<typeof SessionContextSchema>

export const ClientContextSchema = Type.Object(
  {
    clientOperationId: Type.Optional(
      Type.String({
        description:
          'The client operation to which this history record belongs. The notion of a client operation is provided to keep track of client operations which might span multiple transactions in the lower level.',
      }),
    ),
    clientType: Type.Optional(
      Type.String({ description: 'E.g. "pinto", "imap", "bigtop", "upload"' }),
    ),
    sessionContext: Type.Optional(SessionContextSchema),
    userIp: Type.Optional(
      Type.String({
        description: "Textual representation of the user's IP address, if available.",
      }),
    ),
  },
  {
    ref: 'ClientContext',
    description:
      'Represents the context of the client on behalf of which a HistoryRecord is produced. The ClientContext message can be used to hold context about the service client (e.g. the internal server making fusebox requests) or the user client (e.g. the IP address of the end user).',
  },
)

export type ClientContext = Static<typeof ClientContextSchema>

export const ClusterInfoSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of the highest priority clusters to which the thread belongs to. If this field is not present, the thread does not belong to any cluster and would be shown in the inbox, unclustered.',
      }),
    ),
    throttled: Type.Optional(
      Type.Boolean({
        description:
          'If the thread belongs to a grouped cluster and all of those clusters are throttled, then this field is set to true.',
      }),
    ),
  },
  {
    ref: 'ClusterInfo',
    description:
      'ClusterInfo contains clustering related information for a particular thread that would be sent as part of the conversation view. Today, this information would be used by iOS notification server to identify whether the thread belongs to a cluster. If the thread belongs to a grouped cluster, it would identify whether the cluster is throttled.',
  },
)

export type ClusterInfo = Static<typeof ClusterInfoSchema>

export const CommunalLabelTagSchema = Type.Object(
  {
    creatorUserId: Type.Optional(
      Type.String({
        description:
          'Gaia ID of the user who added the tag, if any. Not present for any tags automatically created by server-side processing.',
      }),
    ),
    labelId: Type.Optional(
      Type.String({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Example: "^*t_p" for "Pinned".',
      }),
    ),
  },
  {
    ref: 'CommunalLabelTag',
    description:
      'An individual instance (or "tag") of a label configured as a communal type that\'s associated with a message.',
  },
)

export type CommunalLabelTag = Static<typeof CommunalLabelTagSchema>

export const ValueSchema = Type.Object(
  {
    booleanValue: Type.Optional(Type.Boolean()),
    dateValue: Type.Optional(DateSchema),
    doubleValue: Type.Optional(Type.Number()),
    integerValue: Type.Optional(Type.String()),
    stringValue: Type.Optional(Type.String()),
    timestampValue: Type.Optional(Type.String()),
  },
  { ref: 'Value', description: 'Definition of a single value with generic type.' },
)

export type Value = Static<typeof ValueSchema>

export const ValueFilterSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          'The `operator_name` applied to the query, such as *price_greater_than*. The filter can work against both types of filters defined in the schema for your data source: 1. `operator_name`, where the query filters results by the property that matches the value. 2. `greater_than_operator_name` or `less_than_operator_name` in your schema. The query filters the results for the property values that are greater than or less than the supplied value in the query.',
      }),
    ),
    value: Type.Optional(ValueSchema),
  },
  { ref: 'ValueFilter' },
)

export type ValueFilter = Static<typeof ValueFilterSchema>

export const CompositeFilterSchema = Type.Cyclic(
  {
    FilterSchema: Type.Object(
      {
        compositeFilter: Type.Optional(Type.Ref('CompositeFilterSchema')),
        valueFilter: Type.Optional(ValueFilterSchema),
      },
      {
        description:
          'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
      },
    ),
    CompositeFilterSchema: Type.Object({
      logicOperator: Type.Optional(
        Type.Union([Type.Literal('AND'), Type.Literal('OR'), Type.Literal('NOT')], {
          description: 'The logic operator of the sub filter.',
        }),
      ),
      subFilters: Type.Optional(
        Type.Array(Type.Ref('FilterSchema'), { description: 'Sub filters.' }),
      ),
    }),
  },
  'CompositeFilterSchema',
  { ref: 'CompositeFilter' },
)

export type CompositeFilter = Static<typeof CompositeFilterSchema>

export const FilterSchema = Type.Cyclic(
  {
    CompositeFilterSchema: Type.Object({
      logicOperator: Type.Optional(
        Type.Union([Type.Literal('AND'), Type.Literal('OR'), Type.Literal('NOT')], {
          description: 'The logic operator of the sub filter.',
        }),
      ),
      subFilters: Type.Optional(
        Type.Array(Type.Ref('FilterSchema'), { description: 'Sub filters.' }),
      ),
    }),
    FilterSchema: Type.Object(
      {
        compositeFilter: Type.Optional(Type.Ref('CompositeFilterSchema')),
        valueFilter: Type.Optional(ValueFilterSchema),
      },
      {
        description:
          'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
      },
    ),
  },
  'FilterSchema',
  { ref: 'Filter' },
)

export type Filter = Static<typeof FilterSchema>

export const ContentReportJustificationSchema = Type.Object(
  {
    userJustification: Type.Optional(
      Type.String({
        description: 'Optional. User-generated free-text justification for the content report.',
      }),
    ),
  },
  { ref: 'ContentReportJustification' },
)

export type ContentReportJustification = Static<typeof ContentReportJustificationSchema>

export const ContentReportSchema = Type.Object(
  {
    reportCreateTimestamp: Type.Optional(
      Type.String({
        description:
          'The time at which the report is generated. Always populated when it is in a response.',
      }),
    ),
    reportJustification: Type.Optional(ContentReportJustificationSchema),
    reportType: Type.Optional(AppsDynamiteSharedContentReportTypeSchema),
    reporterUserId: Type.Optional(UserIdSchema),
    revisionCreateTimestamp: Type.Optional(
      Type.String({
        description:
          "Create timestamp of the revisions of the message when it's reported. Always populated when it is in a response.",
      }),
    ),
  },
  { ref: 'ContentReport' },
)

export type ContentReport = Static<typeof ContentReportSchema>

export const ContentReportSummarySchema = Type.Object(
  {
    numberReports: Type.Optional(
      Type.Integer({
        description: 'Total number of reports attached to this (revision of) message.',
      }),
    ),
    numberReportsAllRevisions: Type.Optional(
      Type.Integer({
        description:
          'Totoal number of reports attached to all revisions of this message (i.e. since creation). Set only when the request asks for it.',
      }),
    ),
  },
  {
    ref: 'ContentReportSummary',
    description:
      'Summarized info of content reports. Usually less expensive to fetch than to fetch all detailed reports. Set only when the request asks for it.',
  },
)

export type ContentReportSummary = Static<typeof ContentReportSummarySchema>

export const ContextAttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute. It should not be empty. The maximum length is 32 characters. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The name will be normalized (lower-cased) before being matched.',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Text values of the attribute. The maximum number of elements is 10. The maximum length of an element in the array is 32 characters. The value will be normalized (lower-cased) before being matched.',
      }),
    ),
  },
  {
    ref: 'ContextAttribute',
    description:
      'A named attribute associated with an item which can be used for influencing the ranking of the item based on the context in the request.',
  },
)

export type ContextAttribute = Static<typeof ContextAttributeSchema>

export const ItemCountByStatusSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'Number of items matching the status code.' })),
    indexedItemsCount: Type.Optional(
      Type.String({
        description:
          'Number of items matching the status code for which billing is done. This excludes virtual container items from the total count. This count would not be applicable for items with ERROR or NEW_ITEM status code.',
      }),
    ),
    statusCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('MODIFIED'),
          Type.Literal('NEW_ITEM'),
          Type.Literal('ACCEPTED'),
        ],
        { description: 'Status of the items.' },
      ),
    ),
  },
  { ref: 'ItemCountByStatus' },
)

export type ItemCountByStatus = Static<typeof ItemCountByStatusSchema>

export const CustomerIndexStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    itemCountByStatus: Type.Optional(
      Type.Array(ItemCountByStatusSchema, {
        description: 'Number of items aggregrated by status code.',
      }),
    ),
  },
  {
    ref: 'CustomerIndexStats',
    description: 'Aggregation of items by status code as of the specified date.',
  },
)

export type CustomerIndexStats = Static<typeof CustomerIndexStatsSchema>

export const QueryCountByStatusSchema = Type.Object(
  {
    count: Type.Optional(Type.String()),
    statusCode: Type.Optional(
      Type.Integer({ description: 'This represents the http status code.' }),
    ),
  },
  { ref: 'QueryCountByStatus' },
)

export type QueryCountByStatus = Static<typeof QueryCountByStatusSchema>

export const CustomerQueryStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    queryCountByStatus: Type.Optional(Type.Array(QueryCountByStatusSchema)),
  },
  { ref: 'CustomerQueryStats' },
)

export type CustomerQueryStats = Static<typeof CustomerQueryStatsSchema>

export const CustomerSearchApplicationStatsSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'The count of search applications for the date.' }),
    ),
    date: Type.Optional(DateSchema),
  },
  {
    ref: 'CustomerSearchApplicationStats',
    description: 'Search application stats for a customer for the given date.',
  },
)

export type CustomerSearchApplicationStats = Static<typeof CustomerSearchApplicationStatsSchema>

export const CustomerSessionStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    searchSessionsCount: Type.Optional(
      Type.String({ description: 'The count of search sessions on the day' }),
    ),
  },
  { ref: 'CustomerSessionStats' },
)

export type CustomerSessionStats = Static<typeof CustomerSessionStatsSchema>

export const VPCSettingsSchema = Type.Object(
  {
    project: Type.Optional(
      Type.String({
        description:
          'The resource name of the GCP Project to be used for VPC SC policy check. VPC security settings on this project will be honored for Cloud Search APIs after project_name has been updated through CustomerService. Format: projects/{project_id}',
      }),
    ),
  },
  { ref: 'VPCSettings' },
)

export type VPCSettings = Static<typeof VPCSettingsSchema>

export const CustomerSettingsSchema = Type.Object(
  {
    auditLoggingSettings: Type.Optional(AuditLoggingSettingsSchema),
    vpcSettings: Type.Optional(VPCSettingsSchema),
  },
  { ref: 'CustomerSettings', description: 'Represents settings at a customer level.' },
)

export type CustomerSettings = Static<typeof CustomerSettingsSchema>

export const CustomerUserStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    oneDayActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past one day' }),
    ),
    sevenDaysActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past seven days' }),
    ),
    thirtyDaysActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past thirty days' }),
    ),
  },
  { ref: 'CustomerUserStats' },
)

export type CustomerUserStats = Static<typeof CustomerUserStatsSchema>

export const GSuitePrincipalSchema = Type.Object(
  {
    gsuiteDomain: Type.Optional(
      Type.Boolean({
        description:
          'This principal represents all users of the Google Workspace domain of the customer.',
      }),
    ),
    gsuiteGroupEmail: Type.Optional(
      Type.String({ description: 'This principal references a Google Workspace group name.' }),
    ),
    gsuiteUserEmail: Type.Optional(
      Type.String({ description: 'This principal references a Google Workspace user account.' }),
    ),
  },
  { ref: 'GSuitePrincipal' },
)

export type GSuitePrincipal = Static<typeof GSuitePrincipalSchema>

export const DataSourceSchema = Type.Object(
  {
    disableModifications: Type.Optional(
      Type.Boolean({
        description:
          'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
      }),
    ),
    disableServing: Type.Optional(
      Type.Boolean({ description: 'Disable serving any search or assist results.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Display name of the datasource The maximum length is 300 characters.',
      }),
    ),
    indexingServiceAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of service accounts that have indexing access.',
      }),
    ),
    itemsVisibility: Type.Optional(
      Type.Array(GSuitePrincipalSchema, {
        description:
          'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
      }),
    ),
    operationIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of the Long Running Operations (LROs) currently running for this schema.',
      }),
    ),
    returnThumbnailUrls: Type.Optional(
      Type.Boolean({
        description:
          'Can a user request to get thumbnail URI for Items indexed in this data source.',
      }),
    ),
    shortName: Type.Optional(
      Type.String({
        description:
          "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'DataSource',
    description:
      'Datasource is a logical namespace for items to be indexed. All items must belong to a datasource. This is the prerequisite before items can be indexed into Cloud Search.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const DataSourceIndexStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    itemCountByStatus: Type.Optional(
      Type.Array(ItemCountByStatusSchema, {
        description: 'Number of items aggregrated by status code.',
      }),
    ),
  },
  {
    ref: 'DataSourceIndexStats',
    description: 'Aggregation of items by status code as of the specified date.',
  },
)

export type DataSourceIndexStats = Static<typeof DataSourceIndexStatsSchema>

export const FilterOptionsSchema = Type.Object(
  {
    filter: Type.Optional(FilterSchema),
    objectType: Type.Optional(
      Type.String({
        description:
          'If object_type is set, only objects of that type are returned. This should correspond to the name of the object that was registered within the definition of schema. The maximum length is 256 characters.',
      }),
    ),
  },
  { ref: 'FilterOptions', description: 'Filter options to be applied on query.' },
)

export type FilterOptions = Static<typeof FilterOptionsSchema>

export const SourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Source name for content indexed by the Indexing API.' }),
    ),
    predefinedSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('QUERY_HISTORY'),
          Type.Literal('PERSON'),
          Type.Literal('GOOGLE_DRIVE'),
          Type.Literal('GOOGLE_GMAIL'),
          Type.Literal('GOOGLE_SITES'),
          Type.Literal('GOOGLE_GROUPS'),
          Type.Literal('GOOGLE_CALENDAR'),
          Type.Literal('GOOGLE_KEEP'),
        ],
        { description: 'Predefined content source for Google Apps.' },
      ),
    ),
  },
  { ref: 'Source', description: 'Defines sources for the suggest/search APIs.' },
)

export type Source = Static<typeof SourceSchema>

export const DataSourceRestrictionSchema = Type.Object(
  {
    filterOptions: Type.Optional(
      Type.Array(FilterOptionsSchema, {
        description:
          'Filter options restricting the results. If multiple filters are present, they are grouped by object type before joining. Filters with the same object type are joined conjunctively, then the resulting expressions are joined disjunctively. The maximum number of elements is 20. NOTE: Suggest API supports only few filters at the moment: "objecttype", "type" and "mimetype". For now, schema specific filters cannot be used to filter suggestions.',
      }),
    ),
    source: Type.Optional(SourceSchema),
  },
  { ref: 'DataSourceRestriction', description: 'Restriction on Datasource.' },
)

export type DataSourceRestriction = Static<typeof DataSourceRestrictionSchema>

export const DateOperatorOptionsSchema = Type.Object(
  {
    greaterThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          'Indicates the actual string required in the query in order to isolate the date property. For example, suppose an issue tracking schema object has a property named *closeDate* that specifies an operator with an operatorName of *closedon*. For searches on that data, queries like *closedon:<value>* show results only where the value of the *closeDate* property matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the indexed datasource. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      }),
    ),
  },
  {
    ref: 'DateOperatorOptions',
    description:
      'Optional. Provides a search operator for date properties. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type DateOperatorOptions = Static<typeof DateOperatorOptionsSchema>

export const DatePropertyOptionsSchema = Type.Object(
  { operatorOptions: Type.Optional(DateOperatorOptionsSchema) },
  { ref: 'DatePropertyOptions', description: 'The options for date properties.' },
)

export type DatePropertyOptions = Static<typeof DatePropertyOptionsSchema>

export const DateValuesSchema = Type.Object(
  { values: Type.Optional(Type.Array(DateSchema)) },
  { ref: 'DateValues', description: 'List of date values.' },
)

export type DateValues = Static<typeof DateValuesSchema>

export const DebugOptionsSchema = Type.Object(
  {
    enableDebugging: Type.Optional(
      Type.Boolean({
        description:
          'If you are asked by Google to help with debugging, set this field. Otherwise, ignore this field.',
      }),
    ),
  },
  {
    ref: 'DebugOptions',
    description: 'Shared request debug options for all cloudsearch RPC methods.',
  },
)

export type DebugOptions = Static<typeof DebugOptionsSchema>

export const DeleteQueueItemsRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    queue: Type.Optional(Type.String({ description: 'The name of a queue to delete items from.' })),
  },
  { ref: 'DeleteQueueItemsRequest' },
)

export type DeleteQueueItemsRequest = Static<typeof DeleteQueueItemsRequestSchema>

export const DisplayedPropertySchema = Type.Object(
  {
    propertyName: Type.Optional(
      Type.String({
        description:
          'The name of the top-level property as defined in a property definition for the object. If the name is not a defined property in the schema, an error is given when attempting to update the schema.',
      }),
    ),
  },
  {
    ref: 'DisplayedProperty',
    description:
      'A reference to a top-level property within the object that should be displayed in search results. The values of the chosen properties is displayed in the search results along with the display label for that property if one is specified. If a display label is not specified, only the values is shown.',
  },
)

export type DisplayedProperty = Static<typeof DisplayedPropertySchema>

export const DoubleOperatorOptionsSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          'Indicates the operator name required in the query in order to use the double property in sorting or as a facet. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      }),
    ),
  },
  {
    ref: 'DoubleOperatorOptions',
    description:
      'Used to provide a search operator for double properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type DoubleOperatorOptions = Static<typeof DoubleOperatorOptionsSchema>

export const DoublePropertyOptionsSchema = Type.Object(
  { operatorOptions: Type.Optional(DoubleOperatorOptionsSchema) },
  { ref: 'DoublePropertyOptions', description: 'The options for double properties.' },
)

export type DoublePropertyOptions = Static<typeof DoublePropertyOptionsSchema>

export const DoubleValuesSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.Number())) },
  { ref: 'DoubleValues', description: 'List of double values.' },
)

export type DoubleValues = Static<typeof DoubleValuesSchema>

export const DriveFollowUpRestrictSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('FOLLOWUP_SUGGESTIONS'),
        Type.Literal('FOLLOWUP_ACTION_ITEMS'),
      ]),
    ),
  },
  {
    ref: 'DriveFollowUpRestrict',
    description: 'Drive follow-up search restricts (e.g. "followup:suggestions").',
  },
)

export type DriveFollowUpRestrict = Static<typeof DriveFollowUpRestrictSchema>

export const DriveLocationRestrictSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('TRASHED'), Type.Literal('STARRED')]),
    ),
  },
  {
    ref: 'DriveLocationRestrict',
    description: 'Drive location search restricts (e.g. "is:starred").',
  },
)

export type DriveLocationRestrict = Static<typeof DriveLocationRestrictSchema>

export const DriveMimeTypeRestrictSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('PDF'),
        Type.Literal('DOCUMENT'),
        Type.Literal('PRESENTATION'),
        Type.Literal('SPREADSHEET'),
        Type.Literal('FORM'),
        Type.Literal('DRAWING'),
        Type.Literal('SCRIPT'),
        Type.Literal('MAP'),
        Type.Literal('IMAGE'),
        Type.Literal('AUDIO'),
        Type.Literal('VIDEO'),
        Type.Literal('FOLDER'),
        Type.Literal('ARCHIVE'),
        Type.Literal('SITE'),
      ]),
    ),
  },
  {
    ref: 'DriveMimeTypeRestrict',
    description: 'Drive mime-type search restricts (e.g. "type:pdf").',
  },
)

export type DriveMimeTypeRestrict = Static<typeof DriveMimeTypeRestrictSchema>

export const DriveTimeSpanRestrictSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('TODAY'),
        Type.Literal('YESTERDAY'),
        Type.Literal('LAST_7_DAYS'),
        Type.Literal('LAST_30_DAYS'),
        Type.Literal('LAST_90_DAYS'),
      ]),
    ),
  },
  {
    ref: 'DriveTimeSpanRestrict',
    description: 'The time span search restrict (e.g. "after:2017-09-11 before:2017-09-12").',
  },
)

export type DriveTimeSpanRestrict = Static<typeof DriveTimeSpanRestrictSchema>

export const DynamiteMessagesScoringInfoSchema = Type.Object(
  {
    commonContactCount: Type.Optional(Type.String()),
    commonCountToContactListCountRatio: Type.Optional(Type.Number()),
    commonCountToMembershipCountRatio: Type.Optional(Type.Number()),
    creatorGaiaId: Type.Optional(Type.String()),
    creatorInSearcherContactList: Type.Optional(Type.Boolean()),
    crowdingMultiplier: Type.Optional(Type.Number()),
    dasContactCount: Type.Optional(Type.String()),
    finalScore: Type.Optional(Type.Number()),
    freshnessScore: Type.Optional(Type.Number()),
    joinedSpaceAffinityScore: Type.Optional(Type.Number()),
    lastReadTimestampAgeInDays: Type.Optional(Type.Number()),
    messageAgeInDays: Type.Optional(Type.Number()),
    messageSenderAffinityScore: Type.Optional(Type.Number()),
    spaceId: Type.Optional(Type.String()),
    spaceMembershipCount: Type.Optional(Type.String()),
    topicalityScore: Type.Optional(Type.Number()),
    unjoinedSpaceAffinityScore: Type.Optional(Type.Number()),
  },
  {
    ref: 'DynamiteMessagesScoringInfo',
    description:
      'This is the proto for holding message level scoring information. This data is used for logging in query-api server and for testing purposes.',
  },
)

export type DynamiteMessagesScoringInfo = Static<typeof DynamiteMessagesScoringInfoSchema>

export const DynamiteSpacesScoringInfoSchema = Type.Object(
  {
    affinityScore: Type.Optional(Type.Number()),
    commonContactCountAffinityScore: Type.Optional(Type.Number()),
    contactsIntersectionCount: Type.Optional(Type.Number()),
    finalScore: Type.Optional(Type.Number()),
    freshnessScore: Type.Optional(Type.Number()),
    joinedSpacesAffinityScore: Type.Optional(Type.Number()),
    lastMessagePostedTimestampSecs: Type.Optional(Type.String()),
    lastReadTimestampSecs: Type.Optional(Type.String()),
    memberCountScore: Type.Optional(Type.Number()),
    memberMetadataCount: Type.Optional(Type.Number()),
    messageScore: Type.Optional(Type.Number()),
    numAucContacts: Type.Optional(Type.String()),
    smallContactListAffinityScore: Type.Optional(Type.Number()),
    smallUnjoinedSpacesAffinityScore: Type.Optional(Type.Number()),
    spaceAgeInDays: Type.Optional(Type.Number()),
    spaceCreationTimestampSecs: Type.Optional(Type.String()),
    topicalityScore: Type.Optional(Type.Number()),
  },
  {
    ref: 'DynamiteSpacesScoringInfo',
    description:
      'This is the proto for holding space level scoring information. This data is used for logging in query-api server and for testing purposes.',
  },
)

export type DynamiteSpacesScoringInfo = Static<typeof DynamiteSpacesScoringInfoSchema>

export const EmailAddressSchema = Type.Object(
  {
    customType: Type.Optional(
      Type.String({
        description:
          'If the value of type is custom, this property contains the custom type string.',
      }),
    ),
    emailAddress: Type.Optional(Type.String({ description: 'The email address.' })),
    emailUrl: Type.Optional(Type.String({ description: 'The URL to send email.' })),
    primary: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if this is the user's primary email. Only one entry can be marked as primary.",
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the email account. Acceptable values are: "custom", "home", "other", "work".',
      }),
    ),
  },
  { ref: 'EmailAddress', description: "A person's email address." },
)

export type EmailAddress = Static<typeof EmailAddressSchema>

export const EnumOperatorOptionsSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the enum property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'EnumOperatorOptions',
    description:
      "Used to provide a search operator for enum properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched. For example, if you provide no operator for a *priority* enum property with possible values *p0* and *p1*, a query that contains the term *p0* returns items that have *p0* as the value of the *priority* property, as well as any items that contain the string *p0* in other fields. If you provide an operator name for the enum, such as *priority*, then search users can use that operator to refine results to only items that have *p0* as this property's value, with the query *priority:p0*.",
  },
)

export type EnumOperatorOptions = Static<typeof EnumOperatorOptionsSchema>

export const EnumValuePairSchema = Type.Object(
  {
    integerValue: Type.Optional(
      Type.Integer({
        description: 'The integer value of the EnumValuePair which must be non-negative. Optional.',
      }),
    ),
    stringValue: Type.Optional(
      Type.String({
        description: 'The string value of the EnumValuePair. The maximum length is 32 characters.',
      }),
    ),
  },
  {
    ref: 'EnumValuePair',
    description:
      'The enumeration value pair defines two things: a required string value and an optional integer value. The string value defines the necessary query term required to retrieve that item, such as *p0* for a priority item. The integer value determines the ranking of that string value relative to other enumerated values for the same property. For example, you might associate *p0* with *0* and define another enum pair such as *p1* and *1*. You must use the integer value in combination with ordered ranking to set the ranking of a given value relative to other enumerated values for the same property name. Here, a ranking order of DESCENDING for *priority* properties results in a ranking boost for items indexed with a value of *p0* compared to items indexed with a value of *p1*. Without a specified ranking order, the integer value has no effect on item ranking.',
  },
)

export type EnumValuePair = Static<typeof EnumValuePairSchema>

export const EnumPropertyOptionsSchema = Type.Object(
  {
    operatorOptions: Type.Optional(EnumOperatorOptionsSchema),
    orderedRanking: Type.Optional(
      Type.Union(
        [Type.Literal('NO_ORDER'), Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
        {
          description:
            'Used to specify the ordered ranking for the enumeration that determines how the integer values provided in the possible EnumValuePairs are used to rank results. If specified, integer values must be provided for all possible EnumValuePair values given for this property. Can only be used if isRepeatable is false.',
        },
      ),
    ),
    possibleValues: Type.Optional(
      Type.Array(EnumValuePairSchema, {
        description:
          'The list of possible values for the enumeration property. All EnumValuePairs must provide a string value. If you specify an integer value for one EnumValuePair, then all possible EnumValuePairs must provide an integer value. Both the string value and integer value must be unique over all possible values. Once set, possible values cannot be removed or modified. If you supply an ordered ranking and think you might insert additional enum values in the future, leave gaps in the initial integer values to allow adding a value in between previously registered values. The maximum number of elements is 100.',
      }),
    ),
  },
  {
    ref: 'EnumPropertyOptions',
    description:
      'The options for enum properties, which allow you to define a restricted set of strings to match user queries, set rankings for those string values, and define an operator name to be paired with those strings so that users can narrow results to only items with a specific value. For example, for items in a request tracking system with priority information, you could define *p0* as an allowable enum value and tie this enum to the operator name *priority* so that search users could add *priority:p0* to their query to restrict the set of results to only those items indexed with the value *p0*.',
  },
)

export type EnumPropertyOptions = Static<typeof EnumPropertyOptionsSchema>

export const EnumValuesSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The maximum allowable length for string values is 32 characters.',
      }),
    ),
  },
  { ref: 'EnumValues', description: 'List of enum values.' },
)

export type EnumValues = Static<typeof EnumValuesSchema>

export const ErrorMessageSchema = Type.Object(
  { errorMessage: Type.Optional(Type.String()), source: Type.Optional(SourceSchema) },
  { ref: 'ErrorMessage', description: 'Error message per source response.' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorInfoSchema = Type.Object(
  { errorMessages: Type.Optional(Type.Array(ErrorMessageSchema)) },
  { ref: 'ErrorInfo', description: 'Error information about the response.' },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const FacetBucketSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'Number of results that match the bucket value. Counts are only returned for searches when count accuracy is ensured. Cloud Search does not guarantee facet counts for any query and facet counts might be present only intermittently, even for identical queries. Do not build dependencies on facet count existence; instead use facet ount percentages which are always returned.',
      }),
    ),
    filter: Type.Optional(FilterSchema),
    percentage: Type.Optional(
      Type.Integer({
        description:
          'Percent of results that match the bucket value. The returned value is between (0-100], and is rounded down to an integer if fractional. If the value is not explicitly returned, it represents a percentage value that rounds to 0. Percentages are returned for all searches, but are an estimate. Because percentages are always returned, you should render percentages instead of counts.',
      }),
    ),
    value: Type.Optional(ValueSchema),
  },
  {
    ref: 'FacetBucket',
    description:
      'A bucket in a facet is the basic unit of operation. A bucket can comprise either a single value OR a contiguous range of values, depending on the type of the field bucketed. FacetBucket is currently used only for returning the response object.',
  },
)

export type FacetBucket = Static<typeof FacetBucketSchema>

export const IntegerFacetingOptionsSchema = Type.Object(
  {
    integerBuckets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Buckets for given integer values should be in strictly ascending order. For example, if values supplied are (1,5,10,100), the following facet buckets will be formed {<1, [1,5), [5-10), [10-100), >=100}.',
      }),
    ),
  },
  { ref: 'IntegerFacetingOptions', description: 'Used to specify integer faceting options.' },
)

export type IntegerFacetingOptions = Static<typeof IntegerFacetingOptionsSchema>

export const FacetOptionsSchema = Type.Object(
  {
    integerFacetingOptions: Type.Optional(IntegerFacetingOptionsSchema),
    numFacetBuckets: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of facet buckets that should be returned for this facet. Defaults to 10. Maximum value is 100.',
      }),
    ),
    objectType: Type.Optional(
      Type.String({
        description:
          'If object_type is set, only those objects of that type will be used to compute facets. If empty, then all objects will be used to compute facets.',
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      }),
    ),
    sourceName: Type.Optional(
      Type.String({
        description:
          'Source name to facet on. Format: datasources/{source_id} If empty, all data sources will be used.',
      }),
    ),
  },
  {
    ref: 'FacetOptions',
    description:
      'Specifies operators to return facet results for. There will be one FacetResult for every source_name/object_type/operator_name combination.',
  },
)

export type FacetOptions = Static<typeof FacetOptionsSchema>

export const FacetResultSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(FacetBucketSchema, {
        description:
          'FacetBuckets for values in response containing at least a single result with the corresponding filter.',
      }),
    ),
    objectType: Type.Optional(
      Type.String({
        description: 'Object type for which facet results are returned. Can be empty.',
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      }),
    ),
    sourceName: Type.Optional(
      Type.String({
        description: 'Source name for which facet results are returned. Will not be empty.',
      }),
    ),
  },
  { ref: 'FacetResult', description: 'Source specific facet response' },
)

export type FacetResult = Static<typeof FacetResultSchema>

export const FieldViolationSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the error.' })),
    field: Type.Optional(Type.String({ description: 'Path of field with violation.' })),
  },
  { ref: 'FieldViolation' },
)

export type FieldViolation = Static<typeof FieldViolationSchema>

export const FilterCreatedSchema = Type.Object(
  {},
  { ref: 'FilterCreated', description: 'A filter was created.' },
)

export type FilterCreated = Static<typeof FilterCreatedSchema>

export const FilterDeletedSchema = Type.Object(
  {},
  { ref: 'FilterDeleted', description: 'A filter was deleted.' },
)

export type FilterDeleted = Static<typeof FilterDeletedSchema>

export const FilterUpdateSchema = Type.Object(
  {
    filterCreated: Type.Optional(FilterCreatedSchema),
    filterDeleted: Type.Optional(FilterDeletedSchema),
    filterId: Type.Optional(Type.String()),
  },
  {
    ref: 'FilterUpdate',
    description:
      'HistoryRecord for changes associated with a filter, namely: FILTER_CREATED FILTER_DELETED',
  },
)

export type FilterUpdate = Static<typeof FilterUpdateSchema>

export const ImapsyncFolderAttributeFolderMessageFlagsSchema = Type.Object(
  {
    flagged: Type.Optional(Type.Boolean({ description: 'Flagged state of the message.' })),
    seen: Type.Optional(Type.Boolean({ description: 'Seen state of the message.' })),
  },
  { ref: 'ImapsyncFolderAttributeFolderMessageFlags' },
)

export type ImapsyncFolderAttributeFolderMessageFlags = Static<
  typeof ImapsyncFolderAttributeFolderMessageFlagsSchema
>

export const ImapsyncFolderAttributeFolderMessageSchema = Type.Object(
  {
    flags: Type.Optional(ImapsyncFolderAttributeFolderMessageFlagsSchema),
    uid: Type.Optional(Type.String({ description: 'UID of the message.' })),
  },
  { ref: 'ImapsyncFolderAttributeFolderMessage' },
)

export type ImapsyncFolderAttributeFolderMessage = Static<
  typeof ImapsyncFolderAttributeFolderMessageSchema
>

export const FolderSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Folder mapping id.' })),
    message: Type.Optional(
      Type.Array(ImapsyncFolderAttributeFolderMessageSchema, {
        description: 'One for each copy of the message in the IMAP folder.',
      }),
    ),
  },
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const FolderAttributeSchema = Type.Object(
  {
    folder: Type.Optional(
      Type.Array(FolderSchema, {
        description: 'List of all IMAP folders where the message presents.',
      }),
    ),
  },
  { ref: 'FolderAttribute', description: 'This is the content of //imapsync/folder attribute.' },
)

export type FolderAttribute = Static<typeof FolderAttributeSchema>

export const FreshnessOptionsSchema = Type.Object(
  {
    freshnessDuration: Type.Optional(
      Type.String({
        description:
          'The duration after which an object should be considered stale. The default value is 180 days (in seconds).',
      }),
    ),
    freshnessProperty: Type.Optional(
      Type.String({
        description:
          'This property indicates the freshness level of the object in the index. If set, this property must be a top-level property within the property definitions and it must be a timestamp type or date type. Otherwise, the Indexing API uses updateTime as the freshness indicator. The maximum length is 256 characters. When a property is used to calculate freshness, the value defaults to 2 years from the current time.',
      }),
    ),
  },
  {
    ref: 'FreshnessOptions',
    description:
      'Indicates which freshness property to use when adjusting search ranking for an item. Fresher, more recent dates indicate higher quality. Use the freshness option property that best works with your data. For fileshare documents, last modified time is most relevant. For calendar event data, the time when the event occurs is a more relevant freshness indicator. In this way, calendar events that occur closer to the time of the search query are considered higher quality and ranked accordingly.',
  },
)

export type FreshnessOptions = Static<typeof FreshnessOptionsSchema>

export const ImapUidsReassignSchema = Type.Object(
  {
    labelId: Type.Optional(Type.String({ description: 'Label' })),
    messageId: Type.Optional(Type.Array(Type.String(), { description: 'The message Ids' })),
  },
  { ref: 'ImapUidsReassign' },
)

export type ImapUidsReassign = Static<typeof ImapUidsReassignSchema>

export const ImapUpdateSchema = Type.Object(
  { imapUidsReassign: Type.Optional(ImapUidsReassignSchema) },
  {
    ref: 'ImapUpdate',
    description: 'HistoryRecord for changes associated with IMAP, namely: IMAP_UIDS_REASSIGN',
  },
)

export type ImapUpdate = Static<typeof ImapUpdateSchema>

export const LabelCreatedSchema = Type.Object(
  {},
  { ref: 'LabelCreated', description: 'A label was created.' },
)

export type LabelCreated = Static<typeof LabelCreatedSchema>

export const LabelDeletedSchema = Type.Object(
  {},
  { ref: 'LabelDeleted', description: 'A label was deleted.' },
)

export type LabelDeleted = Static<typeof LabelDeletedSchema>

export const LabelRenamedSchema = Type.Object(
  { oldCanonicalName: Type.Optional(Type.String()) },
  { ref: 'LabelRenamed', description: 'A label was renamed.' },
)

export type LabelRenamed = Static<typeof LabelRenamedSchema>

export const LabelUpdatedSchema = Type.Object(
  {},
  {
    ref: 'LabelUpdated',
    description: 'A label pref was updated outside of a rename, create, or delete.',
  },
)

export type LabelUpdated = Static<typeof LabelUpdatedSchema>

export const LabelUpdateSchema = Type.Object(
  {
    canonicalName: Type.Optional(Type.String()),
    labelCreated: Type.Optional(LabelCreatedSchema),
    labelDeleted: Type.Optional(LabelDeletedSchema),
    labelId: Type.Optional(Type.String()),
    labelRenamed: Type.Optional(LabelRenamedSchema),
    labelUpdated: Type.Optional(LabelUpdatedSchema),
    syncId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'LabelUpdate',
    description:
      'HistoryRecord for changes associated with a label, namely: LABEL_CREATED LABEL_DELETED LABEL_RENAMED LABEL_UPDATED',
  },
)

export type LabelUpdate = Static<typeof LabelUpdateSchema>

export const FuseboxPrefUpdatePreStateSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  {
    ref: 'FuseboxPrefUpdatePreState',
    description: 'If the Value field is not set this means the pref did not exist.',
  },
)

export type FuseboxPrefUpdatePreState = Static<typeof FuseboxPrefUpdatePreStateSchema>

export const PrefDeletedSchema = Type.Object(
  {},
  { ref: 'PrefDeleted', description: 'PREF_DELETED' },
)

export type PrefDeleted = Static<typeof PrefDeletedSchema>

export const PrefWrittenSchema = Type.Object(
  { value: Type.Optional(Type.String()) },
  { ref: 'PrefWritten', description: 'PREF_WRITTEN' },
)

export type PrefWritten = Static<typeof PrefWrittenSchema>

export const PrefUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the affected preference.' })),
    preState: Type.Optional(FuseboxPrefUpdatePreStateSchema),
    prefDeleted: Type.Optional(PrefDeletedSchema),
    prefWritten: Type.Optional(PrefWrittenSchema),
  },
  {
    ref: 'PrefUpdate',
    description:
      'HistoryRecord for changes associated with prefs, namely: PREF_WRITTEN PREF_DELETED',
  },
)

export type PrefUpdate = Static<typeof PrefUpdateSchema>

export const LabelAddedSchema = Type.Object(
  {
    labelId: Type.Optional(Type.String()),
    labelName: Type.Optional(Type.String()),
    messageKeys: Type.Optional(Type.Array(MultiKeySchema)),
    syncId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'LabelAdded',
    description: 'A label was added to some (subset of the) messages in this thread.',
  },
)

export type LabelAdded = Static<typeof LabelAddedSchema>

export const LabelRemovedSchema = Type.Object(
  {
    labelId: Type.Optional(Type.String()),
    labelName: Type.Optional(Type.String()),
    messageKeys: Type.Optional(Type.Array(MultiKeySchema)),
    syncId: Type.Optional(Type.Integer()),
  },
  {
    ref: 'LabelRemoved',
    description: 'A label was removed from some (subset of the) messages in this thread.',
  },
)

export type LabelRemoved = Static<typeof LabelRemovedSchema>

export const MessageAddedSchema = Type.Object(
  {
    attributeIds: Type.Optional(Type.Array(Type.String())),
    labelIds: Type.Optional(Type.Array(Type.String())),
    messageKey: Type.Optional(MultiKeySchema),
    syncIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Note that there can be fewer sync ids than label ids.',
      }),
    ),
  },
  { ref: 'MessageAdded', description: 'A message was added. Specifying id and initial labels.' },
)

export type MessageAdded = Static<typeof MessageAddedSchema>

export const ImapSyncDeleteSchema = Type.Object(
  { mappings: Type.Optional(FolderAttributeSchema), msgId: Type.Optional(Type.String()) },
  {
    ref: 'ImapSyncDelete',
    description:
      'Message delete history record extension that exports //imapsync/folder attribute of deleted messages which have ^is label.',
  },
)

export type ImapSyncDelete = Static<typeof ImapSyncDeleteSchema>

export const WonderMessageMappingSchema = Type.Object(
  {
    wonderCardMessageId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of wonder card (client-generated) message IDs generated based on the original message.',
      }),
    ),
  },
  {
    ref: 'WonderMessageMapping',
    description:
      'Card mapping attached to original message as an attribute stored at /wonder/message_mapping/{vertical} Next ID: 2',
  },
)

export type WonderMessageMapping = Static<typeof WonderMessageMappingSchema>

export const WonderCardDeleteSchema = Type.Object(
  {
    messageMappings: Type.Optional(
      Type.Record(Type.String(), WonderMessageMappingSchema, {
        description:
          'Contains <{@code WonderCardType} enum value, value of /wonder/message_mapping/{vertical} attribute of deleted message> pairs.',
      }),
    ),
    msgId: Type.Optional(
      Type.String({ description: 'Message ID of the original deleted message' }),
    ),
  },
  {
    ref: 'WonderCardDelete',
    description:
      'Message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have any smartmail label (eg. ^cob_sm_invoice). go/how-dd-card-deletion',
  },
)

export type WonderCardDelete = Static<typeof WonderCardDeleteSchema>

export const MessageDeletedSchema = Type.Object(
  {
    imapSyncMappings: Type.Optional(
      Type.Array(ImapSyncDeleteSchema, {
        description:
          "Value of coproc's message delete history record extension that exports /imapsync/folder attribute of deleted messages which have ^is label.",
      }),
    ),
    messageKeys: Type.Optional(Type.Array(MultiKeySchema)),
    wonderCardMappings: Type.Optional(
      Type.Array(WonderCardDeleteSchema, {
        description:
          "Value of coproc's message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have smartmail label (eg. ^cob_sm_invoice, etc).",
      }),
    ),
  },
  {
    ref: 'MessageDeleted',
    description: 'Some (subset of the) messages in this thread were deleted.',
  },
)

export type MessageDeleted = Static<typeof MessageDeletedSchema>

export const PreStateSchema = Type.Object(
  {
    labelIds: Type.Optional(Type.Array(Type.String())),
    messageKey: Type.Optional(MultiKeySchema),
    syncIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Note that there can be fewer sync ids than label ids.',
      }),
    ),
    threadKey: Type.Optional(MultiKeySchema),
  },
  {
    ref: 'PreState',
    description:
      'State of the thread previous to the update. This really just describes the label state of all messages before the update.',
  },
)

export type PreState = Static<typeof PreStateSchema>

export const ThreadKeySetSchema = Type.Object(
  {
    messageKeys: Type.Optional(
      Type.Array(MultiKeySchema, { description: 'Messages on which the thread_key was changed.' }),
    ),
    newThreadKey: Type.Optional(MultiKeySchema),
  },
  {
    ref: 'ThreadKeySet',
    description: 'The ThreadKey was set on some (subset of the) messages in this thread.',
  },
)

export type ThreadKeySet = Static<typeof ThreadKeySetSchema>

export const TopicStateSchema = Type.Object(
  {
    labelIdMessageCount: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'Map of label => count of topic constituent messages with label These only contain counts of labels that are relevant for topic normalization/denormalization. Eg. If a topic thread has 5 constituents, 4 of which are in inbox, this will contain ^i => 4. Some labels of interest are archive, inbox, trash, spam, etc.',
      }),
    ),
    numConstituents: Type.Optional(
      Type.Integer({ description: 'Number of constituents for this entity.' }),
    ),
  },
  { ref: 'TopicState', description: 'State of an topic thread as maintained within Tingle.' },
)

export type TopicState = Static<typeof TopicStateSchema>

export const TopicStateUpdateSchema = Type.Object(
  { topicState: Type.Optional(TopicStateSchema) },
  { ref: 'TopicStateUpdate' },
)

export type TopicStateUpdate = Static<typeof TopicStateUpdateSchema>

export const ThreadUpdateSchema = Type.Object(
  {
    attributeRemoved: Type.Optional(AttributeRemovedSchema),
    attributeSet: Type.Optional(AttributeSetSchema),
    labelAdded: Type.Optional(LabelAddedSchema),
    labelRemoved: Type.Optional(LabelRemovedSchema),
    lastHistoryRecordId: Type.Optional(
      Type.String({
        description: 'Indicates the record id of the last operation that modified this thread.',
      }),
    ),
    messageAdded: Type.Optional(MessageAddedSchema),
    messageDeleted: Type.Optional(MessageDeletedSchema),
    originalThreadKey: Type.Optional(MultiKeySchema),
    preState: Type.Optional(
      Type.Array(PreStateSchema, {
        description:
          'The PreStates of all messages before the transaction. These are suppressed if the client requested that prestates not be included in the output of the GetHistoryRequest.',
      }),
    ),
    threadKey: Type.Optional(MultiKeySchema),
    threadKeySet: Type.Optional(ThreadKeySetSchema),
    threadLocator: Type.Optional(Type.String({ description: 'Thread PLID' })),
    topicStateUpdate: Type.Optional(TopicStateUpdateSchema),
  },
  {
    ref: 'ThreadUpdate',
    description:
      'HistoryRecord for changes associated with a thread, namely: MESSAGE_ADDED MESSAGE_DELETED LABEL_ADDED LABEL_REMOVED ATTRIBUTE_SET ATTRIBUTE_REMOVED THREAD_KEY_SET All label_ids refer to the (unchanging) value as defined by the Label.id field in labels.proto. In particular, it is *not* the canonical_name.',
  },
)

export type ThreadUpdate = Static<typeof ThreadUpdateSchema>

export const TransactionContextSchema = Type.Object(
  {
    endingRecordId: Type.Optional(
      Type.String({
        description:
          'The last HistoryRecord of the transaction. Note that this may correspond to a record that is filtered by Tingle (and thus not returned to the client). See http://b/9513464.',
      }),
    ),
    startingRecordId: Type.Optional(
      Type.String({
        description:
          'The first HistoryRecord of the transaction. Note that this may be a record of type INTERNAL.',
      }),
    ),
    writeTimestampUs: Type.Optional(
      Type.String({ description: 'The microsecond timestamp of the transaction.' }),
    ),
  },
  {
    ref: 'TransactionContext',
    description:
      'Storage information pertaining to the transaction with which a HistoryRecord is associated.',
  },
)

export type TransactionContext = Static<typeof TransactionContextSchema>

export const TransactionDebugInfoSchema = Type.Object(
  {},
  {
    ref: 'TransactionDebugInfo',
    description:
      'HistoryRecord for debug info associated with the transaction, namely: TXN_DEBUG_INFO TODO(b/143845917) This is a short-term workaround for unblocking fusebox writes migration. Clean up the code or land a long-term solution after the rollout. go/diff-to-historyrecord',
  },
)

export type TransactionDebugInfo = Static<typeof TransactionDebugInfoSchema>

export const HistoryRecordSchema = Type.Object(
  {
    clientContext: Type.Optional(ClientContextSchema),
    filterUpdate: Type.Optional(FilterUpdateSchema),
    imapUpdate: Type.Optional(ImapUpdateSchema),
    labelUpdate: Type.Optional(LabelUpdateSchema),
    prefUpdate: Type.Optional(PrefUpdateSchema),
    recordId: Type.Optional(
      Type.String({
        description:
          'Each HistoryRecord has a unique id. Ids are monotonically increasing, and not necessarily contiguous.',
      }),
    ),
    threadUpdate: Type.Optional(ThreadUpdateSchema),
    transactionContext: Type.Optional(TransactionContextSchema),
    txnDebugInfo: Type.Optional(TransactionDebugInfoSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('INTERNAL'),
        Type.Literal('MESSAGE_ADDED'),
        Type.Literal('MESSAGE_DELETED'),
        Type.Literal('LABEL_ADDED'),
        Type.Literal('LABEL_REMOVED'),
        Type.Literal('ATTRIBUTE_SET'),
        Type.Literal('ATTRIBUTE_REMOVED'),
        Type.Literal('THREAD_KEY_SET'),
        Type.Literal('LABEL_CREATED'),
        Type.Literal('LABEL_DELETED'),
        Type.Literal('LABEL_RENAMED'),
        Type.Literal('LABEL_UPDATED'),
        Type.Literal('PREF_WRITTEN'),
        Type.Literal('PREF_DELETED'),
        Type.Literal('FILTER_CREATED'),
        Type.Literal('FILTER_DELETED'),
        Type.Literal('IMAP_UIDS_REASSIGN'),
        Type.Literal('TOPIC_STATE_UPDATED'),
        Type.Literal('TXN_DEBUG_INFO'),
      ]),
    ),
  },
  { ref: 'HistoryRecord' },
)

export type HistoryRecord = Static<typeof HistoryRecordSchema>

export const HistorySchema = Type.Object(
  { record: Type.Optional(Type.Array(HistoryRecordSchema)) },
  { ref: 'History', description: 'The most recent history records associated with the item.' },
)

export type History = Static<typeof HistorySchema>

export const LabelsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The display name of the labels. This is populated (instead of the id) when the request fetch_spec has LABEL_DISPLAY_NAMES.',
      }),
    ),
    id: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The ids of the labels attached to the Item, e.g. "^i", "^x_1"',
      }),
    ),
  },
  { ref: 'Labels' },
)

export type Labels = Static<typeof LabelsSchema>

export const ReferenceSchema = Type.Object(
  {
    blobId: Type.Optional(Type.String()),
    contentType: Type.Optional(Type.String()),
    hash: Type.Optional(Type.String()),
    key: Type.Optional(Type.String({ description: 'LINT.IfChange' })),
    name: Type.Optional(
      Type.String({
        description:
          'LINT.ThenChange(//depot/google3/storage/slice/production/gmail/ user_data_tables.pi)',
      }),
    ),
    size: Type.Optional(Type.String()),
  },
  {
    ref: 'Reference',
    description:
      'All fields in this proto are now columns in spanner see google3/storage/slice/production/gmail/user_data_tables.pi for documentation.',
  },
)

export type Reference = Static<typeof ReferenceSchema>

export const ReferencesSchema = Type.Object(
  { references: Type.Optional(Type.Array(ReferenceSchema)) },
  { ref: 'References' },
)

export type References = Static<typeof ReferencesSchema>

export const MatchInfoSchema = Type.Object(
  {
    matchingImageReferenceKey: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Reference keys for image attachments that matches search query.',
      }),
    ),
  },
  { ref: 'MatchInfo' },
)

export type MatchInfo = Static<typeof MatchInfoSchema>

export const ItemPartsSchema = Type.Object(
  {},
  {
    ref: 'ItemParts',
    description:
      'Container for type-specific extensions of an Item. This protobuf is defined in a separate file to allow types to reference/extend the message without depending on other fusebox protobufs. See items.proto.',
  },
)

export type ItemParts = Static<typeof ItemPartsSchema>

export const JobsettedServerSpecSchema = Type.Object(
  {
    portName: Type.Optional(
      Type.String({
        description: 'E.g. "gateway", "stubby" etc. Leave unset to use the default unnamed port.',
      }),
    ),
    serverName: Type.Optional(
      Type.String({ description: 'E.g. "satellite-server", "bigtop-sync", etc.' }),
    ),
  },
  {
    ref: 'JobsettedServerSpec',
    description: 'Identifies a jobsetted server as a target for Trigger dispatch.',
  },
)

export type JobsettedServerSpec = Static<typeof JobsettedServerSpecSchema>

export const MessageSetSchema = Type.Object(
  {},
  { ref: 'MessageSet', description: "This is proto2's version of MessageSet." },
)

export type MessageSet = Static<typeof MessageSetSchema>

export const RpcOptionsSchema = Type.Object(
  { requestExtensions: Type.Optional(MessageSetSchema) },
  { ref: 'RpcOptions', description: 'Options for Triggers dispatched via RPC.' },
)

export type RpcOptions = Static<typeof RpcOptionsSchema>

export const TriggerActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('ACTION_NONE'),
        Type.Literal('ACTION_DELETE'),
        Type.Literal('ACTION_CREATE_NEW_TRIGGER'),
        Type.Literal('ACTION_MESSAGE_EXPUNGE'),
        Type.Literal('ACTION_RETENTION_POLICY_UPDATE'),
        Type.Literal('ACTION_UPDATE_ICEBOX_MODEL'),
        Type.Literal('ACTION_INVOKE_CS'),
        Type.Literal('ACTION_INVOKE_STRATUS'),
        Type.Literal('ACTION_PDH_EXPUNGE'),
        Type.Literal('ACTION_QUERY_RETENTION'),
        Type.Literal('ACTION_INVOKE_JOBSETTED_PRIMARY'),
        Type.Literal('ACTION_INVOKE_TASKS_SERVER'),
        Type.Literal('ACTION_INVOKE_PUBLISHER'),
        Type.Literal('ACTION_INVOKE_OBSERVER'),
        Type.Literal('ACTION_PUSH_HISTORY_TO_PDH'),
        Type.Literal('ACTION_INVOKE_STUBBY_DISPATCHER'),
        Type.Literal('ACTION_PDH_BACKFILL'),
        Type.Literal('ACTION_MESSAGE_UNDELETE'),
        Type.Literal('ACTION_VAULT_END_USER_ACCESS'),
        Type.Literal('ACTION_INVOKE_GROUPS'),
        Type.Literal('ACTION_ACCOUNT_INITIALIZATION'),
        Type.Literal('ACTION_INVOKE_OBSERVER_WIPEOUT'),
        Type.Literal('ACTION_SERVICE_REMOVED_MESSAGE_EXPUNGE'),
        Type.Literal('ACTION_EVERCLEAR_EXPUNGE'),
        Type.Literal('ACTION_INVOKE_SMIME_CERTIFICATE_ISSUER'),
        Type.Literal('ACTION_GROUPS_QUERY_RETENTION'),
        Type.Literal('ACTION_INVOKE_SATELLITE_BACKUP'),
        Type.Literal('ACTION_INVOKE_DEBUG_LOG'),
        Type.Literal('ACTION_PREFERENCE_CLEANUP'),
        Type.Literal('ACTION_CARIBOU_DATA_RETENTION'),
        Type.Literal('ACTION_HISTORY_CLEANUP'),
        Type.Literal('ACTION_ITEM_BULK_RELABEL'),
        Type.Literal('ACTION_INVOKE_SATELLITE_IMAGE_PROCESSING'),
        Type.Literal('ACTION_CARIBOU_DATA_RETENTION_DIFF'),
        Type.Literal('ACTION_RELEVANCY_SCORE_BACKFILL'),
        Type.Literal('ACTION_PDH_PUSH_NOTIFICATION_BACKFILL'),
        Type.Literal('ACTION_AUTO_SAVE_DRAFT_EXPUNGE'),
      ]),
    ),
    data: Type.Optional(
      Type.String({ description: 'Clients should use extensions on the Trigger message instead.' }),
    ),
    dataInt: Type.Optional(Type.String()),
  },
  { ref: 'TriggerAction' },
)

export type TriggerAction = Static<typeof TriggerActionSchema>

export const TriggerKeySchema = Type.Object(
  {
    instanceId: Type.Optional(
      Type.String({
        description:
          'Identifier to distinguish multiple Triggers of the same type (per message or per account).',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A non-empty string that identifies the type of Trigger. Triggers of the same type may be batched together. The universe of values for the type field should be finite as it is used as a stats key.',
      }),
    ),
  },
  {
    ref: 'TriggerKey',
    description:
      'A TriggerKey (type + instance_id) uniquely identifies a trigger within a message for a message-trigger and within an account for an account-trigger.',
  },
)

export type TriggerKey = Static<typeof TriggerKeySchema>

export const TriggerSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Integer({
        description:
          'Each dispatcher should use an enum to for the actions that it supports. If a dispatcher has only one action, this does not need to be set. (It can be expanded later, defining the default behaviour as type 0.) For purposes such as batching, the type of a trigger is (dispatcher, action_type).',
      }),
    ),
    batchTimeUs: Type.Optional(
      Type.String({
        description:
          'Maximum possible delay in micros that can be tolerated so triggers can be batched, which makes processing more efficient compared to firing triggers individually. Note that the actual fire time will be somewhere in the timerange interval [fire_time_us, fire_time_us + batch_time_us).',
      }),
    ),
    dispatchId: Type.Optional(
      Type.Integer({ description: 'Must be set for DISPATCHER_STUBBY_DISPATCHER.' }),
    ),
    dispatcher: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPATCHER_COPROC'),
          Type.Literal('DISPATCHER_JOBSETTED_PRIMARY'),
          Type.Literal('DISPATCHER_STRATUS'),
          Type.Literal('DISPATCHER_TASKS_SERVER'),
          Type.Literal('DISPATCHER_STUBBY_DISPATCHER'),
          Type.Literal('DISPATCHER_CS'),
        ],
        { description: 'Which server should interpret action_type.' },
      ),
    ),
    fireTimeUs: Type.Optional(
      Type.String({
        description:
          'Earliest time to fire at in microseconds. The actual time that the trigger will fire will be in the timerange: [fire_time_us, fire_time_us + batch_time_us).',
      }),
    ),
    jobsettedServerSpec: Type.Optional(JobsettedServerSpecSchema),
    key: Type.Optional(Type.String({ description: 'The trigger key, if applicable.' })),
    rpcOptions: Type.Optional(RpcOptionsSchema),
    sliceFireTimeUs: Type.Optional(
      Type.String({
        description:
          'The slice_fire_time_us is automatically computed and stored as part of the trigger write. It represents the exact fire time at which the trigger will be queued to fire and will satisfy fire_time_us < slice_fire_time_us <= fire_time_us + batch_time_us Triggers have an index row in the slice trigger index with the row prefix matching this time. Note that this field is internal to gmail_cp and is ignored if set by external clients when adding / updating triggers.',
      }),
    ),
    triggerAction: Type.Optional(TriggerActionSchema),
    triggerKey: Type.Optional(TriggerKeySchema),
  },
  { ref: 'Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const TriggersSchema = Type.Object(
  { triggers: Type.Optional(Type.Array(TriggerSchema, { description: 'A list of triggers.' })) },
  { ref: 'Triggers' },
)

export type Triggers = Static<typeof TriggersSchema>

export const FuseboxItemSchema = Type.Object(
  {
    attributes: Type.Optional(AttributesSchema),
    creationTimeMicroseconds: Type.Optional(
      Type.String({ description: 'The creation time of the Item in micro seconds.' }),
    ),
    history: Type.Optional(HistorySchema),
    itemKey: Type.Optional(MultiKeySchema),
    labels: Type.Optional(LabelsSchema),
    lastModificationTimeUs: Type.Optional(
      Type.String({
        description:
          'The modification time of the Item in micro seconds. Modifications to the message include label addition, deletion, etc.',
      }),
    ),
    lockerReferences: Type.Optional(ReferencesSchema),
    matchInfo: Type.Optional(MatchInfoSchema),
    parts: Type.Optional(ItemPartsSchema),
    readTs: Type.Optional(
      Type.String({
        description:
          'The read timestamp at which this item was read. This is a temporary field used to check if two items streamed during dual reading were read at the same timestamp. This will be populated by Fusebox RPCs. "DO NOT USE UNLESS YOU TALK TO FUSEBOX TEAM (gmail-fusebox@)".',
      }),
    ),
    references: Type.Optional(ReferencesSchema),
    snippet: Type.Optional(
      Type.String({ description: 'The snippet is a brief bit of text describing this item.' }),
    ),
    threadKey: Type.Optional(MultiKeySchema),
    threadLocator: Type.Optional(
      Type.String({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      }),
    ),
    triggers: Type.Optional(TriggersSchema),
    version: Type.Optional(
      Type.String({
        description: 'The latest history operation id that resulted in a mutation of the item.',
      }),
    ),
  },
  {
    ref: 'FuseboxItem',
    description:
      'The Item message is the read interface for user data (traditionally referred to as a "message", such as a mail message or a chat message, but generalized to encompass other types such as tasks) and stored in Tingle. Each Item is associated with a single Thread. An Item contains three classes of data. (1): Item "fields" are common to items of all message types (e.g. mail, chat, task, etc.) and are identified by the ItemFieldSpec.FetchType enum when fetching Items. (2): Item "attributes" represent data associated with an Item that is stored on behalf of the client but to which the fusebox and storage layers are otherwise agnostic. (3): Item "parts" are application-defined protocol buffers that affect how the Item is indexed. Item parts are referenced as extensions to the ItemParts message. By default the application specifies the index terms associated with an Item part. For performance sensitive applications, the storage layer can be modified to understand and index data types natively.',
  },
)

export type FuseboxItem = Static<typeof FuseboxItemSchema>

export const RankSchema = Type.Object(
  {
    primary: Type.Optional(
      Type.String({
        description:
          'The primary rank is the most significant rank member. This rank element should always be present. Items with higher primary rank are always considered of higher rank than those of lower primary rank.',
      }),
    ),
    secondary: Type.Optional(
      Type.String({
        description:
          'The secondary rank may be used to rank items of identical primary rank. This rank element should always be present.',
      }),
    ),
  },
  {
    ref: 'Rank',
    description:
      'The rank contains a tuple of numbers which may be used as a general sort order. The rank should be treated as an ordered set of numbers, where the ordering is done in descending order of the most significant rank member. For example, given the following ranks described as (primary, secondary): (1,1), (1,2), (2,2) (2,1) The descending rank-order is: (2,2) > (2,1) > (1,2) > (1,1)',
  },
)

export type Rank = Static<typeof RankSchema>

export const FuseboxItemThreadMatchInfoSchema = Type.Object(
  {
    clusterId: Type.Optional(
      Type.String({
        description:
          'If SearchQuery.Options.Clustering is present, the query will be treated as a cluster query, and this field may be populated with the cluster ID of the cluster to which this thread belongs, if any. The cluster ID will be a label on the message.',
      }),
    ),
    lastMatchingItemId: Type.Optional(
      Type.String({
        description:
          'The server id of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
      }),
    ),
    lastMatchingItemKey: Type.Optional(MultiKeySchema),
    matchingItemKey: Type.Optional(
      Type.Array(MultiKeySchema, {
        description:
          'If SearchQuery.Options.compute_matching_items_per_thread, this field will contain the keys of all items that matched the query, in ascending order. Note that this option requires extra computation.',
      }),
    ),
    rank: Type.Optional(RankSchema),
  },
  {
    ref: 'FuseboxItemThreadMatchInfo',
    description:
      'In the context of a search, the MatchInfo contains information about which Items matched the query.',
  },
)

export type FuseboxItemThreadMatchInfo = Static<typeof FuseboxItemThreadMatchInfoSchema>

export const GetCustomerIndexStatsResponseSchema = Type.Object(
  {
    averageIndexedItemCount: Type.Optional(
      Type.String({
        description: 'Average item count for the given date range for which billing is done.',
      }),
    ),
    stats: Type.Optional(
      Type.Array(CustomerIndexStatsSchema, {
        description: 'Summary of indexed item counts, one for each day in the requested range.',
      }),
    ),
  },
  { ref: 'GetCustomerIndexStatsResponse' },
)

export type GetCustomerIndexStatsResponse = Static<typeof GetCustomerIndexStatsResponseSchema>

export const GetCustomerQueryStatsResponseSchema = Type.Object(
  {
    stats: Type.Optional(Type.Array(CustomerQueryStatsSchema)),
    totalQueryCount: Type.Optional(
      Type.String({
        description: 'Total successful query count (status code 200) for the given date range.',
      }),
    ),
  },
  { ref: 'GetCustomerQueryStatsResponse' },
)

export type GetCustomerQueryStatsResponse = Static<typeof GetCustomerQueryStatsResponseSchema>

export const GetCustomerSearchApplicationStatsResponseSchema = Type.Object(
  {
    averageSearchApplicationCount: Type.Optional(
      Type.String({ description: 'Average search application count for the given date range.' }),
    ),
    stats: Type.Optional(
      Type.Array(CustomerSearchApplicationStatsSchema, {
        description: 'Search application stats by date.',
      }),
    ),
  },
  {
    ref: 'GetCustomerSearchApplicationStatsResponse',
    description: 'Response format for search application stats for a customer.',
  },
)

export type GetCustomerSearchApplicationStatsResponse = Static<
  typeof GetCustomerSearchApplicationStatsResponseSchema
>

export const GetCustomerSessionStatsResponseSchema = Type.Object(
  { stats: Type.Optional(Type.Array(CustomerSessionStatsSchema)) },
  { ref: 'GetCustomerSessionStatsResponse' },
)

export type GetCustomerSessionStatsResponse = Static<typeof GetCustomerSessionStatsResponseSchema>

export const GetCustomerUserStatsResponseSchema = Type.Object(
  { stats: Type.Optional(Type.Array(CustomerUserStatsSchema)) },
  { ref: 'GetCustomerUserStatsResponse' },
)

export type GetCustomerUserStatsResponse = Static<typeof GetCustomerUserStatsResponseSchema>

export const GetDataSourceIndexStatsResponseSchema = Type.Object(
  {
    averageIndexedItemCount: Type.Optional(
      Type.String({
        description: 'Average item count for the given date range for which billing is done.',
      }),
    ),
    stats: Type.Optional(
      Type.Array(DataSourceIndexStatsSchema, {
        description: 'Summary of indexed item counts, one for each day in the requested range.',
      }),
    ),
  },
  { ref: 'GetDataSourceIndexStatsResponse' },
)

export type GetDataSourceIndexStatsResponse = Static<typeof GetDataSourceIndexStatsResponseSchema>

export const SearchApplicationQueryStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    queryCountByStatus: Type.Optional(Type.Array(QueryCountByStatusSchema)),
  },
  {
    ref: 'SearchApplicationQueryStats',
    description: 'Search application level query stats per date',
  },
)

export type SearchApplicationQueryStats = Static<typeof SearchApplicationQueryStatsSchema>

export const GetSearchApplicationQueryStatsResponseSchema = Type.Object(
  {
    stats: Type.Optional(
      Type.Array(SearchApplicationQueryStatsSchema, {
        description: 'Query stats per date for a search application.',
      }),
    ),
    totalQueryCount: Type.Optional(
      Type.String({
        description: 'Total successful query count (status code 200) for the given date range.',
      }),
    ),
  },
  {
    ref: 'GetSearchApplicationQueryStatsResponse',
    description:
      'Response format for getting query stats for a search application between given dates.',
  },
)

export type GetSearchApplicationQueryStatsResponse = Static<
  typeof GetSearchApplicationQueryStatsResponseSchema
>

export const SearchApplicationSessionStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    searchSessionsCount: Type.Optional(
      Type.String({ description: 'The count of search sessions on the day' }),
    ),
  },
  { ref: 'SearchApplicationSessionStats' },
)

export type SearchApplicationSessionStats = Static<typeof SearchApplicationSessionStatsSchema>

export const GetSearchApplicationSessionStatsResponseSchema = Type.Object(
  { stats: Type.Optional(Type.Array(SearchApplicationSessionStatsSchema)) },
  { ref: 'GetSearchApplicationSessionStatsResponse' },
)

export type GetSearchApplicationSessionStatsResponse = Static<
  typeof GetSearchApplicationSessionStatsResponseSchema
>

export const SearchApplicationUserStatsSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    oneDayActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past one day' }),
    ),
    sevenDaysActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past seven days' }),
    ),
    thirtyDaysActiveUsersCount: Type.Optional(
      Type.String({ description: 'The count of unique active users in the past thirty days' }),
    ),
  },
  { ref: 'SearchApplicationUserStats' },
)

export type SearchApplicationUserStats = Static<typeof SearchApplicationUserStatsSchema>

export const GetSearchApplicationUserStatsResponseSchema = Type.Object(
  { stats: Type.Optional(Type.Array(SearchApplicationUserStatsSchema)) },
  { ref: 'GetSearchApplicationUserStatsResponse' },
)

export type GetSearchApplicationUserStatsResponse = Static<
  typeof GetSearchApplicationUserStatsResponseSchema
>

export const IdSchema = Type.Object(
  {
    creatorUserId: Type.Optional(
      Type.String({
        description:
          'The User account in which the DirEntry was originally created. If name_space==GAIA, then it\'s the gaia_id of the user this id is referring to. This field should really be called the "bucket ID", not the creator ID. In some circumstances, such as copying a Google Docs file, a user can create an item in a different user\'s bucket, so it should not be relied upon for anything other than bucket location. To look up the requesting user who initially created item, use the `creator_id` DirEntry field instead.',
      }),
    ),
    localId: Type.Optional(
      Type.String({
        description:
          "The local identifier for the DirEntry (local to the creator's account). local_id + app_name is guaranteed to be unique within the creator account, but not across all User accounts. The string is case sensitive. Ignore if name_space==GAIA. NB For name_space==COSMO, all local_id's should be defined in google3/java/com/google/storage/cosmo/server/api/SpecialObjectIds.java as they have a special predefined meaning. See cosmo.client.CosmoIdFactory.createObjectId(long,String) for IMPORTANT recommendations when generating IDs.",
      }),
    ),
    nameSpace: Type.Optional(
      Type.Integer({
        description:
          'The name space in which this id is unique (typically the application that created it). Values should be drawn from the above enum, but for experimentation, use values greater than 1000.',
      }),
    ),
  },
  {
    ref: 'Id',
    description:
      'Identifies a particular object, including both Users and DirEntries. This Id is unique across the entire server instance, such as the production or qa instance.',
  },
)

export type Id = Static<typeof IdSchema>

export const ShareScopeSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        description:
          'If scope is DOMAIN, this field contains the dasher domain, for example "google.com".',
      }),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PRIVATE'),
          Type.Literal('LIMITED'),
          Type.Literal('EXTENDED'),
          Type.Literal('DASHER_DOMAIN'),
          Type.Literal('PUBLIC'),
        ],
        { description: 'The scope to which the content was shared.' },
      ),
    ),
  },
  { ref: 'ShareScope' },
)

export type ShareScope = Static<typeof ShareScopeSchema>

export const GoogleDocsResultInfoSchema = Type.Object(
  {
    attachmentSha1: Type.Optional(
      Type.String({ description: 'The SHA1 hash of the object in Drive, if any.' }),
    ),
    cosmoId: Type.Optional(IdSchema),
    cosmoNameSpace: Type.Optional(
      Type.Integer({
        description:
          'For Cosmo objects, the Cosmo namespace the object was in. This allows downstream clients to identify whether a document was created in Writely or Kix, Presently or Punch, or whether it was uploaded from GDrive. See storage_cosmo.Id.NAME_SPACE for a list of all Cosmo name spaces.',
      }),
    ),
    encryptedId: Type.Optional(
      Type.String({
        description:
          'The encrypted (user-visible) id of this object. Knowing the id is sufficient to create a canonical URL for this document.',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The mimetype of the document.' })),
    shareScope: Type.Optional(ShareScopeSchema),
  },
  {
    ref: 'GoogleDocsResultInfo',
    description:
      'A message containing information about a specific result. This information is passed to the scorer and beyond; in particular, GWS relies on it to format the result in the UI. Split from GoogleDocsMetadata in case we later want to reuse the message.',
  },
)

export type GoogleDocsResultInfo = Static<typeof GoogleDocsResultInfoSchema>

export const VideoInfoSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({
        description:
          'Duration of the video in milliseconds. This field can be absent for recently uploaded video or inaccurate sometimes.',
      }),
    ),
  },
  { ref: 'VideoInfo', description: 'Next tag: 2' },
)

export type VideoInfo = Static<typeof VideoInfoSchema>

export const TypeInfoSchema = Type.Object(
  { videoInfo: Type.Optional(VideoInfoSchema) },
  { ref: 'TypeInfo', description: 'Next tag: 2' },
)

export type TypeInfo = Static<typeof TypeInfoSchema>

export const GoogleDocsMetadataSchema = Type.Object(
  {
    aclInfo: Type.Optional(AclInfoSchema),
    documentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('DOCUMENT'),
          Type.Literal('PRESENTATION'),
          Type.Literal('SPREADSHEET'),
          Type.Literal('PDF'),
          Type.Literal('IMAGE'),
          Type.Literal('BINARY_BLOB'),
          Type.Literal('FUSION_TABLE'),
          Type.Literal('FOLDER'),
          Type.Literal('DRAWING'),
          Type.Literal('VIDEO'),
          Type.Literal('FORM'),
          Type.Literal('DRAFT_SITE'),
          Type.Literal('DRAFT_SITE_PAGE'),
          Type.Literal('JAM'),
          Type.Literal('SHORTCUT'),
          Type.Literal('SCRIPT'),
        ],
        { description: 'The conceptual type (presentation, document, etc.) of this document.' },
      ),
    ),
    fileExtension: Type.Optional(
      Type.String({
        description:
          'The file extension of the document. NOTE: As of October 2018 this field is not backfilled for old documents.',
      }),
    ),
    lastContentModifiedTimestamp: Type.Optional(
      Type.String({
        description:
          'The last time this document was modified, in seconds since epoch. Only counts content modifications.',
      }),
    ),
    numSubscribers: Type.Optional(
      Type.Integer({ description: 'Contains number of subscribers for the document.' }),
    ),
    numViewers: Type.Optional(Type.Integer({ description: 'Size of untruncated viewers list.' })),
    resultInfo: Type.Optional(GoogleDocsResultInfoSchema),
    typeInfo: Type.Optional(TypeInfoSchema),
  },
  {
    ref: 'GoogleDocsMetadata',
    description:
      'The corpus specific metadata for office-type documents, from Google Docs and other sources. This message is passed to the scorer and beyond. Next tag: 9',
  },
)

export type GoogleDocsMetadata = Static<typeof GoogleDocsMetadataSchema>

export const HtmlOperatorOptionsSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the html property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator return all items where *<value>* matches the value of any html properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'HtmlOperatorOptions',
    description:
      'Used to provide a search operator for html properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type HtmlOperatorOptions = Static<typeof HtmlOperatorOptionsSchema>

export const RetrievalImportanceSchema = Type.Object(
  {
    importance: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT'),
          Type.Literal('HIGHEST'),
          Type.Literal('HIGH'),
          Type.Literal('LOW'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'Indicates the ranking importance given to property when it is matched during retrieval. Once set, the token importance of a property cannot be changed.',
        },
      ),
    ),
  },
  { ref: 'RetrievalImportance' },
)

export type RetrievalImportance = Static<typeof RetrievalImportanceSchema>

export const HtmlPropertyOptionsSchema = Type.Object(
  {
    operatorOptions: Type.Optional(HtmlOperatorOptionsSchema),
    retrievalImportance: Type.Optional(RetrievalImportanceSchema),
  },
  { ref: 'HtmlPropertyOptions', description: 'The options for html properties.' },
)

export type HtmlPropertyOptions = Static<typeof HtmlPropertyOptionsSchema>

export const HtmlValuesSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The maximum allowable length for html values is 2048 characters.',
      }),
    ),
  },
  { ref: 'HtmlValues', description: 'List of html values.' },
)

export type HtmlValues = Static<typeof HtmlValuesSchema>

export const IndexItemOptionsSchema = Type.Object(
  {
    allowUnknownGsuitePrincipals: Type.Optional(
      Type.Boolean({
        description:
          'Specifies if the index request should allow Google Workspace principals that do not exist or are deleted.',
      }),
    ),
  },
  { ref: 'IndexItemOptions' },
)

export type IndexItemOptions = Static<typeof IndexItemOptionsSchema>

export const PrincipalSchema = Type.Object(
  {
    groupResourceName: Type.Optional(
      Type.String({
        description:
          'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
      }),
    ),
    gsuitePrincipal: Type.Optional(GSuitePrincipalSchema),
    userResourceName: Type.Optional(
      Type.String({
        description:
          'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
      }),
    ),
  },
  { ref: 'Principal', description: 'Reference to a user, group, or domain.' },
)

export type Principal = Static<typeof PrincipalSchema>

export const ItemAclSchema = Type.Object(
  {
    aclInheritanceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOT_APPLICABLE'),
          Type.Literal('CHILD_OVERRIDE'),
          Type.Literal('PARENT_OVERRIDE'),
          Type.Literal('BOTH_PERMIT'),
        ],
        {
          description:
            'Sets the type of access rules to apply when an item inherits its ACL from a parent. This should always be set in tandem with the inheritAclFrom field. Also, when the inheritAclFrom field is set, this field should be set to a valid AclInheritanceType.',
        },
      ),
    ),
    deniedReaders: Type.Optional(
      Type.Array(PrincipalSchema, {
        description:
          'List of principals who are explicitly denied access to the item in search results. While principals are denied access by default, use denied readers to handle exceptions and override the list allowed readers. The maximum number of elements is 100.',
      }),
    ),
    inheritAclFrom: Type.Optional(
      Type.String({
        description:
          'The name of the item to inherit the Access Permission List (ACL) from. Note: ACL inheritance *only* provides access permissions to child items and does not define structural relationships, nor does it provide convenient ways to delete large groups of items. Deleting an ACL parent from the index only alters the access permissions of child items that reference the parent in the inheritAclFrom field. The item is still in the index, but may not visible in search results. By contrast, deletion of a container item also deletes all items that reference the container via the containerName field. The maximum length for this field is 1536 characters.',
      }),
    ),
    owners: Type.Optional(
      Type.Array(PrincipalSchema, {
        description:
          'Optional. List of owners for the item. This field has no bearing on document access permissions. It does, however, offer a slight ranking boosts items where the querying user is an owner. The maximum number of elements is 5.',
      }),
    ),
    readers: Type.Optional(
      Type.Array(PrincipalSchema, {
        description:
          'List of principals who are allowed to see the item in search results. Optional if inheriting permissions from another item or if the item is not intended to be visible, such as virtual containers. The maximum number of elements is 1000.',
      }),
    ),
  },
  {
    ref: 'ItemAcl',
    description:
      'Access control list information for the item. For more information see [Map ACLs](https://developers.google.com/cloud-search/docs/guides/acls).',
  },
)

export type ItemAcl = Static<typeof ItemAclSchema>

export const UploadItemRefSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the content reference. The maximum length is 2048 characters.',
      }),
    ),
  },
  {
    ref: 'UploadItemRef',
    description:
      'Represents an upload session reference. This reference is created via upload method. This reference is valid for 30 days after its creation. Updating of item content may refer to this uploaded content via contentDataRef.',
  },
)

export type UploadItemRef = Static<typeof UploadItemRefSchema>

export const ItemContentSchema = Type.Object(
  {
    contentDataRef: Type.Optional(UploadItemRefSchema),
    contentFormat: Type.Optional(
      Type.Union([
        Type.Literal('UNSPECIFIED'),
        Type.Literal('HTML'),
        Type.Literal('TEXT'),
        Type.Literal('RAW'),
      ]),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          'Hashing info calculated and provided by the API client for content. Can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    inlineContent: Type.Optional(
      Type.String({
        description:
          'Content that is supplied inlined within the update method. The maximum length is 102400 bytes (100 KiB).',
      }),
    ),
  },
  {
    ref: 'ItemContent',
    description:
      'Content of an item to be indexed and surfaced by Cloud Search. Only UTF-8 encoded strings are allowed as inlineContent. If the content is uploaded and not binary, it must be UTF-8 encoded.',
  },
)

export type ItemContent = Static<typeof ItemContentSchema>

export const InteractionSchema = Type.Object(
  {
    interactionTime: Type.Optional(
      Type.String({
        description:
          'The time when the user acted on the item. If multiple actions of the same type exist for a single user, only the most recent action is recorded.',
      }),
    ),
    principal: Type.Optional(PrincipalSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('UNSPECIFIED'), Type.Literal('VIEW'), Type.Literal('EDIT')]),
    ),
  },
  { ref: 'Interaction', description: 'Represents an interaction between a user and an item.' },
)

export type Interaction = Static<typeof InteractionSchema>

export const SearchQualityMetadataSchema = Type.Object(
  {
    quality: Type.Optional(
      Type.Number({
        description:
          'An indication of the quality of the item, used to influence search quality. Value should be between 0.0 (lowest quality) and 1.0 (highest quality). The default value is 0.0.',
      }),
    ),
  },
  { ref: 'SearchQualityMetadata', description: 'Additional search quality metadata of the item.' },
)

export type SearchQualityMetadata = Static<typeof SearchQualityMetadataSchema>

export const ItemMetadataSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({
        description:
          'The name of the container for this item. Deletion of the container item leads to automatic deletion of this item. Note: ACLs are not inherited from a container item. To provide ACL inheritance for an item, use the inheritAclFrom field. The maximum length is 1536 characters.',
      }),
    ),
    contentLanguage: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code for the item, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. The maximum length is 32 characters.',
      }),
    ),
    contextAttributes: Type.Optional(
      Type.Array(ContextAttributeSchema, {
        description:
          'A set of named attributes associated with the item. This can be used for influencing the ranking of the item based on the context in the request. The maximum number of elements is 10.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The time when the item was created in the source repository.' }),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    interactions: Type.Optional(
      Type.Array(InteractionSchema, {
        description:
          'A list of interactions for the item. Interactions are used to improve Search quality, but are not exposed to end users. The maximum number of elements is 1000.',
      }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional keywords or phrases that should match the item. Used internally for user generated content. The maximum number of elements is 100. The maximum length is 8192 characters.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'The original mime-type of ItemContent.content in the source repository. The maximum length is 256 characters.',
      }),
    ),
    objectType: Type.Optional(
      Type.String({
        description:
          "The type of the item. This should correspond to the name of an object definition in the schema registered for the data source. For example, if the schema for the data source contains an object definition with name 'document', then item indexing requests for objects of that type should set objectType to 'document'. The maximum length is 256 characters.",
      }),
    ),
    searchQualityMetadata: Type.Optional(SearchQualityMetadataSchema),
    sourceRepositoryUrl: Type.Optional(
      Type.String({
        description:
          'Link to the source repository serving the data. Seach results apply this link to the title. Whitespace or special characters may cause Cloud Seach result links to trigger a redirect notice; to avoid this, encode the URL. The maximum length is 2048 characters.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the item. If given, this will be the displayed title of the Search result. The maximum length is 2048 characters.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'The time when the item was last modified in the source repository.',
      }),
    ),
  },
  { ref: 'ItemMetadata', description: 'Available metadata fields for the item.' },
)

export type ItemMetadata = Static<typeof ItemMetadataSchema>

export const ProcessingErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_ERROR_CODE_UNSPECIFIED'),
          Type.Literal('MALFORMED_REQUEST'),
          Type.Literal('UNSUPPORTED_CONTENT_FORMAT'),
          Type.Literal('INDIRECT_BROKEN_ACL'),
          Type.Literal('ACL_CYCLE'),
        ],
        { description: 'Error code indicating the nature of the error.' },
      ),
    ),
    errorMessage: Type.Optional(Type.String({ description: 'The description of the error.' })),
    fieldViolations: Type.Optional(
      Type.Array(FieldViolationSchema, {
        description:
          'In case the item fields are invalid, this field contains the details about the validation errors.',
      }),
    ),
  },
  { ref: 'ProcessingError' },
)

export type ProcessingError = Static<typeof ProcessingErrorSchema>

export const RepositoryErrorSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'Message that describes the error. The maximum allowable length of the message is 8192 characters.',
      }),
    ),
    httpStatusCode: Type.Optional(
      Type.Integer({ description: 'Error codes. Matches the definition of HTTP status codes.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('NETWORK_ERROR'),
          Type.Literal('DNS_ERROR'),
          Type.Literal('CONNECTION_ERROR'),
          Type.Literal('AUTHENTICATION_ERROR'),
          Type.Literal('AUTHORIZATION_ERROR'),
          Type.Literal('SERVER_ERROR'),
          Type.Literal('QUOTA_EXCEEDED'),
          Type.Literal('SERVICE_UNAVAILABLE'),
          Type.Literal('CLIENT_ERROR'),
        ],
        { description: 'The type of error.' },
      ),
    ),
  },
  {
    ref: 'RepositoryError',
    description: 'Errors when the connector is communicating to the source repository.',
  },
)

export type RepositoryError = Static<typeof RepositoryErrorSchema>

export const ItemStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('MODIFIED'),
          Type.Literal('NEW_ITEM'),
          Type.Literal('ACCEPTED'),
        ],
        { description: 'Status code.' },
      ),
    ),
    processingErrors: Type.Optional(
      Type.Array(ProcessingErrorSchema, {
        description: 'Error details in case the item is in ERROR state.',
      }),
    ),
    repositoryErrors: Type.Optional(
      Type.Array(RepositoryErrorSchema, { description: 'Repository error reported by connector.' }),
    ),
  },
  { ref: 'ItemStatus', description: "This contains item's status and any errors." },
)

export type ItemStatus = Static<typeof ItemStatusSchema>

export const IntegerValuesSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'IntegerValues', description: 'List of integer values.' },
)

export type IntegerValues = Static<typeof IntegerValuesSchema>

export const TextValuesSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The maximum allowable length for text values is 2048 characters.',
      }),
    ),
  },
  { ref: 'TextValues', description: 'List of text values.' },
)

export type TextValues = Static<typeof TextValuesSchema>

export const TimestampValuesSchema = Type.Object(
  { values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'TimestampValues', description: 'List of timestamp values.' },
)

export type TimestampValues = Static<typeof TimestampValuesSchema>

export const StructuredDataObjectSchema = Type.Cyclic(
  {
    ObjectValuesSchema: Type.Object(
      { values: Type.Optional(Type.Array(Type.Ref('StructuredDataObjectSchema'))) },
      { description: 'List of object values.' },
    ),
    NamedPropertySchema: Type.Object(
      {
        booleanValue: Type.Optional(Type.Boolean()),
        dateValues: Type.Optional(DateValuesSchema),
        doubleValues: Type.Optional(DoubleValuesSchema),
        enumValues: Type.Optional(EnumValuesSchema),
        htmlValues: Type.Optional(HtmlValuesSchema),
        integerValues: Type.Optional(IntegerValuesSchema),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
          }),
        ),
        objectValues: Type.Optional(Type.Ref('ObjectValuesSchema')),
        textValues: Type.Optional(TextValuesSchema),
        timestampValues: Type.Optional(TimestampValuesSchema),
      },
      {
        description:
          'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
      },
    ),
    StructuredDataObjectSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('NamedPropertySchema'), {
            description: 'The properties for the object. The maximum number of elements is 1000.',
          }),
        ),
      },
      { description: 'A structured data object consisting of named properties.' },
    ),
  },
  'StructuredDataObjectSchema',
  { ref: 'StructuredDataObject' },
)

export type StructuredDataObject = Static<typeof StructuredDataObjectSchema>

export const NamedPropertySchema = Type.Cyclic(
  {
    StructuredDataObjectSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('NamedPropertySchema'), {
            description: 'The properties for the object. The maximum number of elements is 1000.',
          }),
        ),
      },
      { description: 'A structured data object consisting of named properties.' },
    ),
    ObjectValuesSchema: Type.Object(
      { values: Type.Optional(Type.Array(Type.Ref('StructuredDataObjectSchema'))) },
      { description: 'List of object values.' },
    ),
    NamedPropertySchema: Type.Object(
      {
        booleanValue: Type.Optional(Type.Boolean()),
        dateValues: Type.Optional(DateValuesSchema),
        doubleValues: Type.Optional(DoubleValuesSchema),
        enumValues: Type.Optional(EnumValuesSchema),
        htmlValues: Type.Optional(HtmlValuesSchema),
        integerValues: Type.Optional(IntegerValuesSchema),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
          }),
        ),
        objectValues: Type.Optional(Type.Ref('ObjectValuesSchema')),
        textValues: Type.Optional(TextValuesSchema),
        timestampValues: Type.Optional(TimestampValuesSchema),
      },
      {
        description:
          'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
      },
    ),
  },
  'NamedPropertySchema',
  { ref: 'NamedProperty' },
)

export type NamedProperty = Static<typeof NamedPropertySchema>

export const ObjectValuesSchema = Type.Cyclic(
  {
    StructuredDataObjectSchema: Type.Object(
      {
        properties: Type.Optional(
          Type.Array(Type.Ref('NamedPropertySchema'), {
            description: 'The properties for the object. The maximum number of elements is 1000.',
          }),
        ),
      },
      { description: 'A structured data object consisting of named properties.' },
    ),
    NamedPropertySchema: Type.Object(
      {
        booleanValue: Type.Optional(Type.Boolean()),
        dateValues: Type.Optional(DateValuesSchema),
        doubleValues: Type.Optional(DoubleValuesSchema),
        enumValues: Type.Optional(EnumValuesSchema),
        htmlValues: Type.Optional(HtmlValuesSchema),
        integerValues: Type.Optional(IntegerValuesSchema),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
          }),
        ),
        objectValues: Type.Optional(Type.Ref('ObjectValuesSchema')),
        textValues: Type.Optional(TextValuesSchema),
        timestampValues: Type.Optional(TimestampValuesSchema),
      },
      {
        description:
          'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
      },
    ),
    ObjectValuesSchema: Type.Object(
      { values: Type.Optional(Type.Array(Type.Ref('StructuredDataObjectSchema'))) },
      { description: 'List of object values.' },
    ),
  },
  'ObjectValuesSchema',
  { ref: 'ObjectValues' },
)

export type ObjectValues = Static<typeof ObjectValuesSchema>

export const ItemStructuredDataSchema = Type.Object(
  {
    hash: Type.Optional(
      Type.String({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      }),
    ),
    object: Type.Optional(StructuredDataObjectSchema),
  },
  { ref: 'ItemStructuredData', description: 'Available structured data fields for the item.' },
)

export type ItemStructuredData = Static<typeof ItemStructuredDataSchema>

export const ItemSchema = Type.Object(
  {
    acl: Type.Optional(ItemAclSchema),
    content: Type.Optional(ItemContentSchema),
    itemType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('CONTENT_ITEM'),
          Type.Literal('CONTAINER_ITEM'),
          Type.Literal('VIRTUAL_CONTAINER_ITEM'),
        ],
        { description: 'The type for this item.' },
      ),
    ),
    metadata: Type.Optional(ItemMetadataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the Item. Format: datasources/{source_id}/items/{item_id} This is a required field. The maximum length is 1536 characters.',
      }),
    ),
    payload: Type.Optional(
      Type.String({
        description:
          'Additional state connector can store for this item. The maximum length is 10000 bytes.',
      }),
    ),
    queue: Type.Optional(
      Type.String({
        description: 'Queue this item belongs to. The maximum length is 100 characters.',
      }),
    ),
    status: Type.Optional(ItemStatusSchema),
    structuredData: Type.Optional(ItemStructuredDataSchema),
    version: Type.Optional(
      Type.String({
        description:
          "Required. The indexing system stores the version from the datasource as a byte string and compares the Item version in the index to the version of the queued Item using lexical ordering. Cloud Search Indexing won't index or delete any queued item with a version value that is less than or equal to the version of the currently indexed item. The maximum length for this field is 1024 bytes. For information on how item version affects the deletion process, refer to [Handle revisions after manual deletes](https://developers.google.com/cloud-search/docs/guides/operations).",
      }),
    ),
  },
  {
    ref: 'Item',
    description:
      'Represents a single object that is an item in the search index, such as a file, folder, or a database record.',
  },
)

export type Item = Static<typeof ItemSchema>

export const IndexItemRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    indexItemOptions: Type.Optional(IndexItemOptionsSchema),
    item: Type.Optional(ItemSchema),
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('UNSPECIFIED'), Type.Literal('SYNCHRONOUS'), Type.Literal('ASYNCHRONOUS')],
        { description: 'Required. The RequestMode for this request.' },
      ),
    ),
  },
  { ref: 'IndexItemRequest' },
)

export type IndexItemRequest = Static<typeof IndexItemRequestSchema>

export const InitializeCustomerRequestSchema = Type.Object(
  {},
  {
    ref: 'InitializeCustomerRequest',
    description: 'Request message for `InitializeCustomer` method.',
  },
)

export type InitializeCustomerRequest = Static<typeof InitializeCustomerRequestSchema>

export const IntegerOperatorOptionsSchema = Type.Object(
  {
    greaterThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the greater-than operator. For example, if greaterThanOperatorName is *priorityabove* and the property's name is *priorityVal*, then queries like *priorityabove:<value>* show results only where the value of the property named *priorityVal* is greater than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the less-than operator. For example, if lessThanOperatorName is *prioritybelow* and the property's name is *priorityVal*, then queries like *prioritybelow:<value>* show results only where the value of the property named *priorityVal* is less than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'IntegerOperatorOptions',
    description:
      'Used to provide a search operator for integer properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type IntegerOperatorOptions = Static<typeof IntegerOperatorOptionsSchema>

export const IntegerPropertyOptionsSchema = Type.Object(
  {
    integerFacetingOptions: Type.Optional(IntegerFacetingOptionsSchema),
    maximumValue: Type.Optional(
      Type.String({
        description:
          'The maximum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values greater than the maximum are accepted and ranked with the same weight as items indexed with the maximum value.',
      }),
    ),
    minimumValue: Type.Optional(
      Type.String({
        description:
          'The minimum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values less than the minimum are accepted and ranked with the same weight as items indexed with the minimum value.',
      }),
    ),
    operatorOptions: Type.Optional(IntegerOperatorOptionsSchema),
    orderedRanking: Type.Optional(
      Type.Union(
        [Type.Literal('NO_ORDER'), Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
        {
          description:
            'Used to specify the ordered ranking for the integer. Can only be used if isRepeatable is false.',
        },
      ),
    ),
  },
  { ref: 'IntegerPropertyOptions', description: 'The options for integer properties.' },
)

export type IntegerPropertyOptions = Static<typeof IntegerPropertyOptionsSchema>

export const ItemThreadSchema = Type.Object(
  {
    clusterInfo: Type.Optional(ClusterInfoSchema),
    item: Type.Optional(
      Type.Array(FuseboxItemSchema, {
        description:
          'The Items in the ItemThread. In the context of a search, the list of Items may be a subset of those that logically belong to the ItemThread. The details of which items are included are available in the ItemThreadView returned in the overall rpc response.',
      }),
    ),
    lastItemId: Type.Optional(
      Type.String({
        description:
          'The server id of the last item returned in the ItemThread. This can be deduced from the [item] list but is provided for convenience. When manually constructing an ItemThreadViewSpec to perform operations on the ItemThread, this value can be used as the [high_item_id_watermark].',
      }),
    ),
    matchInfo: Type.Optional(FuseboxItemThreadMatchInfoSchema),
    snippet: Type.Optional(
      Type.String({
        description: 'A snippet summarizing the thread. This field is only populated for searches.',
      }),
    ),
    threadKey: Type.Optional(MultiKeySchema),
    threadLocator: Type.Optional(
      Type.String({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      }),
    ),
    topicState: Type.Optional(TopicStateSchema),
    version: Type.Optional(
      Type.String({
        description:
          'The latest history operation id that resulted in a mutation of any item in the thread.',
      }),
    ),
  },
  {
    ref: 'ItemThread',
    description:
      'An ItemThread is an ordered list of Items. An ItemThread corresponds to a "conversation" in the context of mail. An Item belongs to exactly one ItemThread.',
  },
)

export type ItemThread = Static<typeof ItemThreadSchema>

export const ListDataSourceResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sources: Type.Optional(Type.Array(DataSourceSchema)),
  },
  { ref: 'ListDataSourceResponse' },
)

export type ListDataSourceResponse = Static<typeof ListDataSourceResponseSchema>

export const ListItemNamesForUnmappedIdentityResponseSchema = Type.Object(
  {
    itemNames: Type.Optional(Type.Array(Type.String())),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListItemNamesForUnmappedIdentityResponse' },
)

export type ListItemNamesForUnmappedIdentityResponse = Static<
  typeof ListItemNamesForUnmappedIdentityResponseSchema
>

export const ListItemsResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ItemSchema)),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListItemsResponse' },
)

export type ListItemsResponse = Static<typeof ListItemsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const QueryOperatorSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name of the operator' })),
    enumValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Potential list of values for the opeatror field. This field is only filled when we can safely enumerate all the possible values of this operator.',
      }),
    ),
    greaterThanOperatorName: Type.Optional(
      Type.String({
        description:
          'Indicates the operator name that can be used to isolate the property using the greater-than operator.',
      }),
    ),
    isFacetable: Type.Optional(
      Type.Boolean({ description: 'Can this operator be used to get facets.' }),
    ),
    isRepeatable: Type.Optional(
      Type.Boolean({ description: 'Indicates if multiple values can be set for this property.' }),
    ),
    isReturnable: Type.Optional(
      Type.Boolean({
        description:
          'Will the property associated with this facet be returned as part of search results.',
      }),
    ),
    isSortable: Type.Optional(
      Type.Boolean({ description: 'Can this operator be used to sort results.' }),
    ),
    isSuggestable: Type.Optional(
      Type.Boolean({ description: 'Can get suggestions for this field.' }),
    ),
    lessThanOperatorName: Type.Optional(
      Type.String({
        description:
          'Indicates the operator name that can be used to isolate the property using the less-than operator.',
      }),
    ),
    objectType: Type.Optional(
      Type.String({
        description:
          'The name of the object corresponding to the operator. This field is only filled for schema-specific operators, and is unset for common operators.',
      }),
    ),
    operatorName: Type.Optional(Type.String({ description: 'The name of the operator.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('INTEGER'),
          Type.Literal('DOUBLE'),
          Type.Literal('TIMESTAMP'),
          Type.Literal('BOOLEAN'),
          Type.Literal('ENUM'),
          Type.Literal('DATE'),
          Type.Literal('TEXT'),
          Type.Literal('HTML'),
        ],
        { description: 'The type of the operator.' },
      ),
    ),
  },
  {
    ref: 'QueryOperator',
    description: 'The definition of a operator that can be used in a Search/Suggest request.',
  },
)

export type QueryOperator = Static<typeof QueryOperatorSchema>

export const QuerySourceSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'Display name of the data source.' })),
    operators: Type.Optional(
      Type.Array(QueryOperatorSchema, {
        description: 'List of all operators applicable for this source.',
      }),
    ),
    shortName: Type.Optional(
      Type.String({
        description:
          "A short name or alias for the source. This value can be used with the 'source' operator.",
      }),
    ),
    source: Type.Optional(SourceSchema),
  },
  {
    ref: 'QuerySource',
    description: 'List of sources that the user can search using the query API.',
  },
)

export type QuerySource = Static<typeof QuerySourceSchema>

export const ListQuerySourcesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String()),
    sources: Type.Optional(Type.Array(QuerySourceSchema)),
  },
  { ref: 'ListQuerySourcesResponse', description: 'List sources response.' },
)

export type ListQuerySourcesResponse = Static<typeof ListQuerySourcesResponseSchema>

export const SortOptionsSchema = Type.Object(
  {
    operatorName: Type.Optional(
      Type.String({
        description:
          'The name of the operator corresponding to the field to sort on. The corresponding property must be marked as sortable.',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
        description: 'Ascending is the default sort order',
      }),
    ),
  },
  { ref: 'SortOptions' },
)

export type SortOptions = Static<typeof SortOptionsSchema>

export const QueryInterpretationConfigSchema = Type.Object(
  {
    forceDisableSupplementalResults: Type.Optional(
      Type.Boolean({
        description:
          'Set this flag to disable supplemental results retrieval, setting a flag here will not retrieve supplemental results for queries associated with a given search application. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for supplemental results.',
      }),
    ),
    forceVerbatimMode: Type.Optional(
      Type.Boolean({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental results retrieval, and usage of synonyms including custom ones. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for verbatim mode.',
      }),
    ),
  },
  { ref: 'QueryInterpretationConfig', description: 'Default options to interpret user query.' },
)

export type QueryInterpretationConfig = Static<typeof QueryInterpretationConfigSchema>

export const ScoringConfigSchema = Type.Object(
  {
    disableFreshness: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use freshness as a ranking signal. By default, freshness is used as a ranking signal. Note that this setting is not available in the Admin UI.',
      }),
    ),
    disablePersonalization: Type.Optional(
      Type.Boolean({
        description:
          'Whether to personalize the results. By default, personal signals will be used to boost results.',
      }),
    ),
  },
  {
    ref: 'ScoringConfig',
    description:
      'Scoring configurations for a source while processing a Search or Suggest request.',
  },
)

export type ScoringConfig = Static<typeof ScoringConfigSchema>

export const SourceCrowdingConfigSchema = Type.Object(
  {
    numResults: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results allowed from a datasource in a result page as long as results from other sources are not exhausted. Value specified must not be negative. A default value is used if this value is equal to 0. To disable crowding, set the value greater than 100.',
      }),
    ),
    numSuggestions: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of suggestions allowed from a source. No limits will be set on results if this value is less than or equal to 0.',
      }),
    ),
  },
  {
    ref: 'SourceCrowdingConfig',
    description:
      'Set search results crowding limits. Crowding is a situation in which multiple results from the same source or host "crowd out" other results, diminishing the quality of search for users. To foster better search quality and source diversity in search results, you can set a condition to reduce repetitive results by source.',
  },
)

export type SourceCrowdingConfig = Static<typeof SourceCrowdingConfigSchema>

export const SourceScoringConfigSchema = Type.Object(
  {
    sourceImportance: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('LOW'), Type.Literal('HIGH')], {
        description: 'Importance of the source.',
      }),
    ),
  },
  {
    ref: 'SourceScoringConfig',
    description:
      'Set the scoring configuration. This allows modifying the ranking of results for a source.',
  },
)

export type SourceScoringConfig = Static<typeof SourceScoringConfigSchema>

export const SourceConfigSchema = Type.Object(
  {
    crowdingConfig: Type.Optional(SourceCrowdingConfigSchema),
    scoringConfig: Type.Optional(SourceScoringConfigSchema),
    source: Type.Optional(SourceSchema),
  },
  {
    ref: 'SourceConfig',
    description: 'Configurations for a source while processing a Search or Suggest request.',
  },
)

export type SourceConfig = Static<typeof SourceConfigSchema>

export const SearchApplicationSchema = Type.Object(
  {
    dataSourceRestrictions: Type.Optional(
      Type.Array(DataSourceRestrictionSchema, {
        description:
          'Retrictions applied to the configurations. The maximum number of elements is 10.',
      }),
    ),
    defaultFacetOptions: Type.Optional(
      Type.Array(FacetOptionsSchema, {
        description:
          'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
      }),
    ),
    defaultSortOptions: Type.Optional(SortOptionsSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name of the Search Application. The maximum length is 300 characters.',
      }),
    ),
    enableAuditLog: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the Search Application. Format: searchapplications/{application_id}.',
      }),
    ),
    operationIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        readOnly: true,
      }),
    ),
    queryInterpretationConfig: Type.Optional(QueryInterpretationConfigSchema),
    returnResultThumbnailUrls: Type.Optional(
      Type.Boolean({
        description:
          'With each result we should return the URI for its thumbnail (when applicable)',
      }),
    ),
    scoringConfig: Type.Optional(ScoringConfigSchema),
    sourceConfig: Type.Optional(
      Type.Array(SourceConfigSchema, {
        description: 'Configuration for a sources specified in data_source_restrictions.',
      }),
    ),
  },
  { ref: 'SearchApplication', description: 'SearchApplication' },
)

export type SearchApplication = Static<typeof SearchApplicationSchema>

export const ListSearchApplicationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    searchApplications: Type.Optional(Type.Array(SearchApplicationSchema)),
  },
  { ref: 'ListSearchApplicationsResponse' },
)

export type ListSearchApplicationsResponse = Static<typeof ListSearchApplicationsResponseSchema>

export const UnmappedIdentitySchema = Type.Object(
  {
    externalIdentity: Type.Optional(PrincipalSchema),
    resolutionStatusCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('IDENTITY_SOURCE_NOT_FOUND'),
          Type.Literal('IDENTITY_SOURCE_MISCONFIGURED'),
          Type.Literal('TOO_MANY_MAPPINGS_FOUND'),
          Type.Literal('INTERNAL_ERROR'),
        ],
        { description: 'The resolution status for the external identity.' },
      ),
    ),
  },
  { ref: 'UnmappedIdentity' },
)

export type UnmappedIdentity = Static<typeof UnmappedIdentitySchema>

export const ListUnmappedIdentitiesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unmappedIdentities: Type.Optional(Type.Array(UnmappedIdentitySchema)),
  },
  { ref: 'ListUnmappedIdentitiesResponse' },
)

export type ListUnmappedIdentitiesResponse = Static<typeof ListUnmappedIdentitiesResponseSchema>

export const MatchRangeSchema = Type.Object(
  {
    end: Type.Optional(Type.Integer({ description: 'End of the match in the snippet.' })),
    start: Type.Optional(
      Type.Integer({ description: 'Starting position of the match in the snippet.' }),
    ),
  },
  { ref: 'MatchRange', description: 'Matched range of a snippet [start, end).' },
)

export type MatchRange = Static<typeof MatchRangeSchema>

export const MediaSchema = Type.Object(
  { resourceName: Type.Optional(Type.String({ description: 'Name of the media resource.' })) },
  { ref: 'Media', description: 'Media resource.' },
)

export type Media = Static<typeof MediaSchema>

export const MessageAttributesSchema = Type.Object(
  {
    isTombstone: Type.Optional(
      Type.Boolean({
        description: 'If true: message is a tombstone in the client. Default false.',
      }),
    ),
  },
  {
    ref: 'MessageAttributes',
    description: 'Stores tombstone message attributes: go/tombstone-message-attributes-overview',
  },
)

export type MessageAttributes = Static<typeof MessageAttributesSchema>

export const PersonalLabelTagSchema = Type.Object(
  {
    labelId: Type.Optional(
      Type.String({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Examples: "^t" for "Starred", "^nu" for "Nudged".',
      }),
    ),
  },
  {
    ref: 'PersonalLabelTag',
    description:
      'An individual instance (or "tag") of a label configured as a personal type that\'s associated with a message.',
  },
)

export type PersonalLabelTag = Static<typeof PersonalLabelTagSchema>

export const PrivateMessageInfoSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(AnnotationSchema, { description: 'Annotations private to {@code userId}.' }),
    ),
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Attachments private to {@code userId}.' }),
    ),
    contextualAddOnMarkup: Type.Optional(Type.Array(GoogleChatV1ContextualAddOnMarkupSchema)),
    gsuiteIntegrationMetadata: Type.Optional(Type.Array(GsuiteIntegrationMetadataSchema)),
    text: Type.Optional(
      Type.String({
        description:
          'Text private to {@code user_id}. Initial restriction: Only one of public text or private text is rendered on the client. So if public text is set, private text is ignored.',
      }),
    ),
    userId: Type.Optional(UserIdSchema),
  },
  {
    ref: 'PrivateMessageInfo',
    description:
      'Private message information specific to a given user. DEPRECATED: Use the privateMessageViewer field in CreateMessageInfo instead.',
  },
)

export type PrivateMessageInfo = Static<typeof PrivateMessageInfoSchema>

export const MessagePropsSchema = Type.Object(
  { babelProps: Type.Optional(BabelMessagePropsSchema) },
  {
    ref: 'MessageProps',
    description:
      'Container for storing properties applicable to messages. For now (until storage consolidation is complete), it will only be used for babel props. In the future it could be used to house Dynamite properties for experimenting/rapid prototyping.',
  },
)

export type MessageProps = Static<typeof MessagePropsSchema>

export const QuotedMessageMetadataSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(AnnotationSchema, {
        description: 'Output only. Snapshot of the annotations of the quoted message.',
        readOnly: true,
      }),
    ),
    appProfile: Type.Optional(AppsDynamiteSharedAppProfileSchema),
    botAttachmentState: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOT_ATTACHMENT_STATE_UNSPECIFIED'),
          Type.Literal('BOT_ATTACHMENT_STATE_HAS_BOT_ATTACHMENT'),
          Type.Literal('BOT_ATTACHMENT_STATE_NO_BOT_ATTACHMENT'),
        ],
        {
          description:
            'Output only. The bot attachment state of the quoted message. Used by clients to display a bot attachment indicator in the UI.',
          readOnly: true,
        },
      ),
    ),
    createTimeMicros: Type.Optional(
      Type.String({
        description: 'Output only. Time when the quoted message was posted in microseconds.',
        readOnly: true,
      }),
    ),
    creatorId: Type.Optional(UserIdSchema),
    lastEditTimeMicros: Type.Optional(
      Type.String({
        description:
          'Output only. Time when the quoted message was last edited by a user at the time when quoting action happens. Time is in microseconds.',
        readOnly: true,
      }),
    ),
    lastUpdateTimeWhenQuotedMicros: Type.Optional(
      Type.String({
        description:
          'The `last_update_time` of the original message when the client initiated the quote creation. This is derived from the request payload passed from clients. Used to fetch the quoted message contents at a specific time on the read path. This field is populated from storage directly.',
      }),
    ),
    messageId: Type.Optional(MessageIdSchema),
    messageState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MESSAGE_STATE_UNSPECIFIED'),
          Type.Literal('MESSAGE_STATE_ACTIVE'),
          Type.Literal('MESSAGE_STATE_DELETED'),
          Type.Literal('MESSAGE_STATE_OTR_EDITED'),
        ],
        {
          description:
            'Output only. The state of the quoted message. Used by clients to display tombstones for quotes that reference a deleted message.',
          readOnly: true,
        },
      ),
    ),
    retentionSettings: Type.Optional(AppsDynamiteSharedRetentionSettingsSchema),
    textBody: Type.Optional(
      Type.String({
        description: 'Output only. Snapshot of the text body of the quoted message.',
        readOnly: true,
      }),
    ),
    updaterId: Type.Optional(UserIdSchema),
    uploadMetadata: Type.Optional(
      Type.Array(UploadMetadataSchema, {
        description: 'Output only. Upload metadata of the quoted message.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'QuotedMessageMetadata',
    description:
      "Quote metadata: go/message-quoting-be-dd-v2. This proto is only used on the read path. For the request proto, refer to `QuotedMessagePayload`. Fields are either derived from storage directly from the Item this metadata belongs to, or is hydrated at read time from another Item read. Note: QuotedMessageMetadata proto is similar to Message proto with less field. Reasons to differtiate QuotedMessageMetadata from Message are: 1. Not all fields for original message is applicable for quoted message. (E.g. reactions, is_inline_reply, etc.), thus separting out for confusion. 2. We don't support nested message quoting. For more detailed discussion, please see http://shortn/_VsSXQb2C7P. For future reference: if your new feature/field will be supported in message quoting feature (go/chat-quoting-prd), you will need to add that field within QuotedMessageMetadata",
  },
)

export type QuotedMessageMetadata = Static<typeof QuotedMessageMetadataSchema>

export const TombstoneMetadataSchema = Type.Object(
  {
    tombstoneType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TOMBSTONE_UNSPECIFIED'),
          Type.Literal('CREATOR'),
          Type.Literal('ROOM_OWNER'),
          Type.Literal('ADMIN'),
          Type.Literal('APP_MESSAGE_EXPIRY'),
          Type.Literal('CREATOR_VIA_APP'),
          Type.Literal('ROOM_OWNER_VIA_APP'),
        ],
        { description: 'Indicates the type of Tombstone.' },
      ),
    ),
  },
  {
    ref: 'TombstoneMetadata',
    description:
      'Tombstoning is the act of leaving a contextual trace when deleting a message. See more: go/tombstone-prd, go/hub-dynamite-tombstones-server-design-v2.',
  },
)

export type TombstoneMetadata = Static<typeof TombstoneMetadataSchema>

export const MessageSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(AnnotationSchema, {
        description: 'Annotations parsed and extracted from the text body.',
      }),
    ),
    appProfile: Type.Optional(AppsDynamiteSharedAppProfileSchema),
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Attachments parsed from incoming webhooks' }),
    ),
    attributes: Type.Optional(MessageAttributesSchema),
    botResponses: Type.Optional(
      Type.Array(BotResponseSchema, {
        description: 'Responses from bots indicating if extra auth/config is needed.',
      }),
    ),
    communalLabels: Type.Optional(
      Type.Array(CommunalLabelTagSchema, {
        description:
          'Communal labels associated with a message. These exist on the message itself regardless of which user fetches them. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details.',
      }),
    ),
    contentReportSummary: Type.Optional(ContentReportSummarySchema),
    createTime: Type.Optional(
      Type.String({ description: 'Time when the Message was posted in microseconds.' }),
    ),
    creatorId: Type.Optional(UserIdSchema),
    deletableBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_UNSPECIFIED'),
          Type.Literal('PERMISSION_NO_ONE'),
          Type.Literal('PERMISSION_CREATOR'),
          Type.Literal('PERMISSION_MEMBER'),
        ],
        {
          description:
            'Indicates who can delete the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
        },
      ),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Time when the Message was deleted in microseconds. This field is set to nonzero value only for Messages deleted globally.',
      }),
    ),
    deleteTimeForRequester: Type.Optional(
      Type.String({
        description:
          'Time when the Message was per-user deleted by the message requester in microseconds. This field is set to nonzero value only for Message per-user deleted by the requester.',
      }),
    ),
    deletedByVault: Type.Optional(
      Type.Boolean({
        description:
          'Was this message deleted by Vault (Only used for Vault support) This is false if message is live or message was deleted by user.',
      }),
    ),
    dlpScanSummary: Type.Optional(DlpScanSummarySchema),
    editableBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_UNSPECIFIED'),
          Type.Literal('PERMISSION_NO_ONE'),
          Type.Literal('PERMISSION_CREATOR'),
          Type.Literal('PERMISSION_MEMBER'),
        ],
        {
          description:
            'Indicates who can edit the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
        },
      ),
    ),
    fallbackText: Type.Optional(
      Type.String({
        description:
          'A plain-text description of the attachment, used when clients cannot display formatted attachment (e.g. mobile push notifications).',
      }),
    ),
    id: Type.Optional(MessageIdSchema),
    isContentPurged: Type.Optional(
      Type.Boolean({
        description:
          'Whether the message is content purged. Content purged messages contain only data required for tombstone (see go/chat-infinite-tombstone). This field is only used by Vault to display tombstone and should only be set to true if the message is a tombstone.',
      }),
    ),
    isInlineReply: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates if the message is an inline reply. Set to true only if the message's ParentPath is non-NULL. Currently, only inline replies have non-NULL ParentPath. See go/chat-be-inline-reply-indicator.",
        readOnly: true,
      }),
    ),
    lastEditTime: Type.Optional(
      Type.String({
        description:
          'If the message was edited by a user, timestamp of the last edit, in microseconds.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'Time when the Message text was last updated in microseconds.' }),
    ),
    localId: Type.Optional(
      Type.String({ description: 'A unique id specified on the client side.' }),
    ),
    messageIntegrationPayload: Type.Optional(AppsDynamiteSharedMessageIntegrationPayloadSchema),
    messageOrigin: Type.Optional(
      Type.Union(
        [
          Type.Literal('ORIGIN_NOT_SET'),
          Type.Literal('ORIGIN_DYNAMITE'),
          Type.Literal('ORIGIN_BABEL_INTEROP_LIVE'),
          Type.Literal('ORIGIN_BABEL_INTEROP_RETRY'),
          Type.Literal('ORIGIN_BABEL'),
          Type.Literal('ORIGIN_BABEL_DUAL_WRITE'),
          Type.Literal('ORIGIN_BABEL_DUAL_WRITE_RETRY'),
          Type.Literal('ORIGIN_BACKFILL_FROM_PAPYRUS'),
          Type.Literal('ORIGIN_BACKFILL_FROM_GMAIL_ARCHIVE'),
        ],
        { description: 'Where the message was posted from' },
      ),
    ),
    messageState: Type.Optional(
      Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE')], {
        description:
          'State of the message, indicating whether the message is visible to all members in the group or is only visible to the sender only, or the private_message_viewer if it is set.',
      }),
    ),
    originAppSuggestions: Type.Optional(
      Type.Array(AppsDynamiteSharedOriginAppSuggestionSchema, {
        description:
          'Indicates if this message contains any suggestions that were provided by any Apps.',
      }),
    ),
    personalLabels: Type.Optional(
      Type.Array(PersonalLabelTagSchema, {
        description:
          'Personal labels associated with a message for the viewing user. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details. NOTE: This will be unpopulated in the case of SpaceChangelog events.',
      }),
    ),
    privateMessageInfos: Type.Optional(
      Type.Array(PrivateMessageInfoSchema, {
        description:
          'A list of per-user private information. This is deprecated, because we no longer plan to support partially private messages or private messages for multiple users. The message_state and private_message_viewer fields should be sufficient for this infrastructure.',
      }),
    ),
    privateMessageViewer: Type.Optional(UserIdSchema),
    props: Type.Optional(MessagePropsSchema),
    quotedByState: Type.Optional(
      Type.Union(
        [
          Type.Literal('QUOTED_BY_STATE_UNSPECIFIED'),
          Type.Literal('QUOTED_BY_STATE_HAS_BEEN_QUOTED'),
          Type.Literal('QUOTED_BY_STATE_HAS_NOT_BEEN_QUOTED'),
        ],
        {
          description:
            'Output only. Whether this message has been quoted by another message or not. Used by clients to handle message edit flows for messages that have been quoted.',
          readOnly: true,
        },
      ),
    ),
    quotedMessageMetadata: Type.Optional(QuotedMessageMetadataSchema),
    reactions: Type.Optional(
      Type.Array(AppsDynamiteSharedReactionSchema, {
        description:
          'A list of user reactions to this message. Ordered by the timestamp of the first reaction, ascending (oldest to newest).',
      }),
    ),
    reports: Type.Optional(
      Type.Array(ContentReportSchema, {
        description:
          'Output only. Details of content reports. Set only when the request asks for it.',
        readOnly: true,
      }),
    ),
    retentionSettings: Type.Optional(AppsDynamiteSharedRetentionSettingsSchema),
    richTextFormattingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NONE'),
          Type.Literal('MARKDOWN'),
          Type.Literal('FORMAT_ANNOTATIONS'),
          Type.Literal('FORMAT_ANNOTATIONS_IGNORED'),
          Type.Literal('FORMAT_ANNOTATIONS_IGNORED_WITH_MARKDOWN'),
        ],
        {
          description:
            'Used by clients to correctly log format type for message creation due to complexity with client side optimistic update (see go/content-metric-post-send-logging for details). Currently, only set by server in the message or topic creation path.',
        },
      ),
    ),
    secondaryMessageKey: Type.Optional(
      Type.String({
        description:
          'A client-specified string that can be used to uniquely identify a message in a space, in lieu of `id.message_id`.',
      }),
    ),
    textBody: Type.Optional(Type.String({ description: 'Plaintext body of the Message.' })),
    tombstoneMetadata: Type.Optional(TombstoneMetadataSchema),
    updaterId: Type.Optional(UserIdSchema),
    uploadMetadata: Type.Optional(
      Type.Array(UploadMetadataSchema, {
        description:
          'UploadMetadata b/36864213 is an ongoing effort to move UploadMetadata out of annotations field and save it to upload_metadata field only. After the migration, UploadMetadata will only be saved in this field.',
      }),
    ),
  },
  { ref: 'Message', description: 'Message posted to a Space.' },
)

export type Message = Static<typeof MessageSchema>

export const MessageInfoSchema = Type.Object(
  {
    authorUserType: Type.Optional(
      Type.Union([Type.Literal('HUMAN'), Type.Literal('BOT')], {
        description: 'Message author’s user type (human/bot).',
      }),
    ),
    message: Type.Optional(MessageSchema),
    searcherMembershipState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMBER_UNKNOWN'),
          Type.Literal('MEMBER_INVITED'),
          Type.Literal('MEMBER_JOINED'),
          Type.Literal('MEMBER_NOT_A_MEMBER'),
          Type.Literal('MEMBER_FAILED'),
        ],
        { description: "Searcher's membership state in the space where the message is posted." },
      ),
    ),
  },
  { ref: 'MessageInfo' },
)

export type MessageInfo = Static<typeof MessageInfoSchema>

export const ResultDisplayFieldSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The display label for the property.' })),
    operatorName: Type.Optional(Type.String({ description: 'The operator name of the property.' })),
    property: Type.Optional(NamedPropertySchema),
  },
  { ref: 'ResultDisplayField', description: 'Display Fields for Search Results' },
)

export type ResultDisplayField = Static<typeof ResultDisplayFieldSchema>

export const ResultDisplayLineSchema = Type.Object(
  { fields: Type.Optional(Type.Array(ResultDisplayFieldSchema)) },
  {
    ref: 'ResultDisplayLine',
    description: 'The collection of fields that make up a displayed line',
  },
)

export type ResultDisplayLine = Static<typeof ResultDisplayLineSchema>

export const ResultDisplayMetadataSchema = Type.Object(
  {
    metalines: Type.Optional(
      Type.Array(ResultDisplayLineSchema, {
        description: 'The metalines content to be displayed with the result.',
      }),
    ),
    objectTypeLabel: Type.Optional(
      Type.String({ description: 'The display label for the object.' }),
    ),
  },
  { ref: 'ResultDisplayMetadata' },
)

export type ResultDisplayMetadata = Static<typeof ResultDisplayMetadataSchema>

export const NameSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          "The read-only display name formatted according to the locale specified by the viewer's account or the `Accept-Language` HTTP header.",
      }),
    ),
  },
  { ref: 'Name', description: "A person's name." },
)

export type Name = Static<typeof NameSchema>

export const PhoneNumberSchema = Type.Object(
  {
    phoneNumber: Type.Optional(Type.String({ description: 'The phone number of the person.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('OTHER'), Type.Literal('MOBILE'), Type.Literal('OFFICE')]),
    ),
  },
  { ref: 'PhoneNumber', description: "A person's Phone Number" },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const PhotoSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'The URL of the photo.' })) },
  { ref: 'Photo', description: "A person's photo." },
)

export type Photo = Static<typeof PhotoSchema>

export const PersonSchema = Type.Object(
  {
    emailAddresses: Type.Optional(
      Type.Array(EmailAddressSchema, { description: "The person's email addresses" }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the person to provide information about. See [`People.get`](https://developers.google.com/people/api/rest/v1/people/get) from the Google People API.',
      }),
    ),
    obfuscatedId: Type.Optional(Type.String({ description: 'Obfuscated ID of a person.' })),
    personNames: Type.Optional(Type.Array(NameSchema, { description: "The person's name" })),
    phoneNumbers: Type.Optional(
      Type.Array(PhoneNumberSchema, { description: "The person's phone numbers" }),
    ),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description:
          "A person's read-only photo. A picture shown next to the person's name to help others recognize the person in search results.",
      }),
    ),
  },
  { ref: 'Person', description: 'Object to represent a person.' },
)

export type Person = Static<typeof PersonSchema>

export const MetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'The creation time for this document or object in the search result.',
      }),
    ),
    displayOptions: Type.Optional(ResultDisplayMetadataSchema),
    fields: Type.Optional(
      Type.Array(NamedPropertySchema, {
        description: 'Indexed fields in structured data, returned as a generic named property.',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'Mime type of the search result.' })),
    objectType: Type.Optional(Type.String({ description: 'Object type of the search result.' })),
    owner: Type.Optional(PersonSchema),
    source: Type.Optional(SourceSchema),
    thumbnailUrl: Type.Optional(Type.String({ description: 'The thumbnail URL of the result.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The last modified date for the object in the search result. If not set in the item, the value returned here is empty. When `updateTime` is used for calculating freshness and is not set, this value defaults to 2 years from the current time.',
      }),
    ),
  },
  { ref: 'Metadata', description: 'Metadata of a matched search result.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MetalineSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Array(DisplayedPropertySchema, {
        description:
          'The list of displayed properties for the metaline. The maximum number of properties is 5.',
      }),
    ),
  },
  {
    ref: 'Metaline',
    description:
      'A metaline is a list of properties that are displayed along with the search result to provide context.',
  },
)

export type Metaline = Static<typeof MetalineSchema>

export const ObjectDisplayOptionsSchema = Type.Object(
  {
    metalines: Type.Optional(
      Type.Array(MetalineSchema, {
        description:
          'Defines the properties that are displayed in the metalines of the search results. The property values are displayed in the order given here. If a property holds multiple values, all of the values are displayed before the next properties. For this reason, it is a good practice to specify singular properties before repeated properties in this list. All of the properties must set is_returnable to true. The maximum number of metalines is 3.',
      }),
    ),
    objectDisplayLabel: Type.Optional(
      Type.String({
        description:
          "The user friendly label to display in the search result to indicate the type of the item. This is OPTIONAL; if not provided, an object label isn't displayed on the context line of the search results. The maximum length is 64 characters.",
      }),
    ),
  },
  { ref: 'ObjectDisplayOptions', description: 'The display options for an object.' },
)

export type ObjectDisplayOptions = Static<typeof ObjectDisplayOptionsSchema>

export const ObjectOptionsSchema = Type.Object(
  {
    displayOptions: Type.Optional(ObjectDisplayOptionsSchema),
    freshnessOptions: Type.Optional(FreshnessOptionsSchema),
    suggestionFilteringOperators: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Operators that can be used to filter suggestions. For Suggest API, only operators mentioned here will be honored in the FilterOptions. Only TEXT and ENUM operators are supported. NOTE: "objecttype", "type" and "mimetype" are already supported. This property is to configure schema specific operators. Even though this is an array, only one operator can be specified. This is an array for future extensibility. Operators mapping to multiple properties within the same object are not supported. If the operator spans across different object types, this option has to be set once for each object definition.',
      }),
    ),
  },
  { ref: 'ObjectOptions', description: 'The options for an object.' },
)

export type ObjectOptions = Static<typeof ObjectOptionsSchema>

export const PropertyDisplayOptionsSchema = Type.Object(
  {
    displayLabel: Type.Optional(
      Type.String({
        description:
          "The user friendly label for the property that is used if the property is specified to be displayed in ObjectDisplayOptions. If provided, the display label is shown in front of the property values when the property is part of the object display options. For example, if the property value is '1', the value by itself may not be useful context for the user. If the display name given was 'priority', then the user sees 'priority : 1' in the search results which provides clear context to search users. This is OPTIONAL; if not given, only the property values are displayed. The maximum length is 64 characters.",
      }),
    ),
  },
  { ref: 'PropertyDisplayOptions', description: 'The display options for a property.' },
)

export type PropertyDisplayOptions = Static<typeof PropertyDisplayOptionsSchema>

export const TextOperatorOptionsSchema = Type.Object(
  {
    exactMatchWithOperator: Type.Optional(
      Type.Boolean({
        description:
          'If true, the text value is tokenized as one atomic value in operator searches and facet matches. For example, if the operator name is "genre" and the value is "science-fiction" the query restrictions "genre:science" and "genre:fiction" doesn\'t match the item; "genre:science-fiction" does. Text value matching is case-sensitive and does not remove special characters. If false, the text is tokenized. For example, if the value is "science-fiction" the queries "genre:science" and "genre:fiction" matches the item.',
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the text property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any text properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'TextOperatorOptions',
    description:
      'Used to provide a search operator for text properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type TextOperatorOptions = Static<typeof TextOperatorOptionsSchema>

export const TextPropertyOptionsSchema = Type.Object(
  {
    operatorOptions: Type.Optional(TextOperatorOptionsSchema),
    retrievalImportance: Type.Optional(RetrievalImportanceSchema),
  },
  { ref: 'TextPropertyOptions', description: 'The options for text properties.' },
)

export type TextPropertyOptions = Static<typeof TextPropertyOptionsSchema>

export const TimestampOperatorOptionsSchema = Type.Object(
  {
    greaterThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    lessThanOperatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
    operatorName: Type.Optional(
      Type.String({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property. For example, if operatorName is *closedon* and the property's name is *closeDate*, then queries like *closedon:<value>* show results only where the value of the property named *closeDate* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      }),
    ),
  },
  {
    ref: 'TimestampOperatorOptions',
    description:
      'Used to provide a search operator for timestamp properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  },
)

export type TimestampOperatorOptions = Static<typeof TimestampOperatorOptionsSchema>

export const TimestampPropertyOptionsSchema = Type.Object(
  { operatorOptions: Type.Optional(TimestampOperatorOptionsSchema) },
  { ref: 'TimestampPropertyOptions', description: 'The options for timestamp properties.' },
)

export type TimestampPropertyOptions = Static<typeof TimestampPropertyOptionsSchema>

export const PropertyDefinitionSchema = Type.Cyclic(
  {
    ObjectPropertyOptionsSchema: Type.Object(
      {
        subobjectProperties: Type.Optional(
          Type.Array(Type.Ref('PropertyDefinitionSchema'), {
            description:
              'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
          }),
        ),
      },
      { description: 'The options for object properties.' },
    ),
    PropertyDefinitionSchema: Type.Object(
      {
        booleanPropertyOptions: Type.Optional(BooleanPropertyOptionsSchema),
        datePropertyOptions: Type.Optional(DatePropertyOptionsSchema),
        displayOptions: Type.Optional(PropertyDisplayOptionsSchema),
        doublePropertyOptions: Type.Optional(DoublePropertyOptionsSchema),
        enumPropertyOptions: Type.Optional(EnumPropertyOptionsSchema),
        htmlPropertyOptions: Type.Optional(HtmlPropertyOptionsSchema),
        integerPropertyOptions: Type.Optional(IntegerPropertyOptionsSchema),
        isFacetable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
          }),
        ),
        isRepeatable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
          }),
        ),
        isReturnable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
          }),
        ),
        isSortable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
          }),
        ),
        isSuggestable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for generating query suggestions.',
          }),
        ),
        isWildcardSearchable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
          }),
        ),
        objectPropertyOptions: Type.Optional(Type.Ref('ObjectPropertyOptionsSchema')),
        textPropertyOptions: Type.Optional(TextPropertyOptionsSchema),
        timestampPropertyOptions: Type.Optional(TimestampPropertyOptionsSchema),
      },
      { description: 'The definition of a property within an object.' },
    ),
  },
  'PropertyDefinitionSchema',
  { ref: 'PropertyDefinition' },
)

export type PropertyDefinition = Static<typeof PropertyDefinitionSchema>

export const ObjectPropertyOptionsSchema = Type.Cyclic(
  {
    PropertyDefinitionSchema: Type.Object(
      {
        booleanPropertyOptions: Type.Optional(BooleanPropertyOptionsSchema),
        datePropertyOptions: Type.Optional(DatePropertyOptionsSchema),
        displayOptions: Type.Optional(PropertyDisplayOptionsSchema),
        doublePropertyOptions: Type.Optional(DoublePropertyOptionsSchema),
        enumPropertyOptions: Type.Optional(EnumPropertyOptionsSchema),
        htmlPropertyOptions: Type.Optional(HtmlPropertyOptionsSchema),
        integerPropertyOptions: Type.Optional(IntegerPropertyOptionsSchema),
        isFacetable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
          }),
        ),
        isRepeatable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
          }),
        ),
        isReturnable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
          }),
        ),
        isSortable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
          }),
        ),
        isSuggestable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that the property can be used for generating query suggestions.',
          }),
        ),
        isWildcardSearchable: Type.Optional(
          Type.Boolean({
            description:
              'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
          }),
        ),
        objectPropertyOptions: Type.Optional(Type.Ref('ObjectPropertyOptionsSchema')),
        textPropertyOptions: Type.Optional(TextPropertyOptionsSchema),
        timestampPropertyOptions: Type.Optional(TimestampPropertyOptionsSchema),
      },
      { description: 'The definition of a property within an object.' },
    ),
    ObjectPropertyOptionsSchema: Type.Object(
      {
        subobjectProperties: Type.Optional(
          Type.Array(Type.Ref('PropertyDefinitionSchema'), {
            description:
              'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
          }),
        ),
      },
      { description: 'The options for object properties.' },
    ),
  },
  'ObjectPropertyOptionsSchema',
  { ref: 'ObjectPropertyOptions' },
)

export type ObjectPropertyOptions = Static<typeof ObjectPropertyOptionsSchema>

export const ObjectDefinitionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name for the object, which then defines its type. Item indexing requests should set the objectType field equal to this value. For example, if *name* is *Document*, then indexing requests for items of type Document should set objectType equal to *Document*. Each object definition must be uniquely named within a schema. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      }),
    ),
    options: Type.Optional(ObjectOptionsSchema),
    propertyDefinitions: Type.Optional(
      Type.Array(PropertyDefinitionSchema, {
        description:
          'The property definitions for the object. The maximum number of elements is 1000.',
      }),
    ),
  },
  { ref: 'ObjectDefinition', description: 'The definition for an object within a data source.' },
)

export type ObjectDefinition = Static<typeof ObjectDefinitionSchema>

export const PeopleSuggestionSchema = Type.Object(
  { person: Type.Optional(PersonSchema) },
  {
    ref: 'PeopleSuggestion',
    description: 'This field contains information about the person being suggested.',
  },
)

export type PeopleSuggestion = Static<typeof PeopleSuggestionSchema>

export const PollItemsRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
      }),
    ),
    queue: Type.Optional(
      Type.String({
        description:
          "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
      }),
    ),
    statusCodes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('MODIFIED'),
          Type.Literal('NEW_ITEM'),
          Type.Literal('ACCEPTED'),
        ]),
        { description: 'Limit the items polled to the ones with these statuses.' },
      ),
    ),
  },
  { ref: 'PollItemsRequest' },
)

export type PollItemsRequest = Static<typeof PollItemsRequestSchema>

export const PollItemsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          'Set of items from the queue available for connector to process. These items have the following subset of fields populated: version metadata.hash structured_data.hash content.hash payload status queue',
      }),
    ),
  },
  { ref: 'PollItemsResponse' },
)

export type PollItemsResponse = Static<typeof PollItemsResponseSchema>

export const PushItemSchema = Type.Object(
  {
    contentHash: Type.Optional(
      Type.String({
        description:
          "Content hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    metadataHash: Type.Optional(
      Type.String({
        description:
          "The metadata hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    payload: Type.Optional(
      Type.String({
        description:
          'Provides additional document state information for the connector, such as an alternate repository ID and other metadata. The maximum length is 8192 bytes.',
      }),
    ),
    queue: Type.Optional(
      Type.String({
        description:
          'Queue to which this item belongs. The `default` queue is chosen if this field is not specified. The maximum length is 512 characters.',
      }),
    ),
    repositoryError: Type.Optional(RepositoryErrorSchema),
    structuredDataHash: Type.Optional(
      Type.String({
        description:
          "Structured data hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('MODIFIED'),
          Type.Literal('NOT_MODIFIED'),
          Type.Literal('REPOSITORY_ERROR'),
          Type.Literal('REQUEUE'),
        ],
        { description: 'The type of the push operation that defines the push behavior.' },
      ),
    ),
  },
  { ref: 'PushItem', description: 'Represents an item to be pushed to the indexing queue.' },
)

export type PushItem = Static<typeof PushItemSchema>

export const PushItemRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    item: Type.Optional(PushItemSchema),
  },
  { ref: 'PushItemRequest' },
)

export type PushItemRequest = Static<typeof PushItemRequestSchema>

export const QueryInterpretationSchema = Type.Object(
  {
    interpretationType: Type.Optional(
      Type.Union([Type.Literal('NONE'), Type.Literal('BLEND'), Type.Literal('REPLACE')]),
    ),
    interpretedQuery: Type.Optional(
      Type.String({
        description:
          'The interpretation of the query used in search. For example, queries with natural language intent like "email from john" will be interpreted as "from:john source:mail". This field will not be filled when the reason is NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY.',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('QUERY_HAS_NATURAL_LANGUAGE_INTENT'),
          Type.Literal('NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY'),
        ],
        {
          description:
            'The reason for interpretation of the query. This field will not be UNSPECIFIED if the interpretation type is not NONE.',
        },
      ),
    ),
  },
  { ref: 'QueryInterpretation' },
)

export type QueryInterpretation = Static<typeof QueryInterpretationSchema>

export const QueryInterpretationOptionsSchema = Type.Object(
  {
    disableNlInterpretation: Type.Optional(
      Type.Boolean({
        description:
          'Flag to disable natural language (NL) interpretation of queries. Default is false, Set to true to disable natural language interpretation. NL interpretation only applies to predefined datasources.',
      }),
    ),
    disableSupplementalResults: Type.Optional(
      Type.Boolean({
        description:
          'Use this flag to disable supplemental results for a query. Supplemental results setting chosen at SearchApplication level will take precedence if set to True.',
      }),
    ),
    enableVerbatimMode: Type.Optional(
      Type.Boolean({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental result retrieval, and usage of synonyms including custom ones. Nl interpretation will be disabled if either one of the two flags is true.',
      }),
    ),
  },
  { ref: 'QueryInterpretationOptions', description: 'Options to interpret user query.' },
)

export type QueryInterpretationOptions = Static<typeof QueryInterpretationOptionsSchema>

export const QueryItemSchema = Type.Object(
  {
    isSynthetic: Type.Optional(
      Type.Boolean({
        description: 'True if the text was generated by means other than a previous user search.',
      }),
    ),
  },
  { ref: 'QueryItem', description: 'Information relevant only to a query entry.' },
)

export type QueryItem = Static<typeof QueryItemSchema>

export const QuerySuggestionSchema = Type.Object(
  {},
  {
    ref: 'QuerySuggestion',
    description:
      'This field does not contain anything as of now and is just used as an indicator that the suggest result was a phrase completion.',
  },
)

export type QuerySuggestion = Static<typeof QuerySuggestionSchema>

export const RequestOptionsSchema = Type.Object(
  {
    debugOptions: Type.Optional(DebugOptionsSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. For translations. Set this field using the language set in browser or for the page. In the event that the user\'s language preference is known, set this field to the known user language. When specified, the documents in search results are biased towards the specified language. From Suggest API perspective, for 3p suggest this is used as a hint while making predictions to add language boosting.',
      }),
    ),
    searchApplicationId: Type.Optional(
      Type.String({
        description:
          'The ID generated when you create a search application using the [admin console](https://support.google.com/a/answer/9043922).',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Current user\'s time zone id, such as "America/Los_Angeles" or "Australia/Sydney". These IDs are defined by [Unicode Common Locale Data Repository (CLDR)](http://cldr.unicode.org/) project, and currently available in the file [timezone.xml](http://unicode.org/repos/cldr/trunk/common/bcp47/timezone.xml). This field is used to correctly interpret date and time queries. If this field is not specified, the default time zone (UTC) is used.',
      }),
    ),
  },
  { ref: 'RequestOptions', description: 'Shared request options for all RPC methods.' },
)

export type RequestOptions = Static<typeof RequestOptionsSchema>

export const ResetSearchApplicationRequestSchema = Type.Object(
  { debugOptions: Type.Optional(DebugOptionsSchema) },
  { ref: 'ResetSearchApplicationRequest' },
)

export type ResetSearchApplicationRequest = Static<typeof ResetSearchApplicationRequestSchema>

export const ResponseDebugInfoSchema = Type.Object(
  {
    formattedDebugInfo: Type.Optional(
      Type.String({ description: 'General debug info formatted for display.' }),
    ),
  },
  { ref: 'ResponseDebugInfo', description: 'Debugging information about the response.' },
)

export type ResponseDebugInfo = Static<typeof ResponseDebugInfoSchema>

export const RestrictItemSchema = Type.Object(
  {
    driveFollowUpRestrict: Type.Optional(DriveFollowUpRestrictSchema),
    driveLocationRestrict: Type.Optional(DriveLocationRestrictSchema),
    driveMimeTypeRestrict: Type.Optional(DriveMimeTypeRestrictSchema),
    driveTimeSpanRestrict: Type.Optional(DriveTimeSpanRestrictSchema),
    searchOperator: Type.Optional(
      Type.String({
        description: 'The search restrict (e.g. "after:2017-09-11 before:2017-09-12").',
      }),
    ),
  },
  { ref: 'RestrictItem', description: 'Information relevant only to a restrict entry. NextId: 12' },
)

export type RestrictItem = Static<typeof RestrictItemSchema>

export const SourceResultCountSchema = Type.Object(
  {
    hasMoreResults: Type.Optional(
      Type.Boolean({ description: 'Whether there are more search results for this source.' }),
    ),
    resultCountEstimate: Type.Optional(
      Type.String({ description: 'The estimated result count for this source.' }),
    ),
    resultCountExact: Type.Optional(
      Type.String({ description: 'The exact result count for this source.' }),
    ),
    source: Type.Optional(SourceSchema),
  },
  { ref: 'SourceResultCount', description: 'Per source result count information.' },
)

export type SourceResultCount = Static<typeof SourceResultCountSchema>

export const ResultCountsSchema = Type.Object(
  {
    sourceResultCounts: Type.Optional(
      Type.Array(SourceResultCountSchema, {
        description: 'Result count information for each source with results.',
      }),
    ),
  },
  { ref: 'ResultCounts', description: 'Result count information' },
)

export type ResultCounts = Static<typeof ResultCountsSchema>

export const ResultDebugInfoSchema = Type.Object(
  {
    formattedDebugInfo: Type.Optional(
      Type.String({ description: 'General debug info formatted for display.' }),
    ),
  },
  { ref: 'ResultDebugInfo', description: 'Debugging information about the result.' },
)

export type ResultDebugInfo = Static<typeof ResultDebugInfoSchema>

export const SchemaSchema = Type.Object(
  {
    objectDefinitions: Type.Optional(
      Type.Array(ObjectDefinitionSchema, {
        description:
          'The list of top-level objects for the data source. The maximum number of elements is 10.',
      }),
    ),
    operationIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of the Long Running Operations (LROs) currently running for this schema. After modifying the schema, wait for operations to complete before indexing additional content.',
      }),
    ),
  },
  { ref: 'Schema', description: 'The schema definition for a data source.' },
)

export type Schema = Static<typeof SchemaSchema>

export const SearchItemsByViewUrlRequestSchema = Type.Object(
  {
    debugOptions: Type.Optional(DebugOptionsSchema),
    pageToken: Type.Optional(
      Type.String({
        description: 'The next_page_token value returned from a previous request, if any.',
      }),
    ),
    viewUrl: Type.Optional(
      Type.String({
        description:
          'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
      }),
    ),
  },
  { ref: 'SearchItemsByViewUrlRequest' },
)

export type SearchItemsByViewUrlRequest = Static<typeof SearchItemsByViewUrlRequestSchema>

export const SearchItemsByViewUrlResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ItemSchema)),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'SearchItemsByViewUrlResponse' },
)

export type SearchItemsByViewUrlResponse = Static<typeof SearchItemsByViewUrlResponseSchema>

export const SearchRequestSchema = Type.Object(
  {
    contextAttributes: Type.Optional(
      Type.Array(ContextAttributeSchema, {
        description:
          'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
      }),
    ),
    dataSourceRestrictions: Type.Optional(
      Type.Array(DataSourceRestrictionSchema, {
        description:
          'The sources to use for querying. If not specified, all data sources from the current search application are used.',
      }),
    ),
    facetOptions: Type.Optional(Type.Array(FacetOptionsSchema)),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
      }),
    ),
    queryInterpretationOptions: Type.Optional(QueryInterpretationOptionsSchema),
    requestOptions: Type.Optional(RequestOptionsSchema),
    sortOptions: Type.Optional(SortOptionsSchema),
    start: Type.Optional(Type.Integer({ description: 'Starting index of the results.' })),
  },
  { ref: 'SearchRequest', description: 'The search API request.' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SnippetSchema = Type.Object(
  {
    matchRanges: Type.Optional(
      Type.Array(MatchRangeSchema, { description: 'The matched ranges in the snippet.' }),
    ),
    snippet: Type.Optional(
      Type.String({
        description:
          'The snippet of the document. The snippet of the document. May contain escaped HTML character that should be unescaped prior to rendering.',
      }),
    ),
  },
  {
    ref: 'Snippet',
    description:
      'Snippet of the search result, which summarizes the content of the resulting page.',
  },
)

export type Snippet = Static<typeof SnippetSchema>

export const SearchResultSchema = Type.Cyclic(
  {
    SearchResultSchema: Type.Object(
      {
        clusteredResults: Type.Optional(
          Type.Array(Type.Ref('SearchResultSchema'), {
            description:
              'If source is clustered, provide list of clustered results. There will only be one level of clustered results. If current source is not enabled for clustering, this field will be empty.',
          }),
        ),
        debugInfo: Type.Optional(ResultDebugInfoSchema),
        metadata: Type.Optional(MetadataSchema),
        snippet: Type.Optional(SnippetSchema),
        title: Type.Optional(Type.String({ description: 'Title of the search result.' })),
        url: Type.Optional(
          Type.String({
            description:
              "The URL of the search result. The URL contains a Google redirect to the actual item. This URL is signed and shouldn't be changed.",
          }),
        ),
      },
      { description: 'Results containing indexed information for a document.' },
    ),
  },
  'SearchResultSchema',
  { ref: 'SearchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const SpellResultSchema = Type.Object(
  {
    suggestedQuery: Type.Optional(
      Type.String({ description: 'The suggested spelling of the query.' }),
    ),
  },
  { ref: 'SpellResult' },
)

export type SpellResult = Static<typeof SpellResultSchema>

export const StructuredResultSchema = Type.Object(
  { person: Type.Optional(PersonSchema) },
  {
    ref: 'StructuredResult',
    description: 'Structured results that are returned as part of search request.',
  },
)

export type StructuredResult = Static<typeof StructuredResultSchema>

export const SearchResponseSchema = Type.Object(
  {
    debugInfo: Type.Optional(ResponseDebugInfoSchema),
    errorInfo: Type.Optional(ErrorInfoSchema),
    facetResults: Type.Optional(
      Type.Array(FacetResultSchema, { description: 'Repeated facet results.' }),
    ),
    hasMoreResults: Type.Optional(
      Type.Boolean({ description: 'Whether there are more search results matching the query.' }),
    ),
    queryInterpretation: Type.Optional(QueryInterpretationSchema),
    resultCountEstimate: Type.Optional(
      Type.String({ description: 'The estimated result count for this query.' }),
    ),
    resultCountExact: Type.Optional(
      Type.String({ description: 'The exact result count for this query.' }),
    ),
    resultCounts: Type.Optional(ResultCountsSchema),
    results: Type.Optional(
      Type.Array(SearchResultSchema, { description: 'Results from a search query.' }),
    ),
    spellResults: Type.Optional(
      Type.Array(SpellResultSchema, { description: 'Suggested spelling for the query.' }),
    ),
    structuredResults: Type.Optional(
      Type.Array(StructuredResultSchema, {
        description:
          'Structured results for the user query. These results are not counted against the page_size.',
      }),
    ),
  },
  { ref: 'SearchResponse', description: 'The search API response.' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const StartUploadItemRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
  },
  { ref: 'StartUploadItemRequest', description: 'Start upload file request.' },
)

export type StartUploadItemRequest = Static<typeof StartUploadItemRequestSchema>

export const SuggestRequestSchema = Type.Object(
  {
    dataSourceRestrictions: Type.Optional(
      Type.Array(DataSourceRestrictionSchema, {
        description:
          'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
      }),
    ),
    requestOptions: Type.Optional(RequestOptionsSchema),
  },
  { ref: 'SuggestRequest', description: 'Request of suggest API.' },
)

export type SuggestRequest = Static<typeof SuggestRequestSchema>

export const SuggestResultSchema = Type.Object(
  {
    peopleSuggestion: Type.Optional(PeopleSuggestionSchema),
    querySuggestion: Type.Optional(QuerySuggestionSchema),
    source: Type.Optional(SourceSchema),
    suggestedQuery: Type.Optional(
      Type.String({
        description:
          'The suggested query that will be used for search, when the user clicks on the suggestion',
      }),
    ),
  },
  { ref: 'SuggestResult', description: 'One suggestion result.' },
)

export type SuggestResult = Static<typeof SuggestResultSchema>

export const SuggestResponseSchema = Type.Object(
  {
    suggestResults: Type.Optional(
      Type.Array(SuggestResultSchema, { description: 'List of suggestions.' }),
    ),
  },
  { ref: 'SuggestResponse', description: 'Response of the suggest API.' },
)

export type SuggestResponse = Static<typeof SuggestResponseSchema>

export const UnreserveItemsRequestSchema = Type.Object(
  {
    connectorName: Type.Optional(
      Type.String({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      }),
    ),
    debugOptions: Type.Optional(DebugOptionsSchema),
    queue: Type.Optional(
      Type.String({ description: 'The name of a queue to unreserve items from.' }),
    ),
  },
  { ref: 'UnreserveItemsRequest' },
)

export type UnreserveItemsRequest = Static<typeof UnreserveItemsRequestSchema>

export const UpdateDataSourceRequestSchema = Type.Object(
  {
    debugOptions: Type.Optional(DebugOptionsSchema),
    source: Type.Optional(DataSourceSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          "Only applies to [`settings.datasources.patch`](https://developers.google.com/cloud-search/docs/reference/rest/v1/settings.datasources/patch). Update mask to control which fields to update. Example field paths: `name`, `displayName`. * If `update_mask` is non-empty, then only the fields specified in the `update_mask` are updated. * If you specify a field in the `update_mask`, but don't specify its value in the source, that field is cleared. * If the `update_mask` is not present or empty or has the value `*`, then all fields are updated.",
      }),
    ),
  },
  { ref: 'UpdateDataSourceRequest' },
)

export type UpdateDataSourceRequest = Static<typeof UpdateDataSourceRequestSchema>

export const UpdateSchemaRequestSchema = Type.Object(
  {
    debugOptions: Type.Optional(DebugOptionsSchema),
    schema: Type.Optional(SchemaSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
      }),
    ),
  },
  { ref: 'UpdateSchemaRequest' },
)

export type UpdateSchemaRequest = Static<typeof UpdateSchemaRequestSchema>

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
