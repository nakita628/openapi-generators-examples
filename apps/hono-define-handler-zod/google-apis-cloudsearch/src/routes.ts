import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbuseReportingConfigSchema = z
  .object({
    recordingAllowed: z
      .boolean()
      .meta({
        description: 'Whether the current call may include video recordings in its abuse reports.',
      })
      .exactOptional(),
    writtenUgcAllowed: z
      .boolean()
      .meta({
        description:
          'Whether the current call may include user generated content (chat, polls, Q&A...) in its abuse reports.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Abuse reporting configuration outlining what is supported in this conference.',
  })

export type AbuseReportingConfig = z.infer<typeof AbuseReportingConfigSchema>

export const AckInfoSchema = z
  .object({
    unackedDeviceCount: z
      .int32()
      .meta({
        description: 'Output only. Number of meeting devices that have not acked yet.',
        readOnly: true,
      })
      .exactOptional(),
    unackedDeviceIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. IDs of meeting devices (at most ten are provided) that have not acked yet.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information about how devices in a meeting have acked for a session/operation.',
  })

export type AckInfo = z.infer<typeof AckInfoSchema>

export const AclFixRequestSchema = z
  .object({
    recipientEmails: z
      .array(z.string())
      .meta({
        description:
          'For Spaces messages: This field is ignored. For DMs messages: The list of email addresses that should be added to the Drive item\'s ACL. In general, the list should not be empty when the boolean "should_fix" field is set; otherwise, the list should be empty. During transition - when clients do not specify this field but the "should_fix" is true, we follow the legacy behavior: share to all users in the DM regardless of emails. This behavior is being phased out.',
      })
      .exactOptional(),
    role: z.enum(['UNKNOWN', 'READER', 'COMMENTER', 'WRITER']).exactOptional(),
    shouldFix: z
      .boolean()
      .meta({
        description:
          "Whether to attempt to fix the ACL by adding the room or DM members to the Drive file's ACL.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The request set by clients to instruct Backend how the user intend to fix the ACL. Technically it's not a request to ACL Fixer, because Backend uses /DriveService.Share to modify Drive ACLs.",
  })

export type AclFixRequest = z.infer<typeof AclFixRequestSchema>

export const AclFixStatusSchema = z
  .object({
    fixability: z
      .enum(['UNKNOWN', 'ALREADY_ACCESSIBLE', 'CAN_FIX', 'CANNOT_FIX', 'ACL_FIXER_ERROR'])
      .exactOptional(),
    fixableEmailAddress: z
      .array(z.string())
      .meta({
        description:
          'List of recipient email addresses for which access can be granted. This field contains the same email addresses from the GetMessagePreviewMetadata request if all recipients can be successfully added to the ACL as determined by Drive ACL Fixer. For now, the field is non-empty if and only if the "fixability" value is "CAN_FIX".',
      })
      .exactOptional(),
    outOfDomainWarningEmailAddress: z
      .array(z.string())
      .meta({
        description:
          'List of recipient email addresses for which an out-of-domain-sharing warning must be shown, stating that these email addresses are not in the Google Apps organization that the requested item belong to. Empty if all recipients are in the same Google Apps organization.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The message reconstructed based on information in the response of /PermissionFixOptionsService.Query (or the Apiary API that wraps it). Indicates the ability of the requester to change the access to the Drive file for the room roster or the DM members. Used in GetMessagePreviewMetadataResponse only.',
  })

export type AclFixStatus = z.infer<typeof AclFixStatusSchema>

export const AclInfoSchema = z
  .object({
    groupsCount: z
      .int32()
      .meta({ description: 'Number of groups which have at least read access to the document.' })
      .exactOptional(),
    scope: z
      .enum([
        'LIMITED',
        'DASHER_DOMAIN_WITH_LINK',
        'DASHER_DOMAIN',
        'PUBLIC_WITH_LINK',
        'PUBLIC',
        'TEAM_DRIVE',
      ])
      .meta({ description: 'The scope to which the content was shared.' })
      .exactOptional(),
    usersCount: z
      .int32()
      .meta({ description: 'Number of users which have at least read access to the document.' })
      .exactOptional(),
  })
  .meta({ description: 'Next tag: 4' })

export type AclInfo = z.infer<typeof AclInfoSchema>

export const ActionParameterSchema = z
  .object({ key: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({
    description:
      'List of string parameters that developers can specify when the above action method (in apps script) is invoked. An example use case is for 3 snooze buttons: snooze now, snooze 1 day, snooze next week. Developers can have action method = snooze() and pass the snooze type and snooze time in list of string parameters.',
  })

export type ActionParameter = z.infer<typeof ActionParameterSchema>

export const AddonComposeUiActionMarkupSchema = z.object({
  type: z.enum(['UNSPECIFIED', 'DISMISS']).exactOptional(),
})

export type AddonComposeUiActionMarkup = z.infer<typeof AddonComposeUiActionMarkupSchema>

export const RosterIdSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Opaque, server-assigned ID of the Roster.' })
      .exactOptional(),
  })
  .meta({ description: 'Primary key for Roster resource.' })

export type RosterId = z.infer<typeof RosterIdSchema>

export const AppIdSchema = z
  .object({
    appType: z
      .enum(['APP_TYPE_UNSPECIFIED', 'APP', 'GSUITE_APP', 'INCOMING_WEBHOOK'])
      .meta({ description: 'Enum indicating the type of App this is.' })
      .exactOptional(),
    gsuiteAppType: z
      .enum([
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
      ])
      .meta({
        description:
          'Enum indicating which 1P App this is when app_type is GSUITE_APP. Determined & set by the 1P API as a convenience for all users of this identifier(Eg. clients, chime, backend etc.) to map to 1P properties.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Numeric identifier of the App. Set to Project number for 1/3P Apps. For Webhook, this is WebhookId. Determined & set by the 1P API from App credentials on the side channel.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Identifier of an App.' })

export type AppId = z.infer<typeof AppIdSchema>

export const UserIdSchema = z
  .object({
    actingUserId: z
      .string()
      .meta({
        description:
          "Optional. Opaque, server-assigned ID of the user profile associated with App/user acting on behalf of the human user. This is currently only set when a 3P application is acting on the user's behalf.",
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Opaque, server-assigned ID of the User.' }).exactOptional(),
    originAppId: AppIdSchema.meta({
      description:
        'Optional. Identifier of the App involved (directly or on behalf of a human creator) in creating this message. This is not set if the user posted a message directly, but is used in the case of, for example, a message being generated by a 1P integration based on a user action (creating an event, creating a task etc). This should only be used on the BE. For clients, please use the field in the FE message proto instead (google3/apps/dynamite/v1/frontend/api/message.proto?q=origin_app_id).',
    }).exactOptional(),
    type: z
      .enum(['HUMAN', 'BOT'])
      .meta({
        description:
          'Clients do not need to send UserType to Backend, but Backend will always send this field to clients per the following rule: 1. For HUMAN Ids, the field is empty but by default .getType() will return HUMAN. 2. For BOT Ids, the field is ALWAYS set to BOT.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Primary key for User resource.' })

export type UserId = z.infer<typeof UserIdSchema>

export const MemberIdSchema = z
  .object({
    rosterId: RosterIdSchema.meta({
      description: 'Unique, immutable ID of the Roster.',
    }).exactOptional(),
    userId: UserIdSchema.meta({ description: 'Unique, immutable ID of the User.' }).exactOptional(),
  })
  .meta({
    description:
      'Eventually this can be updated to a oneOf User, Space (for nested spaces), Bots or Service, as and when these use cases come up.',
  })

export type MemberId = z.infer<typeof MemberIdSchema>

export const AffectedMembershipSchema = z
  .object({
    affectedMember: MemberIdSchema.exactOptional(),
    priorMembershipRole: z
      .enum(['ROLE_UNKNOWN', 'ROLE_NONE', 'ROLE_INVITEE', 'ROLE_MEMBER', 'ROLE_OWNER'])
      .exactOptional(),
    priorMembershipState: z
      .enum([
        'MEMBER_UNKNOWN',
        'MEMBER_INVITED',
        'MEMBER_JOINED',
        'MEMBER_NOT_A_MEMBER',
        'MEMBER_FAILED',
      ])
      .exactOptional(),
    targetMembershipRole: z
      .enum(['ROLE_UNKNOWN', 'ROLE_NONE', 'ROLE_INVITEE', 'ROLE_MEMBER', 'ROLE_OWNER'])
      .exactOptional(),
  })
  .meta({
    description:
      "Earlier we used to populate just the affected_members list and inferred the new membership state (roles didn't exist back then) from the Type. go/dynamite-finra required backend to know the previous membership state to reconstruct membership history. The proper solution involved cleaning up up Type enum, but it was used in many, many places. This was added as a stop-gap solution to unblock FINRA without breaking everything. Later role update and target audience update started relying on this to communicate information to clients about what transition happened. So this is now required to be populated and should be in sync with affected_members for new messages.",
  })

export type AffectedMembership = z.infer<typeof AffectedMembershipSchema>

export const AllAuthenticatedUsersProtoSchema = z
  .object({})
  .meta({
    description:
      'Represents a principal who has authenticated as any kind of user which the application understands. This is typically used for "wiki-like" security, where anyone is allowed access so long as they can be held accountable for that access. Since the purpose is knowing whom to blame, it is up to the application to decide what kinds of users it knows how to blame. For example, an application might choose to include GAIA users in "all authenticated users", but not include MDB users. Nothing here.',
  })

export type AllAuthenticatedUsersProto = z.infer<typeof AllAuthenticatedUsersProtoSchema>

export const DeleteMetadataSchema = z
  .object({})
  .meta({
    description:
      'A message delete in Dynamite inserts a Babel-only item containing this field. This is only inserted for messages before the source-of-truth flip. See go/hsc-message-deletions for more details.',
  })

export type DeleteMetadata = z.infer<typeof DeleteMetadataSchema>

export const EditMetadataSchema = z
  .object({})
  .meta({
    description: 'A message edit in Dynamite inserts a Babel-only item containing this field.',
  })

export type EditMetadata = z.infer<typeof EditMetadataSchema>

export const HangoutVideoEventMetadataSchema = z
  .object({
    hangoutVideoType: z
      .enum(['UNKNOWN_HANGOUT_VIDEO_EVENT_TYPE', 'VIDEO_START', 'VIDEO_END'])
      .exactOptional(),
  })
  .meta({ description: 'A message representing the Hangout video start/end events in Babel' })

export type HangoutVideoEventMetadata = z.infer<typeof HangoutVideoEventMetadataSchema>

export const BabelPlaceholderMetadataSchema = z
  .object({
    deleteMetadata: DeleteMetadataSchema.exactOptional(),
    editMetadata: EditMetadataSchema.exactOptional(),
    hangoutVideoMetadata: HangoutVideoEventMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      'Annotation metadata for Babel-only items that signals which type of placeholder message should be displayed in Babel clients.',
  })

export type BabelPlaceholderMetadata = z.infer<typeof BabelPlaceholderMetadataSchema>

export const CardCapabilityMetadataSchema = z.object({
  requiredCapabilities: z
    .array(z.enum(['UNKNOWN', 'SUPPORTS_BASE_CARDS']))
    .meta({ description: 'NEXT TAG : 2' })
    .exactOptional(),
})

export type CardCapabilityMetadata = z.infer<typeof CardCapabilityMetadataSchema>

export const AppsDynamiteSharedTextSegmentSchema = z
  .object({
    length: z.int32().meta({ description: 'Length of the segment in the text.' }).exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'Start index (0-indexed and inclusive) of the segment in the text.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines a segment in a text.' })

export type AppsDynamiteSharedTextSegment = z.infer<typeof AppsDynamiteSharedTextSegmentSchema>

export const AppsDynamiteSharedTextSegmentsWithDescriptionSchema = z
  .object({
    descriptionType: z.enum(['DESCRIPTION_TYPE_UNSPECIFIED', 'KEYWORD_MATCH']).exactOptional(),
    textSegment: z.array(AppsDynamiteSharedTextSegmentSchema).exactOptional(),
  })
  .meta({ description: 'Defines text segments with description type associated.' })

export type AppsDynamiteSharedTextSegmentsWithDescription = z.infer<
  typeof AppsDynamiteSharedTextSegmentsWithDescriptionSchema
>

export const AppsDynamiteSharedTextWithDescriptionSchema = z
  .object({
    textBody: z.string().exactOptional(),
    textSegmentsWithDescription: z
      .array(AppsDynamiteSharedTextSegmentsWithDescriptionSchema)
      .exactOptional(),
  })
  .meta({ description: 'Defines a text with descriptive text segments associated.' })

export type AppsDynamiteSharedTextWithDescription = z.infer<
  typeof AppsDynamiteSharedTextWithDescriptionSchema
>

export const AppsDynamiteSharedMessageComponentSearchInfoSchema = z
  .object({
    matchedSearch: z
      .boolean()
      .meta({ description: 'Whether the whole component matched the search.' })
      .exactOptional(),
    titleTextWithDescription: AppsDynamiteSharedTextWithDescriptionSchema.meta({
      description:
        'Backend should always set TextWithDescription.text_body based on the title (or its snippet) of the annotation or attachment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Metadata used to describe search information in a specific component of a chat message, for example an annotation or an attachment.',
  })

export type AppsDynamiteSharedMessageComponentSearchInfo = z.infer<
  typeof AppsDynamiteSharedMessageComponentSearchInfoSchema
>

export const ConsentedAppUnfurlMetadataSchema = z
  .object({
    clientSpecifiedAppId: UserIdSchema.meta({
      description: 'Client specified AppId, which will not be sanitized and is untrusted.',
    }).exactOptional(),
  })
  .meta({ description: 'Annotation metadata app unfurl consent.' })

export type ConsentedAppUnfurlMetadata = z.infer<typeof ConsentedAppUnfurlMetadataSchema>

export const CustomerIdSchema = z
  .object({ customerId: z.string().exactOptional() })
  .meta({ description: 'Represents a GSuite customer ID. Obfuscated with CustomerIdObfuscator.' })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const AppsDynamiteSharedCustomEmojiSchema = z
  .object({
    blobId: z
      .string()
      .meta({
        description:
          'ID for the underlying image data in Blobstore. This field should *only* be present in Spanner or within the server, but should not be exposed in public APIs.',
      })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          'Content type of the file used to upload the emoji. Used for takeout. Written to Spanner when the emoji is created.',
      })
      .exactOptional(),
    createTimeMicros: z
      .string()
      .meta({
        description:
          'Time when the Emoji was created, in microseconds. This field may be present in Spanner, within the server, or in public APIs.',
      })
      .exactOptional(),
    creatorUserId: UserIdSchema.meta({
      description: 'This field should *never* be persisted to Spanner.',
    }).exactOptional(),
    deleteTimeMicros: z
      .string()
      .meta({
        description:
          'Time when the emoji was deleted, in microseconds. This field may be present in Spanner, within the server, or in public APIs. Only present if the emoji has been deleted.',
      })
      .exactOptional(),
    ephemeralUrl: z
      .string()
      .meta({
        description:
          'Output only. A short-lived URL clients can use for directly accessing a custom emoji image. This field is intended for API consumption, and should *never* be persisted to Spanner.',
        readOnly: true,
      })
      .exactOptional(),
    ownerCustomerId: CustomerIdSchema.meta({
      description: 'This field should *never* be persisted to Spanner.',
    }).exactOptional(),
    readToken: z
      .string()
      .meta({
        description:
          'Opaque token that clients use to construct the URL for accessing the custom emoji’s image data. This field is intended for API consumption, and should *never* be persisted to Spanner.',
      })
      .exactOptional(),
    shortcode: z
      .string()
      .meta({
        description:
          'User-provided, human-readable ID for the custom emoji. Users are expected to observe this field in the UI instead of the UUID. This shortcode should be unique within an organization, but has no global uniqueness guarantees, unlike the UUID. This field should *never* be persisted to Spanner.',
      })
      .exactOptional(),
    state: z
      .enum([
        'EMOJI_STATE_UNSPECIFIED',
        'EMOJI_ENABLED',
        'EMOJI_SYSTEM_DISABLED',
        'EMOJI_HIDDEN',
        'EMOJI_DELETED',
      ])
      .meta({
        description:
          'Snapshot of the current state of the emoji, which may differ from the source-of-truth in the CustomEmojis table. This field should *never* be persisted to Spanner.',
      })
      .exactOptional(),
    updateTimeMicros: z.string().exactOptional(),
    uuid: z
      .string()
      .meta({
        description:
          'Unique key for a custom emoji resource. Required. This field is *always* populated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Proto representation of a custom emoji. May be used in both APIs and in Spanner, but certain fields should be restricted to one or the other. See the per-field documentation for details. NEXT_TAG: 14',
  })

export type AppsDynamiteSharedCustomEmoji = z.infer<typeof AppsDynamiteSharedCustomEmojiSchema>

export const CustomEmojiMetadataSchema = z.object({
  customEmoji: AppsDynamiteSharedCustomEmojiSchema.exactOptional(),
})

export type CustomEmojiMetadata = z.infer<typeof CustomEmojiMetadataSchema>

export const DlpActionSchema = z.object({
  actionType: z.enum(['NO_ACTION', 'BLOCK', 'AUDIT_ONLY', 'WARN']).exactOptional(),
  unsafeHtmlMessageBody: z
    .string()
    .meta({ description: 'The custom error message defined by the customer administrator.' })
    .exactOptional(),
})

export type DlpAction = z.infer<typeof DlpActionSchema>

export const DlpScanSummarySchema = z
  .object({
    dlpAction: DlpActionSchema.exactOptional(),
    scanId: z
      .string()
      .meta({
        description:
          'The scan ID of the corresponding {@link DlpViolationScanRecord} in the {@link EphemeralDlpScans} Spanner table. This can be used to fetch additional details about the scan, e.g. for audit logging.',
      })
      .exactOptional(),
    scanNotApplicableForContext: z
      .boolean()
      .meta({
        description:
          'Indicates that was no attempt to scan a message or attachment because it was not applicable in the given context (e.g. atomic mutuate). If this is true, scan_outcome should not be set. This flag is used to identify messages that DLP did not attempt to scan for monitoring scan coverage. Contents that DLP attempted to scan but skipped can be identified by DlpScanOutcome.SCAN_SKIPPED_* reasons. DEPRECATED: The prober can determine this from the context.',
      })
      .exactOptional(),
    scanOutcome: z
      .enum([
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
      ])
      .meta({
        description:
          'The outcome of a DLP Scan. If this is set, scan_not_applicable_for_context should not be true.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of a DLP scan event. This is a summary and should contain the minimum amount of data required to identify and process DLP scans. It is written to Starcast and encoded & returned to the client on attachment upload.',
  })

export type DlpScanSummary = z.infer<typeof DlpScanSummarySchema>

export const DataLossPreventionMetadataSchema = z
  .object({
    dlpScanSummary: DlpScanSummarySchema.meta({
      description:
        'The DLP scan summary that should only be set after the message is scanned in the Chat backend.',
    }).exactOptional(),
    warnAcknowledged: z
      .boolean()
      .meta({ description: 'Flag set by client on message resend to bypass WARN violation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation metadata for Data Loss Prevention that pertains to DLP violation on message send or edit events. It is used for client -> BE communication and other downstream process in BE (e.g. storage and audit logging), and it should never be returned to the client.',
  })

export type DataLossPreventionMetadata = z.infer<typeof DataLossPreventionMetadataSchema>

export const TrustedResourceUrlProtoSchema = z
  .object({
    privateDoNotAccessOrElseTrustedResourceUrlWrappedValue: z
      .string()
      .meta({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message containing a string that is safe to use in all URL contexts in DOM APIs and HTML documents; even where the referred-to resource is interpreted as code, e.g., as the src of a script element.',
  })

export type TrustedResourceUrlProto = z.infer<typeof TrustedResourceUrlProtoSchema>

export const DmIdSchema = z.object({
  dmId: z
    .string()
    .meta({ description: 'Unique server assigned Id, per Direct Message Space.' })
    .exactOptional(),
})

export type DmId = z.infer<typeof DmIdSchema>

export const SpaceIdSchema = z
  .object({
    spaceId: z.string().meta({ description: 'Unique, immutable ID of the Space' }).exactOptional(),
  })
  .meta({ description: 'Primary key for Space resource.' })

export type SpaceId = z.infer<typeof SpaceIdSchema>

export const GroupIdSchema = z
  .object({
    dmId: DmIdSchema.meta({
      description: 'Unique, immutable ID of the Direct Message Space',
    }).exactOptional(),
    spaceId: SpaceIdSchema.meta({
      description: 'Unique, immutable ID of the Space',
    }).exactOptional(),
  })
  .meta({
    description:
      'Id representing a group that could be a space, a chat, or a direct message space. Which ID is set here will determine which group',
  })

export type GroupId = z.infer<typeof GroupIdSchema>

export const AppsDynamiteSharedDimensionSchema = z
  .object({ height: z.int32().exactOptional(), width: z.int32().exactOptional() })
  .meta({ description: 'Dimension for the uploaded attachments.' })

export type AppsDynamiteSharedDimension = z.infer<typeof AppsDynamiteSharedDimensionSchema>

export const TopicIdSchema = z.object({
  groupId: GroupIdSchema.meta({
    description: 'The Space or DM that the topic belongs to.',
  }).exactOptional(),
  topicId: z
    .string()
    .meta({
      description:
        "Opaque, server-assigned ID of the Topic. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique. Internal usage: this field can be empty in the following cases: 1. To create the first message in a topic. 2. To list last N messages of a Space (regardless of topic).",
    })
    .exactOptional(),
})

export type TopicId = z.infer<typeof TopicIdSchema>

export const MessageParentIdSchema = z
  .object({
    topicId: TopicIdSchema.meta({
      description: 'ID of the Topic this Message is posted to. NEXT TAG : 5',
    }).exactOptional(),
  })
  .meta({
    description:
      "Primary key identifying Message resource's immediate parent. For top-level Messages, either topic_id or chat_id is populated. For replies, message_id is populated with the topic Message's ID.",
  })

export type MessageParentId = z.infer<typeof MessageParentIdSchema>

export const MessageIdSchema = z
  .object({
    messageId: z
      .string()
      .meta({
        description:
          "Opaque, server-assigned ID of the Message. While this ID is guaranteed to be unique within the Space, it's not guaranteed to be globally unique.",
      })
      .exactOptional(),
    parentId: MessageParentIdSchema.meta({
      description: "ID of the Message's immediate parent.",
    }).exactOptional(),
  })
  .meta({ description: 'Primary key for Message resource.' })

export type MessageId = z.infer<typeof MessageIdSchema>

export const AppsDynamiteSharedBackendUploadMetadataSchema = z
  .object({
    blobPath: z
      .string()
      .meta({ description: 'Blobstore path for the uploaded attachment' })
      .exactOptional(),
    contentName: z
      .string()
      .meta({ description: 'The original file name for the content, not the full path.' })
      .exactOptional(),
    contentSize: z
      .string()
      .meta({
        description:
          'Scotty reported content size by default. http://google3/uploader/agent/scotty_agent.proto?l=101&rcl=140889785',
      })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      })
      .exactOptional(),
    dlpScanOutcome: z
      .enum([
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
      ])
      .meta({
        description:
          'The results of the Data Loss Prevention (DLP) scan of the attachment. DEPRECATED: use dlp_scan_summary instead.',
      })
      .exactOptional(),
    dlpScanSummary: DlpScanSummarySchema.meta({
      description:
        'Summary of a Data Loss Prevention (DLP) scan of the attachment. Attachments are evaluated in the backend when they are uploaded.',
    }).exactOptional(),
    groupId: GroupIdSchema.meta({
      description: 'GroupId to which this attachment is uploaded.',
    }).exactOptional(),
    isClientSideTranscodedVideo: z
      .boolean()
      .meta({
        description:
          'If the uploaded file is a video that has been transcoded on the client side Next tag: 18',
      })
      .exactOptional(),
    originalDimension: AppsDynamiteSharedDimensionSchema.meta({
      description: 'Original dimension of the content. Only set for image attachments.',
    }).exactOptional(),
    quoteReplyMessageId: MessageIdSchema.meta({
      description:
        'The message id of a quote reply referencing this attachment. When present, this attachment has been quoted in a reply message. Normally, the attachment is fetched through the message id in the blob_path, but in the case of a quote reply, the blob_path would contain the quoted message id. Thus this message id field is needed to fetch the quote reply message instead. This field is conditionally populated at read time for quotes and never persisted in storage. See go/message-quoting-attachments for more context.',
    }).exactOptional(),
    sha256: z
      .string()
      .meta({ description: 'The SHA256 hash of the attachment bytes.' })
      .exactOptional(),
    uploadIp: z
      .string()
      .meta({
        description:
          'User IP address at upload time. Ex. "123.1.2.3". Used by Ares abuse scanning.',
      })
      .exactOptional(),
    uploadTimestampUsec: z
      .string()
      .meta({ description: 'Timestamp of when user finished uploading the content.' })
      .exactOptional(),
    videoId: z
      .string()
      .meta({
        description:
          "VideoID of the video attachments. This ID shall meets the Youtube ID format of 16 hex characters. For example, '4c14b8825af6059b' is a valid ID.",
      })
      .exactOptional(),
    videoThumbnailBlobId: z
      .string()
      .meta({ description: 'Full Blobstore ID for the video thumbnail.' })
      .exactOptional(),
    virusScanResult: z
      .enum(['UNKNOWN_VIRUS_SCAN_RESULT', 'CLEAN', 'INFECTED', 'ERROR', 'POLICY_VIOLATION'])
      .meta({ description: 'Result for a virus scan.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata used only in Dynamite backend for uploaded attachments.' })

export type AppsDynamiteSharedBackendUploadMetadata = z.infer<
  typeof AppsDynamiteSharedBackendUploadMetadataSchema
>

export const AuthorizedItemIdSchema = z
  .object({
    id: z.string().meta({ description: 'Serialized ID of the Drive resource' }).exactOptional(),
    resourceKey: z
      .string()
      .meta({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A combination of an identifier for a Drive resource (e.g. file, folder, or drive) and any secrets needed to access it. The secrets should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  })

export type AuthorizedItemId = z.infer<typeof AuthorizedItemIdSchema>

export const AppsDynamiteSharedDlpMetricsMetadataSchema = z
  .object({
    dlpStatus: z
      .enum([
        'DLP_STATUS_UNKNOWN',
        'DLP_DISABLED',
        'DLP_ENABLED_NO_RULE_FETCH',
        'DLP_ENABLED_RULES_FETCHED_NO_RULES',
        'DLP_ENABLED_RULES_FETCHED_NO_APPLICABLE_RULES',
        'DLP_ENABLED_RULES_FETCHED_AND_EVALUATED',
        'DLP_ENABLED_SCAN_TIMEOUT',
        'DLP_ENABLED_SCAN_FAILED',
      ])
      .meta({
        description:
          '[required] Describes the DLP status of message send and attachment upload events.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LINT.IfChange' })

export type AppsDynamiteSharedDlpMetricsMetadata = z.infer<
  typeof AppsDynamiteSharedDlpMetricsMetadataSchema
>

export const AppsDynamiteSharedVideoReferenceSchema = z
  .object({
    format: z
      .array(z.int32())
      .meta({
        description:
          'Available transcode format. Value is defined in video/storage/proto/content_header.proto',
      })
      .exactOptional(),
    status: z
      .enum([
        'UNKNOWN_STATUS',
        'SUCCESS',
        'ERROR',
        'NOT_APPLICABLE',
        'THUMBNAIL_SUCCESS',
        'GO_LIVE_SUCCESS',
      ])
      .meta({ description: 'Transcode status' })
      .exactOptional(),
  })
  .meta({ description: 'Reference to a transcoded video attachment.' })

export type AppsDynamiteSharedVideoReference = z.infer<
  typeof AppsDynamiteSharedVideoReferenceSchema
>

export const UploadMetadataSchema = z
  .object({
    attachmentToken: z
      .string()
      .meta({
        description:
          'Opaque token. Clients shall simply pass it back to the Backend. There is no guarantee the attachment_token returned on subsequent reads is the same even if nothing has changed. This field will NOT be saved into storage.',
      })
      .exactOptional(),
    backendUploadMetadata: AppsDynamiteSharedBackendUploadMetadataSchema.meta({
      description:
        'Information about the uploaded attachment that is only used in Backend. This field will NOT be sent out of Google.',
    }).exactOptional(),
    clonedAuthorizedItemId: AuthorizedItemIdSchema.meta({
      description:
        'The "new" secure identifier for Drive files. Should be used instead of the deprecated string drive_id field above. This should only be set if the upload file has been added to Drive. Note that older Drive files that do not have a ResourceKey should still use this field, with the resource_key field unset.',
    }).exactOptional(),
    clonedDriveAction: z
      .enum([
        'DRIVE_ACTION_UNSPECIFIED',
        'ADD_TO_DRIVE',
        'ORGANIZE',
        'ADD_SHORTCUT',
        'ADD_ANOTHER_SHORTCUT',
      ])
      .meta({
        description:
          'DriveAction for organizing the cloned version of this upload in Drive, if the file has been added to Drive. This field is not set if the file has not been added to Drive. Additionally, this field is only set when part of a FileResult in a ListFilesResponse.',
      })
      .exactOptional(),
    clonedDriveId: z
      .string()
      .meta({
        description:
          'Reference to a Drive ID, if this upload file has been previously cloned to Drive. Note: this is deprecated in favor of the AuthorizedItemId below.',
      })
      .exactOptional(),
    contentName: z
      .string()
      .meta({ description: 'The original file name for the content, not the full path.' })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          "Type is from Scotty's best_guess by default: http://google3/uploader/agent/scotty_agent.proto?l=51&rcl=140889785",
      })
      .exactOptional(),
    dlpMetricsMetadata: AppsDynamiteSharedDlpMetricsMetadataSchema.meta({
      description: 'The metrics metadata of the Data Loss Prevention attachment scan.',
    }).exactOptional(),
    latestVirusScanTimestamp: z
      .string()
      .meta({
        description: 'The timestamp of the most recent virus scan completed (in microseconds).',
      })
      .exactOptional(),
    localId: z
      .string()
      .meta({
        description:
          'A copy of the LocalId in Annotation. This field is supposed to be filled by server only.',
      })
      .exactOptional(),
    originalDimension: AppsDynamiteSharedDimensionSchema.meta({
      description: 'Original dimension of the content. Only set for image attachments.',
    }).exactOptional(),
    videoReference: AppsDynamiteSharedVideoReferenceSchema.meta({
      description: 'Reference to a transcoded video attachment. Only set for video attachments.',
    }).exactOptional(),
    virusScanResult: z
      .enum(['UNKNOWN_VIRUS_SCAN_RESULT', 'CLEAN', 'INFECTED', 'ERROR', 'POLICY_VIOLATION'])
      .meta({
        description:
          "Result for a virus scan. It's duplicated in the above field apps.dynamite.shared.BackendUploadMetadata",
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation metadata for user Upload artifacts.' })

export type UploadMetadata = z.infer<typeof UploadMetadataSchema>

export const LegacyUploadMetadataSchema = z
  .object({
    legacyUniqueId: z
      .string()
      .meta({
        description:
          'A unique ID generated from legacy UploadMetadata. This is used for interopping URLs after uploading blob to shared drive. Links in Classic might break without this. go/drive-file-attachment-interop-from-dynamite.',
      })
      .exactOptional(),
    uploadMetadata: UploadMetadataSchema.meta({
      description:
        'The blob in this UploadMetadata has been uploaded to shared drive. This UploadMetadata is no longer attached to a message. go/shared-drive-data-migration.',
    }).exactOptional(),
  })
  .meta({ description: 'The original UploadMetadata that this DriveMetadata was converted from.' })

export type LegacyUploadMetadata = z.infer<typeof LegacyUploadMetadataSchema>

export const WrappedResourceKeySchema = z
  .object({
    resourceKey: z
      .string()
      .meta({
        description:
          'Resource key of the Drive item. This field should be unset if, depending on the context, the item does not have a resource key, or if none was specified. This must never be logged.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A wrapper around a raw resource key. The secret should never be logged, and this proto annotates those secret fields to ensure that they are not. Clients are encouraged to use this proto rather than defining their own, to ensure that secrets are correctly annotated.',
  })

export type WrappedResourceKey = z.infer<typeof WrappedResourceKeySchema>

export const DriveMetadataSchema = z
  .object({
    aclFixRequest: AclFixRequestSchema.exactOptional(),
    aclFixStatus: AclFixStatusSchema.exactOptional(),
    canEdit: z
      .boolean()
      .meta({ description: 'Can the current user edit this resource' })
      .exactOptional(),
    canShare: z
      .boolean()
      .meta({ description: 'Can the current user share this resource' })
      .exactOptional(),
    canView: z
      .boolean()
      .meta({ description: 'Can the current user view this resource' })
      .exactOptional(),
    driveAction: z
      .enum([
        'DRIVE_ACTION_UNSPECIFIED',
        'ADD_TO_DRIVE',
        'ORGANIZE',
        'ADD_SHORTCUT',
        'ADD_ANOTHER_SHORTCUT',
      ])
      .meta({
        description:
          'DriveAction for organizing this file in Drive. If the user does not have access to the Drive file, the value will be DriveAction.DRIVE_ACTION_UNSPECIFIED. This field is only set when part of a FileResult in a ListFilesResponse.',
      })
      .exactOptional(),
    driveState: z
      .enum([
        'DRIVE_STATE_UNSPECIFIED',
        'IN_MY_DRIVE',
        'IN_TEAM_DRIVE',
        'SHARED_IN_DRIVE',
        'NOT_IN_DRIVE',
      ])
      .exactOptional(),
    embedUrl: TrustedResourceUrlProtoSchema.meta({
      description: 'Output only. Trusted Resource URL for drive file embedding.',
      readOnly: true,
    }).exactOptional(),
    encryptedDocId: z
      .boolean()
      .meta({
        description:
          'Indicates whether the Drive link contains an encrypted doc ID. If true, Dynamite should not attempt to query the doc ID in Drive Service. See go/docid-encryption for details.',
      })
      .exactOptional(),
    encryptedResourceKey: z
      .string()
      .meta({ description: 'This is deprecated and unneeded. TODO (b/182479059): Remove this.' })
      .exactOptional(),
    externalMimetype: z
      .string()
      .meta({
        description:
          'External mimetype of the Drive Resource (Useful for creating Drive URL) See: http://b/35219462',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Drive resource ID of the artifact.' }).exactOptional(),
    isDownloadRestricted: z
      .boolean()
      .meta({
        description:
          'Deprecated. Whether the setting to restrict downloads is enabled for this file. This was previously used to determine whether to hide the download and print buttons in the UI, but is no longer used by clients, because Projector now independently queries Drive to ensure that we have the most up-to-date value.',
      })
      .exactOptional(),
    isOwner: z
      .boolean()
      .meta({
        description:
          "If the current user is the Drive file's owner. The field is currently only set for Annotations for the ListFiles action (as opposed to fetching Topics/Messages with Drive annotations).",
      })
      .exactOptional(),
    legacyUploadMetadata: LegacyUploadMetadataSchema.meta({
      description: 'Only present if this DriveMetadata is converted from an UploadMetadata.',
    }).exactOptional(),
    mimetype: z.string().meta({ description: 'Mimetype of the Drive Resource' }).exactOptional(),
    organizationDisplayName: z
      .string()
      .meta({ description: 'The display name of the organization owning the Drive item.' })
      .exactOptional(),
    shortcutAuthorizedItemId: AuthorizedItemIdSchema.meta({
      description:
        'Shortcut ID of this drive file in the shared drive, which is associated with a named room this file was shared in. Shortcuts will not be created for DMs or unnamed rooms. This is populated after the DriveMetadata is migrated to shared drive. go/chat-shared-drive-uploads.',
    }).exactOptional(),
    shouldNotRender: z
      .boolean()
      .meta({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      })
      .exactOptional(),
    thumbnailHeight: z
      .int32()
      .meta({ description: 'Thumbnail image of the Drive Resource' })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'Thumbnail image of the Drive Resource' })
      .exactOptional(),
    thumbnailWidth: z
      .int32()
      .meta({ description: 'Thumbnail image of the Drive Resource' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the Drive Resource' }).exactOptional(),
    urlFragment: z
      .string()
      .meta({
        description:
          'Url string fragment that generally indicates the specific location in the linked file. Example: #header=h.123abc456. If the fragment is not present this will not be present and therefore default to an empty string. The "#" will not be included.',
      })
      .exactOptional(),
    wrappedResourceKey: WrappedResourceKeySchema.meta({
      description: 'This is considered SPII and should not be logged.',
    }).exactOptional(),
  })
  .meta({ description: 'Annotation metadata for Drive artifacts.' })

export type DriveMetadata = z.infer<typeof DriveMetadataSchema>

export const FormatMetadataSchema = z
  .object({
    fontColor: z
      .uint32()
      .meta({
        description:
          'Font color is set if and only if format_type is FONT_COLOR. The components are stored as (alpha << 24) | (red << 16) | (green << 8) | blue. Clients should always set the alpha component to 0xFF. NEXT TAG: 3',
      })
      .exactOptional(),
    formatType: z
      .enum([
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
      ])
      .meta({
        description:
          'LINT.ThenChange(//depot/google3/apps/dynamite/v1/web/datakeys/annotated_span.proto)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation metadata for markup formatting' })

export type FormatMetadata = z.infer<typeof FormatMetadataSchema>

export const AppsDynamiteSharedRetentionSettingsSchema = z
  .object({
    expiryTimestamp: z
      .string()
      .meta({
        description:
          'The timestamp after which the message/topic should be removed, in microseconds since the epoch, when state == EPHEMERAL_ONE_DAY. The value should not be set in other cases.',
      })
      .exactOptional(),
    state: z
      .enum(['UNKNOWN_RETENTION_STATE', 'PERMANENT', 'EPHEMERAL_ONE_DAY'])
      .meta({ description: 'The retention state.' })
      .exactOptional(),
  })
  .meta({ description: 'The settings of retention period of a message or topic.' })

export type AppsDynamiteSharedRetentionSettings = z.infer<
  typeof AppsDynamiteSharedRetentionSettingsSchema
>

export const GroupRetentionSettingsUpdatedMetaDataSchema = z.object({
  initiator: UserIdSchema.meta({
    description: 'The user who triggered the retention settings update',
  }).exactOptional(),
  retentionSettings: AppsDynamiteSharedRetentionSettingsSchema.meta({
    description: 'The updated space retention settings',
  }).exactOptional(),
})

export type GroupRetentionSettingsUpdatedMetaData = z.infer<
  typeof GroupRetentionSettingsUpdatedMetaDataSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema = z
  .object({
    nudgeType: z
      .enum(['UNDEFINED', 'REPLY', 'FOLLOW_UP'])
      .meta({ description: 'Nudge type of the nudge feed item.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Existence of this attribute indicates that the AF item is for a message nudge item.',
  })

export type AppsDynamiteSharedChatItemActivityInfoFeedItemNudge = z.infer<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema = z
  .object({})
  .meta({
    description:
      'Existence of this attribute indicates that the AF item is for message reactions, but it is intentionally left empty since the list of reactions can be found in the top-level Message.Reactions.',
  })

export type AppsDynamiteSharedChatItemActivityInfoFeedItemReactions = z.infer<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema = z
  .object({
    replyType: z
      .enum(['UNSPECIFIED', 'ROOT', 'FOLLOWER'])
      .meta({
        description:
          "Reply type of the thread reply feed item. The field is not persisted in storage. It's populated when constructing Activity Feed payload.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Existence of this attribute indicates that the AF item is for thread reply.',
  })

export type AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReply = z.infer<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema
>

export const AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema = z
  .object({
    type: z
      .enum(['TYPE_UNSPECIFIED', 'DIRECT', 'ALL'])
      .meta({ description: 'User mention type' })
      .exactOptional(),
  })
  .meta({
    description:
      'Existence of this attribute indicates that the AF item is for a user mention item.',
  })

export type AppsDynamiteSharedChatItemActivityInfoFeedItemUserMention = z.infer<
  typeof AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema
>

export const AppsDynamiteSharedChatItemActivityInfoSchema = z.object({
  feedItemNudge: AppsDynamiteSharedChatItemActivityInfoFeedItemNudgeSchema.exactOptional(),
  feedItemReactions: AppsDynamiteSharedChatItemActivityInfoFeedItemReactionsSchema.exactOptional(),
  feedItemThreadReply:
    AppsDynamiteSharedChatItemActivityInfoFeedItemThreadReplySchema.exactOptional(),
  feedItemUserMention:
    AppsDynamiteSharedChatItemActivityInfoFeedItemUserMentionSchema.exactOptional(),
})

export type AppsDynamiteSharedChatItemActivityInfo = z.infer<
  typeof AppsDynamiteSharedChatItemActivityInfoSchema
>

export const AppsDynamiteSharedChatItemGroupInfoSchema = z
  .object({
    attributeCheckerGroupType: z
      .enum([
        'ATTRIBUTE_CHECKER_GROUP_TYPE_UNSPECIFIED',
        'ONE_TO_ONE_HUMAN_DM',
        'ONE_TO_ONE_BOT_DM',
        'IMMUTABLE_MEMBERSHIP_GROUP_DM',
        'FLAT_ROOM',
        'THREADED_ROOM',
        'IMMUTABLE_MEMBERSHIP_HUMAN_DM',
        'POST_ROOM',
        'ACTIVITY_FEED',
      ])
      .meta({
        description:
          'This is needed to determine what type of group the source message came from to support click-to-source.',
      })
      .exactOptional(),
    groupName: z.string().exactOptional(),
    groupReadTimeUsec: z
      .string()
      .meta({
        description:
          'Timestamp of when the group containing the message has been read by the user.',
      })
      .exactOptional(),
    inlineThreadingEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether the group has inline replies enabled. If enabled, clients will render the space with inline replies.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the space that the item originated from. This will be used to display Activity Feed items from rooms, and only contain the necessary information, such as the space name and group attributes. NEXT TAG: 6',
  })

export type AppsDynamiteSharedChatItemGroupInfo = z.infer<
  typeof AppsDynamiteSharedChatItemGroupInfoSchema
>

export const AppsDynamiteSharedMessageInfoSchema = z
  .object({
    messageId: MessageIdSchema.meta({
      description:
        'Id of the source chat message. This is kept here because the top-level message ID to refers the AF message ID.',
    }).exactOptional(),
    messageType: z
      .enum(['MESSAGE_TYPE_UNSPECIFIED', 'INLINE_REPLY'])
      .meta({ description: 'The type of the source chat message.' })
      .exactOptional(),
    topicReadTimeUsec: z
      .string()
      .meta({
        description:
          'Timestamp of when the topic containing the message has been read by the user. This is populated if the message references an inline reply, in which case the space may be marked as read but the topic still has unread messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information that references a Dynamite chat message. This is only used for Activity Feed messages.',
  })

export type AppsDynamiteSharedMessageInfo = z.infer<typeof AppsDynamiteSharedMessageInfoSchema>

export const AppsDynamiteSharedChatItemSchema = z
  .object({
    activityInfo: z
      .array(AppsDynamiteSharedChatItemActivityInfoSchema)
      .meta({ description: 'Information needed to render the specific type of feed item.' })
      .exactOptional(),
    groupInfo: AppsDynamiteSharedChatItemGroupInfoSchema.meta({
      description: 'Only populated on read path and should not be persisted in storage.',
    }).exactOptional(),
    messageInfo: AppsDynamiteSharedMessageInfoSchema.meta({
      description:
        "Additional information about the original chat message that isn't captured in the top-level message proto.",
    }).exactOptional(),
  })
  .meta({ description: 'Next Id: 5' })

export type AppsDynamiteSharedChatItem = z.infer<typeof AppsDynamiteSharedChatItemSchema>

export const UserInfoSchema = z
  .object({
    driveNotificationAvatarUrl: z
      .string()
      .meta({
        description:
          'Avatar url of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This should only be used to fetch user avatars when updater_to_show_email is not populated. This field is not set for non-Drive Notification items.',
      })
      .exactOptional(),
    updaterCountDisplayType: z
      .enum([
        'UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED',
        'NO_DISPLAY_COUNT',
        'EXACT_COUNT',
        'NONZERO_COUNT',
      ])
      .meta({ description: 'Describes how updater_count_to_show should be used.' })
      .exactOptional(),
    updaterCountToShow: z
      .int32()
      .meta({
        description:
          'The number of updaters for clients to show depending on UpdaterCountDisplayType.',
      })
      .exactOptional(),
    updaterToShowEmail: z
      .string()
      .meta({
        description:
          'The email of the updater for clients to show used for Gmail items. For Drive Notifications, this is the email of the user who triggered the Drive Notification email. This field will be populated if we can extract such information from the Drive Notification email. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      })
      .exactOptional(),
    updaterToShowGaiaId: z
      .string()
      .meta({
        description:
          'The gaia id of the updater for clients to show used for Gmail items. If the updater is an external user, the email field below should be populated.',
      })
      .exactOptional(),
    updaterToShowName: z
      .string()
      .meta({
        description:
          'The display name of the updater for clients to show used for Gmail items. For non-Drive Notification items, this field will always be populated. If the display name cannot be found for the user, the fallback string will be the email address. For Drive Notification items, this is the name of the user who triggered the Drive notification email. This field will be populated if we can extract such information from the Drive Notification email. If the name cannot be extracted, then the email will be the fallback string, which is used as the display name text in the UI when needed. This is not the actual sender of the email, as the sender is always comments-noreply@docs.google.com.',
      })
      .exactOptional(),
    updaterToShowUserId: UserIdSchema.meta({
      description: 'The updater for clients to show used for Dynamite Chat items.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains info regarding the updater of an Activity Feed item. Next Id: 8' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema = z
  .object({
    updaterCountDisplayType: z
      .enum(['UPDATER_COUNT_DISPLAY_TYPE_UNSPECIFIED', 'EXACT_COUNT', 'NONZERO_COUNT'])
      .meta({ description: 'Describes how updater_count_to_show should be used.' })
      .exactOptional(),
    updaterCountToShow: z
      .int32()
      .meta({
        description:
          'The number of updaters for clients to show, currently set to the total number of updaters minus the one set in updater_to_show.',
      })
      .exactOptional(),
    updaterToShow: UserIdSchema.meta({
      description: 'The updater for clients to show.',
    }).exactOptional(),
  })
  .meta({ description: 'UserId of the AF item updater to show and the updater count to show.' })

export type AppsDynamiteSharedActivityFeedAnnotationDataUserInfo = z.infer<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema
>

export const AppsDynamiteSharedActivityFeedAnnotationDataSchema = z
  .object({
    activityFeedMessageCreateTime: z
      .string()
      .meta({
        description:
          'Timestamp of when the Activity Feed message that contains this annotation was created. This is roughly when the activity happened, such as when a reaction happened, but will have at least some small delay, since the Activity Feed message is created asynchronously after. This timestamp should only be used for display when the activity create time is not available in the Chat UI, like the time of a reaction.',
      })
      .exactOptional(),
    activityFeedMessageId: MessageIdSchema.meta({
      description:
        'Unique id of the Activity Feed message used by clients to implement click-to-source. This is the same messageId as the top-level id field for the Activity Feed item.',
    }).exactOptional(),
    chatItem: AppsDynamiteSharedChatItemSchema.exactOptional(),
    sharedUserInfo: UserInfoSchema.meta({
      description: 'Only populated on read path and should not be persisted in storage.',
    }).exactOptional(),
    userInfo: AppsDynamiteSharedActivityFeedAnnotationDataUserInfoSchema.meta({
      description: 'Use shared_user_info instead.',
    }).exactOptional(),
  })
  .meta({ description: 'Next Id: 7' })

export type AppsDynamiteSharedActivityFeedAnnotationData = z.infer<
  typeof AppsDynamiteSharedActivityFeedAnnotationDataSchema
>

export const AppsDynamiteSharedAssistantDebugContextSchema = z
  .object({
    query: z
      .string()
      .meta({ description: 'The query that triggered the resulting suggestion.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents info regarding suggestion debug information.' })

export type AppsDynamiteSharedAssistantDebugContext = z.infer<
  typeof AppsDynamiteSharedAssistantDebugContextSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema = z
  .object({
    feedbackChipType: z
      .enum([
        'FEEDBACK_CHIP_TYPE_UNSPECIFIED',
        'WRONG_TRIGGER',
        'WRONG_FILE',
        'CORRECT_TRIGGER',
        'CORRECT_FILE',
        'DISRUPTIVE',
        'OTHER',
      ])
      .meta({ description: 'What type of chip to display' })
      .exactOptional(),
    state: z
      .enum(['FEEDBACK_CHIP_STATE_UNSPECIFIED', 'SELECTED', 'UNSELECTED'])
      .meta({ description: 'Whether the chip has been selected' })
      .exactOptional(),
  })
  .meta({ description: 'Suggestion chips for users to indicate positive or negative feedback' })

export type AppsDynamiteSharedAssistantFeedbackContextFeedbackChip = z.infer<
  typeof AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema
>

export const AppsDynamiteSharedAssistantFeedbackContextSchema = z
  .object({
    feedbackChips: z
      .array(AppsDynamiteSharedAssistantFeedbackContextFeedbackChipSchema)
      .meta({ description: 'Specifies a list of feedback chips to show' })
      .exactOptional(),
    thumbsFeedback: z
      .enum(['THUMBS_FEEDBACK_UNSPECIFIED', 'NONE_SELECTED', 'UP', 'DOWN'])
      .meta({ description: 'Whether the thumbs feedback is provided' })
      .exactOptional(),
  })
  .meta({ description: 'Data needed to render feedback on the Assistant card' })

export type AppsDynamiteSharedAssistantFeedbackContext = z.infer<
  typeof AppsDynamiteSharedAssistantFeedbackContextSchema
>

export const AppsDynamiteSharedJustificationPersonSchema = z
  .object({
    isRecipient: z
      .boolean()
      .meta({ description: 'Whether the person is the recipient of the suggestions.' })
      .exactOptional(),
    user: UserIdSchema.meta({ description: 'Obfuscated user ID.' }).exactOptional(),
  })
  .meta({ description: 'Data for rendering a person associated with a document.' })

export type AppsDynamiteSharedJustificationPerson = z.infer<
  typeof AppsDynamiteSharedJustificationPersonSchema
>

export const AppsDynamiteSharedJustificationSchema = z
  .object({
    actionTime: z.string().meta({ description: 'Time the action took place.' }).exactOptional(),
    actionType: z
      .enum([
        'ACTION_TYPE_UNSPECIFIED',
        'COMMENTED',
        'CREATED',
        'EDITED',
        'PRESENTED',
        'SHARED',
        'VIEWED',
        'COMMENT_RESOLVED',
        'SENT',
      ])
      .meta({ description: 'Type of action performed on the document.' })
      .exactOptional(),
    documentOwner: AppsDynamiteSharedJustificationPersonSchema.meta({
      description: 'Owner of the document.',
    }).exactOptional(),
    topics: z
      .array(z.string())
      .meta({
        description:
          'Words or phrases from the user\'s query that describes the document content. (Ex: Users query is "Can you share the document about Bullseye?" the extracted topic would be "Bullseye").',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data for rendering a justification for a document.' })

export type AppsDynamiteSharedJustification = z.infer<typeof AppsDynamiteSharedJustificationSchema>

export const AppsDynamiteSharedDocumentSchema = z
  .object({
    fileId: z.string().meta({ description: 'Unique file ID.' }).exactOptional(),
    justification: AppsDynamiteSharedJustificationSchema.meta({
      description: 'Justification to explain why this document is being suggested.',
    }).exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({ description: 'Time the document was last modified.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'Used to determine which icon to render (e.g. docs, slides, sheets)' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the document.' }).exactOptional(),
    url: z.string().meta({ description: 'URL of the document.' }).exactOptional(),
  })
  .meta({ description: 'Data for rendering a document.' })

export type AppsDynamiteSharedDocument = z.infer<typeof AppsDynamiteSharedDocumentSchema>

export const AppsDynamiteSharedFindDocumentSuggestionSchema = z
  .object({
    documentSuggestions: z
      .array(AppsDynamiteSharedDocumentSchema)
      .meta({ description: 'List of documents to render as suggestions.' })
      .exactOptional(),
    showActionButtons: z
      .boolean()
      .meta({ description: 'Whether to show the action buttons in the card for the suggestions.' })
      .exactOptional(),
  })
  .meta({ description: 'Data for a FindDocument suggestion type.' })

export type AppsDynamiteSharedFindDocumentSuggestion = z.infer<
  typeof AppsDynamiteSharedFindDocumentSuggestionSchema
>

export const AppsDynamiteSharedAssistantSessionContextSchema = z
  .object({
    contextualSessionId: z
      .string()
      .meta({
        description:
          'Unique identifier populated by the contextual request handler for each vertical (Ex: File Suggestions, Smart Scheduling, etc.) that can be used to track sessions end-to-end. May span multiple users (sender-specific).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Session context specific for Assistant suggestions.' })

export type AppsDynamiteSharedAssistantSessionContext = z.infer<
  typeof AppsDynamiteSharedAssistantSessionContextSchema
>

export const AppsDynamiteSharedAssistantSuggestionSchema = z
  .object({
    debugContext: AppsDynamiteSharedAssistantDebugContextSchema.meta({
      description: 'Info regarding suggestion debug information.',
    }).exactOptional(),
    feedbackContext: AppsDynamiteSharedAssistantFeedbackContextSchema.meta({
      description: 'Data for rendering feedback.',
    }).exactOptional(),
    findDocumentSuggestion: AppsDynamiteSharedFindDocumentSuggestionSchema.meta({
      description: 'Suggestion type that suggests documents (docs, slides, sheets).',
    }).exactOptional(),
    serializedSuggestions: z
      .string()
      .meta({ description: 'String representation of the suggestions provided.' })
      .exactOptional(),
    sessionContext: AppsDynamiteSharedAssistantSessionContextSchema.meta({
      description: 'Session context specific to the Assistant suggestion.',
    }).exactOptional(),
  })
  .meta({ description: 'Data for an Assistant suggestion.' })

export type AppsDynamiteSharedAssistantSuggestion = z.infer<
  typeof AppsDynamiteSharedAssistantSuggestionSchema
>

export const AppsDynamiteSharedAssistantUnfulfillableRequestSchema = z
  .object({})
  .meta({ description: 'Data for a response to an unfulfillable request.' })

export type AppsDynamiteSharedAssistantUnfulfillableRequest = z.infer<
  typeof AppsDynamiteSharedAssistantUnfulfillableRequestSchema
>

export const AppsDynamiteSharedAssistantAnnotationDataSchema = z
  .object({
    suggestion: AppsDynamiteSharedAssistantSuggestionSchema.meta({
      description: 'The suggestion to render in the card.',
    }).exactOptional(),
    unfulfillable: AppsDynamiteSharedAssistantUnfulfillableRequestSchema.meta({
      description:
        'Set when the initial query was unfulfillable. Only an on-demand unfulfillable query will result in a response (not a proactive query). 1. On-demand: user explicitly invokes the bot 2. Proactive: bot makes proactive suggestion (when available) by listening to all user messages.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto Data used to render Assistant suggestions. See go/bullseye-rendering.',
  })

export type AppsDynamiteSharedAssistantAnnotationData = z.infer<
  typeof AppsDynamiteSharedAssistantAnnotationDataSchema
>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({ description: 'Day of month. Must be from 1 to 31 and valid for the year and month.' })
      .exactOptional(),
    month: z.int32().meta({ description: 'Month of date. Must be from 1 to 12.' }).exactOptional(),
    year: z.int32().meta({ description: 'Year of date. Must be from 1 to 9999.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a whole calendar date, for example a date of birth. The time of day and time zone are either specified elsewhere or are not significant. The date is relative to the [Proleptic Gregorian Calendar](https://en.wikipedia.org/wiki/Proleptic_Gregorian_calendar). The date must be a valid calendar date between the year 1 and 9999.',
  })

export type Date = z.infer<typeof DateSchema>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema = z.object({
  allDay: DateSchema.meta({ description: 'All day event.' }).exactOptional(),
  timed: z.string().meta({ description: 'Non all day event.' }).exactOptional(),
})

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTime = z.infer<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema = z.object({
  endTime: AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema.meta({
    description: 'The end time of the event.',
  }).exactOptional(),
  eventId: z.string().meta({ description: 'ID of the event.' }).exactOptional(),
  startTime: AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventTimeSchema.meta({
    description: 'The start time of the event.',
  }).exactOptional(),
  title: z
    .string()
    .meta({ description: 'Title of the event (at the time the message was generated).' })
    .exactOptional(),
})

export type AppsDynamiteSharedCalendarEventAnnotationDataCalendarEvent = z.infer<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema = z
  .object({})
  .meta({ description: 'Creation of an event (no extra data for now).' })

export type AppsDynamiteSharedCalendarEventAnnotationDataEventCreation = z.infer<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema
>

export const AppsDynamiteSharedCalendarEventAnnotationDataSchema = z.object({
  calendarEvent: AppsDynamiteSharedCalendarEventAnnotationDataCalendarEventSchema.exactOptional(),
  eventCreation: AppsDynamiteSharedCalendarEventAnnotationDataEventCreationSchema.meta({
    description: 'Notification about the creation of an event.',
  }).exactOptional(),
})

export type AppsDynamiteSharedCalendarEventAnnotationData = z.infer<
  typeof AppsDynamiteSharedCalendarEventAnnotationDataSchema
>

export const AppsDynamiteSharedMeetMetadataSchema = z
  .object({
    meetingCode: z
      .string()
      .meta({
        description:
          'Required. A globally unique code (e.g. "cxv-zbgj-wzw") that points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      })
      .exactOptional(),
    meetingUrl: z
      .string()
      .meta({
        description:
          'Required. A URL, in the format "https://meet.google.com/*" (e.g. https://meet.google.com/cxv-zbgj-wzw), to identify and access the meeting space.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata specific for a Meet call that are required to generate call artifacts.',
  })

export type AppsDynamiteSharedMeetMetadata = z.infer<typeof AppsDynamiteSharedMeetMetadataSchema>

export const AppsDynamiteSharedCallMetadataSchema = z
  .object({
    meetMetadata: AppsDynamiteSharedMeetMetadataSchema.meta({
      description: 'Metadata specific for the Meet call.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Metadata required to generate call artifacts. This can either be the metadata for a Meet or, in the future, Google Voice call.',
  })

export type AppsDynamiteSharedCallMetadata = z.infer<typeof AppsDynamiteSharedCallMetadataSchema>

export const AppsDynamiteSharedCallAnnotationDataSchema = z
  .object({
    callEndedTimestamp: z
      .string()
      .meta({
        description: 'Timestamp when the call ended. Used to render the call ended system message.',
      })
      .exactOptional(),
    callMetadata: AppsDynamiteSharedCallMetadataSchema.meta({
      description:
        'Required. Call metadata required to create the call artifacts. For now, the metadata contains only the call id to identify the call. This field allows additional data (e.g. voice call type) to be added if needed in the future.',
    }).exactOptional(),
    callStatus: z
      .enum(['CALL_STATUS_UNSPECIFIED', 'CALL_STARTED', 'CALL_MISSED', 'CALL_ENDED'])
      .meta({
        description:
          "Required. Indicates the call status for the space. Used to determine the chip's state.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data used to render Meet or Google Voice chips in Chat. See go/dynamite-calling-artifacts-in-chat.',
  })

export type AppsDynamiteSharedCallAnnotationData = z.infer<
  typeof AppsDynamiteSharedCallAnnotationDataSchema
>

export const AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema = z.object({
  oldAssignee: UserIdSchema.meta({
    description:
      'Obfuscated user ID of previous assignee. Not set if the task was originally not assigned.',
  }).exactOptional(),
})

export type AppsDynamiteSharedTasksAnnotationDataAssigneeChange = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema = z.object({})

export type AppsDynamiteSharedTasksAnnotationDataCompletionChange = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataCreationSchema = z.object({})

export type AppsDynamiteSharedTasksAnnotationDataCreation = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataCreationSchema
>

export const AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema = z.object({})

export type AppsDynamiteSharedTasksAnnotationDataDeletionChange = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema
>

export const AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema = z
  .object({
    assignee: UserIdSchema.meta({
      description:
        "Obfuscated user ID of new assignee. Not set if the task doesn't have an assignee.",
    }).exactOptional(),
    completed: z
      .boolean()
      .meta({ description: 'Whether the task is marked as completed.' })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Whether the task is marked as deleted.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the task. If Task original description's length is greater than 1024, then Task BE sends the truncated description to Dynamite Integration Server.",
      })
      .exactOptional(),
    startDate: DateSchema.meta({
      description:
        'Set if the task has a date but no time. Source of truth in Tasks BE: http://shortn/_wyT7eB4Ixv',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Set if the task has both a date and a time. Source of truth in Tasks BE: http://shortn/_u6cr0F5ttE',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the task.' }).exactOptional(),
  })
  .meta({ description: 'All relevant task properties for a Chat message.' })

export type AppsDynamiteSharedTasksAnnotationDataTaskProperties = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema
>

export const AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema = z
  .object({})
  .meta({
    description:
      "Used for task card attachments on custom user messages that should be kept as is without generating an i18n event message, e.g. the user starts a conversation from an existing task. IMPORTANT: please don't populate this field yet as it could break existing flows until it's implemented. See code at http://shortn/_CM74CdENMx used by http://shortn/_5o85POJY8Q.",
  })

export type AppsDynamiteSharedTasksAnnotationDataUserDefinedMessage = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema
>

export const AppsDynamiteSharedTasksAnnotationDataSchema = z
  .object({
    assigneeChange: AppsDynamiteSharedTasksAnnotationDataAssigneeChangeSchema.exactOptional(),
    completionChange: AppsDynamiteSharedTasksAnnotationDataCompletionChangeSchema.exactOptional(),
    creation: AppsDynamiteSharedTasksAnnotationDataCreationSchema.exactOptional(),
    deletionChange: AppsDynamiteSharedTasksAnnotationDataDeletionChangeSchema.exactOptional(),
    taskId: z
      .string()
      .meta({ description: 'ID of task. Will be used to create deep links to Tasks.' })
      .exactOptional(),
    taskProperties: AppsDynamiteSharedTasksAnnotationDataTaskPropertiesSchema.meta({
      description: 'Task properties after the update has been applied.',
    }).exactOptional(),
    userDefinedMessage:
      AppsDynamiteSharedTasksAnnotationDataUserDefinedMessageSchema.exactOptional(),
  })
  .meta({
    description:
      'This is the internal version of the API proto at google3/google/chat/v1/gsuite_message_integration.proto',
  })

export type AppsDynamiteSharedTasksAnnotationData = z.infer<
  typeof AppsDynamiteSharedTasksAnnotationDataSchema
>

export const GsuiteIntegrationMetadataSchema = z
  .object({
    activityFeedData: AppsDynamiteSharedActivityFeedAnnotationDataSchema.exactOptional(),
    assistantData: AppsDynamiteSharedAssistantAnnotationDataSchema.exactOptional(),
    calendarEventData: AppsDynamiteSharedCalendarEventAnnotationDataSchema.exactOptional(),
    callData: AppsDynamiteSharedCallAnnotationDataSchema.meta({
      description: 'Data used to render call artifacts.',
    }).exactOptional(),
    clientType: z
      .enum([
        'UNKNOWN_CLIENT_TYPE',
        'MEET',
        'TASKS',
        'CALENDAR_EVENT',
        'ASSISTANT',
        'ACTIVITY_FEED_SERVICE',
      ])
      .exactOptional(),
    indexableTexts: z
      .array(z.string())
      .meta({
        description:
          'A list of all strings that are to be indexed for this 1P chip. Each string in this list would be the contents of a single string field in the 1P chip. Eg. For Tasks[title = “hello world”, description = “good bye”]. If we want to index only the title, this would be set to [“hello world”]. If both title and description, then this would be [“hello world”, “good bye”]. Please make sure that the contents of this field is a subset of strings that are rendered as part of the 1P Chip.',
      })
      .exactOptional(),
    tasksData: AppsDynamiteSharedTasksAnnotationDataSchema.exactOptional(),
  })
  .meta({ description: 'Annotation metadata for a GsuiteIntegration artifact.' })

export type GsuiteIntegrationMetadata = z.infer<typeof GsuiteIntegrationMetadataSchema>

export const AppsDynamiteSharedUserBlockRelationshipSchema = z
  .object({
    hasBlockedRequester: z.boolean().exactOptional(),
    isBlockedByRequester: z.boolean().exactOptional(),
  })
  .meta({ description: 'User-block relationship' })

export type AppsDynamiteSharedUserBlockRelationship = z.infer<
  typeof AppsDynamiteSharedUserBlockRelationshipSchema
>

export const SupportUrlsSchema = z
  .object({
    adminConfigUrl: z
      .string()
      .meta({
        description:
          'Link to the admin configuration webpage for the bot. Configured by Pantheon, may be empty.',
      })
      .exactOptional(),
    deletionPolicyUrl: z
      .string()
      .meta({
        description:
          'Link to the deletion policy webpage for the bot. Configured by Pantheon, may be empty.',
      })
      .exactOptional(),
    gwmUrl: z
      .string()
      .meta({ description: 'Link to GWM page of the app. May be empty.' })
      .exactOptional(),
    privacyPolicyUrl: z
      .string()
      .meta({ description: 'Link to the privacy policy webpage for the bot. May be empty.' })
      .exactOptional(),
    setupUrl: z
      .string()
      .meta({
        description: 'Link to the setup webpage for the bot. Configured by Pantheon, may be empty.',
      })
      .exactOptional(),
    supportUrl: z
      .string()
      .meta({
        description: 'Link to the support webpage for the developer of the bot. May be empty.',
      })
      .exactOptional(),
    tosUrl: z
      .string()
      .meta({ description: 'Link to the terms of service webpage for the bot. May be empty.' })
      .exactOptional(),
  })
  .meta({ description: 'Urls with additional bot related information.' })

export type SupportUrls = z.infer<typeof SupportUrlsSchema>

export const BotInfoSchema = z
  .object({
    appAllowlistStatus: z
      .enum([
        'UNSPECIFIED_STATUS',
        'ALLOWED',
        'ALL_APPS_DISABLED_BY_ADMIN',
        'APP_NOT_ALLOWLISTED_BY_ADMIN',
      ])
      .exactOptional(),
    appId: AppIdSchema.meta({
      description: 'Identifier of the application associated with the bot.',
    }).exactOptional(),
    botAvatarUrl: z
      .string()
      .meta({
        description:
          'URL for the avatar picture of the User in dynamite. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries',
      })
      .exactOptional(),
    botName: z
      .string()
      .meta({
        description:
          'Non-unique, user-defined display name of the Bot. This field should be populated if the request is FetchBotCategories/ListBotCatalogEntries.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Short description for the bot.' }).exactOptional(),
    developerName: z.string().meta({ description: 'Name of bot developer.' }).exactOptional(),
    marketPlaceBannerUrl: z
      .string()
      .meta({
        description: 'URL for the banner image in GSuite Market Place. The banner will be 220x140.',
      })
      .exactOptional(),
    status: z
      .enum(['UNKNOWN_STATUS', 'ENABLED', 'DISABLED_BY_DEVELOPER'])
      .meta({ description: 'Indicates whether bot is enabled/disabled.' })
      .exactOptional(),
    supportHomeScreen: z
      .boolean()
      .meta({ description: 'If the app supports a home screen.' })
      .exactOptional(),
    supportUrls: SupportUrlsSchema.meta({
      description:
        'Urls with additional information related to the bot. This field should always be set even if all the fields within it are empty, so that it is convenient for clients to work with this field in javascript.',
    }).exactOptional(),
    supportedUses: z
      .array(z.enum(['UNKNOWN', 'CAN_ADD_TO_DM', 'CAN_ADD_TO_ROOM', 'CAN_ADD_TO_HUMAN_DM']))
      .meta({
        description:
          'The supported uses are limited according to the user that made the request. If the user does not have permission to use the bot, the list will be empty. This could occur for non whitelisted bots in the catalog.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Bot-specific profile information.' })

export type BotInfo = z.infer<typeof BotInfoSchema>

export const AppsDynamiteSharedOrganizationInfoConsumerInfoSchema = z
  .object({})
  .meta({
    description:
      'Intentionally empty. Used to disambiguate consumer and customer use cases in oneof below.',
  })

export type AppsDynamiteSharedOrganizationInfoConsumerInfo = z.infer<
  typeof AppsDynamiteSharedOrganizationInfoConsumerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoCustomerInfoSchema = z.object({
  customerId: CustomerIdSchema.exactOptional(),
})

export type AppsDynamiteSharedOrganizationInfoCustomerInfo = z.infer<
  typeof AppsDynamiteSharedOrganizationInfoCustomerInfoSchema
>

export const AppsDynamiteSharedOrganizationInfoSchema = z
  .object({
    consumerInfo: AppsDynamiteSharedOrganizationInfoConsumerInfoSchema.exactOptional(),
    customerInfo: AppsDynamiteSharedOrganizationInfoCustomerInfoSchema.exactOptional(),
  })
  .meta({ description: 'Contains info about the entity that something is, or is owned by.' })

export type AppsDynamiteSharedOrganizationInfo = z.infer<
  typeof AppsDynamiteSharedOrganizationInfoSchema
>

export const AppsDynamiteSharedPhoneNumberSchema = z.object({
  type: z
    .string()
    .meta({ description: 'The phone number type, e.g., work, mobile, etc.' })
    .exactOptional(),
  value: z.string().meta({ description: 'The actual phone number.' }).exactOptional(),
})

export type AppsDynamiteSharedPhoneNumber = z.infer<typeof AppsDynamiteSharedPhoneNumberSchema>

export const UserSchema = z
  .object({
    avatarUrl: z
      .string()
      .meta({ description: 'URL for the avatar picture of the User in dynamite' })
      .exactOptional(),
    blockRelationship: AppsDynamiteSharedUserBlockRelationshipSchema.meta({
      description:
        'Information about whether the user is blocked by requester and/or has blocked requester.',
    }).exactOptional(),
    botInfo: BotInfoSchema.meta({
      description: 'Bot-specific profile information. Leave it empty for human users.',
    }).exactOptional(),
    deleted: z
      .boolean()
      .meta({
        description:
          'Deleted flag, if true, means User has been soft-deleted/purged Deprecated. Use user_account_state field instead.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email ID of the user' }).exactOptional(),
    firstName: z.string().meta({ description: 'First or given name of the user' }).exactOptional(),
    gender: z.string().meta({ description: 'Gender of the user' }).exactOptional(),
    id: UserIdSchema.meta({ description: 'UserId' }).exactOptional(),
    isAnonymous: z
      .boolean()
      .meta({
        description:
          'Set to true if none of the depending services (Gaia, PeopleApi) returns any info for this user.',
      })
      .exactOptional(),
    lastName: z.string().meta({ description: 'Last or family name of the user' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Non-unique, user-defined display name of the User' })
      .exactOptional(),
    organizationInfo: AppsDynamiteSharedOrganizationInfoSchema.meta({
      description:
        'Information about whether the user is a consumer user, or the GSuite customer that they belong to.',
    }).exactOptional(),
    phoneNumber: z
      .array(AppsDynamiteSharedPhoneNumberSchema)
      .meta({ description: 'Phone number(s) of the user' })
      .exactOptional(),
    userAccountState: z
      .enum([
        'UNKNOWN_USER_ACCOUNT_STATE',
        'ENABLED',
        'DISABLED',
        'DELETED',
        'TEMPORARY_UNAVAILABLE',
      ])
      .meta({ description: "State of user's Gaia Account" })
      .exactOptional(),
    userProfileVisibility: z
      .enum([
        'UNKNOWN_USER_PROFILE_VISIBILITY',
        'FULL_PROFILE',
        'PRIMARY_MAIL',
        'INVITEE_EMAIL',
        'DELETED_USER',
        'UNKNOWN_USER',
        'FAILURE',
      ])
      .meta({ description: "Visibility of user's Profile" })
      .exactOptional(),
  })
  .meta({
    description: 'User profile information. This user is not necessarily member of a space.',
  })

export type User = z.infer<typeof UserSchema>

export const IncomingWebhookChangedMetadataSchema = z
  .object({
    incomingWebhookName: z
      .string()
      .meta({
        description:
          'The webhook name at the time of the change. Used in Spanner storage, BE API responses and FE API responses.',
      })
      .exactOptional(),
    initiatorId: UserIdSchema.meta({
      description:
        'The user id of the user whose action triggered this system message. Used in Spanner storage, BE API responses and FE API responses.',
    }).exactOptional(),
    initiatorProfile: UserSchema.meta({
      description:
        'Complete profile when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in. Used in FE API responses.',
    }).exactOptional(),
    obfuscatedIncomingWebhookId: z
      .string()
      .meta({
        description:
          'The webhook id of the incoming webhook in question. This field should not be used to load webhook information dynamically and is only present for debugging purposes. Used in Spanner storage, BE API responses and FE API responses.',
      })
      .exactOptional(),
    oldIncomingWebhookName: z
      .string()
      .meta({
        description:
          'Only populated for UPDATED_NAME and UPDATED_NAME_AND_AVATAR events, where the webhook name was changed. Used in Spanner storage, BE API responses and FE API responses.',
      })
      .exactOptional(),
    type: z
      .enum([
        'UNSPECIFIED',
        'ADDED',
        'UPDATED',
        'REMOVED',
        'UPDATED_NAME',
        'UPDATED_AVATAR',
        'UPDATED_NAME_AND_AVATAR',
      ])
      .meta({ description: 'Used in Spanner storage, BE API responses and FE API responses.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation metadata to display system messages for incoming webhook events. Next Tag: 7',
  })

export type IncomingWebhookChangedMetadata = z.infer<typeof IncomingWebhookChangedMetadataSchema>

export const PinnedItemIdSchema = z.object({
  driveId: z
    .string()
    .meta({ description: 'Identifier for a Drive file (e.g. Docs, Sheets, Slides).' })
    .exactOptional(),
})

export type PinnedItemId = z.infer<typeof PinnedItemIdSchema>

export const IntegrationConfigMutationSchema = z.object({
  addApp: AppIdSchema.meta({ description: 'Add an app using its identifier.' }).exactOptional(),
  addPinnedItem: PinnedItemIdSchema.meta({
    description: 'Add a pinned tab using its identifier.',
  }).exactOptional(),
  removeApp: AppIdSchema.meta({
    description: 'Remove an active app using its identifier.',
  }).exactOptional(),
  removePinnedItem: PinnedItemIdSchema.meta({
    description: 'Remove an active pinned tab using its identifier.',
  }).exactOptional(),
})

export type IntegrationConfigMutation = z.infer<typeof IntegrationConfigMutationSchema>

export const IntegrationConfigUpdatedMetadataSchema = z
  .object({
    initiatorId: UserIdSchema.meta({
      description: 'The user whose action triggered this system message.',
    }).exactOptional(),
    mutations: z
      .array(IntegrationConfigMutationSchema)
      .meta({ description: 'A list of updates applied on the integration config.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation metadata to display system message for integration config updated event. This metadata is stored in spanner, and can be dispatched to clients without any field modification or transformation.',
  })

export type IntegrationConfigUpdatedMetadata = z.infer<
  typeof IntegrationConfigUpdatedMetadataSchema
>

export const SafeUrlProtoSchema = z
  .object({
    privateDoNotAccessOrElseSafeUrlWrappedValue: z
      .string()
      .meta({
        description:
          'IMPORTANT: Never set or read this field, even from tests, it is private. See documentation at the top of .proto file for programming language packages with which to create or read this message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message containing a string that is safe to use in URL contexts in DOM APIs and HTML documents, where the URL context does not refer to a resource that loads code.',
  })

export type SafeUrlProto = z.infer<typeof SafeUrlProtoSchema>

export const InteractionDataSchema = z
  .object({
    url: SafeUrlProtoSchema.meta({
      description:
        'A general navigation target associated with the annotation this message is contained in. For smart chips, this will be the destination of the tap/click target and will be returned by the server. For scenarios where the chip originated from a user-provided url, this value will be provided by clients; otherwise it will be built by the corresponding metadata parts.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Interaction data for an annotation, which may be supplemental to the metadata oneof. For example, this will contain the fully built navigation target for smart chips. NEXT TAG: 2',
  })

export type InteractionData = z.infer<typeof InteractionDataSchema>

export const AppsDynamiteSharedSegmentedMembershipCountSchema = z
  .object({
    memberType: z.enum(['MEMBER_TYPE_UNSPECIFIED', 'HUMAN_USER', 'ROSTER_MEMBER']).exactOptional(),
    membershipCount: z
      .int32()
      .meta({ description: 'count of members with given type and state' })
      .exactOptional(),
    membershipState: z
      .enum([
        'MEMBER_UNKNOWN',
        'MEMBER_INVITED',
        'MEMBER_JOINED',
        'MEMBER_NOT_A_MEMBER',
        'MEMBER_FAILED',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Contains info on membership count for member types: HUMAN_USER, APP_USER & ROSTER_MEMBER different states: INVITED, JOINED',
  })

export type AppsDynamiteSharedSegmentedMembershipCount = z.infer<
  typeof AppsDynamiteSharedSegmentedMembershipCountSchema
>

export const AppsDynamiteSharedSegmentedMembershipCountsSchema = z.object({
  value: z.array(AppsDynamiteSharedSegmentedMembershipCountSchema).exactOptional(),
})

export type AppsDynamiteSharedSegmentedMembershipCounts = z.infer<
  typeof AppsDynamiteSharedSegmentedMembershipCountsSchema
>

export const RosterSchema = z
  .object({
    avatarUrl: z.string().exactOptional(),
    id: RosterIdSchema.exactOptional(),
    isMembershipVisibleToCaller: z
      .boolean()
      .meta({ description: 'Whether caller has visibility into members of the roster.' })
      .exactOptional(),
    membershipCount: z.int32().exactOptional(),
    name: z.string().exactOptional(),
    rosterGaiaKey: z
      .string()
      .meta({
        description:
          'Roster gaia key, usually an email address. Set in looking up rosters response.',
      })
      .exactOptional(),
    rosterState: z
      .enum(['ROSTER_STATE_UNKNOWN', 'ROSTER_ACTIVE', 'ROSTER_DELETED'])
      .meta({ description: 'Roster deletion state - considered active unless set to deleted' })
      .exactOptional(),
    segmentedMembershipCounts: AppsDynamiteSharedSegmentedMembershipCountsSchema.meta({
      description:
        'Roster membership count. May contain counts based on member type and membership state.',
    }).exactOptional(),
  })
  .meta({ description: 'Roster profile information.' })

export type Roster = z.infer<typeof RosterSchema>

export const MemberSchema = z.object({
  roster: RosterSchema.exactOptional(),
  user: UserSchema.exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const MembershipChangedMetadataSchema = z
  .object({
    affectedMemberProfiles: z.array(MemberSchema).exactOptional(),
    affectedMembers: z
      .array(MemberIdSchema)
      .meta({ description: 'List of users and rosters whose membership status changed.' })
      .exactOptional(),
    affectedMemberships: z.array(AffectedMembershipSchema).exactOptional(),
    initiator: UserIdSchema.meta({
      description: 'The user whose action triggered this system message.',
    }).exactOptional(),
    initiatorProfile: UserSchema.meta({
      description:
        'Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
    }).exactOptional(),
    initiatorType: z
      .enum(['INITIATOR_TYPE_UNSPECIFIED', 'INITIATOR_TYPE_END_USER', 'INITIATOR_TYPE_ADMIN'])
      .meta({ description: 'The type of the user who initiated this membership change.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation metadata to display system messages for membership changes. Next Tag: 8',
  })

export type MembershipChangedMetadata = z.infer<typeof MembershipChangedMetadataSchema>

export const ReadReceiptsSettingsUpdatedMetadataSchema = z.object({
  readReceiptsEnabled: z
    .boolean()
    .meta({ description: 'The new read receipts state.' })
    .exactOptional(),
})

export type ReadReceiptsSettingsUpdatedMetadata = z.infer<
  typeof ReadReceiptsSettingsUpdatedMetadataSchema
>

export const RequiredMessageFeaturesMetadataSchema = z
  .object({
    requiredFeatures: z
      .array(
        z.enum([
          'REQUIRED_FEATURE_UNSPECIFIED',
          'REQUIRED_FEATURE_MESSAGE_QUOTING',
          'REQUIRED_FEATURE_TOMBSTONES_IN_DMS_AND_UFRS',
          'REQUIRED_FEATURE_CUSTOM_HYPERLINK',
          'REQUIRED_FEATURE_SMART_CHIP',
        ]),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of capabilities that are used in this message.' })

export type RequiredMessageFeaturesMetadata = z.infer<typeof RequiredMessageFeaturesMetadataSchema>

export const AppsDynamiteSharedGroupDetailsSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A simple text that describes the purpose of a single Group, the general theme of the topics to be posted and/or the denominator of the Group participants.',
      })
      .exactOptional(),
    guidelines: z
      .string()
      .meta({
        description:
          'A simple text describing the rules and expectations from members when participating in conversation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NEXT TAG: 3 A GroupDetails proto will store the information pertaining to single Group.',
  })

export type AppsDynamiteSharedGroupDetails = z.infer<typeof AppsDynamiteSharedGroupDetailsSchema>

export const GroupDetailsUpdatedMetadataSchema = z.object({
  newGroupDetails: AppsDynamiteSharedGroupDetailsSchema.exactOptional(),
  prevGroupDetails: AppsDynamiteSharedGroupDetailsSchema.exactOptional(),
})

export type GroupDetailsUpdatedMetadata = z.infer<typeof GroupDetailsUpdatedMetadataSchema>

export const RoomRenameMetadataSchema = z.object({
  newName: z.string().exactOptional(),
  prevName: z.string().meta({ description: 'NEXT_TAG: 3' }).exactOptional(),
})

export type RoomRenameMetadata = z.infer<typeof RoomRenameMetadataSchema>

export const AppsDynamiteSharedGroupVisibilitySchema = z.object({
  state: z.enum(['UNKNOWN', 'PRIVATE', 'PUBLIC']).exactOptional(),
})

export type AppsDynamiteSharedGroupVisibility = z.infer<
  typeof AppsDynamiteSharedGroupVisibilitySchema
>

export const RoomUpdatedMetadataSchema = z.object({
  groupDetailsMetadata: GroupDetailsUpdatedMetadataSchema.exactOptional(),
  groupLinkSharingEnabled: z.boolean().exactOptional(),
  initiator: UserSchema.meta({
    description:
      'The user who initiated this room update. Complete member profiles, when ListTopicsRequest FetchOptions.USER is set. Otherwise, only the id will be filled in.',
  }).exactOptional(),
  initiatorType: z
    .enum(['INITIATOR_TYPE_UNSPECIFIED', 'INITIATOR_TYPE_END_USER', 'INITIATOR_TYPE_ADMIN'])
    .meta({ description: 'The type of the user who initiated this room update.' })
    .exactOptional(),
  name: z.string().meta({ description: 'What was updated in the room.' }).exactOptional(),
  renameMetadata: RoomRenameMetadataSchema.exactOptional(),
  visibility: AppsDynamiteSharedGroupVisibilitySchema.meta({
    description: 'DEPRECATED: See GroupVisibility proto definition.',
  }).exactOptional(),
})

export type RoomUpdatedMetadata = z.infer<typeof RoomUpdatedMetadataSchema>

export const SlashCommandMetadataSchema = z
  .object({
    argumentsHint: z
      .string()
      .meta({ description: 'Hint string for the arguments expected by the slash command.' })
      .exactOptional(),
    commandId: z.string().meta({ description: 'Unique id for the slash command.' }).exactOptional(),
    commandName: z.string().meta({ description: 'Name of the slash command.' }).exactOptional(),
    id: UserIdSchema.meta({
      description: 'ID of the bot which owns the slash command.',
    }).exactOptional(),
    triggersDialog: z
      .boolean()
      .meta({ description: 'Whether or not this slash command should trigger a dialog.' })
      .exactOptional(),
    type: z.enum(['TYPE_UNSPECIFIED', 'ADD', 'INVOKE', 'FAILED_TO_ADD']).exactOptional(),
  })
  .meta({ description: 'Annotation metadata for slash commands (/).' })

export type SlashCommandMetadata = z.infer<typeof SlashCommandMetadataSchema>

export const UrlMetadataSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: "Domain for this url. If it's an IP address the address is returned." })
      .exactOptional(),
    gwsUrl: SafeUrlProtoSchema.meta({ description: 'The signed GWS URL.' }).exactOptional(),
    gwsUrlExpirationTimestamp: z
      .string()
      .meta({ description: 'The expiration timestamp for GWS URL, only set when gws_url is set.' })
      .exactOptional(),
    imageHeight: z
      .string()
      .meta({
        description:
          'Dimensions of the image: height. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'Representative image of the website.' })
      .exactOptional(),
    imageWidth: z
      .string()
      .meta({
        description:
          'Dimensions of the image: width. This field is string to match with page render service response. Deprecated. Use int_image_height instead.',
      })
      .exactOptional(),
    intImageHeight: z
      .int32()
      .meta({ description: 'Dimensions of the image: height.' })
      .exactOptional(),
    intImageWidth: z
      .int32()
      .meta({ description: 'Dimensions of the image: width.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          "Mime type of the content (Currently mapped from Page Render Service ItemType) Note that this is not necessarily the mime type of the http resource. For example a text/html from youtube or vimeo may actually be classified as a video type. Then we shall mark it as video/* since we don't know exactly what type of video it is.",
      })
      .exactOptional(),
    redirectUrl: SafeUrlProtoSchema.meta({
      description: 'The stable redirect URL pointing to frontend server.',
    }).exactOptional(),
    shouldNotRender: z
      .boolean()
      .meta({
        description:
          'If the UrlMetadata is missing data for rendering a chip. Deprecated. Use Annotation.ChipRenderType instead.',
      })
      .exactOptional(),
    snippet: z
      .string()
      .meta({ description: 'Snippet/small description of the weblink.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the Weblink.' }).exactOptional(),
    url: SafeUrlProtoSchema.meta({ description: 'The original URL.' }).exactOptional(),
    urlSource: z
      .enum([
        'URL_SOURCE_UNKNOWN',
        'SERVER_SUPPLIED_POLICY_VIOLATION',
        'AUTO_DETECTED_PLAIN_TEXT',
        'RICH_TEXT',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      "Annotation metadata for a Weblink. In case of pasted link it can qualify to be other types in addition to being a URL - like DRIVE_DOC/DRIVE_SHEET and so on. The URL metadata will also be present and it's up to the client to decide which metadata to render it with. These fields are filled in using page render service.",
  })

export type UrlMetadata = z.infer<typeof UrlMetadataSchema>

export const InviteeInfoSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email as typed by the user when invited to Room or DM. This value will be canonicalized and hashed before retained in storage.',
      })
      .exactOptional(),
    userId: UserIdSchema.meta({ description: 'Unique, immutable ID of the User.' }).exactOptional(),
  })
  .meta({
    description: 'Invitee information from a Dynamite invitation. See go/dynamite-invitee-mgmt.',
  })

export type InviteeInfo = z.infer<typeof InviteeInfoSchema>

export const UserMentionMetadataSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Display name of the mentioned user. This field should remain empty when clients resolve a UserMention annotation. It will be filled in when a UserMention is generated by the Integration Server.',
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description:
          'Gender of the mentioned user. One of "female", "male" or "other". Used for choosing accurate translations for strings that contain the UserMention, when these need to be constructed (e.g. task assignment update message). This field should remain empty when clients resolve a UserMention. It will be filled in when a UserMention is generated by the Integration Server.',
      })
      .exactOptional(),
    id: UserIdSchema.meta({
      description:
        'To be deprecated. Use invitee_info field instead. ID of the User mentioned. This field should remain empty when type == MENTION_ALL.',
    }).exactOptional(),
    inviteeInfo: InviteeInfoSchema.meta({
      description:
        'Invitee UserId and email used when mentioned. This field should remain empty when type == MENTION_ALL. Invitee_info.email is only used when a user is @-mentioned with an email address, and it will be empty when clients get messages from Backend.',
    }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'INVITE', 'UNINVITE', 'MENTION', 'MENTION_ALL', 'FAILED_TO_ADD'])
      .exactOptional(),
    userMentionError: z
      .enum(['USER_MENTION_ERROR_UNSPECIFIED', 'MEMBERSHIP_LIMIT_EXCEEDED'])
      .meta({
        description:
          'Specific reason for the user mention failing, for fine-grained processing by clients (i.e. specific error message for space limit exceeded case) IMPORTANT: Set this only for FAILED_TO_ADD case.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation metadata for user mentions (+/@/-).' })

export type UserMentionMetadata = z.infer<typeof UserMentionMetadataSchema>

export const BroadcastAccessSchema = z
  .object({
    accessPolicy: z
      .enum(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC'])
      .meta({ description: "The policy that controls the broadcast's viewer access." })
      .exactOptional(),
    viewUrl: z
      .string()
      .meta({
        description:
          'A URL that can be used to access the broadcast of the meeting. This field will be empty if broadcast is not enabled. It will be populated by the backend. Clients cannot modify the value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Broadcast access information of a meeting space.' })

export type BroadcastAccess = z.infer<typeof BroadcastAccessSchema>

export const UserDisplayInfoSchema = z
  .object({
    avatarUrl: z.string().meta({ description: 'The avatar to show for this user' }).exactOptional(),
    displayName: z.string().meta({ description: 'The name to show for this user' }).exactOptional(),
  })
  .meta({ description: 'Resource for displaying user info' })

export type UserDisplayInfo = z.infer<typeof UserDisplayInfoSchema>

export const WhiteboardInfoSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The Cosmo Id of the whiteboard document (Jam).' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the whiteboard document.' }).exactOptional(),
    uri: z.string().meta({ description: 'The uri for whiteboard document.' }).exactOptional(),
  })
  .meta({
    description:
      'Information on a whiteboard attached to an active conference. A whiteboard is a Jam document.',
  })

export type WhiteboardInfo = z.infer<typeof WhiteboardInfoSchema>

export const DocumentInfoSchema = z
  .object({
    whiteboardInfo: WhiteboardInfoSchema.meta({
      description: 'A whiteboard document.',
    }).exactOptional(),
  })
  .meta({ description: 'Information on a document attached to an active conference.' })

export type DocumentInfo = z.infer<typeof DocumentInfoSchema>

export const ReactionInfoSchema = z
  .object({
    emoji: z
      .string()
      .meta({ description: 'Unicode string representing a single emoji.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an emoji reaction.' })

export type ReactionInfo = z.infer<typeof ReactionInfoSchema>

export const BroadcastStatsSchema = z
  .object({
    estimatedViewerCount: z
      .string()
      .meta({ description: 'Estimated concurrent viewer count.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics of the broadcast session.' })

export type BroadcastStats = z.infer<typeof BroadcastStatsSchema>

export const LanguageConfigSchema = z
  .object({
    spokenLanguages: z
      .array(z.string())
      .meta({ description: 'The spoken language(s) in BCP47 language code.' })
      .exactOptional(),
  })
  .meta({ description: 'The language configuration for the session.' })

export type LanguageConfig = z.infer<typeof LanguageConfigSchema>

export const SessionStateInfoSchema = z
  .object({
    ackInfo: AckInfoSchema.meta({
      description: 'Output only. The ack info of the session.',
      readOnly: true,
    }).exactOptional(),
    languageConfig: LanguageConfigSchema.meta({
      description:
        "Immutable. The language configuration used by this session. When empty, captions will be disabled. It's a required field for transcription sessions.",
    }).exactOptional(),
    lastActorDeviceId: z
      .string()
      .meta({
        description:
          'Output only. The device id of the actor is set if the current state is a result of a user action, is empty otherwise.',
        readOnly: true,
      })
      .exactOptional(),
    maxEndTime: z
      .string()
      .meta({
        description:
          'Output only. The max end time of the session, at this time the session will be force stopped/terminated. Clients are expected to use this timestamp to warn users about the force stop.',
        readOnly: true,
      })
      .exactOptional(),
    sessionState: z
      .enum(['SESSION_STATE_UNSPECIFIED', 'STARTING', 'ACTIVE', 'STOPPED'])
      .meta({ description: 'State of the session.' })
      .exactOptional(),
    sessionStopReason: z
      .enum([
        'SESSION_STOP_REASON_UNSPECIFIED',
        'USER_ACTION',
        'STOPPED_INITIALIZATION_FAILED',
        'STOPPED_TOO_LONG',
        'STOPPED_ALL_DEVICES_LEFT',
        'STOPPED_INTERNAL_FAILURES',
        'STOPPED_YOU_TUBE_LIVE_EVENT_ENDED',
      ])
      .meta({
        description: 'Output only. The reason the session was transitioned to STOPPED state.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the state of a (recording, broadcast, transcription...) session in a conference.',
  })

export type SessionStateInfo = z.infer<typeof SessionStateInfoSchema>

export const BroadcastSessionInfoSchema = z
  .object({
    broadcastSessionId: z
      .string()
      .meta({ description: 'A unique server-generated ID for the broadcast session.' })
      .exactOptional(),
    broadcastStats: BroadcastStatsSchema.meta({
      description: "Output only. Current broadcast session's statistics.",
      readOnly: true,
    }).exactOptional(),
    ingestionId: z
      .string()
      .meta({ description: 'Input only. Deprecated field, should not be used.' })
      .exactOptional(),
    sessionStateInfo: SessionStateInfoSchema.meta({
      description: "Broadcast session's state information.",
    }).exactOptional(),
  })
  .meta({ description: 'Information about a broadcast session.' })

export type BroadcastSessionInfo = z.infer<typeof BroadcastSessionInfoSchema>

export const CoActivitySchema = z
  .object({
    activityTitle: z
      .string()
      .meta({
        description:
          'The title of the activity in this co-activity session. For example, this might be the title of the video being co-watched, or the name of the round of a game being co-played.',
      })
      .exactOptional(),
    coActivityApp: z
      .enum([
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
      ])
      .meta({ description: 'Identifies the app handling this co-activity.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a co-activity session.' })

export type CoActivity = z.infer<typeof CoActivitySchema>

export const CollaborationSchema = z
  .object({
    attachmentId: z
      .string()
      .meta({ description: 'The attachment being collaborated on.' })
      .exactOptional(),
    initiator: UserDisplayInfoSchema.meta({
      description: 'Display info of the user who initiated the collaboration session.',
    }).exactOptional(),
    uri: z
      .string()
      .meta({ description: 'The uri of the artifact being collaborated on.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a collaboration session.' })

export type Collaboration = z.infer<typeof CollaborationSchema>

export const CseInfoSchema = z
  .object({
    cseDomain: z
      .string()
      .meta({
        description:
          'CSE domain name claimed by the meeting owner\'s company. This field is expected to be used for display purposes only, i.e., "Extra encryption added by $cse_domain". It can differ from the `cse_domain` as defined elsewhere on the User, in the case of cross-domain meetings.',
      })
      .exactOptional(),
    wrappedKey: z
      .string()
      .meta({ description: 'The wrapped CSE key used by this conference.' })
      .exactOptional(),
  })
  .meta({ description: 'Information needed for Client-side Encryption.' })

export type CseInfo = z.infer<typeof CseInfoSchema>

export const PaygateInfoSchema = z
  .object({
    callEndingSoonWarningTime: z
      .string()
      .meta({ description: 'Time when client should show message that the call is ending soon.' })
      .exactOptional(),
    callEndingTime: z
      .string()
      .meta({
        description:
          'Time when the call will end if the user does not upgrade (after in-call upgrade support check has been implemented).',
      })
      .exactOptional(),
    showUpgradePromos: z
      .boolean()
      .meta({
        description:
          'This boolean is used by clients to decide whether the user should be shown promos to upgrade.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information provided to clients so that they can show upgrade promos and warnings on call ending early (for non-paying users).',
  })

export type PaygateInfo = z.infer<typeof PaygateInfoSchema>

export const PresenterSchema = z
  .object({
    byDeviceId: z
      .string()
      .meta({
        description:
          'The device resource name of the device which requested the current presenter to be set. This field can not be modified by clients.',
      })
      .exactOptional(),
    copresenterDeviceIds: z
      .array(z.string())
      .meta({
        description:
          'The device resource names of other devices which can control the current presentation.',
      })
      .exactOptional(),
    presenterDeviceId: z
      .string()
      .meta({ description: 'The device resource name of the currently presenting device.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Presenter contains information about which device is currently presenting as well as which device requested the presenter to be set.',
  })

export type Presenter = z.infer<typeof PresenterSchema>

export const RecordingEventSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          'The initiator of the latest event of the recording. It will be set for all user events (`type` is 100-199) and unset for all server events (`type` is 200-299).',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of event.' })
      .exactOptional(),
  })
  .meta({
    description: 'A recording event is something that happens to the recording in a conference.',
  })

export type RecordingEvent = z.infer<typeof RecordingEventSchema>

export const RecordingInfoSchema = z
  .object({
    latestRecordingEvent: RecordingEventSchema.meta({
      description:
        'The latest recording event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set if there is or was an active recording, which means there can be latest event when recording is INACTIVE.',
    }).exactOptional(),
    ownerDisplayName: z
      .string()
      .meta({
        description:
          'The display name of the owner of the recording output. Email notifications about uploaded recordings will also be sent to this owner.',
      })
      .exactOptional(),
    producerDeviceId: z
      .string()
      .meta({
        description:
          'The device resource name of the producer device for the currently active recording. Note that, after the producer drops/leaves the conference, this field will be cleaned up by the server after a delay.',
      })
      .exactOptional(),
    recordingApplicationType: z
      .enum(['RECORDING_APPLICATION_TYPE_UNSPECIFIED', 'RECORDING', 'GLIVE_STREAM', 'BROADCAST'])
      .meta({
        description:
          'The application type of the current active recording. `RECORDING_APPLICATION_TYPE_UNSPECIFIED` if `recording_status` is inactive.',
      })
      .exactOptional(),
    recordingId: z
      .string()
      .meta({
        description:
          'An identifier for the current recording, if any. This is returned whenever recording_status is either `RECORDING_STARTING` or `RECORDING_STARTED`.',
      })
      .exactOptional(),
    recordingStatus: z
      .enum([
        'RECORDING_UNSPECIFIED',
        'RECORDING_INACTIVE',
        'RECORDING_STARTING',
        'RECORDING_STARTED',
      ])
      .meta({
        description:
          'The current status of the recording. This can be used by clients to show a recording dot or similar to indicated to the user that a recording is taking place.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message is deprecated, please use RecordingSessionInfo instead. Information about recording in the current conference.',
  })

export type RecordingInfo = z.infer<typeof RecordingInfoSchema>

export const RecordingSessionInfoSchema = z
  .object({
    ownerEmail: z
      .string()
      .meta({ description: 'Input only. Deprecated field, should not be used.' })
      .exactOptional(),
    recordingSessionId: z
      .string()
      .meta({ description: 'A unique server-generated ID for the recording session.' })
      .exactOptional(),
    sessionStateInfo: SessionStateInfoSchema.meta({
      description: "Recording session's state information.",
    }).exactOptional(),
  })
  .meta({ description: 'Information about a recording session.' })

export type RecordingSessionInfo = z.infer<typeof RecordingSessionInfoSchema>

export const CallSettingsSchema = z
  .object({
    accessLock: z
      .boolean()
      .meta({ description: 'Indicates whether the access lock is currently on or off.' })
      .exactOptional(),
    accessType: z
      .enum([
        'ACCESS_TYPE_UNSPECIFIED',
        'ACCESS_TYPE_OPEN',
        'ACCESS_TYPE_TRUSTED',
        'ACCESS_TYPE_RESTRICTED',
        'ACCESS_TYPE_CLOSED',
      ])
      .meta({ description: 'The current access type of the conference.' })
      .exactOptional(),
    allowJoiningBeforeHost: z
      .boolean()
      .meta({
        description: 'Whether users can join this conference before a host (Host or Cohost).',
      })
      .exactOptional(),
    attendanceReportEnabled: z
      .boolean()
      .meta({
        description: 'Indicates whether the attendance report is currently enabled or disabled.',
      })
      .exactOptional(),
    audioLock: z
      .boolean()
      .meta({ description: 'Indicates whether the audio lock is currently on or off.' })
      .exactOptional(),
    chatLock: z
      .boolean()
      .meta({ description: 'Indicates whether the chat lock is currently on or off.' })
      .exactOptional(),
    cseEnabled: z
      .boolean()
      .meta({ description: 'Whether Client-side Encryption is enabled for this conference.' })
      .exactOptional(),
    moderationEnabled: z
      .boolean()
      .meta({ description: 'Indicates whether moderation is currently on or off.' })
      .exactOptional(),
    presentLock: z
      .boolean()
      .meta({ description: 'Indicates whether the present lock is currently on or off.' })
      .exactOptional(),
    reactionsLock: z
      .boolean()
      .meta({ description: 'Indicates whether the reactions lock is currently on or off.' })
      .exactOptional(),
    videoLock: z
      .boolean()
      .meta({ description: 'Indicates whether the video lock is currently on or off.' })
      .exactOptional(),
  })
  .meta({ description: 'Effective settings of the ongoing conference.' })

export type CallSettings = z.infer<typeof CallSettingsSchema>

export const SessionEventSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          'The initiator of the latest event of the streaming session. It will be set for all user events (`type` is 100-199) and unset for all server events(`type` is 200-299).',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of event.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A session event is something that happens to the streaming session in a conference.',
  })

export type SessionEvent = z.infer<typeof SessionEventSchema>

export const StreamViewerStatsSchema = z
  .object({
    estimatedViewerCount: z
      .string()
      .meta({ description: 'The estimate of the current viewer count.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about viewers of the stream.' })

export type StreamViewerStats = z.infer<typeof StreamViewerStatsSchema>

export const StreamingSessionInfoSchema = z
  .object({
    applicationType: z
      .enum(['RECORDING_APPLICATION_TYPE_UNSPECIFIED', 'RECORDING', 'GLIVE_STREAM', 'BROADCAST'])
      .meta({ description: 'The application type of the current streaming session.' })
      .exactOptional(),
    latestSessionEvent: SessionEventSchema.meta({
      description:
        'The latest streaming session event. This can be used by clients to help explain what is going on, why recording stopped, etc. This will always be set to a valid event and consistent with the status. It can be set when current session is inactive to indicate latest event that makes current session to become inactive.',
    }).exactOptional(),
    ownerDisplayName: z
      .string()
      .meta({
        description:
          "The display name of the owner of the recording output. It's only set when there will be uploaded recordings. Currently, it's only set when application type is RECORDING or GLIVE_STREAM.",
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description:
          'This is the REST name and unique identifier of this streaming session and has the form `spaces//recordings/` This is returned whenever status is either `STARTING` or `STARTED`.',
      })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'INACTIVE', 'STARTING', 'LIVE'])
      .meta({
        description:
          'The current status of this streaming session. This can be used by clients to show session status indicator and/or notification.',
      })
      .exactOptional(),
    trainingEnabled: z
      .boolean()
      .meta({
        description: 'When true, this recording may be used for training new transcription models.',
      })
      .exactOptional(),
    viewerAccessPolicy: z
      .enum(['BROADCASTING_ACCESS_POLICY_UNSPECIFIED', 'ORGANIZATION', 'PUBLIC'])
      .meta({
        description:
          'The policy that controls who can view the broadcast. This setting applies for broadcast session.',
      })
      .exactOptional(),
    viewerStats: StreamViewerStatsSchema.meta({
      description:
        'Contains information about viewers of the livestream. It is only set when application type is BROADCAST.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a streaming session in conference.' })

export type StreamingSessionInfo = z.infer<typeof StreamingSessionInfoSchema>

export const TranscriptionSessionInfoSchema = z
  .object({
    sessionStateInfo: SessionStateInfoSchema.meta({
      description: "Transcription session's state information.",
    }).exactOptional(),
    transcriptionSessionId: z
      .string()
      .meta({ description: 'A unique server-generated ID for the transcription session.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about a transcription session.' })

export type TranscriptionSessionInfo = z.infer<typeof TranscriptionSessionInfoSchema>

export const YouTubeBroadcastStatsSchema = z
  .object({
    estimatedViewerCount: z
      .string()
      .meta({ description: 'Estimated concurrent viewer count.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics of the YouTube broadcast session.' })

export type YouTubeBroadcastStats = z.infer<typeof YouTubeBroadcastStatsSchema>

export const YouTubeLiveBroadcastEventSchema = z
  .object({
    brandAccountGaiaId: z
      .string()
      .meta({
        description:
          'Input only. If the channel_id is for a YouTube Channel owned by a Brand Account, client is required to populate this field with the obfuscated gaia id of the Brand account when starting the broadcast.',
      })
      .exactOptional(),
    broadcastId: z
      .string()
      .meta({
        description:
          'Input only. The broadcast id, used to control the lifecycle of the event on YouTube',
      })
      .exactOptional(),
    channelId: z
      .string()
      .meta({ description: 'YouTube Channel associated with the broadcast.' })
      .exactOptional(),
    viewUrl: z
      .string()
      .meta({
        description:
          'Output only. A URL that can be used to watch the meeting broadcast. Will be populated by the backend.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the broadcast to YouTube.' })

export type YouTubeLiveBroadcastEvent = z.infer<typeof YouTubeLiveBroadcastEventSchema>

export const YouTubeBroadcastSessionInfoSchema = z
  .object({
    broadcastStats: YouTubeBroadcastStatsSchema.meta({
      description: "Current broadcast session's statistics.",
    }).exactOptional(),
    sessionStateInfo: SessionStateInfoSchema.meta({
      description: "YouTube broadcast session's state information.",
    }).exactOptional(),
    youTubeBroadcastSessionId: z
      .string()
      .meta({ description: 'A unique server-generated ID for the broadcast session.' })
      .exactOptional(),
    youTubeLiveBroadcastEvent: YouTubeLiveBroadcastEventSchema.meta({
      description: 'The YouTube Live broadcast event that is being streamed to.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a YouTube broadcast session.' })

export type YouTubeBroadcastSessionInfo = z.infer<typeof YouTubeBroadcastSessionInfoSchema>

export const CallInfoSchema = z
  .object({
    abuseReportingConfig: AbuseReportingConfigSchema.meta({
      description: 'Abuse reporting configuration for the ongoing conference.',
    }).exactOptional(),
    artifactOwner: UserDisplayInfoSchema.meta({
      description:
        'Output only. Display name of the owner of artifacts generated in this conference. The expected use of this in clients is to present info like "This recording will be sent to John Doe\'s Drive". This field can be empty if preferred display name determination fails for any reason.',
      readOnly: true,
    }).exactOptional(),
    attachedDocuments: z
      .array(DocumentInfoSchema)
      .meta({
        description: 'Output only. Documents attached to an ongoing conference.',
        readOnly: true,
      })
      .exactOptional(),
    availableAccessTypes: z
      .array(
        z.enum([
          'ACCESS_TYPE_UNSPECIFIED',
          'ACCESS_TYPE_OPEN',
          'ACCESS_TYPE_TRUSTED',
          'ACCESS_TYPE_RESTRICTED',
          'ACCESS_TYPE_CLOSED',
        ]),
      )
      .meta({ description: 'List of available access types of the conference.' })
      .exactOptional(),
    availableReactions: z
      .array(ReactionInfoSchema)
      .meta({
        description:
          'Output only. The set of reactions that clients are allowed to send and can expect to receive. Note that a device in the conference should have the MAY_SEND_REACTIONS privilege to be able to send reactions.',
        readOnly: true,
      })
      .exactOptional(),
    broadcastSessionInfo: BroadcastSessionInfoSchema.meta({
      description: 'Information about active broadcast session in the ongoing conference.',
    }).exactOptional(),
    calendarEventId: z
      .string()
      .meta({
        description:
          'Output only. The calendar event ID of a Google Calendar event that the meeting space is associated with. If the meeting space is not associated with an event in Google Calendar, this field is empty. For recurring events, it refers to the recurring instance associated with the current call, as determined by the server.',
        readOnly: true,
      })
      .exactOptional(),
    coActivity: CoActivitySchema.meta({
      description:
        'The current co-activity session, or unset if there is none in progress. A co-activity session can be initiated by devices in JOINED state . Initiator of the co-activity is expected to populate this field to start the session. Once clients detect that the co-activity has finished, any JOINED device can clear this field to end the co-activity session. In the case of switching activities, the initiator of the new activity merely needs to override this with the new co-activity data, and all connected clients are expected to handle the transition gracefully.',
    }).exactOptional(),
    collaboration: CollaborationSchema.meta({
      description:
        'The current collaboration session, or unset if no collaboration is in progress.',
    }).exactOptional(),
    cseInfo: CseInfoSchema.meta({
      description: 'CSE information for the ongoing conference.',
    }).exactOptional(),
    maxJoinedDevices: z
      .int32()
      .meta({
        description:
          'Output only. The maximum number of devices that may be in the joined state simultaneously in this conference. This can be used by clients to guess whether it will be possible to join, but the only way to know is to try to join. It can also be used to inform users about the limit that is in effect. This limit is normally set when the conference is created and not changed during the lifetime of the conference. But there are some cases where it may change, so clients should be aware that the information may be stale.',
        readOnly: true,
      })
      .exactOptional(),
    organizationName: z
      .string()
      .meta({
        description:
          'Output only. The name or description of the organization or domain that the organizer belongs to. The expected use of this in clients is to present messages like "John Doe (outside of Google.com) is trying to join this call", where "Google.com" is the organization name. The field will be empty if the organization name could not be determined, possibly because of a backend error.',
        readOnly: true,
      })
      .exactOptional(),
    paygateInfo: PaygateInfoSchema.meta({
      description: 'Paygate information to clients.',
    }).exactOptional(),
    presenter: PresenterSchema.meta({
      description:
        'The current presenter in the call, or unset if there is no current presenter. Clients can set this to change the presenter.',
    }).exactOptional(),
    recordingInfo: RecordingInfoSchema.meta({
      description:
        'Deprecated, use RecordingSessionInfo instead. Info about recording for this conference. This will always be set in server responses, with a valid recording status. This is superseded by streaming_sessions field, which contains the same information about this recording as well as additional information about other application type at the same time. This will be deprecated and removed at some point.',
    }).exactOptional(),
    recordingSessionInfo: RecordingSessionInfoSchema.meta({
      description: 'Information about active recording session in the ongoing conference.',
    }).exactOptional(),
    settings: CallSettingsSchema.meta({
      description: 'Settings of the ongoing conference.',
    }).exactOptional(),
    streamingSessions: z
      .array(StreamingSessionInfoSchema)
      .meta({
        description:
          "Output only. Info about streaming sessions (recording or broadcast) for this conference. This should contain all active sessions. Currently, it's guaranteed to have at most one recording and at most one broadcast (at most two sessions in total). For each application type (recording or broadcast), latest inactive session is included if there's no active one.",
        readOnly: true,
      })
      .exactOptional(),
    transcriptionSessionInfo: TranscriptionSessionInfoSchema.meta({
      description: 'Information about active transcription session in the ongoing conference.',
    }).exactOptional(),
    viewerCount: z
      .int32()
      .meta({
        description:
          'The number of devices viewing the conference - MeetingDevices that are in VIEWER role and JOINED state in the conference.',
      })
      .exactOptional(),
    youTubeBroadcastSessionInfos: z
      .array(YouTubeBroadcastSessionInfoSchema)
      .meta({
        description:
          'Information about active YouTube broadcast sessions in the ongoing conference.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information regarding an ongoing conference (aka call) for a meeting space.',
  })

export type CallInfo = z.infer<typeof CallInfoSchema>

export const GatewayAccessSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether third-party gateway accesses are enabled for this meeting space. If enabled, the actual access code can be retrieved by calling the GetGatewayAccess RPC method.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Details on the third-party interoperability settings for the meeting space.',
  })

export type GatewayAccess = z.infer<typeof GatewayAccessSchema>

export const GatewaySipAccessSchema = z
  .object({
    sipAccessCode: z
      .string()
      .meta({
        description:
          'Permanent numeric code for manual entry on specially configured devices, currently the same as the PSTN "Universal pin".',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The SIP URI the conference can be reached through. The string is on one of the formats: "sip:@" "sips:@" where currently is the 13-digit universal pin (with the future option to support using a Meet meeting code as well), and is a valid address to be resolved using a DNS SRV lookup, or a dotted quad.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details how to join the conference via a SIP gateway.' })

export type GatewaySipAccess = z.infer<typeof GatewaySipAccessSchema>

export const PhoneAccessSchema = z
  .object({
    formattedPhoneNumber: z
      .string()
      .meta({
        description:
          "The phone number to dial for this meeting space in INTERNATIONAL format. Full phone number with a leading '+' character and whitespace separations.",
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP 47/LDML language code for the language associated with this phone access. To be parsed by the i18n LanguageCode utility. Examples: "es-419" for Latin American Spanish, "fr-CA" for Canadian French.',
      })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({
        description:
          "The phone number to dial for this meeting space in E.164 format. Full phone number with a leading '+' character.",
      })
      .exactOptional(),
    pin: z
      .string()
      .meta({
        description:
          'The PIN that users must enter after dialing the given number. The PIN consists of only decimal digits and the length may vary.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'The CLDR/ISO 3166 region code for the country associated with this phone access. To be parsed by the i18n RegionCode utility. Example: "SE" for Sweden.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Phone access contains information required to dial into a conference using a regional phone number and a PIN that is specific to that phone number.',
  })

export type PhoneAccess = z.infer<typeof PhoneAccessSchema>

export const SettingsSchema = z
  .object({
    accessLock: z
      .boolean()
      .meta({
        description:
          'The access lock of the meeting space that lets hosts control who can join the meeting.',
      })
      .exactOptional(),
    accessType: z
      .enum([
        'ACCESS_TYPE_UNSPECIFIED',
        'ACCESS_TYPE_OPEN',
        'ACCESS_TYPE_TRUSTED',
        'ACCESS_TYPE_RESTRICTED',
        'ACCESS_TYPE_CLOSED',
      ])
      .meta({ description: 'The access type of the meeting space.' })
      .exactOptional(),
    allowJoiningBeforeHost: z
      .boolean()
      .meta({
        description: 'Whether users can join before host in the conferences of this meeting space.',
      })
      .exactOptional(),
    attendanceReportEnabled: z
      .boolean()
      .meta({ description: 'Whether attendance report is enabled for the meeting space.' })
      .exactOptional(),
    chatLock: z
      .boolean()
      .meta({
        description:
          'The chat lock of the meeting space that lets owner control whether the participants can send chat messages.',
      })
      .exactOptional(),
    cohostArtifactSharingEnabled: z
      .boolean()
      .meta({ description: 'Whether meeting artifacts will be shared with cohosts.' })
      .exactOptional(),
    cseEnabled: z
      .boolean()
      .meta({ description: 'Whether Client-side Encryption is enabled for the meeting space.' })
      .exactOptional(),
    defaultAsViewer: z
      .boolean()
      .meta({ description: 'Whether the default role is viewer or not.' })
      .exactOptional(),
    moderationEnabled: z
      .boolean()
      .meta({ description: 'Indicates whether the meeting space is moderated.' })
      .exactOptional(),
    presentLock: z
      .boolean()
      .meta({
        description:
          'The present lock of the meeting space that lets owner control whether the participants can present their screen.',
      })
      .exactOptional(),
    reactionsLock: z
      .boolean()
      .meta({
        description:
          'The reactions lock of the meeting space that lets owner control whether the participants can send reactions.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings of a meeting space that can be edited by users with corresponding manage privilege. These settings are always populated in responses.',
  })

export type Settings = z.infer<typeof SettingsSchema>

export const UniversalPhoneAccessSchema = z
  .object({
    pin: z
      .string()
      .meta({
        description:
          'The PIN that users must enter after dialing a universal number. The pin consists of only decimal digits and the length may vary, though it generally is longer than a PhoneAccess.pin.',
      })
      .exactOptional(),
    pstnInfoUrl: z
      .string()
      .meta({
        description:
          'This field has the same contents as the MeetingSpace.more_join_url field, and is included for compatibility reasons. Clients should use the other field instead. This field is deprecated and will be removed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Universal phone access contains information required to dial into a conference using one of a static list of phone numbers and a universal PIN. The phone number list is distributed separately.',
  })

export type UniversalPhoneAccess = z.infer<typeof UniversalPhoneAccessSchema>

export const MeetingSpaceSchema = z
  .object({
    acceptedNumberClass: z
      .array(z.enum(['NUMBER_CLASS_UNSPECIFIED', 'LOW_COST', 'HIGH_COST', 'LEGACY']))
      .meta({
        description:
          'Which number classes are accepted by this meeting at the moment? When there is no ongoing conference, this field may change independent of the version number of the MeetingSpace. When a conference starts, this field will be locked to the value at that time, and then will be unlocked again at the end of the conference.',
      })
      .exactOptional(),
    broadcastAccess: BroadcastAccessSchema.meta({
      description: 'Broadcast access information for this meeting space.',
    }).exactOptional(),
    callInfo: CallInfoSchema.meta({
      description:
        'Information relevant to an ongoing conference. This field will be set in responses if the client requesting the meeting space has a device in one of the JOINED, HIDDEN, or MISSING_PREREQUISITES states. The field will also be set without a created device if the client requesting the meeting space is eligible to directly create a device in the JOINED state without knocking, eg a same-domain joiner. Can also only be updated by clients with a device in the JOINED state.',
    }).exactOptional(),
    gatewayAccess: GatewayAccessSchema.meta({
      description:
        'The interop gateway access information for the meeting space. A gateway access can be used when joining conferences from non-Google equipment through an interop gateway.',
    }).exactOptional(),
    gatewaySipAccess: z
      .array(GatewaySipAccessSchema)
      .meta({
        description: 'The SIP based access methods that can be used to join the conference.',
      })
      .exactOptional(),
    meetingAlias: z
      .string()
      .meta({
        description:
          'An optional alias for the meeting space. The alias can in some cases be resolved to the meeting space, similar to the meeting code. The limitation is that the user needs to be in the same meeting domain as the meeting space.',
      })
      .exactOptional(),
    meetingCode: z
      .string()
      .meta({
        description:
          'A meeting code is a globally unique code which points to a meeting space. Note: Meeting codes may be regenerated, which will cause old meeting codes to become invalid.',
      })
      .exactOptional(),
    meetingSpaceId: z
      .string()
      .meta({
        description:
          'A unique server-generated ID for the meeting space. This is the resource name of the meeting space resource and has the form `spaces/`, where is a sequence of characters in the [base64url set](https://tools.ietf.org/html/rfc4648#section-5), without any `=` characters.',
      })
      .exactOptional(),
    meetingUrl: z
      .string()
      .meta({ description: 'A URL to identify and access the meeting space. Output only.' })
      .exactOptional(),
    moreJoinUrl: z
      .string()
      .meta({
        description:
          'Output only. A URL that clients (e.g. Calendar) can use to show the web page with all join methods available for this meeting space. This link is also used in iOS universal links and Android intents, used for opening the "More ways to join" view in the Meet mobile apps. Example: https://tel.meet/mee-ting-cod?pin=1234567891011 Here, "pin" is the universal phone PIN. We include it explicitly to better support the offline case on the mobile. This is set when the meeting space has either a universal PIN or an interop PIN and clients who can show a "more ways to join" button should show it whenever this field is set.',
        readOnly: true,
      })
      .exactOptional(),
    phoneAccess: z
      .array(PhoneAccessSchema)
      .meta({
        description: 'All regional phone access methods for this meeting space. Can be empty.',
      })
      .exactOptional(),
    settings: SettingsSchema.meta({
      description: 'Settings of the meeting space.',
    }).exactOptional(),
    universalPhoneAccess: UniversalPhoneAccessSchema.meta({
      description: 'A universal phone access method for this meeting space. Can be unset.',
    }).exactOptional(),
  })
  .meta({
    description:
      ' A meeting space is a persistent object that is the context for one or more calls. The meeting space is what makes users find each other when they want to meet and to find shared resources. With two exceptions, all the fields in the meeting space resource are visible publicly to any client, even anonymous users. The exceptions are that * The call_info field is only visible to clients that have a device (as indicated by the meeting token) in the JOINED or HIDDEN state. * The meeting_alias field will only be set for users who are in the same domain as the meeting space. The meeting space resource (outside call_info) should only contain information necessary to join a call in the meeting space, and not any other metadata about the meeting space, such as what organization it belongs to or things related to ongoing calls.',
  })

export type MeetingSpace = z.infer<typeof MeetingSpaceSchema>

export const VideoCallMetadataSchema = z.object({
  meetingSpace: MeetingSpaceSchema.meta({ description: 'Thor meeting space.' }).exactOptional(),
  shouldNotRender: z
    .boolean()
    .meta({
      description:
        'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
    })
    .exactOptional(),
  wasCreatedInCurrentGroup: z
    .boolean()
    .meta({
      description: 'Whether this meeting space was created via Dynamite in this Dynamite group.',
    })
    .exactOptional(),
})

export type VideoCallMetadata = z.infer<typeof VideoCallMetadataSchema>

export const YoutubeMetadataSchema = z
  .object({
    id: z.string().meta({ description: 'YouTube resource ID of the artifact.' }).exactOptional(),
    shouldNotRender: z
      .boolean()
      .meta({
        description:
          'If this field is set to true, server should still contact external backends to get metadata for search but clients should not render this chip.',
      })
      .exactOptional(),
    startTime: z
      .int32()
      .meta({
        description:
          'YouTube query parameter for timestamp. YouTube specific flag that allows users to embed time token when sharing a link. This property contains parsed time token in seconds.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation metadata for YouTube artifact.' })

export type YoutubeMetadata = z.infer<typeof YoutubeMetadataSchema>

export const AnnotationSchema = z
  .object({
    babelPlaceholderMetadata: BabelPlaceholderMetadataSchema.exactOptional(),
    cardCapabilityMetadata: CardCapabilityMetadataSchema.meta({
      description:
        'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
    }).exactOptional(),
    chipRenderType: z
      .enum(['CHIP_RENDER_TYPE_UNSPECIFIED', 'RENDER', 'RENDER_IF_POSSIBLE', 'DO_NOT_RENDER'])
      .meta({
        description:
          'Whether the annotation should be rendered as a preview chip. If this is missing or unspecified, fallback to should_not_render on the metadata.',
      })
      .exactOptional(),
    componentSearchInfo: AppsDynamiteSharedMessageComponentSearchInfoSchema.meta({
      description:
        'Contains additional metadata that further enhances the annotation when it is returned as part of search response. For example, this can be used to define how the annotation matches the search. Information can be used to highlight in rendering search results. The following are the different annotation text fields that can be highlighted by this field: 1. DriveMetadata.title 2. UploadMetadata.content_name 3. GsuiteIntegrationMetadata.TasksMessageIntegrationRenderData.title 4. GsuiteIntegrationMetadata.CalendarEventAnnotationData.title',
    }).exactOptional(),
    consentedAppUnfurlMetadata: ConsentedAppUnfurlMetadataSchema.exactOptional(),
    customEmojiMetadata: CustomEmojiMetadataSchema.exactOptional(),
    dataLossPreventionMetadata: DataLossPreventionMetadataSchema.exactOptional(),
    driveMetadata: DriveMetadataSchema.meta({ description: 'Chip annotations' }).exactOptional(),
    formatMetadata: FormatMetadataSchema.exactOptional(),
    groupRetentionSettingsUpdated: GroupRetentionSettingsUpdatedMetaDataSchema.exactOptional(),
    gsuiteIntegrationMetadata: GsuiteIntegrationMetadataSchema.meta({
      description:
        'Metadata for 1P integrations like tasks, calendar. These are supported only through integration server as 1P integrations use the integration API (which in turn uses backend API with special permissions) to post messages. Clients should never set this. LINT.IfChange',
    }).exactOptional(),
    incomingWebhookChangedMetadata: IncomingWebhookChangedMetadataSchema.exactOptional(),
    inlineRenderFormat: z
      .enum(['INLINE_RENDER_FORMAT_UNSPECIFIED', 'SMART_CHIP'])
      .meta({
        description: 'The inline render format of this annotation. go/drive-smart-chips-chat-v2.',
      })
      .exactOptional(),
    integrationConfigUpdated: IntegrationConfigUpdatedMetadataSchema.meta({
      description:
        'LINT.ThenChange(//depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java)',
    }).exactOptional(),
    interactionData: InteractionDataSchema.meta({
      description: 'Additional interaction data for this annotation.',
    }).exactOptional(),
    length: z
      .int32()
      .meta({
        description:
          'Length of the text_body substring beginning from start_index the Annotation corresponds to.',
      })
      .exactOptional(),
    localId: z
      .string()
      .meta({
        description:
          "* A client-assigned ID for this annotation. This is helpful in matching the back-filled annotations to the original annotations on client side, without having to re-parse the message. There is no guarantee an annotation has a local_id, it's a purely client used and controlled field with no guarantee of uniqueness.",
      })
      .exactOptional(),
    membershipChanged: MembershipChangedMetadataSchema.meta({
      description: 'Metadata for system messages. Clients should never set this. LINT.IfChange',
    }).exactOptional(),
    readReceiptsSettingsMetadata: ReadReceiptsSettingsUpdatedMetadataSchema.exactOptional(),
    requiredMessageFeaturesMetadata: RequiredMessageFeaturesMetadataSchema.meta({
      description:
        'Metadata that defines all of the required features that must be rendered in the message. Clients can use this to see whether they support the entire message, or show a fallback chip otherwise. See go/message-quoting-client-to-server for details. LINT.ThenChange( //depot/google3/java/com/google/apps/dynamite/v1/allshared/parser/AnnotationSanitizer.java, //depot/google3/java/com/google/apps/dynamite/v1/backend/action/common/SystemMessageHelper.java, //depot/google3/java/com/google/caribou/eli/mediation/chat/AnnotationConverter.java )',
    }).exactOptional(),
    roomUpdated: RoomUpdatedMetadataSchema.exactOptional(),
    serverInvalidated: z
      .boolean()
      .meta({
        description:
          'Whether or not the annotation is invalidated by the server. Example of situations for invalidation include: when the URL is malformed, or when Drive item ID is rejected by Drive Service.',
      })
      .exactOptional(),
    slashCommandMetadata: SlashCommandMetadataSchema.exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'Start index (0-indexed) of the Message text the Annotation corresponds to, inclusive.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Type of the Annotation.' })
      .exactOptional(),
    uniqueId: z
      .string()
      .meta({
        description:
          '* A unique server-assigned ID for this annotation. This is helpful in matching annotation objects when fetched from service. All uploads should have a unique_id after the message they are attached to is successfully sent. Url annotations that originally were uploads (i.e. policy violations) will have a unique_id after the message they are attached to is successfully sent. No other url annotations should have a unique_id. All drive annotations should have a unique_id after the message they are attached to is successfully sent.',
      })
      .exactOptional(),
    uploadMetadata: UploadMetadataSchema.exactOptional(),
    urlMetadata: UrlMetadataSchema.exactOptional(),
    userMentionMetadata: UserMentionMetadataSchema.meta({
      description:
        'Metadata that clients can set for annotations. LINT.IfChange In-text annotations',
    }).exactOptional(),
    videoCallMetadata: VideoCallMetadataSchema.exactOptional(),
    youtubeMetadata: YoutubeMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      'NOTE WHEN ADDING NEW PROTO FIELDS: Be sure to add datapol annotations to new fields with potential PII, so they get scrubbed when logging protos for errors. NEXT TAG: 32',
  })

export type Annotation = z.infer<typeof AnnotationSchema>

export const AppsDynamiteSharedAppProfileSchema = z
  .object({
    avatarEmoji: z.string().meta({ description: 'Displayed user avatar emoji.' }).exactOptional(),
    avatarUrl: z.string().meta({ description: 'Displayed user avatar url.' }).exactOptional(),
    name: z.string().meta({ description: 'Displayed user name.' }).exactOptional(),
  })
  .meta({ description: 'Optional field for apps overriding display info' })

export type AppsDynamiteSharedAppProfile = z.infer<typeof AppsDynamiteSharedAppProfileSchema>

export const AppsDynamiteSharedEmojiSchema = z.object({
  customEmoji: AppsDynamiteSharedCustomEmojiSchema.meta({
    description: 'A custom emoji.',
  }).exactOptional(),
  unicode: z
    .string()
    .meta({ description: 'A basic emoji represented by a unicode string.' })
    .exactOptional(),
})

export type AppsDynamiteSharedEmoji = z.infer<typeof AppsDynamiteSharedEmojiSchema>

export const AppsDynamiteSharedAvatarInfoSchema = z.object({
  emoji: AppsDynamiteSharedEmojiSchema.exactOptional(),
})

export type AppsDynamiteSharedAvatarInfo = z.infer<typeof AppsDynamiteSharedAvatarInfoSchema>

export const AppsDynamiteSharedCardClickSuggestionSchema = z
  .object({
    actionId: z
      .string()
      .meta({
        description:
          'Identify the button/action that created the suggestion. A simple example would be a card button within the stream, or the id which can identify a specific suggestion.',
      })
      .exactOptional(),
    suggestionMessageId: MessageIdSchema.meta({
      description: 'The message_id for the message that was posted by the app/bot.',
    }).exactOptional(),
  })
  .meta({ description: 'Card click which identifies one suggestion provided by the app/bot.' })

export type AppsDynamiteSharedCardClickSuggestion = z.infer<
  typeof AppsDynamiteSharedCardClickSuggestionSchema
>

export const AppsDynamiteSharedContentReportTypeSchema = z
  .object({
    systemViolation: z
      .enum([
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
      ])
      .meta({
        description:
          'Required. Google-defined system violation, covering the most common violations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Denotes a type of content report a user can send.' })

export type AppsDynamiteSharedContentReportType = z.infer<
  typeof AppsDynamiteSharedContentReportTypeSchema
>

export const AppsDynamiteSharedTasksMessageIntegrationPayloadSchema = z
  .object({})
  .meta({
    description:
      'A payload containing Tasks metadata for rendering a live card. Currently not used by the Tasks integration.',
  })

export type AppsDynamiteSharedTasksMessageIntegrationPayload = z.infer<
  typeof AppsDynamiteSharedTasksMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedMessageIntegrationPayloadSchema = z
  .object({
    projectNumber: z
      .string()
      .meta({ description: 'Pantheon project number used to identify the calling app.' })
      .exactOptional(),
    tasksMessageIntegrationPayload:
      AppsDynamiteSharedTasksMessageIntegrationPayloadSchema.exactOptional(),
    type: z
      .enum(['PAYLOAD_TYPE_UNSPECIFIED', 'TASKS'])
      .meta({
        description:
          "An enum indicating which 1P application's payload this is. This field is required to add 1P payload.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'The payload(restricted to 1P applications) to be stored with a specific message.',
  })

export type AppsDynamiteSharedMessageIntegrationPayload = z.infer<
  typeof AppsDynamiteSharedMessageIntegrationPayloadSchema
>

export const AppsDynamiteSharedOriginAppSuggestionSchema = z
  .object({
    appId: AppIdSchema.exactOptional(),
    cardClickSuggestion: AppsDynamiteSharedCardClickSuggestionSchema.exactOptional(),
  })
  .meta({ description: 'Stores the suggestion provided by apps/bots.' })

export type AppsDynamiteSharedOriginAppSuggestion = z.infer<
  typeof AppsDynamiteSharedOriginAppSuggestionSchema
>

export const AppsDynamiteSharedReactionSchema = z.object({
  count: z
    .int32()
    .meta({ description: 'The total number of users who have reacted.' })
    .exactOptional(),
  createTimestamp: z
    .string()
    .meta({ description: 'When the first emoji of this type was added.' })
    .exactOptional(),
  currentUserParticipated: z
    .boolean()
    .meta({
      description:
        'Whether the current user reacted using this emoji. Note: Unlike most properties of messages, this is different per-user.',
    })
    .exactOptional(),
  emoji: AppsDynamiteSharedEmojiSchema.exactOptional(),
})

export type AppsDynamiteSharedReaction = z.infer<typeof AppsDynamiteSharedReactionSchema>

export const AppsDynamiteSharedSpaceInfoSchema = z
  .object({
    avatarInfo: AppsDynamiteSharedAvatarInfoSchema.exactOptional(),
    avatarUrl: z.string().exactOptional(),
    description: z.string().exactOptional(),
    groupId: GroupIdSchema.exactOptional(),
    inviterEmail: z
      .string()
      .meta({
        description:
          'The email address of the user that invited the calling user to the room, if available. This field will only be populated for direct invites, it will be empty if the user was indirectly invited to the group.',
      })
      .exactOptional(),
    isExternal: z
      .boolean()
      .meta({ description: 'Whether this is a space that enables guest access' })
      .exactOptional(),
    name: z.string().exactOptional(),
    numMembers: z
      .int32()
      .meta({
        description:
          'Deprecated. Use segmented_membership_counts instead which also includes other counts such as rosters.',
      })
      .exactOptional(),
    segmentedMembershipCounts: AppsDynamiteSharedSegmentedMembershipCountsSchema.meta({
      description: 'Member counts object with types of members and their respective counts.',
    }).exactOptional(),
    userMembershipState: z
      .enum([
        'MEMBER_UNKNOWN',
        'MEMBER_INVITED',
        'MEMBER_JOINED',
        'MEMBER_NOT_A_MEMBER',
        'MEMBER_FAILED',
      ])
      .meta({ description: "searching user's membership state in this space" })
      .exactOptional(),
  })
  .meta({ description: 'Defines the representation of a single matching space.' })

export type AppsDynamiteSharedSpaceInfo = z.infer<typeof AppsDynamiteSharedSpaceInfoSchema>

export const AppsDynamiteStorageActionActionParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The name of the parameter for the action script.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the parameter.' }).exactOptional(),
  })
  .meta({
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  })

export type AppsDynamiteStorageActionActionParameter = z.infer<
  typeof AppsDynamiteStorageActionActionParameterSchema
>

export const AppsDynamiteStorageActionSchema = z
  .object({
    function: z
      .string()
      .meta({
        description:
          'Apps Script function to invoke when the containing element is clicked/activated.',
      })
      .exactOptional(),
    interaction: z.enum(['INTERACTION_UNSPECIFIED', 'OPEN_DIALOG']).exactOptional(),
    loadIndicator: z.enum(['SPINNER', 'NONE']).exactOptional(),
    parameters: z
      .array(AppsDynamiteStorageActionActionParameterSchema)
      .meta({ description: 'List of action parameters.' })
      .exactOptional(),
    persistValues: z
      .boolean()
      .meta({
        description:
          'Indicates whether form values persist after the action. The default value is `false`. If `true`, form values remain after the action is triggered. When using [LoadIndicator.NONE](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for actions, `persist_values` = `true`is recommended, as it ensures that any changes made by the user after form or on change actions are sent to the server are not overwritten by the response. If `false`, the form values are cleared when the action is triggered. When `persist_values` is set to `false`, it is strongly recommended that the card use [LoadIndicator.SPINNER](workspace/add-ons/reference/rpc/google.apps.card.v1#loadindicator) for all actions, as this locks the UI to ensure no changes are made by the user while the action is being processed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An action that describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  })

export type AppsDynamiteStorageAction = z.infer<typeof AppsDynamiteStorageActionSchema>

export const ColorSchema = z
  .object({
    alpha: z
      .float32()
      .meta({
        description:
          'The fraction of this color that should be applied to the pixel. That is, the final pixel color is defined by the equation: `pixel color = alpha * (this color) + (1.0 - alpha) * (background color)` This means that a value of 1.0 corresponds to a solid color, whereas a value of 0.0 corresponds to a completely transparent color. This uses a wrapper message rather than a simple float scalar so that it is possible to distinguish between a default value and the value being unset. If omitted, this color object is rendered as a solid color (as if the alpha value had been explicitly given a value of 1.0).',
      })
      .exactOptional(),
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a color in the RGBA color space. This representation is designed for simplicity of conversion to/from color representations in various languages over compactness. For example, the fields of this representation can be trivially provided to the constructor of `java.awt.Color` in Java; it can also be trivially provided to UIColor's `+colorWithRed:green:blue:alpha` method in iOS; and, with just a little work, it can be easily formatted into a CSS `rgba()` string in JavaScript. This reference page doesn't carry information about the absolute color space that should be used to interpret the RGB value (e.g. sRGB, Adobe RGB, DCI-P3, BT.2020, etc.). By default, applications should assume the sRGB color space. When color equality needs to be decided, implementations, unless documented otherwise, treat two colors as equal if all their red, green, blue, and alpha values each differ by at most 1e-5. Example (Java): import com.google.type.Color; // ... public static java.awt.Color fromProto(Color protocolor) { float alpha = protocolor.hasAlpha() ? protocolor.getAlpha().getValue() : 1.0; return new java.awt.Color( protocolor.getRed(), protocolor.getGreen(), protocolor.getBlue(), alpha); } public static Color toProto(java.awt.Color color) { float red = (float) color.getRed(); float green = (float) color.getGreen(); float blue = (float) color.getBlue(); float denominator = 255.0; Color.Builder resultBuilder = Color .newBuilder() .setRed(red / denominator) .setGreen(green / denominator) .setBlue(blue / denominator); int alpha = color.getAlpha(); if (alpha != 255) { result.setAlpha( FloatValue .newBuilder() .setValue(((float) alpha) / denominator) .build()); } return resultBuilder.build(); } // ... Example (iOS / Obj-C): // ... static UIColor* fromProto(Color* protocolor) { float red = [protocolor red]; float green = [protocolor green]; float blue = [protocolor blue]; FloatValue* alpha_wrapper = [protocolor alpha]; float alpha = 1.0; if (alpha_wrapper != nil) { alpha = [alpha_wrapper value]; } return [UIColor colorWithRed:red green:green blue:blue alpha:alpha]; } static Color* toProto(UIColor* color) { CGFloat red, green, blue, alpha; if (![color getRed:&red green:&green blue:&blue alpha:&alpha]) { return nil; } Color* result = [[Color alloc] init]; [result setRed:red]; [result setGreen:green]; [result setBlue:blue]; if (alpha <= 0.9999) { [result setAlpha:floatWrapperWithValue(alpha)]; } [result autorelease]; return result; } // ... Example (JavaScript): // ... var protoToCssColor = function(rgb_color) { var redFrac = rgb_color.red || 0.0; var greenFrac = rgb_color.green || 0.0; var blueFrac = rgb_color.blue || 0.0; var red = Math.floor(redFrac * 255); var green = Math.floor(greenFrac * 255); var blue = Math.floor(blueFrac * 255); if (!('alpha' in rgb_color)) { return rgbToCssColor(red, green, blue); } var alphaFrac = rgb_color.alpha.value || 0.0; var rgbParams = [red, green, blue].join(','); return ['rgba(', rgbParams, ',', alphaFrac, ')'].join(''); }; var rgbToCssColor = function(red, green, blue) { var rgbNumber = new Number((red << 16) | (green << 8) | blue); var hexString = rgbNumber.toString(16); var missingZeros = 6 - hexString.length; var resultBuilder = ['#']; for (var i = 0; i < missingZeros; i++) { resultBuilder.push('0'); } resultBuilder.push(hexString); return resultBuilder.join(''); }; // ...",
  })

export type Color = z.infer<typeof ColorSchema>

export const AppsDynamiteStorageBorderStyleSchema = z
  .object({
    cornerRadius: z
      .int32()
      .meta({ description: 'The corner radius for the border.' })
      .exactOptional(),
    strokeColor: ColorSchema.meta({
      description: 'The colors to use when the type is `BORDER_TYPE_STROKE`.',
    }).exactOptional(),
    type: z
      .enum(['BORDER_TYPE_UNSPECIFIED', 'NO_BORDER', 'STROKE'])
      .meta({ description: 'The border type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the complete border style applied to widgets.' })

export type AppsDynamiteStorageBorderStyle = z.infer<typeof AppsDynamiteStorageBorderStyleSchema>

export const AppsDynamiteStorageMaterialIconSchema = z
  .object({
    fill: z
      .boolean()
      .meta({
        description:
          'Whether it renders a filled icon. Default value is false. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      })
      .exactOptional(),
    grade: z
      .int32()
      .meta({
        description:
          'Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol. Choose from {-25, 0, 200}. If absent, default value is 0. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The icon name defined in the [Google Material Icon](https://fonts.google.com/icons) in snake_case. e.g. "check_box". Any invalid name will be trimmed as empty string result in the icon falied to render.',
      })
      .exactOptional(),
    weight: z
      .int32()
      .meta({
        description:
          'The stroke weight of the icon. Choose from {100, 200, 300, 400, 500, 600, 700}. If absent, default value is 400. If any other value is specified, a broken image icon will be displayed. See Customization in [Google Font Icon](https://fonts.google.com/icons) for details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A [Google Font Icon](https://fonts.google.com/icons), which includes over 2500+ options. For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048) with customized weight and grade, write { "name": "check_box", "fill": true, "weight": 300, "grade": -25 }',
  })

export type AppsDynamiteStorageMaterialIcon = z.infer<typeof AppsDynamiteStorageMaterialIconSchema>

export const AppsDynamiteStorageIconSchema = z.object({
  altText: z
    .string()
    .meta({
      description:
        "The description of the icon, used for accessibility. The default value is provided if you don't specify one.",
    })
    .exactOptional(),
  iconUrl: z.string().meta({ description: 'The icon specified by a URL.' }).exactOptional(),
  imageType: z
    .enum(['SQUARE', 'CIRCLE'])
    .meta({
      description:
        'The crop style applied to the image. In some cases, applying a `CIRCLE` crop causes the image to be drawn larger than a standard icon.',
    })
    .exactOptional(),
  knownIcon: z
    .string()
    .meta({ description: 'The icon specified by the string name of a list of known icons' })
    .exactOptional(),
  materialIcon: AppsDynamiteStorageMaterialIconSchema.meta({
    description:
      'Display one of the [Google Material Icons](https://fonts.google.com/icons). For example, to display a [check box icon](https://fonts.google.com/icons?selected=Material%20Symbols%20Outlined%3Acheck_box%3AFILL%400%3Bwght%40400%3BGRAD%400%3Bopsz%4048), use "material_icon": { "name": "check_box" }',
  }).exactOptional(),
})

export type AppsDynamiteStorageIcon = z.infer<typeof AppsDynamiteStorageIconSchema>

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema =
  z.object({
    iconUrl: z.string().meta({ description: "Link to the resource's icon." }).exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'MIME type of the content in resource_url.' })
      .exactOptional(),
    resourceUrl: z.string().exactOptional(),
    title: z.string().meta({ description: 'Title of the attachment.' }).exactOptional(),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachment =
  z.infer<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema =
  z.object({
    addonAttachments: z
      .array(
        AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupAddonAttachmentSchema,
      )
      .exactOptional(),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkup = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema =
  z.object({
    addAttendeeEmails: z
      .array(z.string())
      .meta({ description: 'A list of attendees to add to the Google Calendar event.' })
      .exactOptional(),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkup = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema =
  z
    .object({
      accessCode: z
        .string()
        .meta({
          description: 'An access code for accessing the conference. Maximum 128 characters long.',
        })
        .exactOptional(),
      features: z
        .array(z.enum(['UNKNOWN_FEATURE', 'TOLL', 'TOLL_FREE']))
        .meta({
          description:
            'Features of the entry point, such as being toll or toll-free. One entry point can have multiple features.',
        })
        .exactOptional(),
      label: z
        .string()
        .meta({
          description:
            'The label of the entry point to display to the user. Maximum 512 characters long.',
        })
        .exactOptional(),
      meetingCode: z
        .string()
        .meta({
          description: 'A meeting code for accessing the conference. Maximum 128 characters long.',
        })
        .exactOptional(),
      passcode: z
        .string()
        .meta({
          description: 'A passcode for accessing the conference. Maximum 128 characters long.',
        })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description: 'A password for accessing the conference. Maximum 128 characters long.',
        })
        .exactOptional(),
      pin: z
        .string()
        .meta({ description: 'A PIN for accessing the conference. Maximum 128 characters long.' })
        .exactOptional(),
      regionCode: z
        .string()
        .meta({
          description:
            'The CLDR/ISO 3166 region code for the country associated with this entry point. Applicable only to `Type.PHONE`.',
        })
        .exactOptional(),
      type: z
        .enum(['UNKNOWN', 'VIDEO', 'PHONE', 'MORE', 'SIP'])
        .meta({ description: 'The type of the entry point. Required.' })
        .exactOptional(),
      uri: z
        .string()
        .meta({
          description:
            'A URI for joining the conference. Supports tel: and http(s): and should be at most 1300 characters long. Required.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A way to join the conference.' })

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkup =
  z.infer<
    typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema
  >

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema = z
  .object({
    authenticationUrl: z
      .string()
      .meta({
        description:
          'If the error type is `AUTHENTICATION`, the add-on can provide a URL allowing users to log in. Maximum 1300 characters long.',
      })
      .exactOptional(),
    type: z
      .enum([
        'UNKNOWN',
        'AUTHENTICATION',
        'TEMPORARY',
        'PERMANENT',
        'PERMISSION_DENIED',
        'CONFERENCE_SOLUTION_FORBIDDEN',
      ])
      .meta({ description: 'The type of error. Required.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an error that occurred during conference creation.' })

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupError = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The key of the parameter. Maximum 50 characters long. Required.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the parameter. Maximum 1024 characters long. Required.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Solution-specific parameters that are persisted with the event data and, if an update or delete is needed, are passed to the add-on. For example: `[{key: 'sessionKey', value: '123'}, {key: 'meetingId', value: '456'}]`",
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameter = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema = z
  .object({
    conferenceId: z
      .string()
      .meta({
        description: 'Unique identifier for this conference data. Maximum 512 characters long.',
      })
      .exactOptional(),
    conferenceSolutionId: z
      .string()
      .meta({
        description:
          "An identifier of the conferencing solution. Must match a value from the deployment's `calendar.conferenceSolution.id` field.",
      })
      .exactOptional(),
    entryPoints: z
      .array(
        AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupEntryPointMarkupSchema,
      )
      .meta({
        description: 'Entry points to the conference. Maximum 300 entry points are allowed.',
      })
      .exactOptional(),
    error: AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupErrorSchema.meta({
      description: 'If set, it means an error occurred during conference creation.',
    }).exactOptional(),
    note: z
      .string()
      .meta({
        description:
          'Additional notes (such as instructions from the administrator, legal notices) to display to the user. Can contain HTML. Max length 2048 characters.',
      })
      .exactOptional(),
    parameters: z
      .array(AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupParameterSchema)
      .meta({ description: 'Additional add-on parameters. Maximum 300 parameters are allowed.' })
      .exactOptional(),
  })
  .meta({
    description: 'Markup that defines conference data associated to a Google Calendar event.',
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkup = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema
>

export const AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema =
  z.object({
    conferenceData: AppsExtensionsMarkupCalendarClientActionMarkupConferenceDataMarkupSchema.meta({
      description: 'The conference data to add to the Google Calendar event.',
    }).exactOptional(),
  })

export type AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkup = z.infer<
  typeof AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema
>

export const CalendarClientActionMarkupSchema = z.object({
  addAttachmentsActionMarkup:
    AppsExtensionsMarkupCalendarClientActionMarkupAddAttachmentsActionMarkupSchema.meta({
      description: 'An action that adds attachments to the Google Calendar event.',
    }).exactOptional(),
  editAttendeesActionMarkup:
    AppsExtensionsMarkupCalendarClientActionMarkupEditAttendeesActionMarkupSchema.meta({
      description: 'An action that adds attendees to the Google Calendar event.',
    }).exactOptional(),
  editConferenceDataActionMarkup:
    AppsExtensionsMarkupCalendarClientActionMarkupEditConferenceDataActionMarkupSchema.meta({
      description: 'An action that adds conference data to the Google Calendar event.',
    }).exactOptional(),
})

export type CalendarClientActionMarkup = z.infer<typeof CalendarClientActionMarkupSchema>

export const ChatClientActionMarkupSchema = z
  .object({})
  .meta({ description: 'Actions handled by Chat Clients.' })

export type ChatClientActionMarkup = z.infer<typeof ChatClientActionMarkupSchema>

export const RequestFileScopeSchema = z.object({ itemId: z.string().exactOptional() })

export type RequestFileScope = z.infer<typeof RequestFileScopeSchema>

export const DriveClientActionMarkupSchema = z.object({
  requestFileScope: RequestFileScopeSchema.exactOptional(),
})

export type DriveClientActionMarkup = z.infer<typeof DriveClientActionMarkupSchema>

export const RequestFileScopeForActiveDocumentSchema = z.object({})

export type RequestFileScopeForActiveDocument = z.infer<
  typeof RequestFileScopeForActiveDocumentSchema
>

export const EditorClientActionMarkupSchema = z.object({
  requestFileScopeForActiveDocument: RequestFileScopeForActiveDocumentSchema.exactOptional(),
})

export type EditorClientActionMarkup = z.infer<typeof EditorClientActionMarkupSchema>

export const OpenCreatedDraftActionMarkupSchema = z.object({
  draftId: z
    .string()
    .meta({ description: 'The ID of the newly created draft in the form "r123".' })
    .exactOptional(),
  draftStorageId: z
    .string()
    .meta({ description: 'The server storage ID in hex format, for example,"15e9fa622ce1029d".' })
    .exactOptional(),
  draftThreadId: z
    .string()
    .meta({
      description:
        'The ID of the thread containing the newly created draft, for example, "15e9fa622ce1029d".',
    })
    .exactOptional(),
  draftThreadServerPermId: z
    .string()
    .meta({
      description:
        "The server permanent ID for the draft's thread. This field isn't set anywhere, and it's ignored when processing OpenCreatedDraftActionMarkup. Supply and use draftThreadStorageId instead.",
    })
    .exactOptional(),
})

export type OpenCreatedDraftActionMarkup = z.infer<typeof OpenCreatedDraftActionMarkupSchema>

export const TaskActionMarkupSchema = z.object({ reloadTasks: z.boolean().exactOptional() })

export type TaskActionMarkup = z.infer<typeof TaskActionMarkupSchema>

export const RecipientSchema = z.object({ email: z.string().exactOptional() })

export type Recipient = z.infer<typeof RecipientSchema>

export const UpdateBccRecipientsSchema = z.object({
  bccRecipients: z.array(RecipientSchema).exactOptional(),
})

export type UpdateBccRecipients = z.infer<typeof UpdateBccRecipientsSchema>

export const InsertContentSchema = z.object({
  content: z.string().meta({ description: 'The content to be inserted.' }).exactOptional(),
  contentType: z
    .enum(['UNSPECIFIED_CONTENT_TYPE', 'TEXT', 'MUTABLE_HTML', 'IMMUTABLE_HTML'])
    .meta({ description: 'The type of inserted content.' })
    .exactOptional(),
  mimeType: z.enum(['UNSPECIFIED_EMAIL_MIME_TYPE', 'PLAIN_TEXT', 'HTML']).exactOptional(),
})

export type InsertContent = z.infer<typeof InsertContentSchema>

export const UpdateBodySchema = z.object({
  insertContents: z
    .array(InsertContentSchema)
    .meta({
      description:
        'A repeated field that contains a series of content to insert into the draft that the user is currently editing. The content can contain HTML content or plain text content.',
    })
    .exactOptional(),
  type: z
    .enum([
      'UNSPECIFIED_ACTION_TYPE',
      'IN_PLACE_INSERT',
      'INSERT_AT_START',
      'INSERT_AT_END',
      'REPLACE',
    ])
    .exactOptional(),
})

export type UpdateBody = z.infer<typeof UpdateBodySchema>

export const UpdateCcRecipientsSchema = z.object({
  ccRecipients: z.array(RecipientSchema).exactOptional(),
})

export type UpdateCcRecipients = z.infer<typeof UpdateCcRecipientsSchema>

export const UpdateSubjectSchema = z.object({ subject: z.string().exactOptional() })

export type UpdateSubject = z.infer<typeof UpdateSubjectSchema>

export const UpdateToRecipientsSchema = z.object({
  toRecipients: z.array(RecipientSchema).exactOptional(),
})

export type UpdateToRecipients = z.infer<typeof UpdateToRecipientsSchema>

export const UpdateDraftActionMarkupSchema = z.object({
  updateBccRecipients: UpdateBccRecipientsSchema.meta({
    description:
      'If set, replaces the existing Bcc recipients of the draft the user is currently editing.',
  }).exactOptional(),
  updateBody: UpdateBodySchema.meta({
    description:
      'A field that contains a series of update actions to perform on the draft body that the user is currently editing.',
  }).exactOptional(),
  updateCcRecipients: UpdateCcRecipientsSchema.meta({
    description:
      'If set, replaces the existing Cc recipients of the draft the user is currently editing.',
  }).exactOptional(),
  updateSubject: UpdateSubjectSchema.meta({
    description:
      'If set, replaces the existing subject of the draft the user is currently editing.',
  }).exactOptional(),
  updateToRecipients: UpdateToRecipientsSchema.meta({
    description:
      'If set, replaces the existing To recipients of the draft the user is currently editing.',
  }).exactOptional(),
})

export type UpdateDraftActionMarkup = z.infer<typeof UpdateDraftActionMarkupSchema>

export const GmailClientActionMarkupSchema = z.object({
  addonComposeUiActionMarkup: AddonComposeUiActionMarkupSchema.exactOptional(),
  openCreatedDraftActionMarkup: OpenCreatedDraftActionMarkupSchema.exactOptional(),
  taskAction: TaskActionMarkupSchema.exactOptional(),
  updateDraftActionMarkup: UpdateDraftActionMarkupSchema.exactOptional(),
})

export type GmailClientActionMarkup = z.infer<typeof GmailClientActionMarkupSchema>

export const CustomFunctionReturnValueMarkupSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({ description: 'The error message to show to the user if something went wrong.' })
      .exactOptional(),
    value: z
      .any()
      .meta({ description: 'The value that resulted from running the custom function.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a user running a custom function.' })

export type CustomFunctionReturnValueMarkup = z.infer<typeof CustomFunctionReturnValueMarkupSchema>

export const SheetsClientActionMarkupSchema = z.object({
  customFunctionReturnValueMarkup: CustomFunctionReturnValueMarkupSchema.exactOptional(),
})

export type SheetsClientActionMarkup = z.infer<typeof SheetsClientActionMarkupSchema>

export const HostAppActionMarkupSchema = z
  .object({
    calendarAction: CalendarClientActionMarkupSchema.meta({
      description: 'Actions handled by Calendar.',
    }).exactOptional(),
    chatAction: ChatClientActionMarkupSchema.meta({
      description: 'Actions handled by Chat.',
    }).exactOptional(),
    driveAction: DriveClientActionMarkupSchema.meta({
      description: 'Actions handled by Drive.',
    }).exactOptional(),
    editorAction: EditorClientActionMarkupSchema.meta({
      description: 'Actions handled by Docs, Sheets, or Slides.',
    }).exactOptional(),
    gmailAction: GmailClientActionMarkupSchema.meta({
      description: 'Actions handled by Gmail.',
    }).exactOptional(),
    sheetsAction: SheetsClientActionMarkupSchema.meta({
      description: 'Actions handled by Sheets.',
    }).exactOptional(),
  })
  .meta({ description: 'Actions handled by individual host apps.' })

export type HostAppActionMarkup = z.infer<typeof HostAppActionMarkupSchema>

export const AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema = z
  .object({
    key: z.string().meta({ description: 'A key for the intent extra data.' }).exactOptional(),
    value: z.string().meta({ description: 'Value for the given extra data key.' }).exactOptional(),
  })
  .meta({
    description:
      'Extra data for an android intent. Valid keys are defined in the hosting app contract.',
  })

export type AppsDynamiteStorageOpenLinkAppUriIntentExtraData = z.infer<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema
>

export const AppsDynamiteStorageOpenLinkAppUriIntentSchema = z
  .object({
    extraData: z
      .array(AppsDynamiteStorageOpenLinkAppUriIntentExtraDataSchema)
      .meta({
        description:
          'A list of extra data for the android intent. For example, for a calendar event edit intent, the event title information can be passed as extra data.',
      })
      .exactOptional(),
    intentAction: z
      .string()
      .meta({
        description:
          'An android intent action string for the {@link android.content.Intent} object. For example: for the view intent action type, a valid value will be android.content.Intent.ACTION_VIEW.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Android intent.' })

export type AppsDynamiteStorageOpenLinkAppUriIntent = z.infer<
  typeof AppsDynamiteStorageOpenLinkAppUriIntentSchema
>

export const AppsDynamiteStorageOpenLinkAppUriSchema = z
  .object({
    androidIntent: AppsDynamiteStorageOpenLinkAppUriIntentSchema.meta({
      description: 'An intent object to be opened in the corresponding android hosting app.',
    }).exactOptional(),
    companionUri: z
      .string()
      .meta({
        description:
          'A companion uri string to be opened in the chat companion window. on the web.',
      })
      .exactOptional(),
    iosUri: z
      .string()
      .meta({ description: 'A uri string to be opened in the corresponding iOS hosting app.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the platform specific uri/intent to open for each client.' })

export type AppsDynamiteStorageOpenLinkAppUri = z.infer<
  typeof AppsDynamiteStorageOpenLinkAppUriSchema
>

export const AppsDynamiteStorageOpenLinkSchema = z.object({
  appUri: AppsDynamiteStorageOpenLinkAppUriSchema.meta({
    description:
      "Represents the platform specific uri/intent to open on each client. For example: A companion_url will open in a companion window on the web. An iOS URL and android intent will open in the corresponding hosting apps. If these platform specific URLs can't be handled correctly, i.e. if the companion isn't supported on web and the hosting apps aren't available on the mobile platforms then the `uri` will open in a new browser window on all the platforms.",
  }).exactOptional(),
  onClose: z.enum(['NOTHING', 'RELOAD']).exactOptional(),
  openAs: z.enum(['FULL_SIZE', 'OVERLAY']).exactOptional(),
  url: z.string().meta({ description: 'The URL to open.' }).exactOptional(),
})

export type AppsDynamiteStorageOpenLink = z.infer<typeof AppsDynamiteStorageOpenLinkSchema>

export const AppsDynamiteStorageOnClickSchema = z.object({
  action: AppsDynamiteStorageActionSchema.meta({
    description: 'If specified, an action is triggered by this onClick.',
  }).exactOptional(),
  hostAppAction: HostAppActionMarkupSchema.meta({
    description:
      'Triggers host app action on click directly without invoking form actions. This is currently not available to end-users and is used internal only.',
  }).exactOptional(),
  openDynamicLinkAction: AppsDynamiteStorageActionSchema.meta({
    description:
      'An add-on triggers this action when the action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
  }).exactOptional(),
  openLink: AppsDynamiteStorageOpenLinkSchema.meta({
    description: 'If specified, this onClick triggers an open link action.',
  }).exactOptional(),
})

export type AppsDynamiteStorageOnClick = z.infer<typeof AppsDynamiteStorageOnClickSchema>

export const AppsDynamiteStorageButtonSchema = z
  .object({
    altText: z
      .string()
      .meta({
        description:
          'The alternative text used for accessibility. Has no effect when an icon is set; use `icon.alt_text` instead.',
      })
      .exactOptional(),
    color: ColorSchema.meta({
      description: 'If set, the button is filled with a solid background.',
    }).exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          "If true, the button is displayed in a disabled state and doesn't respond to user actions.",
      })
      .exactOptional(),
    icon: AppsDynamiteStorageIconSchema.meta({ description: 'The icon image.' }).exactOptional(),
    onClick: AppsDynamiteStorageOnClickSchema.meta({
      description: 'The action to perform when the button is clicked.',
    }).exactOptional(),
    text: z.string().meta({ description: 'The text of the button.' }).exactOptional(),
  })
  .meta({ description: 'A button. Can be a text button or an image button.' })

export type AppsDynamiteStorageButton = z.infer<typeof AppsDynamiteStorageButtonSchema>

export const AppsDynamiteStorageButtonListSchema = z
  .object({ buttons: z.array(AppsDynamiteStorageButtonSchema).exactOptional() })
  .meta({ description: 'A list of buttons layed out horizontally.' })

export type AppsDynamiteStorageButtonList = z.infer<typeof AppsDynamiteStorageButtonListSchema>

export const AppsDynamiteStorageCardCardActionSchema = z
  .object({
    actionLabel: z
      .string()
      .meta({ description: 'The label that displays as the action menu item.' })
      .exactOptional(),
    onClick: AppsDynamiteStorageOnClickSchema.meta({
      description: 'The onclick action for this action item.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A card action is the action associated with the card. For example, an invoice card might include actions such as delete invoice, email invoice, or open the invoice in a browser.',
  })

export type AppsDynamiteStorageCardCardAction = z.infer<
  typeof AppsDynamiteStorageCardCardActionSchema
>

export const AppsDynamiteStorageCardCardHeaderSchema = z.object({
  imageAltText: z
    .string()
    .meta({ description: 'The alternative text of this image which is used for accessibility.' })
    .exactOptional(),
  imageType: z
    .enum(['SQUARE', 'CIRCLE'])
    .meta({ description: "The image's type." })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({ description: 'The URL of the image in the card header.' })
    .exactOptional(),
  subtitle: z.string().meta({ description: 'The subtitle of the card header.' }).exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title of the card header. The title must be specified. The header has a fixed height: if both a title and subtitle are specified, each takes up one line. If only the title is specified, it takes up both lines.',
    })
    .exactOptional(),
})

export type AppsDynamiteStorageCardCardHeader = z.infer<
  typeof AppsDynamiteStorageCardCardHeaderSchema
>

export const AppsDynamiteStorageDateTimePickerSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The label for the field that displays to the user.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of the text input that's used in formInput, and uniquely identifies this input.",
      })
      .exactOptional(),
    onChangeAction: AppsDynamiteStorageActionSchema.meta({
      description:
        'Triggered when the user clicks Save or Clear from the date/time picker dialog. This is only triggered if the value changed as a result of the Save/Clear operation.',
    }).exactOptional(),
    timezoneOffsetDate: z
      .int32()
      .meta({
        description:
          "The number representing the time zone offset from UTC, in minutes. If set, the `value_ms_epoch` is displayed in the specified time zone. If not set, it uses the user's time zone setting on the client side.",
      })
      .exactOptional(),
    type: z
      .enum(['DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'])
      .meta({ description: 'The type of the date/time picker.' })
      .exactOptional(),
    valueMsEpoch: z
      .string()
      .meta({
        description:
          'The value to display as the default value before user input or previous user input. It is represented in milliseconds (Epoch time). For `DATE_AND_TIME` type, the full epoch value is used. For `DATE_ONLY` type, only date of the epoch time is used. For `TIME_ONLY` type, only time of the epoch time is used. For example, you can set epoch time to `3 * 60 * 60 * 1000` to represent 3am.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The widget that lets users to specify a date and time.' })

export type AppsDynamiteStorageDateTimePicker = z.infer<
  typeof AppsDynamiteStorageDateTimePickerSchema
>

export const AppsDynamiteStorageDecoratedTextSwitchControlSchema = z.object({
  controlType: z
    .enum(['SWITCH', 'CHECKBOX', 'CHECK_BOX'])
    .meta({ description: 'The control type, either switch or checkbox.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: "The name of the switch widget that's used in formInput." })
    .exactOptional(),
  onChangeAction: AppsDynamiteStorageActionSchema.meta({
    description: 'The action when the switch state is changed.',
  }).exactOptional(),
  selected: z.boolean().meta({ description: 'If the switch is selected.' }).exactOptional(),
  value: z
    .string()
    .meta({ description: 'The value is what is passed back in the callback.' })
    .exactOptional(),
})

export type AppsDynamiteStorageDecoratedTextSwitchControl = z.infer<
  typeof AppsDynamiteStorageDecoratedTextSwitchControlSchema
>

export const AppsDynamiteStorageDecoratedTextSchema = z
  .object({
    bottomLabel: z
      .string()
      .meta({ description: 'The formatted text label that shows below the main text.' })
      .exactOptional(),
    button: AppsDynamiteStorageButtonSchema.meta({
      description: 'A button that can be clicked to trigger an action.',
    }).exactOptional(),
    endIcon: AppsDynamiteStorageIconSchema.meta({
      description: 'An icon displayed after the text.',
    }).exactOptional(),
    icon: AppsDynamiteStorageIconSchema.meta({
      description: 'Deprecated in favor of start_icon.',
    }).exactOptional(),
    onClick: AppsDynamiteStorageOnClickSchema.meta({
      description: 'Only the top and bottom label and content region are clickable.',
    }).exactOptional(),
    startIcon: AppsDynamiteStorageIconSchema.meta({
      description: 'The icon displayed in front of the text.',
    }).exactOptional(),
    switchControl: AppsDynamiteStorageDecoratedTextSwitchControlSchema.meta({
      description: 'A switch widget can be clicked to change its state or trigger an action.',
    }).exactOptional(),
    text: z
      .string()
      .meta({
        description: 'Required. The main widget formatted text. See Text formatting for details.',
      })
      .exactOptional(),
    topLabel: z
      .string()
      .meta({ description: 'The formatted text label that shows above the main text.' })
      .exactOptional(),
    wrapText: z
      .boolean()
      .meta({
        description:
          'The wrap text setting. If `true`, the text is wrapped and displayed in multiline. Otherwise, the text is truncated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A widget that displays text with optional decorations such as a label above or below the text, an icon in front of the text, a selection widget or a button after the text.',
  })

export type AppsDynamiteStorageDecoratedText = z.infer<
  typeof AppsDynamiteStorageDecoratedTextSchema
>

export const AppsDynamiteStorageImageSchema = z
  .object({
    altText: z
      .string()
      .meta({ description: 'The alternative text of this image, used for accessibility.' })
      .exactOptional(),
    imageUrl: z.string().meta({ description: 'An image URL.' }).exactOptional(),
    onClick: AppsDynamiteStorageOnClickSchema.exactOptional(),
  })
  .meta({ description: 'An image that is specified by a URL and can have an onClick action.' })

export type AppsDynamiteStorageImage = z.infer<typeof AppsDynamiteStorageImageSchema>

export const AppsDynamiteStorageSelectionInputSelectionItemSchema = z
  .object({
    selected: z
      .boolean()
      .meta({
        description:
          'If more than one item is selected for `RADIO_BUTTON` and `DROPDOWN`, the first selected item is treated as selected and the ones after are ignored.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The text to be displayed.' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value associated with this item. The client should use this as a form input value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The item in the switch control. A radio button, at most one of the items is selected.',
  })

export type AppsDynamiteStorageSelectionInputSelectionItem = z.infer<
  typeof AppsDynamiteStorageSelectionInputSelectionItemSchema
>

export const AppsDynamiteStorageSelectionInputSchema = z
  .object({
    items: z.array(AppsDynamiteStorageSelectionInputSelectionItemSchema).exactOptional(),
    label: z
      .string()
      .meta({ description: 'The label displayed ahead of the switch control.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the text input which is used in formInput.' })
      .exactOptional(),
    onChangeAction: AppsDynamiteStorageActionSchema.meta({
      description:
        'If specified, the form is submitted when the selection changes. If not specified, you must specify a separate button.',
    }).exactOptional(),
    type: z
      .enum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN', 'MULTI_SELECT'])
      .exactOptional(),
  })
  .meta({
    description:
      'A widget that creates a UI item (for example, a drop-down list) with options for users to select.',
  })

export type AppsDynamiteStorageSelectionInput = z.infer<
  typeof AppsDynamiteStorageSelectionInputSchema
>

export const AppsDynamiteStorageSuggestionsSuggestionItemSchema = z
  .object({ text: z.string().exactOptional() })
  .meta({ description: 'A suggestion item. Only supports text for now.' })

export type AppsDynamiteStorageSuggestionsSuggestionItem = z.infer<
  typeof AppsDynamiteStorageSuggestionsSuggestionItemSchema
>

export const AppsDynamiteStorageSuggestionsSchema = z
  .object({
    items: z
      .array(AppsDynamiteStorageSuggestionsSuggestionItemSchema)
      .meta({
        description: 'A list of suggestions items which will be used in are used in autocomplete.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A container wrapping elements necessary for showing suggestion items used in text input autocomplete.',
  })

export type AppsDynamiteStorageSuggestions = z.infer<typeof AppsDynamiteStorageSuggestionsSchema>

export const AppsDynamiteStorageTextInputSchema = z
  .object({
    autoCompleteAction: AppsDynamiteStorageActionSchema.meta({
      description:
        "The refresh function that returns suggestions based on the user's input text. If the callback is not specified, autocomplete is done in client side based on the initial suggestion items.",
    }).exactOptional(),
    hintText: z.string().meta({ description: 'The hint text.' }).exactOptional(),
    initialSuggestions: AppsDynamiteStorageSuggestionsSchema.meta({
      description: 'The initial suggestions made before any user input.',
    }).exactOptional(),
    label: z
      .string()
      .meta({ description: 'At least one of label and hintText must be specified.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the text input which is used in formInput.' })
      .exactOptional(),
    onChangeAction: AppsDynamiteStorageActionSchema.meta({
      description: 'The onChange action, for example, invoke a function.',
    }).exactOptional(),
    type: z
      .enum(['SINGLE_LINE', 'MULTIPLE_LINE'])
      .meta({ description: 'The style of the text, for example, a single line or multiple lines.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The default value when there is no input from the user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A text input is a UI item where users can input text. A text input can also have an onChange action and suggestions.',
  })

export type AppsDynamiteStorageTextInput = z.infer<typeof AppsDynamiteStorageTextInputSchema>

export const AppsDynamiteStorageTextParagraphSchema = z
  .object({
    text: z.string().meta({ description: "The text that's shown in the widget." }).exactOptional(),
  })
  .meta({
    description:
      'A paragraph of text that supports formatting. See [Text formatting](workspace/add-ons/concepts/widgets#text_formatting") for details.',
  })

export type AppsDynamiteStorageTextParagraph = z.infer<
  typeof AppsDynamiteStorageTextParagraphSchema
>

export const AppsDynamiteStorageColumnsColumnWidgetsSchema = z
  .object({
    buttonList: AppsDynamiteStorageButtonListSchema.meta({
      description: 'ButtonList widget.',
    }).exactOptional(),
    dateTimePicker: AppsDynamiteStorageDateTimePickerSchema.meta({
      description: 'DateTimePicker widget.',
    }).exactOptional(),
    decoratedText: AppsDynamiteStorageDecoratedTextSchema.meta({
      description: 'DecoratedText widget.',
    }).exactOptional(),
    image: AppsDynamiteStorageImageSchema.meta({ description: 'Image widget.' }).exactOptional(),
    selectionInput: AppsDynamiteStorageSelectionInputSchema.meta({
      description: 'SelectionInput widget.',
    }).exactOptional(),
    textInput: AppsDynamiteStorageTextInputSchema.meta({
      description: 'TextInput widget.',
    }).exactOptional(),
    textParagraph: AppsDynamiteStorageTextParagraphSchema.meta({
      description: 'Text paragraph widget.',
    }).exactOptional(),
  })
  .meta({ description: 'LINT.IfChange The `column` widget can contain these widgets.' })

export type AppsDynamiteStorageColumnsColumnWidgets = z.infer<
  typeof AppsDynamiteStorageColumnsColumnWidgetsSchema
>

export const AppsDynamiteStorageColumnsColumnSchema = z
  .object({
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({ description: 'The horizontal alignment of the column.' })
      .exactOptional(),
    horizontalSizeStyle: z
      .enum(['HORIZONTAL_SIZE_STYLE_UNSPECIFIED', 'FILL_AVAILABLE_SPACE', 'FILL_MINIMUM_SPACE'])
      .meta({ description: 'Specifies how the column content is sized horizontally.' })
      .exactOptional(),
    verticalAlignment: z
      .enum(['VERTICAL_ALIGNMENT_UNSPECIFIED', 'CENTER', 'TOP', 'BOTTOM'])
      .meta({ description: 'The vertical alignment of the column.' })
      .exactOptional(),
    widgets: z
      .array(AppsDynamiteStorageColumnsColumnWidgetsSchema)
      .meta({
        description:
          'LINT.ThenChange(//depot/google3/google/apps/card/v1/card.proto) Array of widgets included in the column.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Column that consists of widgets stacked vertically.' })

export type AppsDynamiteStorageColumnsColumn = z.infer<
  typeof AppsDynamiteStorageColumnsColumnSchema
>

export const AppsDynamiteStorageColumnsSchema = z
  .object({
    columnItems: z
      .array(AppsDynamiteStorageColumnsColumnSchema)
      .meta({ description: 'Each card supports up to 2 columns.' })
      .exactOptional(),
    wrapStyle: z
      .enum(['WRAP_STYLE_UNSPECIFIED', 'NOWRAP', 'WRAP'])
      .meta({ description: 'Controls how the column resizes based on screen width.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Columns widget that displays a single row of columns.' })

export type AppsDynamiteStorageColumns = z.infer<typeof AppsDynamiteStorageColumnsSchema>

export const AppsDynamiteStorageDividerSchema = z
  .object({})
  .meta({ description: 'A divider that appears in between widgets.' })

export type AppsDynamiteStorageDivider = z.infer<typeof AppsDynamiteStorageDividerSchema>

export const AppsDynamiteStorageImageCropStyleSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({ description: 'The aspect ratio to use if the crop type is `RECTANGLE_CUSTOM`.' })
      .exactOptional(),
    type: z
      .enum([
        'IMAGE_CROP_TYPE_UNSPECIFIED',
        'SQUARE',
        'CIRCLE',
        'RECTANGLE_CUSTOM',
        'RECTANGLE_4_3',
      ])
      .meta({ description: 'The crop type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the crop style applied to an image.' })

export type AppsDynamiteStorageImageCropStyle = z.infer<
  typeof AppsDynamiteStorageImageCropStyleSchema
>

export const AppsDynamiteStorageImageComponentSchema = z.object({
  altText: z
    .string()
    .meta({ description: 'The accessibility label for the image.' })
    .exactOptional(),
  borderStyle: AppsDynamiteStorageBorderStyleSchema.meta({
    description: 'The border style to apply to the image.',
  }).exactOptional(),
  cropStyle: AppsDynamiteStorageImageCropStyleSchema.meta({
    description: 'The crop style to apply to the image.',
  }).exactOptional(),
  imageUri: z.string().meta({ description: 'The image URL.' }).exactOptional(),
})

export type AppsDynamiteStorageImageComponent = z.infer<
  typeof AppsDynamiteStorageImageComponentSchema
>

export const AppsDynamiteStorageGridGridItemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "A user-specified identifier for this grid item. This identifier is returned in the parent Grid's onClick callback parameters.",
      })
      .exactOptional(),
    image: AppsDynamiteStorageImageComponentSchema.meta({
      description: 'The image that displays in the grid item.',
    }).exactOptional(),
    layout: z
      .enum(['GRID_ITEM_LAYOUT_UNSPECIFIED', 'TEXT_BELOW', 'TEXT_ABOVE'])
      .meta({ description: 'The layout to use for the grid item.' })
      .exactOptional(),
    subtitle: z.string().meta({ description: "The grid item's subtitle." }).exactOptional(),
    textAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({ description: "The horizontal alignment of the grid item's text." })
      .exactOptional(),
    title: z.string().meta({ description: "The grid item's title." }).exactOptional(),
  })
  .meta({ description: 'Represents a single item in the grid layout.' })

export type AppsDynamiteStorageGridGridItem = z.infer<typeof AppsDynamiteStorageGridGridItemSchema>

export const AppsDynamiteStorageGridSchema = z
  .object({
    borderStyle: AppsDynamiteStorageBorderStyleSchema.meta({
      description: 'The border style to apply to each grid item.',
    }).exactOptional(),
    columnCount: z
      .int32()
      .meta({
        description:
          "The number of columns to display in the grid. A default value is used if this field isn't specified, and that default value is different depending on where the grid is shown (dialog versus companion).",
      })
      .exactOptional(),
    items: z
      .array(AppsDynamiteStorageGridGridItemSchema)
      .meta({ description: 'The items to display in the grid.' })
      .exactOptional(),
    onClick: AppsDynamiteStorageOnClickSchema.meta({
      description:
        "This callback is reused by each individual grid item, but with the item's identifier and index in the items list added to the callback's parameters.",
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'The text that displays in the grid header.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a Grid widget that displays items in a configurable grid layout.',
  })

export type AppsDynamiteStorageGrid = z.infer<typeof AppsDynamiteStorageGridSchema>

export const AppsDynamiteStorageWidgetSchema = z
  .object({
    buttonList: AppsDynamiteStorageButtonListSchema.meta({
      description:
        'A list of buttons. For example, the following JSON creates two buttons. The first is a filled text button and the second is an image button that opens a link: ``` "buttonList": { "buttons": [ "button": { "text": "Edit", "Color": { "Red": 255 "Green": 255 "Blue": 255 } "disabled": true }, "button": { "icon": { "knownIcon": "INVITE" "altText": "check calendar" }, "onClick": { "openLink": { "url": "https://example.com/calendar" } } }, ] } ```',
    }).exactOptional(),
    columns: AppsDynamiteStorageColumnsSchema.meta({
      description:
        'Displays a single row of columns with widgets stacked vertically in each column. For example, the following JSON creates a 2 column widget each containing a single item. ``` "columns": { "wrapStyle": "WRAP", "columnItems": [ { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "First column text paragraph", } } ] }, { "horizontalSizeStyle": "FILL_AVAILABLE_SPACE", "horizontalAlignment": "CENTER", "verticalAlignment" : "CENTER", "widgets": [ { "textParagraph": { "text": "Second column text paragraph", } } ] }, ] } } ```',
    }).exactOptional(),
    dateTimePicker: AppsDynamiteStorageDateTimePickerSchema.meta({
      description:
        'Displays a selection/input widget for date/time. For example, the following JSON creates a date/time picker for an appointment time: ``` "date_time_picker": { "name": "appointment_time", "label": "Book your appointment at:", "type": "DateTimePickerType.DATE_AND_TIME", "valueMsEpoch": "796435200000" } ```',
    }).exactOptional(),
    decoratedText: AppsDynamiteStorageDecoratedTextSchema.meta({
      description:
        'Displays a decorated text item in this widget. For example, the following JSON creates a decorated text widget showing email address: ``` "decoratedText": { "icon": { "knownIcon": "EMAIL" }, "topLabel": "Email Address", "content": "heba.salam@example.com", "bottomLabel": "This is a new Email address!", "switchWidget": { "name": "has_send_welcome_email_to_heba_salam", "selected": false, "controlType": "ControlType.CHECKBOX" } } ```',
    }).exactOptional(),
    divider: AppsDynamiteStorageDividerSchema.meta({
      description:
        'Displays a divider. For example, the following JSON creates a divider: ``` "divider": { } ```',
    }).exactOptional(),
    grid: AppsDynamiteStorageGridSchema.meta({
      description:
        'Displays a grid with a collection of items. For example, the following JSON creates a 2 column grid with a single item: ``` "grid": { "title": "A fine collection of items", "numColumns": 2, "borderStyle": { "type": "STROKE", "cornerRadius": 4.0 }, "items": [ "image": { "imageUri": "https://www.example.com/image.png", "cropStyle": { "type": "SQUARE" }, "borderStyle": { "type": "STROKE" } }, "title": "An item", "textAlignment": "CENTER" ], "onClick": { "openLink": { "url":"https://www.example.com" } } } ```',
    }).exactOptional(),
    horizontalAlignment: z
      .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
      .meta({ description: 'The horizontal alignment of this widget.' })
      .exactOptional(),
    image: AppsDynamiteStorageImageSchema.meta({
      description:
        'Displays an image in this widget. For example, the following JSON creates an image with alternative text: ``` "image": { "imageUrl": "https://example.com/heba_salam.png" "altText": "Avatar for Heba Salam" } ```',
    }).exactOptional(),
    selectionInput: AppsDynamiteStorageSelectionInputSchema.meta({
      description:
        'Displays a switch control in this widget. For example, the following JSON creates a dropdown selection for size: ``` "switchControl": { "name": "size", "label": "Size" "type": "SelectionType.DROPDOWN", "items": [ { "text": "S", "value": "small", "selected": false }, { "text": "M", "value": "medium", "selected": true }, { "text": "L", "value": "large", "selected": false }, { "text": "XL", "value": "extra_large", "selected": false } ] } ```',
    }).exactOptional(),
    textInput: AppsDynamiteStorageTextInputSchema.meta({
      description:
        'Displays a text input in this widget. For example, the following JSON creates a text input for mail address: ``` "textInput": { "name": "mailing_address", "label": "Mailing Address" } ``` As another example, the following JSON creates a text input for programming language with static suggestions: ``` "textInput": { "name": "preferred_programing_language", "label": "Preferred Language", "initialSuggestions": { "items": [ { "text": "C++" }, { "text": "Java" }, { "text": "JavaScript" }, { "text": "Python" } ] } } ```',
    }).exactOptional(),
    textParagraph: AppsDynamiteStorageTextParagraphSchema.meta({
      description:
        'Displays a text paragraph in this widget. For example, the following JSON creates a bolded text: ``` "textParagraph": { "text": " *bold text*" } ```',
    }).exactOptional(),
  })
  .meta({ description: 'A widget is a UI element that presents texts, images, etc.' })

export type AppsDynamiteStorageWidget = z.infer<typeof AppsDynamiteStorageWidgetSchema>

export const AppsDynamiteStorageCardSectionSchema = z
  .object({
    collapsible: z
      .boolean()
      .meta({
        description:
          'Indicates whether this section is collapsible. If a section is collapsible, the description must be given.',
      })
      .exactOptional(),
    header: z
      .string()
      .meta({ description: 'The header of the section. Formatted text is supported.' })
      .exactOptional(),
    uncollapsibleWidgetsCount: z
      .int32()
      .meta({
        description:
          'The number of uncollapsible widgets. For example, when a section contains five widgets and the `numUncollapsibleWidget` is set to `2`, the first two widgets are always shown and the last three are collapsed as default. The `numUncollapsibleWidget` is taken into account only when collapsible is set to `true`.',
      })
      .exactOptional(),
    widgets: z
      .array(AppsDynamiteStorageWidgetSchema)
      .meta({ description: 'A section must contain at least 1 widget.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A section contains a collection of widgets that are rendered vertically in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties, for example, float.',
  })

export type AppsDynamiteStorageCardSection = z.infer<typeof AppsDynamiteStorageCardSectionSchema>

export const AppsDynamiteStorageCardSchema = z
  .object({
    cardActions: z
      .array(AppsDynamiteStorageCardCardActionSchema)
      .meta({
        description:
          'The actions of this card. They are added to a card\'s generated toolbar menu. For example, the following JSON constructs a card action menu with Settings and Send Feedback options: ``` "card_actions": [ { "actionLabel": "Setting", "onClick": { "action": { "functionName": "goToView", "parameters": [ { "key": "viewType", "value": "SETTING" } ], "loadIndicator": "LoadIndicator.SPINNER" } } }, { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ] ```',
      })
      .exactOptional(),
    header: AppsDynamiteStorageCardCardHeaderSchema.meta({
      description: 'The header of the card. A header usually contains a title and an image.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the card, which is used as a identifier for the card in card navigation.',
      })
      .exactOptional(),
    sections: z
      .array(AppsDynamiteStorageCardSectionSchema)
      .meta({ description: 'Sections are separated by a line divider.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A card is a UI element that can contain UI widgets such as text and images. For more information, see Cards . For example, the following JSON creates a card that has a header with the name, position, icons, and link for a contact, followed by a section with contact information like email and phone number. ``` { "header": { "title": "Heba Salam", "subtitle": "Software Engineer", "imageStyle": "ImageStyle.AVATAR", "imageUrl": "https://example.com/heba_salam.png", "imageAltText": "Avatar for Heba Salam" }, "sections" : [ { "header": "Contact Info", "widgets": [ { "decorated_text": { "icon": { "knownIcon": "EMAIL" }, "content": "heba.salam@example.com" } }, { "decoratedText": { "icon": { "knownIcon": "PERSON" }, "content": "Online" } }, { "decoratedText": { "icon": { "knownIcon": "PHONE" }, "content": "+1 (555) 555-1234" } }, { "buttons": [ { "textButton": { "text": "Share", }, "onClick": { "openLink": { "url": "https://example.com/share" } } }, { "textButton": { "text": "Edit", }, "onClick": { "action": { "function": "goToView", "parameters": [ { "key": "viewType", "value": "EDIT" } ], "loadIndicator": "LoadIndicator.SPINNER" } } } ] } ], "collapsible": true, "uncollapsibleWidgetsCount": 3 } ], "cardActions": [ { "actionLabel": "Send Feedback", "onClick": { "openLink": { "url": "https://example.com/feedback" } } } ], "name": "contact-card-K3wB6arF2H9L" } ```',
  })

export type AppsDynamiteStorageCard = z.infer<typeof AppsDynamiteStorageCardSchema>

export const AppsDynamiteV1ApiCompatV1ActionConfirmSchema = z
  .object({
    dismiss_text: z.string().meta({ description: '"Cancel" button label.' }).exactOptional(),
    ok_text: z.string().meta({ description: '"OK" button label.' }).exactOptional(),
    text: z.string().meta({ description: 'Confirmation dialog body text.' }).exactOptional(),
    title: z.string().meta({ description: 'Confirmation dialog title.' }).exactOptional(),
  })
  .meta({ description: 'Confirmation dialog config.' })

export type AppsDynamiteV1ApiCompatV1ActionConfirm = z.infer<
  typeof AppsDynamiteV1ApiCompatV1ActionConfirmSchema
>

export const AppsDynamiteV1ApiCompatV1ActionSchema = z
  .object({
    confirm: AppsDynamiteV1ApiCompatV1ActionConfirmSchema.meta({
      description: 'Confirmation dialog config.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Unique identifier for this action.' }).exactOptional(),
    style: z
      .string()
      .meta({ description: 'Button style ("default", "primary", or "danger").' })
      .exactOptional(),
    text: z.string().meta({ description: 'User-facing label for the action.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Action type - currently only "button".' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'Payload for this action. Will be sent to the action handler along with name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Interactive objects inside a message. Documentation: - https://api.slack.com/docs/message-buttons',
  })

export type AppsDynamiteV1ApiCompatV1Action = z.infer<typeof AppsDynamiteV1ApiCompatV1ActionSchema>

export const AppsDynamiteV1ApiCompatV1FieldSchema = z
  .object({
    short: z
      .boolean()
      .meta({ description: 'Whether the field can be shown side-by-side with another field.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The heading text, shown in bold.' }).exactOptional(),
    value: z.string().meta({ description: 'The text value of the field.' }).exactOptional(),
  })
  .meta({
    description:
      'A column of text in an attachment. Documentation: - https://api.slack.com/docs/message-attachments',
  })

export type AppsDynamiteV1ApiCompatV1Field = z.infer<typeof AppsDynamiteV1ApiCompatV1FieldSchema>

export const AppsDynamiteV1ApiCompatV1AttachmentSchema = z
  .object({
    actions: z
      .array(AppsDynamiteV1ApiCompatV1ActionSchema)
      .meta({ description: 'Array of actions (currently only buttons).' })
      .exactOptional(),
    attachment_type: z
      .string()
      .meta({
        description:
          'Undocumented - used in interactive button examples. The only valid value appears to be "default".',
      })
      .exactOptional(),
    author_icon: z.string().meta({ description: 'Avatar URL for the user.' }).exactOptional(),
    author_link: z
      .string()
      .meta({ description: 'URL that the user name should link to.' })
      .exactOptional(),
    author_name: z
      .string()
      .meta({ description: 'User name to display as the author of the message.' })
      .exactOptional(),
    callback_id: z
      .string()
      .meta({
        description:
          'Unique identifier for the collection of buttons within this attachment. Will be sent back to the action handler URL when a button is clicked.',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'A color "bar" to display to the left of the attachment.' })
      .exactOptional(),
    fallback: z
      .string()
      .meta({
        description: "Fallback plain-text string for clients that don't support attachments.",
      })
      .exactOptional(),
    fields: z
      .array(AppsDynamiteV1ApiCompatV1FieldSchema)
      .meta({ description: 'Columns of text inside the attachment body.' })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'A string displayed at the bottom of the attachment.' })
      .exactOptional(),
    footer_icon: z
      .string()
      .meta({ description: 'Avatar URL displayed to the left of the footer.' })
      .exactOptional(),
    image_url: z
      .string()
      .meta({ description: 'URL of an image to display in an image chip.' })
      .exactOptional(),
    mrkdwn_in: z
      .array(z.string())
      .meta({ description: 'List of fields to apply formatting to.' })
      .exactOptional(),
    pretext: z
      .string()
      .meta({ description: 'A string to show above the attachment.' })
      .exactOptional(),
    text: z.string().meta({ description: 'Main text.' }).exactOptional(),
    thumb_url: z
      .string()
      .meta({
        description: 'URL of a thumbnail image to display to the right of the attachment body.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title string of this attachment.' }).exactOptional(),
    title_link: z
      .string()
      .meta({ description: 'URL that the title string should link to.' })
      .exactOptional(),
    ts: z.int32().meta({ description: 'UNIX timestamp of the attachment.' }).exactOptional(),
  })
  .meta({
    description:
      'Richly formatted attachments. Documentation: - https://api.slack.com/docs/message-attachments',
  })

export type AppsDynamiteV1ApiCompatV1Attachment = z.infer<
  typeof AppsDynamiteV1ApiCompatV1AttachmentSchema
>

export const GoogleChatV1WidgetMarkupFormActionActionParameterSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The name of the parameter for the action script.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the parameter.' }).exactOptional(),
  })
  .meta({
    description:
      'List of string parameters to supply when the action method is invoked. For example, consider three snooze buttons: snooze now, snooze 1 day, snooze next week. You might use action method = snooze(), passing the snooze type and snooze time in the list of string parameters.',
  })

export type GoogleChatV1WidgetMarkupFormActionActionParameter = z.infer<
  typeof GoogleChatV1WidgetMarkupFormActionActionParameterSchema
>

export const GoogleChatV1WidgetMarkupFormActionSchema = z
  .object({
    actionMethodName: z
      .string()
      .meta({
        description:
          'The method name is used to identify which part of the form triggered the form submission. This information is echoed back to the Chat app as part of the card click event. The same method name can be used for several elements that trigger a common behavior if desired.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleChatV1WidgetMarkupFormActionActionParameterSchema)
      .meta({ description: 'List of action parameters.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A form action describes the behavior when the form is submitted. For example, an Apps Script can be invoked to handle the form.',
  })

export type GoogleChatV1WidgetMarkupFormAction = z.infer<
  typeof GoogleChatV1WidgetMarkupFormActionSchema
>

export const GoogleChatV1WidgetMarkupOpenLinkSchema = z
  .object({ url: z.string().meta({ description: 'The URL to open.' }).exactOptional() })
  .meta({ description: 'A link that opens a new window.' })

export type GoogleChatV1WidgetMarkupOpenLink = z.infer<
  typeof GoogleChatV1WidgetMarkupOpenLinkSchema
>

export const GoogleChatV1WidgetMarkupOnClickSchema = z
  .object({
    action: GoogleChatV1WidgetMarkupFormActionSchema.meta({
      description: 'A form action will be triggered by this onclick if specified.',
    }).exactOptional(),
    openLink: GoogleChatV1WidgetMarkupOpenLinkSchema.meta({
      description: 'This onclick triggers an open link action if specified.',
    }).exactOptional(),
  })
  .meta({ description: 'An onclick action (e.g. open a link).' })

export type GoogleChatV1WidgetMarkupOnClick = z.infer<typeof GoogleChatV1WidgetMarkupOnClickSchema>

export const GoogleChatV1ContextualAddOnMarkupCardCardActionSchema = z
  .object({
    actionLabel: z
      .string()
      .meta({ description: 'The label used to be displayed in the action menu item.' })
      .exactOptional(),
    onClick: GoogleChatV1WidgetMarkupOnClickSchema.meta({
      description: 'The onclick action for this action item.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser. Not supported by Google Chat apps.',
  })

export type GoogleChatV1ContextualAddOnMarkupCardCardAction = z.infer<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardActionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema = z.object({
  imageStyle: z
    .enum(['IMAGE_STYLE_UNSPECIFIED', 'IMAGE', 'AVATAR'])
    .meta({ description: "The image's type (e.g. square border or circular border)." })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({ description: 'The URL of the image in the card header.' })
    .exactOptional(),
  subtitle: z.string().meta({ description: 'The subtitle of the card header.' }).exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines.',
    })
    .exactOptional(),
})

export type GoogleChatV1ContextualAddOnMarkupCardCardHeader = z.infer<
  typeof GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema
>

export const GoogleChatV1WidgetMarkupImageButtonSchema = z
  .object({
    icon: z
      .enum([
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
      ])
      .meta({
        description: 'The icon specified by an enum that indices to an icon provided by Chat API.',
      })
      .exactOptional(),
    iconUrl: z.string().meta({ description: 'The icon specified by a URL.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of this image_button which will be used for accessibility. Default value will be provided if developers don't specify.",
      })
      .exactOptional(),
    onClick: GoogleChatV1WidgetMarkupOnClickSchema.meta({
      description: 'The onclick action.',
    }).exactOptional(),
  })
  .meta({ description: 'An image button with an onclick action.' })

export type GoogleChatV1WidgetMarkupImageButton = z.infer<
  typeof GoogleChatV1WidgetMarkupImageButtonSchema
>

export const GoogleChatV1WidgetMarkupTextButtonSchema = z
  .object({
    onClick: GoogleChatV1WidgetMarkupOnClickSchema.meta({
      description: 'The onclick action of the button.',
    }).exactOptional(),
    text: z.string().meta({ description: 'The text of the button.' }).exactOptional(),
  })
  .meta({ description: 'A button with text and onclick action.' })

export type GoogleChatV1WidgetMarkupTextButton = z.infer<
  typeof GoogleChatV1WidgetMarkupTextButtonSchema
>

export const GoogleChatV1WidgetMarkupButtonSchema = z
  .object({
    imageButton: GoogleChatV1WidgetMarkupImageButtonSchema.meta({
      description: 'A button with image and onclick action.',
    }).exactOptional(),
    textButton: GoogleChatV1WidgetMarkupTextButtonSchema.meta({
      description: 'A button with text and onclick action.',
    }).exactOptional(),
  })
  .meta({ description: 'A button. Can be a text button or an image button.' })

export type GoogleChatV1WidgetMarkupButton = z.infer<typeof GoogleChatV1WidgetMarkupButtonSchema>

export const GoogleChatV1WidgetMarkupImageSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({
        description:
          "The aspect ratio of this image (width/height). This field allows clients to reserve the right height for the image while waiting for it to load. It's not meant to override the native aspect ratio of the image. If unset, the server fills it by prefetching the image.",
      })
      .exactOptional(),
    imageUrl: z.string().meta({ description: 'The URL of the image.' }).exactOptional(),
    onClick: GoogleChatV1WidgetMarkupOnClickSchema.meta({
      description: 'The onclick action.',
    }).exactOptional(),
  })
  .meta({ description: 'An image that is specified by a URL and can have an onclick action.' })

export type GoogleChatV1WidgetMarkupImage = z.infer<typeof GoogleChatV1WidgetMarkupImageSchema>

export const GoogleChatV1WidgetMarkupKeyValueSchema = z
  .object({
    bottomLabel: z
      .string()
      .meta({ description: 'The text of the bottom label. Formatted text supported.' })
      .exactOptional(),
    button: GoogleChatV1WidgetMarkupButtonSchema.meta({
      description: 'A button that can be clicked to trigger an action.',
    }).exactOptional(),
    content: z
      .string()
      .meta({
        description: 'The text of the content. Formatted text supported and always required.',
      })
      .exactOptional(),
    contentMultiline: z
      .boolean()
      .meta({ description: 'If the content should be multiline.' })
      .exactOptional(),
    icon: z
      .enum([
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
      ])
      .meta({
        description:
          'An enum value that will be replaced by the Chat API with the corresponding icon image.',
      })
      .exactOptional(),
    iconUrl: z.string().meta({ description: 'The icon specified by a URL.' }).exactOptional(),
    onClick: GoogleChatV1WidgetMarkupOnClickSchema.meta({
      description:
        'The onclick action. Only the top label, bottom label and content region are clickable.',
    }).exactOptional(),
    topLabel: z
      .string()
      .meta({ description: 'The text of the top label. Formatted text supported.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A UI element contains a key (label) and a value (content). And this element may also contain some actions such as onclick button.',
  })

export type GoogleChatV1WidgetMarkupKeyValue = z.infer<
  typeof GoogleChatV1WidgetMarkupKeyValueSchema
>

export const GoogleChatV1WidgetMarkupTextParagraphSchema = z
  .object({ text: z.string().exactOptional() })
  .meta({ description: 'A paragraph of text. Formatted text supported.' })

export type GoogleChatV1WidgetMarkupTextParagraph = z.infer<
  typeof GoogleChatV1WidgetMarkupTextParagraphSchema
>

export const GoogleChatV1WidgetMarkupSchema = z
  .object({
    buttons: z
      .array(GoogleChatV1WidgetMarkupButtonSchema)
      .meta({
        description:
          'A list of buttons. Buttons is also oneof data and only one of these fields should be set.',
      })
      .exactOptional(),
    image: GoogleChatV1WidgetMarkupImageSchema.meta({
      description: 'Display an image in this widget.',
    }).exactOptional(),
    keyValue: GoogleChatV1WidgetMarkupKeyValueSchema.meta({
      description: 'Display a key value item in this widget.',
    }).exactOptional(),
    textParagraph: GoogleChatV1WidgetMarkupTextParagraphSchema.meta({
      description: 'Display a text paragraph in this widget.',
    }).exactOptional(),
  })
  .meta({ description: 'A widget is a UI element that presents texts, images, etc.' })

export type GoogleChatV1WidgetMarkup = z.infer<typeof GoogleChatV1WidgetMarkupSchema>

export const GoogleChatV1ContextualAddOnMarkupCardSectionSchema = z
  .object({
    header: z
      .string()
      .meta({ description: 'The header of the section, text formatted supported.' })
      .exactOptional(),
    widgets: z
      .array(GoogleChatV1WidgetMarkupSchema)
      .meta({ description: 'A section must contain at least 1 widget.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A section contains a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, cards have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  })

export type GoogleChatV1ContextualAddOnMarkupCardSection = z.infer<
  typeof GoogleChatV1ContextualAddOnMarkupCardSectionSchema
>

export const GoogleChatV1ContextualAddOnMarkupCardSchema = z
  .object({
    cardActions: z
      .array(GoogleChatV1ContextualAddOnMarkupCardCardActionSchema)
      .meta({ description: 'The actions of this card.' })
      .exactOptional(),
    header: GoogleChatV1ContextualAddOnMarkupCardCardHeaderSchema.meta({
      description: 'The header of the card. A header usually contains a title and an image.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of the card.' }).exactOptional(),
    sections: z
      .array(GoogleChatV1ContextualAddOnMarkupCardSectionSchema)
      .meta({ description: 'Sections are separated by a line divider.' })
      .exactOptional(),
  })
  .meta({
    description: 'A card is a UI element that can contain UI widgets such as texts, images.',
  })

export type GoogleChatV1ContextualAddOnMarkupCard = z.infer<
  typeof GoogleChatV1ContextualAddOnMarkupCardSchema
>

export const GoogleChatV1ContextualAddOnMarkupSchema = z
  .object({
    cards: z
      .array(GoogleChatV1ContextualAddOnMarkupCardSchema)
      .meta({
        description: 'A list of cards. A card must contain a header and at least 1 section.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The markup for developers to specify the contents of a contextual AddOn.' })

export type GoogleChatV1ContextualAddOnMarkup = z.infer<
  typeof GoogleChatV1ContextualAddOnMarkupSchema
>

export const FormActionSchema = z.object({
  actionMethodName: z
    .string()
    .meta({
      description:
        "Apps script function that should be invoked in the developer's apps script when the containing element is clicked/activated.",
    })
    .exactOptional(),
  loadIndicator: z.enum(['SPINNER', 'NONE']).exactOptional(),
  parameters: z.array(ActionParameterSchema).exactOptional(),
  persistValues: z
    .boolean()
    .meta({
      description:
        'Indicates whether form values persist after the action. When false, the Apps Script is responsible for persisting values, by setting any form field values using the formInputs in the event. Disabling this behavior can be used if the add-on needs the ability to clear form fields, for example, as with persistent values, there is no means for clearing existing values. When disabling persistent values, it is strongly recommended that the add-on use LoadIndicator.SPINNER for all events, as this locks the UI to ensure no changes are made by the user while the action is being processed. When using LoadIndicator.NONE for any of the actions, persistent values are recommended, as it ensures that any changes made by the user after form / on change actions are sent to the server are not overwritten by the response. Persistent values disabled by default. While we recommend persistent values be used in the typical use case, we do not enable by default, as doing so would change the current behavior of existing add-ons in prod.',
    })
    .exactOptional(),
})

export type FormAction = z.infer<typeof FormActionSchema>

export const OpenLinkSchema = z.object({
  loadIndicator: z
    .enum(['NONE', 'SPINNER'])
    .meta({ description: 'Next available ID: 5' })
    .exactOptional(),
  onClose: z.enum(['NOTHING', 'RELOAD_ADD_ON']).exactOptional(),
  openAs: z.enum(['FULL_SIZE', 'OVERLAY']).exactOptional(),
  url: z.string().exactOptional(),
})

export type OpenLink = z.infer<typeof OpenLinkSchema>

export const OnClickSchema = z.object({
  action: FormActionSchema.exactOptional(),
  link: z
    .string()
    .meta({
      description:
        'This can be used as a short form for OpenLink with the default OpenAs and OnClose. It may be undeprecated if this proves to be handy for developers.',
    })
    .exactOptional(),
  openLink: OpenLinkSchema.exactOptional(),
  openLinkAction: FormActionSchema.meta({
    description:
      'An add-on triggers this action when the form action needs to open a link. This differs from the open_link above in that this needs to talk to server to get the link. Thus some preparation work is required for web client to do before the open link action response comes back.',
  }).exactOptional(),
})

export type OnClick = z.infer<typeof OnClickSchema>

export const CardActionSchema = z
  .object({
    actionLabel: z
      .string()
      .meta({ description: 'The label used to be displayed in the action menu item.' })
      .exactOptional(),
    onClick: OnClickSchema.exactOptional(),
  })
  .meta({
    description:
      'When an AddOn Card is shown in detailed view, a card action is the action associated with the card. For an invoice card, a typical action would be: delete invoice, email invoice or open the invoice in browser.',
  })

export type CardAction = z.infer<typeof CardActionSchema>

export const ImageButtonSchema = z.object({
  icon: z
    .enum([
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
    ])
    .exactOptional(),
  iconUrl: z.string().exactOptional(),
  name: z.string().exactOptional(),
  onClick: OnClickSchema.exactOptional(),
})

export type ImageButton = z.infer<typeof ImageButtonSchema>

export const TextButtonSchema = z.object({
  altText: z
    .string()
    .meta({ description: 'The alternative text used for accessibility Next field number: 7.' })
    .exactOptional(),
  backgroundColor: z
    .string()
    .meta({
      description:
        "Optional color of the button's background in RAISE mode. The default is the secondary color from addon's manifest.",
    })
    .exactOptional(),
  disabled: z.boolean().exactOptional(),
  onClick: OnClickSchema.exactOptional(),
  style: z.enum(['UNSPECIFIED', 'TEXT', 'FILLED']).exactOptional(),
  text: z.string().meta({ description: 'Text color can be set via HTML markup.' }).exactOptional(),
})

export type TextButton = z.infer<typeof TextButtonSchema>

export const ButtonSchema = z.object({
  imageButton: ImageButtonSchema.exactOptional(),
  textButton: TextButtonSchema.exactOptional(),
})

export type Button = z.infer<typeof ButtonSchema>

export const FixedFooterSchema = z
  .object({
    buttons: z.array(ButtonSchema).exactOptional(),
    primaryButton: TextButtonSchema.exactOptional(),
    secondaryButton: TextButtonSchema.exactOptional(),
  })
  .meta({ description: 'A persistent (sticky) footer that is added to the bottom of the card.' })

export type FixedFooter = z.infer<typeof FixedFooterSchema>

export const CardHeaderSchema = z.object({
  imageAltText: z
    .string()
    .meta({
      description: 'The alternative text of this image which will be used for accessibility.',
    })
    .exactOptional(),
  imageStyle: z
    .enum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'])
    .exactOptional(),
  imageUrl: z.string().exactOptional(),
  subtitle: z.string().exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title must be specified. The header has a fixed height: if both a title and subtitle is specified, each will take up 1 line. If only the title is specified, it will take up both lines. The header is rendered in collapsed and detailed view.',
    })
    .exactOptional(),
})

export type CardHeader = z.infer<typeof CardHeaderSchema>

export const DateTimePickerSchema = z.object({
  label: z
    .string()
    .meta({ description: 'The label for the field, which is displayed to the user.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the text field which is used in FormInput, and uniquely identifies this input.',
    })
    .exactOptional(),
  onChange: FormActionSchema.meta({
    description:
      'Triggered when the user clicks on the Save, or Clear button from the date / time picker dialog. Will only be triggered if the value changed as a result of the Save / Clear operation.',
  }).exactOptional(),
  timezoneOffsetDate: z
    .int32()
    .meta({
      description:
        "The number representing the time-zone offset from UTC, in minutes. If set, the value_ms_epoch will be displayed in the specified time zone. If not set, it will use the user's timezone setting in client side.",
    })
    .exactOptional(),
  type: z
    .enum(['UNSPECIFIED_TYPE', 'DATE_AND_TIME', 'DATE_ONLY', 'TIME_ONLY'])
    .meta({ description: 'The type of the DateTimePicker.' })
    .exactOptional(),
  valueMsEpoch: z
    .string()
    .meta({
      description:
        'The value to display which can be the default value before user input or previous user input. It is represented in milliseconds (Epoch time). - For DATE_AND_TIME type, the full epoch value is used. - For DATE_ONLY type, only date of the epoch time is used. - For TIME_ONLY type, only time of the epoch time is used. For example, you can set epoch time to 3 * 60 * 60 * 1000 to represent 3am.',
    })
    .exactOptional(),
})

export type DateTimePicker = z.infer<typeof DateTimePickerSchema>

export const DividerSchema = z.object({})

export type Divider = z.infer<typeof DividerSchema>

export const BorderStyleSchema = z
  .object({
    cornerRadius: z
      .int32()
      .meta({ description: 'The corner radius for the border.' })
      .exactOptional(),
    strokeColor: z
      .string()
      .meta({ description: 'The colors to use when the type is STROKE.' })
      .exactOptional(),
    type: z
      .enum(['BORDER_TYPE_NOT_SET', 'NO_BORDER', 'STROKE'])
      .meta({ description: 'The border type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a complete border style that can be applied to widgets.' })

export type BorderStyle = z.infer<typeof BorderStyleSchema>

export const ImageCropStyleSchema = z
  .object({
    aspectRatio: z
      .number()
      .meta({ description: 'The aspect ratio to use if the crop type is RECTANGLE_CUSTOM.' })
      .exactOptional(),
    type: z
      .enum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'])
      .meta({ description: 'The crop type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a crop style that can be applied to an image.' })

export type ImageCropStyle = z.infer<typeof ImageCropStyleSchema>

export const ImageComponentSchema = z
  .object({
    altText: z.string().exactOptional(),
    borderStyle: BorderStyleSchema.exactOptional(),
    cropStyle: ImageCropStyleSchema.exactOptional(),
    imageUrl: z.string().exactOptional(),
  })
  .meta({
    description:
      'NOTE: Through future refactoring work, this image component will eventually be used in the Image widget, and will likely replace the Icon proto as well.',
  })

export type ImageComponent = z.infer<typeof ImageComponentSchema>

export const GridItemSchema = z.object({
  identifier: z
    .string()
    .meta({
      description:
        "A user-specified identifier for this grid item. This identifier will be returned in the parent Grid's on_click callback's parameters.",
    })
    .exactOptional(),
  image: ImageComponentSchema.exactOptional(),
  layout: z.enum(['NOT_SET', 'TEXT_BELOW', 'TEXT_ABOVE']).exactOptional(),
  subtitle: z.string().exactOptional(),
  textAlignment: z
    .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
    .exactOptional(),
  title: z.string().meta({ description: 'Text properties.' }).exactOptional(),
})

export type GridItem = z.infer<typeof GridItemSchema>

export const GridSchema = z.object({
  borderStyle: BorderStyleSchema.meta({
    description: 'The border style to apply to each grid item.',
  }).exactOptional(),
  items: z
    .array(GridItemSchema)
    .meta({ description: 'The items to display in the grid.' })
    .exactOptional(),
  numColumns: z
    .int32()
    .meta({
      description:
        'The number of columns to display in the grid. Note that a default value will be used if this field is not specified, and that default value will be different depending on where the grid is shown (dialog vs companion).',
    })
    .exactOptional(),
  onClick: OnClickSchema.meta({
    description:
      "This callback will be reused by each individual GridItem, but with the item's identifier and index in the items list added to the callback's parameters.",
  }).exactOptional(),
  title: z
    .string()
    .meta({ description: 'The text to display in the grid header.' })
    .exactOptional(),
})

export type Grid = z.infer<typeof GridSchema>

export const ImageSchema = z.object({
  altText: z
    .string()
    .meta({
      description: 'The alternative text of this image which will be used for accessibility.',
    })
    .exactOptional(),
  aspectRatio: z
    .number()
    .meta({ description: 'The aspect ratio of this image (width/height).' })
    .exactOptional(),
  imageUrl: z
    .string()
    .meta({
      description:
        'Image url specified by developers. Server side, we will wrap with FIFE so client apps can configure size/cropping/etc.',
    })
    .exactOptional(),
  onClick: OnClickSchema.exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const ImageKeyValueSchema = z
  .object({
    icon: z
      .enum([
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
      ])
      .exactOptional(),
    iconUrl: z.string().exactOptional(),
    onClick: OnClickSchema.exactOptional(),
    text: z.string().exactOptional(),
  })
  .meta({ description: 'This is deprecated and please use KeyValue.' })

export type ImageKeyValue = z.infer<typeof ImageKeyValueSchema>

export const IconImageSchema = z.object({
  altText: z
    .string()
    .meta({
      description: 'The alternative text of this icon_url which will be used for accessibility.',
    })
    .exactOptional(),
  icon: z
    .enum([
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
    ])
    .exactOptional(),
  iconUrl: z.string().exactOptional(),
  imageStyle: z
    .enum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'])
    .meta({
      description:
        'The image cropping style. Note that icons with a CIRCLE style are rendered larger than the default icon size.',
    })
    .exactOptional(),
})

export type IconImage = z.infer<typeof IconImageSchema>

export const SwitchWidgetSchema = z.object({
  controlType: z.enum(['UNSPECIFIED', 'SWITCH', 'CHECKBOX']).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the switch widget which is will be used in FormInput.' })
    .exactOptional(),
  onChange: FormActionSchema.exactOptional(),
  selected: z.boolean().exactOptional(),
  value: z
    .string()
    .meta({ description: 'The value is what is passed back in apps script callback.' })
    .exactOptional(),
})

export type SwitchWidget = z.infer<typeof SwitchWidgetSchema>

export const KeyValueSchema = z.object({
  bottomLabel: z.string().meta({ description: 'Formatted text supported.' }).exactOptional(),
  button: ButtonSchema.exactOptional(),
  content: z
    .string()
    .meta({ description: 'Formatted text supported and always required.' })
    .exactOptional(),
  contentMultiline: z.boolean().exactOptional(),
  endIcon: IconImageSchema.exactOptional(),
  icon: z
    .enum([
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
    ])
    .exactOptional(),
  iconAltText: z
    .string()
    .meta({
      description: 'The alternative text of this icon_url which will be used for accessibility.',
    })
    .exactOptional(),
  iconUrl: z.string().exactOptional(),
  imageStyle: z
    .enum(['CROP_TYPE_NOT_SET', 'SQUARE', 'CIRCLE', 'RECTANGLE_CUSTOM', 'RECTANGLE_4_3'])
    .exactOptional(),
  onClick: OnClickSchema.meta({
    description: 'Only the top/bottom label + content region is clickable.',
  }).exactOptional(),
  startIcon: IconImageSchema.meta({
    description: 'The optional icon to display before the text content.',
  }).exactOptional(),
  switchWidget: SwitchWidgetSchema.exactOptional(),
  topLabel: z.string().meta({ description: 'Formatted text supported.' }).exactOptional(),
})

export type KeyValue = z.infer<typeof KeyValueSchema>

export const MenuItemSchema = z.object({
  selected: z.boolean().exactOptional(),
  text: z.string().meta({ description: 'The text to be displayed.' }).exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
    })
    .exactOptional(),
})

export type MenuItem = z.infer<typeof MenuItemSchema>

export const MenuSchema = z
  .object({
    items: z.array(MenuItemSchema).exactOptional(),
    label: z
      .string()
      .meta({ description: 'Label used to be displayed ahead of the menu. It is optional.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the text field which is will be used in FormInput.' })
      .exactOptional(),
    onChange: FormActionSchema.meta({
      description:
        'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
    }).exactOptional(),
  })
  .meta({
    description: 'This is deprecated and please use SelectionControl by setting type to DROPDOWN.',
  })

export type Menu = z.infer<typeof MenuSchema>

export const SelectionItemSchema = z.object({
  selected: z
    .boolean()
    .meta({
      description:
        'If more than one items are selected for RADIO_BUTTON and DROPDOWN, the first selected item is treated as sElected and the after ones are all ignored.',
    })
    .exactOptional(),
  text: z.string().meta({ description: 'The text to be displayed.' }).exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'The value associated with this item which will be sent back to app scripts. Client should use as a form input value.',
    })
    .exactOptional(),
})

export type SelectionItem = z.infer<typeof SelectionItemSchema>

export const SelectionControlSchema = z.object({
  items: z
    .array(SelectionItemSchema)
    .meta({ description: 'For radio button, at most one of the items will be selected.' })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description: 'Label used to be displayed ahead of the selection control. It is optional.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the text field which is will be used in FormInput.' })
    .exactOptional(),
  onChange: FormActionSchema.meta({
    description:
      'If specified, form is submitted when selection changed. If not specified, developer will need to specify a separate button.',
  }).exactOptional(),
  type: z.enum(['CHECK_BOX', 'RADIO_BUTTON', 'SWITCH', 'DROPDOWN']).exactOptional(),
})

export type SelectionControl = z.infer<typeof SelectionControlSchema>

export const AutoCompleteItemSchema = z.object({ text: z.string().exactOptional() })

export type AutoCompleteItem = z.infer<typeof AutoCompleteItemSchema>

export const AutoCompleteSchema = z.object({
  items: z.array(AutoCompleteItemSchema).exactOptional(),
})

export type AutoComplete = z.infer<typeof AutoCompleteSchema>

export const TextFieldSchema = z.object({
  autoComplete: AutoCompleteSchema.meta({
    description: 'The initial set of auto complete items without any user input.',
  }).exactOptional(),
  autoCompleteCallback: FormActionSchema.meta({
    description:
      "The refresh function which returns AutoComplete based on the user's input text. If the callback is not specified, auto complete will be purely done in client side based on the auto_complete items.",
  }).exactOptional(),
  autoCompleteMultipleSelections: z
    .boolean()
    .meta({ description: 'When set to true, a user can input multiple auto-complet items.' })
    .exactOptional(),
  hintText: z.string().exactOptional(),
  label: z
    .string()
    .meta({
      description: 'One of label or hint_text is required to be specified by the developers.',
    })
    .exactOptional(),
  maxLines: z.int32().exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the text field which is will be used in FormInput.' })
    .exactOptional(),
  onChange: FormActionSchema.exactOptional(),
  type: z.enum(['SINGLE_LINE', 'MULTIPLE_LINE']).exactOptional(),
  value: z
    .string()
    .meta({ description: 'The default value when no input from user.' })
    .exactOptional(),
})

export type TextField = z.infer<typeof TextFieldSchema>

export const TextKeyValueSchema = z
  .object({
    key: z.string().exactOptional(),
    onClick: OnClickSchema.exactOptional(),
    text: z.string().exactOptional(),
  })
  .meta({ description: 'This is deprecated and please use KeyValue.' })

export type TextKeyValue = z.infer<typeof TextKeyValueSchema>

export const TextParagraphSchema = z.object({ text: z.string().exactOptional() })

export type TextParagraph = z.infer<typeof TextParagraphSchema>

export const WidgetMarkupSchema = z.object({
  buttons: z
    .array(ButtonSchema)
    .meta({ description: 'buttons is also oneof data and only one of these fields should be set.' })
    .exactOptional(),
  dateTimePicker: DateTimePickerSchema.exactOptional(),
  divider: DividerSchema.exactOptional(),
  grid: GridSchema.exactOptional(),
  horizontalAlignment: z
    .enum(['HORIZONTAL_ALIGNMENT_UNSPECIFIED', 'START', 'CENTER', 'END'])
    .meta({ description: 'The horizontal alignment of this widget.' })
    .exactOptional(),
  image: ImageSchema.exactOptional(),
  imageKeyValue: ImageKeyValueSchema.exactOptional(),
  keyValue: KeyValueSchema.exactOptional(),
  menu: MenuSchema.meta({ description: 'Input Widgets' }).exactOptional(),
  selectionControl: SelectionControlSchema.exactOptional(),
  textField: TextFieldSchema.exactOptional(),
  textKeyValue: TextKeyValueSchema.exactOptional(),
  textParagraph: TextParagraphSchema.meta({ description: 'Read-only Widgets' }).exactOptional(),
})

export type WidgetMarkup = z.infer<typeof WidgetMarkupSchema>

export const SectionSchema = z
  .object({
    collapsable: z
      .boolean()
      .meta({
        description:
          'Indicating whether this section is collapsable. If a section is collapsable, the description must be given.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The header of the section, text formatted supported.' })
      .exactOptional(),
    numUncollapsableWidgets: z
      .int32()
      .meta({
        description:
          'The number of uncollapsable widgets. For example, when a section contains 5 widgets and the num_uncollapsable_widget are set to be 2, The first 2 widgets will always shown and the last 3 is collapsed as default. Only when collapsable is set to be true, the num_uncollapsable_widget will be taken into account.',
      })
      .exactOptional(),
    widgets: z
      .array(WidgetMarkupSchema)
      .meta({ description: 'A section must contain at least 1 widget.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Sections are separated by a line divider. They contain a collection of widgets that are rendered (vertically) in the order that they are specified. Across all platforms, AddOns have a narrow fixed width, so there is currently no need for layout properties (e.g. float).',
  })

export type Section = z.infer<typeof SectionSchema>

export const CardSchema = z.object({
  cardActions: z.array(CardActionSchema).exactOptional(),
  displayStyle: z.enum(['DISPLAY_STYLE_UNSPECIFIED', 'PEEK', 'REPLACE']).exactOptional(),
  fixedFooter: FixedFooterSchema.exactOptional(),
  header: CardHeaderSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the card used in CardNavigation.pop_to_card_name.' })
    .exactOptional(),
  peekCardHeader: CardHeaderSchema.meta({
    description:
      'When displaying contextual content, the peek card header acts as a placeholder so that the user can navigate forward between the homepage cards and the contextual cards.',
  }).exactOptional(),
  sections: z.array(SectionSchema).exactOptional(),
})

export type Card = z.infer<typeof CardSchema>

export const ToolbarSchema = z
  .object({
    color: z
      .string()
      .meta({ description: 'Background color of the toolbar in RBG hex representation.' })
      .exactOptional(),
    iconUrl: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({
    description:
      'The Toolbar markup has been deprecated. The information is now specified in the manifest.',
  })

export type Toolbar = z.infer<typeof ToolbarSchema>

export const ContextualAddOnMarkupSchema = z
  .object({
    cards: z
      .array(CardSchema)
      .meta({ description: 'A card must contain a header and at least 1 section.' })
      .exactOptional(),
    toolbar: ToolbarSchema.meta({ description: 'Deprecated.' }).exactOptional(),
  })
  .meta({
    description:
      'The markup for developers to specify the contents of a contextual AddOn. A contextual AddOn is triggered in context of an email. For that email, there can be N items that are associated with the email (e.g. contacts, sales lead, meeting information). Each item is represented as a "card". A card has two views, collapsed and detailed. If there are more than 1 card, the cards are show as a list of collapsed views. The end user can expand into the detailed view for each of those cards. In the detailed view, developers have the freedom to use a variety of "widgets" to construct it. The model here is to restrict (make consistent for end users) the navigation of the N cards but providing developers the freedom to build the detailed view that can best represent their use case/content. Go http://go/aoig-widgets1 to see the mocks. Post v1, we plan to support new AddOn use cases that will require different and separate \'templates\'. For example, a compose triggered AddOn which will support a new set of use cases with different user interaction patterns. As a result, we will likely need a very different template than this one.',
  })

export type ContextualAddOnMarkup = z.infer<typeof ContextualAddOnMarkupSchema>

export const AttachmentSchema = z
  .object({
    addOnData: GoogleChatV1ContextualAddOnMarkupSchema.meta({
      description: 'Revised version of Gmail AddOn attachment approved by API design review.',
    }).exactOptional(),
    appId: UserIdSchema.meta({
      description:
        'The userId for the bot/app that created this data, to be used for attribution of attachments when the attachment was not created by the message sender.',
    }).exactOptional(),
    attachmentId: z
      .string()
      .meta({ description: 'To identify an attachment within repeated in a message' })
      .exactOptional(),
    cardAddOnData: AppsDynamiteStorageCardSchema.meta({
      description: 'Card AddOn attachment with the possibility for specifying editable widgets.',
    }).exactOptional(),
    deprecatedAddOnData: ContextualAddOnMarkupSchema.meta({
      description: 'Deprecated version of Gmail AddOn attachment.',
    }).exactOptional(),
    slackData: AppsDynamiteV1ApiCompatV1AttachmentSchema.meta({
      description: 'Slack attachment.',
    }).exactOptional(),
    slackDataImageUrlHeight: z
      .int32()
      .meta({
        description:
          'The height of image url as fetched by fife. This field is asynchronously filled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Attachments that follow the message text.' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const CaribouAttributeValueSchema = z.object({
  booleanValue: z
    .boolean()
    .meta({ description: 'Tags 1 through 15 are reserved for the most commonly used fields.' })
    .exactOptional(),
  intValue: z.int32().exactOptional(),
  longValue: z.string().exactOptional(),
  rawByteValue: z
    .string()
    .meta({
      description:
        'Generally, applications should avoid storing raw bytes and instead store structured data as protocol buffer extensions. This both reduces the amount of ad-hoc attribute parsing code as well as eliminates an intermediate copy of the data when deserializing the value. The rawByteValue field is mainly provided for compatibility with attributes stored before the introduction of the Attribute.Value.',
    })
    .exactOptional(),
  stringValue: z.string().exactOptional(),
})

export type CaribouAttributeValue = z.infer<typeof CaribouAttributeValueSchema>

export const AttributeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute. Required - If a write is attempted with an empty string, the server will return an error.',
      })
      .exactOptional(),
    value: CaribouAttributeValueSchema.exactOptional(),
  })
  .meta({
    description:
      'An Attribute is a piece of data attached an Item. Attributes are opaque to the Starbox and have no effect on, nor are they effected by, message storage, indexing, or search. ',
  })

export type Attribute = z.infer<typeof AttributeSchema>

export const MultiKeySchema = z
  .object({
    clientAssignedPermId: z
      .string()
      .meta({ description: 'A client-assigned string based key.' })
      .exactOptional(),
    serverId: z
      .string()
      .meta({
        description:
          'A server-assigned ID. This ID must be used only by Gmail and is constructed using millesecond ts << 20 + randomness. The ID affects the sort order of the index.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A union-like type for identifiying an object in storage. MultiKeys contain multiple key fields, each in a separate key space. At least one key field must be set. More than one key field may be set as long as all key values refer to the same object. All objects in storage have unique server_id keys. All MultiKeys returned from storage to storage clients will always have the server_id field set. When creating an object, if a MultiKey without a server_id is supplied to storage, the storage system will auto-assign a server ID to the new object. For all other storage requests (i.e. those not creating new objects), clients may omit server_id (as long as they supply another key). Instead of server ids, clients can specify string based client_assigned_perm_id keys. Mail message drafts are a prime example of these kinds of objects. Each time a user saves a new version of a draft, the storage system needs to create a new object with the updated draft content and needs to delete the object containing the old content. The new object gets a new SERVER_ID but should get the same CLIENT_ASSIGNED_PERM_ID as the now-deleted object containing the old content. Carrying forward the perm ID allows it to be used to consistently refer to the same logical object across revisions. These perm IDs save sync clients from having to deal with changing object IDs. For example, assume there\'s a mail message in storage with SERVER_ID = 123 and CLIENT_ASSIGNED_PERM_ID = "foo". The following are all valid ways of addressing the object using MultiKeys: 1) MultiKey { server_id = 123 } 2) MultiKey { server_id = 123, client_assigned_perm_id = "foo" } 3) MultiKey { client_assigned_perm_id = "foo" } Multikeys are never serialized in the storage. The individual keys are extracted and processed separately. Both the integer ids as well as string ids are indexed for efficient retrieval using the same fields in the backend. See go/tingle-multikeys for more information on background and motivation.',
  })

export type MultiKey = z.infer<typeof MultiKeySchema>

export const AttributeRemovedSchema = z
  .object({
    attributeId: z.string().exactOptional(),
    messageKeys: z.array(MultiKeySchema).exactOptional(),
  })
  .meta({
    description: 'An attribute was deleted from some (subset of the) messages in this thread.',
  })

export type AttributeRemoved = z.infer<typeof AttributeRemovedSchema>

export const AttributeSetSchema = z
  .object({
    attributeId: z.string().exactOptional(),
    attributeValue: z
      .string()
      .meta({
        description:
          'The serialized attribute_value as persisted in the storage layer. The application is responsible for deserializing it to an Attribute.Value if appropriate.',
      })
      .exactOptional(),
    messageKeys: z.array(MultiKeySchema).exactOptional(),
  })
  .meta({ description: 'An attribute was added to some (subset of the) messages in this thread.' })

export type AttributeSet = z.infer<typeof AttributeSetSchema>

export const AttributesSchema = z.object({ attribute: z.array(AttributeSchema).exactOptional() })

export type Attributes = z.infer<typeof AttributesSchema>

export const AuditLoggingSettingsSchema = z
  .object({
    logAdminReadActions: z
      .boolean()
      .meta({
        description:
          'Indicates whether audit logging is on/off for admin activity read APIs i.e. Get/List DataSources, Get/List SearchApplications etc.',
      })
      .exactOptional(),
    logDataReadActions: z
      .boolean()
      .meta({
        description:
          'Indicates whether audit logging is on/off for data access read APIs i.e. ListItems, GetItem etc.',
      })
      .exactOptional(),
    logDataWriteActions: z
      .boolean()
      .meta({
        description:
          'Indicates whether audit logging is on/off for data access write APIs i.e. IndexItem etc.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The resource name of the GCP Project to store audit logs. Cloud audit logging will be enabled after project_name has been updated through CustomerService. Format: projects/{project_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the settings for Cloud audit logging' })

export type AuditLoggingSettings = z.infer<typeof AuditLoggingSettingsSchema>

export const EventAnnotationSchema = z.object({
  type: z.int32().exactOptional(),
  value: z.string().exactOptional(),
})

export type EventAnnotation = z.infer<typeof EventAnnotationSchema>

export const ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema = z
  .object({ filename: z.string().exactOptional() })
  .meta({ description: 'An attachment uploaded in Dynamite and its filename.' })

export type ChatConserverDynamitePlaceholderMetadataAttachmentMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema = z
  .object({})
  .meta({ description: 'A bot sent a message in Dynamite.' })

export type ChatConserverDynamitePlaceholderMetadataBotMessageMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema = z
  .object({})
  .meta({ description: 'A Calendar event message in Dynamite.' })

export type ChatConserverDynamitePlaceholderMetadataCalendarEventMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema = z
  .object({})
  .meta({ description: 'A message was deleted in Dynamite.' })

export type ChatConserverDynamitePlaceholderMetadataDeleteMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataEditMetadataSchema = z
  .object({})
  .meta({ description: 'An edit was made in Dynamite.' })

export type ChatConserverDynamitePlaceholderMetadataEditMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataEditMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema = z
  .object({})
  .meta({ description: 'A Tasks message in Dynamite.' })

export type ChatConserverDynamitePlaceholderMetadataTasksMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema = z
  .object({ meetingUrl: z.string().exactOptional() })
  .meta({ description: 'A Meet initiated in Dynamite and its URL.' })

export type ChatConserverDynamitePlaceholderMetadataVideoCallMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema
>

export const ChatConserverDynamitePlaceholderMetadataSchema = z
  .object({
    attachmentMetadata:
      ChatConserverDynamitePlaceholderMetadataAttachmentMetadataSchema.exactOptional(),
    botMessageMetadata:
      ChatConserverDynamitePlaceholderMetadataBotMessageMetadataSchema.exactOptional(),
    calendarEventMetadata:
      ChatConserverDynamitePlaceholderMetadataCalendarEventMetadataSchema.exactOptional(),
    deleteMetadata: ChatConserverDynamitePlaceholderMetadataDeleteMetadataSchema.exactOptional(),
    editMetadata: ChatConserverDynamitePlaceholderMetadataEditMetadataSchema.exactOptional(),
    spaceUrl: z
      .string()
      .meta({ description: 'The space URL embedded in the localized string.' })
      .exactOptional(),
    tasksMetadata: ChatConserverDynamitePlaceholderMetadataTasksMetadataSchema.exactOptional(),
    videoCallMetadata:
      ChatConserverDynamitePlaceholderMetadataVideoCallMetadataSchema.exactOptional(),
  })
  .meta({
    description:
      'Metadata used as inputs to the localization that is performed on Dynamite-originated messages that are incompatible with Hangouts clients. See go/localization-of-system-messages for more details.',
  })

export type ChatConserverDynamitePlaceholderMetadata = z.infer<
  typeof ChatConserverDynamitePlaceholderMetadataSchema
>

export const GroupLinkSharingModificationEventSchema = z.object({
  newStatus: z
    .enum(['UNKNOWN_LINK_SHARING_STATUS', 'LINK_SHARING_ON', 'LINK_SHARING_OFF', 'NOT_AVAILABLE'])
    .exactOptional(),
})

export type GroupLinkSharingModificationEvent = z.infer<
  typeof GroupLinkSharingModificationEventSchema
>

export const StoredParticipantIdSchema = z.object({ gaiaId: z.string().exactOptional() })

export type StoredParticipantId = z.infer<typeof StoredParticipantIdSchema>

export const HangoutEventSchema = z.object({
  hangoutDurationSecs: z.string().exactOptional(),
  mediaType: z.enum(['AUDIO_VIDEO', 'AUDIO_ONLY', 'PUSH_TO_TALK']).exactOptional(),
  participantId: z.array(StoredParticipantIdSchema).exactOptional(),
  type: z
    .enum([
      'START_HANGOUT',
      'JOIN_HANGOUT',
      'LEAVE_HANGOUT',
      'END_HANGOUT',
      'HANGOUT_COMING_SOON',
      'ONGOING_HANGOUT',
    ])
    .exactOptional(),
})

export type HangoutEvent = z.infer<typeof HangoutEventSchema>

export const InviteAcceptedEventSchema = z.object({
  participantId: z.array(StoredParticipantIdSchema).exactOptional(),
})

export type InviteAcceptedEvent = z.infer<typeof InviteAcceptedEventSchema>

export const MembershipChangeEventSchema = z.object({
  leaveReason: z
    .enum(['LEAVE_REASON_UNKNOWN', 'FORCE_HISTORY_POLICY_CHANGE', 'USER_INITIATED'])
    .meta({ description: 'This should only be set when MembershipChange type is LEAVE.' })
    .exactOptional(),
  participantId: z.array(StoredParticipantIdSchema).exactOptional(),
  type: z.enum(['JOIN', 'LEAVE']).exactOptional(),
})

export type MembershipChangeEvent = z.infer<typeof MembershipChangeEventSchema>

export const OtrChatMessageEventSchema = z.object({
  expirationTimestampUsec: z.string().exactOptional(),
  kansasRowId: z.string().exactOptional(),
  kansasVersionInfo: z.string().exactOptional(),
  messageOtrStatus: z.enum(['OFF_THE_RECORD', 'ON_THE_RECORD']).exactOptional(),
})

export type OtrChatMessageEvent = z.infer<typeof OtrChatMessageEventSchema>

export const OtrModificationEventSchema = z.object({
  newOtrStatus: z.enum(['OFF_THE_RECORD', 'ON_THE_RECORD']).exactOptional(),
  newOtrToggle: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
  oldOtrStatus: z.enum(['OFF_THE_RECORD', 'ON_THE_RECORD']).exactOptional(),
  oldOtrToggle: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
})

export type OtrModificationEvent = z.infer<typeof OtrModificationEventSchema>

export const RenameEventSchema = z.object({
  newName: z.string().exactOptional(),
  originalName: z.string().exactOptional(),
})

export type RenameEvent = z.infer<typeof RenameEventSchema>

export const ChatContentExtensionSchema = z
  .object({
    annotation: z
      .array(EventAnnotationSchema)
      .meta({ description: 'Annotations to decorate this event.' })
      .exactOptional(),
    dynamitePlaceholderMetadata: ChatConserverDynamitePlaceholderMetadataSchema.meta({
      description:
        'This metadata informs how the placeholder string will be localized dynamically in Hangouts. See go/localization-of-system-messages. This is only used as part of REGULAR_CHAT_MESSAGE events.',
    }).exactOptional(),
    eventOtrStatus: z
      .enum(['OFF_THE_RECORD', 'ON_THE_RECORD'])
      .meta({
        description:
          'Is this event OnTR or OffTR? Since some events can be ON_THE_RECORD and have an expiration_timestamp (for example enterprise retention users) we need to store the otr status.',
      })
      .exactOptional(),
    groupLinkSharingModificationEvent: GroupLinkSharingModificationEventSchema.meta({
      description: 'Group-link sharing toggle event.',
    }).exactOptional(),
    hangoutEvent: HangoutEventSchema.meta({
      description: 'Audio/video Hangout event.',
    }).exactOptional(),
    inviteAcceptedEvent: InviteAcceptedEventSchema.meta({
      description:
        'Invite accepted events. Note: this is only used ephemerally to sync to Gmail. No actual cent is stored in Papyrus.',
    }).exactOptional(),
    membershipChangeEvent: MembershipChangeEventSchema.meta({
      description: 'Join/leave events.',
    }).exactOptional(),
    otrChatMessageEvent: OtrChatMessageEventSchema.meta({
      description: 'Metadata for off-the-record message.',
    }).exactOptional(),
    otrModificationEvent: OtrModificationEventSchema.exactOptional(),
    renameEvent: RenameEventSchema.exactOptional(),
  })
  .meta({ description: 'NEXT ID: 12' })

export type ChatContentExtension = z.infer<typeof ChatContentExtensionSchema>

export const VoicePhoneNumberI18nDataSchema = z.object({
  countryCode: z
    .int32()
    .meta({
      description:
        'The country calling code for this number, as defined by the ITU. For example, this would be 1 for NANPA countries, and 33 for France (for more info see i18n.phonenumbers.PhoneNumber.country_code).',
    })
    .exactOptional(),
  internationalNumber: z
    .string()
    .meta({ description: 'Display number formatted using the INTERNATIONAL format.' })
    .exactOptional(),
  isValid: z
    .boolean()
    .meta({
      description:
        "When present, indicates the number is valid according to the libphonenumber's isValidNumber API (see https://code.google.com/p/libphonenumber/).",
    })
    .exactOptional(),
  nationalNumber: z
    .string()
    .meta({ description: 'Display number formatted using the NATIONAL format.' })
    .exactOptional(),
  regionCode: z
    .string()
    .meta({
      description:
        'A region (country, territory, continent, etc), as defined by Unicode\'s "CLDR", itself based on ISO 3166 (UN country codes). For details, see https://www.corp.google.com/~engdocs/java/com/google/i18n/identifiers/RegionCode.html',
    })
    .exactOptional(),
  validationResult: z
    .enum([
      'UNKNOWN',
      'IS_POSSIBLE',
      'INVALID_COUNTRY_CODE',
      'TOO_SHORT',
      'TOO_LONG',
      'IS_POSSIBLE_LOCAL_ONLY',
      'INVALID_LENGTH',
    ])
    .meta({
      description:
        'When set to a non-default value, indicates the validation reason that is set when phone number is invalid (is_valid is false).',
    })
    .exactOptional(),
})

export type VoicePhoneNumberI18nData = z.infer<typeof VoicePhoneNumberI18nDataSchema>

export const VoicePhoneNumberSchema = z
  .object({
    e164: z
      .string()
      .meta({
        description:
          'E.164 formatted full phone number with leading +. This field also represents encoded form of short telephone numbers in E.164 format. e.g. "911" is encoded as "+1911".',
      })
      .exactOptional(),
    i18nData: VoicePhoneNumberI18nDataSchema.meta({
      description: 'Additional data that could be added using the libphonenumber API.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents both long and short phone number that can be called or texted. Short telephone numbers are used to reach local services. Short numbers and their purpose differ from country to country. These numbers in US are in the form of N11 which is a three-digit abbreviated dialing telephone number.',
  })

export type VoicePhoneNumber = z.infer<typeof VoicePhoneNumberSchema>

export const DeliveryMediumSchema = z.object({
  mediumType: z
    .enum(['UNKNOWN_MEDIUM', 'BABEL_MEDIUM', 'GOOGLE_VOICE_MEDIUM', 'LOCAL_SMS_MEDIUM'])
    .meta({
      description:
        'Describes the medium the cent was sent/received. For example, if I receive an SMS via GV, the medium_type will be GV.',
    })
    .exactOptional(),
  selfPhone: VoicePhoneNumberSchema.meta({
    description:
      'In the case of multiple GV/native numbers, this defines the exact number to send from. It is used to differentiate mediums that have the same type, but different addresses (e.g. two android phones).',
  }).exactOptional(),
})

export type DeliveryMedium = z.infer<typeof DeliveryMediumSchema>

export const PackagingServiceClientSchema = z
  .object({
    androidPackageName: z
      .string()
      .meta({ description: "Android app's package name to generate the deep-link URI." })
      .exactOptional(),
    iosAppStoreId: z
      .string()
      .meta({
        description:
          "iOS app's App Store ID to generate the App Store URL when app is not installed on device.",
      })
      .exactOptional(),
    iosBundleId: z
      .string()
      .meta({ description: "iOS app's bundle ID to generate the deep-link URI." })
      .exactOptional(),
    type: z
      .enum(['ANDROID', 'IOS'])
      .meta({ description: 'Type of Google API Console client.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Developers register a client in Google API Console to get the deep-linking feature on Google+ posts or frames about their apps. The client data is stored in this proto.',
  })

export type PackagingServiceClient = z.infer<typeof PackagingServiceClientSchema>

export const DeepLinkDataSchema = z
  .object({
    appId: z
      .string()
      .meta({ description: 'Application ID (or project ID) from Google API Console.' })
      .exactOptional(),
    client: z
      .array(PackagingServiceClientSchema)
      .meta({
        description:
          'The data for a Google API Console client is entered by a developer during client registration and is stored in PackagingService.',
      })
      .exactOptional(),
    deepLinkId: z
      .string()
      .meta({
        description:
          'The ID for non-URL content. Embeds may either have no analogous web presence or prefer a native mobile experience if supported. In the case of no web presence, instead of setting the "url" field of an embed, such developers will set this field and other content fields, e.g. thumbnail, title, description. If set, this field is used to construct the deep-link URI. Note that the native experience is preferred over the web link and the web link is used as a fallback.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Analogous web presence. Used as desktop fallback or when no native link data is present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Deep-linking data is used to construct a deep-link URI for an activity or frame's embed, such that on click, the user is taken to the right place in a mobile app. If the app is not installed, the user is taken to the app store. If not on mobile, an analogous web uri is used.",
  })

export type DeepLinkData = z.infer<typeof DeepLinkDataSchema>

export const ProvenanceSchema = z
  .object({
    annotationBlob: z
      .string()
      .meta({ description: 'Annotation blob from Annotation Service.' })
      .exactOptional(),
    canonicalUrl: z
      .string()
      .meta({
        description:
          'Canonical url of the retrieved_url, if one was resolved during retrieval, for example, if a rel="canonical" link tag was provided in the retrieved web page.',
      })
      .exactOptional(),
    inputUrl: z
      .string()
      .meta({
        description:
          'The url originally passed in the PRS request, which should be used to re-discover the content. Note that this URL may be a forwarding service or link shortener (bit.ly), so it should not be assumed to be canonical, but should be used for navigation back to the original source of the itemscope.',
      })
      .exactOptional(),
    itemtype: z
      .array(z.string())
      .meta({
        description:
          'Contains exact types as parsed, whether or not we recognized that type at parse time. If an itemscope is created by merging SchemaOrg markup and open graph markup then the first itemtype would be schemaorg type, the second would be open graph and so on. example: http://schema.org/VideoObject, og:video.movie Plain text; usually a URL',
      })
      .exactOptional(),
    retrievedTimestampMsec: z
      .string()
      .meta({ description: 'The server retrieved timestamp (in msec).' })
      .exactOptional(),
    retrievedUrl: z
      .string()
      .meta({
        description:
          'The final URL that was the actual source of the itemscope, after any redirects.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This field records where the ItemScope was retrieved, if it was created via a web fetch.',
  })

export type Provenance = z.infer<typeof ProvenanceSchema>

export const TransientDataSchema = z
  .object({})
  .meta({ description: 'Transient generic data that will not be saved on the server.' })

export type TransientData = z.infer<typeof TransientDataSchema>

export const EmbedClientItemSchema = z
  .object({
    canonicalId: z
      .string()
      .meta({
        description:
          'The canonical ID of the embed. If absent, the canonical ID is equal to the ID; if present, then the canonical ID represents an "equivalence class" of embeds which really refer to the same object. (For example, the URLs http://www.foo.com/ and http://foo.com/ refer to the same object) This field may be updated periodically by background processes.',
      })
      .exactOptional(),
    deepLinkData: DeepLinkDataSchema.meta({
      description:
        "Deep-linking data to take the user to the right place in a mobile app. This is only used for preview and attribution. Links that are specific to a given embed type should live on that specific embed's proto by using Link. See http://goto.google.com/mariana-design.",
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the embed. This corresponds to the schema.org ID, as represented in the ItemScope.id field.',
      })
      .exactOptional(),
    provenance: ProvenanceSchema.meta({
      description:
        "The provenance of the embed, populated when the embed originated from a web fetch. The provenance captures information about the web page the embed had originated, like the URL that was retrieved and the retrieved URL's canonical form. This is useful in the case where the URL shared by the URL redirects (e.g., in the case of a shortened URL).",
    }).exactOptional(),
    renderId: z
      .string()
      .meta({
        description:
          'The ID used to identify the embed during rendering. This field will match ID, if set, otherwise it will be the ID of the parent activity. This field is only populated on the server for client use and is not persisted to storage.',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({ description: 'Signature of the embed, used for verification.' })
      .exactOptional(),
    transientData: TransientDataSchema.meta({
      description: 'Transient generic data that will not be saved on the server.',
    }).exactOptional(),
    type: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The first value in `type` determines which extension field will be set. When creating an EmbedClientItem, you only need to set the first (primary) type in this field. When the server receives the item, it will populate the full type list using the parent annotations in the ItemType enum.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an embedded object in an update. This is a wrapper class that can contain a single specific item proto in an extension field. Think of it as a base class like `Message` in Java. Each item proto must declare that it extends this proto: message ExampleObject { option (item_type) = EXAMPLE_OBJECT; extend EmbedClientItem { optional ExampleObject example_object = ; } } See go/es-embeds for details.',
  })

export type EmbedClientItem = z.infer<typeof EmbedClientItemSchema>

export const SocialCommonAttachmentAttachmentSchema = z
  .object({
    embedItem: EmbedClientItemSchema.meta({
      description: 'An embed represents an external entity. See go/es-embeds.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An id to uniquely identify an attachment when several attachments are in a collection.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Attachment represents a linked entity associated with a piece of social content. This may be a 1st-party or 3rd-party entity. In the Papyrus context, an Attachment is part of a Cent, and sits alongside the main content of the cent, which is represented as a sequence of Segments. Right now an Attachment is just a wrapper around an Embed, but we provide the extra layer of abstraction since, as Embeds move to separate storage in Briefcase, we may want to add additional fields that are not part of the Embed proper, but that (for example) relate to the usage of the linked content within the particular post/cent.',
  })

export type SocialCommonAttachmentAttachment = z.infer<
  typeof SocialCommonAttachmentAttachmentSchema
>

export const FormattingSchema = z
  .object({
    bold: z.boolean().exactOptional(),
    highlight: z
      .boolean()
      .meta({
        description:
          'This indicates that the segment should be rendered as highlighted or visually emphasized.',
      })
      .exactOptional(),
    italics: z.boolean().exactOptional(),
    strikethrough: z.boolean().exactOptional(),
    style: z
      .enum(['UNKNOWN_STYLE', 'HEADING_1', 'HEADING_2', 'HEADING_3', 'HEADING_4'])
      .meta({
        description:
          'If set, this indicates that the segment should be rendered with the specified style. The absence of an explicit style represents "no style", i.e. the segment can be rendered with the default style chosen by the application.',
      })
      .exactOptional(),
    underline: z.boolean().exactOptional(),
  })
  .meta({ description: 'Formatting information for a segment.' })

export type Formatting = z.infer<typeof FormattingSchema>

export const HashtagDataSchema = z
  .object({ searchText: z.string().exactOptional() })
  .meta({
    description:
      'Hashtag metadata, for HASHTAG segments. For a hashtag, the "text" field should contain the display text, and the search_text field should represent the topic being referenced, without the hash symbol; for example, we might have: text = "#Google" hashtag_data.search_text = "Google" Another example: text = "#pikachu" hashtag_data.search_text = "Pokemon" Both strings should be considered part of the searchable text. In go/sbe, both are indexed and searchable.',
  })

export type HashtagData = z.infer<typeof HashtagDataSchema>

export const LinkDataSchema = z
  .object({
    attachment: SocialCommonAttachmentAttachmentSchema.meta({
      description:
        'An Attachment represents the structured entity to which we are linking. It contains an Embed (apps/tacotown/proto/embeds/embed_client.proto) with fields specific to the appropriate type of linked entity. For example, if we are linking to a photo album, the Embed may include the album ID and gaia ID of the creator. Clients that understand the Embed type within the Attachment may construct and/or decorate their link appropriately e.g. to make use of type-specific functionality or first-party integrations. The link_target and (if appropriate) display_url fields must still be set even when an Attachment is present, so that clients who do not know how to interpret the Attachment can fall back to those fields, and render the Segment as an ordinary web link. N.B. Even when an Attachment is present, the intention of a "LINK" Segment is for the Segment to be presented inline with the rest of the text of a post or comment, with a clickable link or other UI suitable for inlining (though the client may modify the UI based on Attachment data, e.g. to add appropriate hovers, icons, etc.). When an entity is intended to be rendered separately from the main body of the post/comment, a separate Attachment proto can be added outside the set of Segments. N.B. Within the Attachment, fields of EmbedClientItem have their own visibility annotations, which should be enforced separately from Segment visibility annotations. See: apps/tacotown/proto/embeds/embed_annotations.proto',
    }).exactOptional(),
    attachmentRenderHint: z
      .enum([
        'ATTACHMENT_RENDER_HINT_UNKNOWN',
        'ATTACHMENT_RENDER_HINT_AFTER',
        'ATTACHMENT_RENDER_HINT_INTERLEAVED',
      ])
      .meta({
        description:
          'The hint to use when rendering the associated attachment. Ignored if there is no associated attachment.',
      })
      .exactOptional(),
    displayUrl: z
      .string()
      .meta({
        description:
          "If we wish to show the user a different (e.g. shortened) version of the URL for display purposes, then that version should be set here. If this field isn't set, link_target will be used for both purposes.",
      })
      .exactOptional(),
    linkTarget: z
      .string()
      .meta({
        description:
          'link_target is the URL to navigate to when clicked. This could be the original URL, or a URL signed by the GWS URL signing service.',
      })
      .exactOptional(),
    linkType: z
      .enum(['UNKNOWN_LINK_TYPE', 'SELF_LINK'])
      .meta({
        description:
          'LinkType is an optional field that provides additional information regarding link target. For example, link type can be identified as the SELF_LINK when the request was executed from the same link as the link target.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Title is an optional field that provides a short string that describes the link or its destination. User interfaces often use title as a tooltip or for accessibility purposes. However, they are of course free to present this data in any form. This field is plain text.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Link metadata, for LINK segments. Anchor text should be stored in the "text" field of the Segment, which can also serve as a fallback.',
  })

export type LinkData = z.infer<typeof LinkDataSchema>

export const CapTokenHolderProtoSchema = z
  .object({
    tokenHmacSha1Prefix: z
      .string()
      .meta({
        description:
          "The hash of the corresponding capability token. The value is defined to be identical to the one in acl.proto's CapTokenMetadata: 10-byte prefix of HMAC-SHA1 of the token. The HMAC key is the following fixed (non-secret) 512-bit value: 79b1c8f4 82baf523 b8a9ab4a e960f438 c45be041 11f1f222 e8a3f64d aeb05e3d c3576acc ec649194 aede422c 4e48e0d1 ff21234a a6ed6b49 a7fa592e efd7bba3",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a principal which possesses a particular secret string whose cryptographic hash is specified here. CapTokens ("Capability Tokens") are used in ACLProto. It\'s expected that ACLs with CapTokenHolders will strongly enforce them by Keystore-wrapping crypto keys for the corresponding CapTokens.',
  })

export type CapTokenHolderProto = z.infer<typeof CapTokenHolderProtoSchema>

export const ChatProtoSchema = z
  .object({
    chatId: z
      .string()
      .meta({
        description: 'Chat IDs consist of alphanumeric characters and colons. Currently required.',
      })
      .exactOptional(),
    memberType: z
      .int32()
      .meta({
        description:
          'The type of Chat members to consider, e.g. "all members" vs. "invitee" These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See chat.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with chat. Currently required.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the invitees or other users associated with a Babel Chat (see http://goto/babel). Corresponds to GroupType CHAT in //social/graph/storage/proto/data.proto.',
  })

export type ChatProto = z.infer<typeof ChatProtoSchema>

export const CircleProtoSchema = z
  .object({
    circleId: z
      .string()
      .meta({
        description:
          "Circle ID is unique only relative to the owner's Gaia ID. Currently required.",
      })
      .exactOptional(),
    ownerGaiaId: z
      .string()
      .meta({ description: 'The owner of the circle. Currently required.' })
      .exactOptional(),
    requiredConsistencyTimestampUsec: z
      .string()
      .meta({
        description:
          'If present, then tests for membership in this circle must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this circle supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Google+ Circle. Currently (12/2011), a Circle is identical to the ContactGroup with matching parameters, but Circle must only be used for true Circles and not other Focus groups, and should be preferred over ContactGroup where applicable. Soon it may become more efficient to check membership in a Circle than in a ContactGroup (see http://go/superglue). Support for this principal type is currently (12/2011) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  })

export type CircleProto = z.infer<typeof CircleProtoSchema>

export const CloudPrincipalProtoSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Format: "{identity-pool}:{subject}#" Details: go/cloud-principal-identifiers',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Principal associated with a Cloud Principal representing third party user.',
  })

export type CloudPrincipalProto = z.infer<typeof CloudPrincipalProtoSchema>

export const ContactGroupProtoSchema = z
  .object({
    groupId: z
      .string()
      .meta({ description: "Group ID is unique only relative to the owner's Gaia ID." })
      .exactOptional(),
    ownerGaiaId: z.string().exactOptional(),
    requiredConsistencyTimestampUsec: z
      .string()
      .meta({
        description:
          'If present, then tests for membership in this ContactGroup must use data known to be at least as fresh as the given (FBS-assigned) timestamp. See http://go/fbs-consistent-read-after-important-write Before using this, be sure that any service checking authorization against this group supports checking consistency timestamps. For example, as of 12/2011, Keystore only supports this for the Moonshine configuration, and in others authorization checks will fail if the timestamp is present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A group of contacts for a given user, as described in http://cs/p#google3/focus/backend/proto/backend.proto Historically (and in still-existing ACLs), this was used to represent Google+ circles as well as contact groups, but this use is now deprecated. New code should use the CIRCLE principal type to represent Google+ circles.',
  })

export type ContactGroupProto = z.infer<typeof ContactGroupProtoSchema>

export const EmailOwnerProtoSchema = z
  .object({ email: z.string().exactOptional() })
  .meta({
    description:
      'Represents a verified owner of the given email address. Note that a single address may have many owners, and a single user may own many addresses. (All lower-case, in display form -- see com.google.gaia.client.GaiaEmail)',
  })

export type EmailOwnerProto = z.infer<typeof EmailOwnerProtoSchema>

export const EventProtoSchema = z
  .object({
    eventId: z
      .string()
      .meta({
        description: 'Event IDs consist of alphanumeric characters and colons. Currently required.',
      })
      .exactOptional(),
    memberType: z
      .int32()
      .meta({
        description:
          'The type of Event members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See event.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with event. Currently required.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the invitees or other users associated with a Google+ Event (see http://goto/events-backend-design).',
  })

export type EventProto = z.infer<typeof EventProtoSchema>

export const GaiaGroupProtoSchema = z.object({ groupId: z.string().exactOptional() })

export type GaiaGroupProto = z.infer<typeof GaiaGroupProtoSchema>

export const GaiaUserProtoSchema = z
  .object({ userId: z.string().exactOptional() })
  .meta({
    description:
      'A Gaia account, which may represent a user, device, service account, etc. For prod (@prod.google.com) accounts, use MdbUserProto instead.',
  })

export type GaiaUserProto = z.infer<typeof GaiaUserProtoSchema>

export const HostProtoSchema = z
  .object({
    hostName: z
      .string()
      .meta({ description: 'Lower-case, fully qualified hostname.' })
      .exactOptional(),
    hostOwner: z
      .string()
      .meta({
        description:
          "If present, then any checks that compare this Principal to LOAS peer info must confirm the peer's machine owner is equal to 'host_owner'. If absent, then any peer machine owner is acceptable.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single host. Optionally, the MDB owner of the host can be specified.',
  })

export type HostProto = z.infer<typeof HostProtoSchema>

export const LdapGroupProtoSchema = z.object({ groupName: z.string().exactOptional() })

export type LdapGroupProto = z.infer<typeof LdapGroupProtoSchema>

export const LdapUserProtoSchema = z.object({ userName: z.string().exactOptional() })

export type LdapUserProto = z.infer<typeof LdapUserProtoSchema>

export const MdbGroupProtoSchema = z
  .object({ groupName: z.string().exactOptional() })
  .meta({
    description:
      'An entity from the MDB namespace that is to be interpreted as a group. If using this for authorization, you should do an exact match of the peer role against group_name or any of the names in the Chubby expansion of the MDB group named group_name.',
  })

export type MdbGroupProto = z.infer<typeof MdbGroupProtoSchema>

export const MdbUserProtoSchema = z
  .object({
    gaiaId: z
      .string()
      .meta({
        description:
          'Do not set this field. Contact credentials-eng@ if you believe you absolutely need to use it. This is the @prod.google.com Gaia ID that corresponds to the MDB user, see go/authn-merge for details. This field may always be safely ignored when performing an authorization check.',
      })
      .exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({
    description:
      'An entity from the MDB namespace that is to be interpreted as a user. If using this for authorization, you should only do an exact match on the peer role against user_name.',
  })

export type MdbUserProto = z.infer<typeof MdbUserProtoSchema>

export const OAuthConsumerProtoSchema = z
  .object({ domain: z.string().exactOptional() })
  .meta({
    description:
      "Represents an OAuth consumer, a/k/a AuthSub target. These principals are identified by domain name (e.g., example.com). Historically, Dasher domain GAIA group IDs have been used instead, but that doesn't work: http://go/tricky-gaia-ids",
  })

export type OAuthConsumerProto = z.infer<typeof OAuthConsumerProtoSchema>

export const PostiniUserProtoSchema = z
  .object({ postiniUserId: z.string().exactOptional() })
  .meta({
    description:
      'See http://s/?fileprint=//depot/google3/security/authentication/postini/auth_token.proto',
  })

export type PostiniUserProto = z.infer<typeof PostiniUserProtoSchema>

export const RbacRoleProtoSchema = z
  .object({
    name: z.string().exactOptional(),
    objectId: z.string().exactOptional(),
    rbacNamespace: z.string().meta({ description: 'DEPRECATED as of 01.11.2019' }).exactOptional(),
    rbacRoleName: z
      .string()
      .meta({
        description:
          'Format: "role/z?" - "role" is the Sphinx globally unique name of the Sphinx role that provisions the RBAC role. - "/z?" suffix indicates which Zanzibar environment stores the role membership data ("/zd": dev, "/zs": staging, "/zp": prod, "/zt": local test instance). Example: "mysystem_myrole/zp"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Principal associated with a given RBAC role. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  })

export type RbacRoleProto = z.infer<typeof RbacRoleProtoSchema>

export const RbacSubjectProtoSchema = z
  .object({
    username: z
      .string()
      .meta({ description: 'Format "username" without "@domain", e.g., "bogdand".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Principal associated with a given RBAC subject. This principal is used by Sphinx Provisioning Service for RBAC provisionable (go/sphinx-rbacz).',
  })

export type RbacSubjectProto = z.infer<typeof RbacSubjectProtoSchema>

export const ResourceRoleProtoSchema = z
  .object({
    applicationId: z.string().exactOptional(),
    objectId: z.string().exactOptional(),
    objectPart: z.string().exactOptional(),
    roleId: z.int32().exactOptional(),
  })
  .meta({
    description:
      "A type of sharing target that points to some resource's ACL. Used to refer to the set of Principals that have the given privilege ('role_id') for the given resource ('application_id', 'object_id', 'object_part'). The meaning of 'role_id' is interpreted only by implementations of AclRpcService and is usually dependent on 'application_id' All fields except object_part are required. If present, object_part must be non-empty.",
  })

export type ResourceRoleProto = z.infer<typeof ResourceRoleProtoSchema>

export const SigningKeyPossessorProtoSchema = z
  .object({
    keymasterKeyType: z
      .int32()
      .meta({
        description: 'This value must be from the KeyMetadata.Type enum in keymaster.proto.',
      })
      .exactOptional(),
    serializedVerificationKey: z
      .string()
      .meta({ description: 'The actual verification key bytes corresponding to the above type.' })
      .exactOptional(),
    serializedVerificationKeyset: z
      .string()
      .meta({
        description:
          'The binary serialized Keymaster SerializedReader of a public keyset. The keyset must contain exactly one key. N.B.: If this field is populated, serialized_verification_key should be set to the empty string and keymaster_key_type should be set to zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a principal who possesses a signing key corresponding to the verification key or keyset described here.',
  })

export type SigningKeyPossessorProto = z.infer<typeof SigningKeyPossessorProtoSchema>

export const SimpleSecretLabelProtoSchema = z
  .object({
    capabilityId: z
      .int32()
      .meta({
        description:
          "***DEPRECATED (3-Oct-2011) *** This field should be deleted when code stops using CAP_TOKEN labels. Used when type = CAP_TOKEN. When a CAP_TOKEN label appears in a SimpleSecretHolder Principal, |capability_id| must be filled in to identify one of the capabilities on the ACL. When a CAP_TOKEN label appears in a SimpleSecret Authenticator, it is NOT necessary to fill in |capability_id| -- ACL Service will find the ID by searching all capabilities on the ACL for one associated with the token given by the SimpleSecret's secret data. If |capability_id| is specified, though, then the Authenticator will only be accepted if it actually matches that particular token ID.",
      })
      .exactOptional(),
    genericLabel: z
      .string()
      .meta({ description: 'Used when type = GENERIC_SECRET' })
      .exactOptional(),
    inviteId: z.string().meta({ description: 'Used when type == INVITE.' }).exactOptional(),
    type: z
      .enum(['INVALID', 'AUTH_KEY', 'INVITE', 'GENERIC_SECRET', 'CAP_TOKEN', 'REKE'])
      .meta({ description: 'This is optional because required enums cannot be extended.' })
      .exactOptional(),
  })
  .meta({
    description:
      'SimpleSecretProto (in authenticator.proto) and SimpleSecretHolderProto (below) share the notion of a "label", which identifies a particular secret without (hopefully) revealing the secret. Note that a SimpleSecretLabel only disambiguates between secrets used to get access to some particular object. Two different secrets that apply to two different objects could have the same label. For example, in the common sharing model, each object has no more than one "auth key". Therefore, the label for an auth key simply has type = AUTH_KEY with no additional information. In theory, we could add some sort of resource ID to SimpleSecretLabel to make it more explicit. However, in practice, this is never really needed. A SimpleSecret for one object is never used to authorize a request on some other object, so there is no ambiguity. Also, since SimpleSecrets must obviously be unguessable, there is no risk that a SimpleSecret intended for one object will accidentally grant access to another.',
  })

export type SimpleSecretLabelProto = z.infer<typeof SimpleSecretLabelProtoSchema>

export const SimpleSecretHolderProtoSchema = z
  .object({
    label: SimpleSecretLabelProtoSchema.meta({
      description:
        'A descriptive label to help identify a relevant ACL entry or otherwise disambiguate this instance.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a principal which possesses a particular, presumably secret, string. Useful for things like "auth keys," used for anonymous sharing. Since representing this principal with the actual secret included reveals the secret, it\'s best if the requisite condition is enforced in some other way, for example via Keystore wrapping attributes (Keystore will unwrap only if the specified secret, aka "attribute", is presented). All that\'s stored here is an identifying label.',
  })

export type SimpleSecretHolderProto = z.infer<typeof SimpleSecretHolderProtoSchema>

export const SocialGraphNodeProtoSchema = z
  .object({
    sgnDomain: z
      .string()
      .meta({
        description:
          "The fields from ccc/socialgraph/socialgraphnode.proto:SgnNode that uniquely identify a social graph node. The 'ident' field is not included here because its value can be changed.",
      })
      .exactOptional(),
    sgnPk: z.string().exactOptional(),
  })
  .meta({
    description:
      'Represents a user pseudonym. Pseudonyms are linked accounts on Google and third-party services (e.g. YouTube or Twitter) and are described by a Social Graph Node.',
  })

export type SocialGraphNodeProto = z.infer<typeof SocialGraphNodeProtoSchema>

export const SquareProtoSchema = z
  .object({
    memberType: z
      .int32()
      .meta({
        description:
          'The type of Square members to consider, e.g. "all members" vs. "owners" vs. "admins". These are defined by legacy_relation_id values in social.graph.storage.EdgeTypeEnum.EdgeType enum options in social/graph/storage/proto/id.proto. See square.pb (defined in production/config/cdd/socialgraph/mixer_config/prod/node_type_config) for all valid edge types associated with square. Currently required.',
      })
      .exactOptional(),
    squareId: z.string().meta({ description: 'Currently required.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents the set of members (of a given type) in a Google+ Square (see http://go/squares). A Square with default member_type is currently (1/2012) identical to the GaiaGroup with the same ID, but that is expected to change soon (see http://go/superglue). Support for this principal type is currently (1/2012) incomplete -- e.g., Keystore does not support it yet (see b/5703421).',
  })

export type SquareProto = z.infer<typeof SquareProtoSchema>

export const YoutubeUserProtoSchema = z.object({ youtubeUserId: z.string().exactOptional() })

export type YoutubeUserProto = z.infer<typeof YoutubeUserProtoSchema>

export const ZwiebackSessionProtoSchema = z
  .object({ zwiebackSessionId: z.string().exactOptional() })
  .meta({
    description:
      'See go/zwieback. New uses of Zwieback sessions must be approved via go/zwieback-request.',
  })

export type ZwiebackSessionProto = z.infer<typeof ZwiebackSessionProtoSchema>

export const PrincipalProtoSchema = z
  .object({
    allAuthenticatedUsers: AllAuthenticatedUsersProtoSchema.meta({
      description: 'scope = ALL_AUTHENTICATED_USERS',
    }).exactOptional(),
    capTokenHolder: CapTokenHolderProtoSchema.meta({
      description: 'scope = CAP_TOKEN_HOLDER',
    }).exactOptional(),
    chat: ChatProtoSchema.meta({ description: 'scope = CHAT' }).exactOptional(),
    circle: CircleProtoSchema.meta({ description: 'scope = CIRCLE' }).exactOptional(),
    cloudPrincipal: CloudPrincipalProtoSchema.meta({
      description: 'scope = CLOUD_PRINCIPAL',
    }).exactOptional(),
    contactGroup: ContactGroupProtoSchema.meta({
      description: 'scope = CONTACT_GROUP',
    }).exactOptional(),
    emailOwner: EmailOwnerProtoSchema.meta({ description: 'scope = EMAIL_OWNER' }).exactOptional(),
    event: EventProtoSchema.meta({ description: 'scope = EVENT' }).exactOptional(),
    gaiaGroup: GaiaGroupProtoSchema.meta({ description: 'scope = GAIA_GROUP' }).exactOptional(),
    gaiaUser: GaiaUserProtoSchema.meta({ description: 'scope = GAIA_USER' }).exactOptional(),
    host: HostProtoSchema.meta({ description: 'scope = HOST' }).exactOptional(),
    ldapGroup: LdapGroupProtoSchema.meta({ description: 'scope = LDAP_GROUP' }).exactOptional(),
    ldapUser: LdapUserProtoSchema.meta({ description: 'scope = LDAP_USER' }).exactOptional(),
    mdbGroup: MdbGroupProtoSchema.meta({ description: 'scope = MDB_GROUP' }).exactOptional(),
    mdbUser: MdbUserProtoSchema.meta({ description: 'scope = MDB_USER' }).exactOptional(),
    oauthConsumer: OAuthConsumerProtoSchema.meta({
      description: 'scope = OAUTH_CONSUMER;',
    }).exactOptional(),
    postiniUser: PostiniUserProtoSchema.meta({
      description: 'scope = POSTINI_USER',
    }).exactOptional(),
    rbacRole: RbacRoleProtoSchema.meta({ description: 'scope = RBAC_ROLE' }).exactOptional(),
    rbacSubject: RbacSubjectProtoSchema.meta({
      description: 'scope = RBAC_SUBJECT',
    }).exactOptional(),
    resourceRole: ResourceRoleProtoSchema.meta({
      description: 'scope = RESOURCE_ROLE',
    }).exactOptional(),
    scope: z
      .enum([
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
      ])
      .meta({
        description:
          'This is only optional because required enums cannot be extended. Currently required.',
      })
      .exactOptional(),
    signingKeyPossessor: SigningKeyPossessorProtoSchema.meta({
      description: 'scope = SIGNING_KEY_POSSESSOR',
    }).exactOptional(),
    simpleSecretHolder: SimpleSecretHolderProtoSchema.meta({
      description: 'scope = SIMPLE_SECRET_HOLDER',
    }).exactOptional(),
    socialGraphNode: SocialGraphNodeProtoSchema.meta({
      description: 'scope = SOCIAL_GRAPH_NODE',
    }).exactOptional(),
    square: SquareProtoSchema.meta({ description: 'scope = SQUARE' }).exactOptional(),
    youtubeUser: YoutubeUserProtoSchema.meta({
      description: 'scope = YOUTUBE_USER',
    }).exactOptional(),
    zwiebackSession: ZwiebackSessionProtoSchema.meta({
      description: 'scope = ZWIEBACK_SESSION',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Principal represents something to which permissions are assigned, often but not always a user or group of some kind. It is most appropriate for use in ACLs and authorization checks. Callers should prefer to use the wrapper classes in google3/security/credentials/public/principal.h google3/java/com/google/security/credentials/Principal.java google3/security/credentials/go/principal.go unless direct proto access is essential. If you update this protocol buffer, please update the wrapper classes as well. LINT.IfChange',
  })

export type PrincipalProto = z.infer<typeof PrincipalProtoSchema>

export const UserMentionDataSchema = z
  .object({
    email: z.string().exactOptional(),
    user: PrincipalProtoSchema.meta({
      description:
        'If the principal is backed by a gaia id, DO NOT use this field. Use user_gaia_id/user_id fields instead.',
    }).exactOptional(),
    userGaiaId: z.string().meta({ description: 'An unobfuscated gaia ID:' }).exactOptional(),
    userId: z.string().meta({ description: 'An obfuscated gaia ID:' }).exactOptional(),
  })
  .meta({
    description:
      'Person metadata, for USER_MENTION segments. Should always contain at least one of user_gaia_id, user_id, email or user. The exact set of populated fields may differ depending on the context and the level in the serving stack; for example, emails will be elided on the viewing path. But as a general rule, a proto having any one of the four is valid, subject to the standard constraints of the applied annotations -- that is, communication between servers and clients will ignore jspb.ignore fields, and communication between servers and other servers (or between servers and storage) will ignore client_only fields. For more on the annotations, see the comments in social/common/segment_annotations.proto',
  })

export type UserMentionData = z.infer<typeof UserMentionDataSchema>

export const SegmentSchema = z.object({
  formatting: FormattingSchema.meta({
    description:
      'Formatting to be applied when rendering the Segment. For all segment types, this is the standard way of representing that the Segment should be rendered in bold, italics, etc.',
  }).exactOptional(),
  hashtagData: HashtagDataSchema.meta({ description: 'For HASHTAG type:' }).exactOptional(),
  linkData: LinkDataSchema.meta({
    description:
      'Type-specific metadata. At most one of these should be populated, and the one that is populated should correspond to the type of the Segment. For LINK type:',
  }).exactOptional(),
  text: z
    .string()
    .meta({
      description:
        'Text content of the Segment. As a general rule, this field should contain the actual text that should be rendered in the UI. Thus, for a hashtag, it should be "#Foo", and for a link, it should be the display text. Clients that do not understand a particular segment type may use this text, along with the Formatting info below, as a fallback for display. The field is not required -- if all relevant information is carried in other metadata fields and there is no need for a fallback, or it is not practical for a fallback to be provided for any other reason, the field may be left blank. A standard example would be a user reference being transmitted between server layers, where a gaia-ID representation may be sufficient and there is no need for a textual fallback. In such a case, it would be valid and useful - though not required - for servers to compute and populate a fallback on the serving path.',
    })
    .exactOptional(),
  type: z
    .enum(['TEXT', 'LINE_BREAK', 'LINK', 'USER_MENTION', 'ALL_USER_MENTION', 'HASHTAG'])
    .meta({ description: 'Type of Segment.' })
    .exactOptional(),
  userMentionData: UserMentionDataSchema.meta({
    description: 'For USER_MENTION type:',
  }).exactOptional(),
})

export type Segment = z.infer<typeof SegmentSchema>

export const ChatConserverMessageContentSchema = z
  .object({
    attachment: z
      .array(SocialCommonAttachmentAttachmentSchema)
      .meta({
        description:
          'Items attached to this message, such as photos. This should *NOT* be set by clients. It will be automatically set from media uploaded along with this request and using the information provided in existing_media.',
      })
      .exactOptional(),
    segment: z
      .array(SegmentSchema)
      .meta({
        description:
          'The text part of the message content. Segments are concatenated together to yield the full message. A message can have zero or more segments.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The content of a chat message, which includes 0 or more segments along with 0 or more embeds, which represent various attachment types (like photos).',
  })

export type ChatConserverMessageContent = z.infer<typeof ChatConserverMessageContentSchema>

export const BabelMessagePropsSchema = z
  .object({
    clientGeneratedId: z
      .string()
      .meta({
        description: 'Babel clients locally generate this ID to dedupe against the async fanout.',
      })
      .exactOptional(),
    contentExtension: ChatContentExtensionSchema.meta({
      description: 'Stores additional Babel-specific properties (such as event metadata).',
    }).exactOptional(),
    deliveryMedium: DeliveryMediumSchema.meta({
      description: 'Stores the delivery source of messages (such as phone number for SMS).',
    }).exactOptional(),
    eventId: z
      .string()
      .meta({
        description: 'Primary identifier used by Hangouts Classic for its events (messages).',
      })
      .exactOptional(),
    messageContent: ChatConserverMessageContentSchema.meta({
      description: 'Stores message segments (text content) and attachments (media URLs).',
    }).exactOptional(),
    wasUpdatedByBackfill: z
      .boolean()
      .meta({
        description: 'Whether or not these message properties were backfilled by go/dinnertrain.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Container for Babel (Hangouts Classic) only message properties. The properties here will not be consumed by Dynamite clients. They are relevant only for Hangouts Classic.',
  })

export type BabelMessageProps = z.infer<typeof BabelMessagePropsSchema>

export const BooleanOperatorOptionsSchema = z
  .object({
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the boolean property. For example, if operatorName is *closed* and the property's name is *isClosed*, then queries like *closed:<value>* show results only where the value of the property named *isClosed* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for boolean properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type BooleanOperatorOptions = z.infer<typeof BooleanOperatorOptionsSchema>

export const BooleanPropertyOptionsSchema = z
  .object({
    operatorOptions: BooleanOperatorOptionsSchema.meta({
      description: 'If set, describes how the boolean should be used as a search operator.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for boolean properties.' })

export type BooleanPropertyOptions = z.infer<typeof BooleanPropertyOptionsSchema>

export const BotResponseSchema = z
  .object({
    botId: UserIdSchema.exactOptional(),
    requiredAction: z
      .enum(['UNKNOWN_SETUP_TYPE', 'CONFIGURATION', 'AUTHENTICATION'])
      .exactOptional(),
    responseType: z
      .enum([
        'UNKNOWN_RESPONSE_TYPE',
        'ERROR',
        'SETUP_REQUIRED',
        'DISABLED_BY_ADMIN',
        'DISABLED_BY_DEVELOPER',
        'PRIVATE',
        'APP_SUGGESTION',
      ])
      .exactOptional(),
    setupUrl: z.string().meta({ description: 'URL for setting up bot.' }).exactOptional(),
  })
  .meta({
    description:
      'Information about a bot response, branched from shared/bot_response.proto without frontend User proto as we never store it.',
  })

export type BotResponse = z.infer<typeof BotResponseSchema>

export const CheckAccessResponseSchema = z.object({
  hasAccess: z
    .boolean()
    .meta({ description: 'Returns true if principal has access. Returns false otherwise.' })
    .exactOptional(),
})

export type CheckAccessResponse = z.infer<typeof CheckAccessResponseSchema>

export const OsVersionSchema = z.object({
  majorVersion: z.int32().exactOptional(),
  minorVersion: z.int32().exactOptional(),
  tertiaryVersion: z.int32().exactOptional(),
})

export type OsVersion = z.infer<typeof OsVersionSchema>

export const PossiblyTrimmedModelSchema = z
  .object({ isTrimmed: z.boolean().exactOptional(), model: z.string().exactOptional() })
  .meta({
    description:
      'This message contains either the device model, or a prefix of the device model (AKA a trimmed device model). The "is_trimmed" field indicates which one it is.',
  })

export type PossiblyTrimmedModel = z.infer<typeof PossiblyTrimmedModelSchema>

export const ImapSessionContextSchema = z.object({
  app: z
    .enum([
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
    ])
    .exactOptional(),
  deviceType: z
    .enum([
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
    ])
    .meta({ description: 'User agent information' })
    .exactOptional(),
  guidFingerprint: z
    .string()
    .meta({
      description:
        'As agreed with Bond team, this holds the fingerprint of any "aguid" or "guid" provided by the ID command. The fingerprint should be calculated by fingerprint2011. Note that not all clients will provide aguid or guid through ID command.',
    })
    .exactOptional(),
  os: z
    .enum([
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
    ])
    .exactOptional(),
  osVersion: OsVersionSchema.exactOptional(),
  possiblyTrimmedModel: PossiblyTrimmedModelSchema.exactOptional(),
})

export type ImapSessionContext = z.infer<typeof ImapSessionContextSchema>

export const SessionContextSchema = z.object({
  authTime: z
    .string()
    .meta({
      description:
        "Time at which this activity's session was authenticated, in seconds since the epoch.",
    })
    .exactOptional(),
  delegateUserId: z
    .string()
    .meta({
      description:
        'Gaia ID of the authenticated user when delegate access is active. In such sessions the main gaia ID is that of the delegator, i.e. the account being accessed.',
    })
    .exactOptional(),
  dusi: z.string().meta({ description: 'Device User Session ID, see go/dusi.' }).exactOptional(),
  imapSessionContext: ImapSessionContextSchema.meta({
    description: 'Imap session context for Bond/Gmail integration',
  }).exactOptional(),
  oauthLoginId: z.int32().meta({ description: 'OAuth login ID.' }).exactOptional(),
  oauthProjectId: z
    .string()
    .meta({
      description: 'The devconsole project ID of the developer who authenticated with OAuth.',
    })
    .exactOptional(),
})

export type SessionContext = z.infer<typeof SessionContextSchema>

export const ClientContextSchema = z
  .object({
    clientOperationId: z
      .string()
      .meta({
        description:
          'The client operation to which this history record belongs. The notion of a client operation is provided to keep track of client operations which might span multiple transactions in the lower level.',
      })
      .exactOptional(),
    clientType: z
      .string()
      .meta({ description: 'E.g. "pinto", "imap", "bigtop", "upload"' })
      .exactOptional(),
    sessionContext: SessionContextSchema.meta({
      description:
        'Contains information about the session which created this history record. This will be empty if the history record was generated by an internal request.',
    }).exactOptional(),
    userIp: z
      .string()
      .meta({ description: "Textual representation of the user's IP address, if available." })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the context of the client on behalf of which a HistoryRecord is produced. The ClientContext message can be used to hold context about the service client (e.g. the internal server making fusebox requests) or the user client (e.g. the IP address of the end user).',
  })

export type ClientContext = z.infer<typeof ClientContextSchema>

export const ClusterInfoSchema = z
  .object({
    clusterId: z
      .array(z.string())
      .meta({
        description:
          'IDs of the highest priority clusters to which the thread belongs to. If this field is not present, the thread does not belong to any cluster and would be shown in the inbox, unclustered.',
      })
      .exactOptional(),
    throttled: z
      .boolean()
      .meta({
        description:
          'If the thread belongs to a grouped cluster and all of those clusters are throttled, then this field is set to true.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ClusterInfo contains clustering related information for a particular thread that would be sent as part of the conversation view. Today, this information would be used by iOS notification server to identify whether the thread belongs to a cluster. If the thread belongs to a grouped cluster, it would identify whether the cluster is throttled.',
  })

export type ClusterInfo = z.infer<typeof ClusterInfoSchema>

export const CommunalLabelTagSchema = z
  .object({
    creatorUserId: z
      .string()
      .meta({
        description:
          'Gaia ID of the user who added the tag, if any. Not present for any tags automatically created by server-side processing.',
      })
      .exactOptional(),
    labelId: z
      .string()
      .meta({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Example: "^*t_p" for "Pinned".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An individual instance (or "tag") of a label configured as a communal type that\'s associated with a message.',
  })

export type CommunalLabelTag = z.infer<typeof CommunalLabelTagSchema>

export const ValueSchema = z
  .object({
    booleanValue: z.boolean().exactOptional(),
    dateValue: DateSchema.exactOptional(),
    doubleValue: z.number().exactOptional(),
    integerValue: z.string().exactOptional(),
    stringValue: z.string().exactOptional(),
    timestampValue: z.string().exactOptional(),
  })
  .meta({ description: 'Definition of a single value with generic type.' })

export type Value = z.infer<typeof ValueSchema>

export const ValueFilterSchema = z.object({
  operatorName: z
    .string()
    .meta({
      description:
        'The `operator_name` applied to the query, such as *price_greater_than*. The filter can work against both types of filters defined in the schema for your data source: 1. `operator_name`, where the query filters results by the property that matches the value. 2. `greater_than_operator_name` or `less_than_operator_name` in your schema. The query filters the results for the property values that are greater than or less than the supplied value in the query.',
    })
    .exactOptional(),
  value: ValueSchema.meta({ description: 'The value to be compared with.' }).exactOptional(),
})

export type ValueFilter = z.infer<typeof ValueFilterSchema>

type CompositeFilterType = {
  logicOperator?: 'AND' | 'OR' | 'NOT'
  subFilters?: z.infer<typeof FilterSchema>[]
}

export const CompositeFilterSchema: z.ZodType<CompositeFilterType> = z.object({
  logicOperator: z
    .enum(['AND', 'OR', 'NOT'])
    .meta({ description: 'The logic operator of the sub filter.' })
    .exactOptional(),
  subFilters: z
    .array(z.lazy(() => FilterSchema))
    .meta({ description: 'Sub filters.' })
    .exactOptional(),
})

export type CompositeFilter = z.infer<typeof CompositeFilterSchema>

type FilterType = {
  compositeFilter?: z.infer<typeof CompositeFilterSchema>
  valueFilter?: z.infer<typeof ValueFilterSchema>
}

export const FilterSchema: z.ZodType<FilterType> = z
  .object({
    compositeFilter: z.lazy(() => CompositeFilterSchema).exactOptional(),
    valueFilter: ValueFilterSchema.exactOptional(),
  })
  .meta({
    description:
      'A generic way of expressing filters in a query, which supports two approaches: **1. Setting a ValueFilter.** The name must match an operator_name defined in the schema for your data source. **2. Setting a CompositeFilter.** The filters are evaluated using the logical operator. The top-level operators can only be either an AND or a NOT. AND can appear only at the top-most level. OR can appear only under a top-level AND.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const ContentReportJustificationSchema = z.object({
  userJustification: z
    .string()
    .meta({
      description: 'Optional. User-generated free-text justification for the content report.',
    })
    .exactOptional(),
})

export type ContentReportJustification = z.infer<typeof ContentReportJustificationSchema>

export const ContentReportSchema = z.object({
  reportCreateTimestamp: z
    .string()
    .meta({
      description:
        'The time at which the report is generated. Always populated when it is in a response.',
    })
    .exactOptional(),
  reportJustification: ContentReportJustificationSchema.meta({
    description: 'Additional user-provided justification on the report. Optional.',
  }).exactOptional(),
  reportType: AppsDynamiteSharedContentReportTypeSchema.meta({
    description: 'Type of the report. Always populated when it is in a response.',
  }).exactOptional(),
  reporterUserId: UserIdSchema.meta({
    description: 'User ID of the reporter. Always populated when it is in a response.',
  }).exactOptional(),
  revisionCreateTimestamp: z
    .string()
    .meta({
      description:
        "Create timestamp of the revisions of the message when it's reported. Always populated when it is in a response.",
    })
    .exactOptional(),
})

export type ContentReport = z.infer<typeof ContentReportSchema>

export const ContentReportSummarySchema = z
  .object({
    numberReports: z
      .int32()
      .meta({ description: 'Total number of reports attached to this (revision of) message.' })
      .exactOptional(),
    numberReportsAllRevisions: z
      .int32()
      .meta({
        description:
          'Totoal number of reports attached to all revisions of this message (i.e. since creation). Set only when the request asks for it.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Summarized info of content reports. Usually less expensive to fetch than to fetch all detailed reports. Set only when the request asks for it.',
  })

export type ContentReportSummary = z.infer<typeof ContentReportSummarySchema>

export const ContextAttributeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute. It should not be empty. The maximum length is 32 characters. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The name will be normalized (lower-cased) before being matched.',
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'Text values of the attribute. The maximum number of elements is 10. The maximum length of an element in the array is 32 characters. The value will be normalized (lower-cased) before being matched.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A named attribute associated with an item which can be used for influencing the ranking of the item based on the context in the request.',
  })

export type ContextAttribute = z.infer<typeof ContextAttributeSchema>

export const ItemCountByStatusSchema = z.object({
  count: z
    .string()
    .meta({ description: 'Number of items matching the status code.' })
    .exactOptional(),
  indexedItemsCount: z
    .string()
    .meta({
      description:
        'Number of items matching the status code for which billing is done. This excludes virtual container items from the total count. This count would not be applicable for items with ERROR or NEW_ITEM status code.',
    })
    .exactOptional(),
  statusCode: z
    .enum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'])
    .meta({ description: 'Status of the items.' })
    .exactOptional(),
})

export type ItemCountByStatus = z.infer<typeof ItemCountByStatusSchema>

export const CustomerIndexStatsSchema = z
  .object({
    date: DateSchema.meta({
      description: 'The date for which statistics were calculated.',
    }).exactOptional(),
    itemCountByStatus: z
      .array(ItemCountByStatusSchema)
      .meta({ description: 'Number of items aggregrated by status code.' })
      .exactOptional(),
  })
  .meta({ description: 'Aggregation of items by status code as of the specified date.' })

export type CustomerIndexStats = z.infer<typeof CustomerIndexStatsSchema>

export const QueryCountByStatusSchema = z.object({
  count: z.string().exactOptional(),
  statusCode: z
    .int32()
    .meta({ description: 'This represents the http status code.' })
    .exactOptional(),
})

export type QueryCountByStatus = z.infer<typeof QueryCountByStatusSchema>

export const CustomerQueryStatsSchema = z.object({
  date: DateSchema.meta({
    description:
      'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
  }).exactOptional(),
  queryCountByStatus: z.array(QueryCountByStatusSchema).exactOptional(),
})

export type CustomerQueryStats = z.infer<typeof CustomerQueryStatsSchema>

export const CustomerSearchApplicationStatsSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'The count of search applications for the date.' })
      .exactOptional(),
    date: DateSchema.meta({
      description: 'The date for which search application stats were calculated.',
    }).exactOptional(),
  })
  .meta({ description: 'Search application stats for a customer for the given date.' })

export type CustomerSearchApplicationStats = z.infer<typeof CustomerSearchApplicationStatsSchema>

export const CustomerSessionStatsSchema = z.object({
  date: DateSchema.meta({
    description:
      'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
  }).exactOptional(),
  searchSessionsCount: z
    .string()
    .meta({ description: 'The count of search sessions on the day' })
    .exactOptional(),
})

export type CustomerSessionStats = z.infer<typeof CustomerSessionStatsSchema>

export const VPCSettingsSchema = z.object({
  project: z
    .string()
    .meta({
      description:
        'The resource name of the GCP Project to be used for VPC SC policy check. VPC security settings on this project will be honored for Cloud Search APIs after project_name has been updated through CustomerService. Format: projects/{project_id}',
    })
    .exactOptional(),
})

export type VPCSettings = z.infer<typeof VPCSettingsSchema>

export const CustomerSettingsSchema = z
  .object({
    auditLoggingSettings: AuditLoggingSettingsSchema.meta({
      description:
        'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
    }).exactOptional(),
    vpcSettings: VPCSettingsSchema.meta({
      description:
        'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents settings at a customer level.' })

export type CustomerSettings = z.infer<typeof CustomerSettingsSchema>

export const CustomerUserStatsSchema = z.object({
  date: DateSchema.meta({
    description:
      'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
  }).exactOptional(),
  oneDayActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past one day' })
    .exactOptional(),
  sevenDaysActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past seven days' })
    .exactOptional(),
  thirtyDaysActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past thirty days' })
    .exactOptional(),
})

export type CustomerUserStats = z.infer<typeof CustomerUserStatsSchema>

export const GSuitePrincipalSchema = z.object({
  gsuiteDomain: z
    .boolean()
    .meta({
      description:
        'This principal represents all users of the Google Workspace domain of the customer.',
    })
    .exactOptional(),
  gsuiteGroupEmail: z
    .string()
    .meta({ description: 'This principal references a Google Workspace group name.' })
    .exactOptional(),
  gsuiteUserEmail: z
    .string()
    .meta({ description: 'This principal references a Google Workspace user account.' })
    .exactOptional(),
})

export type GSuitePrincipal = z.infer<typeof GSuitePrincipalSchema>

export const DataSourceSchema = z
  .object({
    disableModifications: z
      .boolean()
      .meta({
        description:
          'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
      })
      .exactOptional(),
    disableServing: z
      .boolean()
      .meta({ description: 'Disable serving any search or assist results.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. Display name of the datasource The maximum length is 300 characters.',
      })
      .exactOptional(),
    indexingServiceAccounts: z
      .array(z.string())
      .meta({ description: 'List of service accounts that have indexing access.' })
      .exactOptional(),
    itemsVisibility: z
      .array(GSuitePrincipalSchema)
      .meta({
        description:
          'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
      })
      .exactOptional(),
    operationIds: z
      .array(z.string())
      .meta({
        description: 'IDs of the Long Running Operations (LROs) currently running for this schema.',
      })
      .exactOptional(),
    returnThumbnailUrls: z
      .boolean()
      .meta({
        description:
          'Can a user request to get thumbnail URI for Items indexed in this data source.',
      })
      .exactOptional(),
    shortName: z
      .string()
      .meta({
        description:
          "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Datasource is a logical namespace for items to be indexed. All items must belong to a datasource. This is the prerequisite before items can be indexed into Cloud Search.',
  })

export type DataSource = z.infer<typeof DataSourceSchema>

export const DataSourceIndexStatsSchema = z
  .object({
    date: DateSchema.meta({
      description:
        'The date for which index stats were calculated. If the date of request is not the current date then stats calculated on the next day are returned. Stats are calculated close to mid night in this case. If date of request is current date, then real time stats are returned.',
    }).exactOptional(),
    itemCountByStatus: z
      .array(ItemCountByStatusSchema)
      .meta({ description: 'Number of items aggregrated by status code.' })
      .exactOptional(),
  })
  .meta({ description: 'Aggregation of items by status code as of the specified date.' })

export type DataSourceIndexStats = z.infer<typeof DataSourceIndexStatsSchema>

export const FilterOptionsSchema = z
  .object({
    filter: FilterSchema.meta({
      description: 'Generic filter to restrict the search, such as `lang:en`, `site:xyz`.',
    }).exactOptional(),
    objectType: z
      .string()
      .meta({
        description:
          'If object_type is set, only objects of that type are returned. This should correspond to the name of the object that was registered within the definition of schema. The maximum length is 256 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Filter options to be applied on query.' })

export type FilterOptions = z.infer<typeof FilterOptionsSchema>

export const SourceSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Source name for content indexed by the Indexing API.' })
      .exactOptional(),
    predefinedSource: z
      .enum([
        'NONE',
        'QUERY_HISTORY',
        'PERSON',
        'GOOGLE_DRIVE',
        'GOOGLE_GMAIL',
        'GOOGLE_SITES',
        'GOOGLE_GROUPS',
        'GOOGLE_CALENDAR',
        'GOOGLE_KEEP',
      ])
      .meta({ description: 'Predefined content source for Google Apps.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines sources for the suggest/search APIs.' })

export type Source = z.infer<typeof SourceSchema>

export const DataSourceRestrictionSchema = z
  .object({
    filterOptions: z
      .array(FilterOptionsSchema)
      .meta({
        description:
          'Filter options restricting the results. If multiple filters are present, they are grouped by object type before joining. Filters with the same object type are joined conjunctively, then the resulting expressions are joined disjunctively. The maximum number of elements is 20. NOTE: Suggest API supports only few filters at the moment: "objecttype", "type" and "mimetype". For now, schema specific filters cannot be used to filter suggestions.',
      })
      .exactOptional(),
    source: SourceSchema.meta({ description: 'The source of restriction.' }).exactOptional(),
  })
  .meta({ description: 'Restriction on Datasource.' })

export type DataSourceRestriction = z.infer<typeof DataSourceRestrictionSchema>

export const DateOperatorOptionsSchema = z
  .object({
    greaterThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    lessThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the date property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          'Indicates the actual string required in the query in order to isolate the date property. For example, suppose an issue tracking schema object has a property named *closeDate* that specifies an operator with an operatorName of *closedon*. For searches on that data, queries like *closedon:<value>* show results only where the value of the *closeDate* property matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the indexed datasource. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional. Provides a search operator for date properties. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type DateOperatorOptions = z.infer<typeof DateOperatorOptionsSchema>

export const DatePropertyOptionsSchema = z
  .object({
    operatorOptions: DateOperatorOptionsSchema.meta({
      description: 'If set, describes how the date should be used as a search operator.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for date properties.' })

export type DatePropertyOptions = z.infer<typeof DatePropertyOptionsSchema>

export const DateValuesSchema = z
  .object({ values: z.array(DateSchema).exactOptional() })
  .meta({ description: 'List of date values.' })

export type DateValues = z.infer<typeof DateValuesSchema>

export const DebugOptionsSchema = z
  .object({
    enableDebugging: z
      .boolean()
      .meta({
        description:
          'If you are asked by Google to help with debugging, set this field. Otherwise, ignore this field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Shared request debug options for all cloudsearch RPC methods.' })

export type DebugOptions = z.infer<typeof DebugOptionsSchema>

export const DeleteQueueItemsRequestSchema = z.object({
  connectorName: z
    .string()
    .meta({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    })
    .exactOptional(),
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  queue: z
    .string()
    .meta({ description: 'The name of a queue to delete items from.' })
    .exactOptional(),
})

export type DeleteQueueItemsRequest = z.infer<typeof DeleteQueueItemsRequestSchema>

export const DisplayedPropertySchema = z
  .object({
    propertyName: z
      .string()
      .meta({
        description:
          'The name of the top-level property as defined in a property definition for the object. If the name is not a defined property in the schema, an error is given when attempting to update the schema.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a top-level property within the object that should be displayed in search results. The values of the chosen properties is displayed in the search results along with the display label for that property if one is specified. If a display label is not specified, only the values is shown.',
  })

export type DisplayedProperty = z.infer<typeof DisplayedPropertySchema>

export const DoubleOperatorOptionsSchema = z
  .object({
    operatorName: z
      .string()
      .meta({
        description:
          'Indicates the operator name required in the query in order to use the double property in sorting or as a facet. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for double properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type DoubleOperatorOptions = z.infer<typeof DoubleOperatorOptionsSchema>

export const DoublePropertyOptionsSchema = z
  .object({
    operatorOptions: DoubleOperatorOptionsSchema.meta({
      description: 'If set, describes how the double should be used as a search operator.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for double properties.' })

export type DoublePropertyOptions = z.infer<typeof DoublePropertyOptionsSchema>

export const DoubleValuesSchema = z
  .object({ values: z.array(z.number()).exactOptional() })
  .meta({ description: 'List of double values.' })

export type DoubleValues = z.infer<typeof DoubleValuesSchema>

export const DriveFollowUpRestrictSchema = z
  .object({
    type: z.enum(['UNSPECIFIED', 'FOLLOWUP_SUGGESTIONS', 'FOLLOWUP_ACTION_ITEMS']).exactOptional(),
  })
  .meta({ description: 'Drive follow-up search restricts (e.g. "followup:suggestions").' })

export type DriveFollowUpRestrict = z.infer<typeof DriveFollowUpRestrictSchema>

export const DriveLocationRestrictSchema = z
  .object({ type: z.enum(['UNSPECIFIED', 'TRASHED', 'STARRED']).exactOptional() })
  .meta({ description: 'Drive location search restricts (e.g. "is:starred").' })

export type DriveLocationRestrict = z.infer<typeof DriveLocationRestrictSchema>

export const DriveMimeTypeRestrictSchema = z
  .object({
    type: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({ description: 'Drive mime-type search restricts (e.g. "type:pdf").' })

export type DriveMimeTypeRestrict = z.infer<typeof DriveMimeTypeRestrictSchema>

export const DriveTimeSpanRestrictSchema = z
  .object({
    type: z
      .enum(['UNSPECIFIED', 'TODAY', 'YESTERDAY', 'LAST_7_DAYS', 'LAST_30_DAYS', 'LAST_90_DAYS'])
      .exactOptional(),
  })
  .meta({
    description: 'The time span search restrict (e.g. "after:2017-09-11 before:2017-09-12").',
  })

export type DriveTimeSpanRestrict = z.infer<typeof DriveTimeSpanRestrictSchema>

export const DynamiteMessagesScoringInfoSchema = z
  .object({
    commonContactCount: z.string().exactOptional(),
    commonCountToContactListCountRatio: z.number().exactOptional(),
    commonCountToMembershipCountRatio: z.number().exactOptional(),
    creatorGaiaId: z.string().exactOptional(),
    creatorInSearcherContactList: z.boolean().exactOptional(),
    crowdingMultiplier: z.number().exactOptional(),
    dasContactCount: z.string().exactOptional(),
    finalScore: z.number().exactOptional(),
    freshnessScore: z.number().exactOptional(),
    joinedSpaceAffinityScore: z.number().exactOptional(),
    lastReadTimestampAgeInDays: z.number().exactOptional(),
    messageAgeInDays: z.number().exactOptional(),
    messageSenderAffinityScore: z.number().exactOptional(),
    spaceId: z.string().exactOptional(),
    spaceMembershipCount: z.string().exactOptional(),
    topicalityScore: z.number().exactOptional(),
    unjoinedSpaceAffinityScore: z.number().exactOptional(),
  })
  .meta({
    description:
      'This is the proto for holding message level scoring information. This data is used for logging in query-api server and for testing purposes.',
  })

export type DynamiteMessagesScoringInfo = z.infer<typeof DynamiteMessagesScoringInfoSchema>

export const DynamiteSpacesScoringInfoSchema = z
  .object({
    affinityScore: z.number().exactOptional(),
    commonContactCountAffinityScore: z.number().exactOptional(),
    contactsIntersectionCount: z.number().exactOptional(),
    finalScore: z.number().exactOptional(),
    freshnessScore: z.number().exactOptional(),
    joinedSpacesAffinityScore: z.number().exactOptional(),
    lastMessagePostedTimestampSecs: z.string().exactOptional(),
    lastReadTimestampSecs: z.string().exactOptional(),
    memberCountScore: z.number().exactOptional(),
    memberMetadataCount: z.number().exactOptional(),
    messageScore: z.number().exactOptional(),
    numAucContacts: z.string().exactOptional(),
    smallContactListAffinityScore: z.number().exactOptional(),
    smallUnjoinedSpacesAffinityScore: z.number().exactOptional(),
    spaceAgeInDays: z.number().exactOptional(),
    spaceCreationTimestampSecs: z.string().exactOptional(),
    topicalityScore: z.number().exactOptional(),
  })
  .meta({
    description:
      'This is the proto for holding space level scoring information. This data is used for logging in query-api server and for testing purposes.',
  })

export type DynamiteSpacesScoringInfo = z.infer<typeof DynamiteSpacesScoringInfoSchema>

export const EmailAddressSchema = z
  .object({
    customType: z
      .string()
      .meta({
        description:
          'If the value of type is custom, this property contains the custom type string.',
      })
      .exactOptional(),
    emailAddress: z.string().meta({ description: 'The email address.' }).exactOptional(),
    emailUrl: z.string().meta({ description: 'The URL to send email.' }).exactOptional(),
    primary: z
      .boolean()
      .meta({
        description:
          "Indicates if this is the user's primary email. Only one entry can be marked as primary.",
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the email account. Acceptable values are: "custom", "home", "other", "work".',
      })
      .exactOptional(),
  })
  .meta({ description: "A person's email address." })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EnumOperatorOptionsSchema = z
  .object({
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the enum property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Used to provide a search operator for enum properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched. For example, if you provide no operator for a *priority* enum property with possible values *p0* and *p1*, a query that contains the term *p0* returns items that have *p0* as the value of the *priority* property, as well as any items that contain the string *p0* in other fields. If you provide an operator name for the enum, such as *priority*, then search users can use that operator to refine results to only items that have *p0* as this property's value, with the query *priority:p0*.",
  })

export type EnumOperatorOptions = z.infer<typeof EnumOperatorOptionsSchema>

export const EnumValuePairSchema = z
  .object({
    integerValue: z
      .int32()
      .meta({
        description: 'The integer value of the EnumValuePair which must be non-negative. Optional.',
      })
      .exactOptional(),
    stringValue: z
      .string()
      .meta({
        description: 'The string value of the EnumValuePair. The maximum length is 32 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The enumeration value pair defines two things: a required string value and an optional integer value. The string value defines the necessary query term required to retrieve that item, such as *p0* for a priority item. The integer value determines the ranking of that string value relative to other enumerated values for the same property. For example, you might associate *p0* with *0* and define another enum pair such as *p1* and *1*. You must use the integer value in combination with ordered ranking to set the ranking of a given value relative to other enumerated values for the same property name. Here, a ranking order of DESCENDING for *priority* properties results in a ranking boost for items indexed with a value of *p0* compared to items indexed with a value of *p1*. Without a specified ranking order, the integer value has no effect on item ranking.',
  })

export type EnumValuePair = z.infer<typeof EnumValuePairSchema>

export const EnumPropertyOptionsSchema = z
  .object({
    operatorOptions: EnumOperatorOptionsSchema.meta({
      description: 'If set, describes how the enum should be used as a search operator.',
    }).exactOptional(),
    orderedRanking: z
      .enum(['NO_ORDER', 'ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Used to specify the ordered ranking for the enumeration that determines how the integer values provided in the possible EnumValuePairs are used to rank results. If specified, integer values must be provided for all possible EnumValuePair values given for this property. Can only be used if isRepeatable is false.',
      })
      .exactOptional(),
    possibleValues: z
      .array(EnumValuePairSchema)
      .meta({
        description:
          'The list of possible values for the enumeration property. All EnumValuePairs must provide a string value. If you specify an integer value for one EnumValuePair, then all possible EnumValuePairs must provide an integer value. Both the string value and integer value must be unique over all possible values. Once set, possible values cannot be removed or modified. If you supply an ordered ranking and think you might insert additional enum values in the future, leave gaps in the initial integer values to allow adding a value in between previously registered values. The maximum number of elements is 100.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The options for enum properties, which allow you to define a restricted set of strings to match user queries, set rankings for those string values, and define an operator name to be paired with those strings so that users can narrow results to only items with a specific value. For example, for items in a request tracking system with priority information, you could define *p0* as an allowable enum value and tie this enum to the operator name *priority* so that search users could add *priority:p0* to their query to restrict the set of results to only those items indexed with the value *p0*.',
  })

export type EnumPropertyOptions = z.infer<typeof EnumPropertyOptionsSchema>

export const EnumValuesSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'The maximum allowable length for string values is 32 characters.' })
      .exactOptional(),
  })
  .meta({ description: 'List of enum values.' })

export type EnumValues = z.infer<typeof EnumValuesSchema>

export const ErrorMessageSchema = z
  .object({ errorMessage: z.string().exactOptional(), source: SourceSchema.exactOptional() })
  .meta({ description: 'Error message per source response.' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorInfoSchema = z
  .object({ errorMessages: z.array(ErrorMessageSchema).exactOptional() })
  .meta({ description: 'Error information about the response.' })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const FacetBucketSchema = z
  .object({
    count: z
      .int32()
      .meta({
        description:
          'Number of results that match the bucket value. Counts are only returned for searches when count accuracy is ensured. Cloud Search does not guarantee facet counts for any query and facet counts might be present only intermittently, even for identical queries. Do not build dependencies on facet count existence; instead use facet ount percentages which are always returned.',
      })
      .exactOptional(),
    filter: FilterSchema.meta({
      description:
        'Filter to be passed in the search request if the corresponding bucket is selected.',
    }).exactOptional(),
    percentage: z
      .int32()
      .meta({
        description:
          'Percent of results that match the bucket value. The returned value is between (0-100], and is rounded down to an integer if fractional. If the value is not explicitly returned, it represents a percentage value that rounds to 0. Percentages are returned for all searches, but are an estimate. Because percentages are always returned, you should render percentages instead of counts.',
      })
      .exactOptional(),
    value: ValueSchema.exactOptional(),
  })
  .meta({
    description:
      'A bucket in a facet is the basic unit of operation. A bucket can comprise either a single value OR a contiguous range of values, depending on the type of the field bucketed. FacetBucket is currently used only for returning the response object.',
  })

export type FacetBucket = z.infer<typeof FacetBucketSchema>

export const IntegerFacetingOptionsSchema = z
  .object({
    integerBuckets: z
      .array(z.string())
      .meta({
        description:
          'Buckets for given integer values should be in strictly ascending order. For example, if values supplied are (1,5,10,100), the following facet buckets will be formed {<1, [1,5), [5-10), [10-100), >=100}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used to specify integer faceting options.' })

export type IntegerFacetingOptions = z.infer<typeof IntegerFacetingOptionsSchema>

export const FacetOptionsSchema = z
  .object({
    integerFacetingOptions: IntegerFacetingOptionsSchema.meta({
      description:
        'If set, describes integer faceting options for the given integer property. The corresponding integer property in the schema should be marked isFacetable. The number of buckets returned would be minimum of this and num_facet_buckets.',
    }).exactOptional(),
    numFacetBuckets: z
      .int32()
      .meta({
        description:
          'Maximum number of facet buckets that should be returned for this facet. Defaults to 10. Maximum value is 100.',
      })
      .exactOptional(),
    objectType: z
      .string()
      .meta({
        description:
          'If object_type is set, only those objects of that type will be used to compute facets. If empty, then all objects will be used to compute facets.',
      })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      })
      .exactOptional(),
    sourceName: z
      .string()
      .meta({
        description:
          'Source name to facet on. Format: datasources/{source_id} If empty, all data sources will be used.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies operators to return facet results for. There will be one FacetResult for every source_name/object_type/operator_name combination.',
  })

export type FacetOptions = z.infer<typeof FacetOptionsSchema>

export const FacetResultSchema = z
  .object({
    buckets: z
      .array(FacetBucketSchema)
      .meta({
        description:
          'FacetBuckets for values in response containing at least a single result with the corresponding filter.',
      })
      .exactOptional(),
    objectType: z
      .string()
      .meta({ description: 'Object type for which facet results are returned. Can be empty.' })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          'The name of the operator chosen for faceting. @see cloudsearch.SchemaPropertyOptions',
      })
      .exactOptional(),
    sourceName: z
      .string()
      .meta({ description: 'Source name for which facet results are returned. Will not be empty.' })
      .exactOptional(),
  })
  .meta({ description: 'Source specific facet response' })

export type FacetResult = z.infer<typeof FacetResultSchema>

export const FieldViolationSchema = z.object({
  description: z.string().meta({ description: 'The description of the error.' }).exactOptional(),
  field: z.string().meta({ description: 'Path of field with violation.' }).exactOptional(),
})

export type FieldViolation = z.infer<typeof FieldViolationSchema>

export const FilterCreatedSchema = z.object({}).meta({ description: 'A filter was created.' })

export type FilterCreated = z.infer<typeof FilterCreatedSchema>

export const FilterDeletedSchema = z.object({}).meta({ description: 'A filter was deleted.' })

export type FilterDeleted = z.infer<typeof FilterDeletedSchema>

export const FilterUpdateSchema = z
  .object({
    filterCreated: FilterCreatedSchema.exactOptional(),
    filterDeleted: FilterDeletedSchema.exactOptional(),
    filterId: z.string().exactOptional(),
  })
  .meta({
    description:
      'HistoryRecord for changes associated with a filter, namely: FILTER_CREATED FILTER_DELETED',
  })

export type FilterUpdate = z.infer<typeof FilterUpdateSchema>

export const ImapsyncFolderAttributeFolderMessageFlagsSchema = z.object({
  flagged: z.boolean().meta({ description: 'Flagged state of the message.' }).exactOptional(),
  seen: z.boolean().meta({ description: 'Seen state of the message.' }).exactOptional(),
})

export type ImapsyncFolderAttributeFolderMessageFlags = z.infer<
  typeof ImapsyncFolderAttributeFolderMessageFlagsSchema
>

export const ImapsyncFolderAttributeFolderMessageSchema = z.object({
  flags: ImapsyncFolderAttributeFolderMessageFlagsSchema.meta({
    description: 'Flags of the message. Represents unseen and flagged state.',
  }).exactOptional(),
  uid: z.string().meta({ description: 'UID of the message.' }).exactOptional(),
})

export type ImapsyncFolderAttributeFolderMessage = z.infer<
  typeof ImapsyncFolderAttributeFolderMessageSchema
>

export const FolderSchema = z.object({
  id: z.string().meta({ description: 'Folder mapping id.' }).exactOptional(),
  message: z
    .array(ImapsyncFolderAttributeFolderMessageSchema)
    .meta({ description: 'One for each copy of the message in the IMAP folder.' })
    .exactOptional(),
})

export type Folder = z.infer<typeof FolderSchema>

export const FolderAttributeSchema = z
  .object({
    folder: z
      .array(FolderSchema)
      .meta({ description: 'List of all IMAP folders where the message presents.' })
      .exactOptional(),
  })
  .meta({ description: 'This is the content of //imapsync/folder attribute.' })

export type FolderAttribute = z.infer<typeof FolderAttributeSchema>

export const FreshnessOptionsSchema = z
  .object({
    freshnessDuration: z
      .string()
      .meta({
        description:
          'The duration after which an object should be considered stale. The default value is 180 days (in seconds).',
      })
      .exactOptional(),
    freshnessProperty: z
      .string()
      .meta({
        description:
          'This property indicates the freshness level of the object in the index. If set, this property must be a top-level property within the property definitions and it must be a timestamp type or date type. Otherwise, the Indexing API uses updateTime as the freshness indicator. The maximum length is 256 characters. When a property is used to calculate freshness, the value defaults to 2 years from the current time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates which freshness property to use when adjusting search ranking for an item. Fresher, more recent dates indicate higher quality. Use the freshness option property that best works with your data. For fileshare documents, last modified time is most relevant. For calendar event data, the time when the event occurs is a more relevant freshness indicator. In this way, calendar events that occur closer to the time of the search query are considered higher quality and ranked accordingly.',
  })

export type FreshnessOptions = z.infer<typeof FreshnessOptionsSchema>

export const ImapUidsReassignSchema = z.object({
  labelId: z.string().meta({ description: 'Label' }).exactOptional(),
  messageId: z.array(z.string()).meta({ description: 'The message Ids' }).exactOptional(),
})

export type ImapUidsReassign = z.infer<typeof ImapUidsReassignSchema>

export const ImapUpdateSchema = z
  .object({ imapUidsReassign: ImapUidsReassignSchema.exactOptional() })
  .meta({
    description: 'HistoryRecord for changes associated with IMAP, namely: IMAP_UIDS_REASSIGN',
  })

export type ImapUpdate = z.infer<typeof ImapUpdateSchema>

export const LabelCreatedSchema = z.object({}).meta({ description: 'A label was created.' })

export type LabelCreated = z.infer<typeof LabelCreatedSchema>

export const LabelDeletedSchema = z.object({}).meta({ description: 'A label was deleted.' })

export type LabelDeleted = z.infer<typeof LabelDeletedSchema>

export const LabelRenamedSchema = z
  .object({ oldCanonicalName: z.string().exactOptional() })
  .meta({ description: 'A label was renamed.' })

export type LabelRenamed = z.infer<typeof LabelRenamedSchema>

export const LabelUpdatedSchema = z
  .object({})
  .meta({ description: 'A label pref was updated outside of a rename, create, or delete.' })

export type LabelUpdated = z.infer<typeof LabelUpdatedSchema>

export const LabelUpdateSchema = z
  .object({
    canonicalName: z.string().exactOptional(),
    labelCreated: LabelCreatedSchema.exactOptional(),
    labelDeleted: LabelDeletedSchema.exactOptional(),
    labelId: z.string().exactOptional(),
    labelRenamed: LabelRenamedSchema.exactOptional(),
    labelUpdated: LabelUpdatedSchema.exactOptional(),
    syncId: z.uint32().exactOptional(),
  })
  .meta({
    description:
      'HistoryRecord for changes associated with a label, namely: LABEL_CREATED LABEL_DELETED LABEL_RENAMED LABEL_UPDATED',
  })

export type LabelUpdate = z.infer<typeof LabelUpdateSchema>

export const FuseboxPrefUpdatePreStateSchema = z
  .object({ value: z.string().exactOptional() })
  .meta({ description: 'If the Value field is not set this means the pref did not exist.' })

export type FuseboxPrefUpdatePreState = z.infer<typeof FuseboxPrefUpdatePreStateSchema>

export const PrefDeletedSchema = z.object({}).meta({ description: 'PREF_DELETED' })

export type PrefDeleted = z.infer<typeof PrefDeletedSchema>

export const PrefWrittenSchema = z
  .object({ value: z.string().exactOptional() })
  .meta({ description: 'PREF_WRITTEN' })

export type PrefWritten = z.infer<typeof PrefWrittenSchema>

export const PrefUpdateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the affected preference.' }).exactOptional(),
    preState: FuseboxPrefUpdatePreStateSchema.exactOptional(),
    prefDeleted: PrefDeletedSchema.exactOptional(),
    prefWritten: PrefWrittenSchema.exactOptional(),
  })
  .meta({
    description:
      'HistoryRecord for changes associated with prefs, namely: PREF_WRITTEN PREF_DELETED',
  })

export type PrefUpdate = z.infer<typeof PrefUpdateSchema>

export const LabelAddedSchema = z
  .object({
    labelId: z.string().exactOptional(),
    labelName: z.string().exactOptional(),
    messageKeys: z.array(MultiKeySchema).exactOptional(),
    syncId: z.uint32().exactOptional(),
  })
  .meta({ description: 'A label was added to some (subset of the) messages in this thread.' })

export type LabelAdded = z.infer<typeof LabelAddedSchema>

export const LabelRemovedSchema = z
  .object({
    labelId: z.string().exactOptional(),
    labelName: z.string().exactOptional(),
    messageKeys: z.array(MultiKeySchema).exactOptional(),
    syncId: z.uint32().exactOptional(),
  })
  .meta({ description: 'A label was removed from some (subset of the) messages in this thread.' })

export type LabelRemoved = z.infer<typeof LabelRemovedSchema>

export const MessageAddedSchema = z
  .object({
    attributeIds: z.array(z.string()).exactOptional(),
    labelIds: z.array(z.string()).exactOptional(),
    messageKey: MultiKeySchema.exactOptional(),
    syncIds: z
      .array(z.uint32())
      .meta({ description: 'Note that there can be fewer sync ids than label ids.' })
      .exactOptional(),
  })
  .meta({ description: 'A message was added. Specifying id and initial labels.' })

export type MessageAdded = z.infer<typeof MessageAddedSchema>

export const ImapSyncDeleteSchema = z
  .object({
    mappings: FolderAttributeSchema.meta({
      description: 'Contains the value of //imapsync/folder attribute of deleted message.',
    }).exactOptional(),
    msgId: z.string().exactOptional(),
  })
  .meta({
    description:
      'Message delete history record extension that exports //imapsync/folder attribute of deleted messages which have ^is label.',
  })

export type ImapSyncDelete = z.infer<typeof ImapSyncDeleteSchema>

export const WonderMessageMappingSchema = z
  .object({
    wonderCardMessageId: z
      .array(z.string())
      .meta({
        description:
          'List of wonder card (client-generated) message IDs generated based on the original message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Card mapping attached to original message as an attribute stored at /wonder/message_mapping/{vertical} Next ID: 2',
  })

export type WonderMessageMapping = z.infer<typeof WonderMessageMappingSchema>

export const WonderCardDeleteSchema = z
  .object({
    messageMappings: z
      .record(z.string(), WonderMessageMappingSchema)
      .meta({
        description:
          'Contains <{@code WonderCardType} enum value, value of /wonder/message_mapping/{vertical} attribute of deleted message> pairs.',
      })
      .exactOptional(),
    msgId: z
      .string()
      .meta({ description: 'Message ID of the original deleted message' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have any smartmail label (eg. ^cob_sm_invoice). go/how-dd-card-deletion',
  })

export type WonderCardDelete = z.infer<typeof WonderCardDeleteSchema>

export const MessageDeletedSchema = z
  .object({
    imapSyncMappings: z
      .array(ImapSyncDeleteSchema)
      .meta({
        description:
          "Value of coproc's message delete history record extension that exports /imapsync/folder attribute of deleted messages which have ^is label.",
      })
      .exactOptional(),
    messageKeys: z.array(MultiKeySchema).exactOptional(),
    wonderCardMappings: z
      .array(WonderCardDeleteSchema)
      .meta({
        description:
          "Value of coproc's message delete history record extension that exports /wonder/message_mapping/{vertical} attribute of deleted messages which have smartmail label (eg. ^cob_sm_invoice, etc).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Some (subset of the) messages in this thread were deleted.' })

export type MessageDeleted = z.infer<typeof MessageDeletedSchema>

export const PreStateSchema = z
  .object({
    labelIds: z.array(z.string()).exactOptional(),
    messageKey: MultiKeySchema.exactOptional(),
    syncIds: z
      .array(z.uint32())
      .meta({ description: 'Note that there can be fewer sync ids than label ids.' })
      .exactOptional(),
    threadKey: MultiKeySchema.exactOptional(),
  })
  .meta({
    description:
      'State of the thread previous to the update. This really just describes the label state of all messages before the update.',
  })

export type PreState = z.infer<typeof PreStateSchema>

export const ThreadKeySetSchema = z
  .object({
    messageKeys: z
      .array(MultiKeySchema)
      .meta({ description: 'Messages on which the thread_key was changed.' })
      .exactOptional(),
    newThreadKey: MultiKeySchema.meta({
      description: 'The new thread_key for this thread',
    }).exactOptional(),
  })
  .meta({ description: 'The ThreadKey was set on some (subset of the) messages in this thread.' })

export type ThreadKeySet = z.infer<typeof ThreadKeySetSchema>

export const TopicStateSchema = z
  .object({
    labelIdMessageCount: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'Map of label => count of topic constituent messages with label These only contain counts of labels that are relevant for topic normalization/denormalization. Eg. If a topic thread has 5 constituents, 4 of which are in inbox, this will contain ^i => 4. Some labels of interest are archive, inbox, trash, spam, etc.',
      })
      .exactOptional(),
    numConstituents: z
      .int32()
      .meta({ description: 'Number of constituents for this entity.' })
      .exactOptional(),
  })
  .meta({ description: 'State of an topic thread as maintained within Tingle.' })

export type TopicState = z.infer<typeof TopicStateSchema>

export const TopicStateUpdateSchema = z.object({ topicState: TopicStateSchema.exactOptional() })

export type TopicStateUpdate = z.infer<typeof TopicStateUpdateSchema>

export const ThreadUpdateSchema = z
  .object({
    attributeRemoved: AttributeRemovedSchema.exactOptional(),
    attributeSet: AttributeSetSchema.exactOptional(),
    labelAdded: LabelAddedSchema.exactOptional(),
    labelRemoved: LabelRemovedSchema.exactOptional(),
    lastHistoryRecordId: z
      .string()
      .meta({
        description: 'Indicates the record id of the last operation that modified this thread.',
      })
      .exactOptional(),
    messageAdded: MessageAddedSchema.exactOptional(),
    messageDeleted: MessageDeletedSchema.exactOptional(),
    originalThreadKey: MultiKeySchema.meta({
      description:
        'The first non-empty thread-key on any message in the thread (including deleted messages). This field has been introduced to maintain backward compatibility for clients that are not subthread aware.',
    }).exactOptional(),
    preState: z
      .array(PreStateSchema)
      .meta({
        description:
          'The PreStates of all messages before the transaction. These are suppressed if the client requested that prestates not be included in the output of the GetHistoryRequest.',
      })
      .exactOptional(),
    threadKey: MultiKeySchema.meta({ description: 'Affected thread' }).exactOptional(),
    threadKeySet: ThreadKeySetSchema.exactOptional(),
    threadLocator: z.string().meta({ description: 'Thread PLID' }).exactOptional(),
    topicStateUpdate: TopicStateUpdateSchema.exactOptional(),
  })
  .meta({
    description:
      'HistoryRecord for changes associated with a thread, namely: MESSAGE_ADDED MESSAGE_DELETED LABEL_ADDED LABEL_REMOVED ATTRIBUTE_SET ATTRIBUTE_REMOVED THREAD_KEY_SET All label_ids refer to the (unchanging) value as defined by the Label.id field in labels.proto. In particular, it is *not* the canonical_name.',
  })

export type ThreadUpdate = z.infer<typeof ThreadUpdateSchema>

export const TransactionContextSchema = z
  .object({
    endingRecordId: z
      .string()
      .meta({
        description:
          'The last HistoryRecord of the transaction. Note that this may correspond to a record that is filtered by Tingle (and thus not returned to the client). See http://b/9513464.',
      })
      .exactOptional(),
    startingRecordId: z
      .string()
      .meta({
        description:
          'The first HistoryRecord of the transaction. Note that this may be a record of type INTERNAL.',
      })
      .exactOptional(),
    writeTimestampUs: z
      .string()
      .meta({ description: 'The microsecond timestamp of the transaction.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Storage information pertaining to the transaction with which a HistoryRecord is associated.',
  })

export type TransactionContext = z.infer<typeof TransactionContextSchema>

export const TransactionDebugInfoSchema = z
  .object({})
  .meta({
    description:
      'HistoryRecord for debug info associated with the transaction, namely: TXN_DEBUG_INFO TODO(b/143845917) This is a short-term workaround for unblocking fusebox writes migration. Clean up the code or land a long-term solution after the rollout. go/diff-to-historyrecord',
  })

export type TransactionDebugInfo = z.infer<typeof TransactionDebugInfoSchema>

export const HistoryRecordSchema = z.object({
  clientContext: ClientContextSchema.meta({
    description:
      'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
  }).exactOptional(),
  filterUpdate: FilterUpdateSchema.exactOptional(),
  imapUpdate: ImapUpdateSchema.exactOptional(),
  labelUpdate: LabelUpdateSchema.exactOptional(),
  prefUpdate: PrefUpdateSchema.exactOptional(),
  recordId: z
    .string()
    .meta({
      description:
        'Each HistoryRecord has a unique id. Ids are monotonically increasing, and not necessarily contiguous.',
    })
    .exactOptional(),
  threadUpdate: ThreadUpdateSchema.exactOptional(),
  transactionContext: TransactionContextSchema.meta({
    description:
      'This will almost always be set, but there are corner cases in which the information is not available, and thus applications must handle its absence appropriately.',
  }).exactOptional(),
  txnDebugInfo: TransactionDebugInfoSchema.exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type HistoryRecord = z.infer<typeof HistoryRecordSchema>

export const HistorySchema = z
  .object({ record: z.array(HistoryRecordSchema).exactOptional() })
  .meta({ description: 'The most recent history records associated with the item.' })

export type History = z.infer<typeof HistorySchema>

export const LabelsSchema = z.object({
  displayName: z
    .array(z.string())
    .meta({
      description:
        'The display name of the labels. This is populated (instead of the id) when the request fetch_spec has LABEL_DISPLAY_NAMES.',
    })
    .exactOptional(),
  id: z
    .array(z.string())
    .meta({ description: 'The ids of the labels attached to the Item, e.g. "^i", "^x_1"' })
    .exactOptional(),
})

export type Labels = z.infer<typeof LabelsSchema>

export const ReferenceSchema = z
  .object({
    blobId: z.string().exactOptional(),
    contentType: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    key: z.string().meta({ description: 'LINT.IfChange' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'LINT.ThenChange(//depot/google3/storage/slice/production/gmail/ user_data_tables.pi)',
      })
      .exactOptional(),
    size: z.string().exactOptional(),
  })
  .meta({
    description:
      'All fields in this proto are now columns in spanner see google3/storage/slice/production/gmail/user_data_tables.pi for documentation.',
  })

export type Reference = z.infer<typeof ReferenceSchema>

export const ReferencesSchema = z.object({ references: z.array(ReferenceSchema).exactOptional() })

export type References = z.infer<typeof ReferencesSchema>

export const MatchInfoSchema = z.object({
  matchingImageReferenceKey: z
    .array(z.string())
    .meta({ description: 'Reference keys for image attachments that matches search query.' })
    .exactOptional(),
})

export type MatchInfo = z.infer<typeof MatchInfoSchema>

export const ItemPartsSchema = z
  .object({})
  .meta({
    description:
      'Container for type-specific extensions of an Item. This protobuf is defined in a separate file to allow types to reference/extend the message without depending on other fusebox protobufs. See items.proto.',
  })

export type ItemParts = z.infer<typeof ItemPartsSchema>

export const JobsettedServerSpecSchema = z
  .object({
    portName: z
      .string()
      .meta({
        description: 'E.g. "gateway", "stubby" etc. Leave unset to use the default unnamed port.',
      })
      .exactOptional(),
    serverName: z
      .string()
      .meta({ description: 'E.g. "satellite-server", "bigtop-sync", etc.' })
      .exactOptional(),
  })
  .meta({ description: 'Identifies a jobsetted server as a target for Trigger dispatch.' })

export type JobsettedServerSpec = z.infer<typeof JobsettedServerSpecSchema>

export const MessageSetSchema = z
  .object({})
  .meta({ description: "This is proto2's version of MessageSet." })

export type MessageSet = z.infer<typeof MessageSetSchema>

export const RpcOptionsSchema = z
  .object({
    requestExtensions: MessageSetSchema.meta({
      description:
        "The RPC's request extensions (i.e. RPC::request_extensions(), a.k.a. the Stubby side channel) will be merged with the specified [request_extensions]. When Triggers are batched, the RPC's request extensions will be merged with all of the [request_extensions] of the Triggers in the batch. Note that merging of request extensions follows standard protocol buffer semantics; values of singular fields override previous values, and values of repeated fields are appended (In the case of Triggers, Triggers with later fire times will be merged after Triggers with earlier fire times in the same batch). It is not advised to specify extensions with repeated fields on batchable Triggers.",
    }).exactOptional(),
  })
  .meta({ description: 'Options for Triggers dispatched via RPC.' })

export type RpcOptions = z.infer<typeof RpcOptionsSchema>

export const TriggerActionSchema = z.object({
  action: z
    .enum([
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
    ])
    .exactOptional(),
  data: z
    .string()
    .meta({ description: 'Clients should use extensions on the Trigger message instead.' })
    .exactOptional(),
  dataInt: z.string().exactOptional(),
})

export type TriggerAction = z.infer<typeof TriggerActionSchema>

export const TriggerKeySchema = z
  .object({
    instanceId: z
      .string()
      .meta({
        description:
          'Identifier to distinguish multiple Triggers of the same type (per message or per account).',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A non-empty string that identifies the type of Trigger. Triggers of the same type may be batched together. The universe of values for the type field should be finite as it is used as a stats key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A TriggerKey (type + instance_id) uniquely identifies a trigger within a message for a message-trigger and within an account for an account-trigger.',
  })

export type TriggerKey = z.infer<typeof TriggerKeySchema>

export const TriggerSchema = z.object({
  actionType: z
    .uint32()
    .meta({
      description:
        'Each dispatcher should use an enum to for the actions that it supports. If a dispatcher has only one action, this does not need to be set. (It can be expanded later, defining the default behaviour as type 0.) For purposes such as batching, the type of a trigger is (dispatcher, action_type).',
    })
    .exactOptional(),
  batchTimeUs: z
    .string()
    .meta({
      description:
        'Maximum possible delay in micros that can be tolerated so triggers can be batched, which makes processing more efficient compared to firing triggers individually. Note that the actual fire time will be somewhere in the timerange interval [fire_time_us, fire_time_us + batch_time_us).',
    })
    .exactOptional(),
  dispatchId: z
    .uint32()
    .meta({ description: 'Must be set for DISPATCHER_STUBBY_DISPATCHER.' })
    .exactOptional(),
  dispatcher: z
    .enum([
      'DISPATCHER_COPROC',
      'DISPATCHER_JOBSETTED_PRIMARY',
      'DISPATCHER_STRATUS',
      'DISPATCHER_TASKS_SERVER',
      'DISPATCHER_STUBBY_DISPATCHER',
      'DISPATCHER_CS',
    ])
    .meta({ description: 'Which server should interpret action_type.' })
    .exactOptional(),
  fireTimeUs: z
    .string()
    .meta({
      description:
        'Earliest time to fire at in microseconds. The actual time that the trigger will fire will be in the timerange: [fire_time_us, fire_time_us + batch_time_us).',
    })
    .exactOptional(),
  jobsettedServerSpec: JobsettedServerSpecSchema.meta({
    description: 'Must be set for DISPATCHER_JOBSETTED_PRIMARY.',
  }).exactOptional(),
  key: z.string().meta({ description: 'The trigger key, if applicable.' }).exactOptional(),
  rpcOptions: RpcOptionsSchema.exactOptional(),
  sliceFireTimeUs: z
    .string()
    .meta({
      description:
        'The slice_fire_time_us is automatically computed and stored as part of the trigger write. It represents the exact fire time at which the trigger will be queued to fire and will satisfy fire_time_us < slice_fire_time_us <= fire_time_us + batch_time_us Triggers have an index row in the slice trigger index with the row prefix matching this time. Note that this field is internal to gmail_cp and is ignored if set by external clients when adding / updating triggers.',
    })
    .exactOptional(),
  triggerAction: TriggerActionSchema.meta({
    description: 'Trigger action to perform. This should always be set.',
  }).exactOptional(),
  triggerKey: TriggerKeySchema.meta({
    description:
      'The TriggerKey will uniquely determine a trigger within a given context. A context is a single message for message triggers or a single account for account triggers.',
  }).exactOptional(),
})

export type Trigger = z.infer<typeof TriggerSchema>

export const TriggersSchema = z.object({
  triggers: z.array(TriggerSchema).meta({ description: 'A list of triggers.' }).exactOptional(),
})

export type Triggers = z.infer<typeof TriggersSchema>

export const FuseboxItemSchema = z
  .object({
    attributes: AttributesSchema.exactOptional(),
    creationTimeMicroseconds: z
      .string()
      .meta({ description: 'The creation time of the Item in micro seconds.' })
      .exactOptional(),
    history: HistorySchema.exactOptional(),
    itemKey: MultiKeySchema.meta({
      description:
        'The key is used to refer to an item. Note that every field of the MultiKey is unique to the Item, and thus the Item can be looked up by any of the fields.',
    }).exactOptional(),
    labels: LabelsSchema.exactOptional(),
    lastModificationTimeUs: z
      .string()
      .meta({
        description:
          'The modification time of the Item in micro seconds. Modifications to the message include label addition, deletion, etc.',
      })
      .exactOptional(),
    lockerReferences: ReferencesSchema.meta({
      description: 'go/lockpicker Locker counterpart of references.',
    }).exactOptional(),
    matchInfo: MatchInfoSchema.exactOptional(),
    parts: ItemPartsSchema.meta({
      description: 'Type-specific data are represented as extensions to the ItemParts message.',
    }).exactOptional(),
    readTs: z
      .string()
      .meta({
        description:
          'The read timestamp at which this item was read. This is a temporary field used to check if two items streamed during dual reading were read at the same timestamp. This will be populated by Fusebox RPCs. "DO NOT USE UNLESS YOU TALK TO FUSEBOX TEAM (gmail-fusebox@)".',
      })
      .exactOptional(),
    references: ReferencesSchema.meta({
      description: 'References to attachments, video attachments in Youtube and Hangout messages.',
    }).exactOptional(),
    snippet: z
      .string()
      .meta({ description: 'The snippet is a brief bit of text describing this item.' })
      .exactOptional(),
    threadKey: MultiKeySchema.meta({
      description: 'The key of the Thread with which this Item is associated.',
    }).exactOptional(),
    threadLocator: z
      .string()
      .meta({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      })
      .exactOptional(),
    triggers: TriggersSchema.exactOptional(),
    version: z
      .string()
      .meta({
        description: 'The latest history operation id that resulted in a mutation of the item.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The Item message is the read interface for user data (traditionally referred to as a "message", such as a mail message or a chat message, but generalized to encompass other types such as tasks) and stored in Tingle. Each Item is associated with a single Thread. An Item contains three classes of data. (1): Item "fields" are common to items of all message types (e.g. mail, chat, task, etc.) and are identified by the ItemFieldSpec.FetchType enum when fetching Items. (2): Item "attributes" represent data associated with an Item that is stored on behalf of the client but to which the fusebox and storage layers are otherwise agnostic. (3): Item "parts" are application-defined protocol buffers that affect how the Item is indexed. Item parts are referenced as extensions to the ItemParts message. By default the application specifies the index terms associated with an Item part. For performance sensitive applications, the storage layer can be modified to understand and index data types natively.',
  })

export type FuseboxItem = z.infer<typeof FuseboxItemSchema>

export const RankSchema = z
  .object({
    primary: z
      .string()
      .meta({
        description:
          'The primary rank is the most significant rank member. This rank element should always be present. Items with higher primary rank are always considered of higher rank than those of lower primary rank.',
      })
      .exactOptional(),
    secondary: z
      .string()
      .meta({
        description:
          'The secondary rank may be used to rank items of identical primary rank. This rank element should always be present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The rank contains a tuple of numbers which may be used as a general sort order. The rank should be treated as an ordered set of numbers, where the ordering is done in descending order of the most significant rank member. For example, given the following ranks described as (primary, secondary): (1,1), (1,2), (2,2) (2,1) The descending rank-order is: (2,2) > (2,1) > (1,2) > (1,1)',
  })

export type Rank = z.infer<typeof RankSchema>

export const FuseboxItemThreadMatchInfoSchema = z
  .object({
    clusterId: z
      .string()
      .meta({
        description:
          'If SearchQuery.Options.Clustering is present, the query will be treated as a cluster query, and this field may be populated with the cluster ID of the cluster to which this thread belongs, if any. The cluster ID will be a label on the message.',
      })
      .exactOptional(),
    lastMatchingItemId: z
      .string()
      .meta({
        description:
          'The server id of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
      })
      .exactOptional(),
    lastMatchingItemKey: MultiKeySchema.meta({
      description:
        'The MultiKey of the last item that matched the query. This is always set, regardless of the compute_matching_items_per_thread option. This is the value by which search results are sorted, in descending (i.e. newest first) order.',
    }).exactOptional(),
    matchingItemKey: z
      .array(MultiKeySchema)
      .meta({
        description:
          'If SearchQuery.Options.compute_matching_items_per_thread, this field will contain the keys of all items that matched the query, in ascending order. Note that this option requires extra computation.',
      })
      .exactOptional(),
    rank: RankSchema.meta({
      description:
        'The rank of this ItemThread in the result set of the query. This rank may be used to sort ItemThreads in proper order. Ranks are specific to a query, and stable for a given query at a specific time.',
    }).exactOptional(),
  })
  .meta({
    description:
      'In the context of a search, the MatchInfo contains information about which Items matched the query.',
  })

export type FuseboxItemThreadMatchInfo = z.infer<typeof FuseboxItemThreadMatchInfoSchema>

export const GetCustomerIndexStatsResponseSchema = z.object({
  averageIndexedItemCount: z
    .string()
    .meta({ description: 'Average item count for the given date range for which billing is done.' })
    .exactOptional(),
  stats: z
    .array(CustomerIndexStatsSchema)
    .meta({
      description: 'Summary of indexed item counts, one for each day in the requested range.',
    })
    .exactOptional(),
})

export type GetCustomerIndexStatsResponse = z.infer<typeof GetCustomerIndexStatsResponseSchema>

export const GetCustomerQueryStatsResponseSchema = z.object({
  stats: z.array(CustomerQueryStatsSchema).exactOptional(),
  totalQueryCount: z
    .string()
    .meta({
      description: 'Total successful query count (status code 200) for the given date range.',
    })
    .exactOptional(),
})

export type GetCustomerQueryStatsResponse = z.infer<typeof GetCustomerQueryStatsResponseSchema>

export const GetCustomerSearchApplicationStatsResponseSchema = z
  .object({
    averageSearchApplicationCount: z
      .string()
      .meta({ description: 'Average search application count for the given date range.' })
      .exactOptional(),
    stats: z
      .array(CustomerSearchApplicationStatsSchema)
      .meta({ description: 'Search application stats by date.' })
      .exactOptional(),
  })
  .meta({ description: 'Response format for search application stats for a customer.' })

export type GetCustomerSearchApplicationStatsResponse = z.infer<
  typeof GetCustomerSearchApplicationStatsResponseSchema
>

export const GetCustomerSessionStatsResponseSchema = z.object({
  stats: z.array(CustomerSessionStatsSchema).exactOptional(),
})

export type GetCustomerSessionStatsResponse = z.infer<typeof GetCustomerSessionStatsResponseSchema>

export const GetCustomerUserStatsResponseSchema = z.object({
  stats: z.array(CustomerUserStatsSchema).exactOptional(),
})

export type GetCustomerUserStatsResponse = z.infer<typeof GetCustomerUserStatsResponseSchema>

export const GetDataSourceIndexStatsResponseSchema = z.object({
  averageIndexedItemCount: z
    .string()
    .meta({ description: 'Average item count for the given date range for which billing is done.' })
    .exactOptional(),
  stats: z
    .array(DataSourceIndexStatsSchema)
    .meta({
      description: 'Summary of indexed item counts, one for each day in the requested range.',
    })
    .exactOptional(),
})

export type GetDataSourceIndexStatsResponse = z.infer<typeof GetDataSourceIndexStatsResponseSchema>

export const SearchApplicationQueryStatsSchema = z
  .object({
    date: DateSchema.meta({
      description:
        'The date for which query stats were calculated. Stats calculated on the next day close to midnight are returned.',
    }).exactOptional(),
    queryCountByStatus: z.array(QueryCountByStatusSchema).exactOptional(),
  })
  .meta({ description: 'Search application level query stats per date' })

export type SearchApplicationQueryStats = z.infer<typeof SearchApplicationQueryStatsSchema>

export const GetSearchApplicationQueryStatsResponseSchema = z
  .object({
    stats: z
      .array(SearchApplicationQueryStatsSchema)
      .meta({ description: 'Query stats per date for a search application.' })
      .exactOptional(),
    totalQueryCount: z
      .string()
      .meta({
        description: 'Total successful query count (status code 200) for the given date range.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response format for getting query stats for a search application between given dates.',
  })

export type GetSearchApplicationQueryStatsResponse = z.infer<
  typeof GetSearchApplicationQueryStatsResponseSchema
>

export const SearchApplicationSessionStatsSchema = z.object({
  date: DateSchema.meta({
    description:
      'The date for which session stats were calculated. Stats are calculated on the following day, close to midnight PST, and then returned.',
  }).exactOptional(),
  searchSessionsCount: z
    .string()
    .meta({ description: 'The count of search sessions on the day' })
    .exactOptional(),
})

export type SearchApplicationSessionStats = z.infer<typeof SearchApplicationSessionStatsSchema>

export const GetSearchApplicationSessionStatsResponseSchema = z.object({
  stats: z.array(SearchApplicationSessionStatsSchema).exactOptional(),
})

export type GetSearchApplicationSessionStatsResponse = z.infer<
  typeof GetSearchApplicationSessionStatsResponseSchema
>

export const SearchApplicationUserStatsSchema = z.object({
  date: DateSchema.meta({
    description:
      'The date for which session stats were calculated. Stats calculated on the next day close to midnight are returned.',
  }).exactOptional(),
  oneDayActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past one day' })
    .exactOptional(),
  sevenDaysActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past seven days' })
    .exactOptional(),
  thirtyDaysActiveUsersCount: z
    .string()
    .meta({ description: 'The count of unique active users in the past thirty days' })
    .exactOptional(),
})

export type SearchApplicationUserStats = z.infer<typeof SearchApplicationUserStatsSchema>

export const GetSearchApplicationUserStatsResponseSchema = z.object({
  stats: z.array(SearchApplicationUserStatsSchema).exactOptional(),
})

export type GetSearchApplicationUserStatsResponse = z.infer<
  typeof GetSearchApplicationUserStatsResponseSchema
>

export const IdSchema = z
  .object({
    creatorUserId: z
      .string()
      .meta({
        description:
          'The User account in which the DirEntry was originally created. If name_space==GAIA, then it\'s the gaia_id of the user this id is referring to. This field should really be called the "bucket ID", not the creator ID. In some circumstances, such as copying a Google Docs file, a user can create an item in a different user\'s bucket, so it should not be relied upon for anything other than bucket location. To look up the requesting user who initially created item, use the `creator_id` DirEntry field instead.',
      })
      .exactOptional(),
    localId: z
      .string()
      .meta({
        description:
          "The local identifier for the DirEntry (local to the creator's account). local_id + app_name is guaranteed to be unique within the creator account, but not across all User accounts. The string is case sensitive. Ignore if name_space==GAIA. NB For name_space==COSMO, all local_id's should be defined in google3/java/com/google/storage/cosmo/server/api/SpecialObjectIds.java as they have a special predefined meaning. See cosmo.client.CosmoIdFactory.createObjectId(long,String) for IMPORTANT recommendations when generating IDs.",
      })
      .exactOptional(),
    nameSpace: z
      .int32()
      .meta({
        description:
          'The name space in which this id is unique (typically the application that created it). Values should be drawn from the above enum, but for experimentation, use values greater than 1000.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies a particular object, including both Users and DirEntries. This Id is unique across the entire server instance, such as the production or qa instance.',
  })

export type Id = z.infer<typeof IdSchema>

export const ShareScopeSchema = z.object({
  domain: z
    .string()
    .meta({
      description:
        'If scope is DOMAIN, this field contains the dasher domain, for example "google.com".',
    })
    .exactOptional(),
  scope: z
    .enum(['UNKNOWN', 'PRIVATE', 'LIMITED', 'EXTENDED', 'DASHER_DOMAIN', 'PUBLIC'])
    .meta({ description: 'The scope to which the content was shared.' })
    .exactOptional(),
})

export type ShareScope = z.infer<typeof ShareScopeSchema>

export const GoogleDocsResultInfoSchema = z
  .object({
    attachmentSha1: z
      .string()
      .meta({ description: 'The SHA1 hash of the object in Drive, if any.' })
      .exactOptional(),
    cosmoId: IdSchema.meta({
      description:
        'The storage identifier for the object in Cosmo. This field is intended to used by Stratus/Moonshine integration only. It should not be exposed externally (please refer to encrypted_id for that purpose).',
    }).exactOptional(),
    cosmoNameSpace: z
      .int32()
      .meta({
        description:
          'For Cosmo objects, the Cosmo namespace the object was in. This allows downstream clients to identify whether a document was created in Writely or Kix, Presently or Punch, or whether it was uploaded from GDrive. See storage_cosmo.Id.NAME_SPACE for a list of all Cosmo name spaces.',
      })
      .exactOptional(),
    encryptedId: z
      .string()
      .meta({
        description:
          'The encrypted (user-visible) id of this object. Knowing the id is sufficient to create a canonical URL for this document.',
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'The mimetype of the document.' }).exactOptional(),
    shareScope: ShareScopeSchema.meta({
      description: 'The visibility indicator in the UI will be based upon this.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A message containing information about a specific result. This information is passed to the scorer and beyond; in particular, GWS relies on it to format the result in the UI. Split from GoogleDocsMetadata in case we later want to reuse the message.',
  })

export type GoogleDocsResultInfo = z.infer<typeof GoogleDocsResultInfoSchema>

export const VideoInfoSchema = z
  .object({
    duration: z
      .int32()
      .meta({
        description:
          'Duration of the video in milliseconds. This field can be absent for recently uploaded video or inaccurate sometimes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Next tag: 2' })

export type VideoInfo = z.infer<typeof VideoInfoSchema>

export const TypeInfoSchema = z
  .object({
    videoInfo: VideoInfoSchema.meta({
      description: 'Contains additional video information only if document_type is VIDEO.',
    }).exactOptional(),
  })
  .meta({ description: 'Next tag: 2' })

export type TypeInfo = z.infer<typeof TypeInfoSchema>

export const GoogleDocsMetadataSchema = z
  .object({
    aclInfo: AclInfoSchema.meta({
      description: 'Contains number of users and groups which can access the document.',
    }).exactOptional(),
    documentType: z
      .enum([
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
      ])
      .meta({ description: 'The conceptual type (presentation, document, etc.) of this document.' })
      .exactOptional(),
    fileExtension: z
      .string()
      .meta({
        description:
          'The file extension of the document. NOTE: As of October 2018 this field is not backfilled for old documents.',
      })
      .exactOptional(),
    lastContentModifiedTimestamp: z
      .string()
      .meta({
        description:
          'The last time this document was modified, in seconds since epoch. Only counts content modifications.',
      })
      .exactOptional(),
    numSubscribers: z
      .int32()
      .meta({ description: 'Contains number of subscribers for the document.' })
      .exactOptional(),
    numViewers: z
      .int32()
      .meta({ description: 'Size of untruncated viewers list.' })
      .exactOptional(),
    resultInfo: GoogleDocsResultInfoSchema.meta({
      description:
        "Additional per-result information, akin to Gmail's SingleThreadResponse. Note: GWS no longer seems to use this field, but there's still one reference to it for Scribe, so we can't remove it.",
    }).exactOptional(),
    typeInfo: TypeInfoSchema.meta({
      description: 'Contains additional information about the document depending on its type.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The corpus specific metadata for office-type documents, from Google Docs and other sources. This message is passed to the scorer and beyond. Next tag: 9',
  })

export type GoogleDocsMetadata = z.infer<typeof GoogleDocsMetadataSchema>

export const HtmlOperatorOptionsSchema = z
  .object({
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the html property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator return all items where *<value>* matches the value of any html properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for html properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type HtmlOperatorOptions = z.infer<typeof HtmlOperatorOptionsSchema>

export const RetrievalImportanceSchema = z.object({
  importance: z
    .enum(['DEFAULT', 'HIGHEST', 'HIGH', 'LOW', 'NONE'])
    .meta({
      description:
        'Indicates the ranking importance given to property when it is matched during retrieval. Once set, the token importance of a property cannot be changed.',
    })
    .exactOptional(),
})

export type RetrievalImportance = z.infer<typeof RetrievalImportanceSchema>

export const HtmlPropertyOptionsSchema = z
  .object({
    operatorOptions: HtmlOperatorOptionsSchema.meta({
      description: 'If set, describes how the property should be used as a search operator.',
    }).exactOptional(),
    retrievalImportance: RetrievalImportanceSchema.meta({
      description:
        'Indicates the search quality importance of the tokens within the field when used for retrieval. Can only be set to DEFAULT or NONE.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for html properties.' })

export type HtmlPropertyOptions = z.infer<typeof HtmlPropertyOptionsSchema>

export const HtmlValuesSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'The maximum allowable length for html values is 2048 characters.' })
      .exactOptional(),
  })
  .meta({ description: 'List of html values.' })

export type HtmlValues = z.infer<typeof HtmlValuesSchema>

export const IndexItemOptionsSchema = z.object({
  allowUnknownGsuitePrincipals: z
    .boolean()
    .meta({
      description:
        'Specifies if the index request should allow Google Workspace principals that do not exist or are deleted.',
    })
    .exactOptional(),
})

export type IndexItemOptions = z.infer<typeof IndexItemOptionsSchema>

export const PrincipalSchema = z
  .object({
    groupResourceName: z
      .string()
      .meta({
        description:
          'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
      })
      .exactOptional(),
    gsuitePrincipal: GSuitePrincipalSchema.meta({
      description: 'This principal is a Google Workspace user, group or domain.',
    }).exactOptional(),
    userResourceName: z
      .string()
      .meta({
        description:
          'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference to a user, group, or domain.' })

export type Principal = z.infer<typeof PrincipalSchema>

export const ItemAclSchema = z
  .object({
    aclInheritanceType: z
      .enum(['NOT_APPLICABLE', 'CHILD_OVERRIDE', 'PARENT_OVERRIDE', 'BOTH_PERMIT'])
      .meta({
        description:
          'Sets the type of access rules to apply when an item inherits its ACL from a parent. This should always be set in tandem with the inheritAclFrom field. Also, when the inheritAclFrom field is set, this field should be set to a valid AclInheritanceType.',
      })
      .exactOptional(),
    deniedReaders: z
      .array(PrincipalSchema)
      .meta({
        description:
          'List of principals who are explicitly denied access to the item in search results. While principals are denied access by default, use denied readers to handle exceptions and override the list allowed readers. The maximum number of elements is 100.',
      })
      .exactOptional(),
    inheritAclFrom: z
      .string()
      .meta({
        description:
          'The name of the item to inherit the Access Permission List (ACL) from. Note: ACL inheritance *only* provides access permissions to child items and does not define structural relationships, nor does it provide convenient ways to delete large groups of items. Deleting an ACL parent from the index only alters the access permissions of child items that reference the parent in the inheritAclFrom field. The item is still in the index, but may not visible in search results. By contrast, deletion of a container item also deletes all items that reference the container via the containerName field. The maximum length for this field is 1536 characters.',
      })
      .exactOptional(),
    owners: z
      .array(PrincipalSchema)
      .meta({
        description:
          'Optional. List of owners for the item. This field has no bearing on document access permissions. It does, however, offer a slight ranking boosts items where the querying user is an owner. The maximum number of elements is 5.',
      })
      .exactOptional(),
    readers: z
      .array(PrincipalSchema)
      .meta({
        description:
          'List of principals who are allowed to see the item in search results. Optional if inheriting permissions from another item or if the item is not intended to be visible, such as virtual containers. The maximum number of elements is 1000.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Access control list information for the item. For more information see [Map ACLs](https://developers.google.com/cloud-search/docs/guides/acls).',
  })

export type ItemAcl = z.infer<typeof ItemAclSchema>

export const UploadItemRefSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the content reference. The maximum length is 2048 characters.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an upload session reference. This reference is created via upload method. This reference is valid for 30 days after its creation. Updating of item content may refer to this uploaded content via contentDataRef.',
  })

export type UploadItemRef = z.infer<typeof UploadItemRefSchema>

export const ItemContentSchema = z
  .object({
    contentDataRef: UploadItemRefSchema.meta({
      description: 'Upload reference ID of a previously uploaded content via write method.',
    }).exactOptional(),
    contentFormat: z.enum(['UNSPECIFIED', 'HTML', 'TEXT', 'RAW']).exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'Hashing info calculated and provided by the API client for content. Can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      })
      .exactOptional(),
    inlineContent: z
      .string()
      .meta({
        description:
          'Content that is supplied inlined within the update method. The maximum length is 102400 bytes (100 KiB).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content of an item to be indexed and surfaced by Cloud Search. Only UTF-8 encoded strings are allowed as inlineContent. If the content is uploaded and not binary, it must be UTF-8 encoded.',
  })

export type ItemContent = z.infer<typeof ItemContentSchema>

export const InteractionSchema = z
  .object({
    interactionTime: z
      .string()
      .meta({
        description:
          'The time when the user acted on the item. If multiple actions of the same type exist for a single user, only the most recent action is recorded.',
      })
      .exactOptional(),
    principal: PrincipalSchema.meta({
      description: 'The user that acted on the item.',
    }).exactOptional(),
    type: z.enum(['UNSPECIFIED', 'VIEW', 'EDIT']).exactOptional(),
  })
  .meta({ description: 'Represents an interaction between a user and an item.' })

export type Interaction = z.infer<typeof InteractionSchema>

export const SearchQualityMetadataSchema = z
  .object({
    quality: z
      .number()
      .meta({
        description:
          'An indication of the quality of the item, used to influence search quality. Value should be between 0.0 (lowest quality) and 1.0 (highest quality). The default value is 0.0.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional search quality metadata of the item.' })

export type SearchQualityMetadata = z.infer<typeof SearchQualityMetadataSchema>

export const ItemMetadataSchema = z
  .object({
    containerName: z
      .string()
      .meta({
        description:
          'The name of the container for this item. Deletion of the container item leads to automatic deletion of this item. Note: ACLs are not inherited from a container item. To provide ACL inheritance for an item, use the inheritAclFrom field. The maximum length is 1536 characters.',
      })
      .exactOptional(),
    contentLanguage: z
      .string()
      .meta({
        description:
          'The BCP-47 language code for the item, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. The maximum length is 32 characters.',
      })
      .exactOptional(),
    contextAttributes: z
      .array(ContextAttributeSchema)
      .meta({
        description:
          'A set of named attributes associated with the item. This can be used for influencing the ranking of the item based on the context in the request. The maximum number of elements is 10.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time when the item was created in the source repository.' })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      })
      .exactOptional(),
    interactions: z
      .array(InteractionSchema)
      .meta({
        description:
          'A list of interactions for the item. Interactions are used to improve Search quality, but are not exposed to end users. The maximum number of elements is 1000.',
      })
      .exactOptional(),
    keywords: z
      .array(z.string())
      .meta({
        description:
          'Additional keywords or phrases that should match the item. Used internally for user generated content. The maximum number of elements is 100. The maximum length is 8192 characters.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'The original mime-type of ItemContent.content in the source repository. The maximum length is 256 characters.',
      })
      .exactOptional(),
    objectType: z
      .string()
      .meta({
        description:
          "The type of the item. This should correspond to the name of an object definition in the schema registered for the data source. For example, if the schema for the data source contains an object definition with name 'document', then item indexing requests for objects of that type should set objectType to 'document'. The maximum length is 256 characters.",
      })
      .exactOptional(),
    searchQualityMetadata: SearchQualityMetadataSchema.meta({
      description: 'Additional search quality metadata of the item',
    }).exactOptional(),
    sourceRepositoryUrl: z
      .string()
      .meta({
        description:
          'Link to the source repository serving the data. Seach results apply this link to the title. Whitespace or special characters may cause Cloud Seach result links to trigger a redirect notice; to avoid this, encode the URL. The maximum length is 2048 characters.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the item. If given, this will be the displayed title of the Search result. The maximum length is 2048 characters.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The time when the item was last modified in the source repository.' })
      .exactOptional(),
  })
  .meta({ description: 'Available metadata fields for the item.' })

export type ItemMetadata = z.infer<typeof ItemMetadataSchema>

export const ProcessingErrorSchema = z.object({
  code: z
    .enum([
      'PROCESSING_ERROR_CODE_UNSPECIFIED',
      'MALFORMED_REQUEST',
      'UNSUPPORTED_CONTENT_FORMAT',
      'INDIRECT_BROKEN_ACL',
      'ACL_CYCLE',
    ])
    .meta({ description: 'Error code indicating the nature of the error.' })
    .exactOptional(),
  errorMessage: z.string().meta({ description: 'The description of the error.' }).exactOptional(),
  fieldViolations: z
    .array(FieldViolationSchema)
    .meta({
      description:
        'In case the item fields are invalid, this field contains the details about the validation errors.',
    })
    .exactOptional(),
})

export type ProcessingError = z.infer<typeof ProcessingErrorSchema>

export const RepositoryErrorSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          'Message that describes the error. The maximum allowable length of the message is 8192 characters.',
      })
      .exactOptional(),
    httpStatusCode: z
      .int32()
      .meta({ description: 'Error codes. Matches the definition of HTTP status codes.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of error.' })
      .exactOptional(),
  })
  .meta({ description: 'Errors when the connector is communicating to the source repository.' })

export type RepositoryError = z.infer<typeof RepositoryErrorSchema>

export const ItemStatusSchema = z
  .object({
    code: z
      .enum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'])
      .meta({ description: 'Status code.' })
      .exactOptional(),
    processingErrors: z
      .array(ProcessingErrorSchema)
      .meta({ description: 'Error details in case the item is in ERROR state.' })
      .exactOptional(),
    repositoryErrors: z
      .array(RepositoryErrorSchema)
      .meta({ description: 'Repository error reported by connector.' })
      .exactOptional(),
  })
  .meta({ description: "This contains item's status and any errors." })

export type ItemStatus = z.infer<typeof ItemStatusSchema>

export const IntegerValuesSchema = z
  .object({ values: z.array(z.string()).exactOptional() })
  .meta({ description: 'List of integer values.' })

export type IntegerValues = z.infer<typeof IntegerValuesSchema>

export const TextValuesSchema = z
  .object({
    values: z
      .array(z.string())
      .meta({ description: 'The maximum allowable length for text values is 2048 characters.' })
      .exactOptional(),
  })
  .meta({ description: 'List of text values.' })

export type TextValues = z.infer<typeof TextValuesSchema>

export const TimestampValuesSchema = z
  .object({ values: z.array(z.string()).exactOptional() })
  .meta({ description: 'List of timestamp values.' })

export type TimestampValues = z.infer<typeof TimestampValuesSchema>

type StructuredDataObjectType = { properties?: z.infer<typeof NamedPropertySchema>[] }

export const StructuredDataObjectSchema: z.ZodType<StructuredDataObjectType> = z
  .object({
    properties: z
      .array(z.lazy(() => NamedPropertySchema))
      .meta({
        description: 'The properties for the object. The maximum number of elements is 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A structured data object consisting of named properties.' })

export type StructuredDataObject = z.infer<typeof StructuredDataObjectSchema>

type NamedPropertyType = {
  booleanValue?: boolean
  dateValues?: z.infer<typeof DateValuesSchema>
  doubleValues?: z.infer<typeof DoubleValuesSchema>
  enumValues?: z.infer<typeof EnumValuesSchema>
  htmlValues?: z.infer<typeof HtmlValuesSchema>
  integerValues?: z.infer<typeof IntegerValuesSchema>
  name?: string
  objectValues?: z.infer<typeof ObjectValuesSchema>
  textValues?: z.infer<typeof TextValuesSchema>
  timestampValues?: z.infer<typeof TimestampValuesSchema>
}

export const NamedPropertySchema: z.ZodType<NamedPropertyType> = z
  .object({
    booleanValue: z.boolean().exactOptional(),
    dateValues: DateValuesSchema.exactOptional(),
    doubleValues: DoubleValuesSchema.exactOptional(),
    enumValues: EnumValuesSchema.exactOptional(),
    htmlValues: HtmlValuesSchema.exactOptional(),
    integerValues: IntegerValuesSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the property. This name should correspond to the name of the property that was registered for object definition in the schema. The maximum allowable length for this property is 256 characters.',
      })
      .exactOptional(),
    objectValues: z.lazy(() => ObjectValuesSchema).exactOptional(),
    textValues: TextValuesSchema.exactOptional(),
    timestampValues: TimestampValuesSchema.exactOptional(),
  })
  .meta({
    description:
      'A typed name-value pair for structured data. The type of the value should be the same as the registered type for the `name` property in the object definition of `objectType`.',
  })

export type NamedProperty = z.infer<typeof NamedPropertySchema>

type ObjectValuesType = { values?: z.infer<typeof StructuredDataObjectSchema>[] }

export const ObjectValuesSchema: z.ZodType<ObjectValuesType> = z
  .object({ values: z.array(z.lazy(() => StructuredDataObjectSchema)).exactOptional() })
  .meta({ description: 'List of object values.' })

export type ObjectValues = z.infer<typeof ObjectValuesSchema>

export const ItemStructuredDataSchema = z
  .object({
    hash: z
      .string()
      .meta({
        description:
          'Hashing value provided by the API caller. This can be used with the items.push method to calculate modified state. The maximum length is 2048 characters.',
      })
      .exactOptional(),
    object: StructuredDataObjectSchema.meta({
      description:
        'The structured data object that should conform to a registered object definition in the schema for the data source.',
    }).exactOptional(),
  })
  .meta({ description: 'Available structured data fields for the item.' })

export type ItemStructuredData = z.infer<typeof ItemStructuredDataSchema>

export const ItemSchema = z
  .object({
    acl: ItemAclSchema.meta({ description: 'Access control list for this item.' }).exactOptional(),
    content: ItemContentSchema.meta({
      description: 'Item content to be indexed and made text searchable.',
    }).exactOptional(),
    itemType: z
      .enum(['UNSPECIFIED', 'CONTENT_ITEM', 'CONTAINER_ITEM', 'VIRTUAL_CONTAINER_ITEM'])
      .meta({ description: 'The type for this item.' })
      .exactOptional(),
    metadata: ItemMetadataSchema.meta({ description: 'The metadata information.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the Item. Format: datasources/{source_id}/items/{item_id} This is a required field. The maximum length is 1536 characters.',
      })
      .exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'Additional state connector can store for this item. The maximum length is 10000 bytes.',
      })
      .exactOptional(),
    queue: z
      .string()
      .meta({ description: 'Queue this item belongs to. The maximum length is 100 characters.' })
      .exactOptional(),
    status: ItemStatusSchema.meta({
      description: 'Status of the item. Output only field.',
    }).exactOptional(),
    structuredData: ItemStructuredDataSchema.meta({
      description:
        'The structured data for the item that should conform to a registered object definition in the schema for the data source.',
    }).exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "Required. The indexing system stores the version from the datasource as a byte string and compares the Item version in the index to the version of the queued Item using lexical ordering. Cloud Search Indexing won't index or delete any queued item with a version value that is less than or equal to the version of the currently indexed item. The maximum length for this field is 1024 bytes. For information on how item version affects the deletion process, refer to [Handle revisions after manual deletes](https://developers.google.com/cloud-search/docs/guides/operations).",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single object that is an item in the search index, such as a file, folder, or a database record.',
  })

export type Item = z.infer<typeof ItemSchema>

export const IndexItemRequestSchema = z.object({
  connectorName: z
    .string()
    .meta({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    })
    .exactOptional(),
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  indexItemOptions: IndexItemOptionsSchema.exactOptional(),
  item: ItemSchema.meta({
    description: 'The name of the item. Format: datasources/{source_id}/items/{item_id}',
  }).exactOptional(),
  mode: z
    .enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])
    .meta({ description: 'Required. The RequestMode for this request.' })
    .exactOptional(),
})

export type IndexItemRequest = z.infer<typeof IndexItemRequestSchema>

export const InitializeCustomerRequestSchema = z
  .object({})
  .meta({ description: 'Request message for `InitializeCustomer` method.' })

export type InitializeCustomerRequest = z.infer<typeof InitializeCustomerRequestSchema>

export const IntegerOperatorOptionsSchema = z
  .object({
    greaterThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the greater-than operator. For example, if greaterThanOperatorName is *priorityabove* and the property's name is *priorityVal*, then queries like *priorityabove:<value>* show results only where the value of the property named *priorityVal* is greater than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    lessThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property using the less-than operator. For example, if lessThanOperatorName is *prioritybelow* and the property's name is *priorityVal*, then queries like *prioritybelow:<value>* show results only where the value of the property named *priorityVal* is less than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the integer property. For example, if operatorName is *priority* and the property's name is *priorityVal*, then queries like *priority:<value>* show results only where the value of the property named *priorityVal* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for integer properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type IntegerOperatorOptions = z.infer<typeof IntegerOperatorOptionsSchema>

export const IntegerPropertyOptionsSchema = z
  .object({
    integerFacetingOptions: IntegerFacetingOptionsSchema.meta({
      description:
        'If set, describes integer faceting options for the given integer property. The corresponding integer property should be marked isFacetable.',
    }).exactOptional(),
    maximumValue: z
      .string()
      .meta({
        description:
          'The maximum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values greater than the maximum are accepted and ranked with the same weight as items indexed with the maximum value.',
      })
      .exactOptional(),
    minimumValue: z
      .string()
      .meta({
        description:
          'The minimum value of the property. The minimum and maximum values for the property are used to rank results according to the ordered ranking. Indexing requests with values less than the minimum are accepted and ranked with the same weight as items indexed with the minimum value.',
      })
      .exactOptional(),
    operatorOptions: IntegerOperatorOptionsSchema.meta({
      description: 'If set, describes how the integer should be used as a search operator.',
    }).exactOptional(),
    orderedRanking: z
      .enum(['NO_ORDER', 'ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Used to specify the ordered ranking for the integer. Can only be used if isRepeatable is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The options for integer properties.' })

export type IntegerPropertyOptions = z.infer<typeof IntegerPropertyOptionsSchema>

export const ItemThreadSchema = z
  .object({
    clusterInfo: ClusterInfoSchema.exactOptional(),
    item: z
      .array(FuseboxItemSchema)
      .meta({
        description:
          'The Items in the ItemThread. In the context of a search, the list of Items may be a subset of those that logically belong to the ItemThread. The details of which items are included are available in the ItemThreadView returned in the overall rpc response.',
      })
      .exactOptional(),
    lastItemId: z
      .string()
      .meta({
        description:
          'The server id of the last item returned in the ItemThread. This can be deduced from the [item] list but is provided for convenience. When manually constructing an ItemThreadViewSpec to perform operations on the ItemThread, this value can be used as the [high_item_id_watermark].',
      })
      .exactOptional(),
    matchInfo: FuseboxItemThreadMatchInfoSchema.exactOptional(),
    snippet: z
      .string()
      .meta({
        description: 'A snippet summarizing the thread. This field is only populated for searches.',
      })
      .exactOptional(),
    threadKey: MultiKeySchema.meta({
      description:
        'The MultiKey that identifies this thread. This value never changes, i.e. remains constant across modifications to the thread, including addition, relabeling, or deletion of contained Items. As such, the thread key may not necessarily correspond to the key of an contained Item. Legacy note: The "server_id" of the thread key is equivalent to the notion of the "original thread id" in the CSS API.',
    }).exactOptional(),
    threadLocator: z
      .string()
      .meta({
        description:
          'A base64 encoded and encrypted string generated from the Gaia Id and the thread id. Used to generate the permalink for this thread, exposed from Gmail API.',
      })
      .exactOptional(),
    topicState: TopicStateSchema.meta({ description: 'Next available id : 10' }).exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The latest history operation id that resulted in a mutation of any item in the thread.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An ItemThread is an ordered list of Items. An ItemThread corresponds to a "conversation" in the context of mail. An Item belongs to exactly one ItemThread.',
  })

export type ItemThread = z.infer<typeof ItemThreadSchema>

export const ListDataSourceResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
  sources: z.array(DataSourceSchema).exactOptional(),
})

export type ListDataSourceResponse = z.infer<typeof ListDataSourceResponseSchema>

export const ListItemNamesForUnmappedIdentityResponseSchema = z.object({
  itemNames: z.array(z.string()).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListItemNamesForUnmappedIdentityResponse = z.infer<
  typeof ListItemNamesForUnmappedIdentityResponseSchema
>

export const ListItemsResponseSchema = z.object({
  items: z.array(ItemSchema).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type ListItemsResponse = z.infer<typeof ListItemsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const QueryOperatorSchema = z
  .object({
    displayName: z.string().meta({ description: 'Display name of the operator' }).exactOptional(),
    enumValues: z
      .array(z.string())
      .meta({
        description:
          'Potential list of values for the opeatror field. This field is only filled when we can safely enumerate all the possible values of this operator.',
      })
      .exactOptional(),
    greaterThanOperatorName: z
      .string()
      .meta({
        description:
          'Indicates the operator name that can be used to isolate the property using the greater-than operator.',
      })
      .exactOptional(),
    isFacetable: z
      .boolean()
      .meta({ description: 'Can this operator be used to get facets.' })
      .exactOptional(),
    isRepeatable: z
      .boolean()
      .meta({ description: 'Indicates if multiple values can be set for this property.' })
      .exactOptional(),
    isReturnable: z
      .boolean()
      .meta({
        description:
          'Will the property associated with this facet be returned as part of search results.',
      })
      .exactOptional(),
    isSortable: z
      .boolean()
      .meta({ description: 'Can this operator be used to sort results.' })
      .exactOptional(),
    isSuggestable: z
      .boolean()
      .meta({ description: 'Can get suggestions for this field.' })
      .exactOptional(),
    lessThanOperatorName: z
      .string()
      .meta({
        description:
          'Indicates the operator name that can be used to isolate the property using the less-than operator.',
      })
      .exactOptional(),
    objectType: z
      .string()
      .meta({
        description:
          'The name of the object corresponding to the operator. This field is only filled for schema-specific operators, and is unset for common operators.',
      })
      .exactOptional(),
    operatorName: z.string().meta({ description: 'The name of the operator.' }).exactOptional(),
    type: z
      .enum([
        'UNKNOWN',
        'INTEGER',
        'DOUBLE',
        'TIMESTAMP',
        'BOOLEAN',
        'ENUM',
        'DATE',
        'TEXT',
        'HTML',
      ])
      .meta({ description: 'The type of the operator.' })
      .exactOptional(),
  })
  .meta({
    description: 'The definition of a operator that can be used in a Search/Suggest request.',
  })

export type QueryOperator = z.infer<typeof QueryOperatorSchema>

export const QuerySourceSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Display name of the data source.' })
      .exactOptional(),
    operators: z
      .array(QueryOperatorSchema)
      .meta({ description: 'List of all operators applicable for this source.' })
      .exactOptional(),
    shortName: z
      .string()
      .meta({
        description:
          "A short name or alias for the source. This value can be used with the 'source' operator.",
      })
      .exactOptional(),
    source: SourceSchema.meta({ description: 'The name of the source' }).exactOptional(),
  })
  .meta({ description: 'List of sources that the user can search using the query API.' })

export type QuerySource = z.infer<typeof QuerySourceSchema>

export const ListQuerySourcesResponseSchema = z
  .object({
    nextPageToken: z.string().exactOptional(),
    sources: z.array(QuerySourceSchema).exactOptional(),
  })
  .meta({ description: 'List sources response.' })

export type ListQuerySourcesResponse = z.infer<typeof ListQuerySourcesResponseSchema>

export const SortOptionsSchema = z.object({
  operatorName: z
    .string()
    .meta({
      description:
        'The name of the operator corresponding to the field to sort on. The corresponding property must be marked as sortable.',
    })
    .exactOptional(),
  sortOrder: z
    .enum(['ASCENDING', 'DESCENDING'])
    .meta({ description: 'Ascending is the default sort order' })
    .exactOptional(),
})

export type SortOptions = z.infer<typeof SortOptionsSchema>

export const QueryInterpretationConfigSchema = z
  .object({
    forceDisableSupplementalResults: z
      .boolean()
      .meta({
        description:
          'Set this flag to disable supplemental results retrieval, setting a flag here will not retrieve supplemental results for queries associated with a given search application. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for supplemental results.',
      })
      .exactOptional(),
    forceVerbatimMode: z
      .boolean()
      .meta({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental results retrieval, and usage of synonyms including custom ones. If this flag is set to True, it will take precedence over the option set at Query level. For the default value of False, query level flag will set the correct interpretation for verbatim mode.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Default options to interpret user query.' })

export type QueryInterpretationConfig = z.infer<typeof QueryInterpretationConfigSchema>

export const ScoringConfigSchema = z
  .object({
    disableFreshness: z
      .boolean()
      .meta({
        description:
          'Whether to use freshness as a ranking signal. By default, freshness is used as a ranking signal. Note that this setting is not available in the Admin UI.',
      })
      .exactOptional(),
    disablePersonalization: z
      .boolean()
      .meta({
        description:
          'Whether to personalize the results. By default, personal signals will be used to boost results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Scoring configurations for a source while processing a Search or Suggest request.',
  })

export type ScoringConfig = z.infer<typeof ScoringConfigSchema>

export const SourceCrowdingConfigSchema = z
  .object({
    numResults: z
      .int32()
      .meta({
        description:
          'Maximum number of results allowed from a datasource in a result page as long as results from other sources are not exhausted. Value specified must not be negative. A default value is used if this value is equal to 0. To disable crowding, set the value greater than 100.',
      })
      .exactOptional(),
    numSuggestions: z
      .int32()
      .meta({
        description:
          'Maximum number of suggestions allowed from a source. No limits will be set on results if this value is less than or equal to 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set search results crowding limits. Crowding is a situation in which multiple results from the same source or host "crowd out" other results, diminishing the quality of search for users. To foster better search quality and source diversity in search results, you can set a condition to reduce repetitive results by source.',
  })

export type SourceCrowdingConfig = z.infer<typeof SourceCrowdingConfigSchema>

export const SourceScoringConfigSchema = z
  .object({
    sourceImportance: z
      .enum(['DEFAULT', 'LOW', 'HIGH'])
      .meta({ description: 'Importance of the source.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Set the scoring configuration. This allows modifying the ranking of results for a source.',
  })

export type SourceScoringConfig = z.infer<typeof SourceScoringConfigSchema>

export const SourceConfigSchema = z
  .object({
    crowdingConfig: SourceCrowdingConfigSchema.meta({
      description: 'The crowding configuration for the source.',
    }).exactOptional(),
    scoringConfig: SourceScoringConfigSchema.meta({
      description: 'The scoring configuration for the source.',
    }).exactOptional(),
    source: SourceSchema.meta({
      description: 'The source for which this configuration is to be used.',
    }).exactOptional(),
  })
  .meta({
    description: 'Configurations for a source while processing a Search or Suggest request.',
  })

export type SourceConfig = z.infer<typeof SourceConfigSchema>

export const SearchApplicationSchema = z
  .object({
    dataSourceRestrictions: z
      .array(DataSourceRestrictionSchema)
      .meta({
        description:
          'Retrictions applied to the configurations. The maximum number of elements is 10.',
      })
      .exactOptional(),
    defaultFacetOptions: z
      .array(FacetOptionsSchema)
      .meta({
        description:
          'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
      })
      .exactOptional(),
    defaultSortOptions: SortOptionsSchema.meta({
      description: 'The default options for sorting the search results',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Display name of the Search Application. The maximum length is 300 characters.',
      })
      .exactOptional(),
    enableAuditLog: z
      .boolean()
      .meta({
        description:
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the Search Application. Format: searchapplications/{application_id}.',
      })
      .exactOptional(),
    operationIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        readOnly: true,
      })
      .exactOptional(),
    queryInterpretationConfig: QueryInterpretationConfigSchema.meta({
      description: 'The default options for query interpretation',
    }).exactOptional(),
    returnResultThumbnailUrls: z
      .boolean()
      .meta({
        description:
          'With each result we should return the URI for its thumbnail (when applicable)',
      })
      .exactOptional(),
    scoringConfig: ScoringConfigSchema.meta({
      description: 'Configuration for ranking results.',
    }).exactOptional(),
    sourceConfig: z
      .array(SourceConfigSchema)
      .meta({ description: 'Configuration for a sources specified in data_source_restrictions.' })
      .exactOptional(),
  })
  .meta({ description: 'SearchApplication' })

export type SearchApplication = z.infer<typeof SearchApplicationSchema>

export const ListSearchApplicationsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
  searchApplications: z.array(SearchApplicationSchema).exactOptional(),
})

export type ListSearchApplicationsResponse = z.infer<typeof ListSearchApplicationsResponseSchema>

export const UnmappedIdentitySchema = z.object({
  externalIdentity: PrincipalSchema.meta({
    description: 'The resource name for an external user.',
  }).exactOptional(),
  resolutionStatusCode: z
    .enum([
      'CODE_UNSPECIFIED',
      'NOT_FOUND',
      'IDENTITY_SOURCE_NOT_FOUND',
      'IDENTITY_SOURCE_MISCONFIGURED',
      'TOO_MANY_MAPPINGS_FOUND',
      'INTERNAL_ERROR',
    ])
    .meta({ description: 'The resolution status for the external identity.' })
    .exactOptional(),
})

export type UnmappedIdentity = z.infer<typeof UnmappedIdentitySchema>

export const ListUnmappedIdentitiesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
  unmappedIdentities: z.array(UnmappedIdentitySchema).exactOptional(),
})

export type ListUnmappedIdentitiesResponse = z.infer<typeof ListUnmappedIdentitiesResponseSchema>

export const MatchRangeSchema = z
  .object({
    end: z.int32().meta({ description: 'End of the match in the snippet.' }).exactOptional(),
    start: z
      .int32()
      .meta({ description: 'Starting position of the match in the snippet.' })
      .exactOptional(),
  })
  .meta({ description: 'Matched range of a snippet [start, end).' })

export type MatchRange = z.infer<typeof MatchRangeSchema>

export const MediaSchema = z
  .object({
    resourceName: z.string().meta({ description: 'Name of the media resource.' }).exactOptional(),
  })
  .meta({ description: 'Media resource.' })

export type Media = z.infer<typeof MediaSchema>

export const MessageAttributesSchema = z
  .object({
    isTombstone: z
      .boolean()
      .meta({ description: 'If true: message is a tombstone in the client. Default false.' })
      .exactOptional(),
  })
  .meta({
    description: 'Stores tombstone message attributes: go/tombstone-message-attributes-overview',
  })

export type MessageAttributes = z.infer<typeof MessageAttributesSchema>

export const PersonalLabelTagSchema = z
  .object({
    labelId: z
      .string()
      .meta({
        description:
          'A string ID representing the label. Possible ID values are documented at go/chat-labels-howto:ids. Examples: "^t" for "Starred", "^nu" for "Nudged".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An individual instance (or "tag") of a label configured as a personal type that\'s associated with a message.',
  })

export type PersonalLabelTag = z.infer<typeof PersonalLabelTagSchema>

export const PrivateMessageInfoSchema = z
  .object({
    annotations: z
      .array(AnnotationSchema)
      .meta({ description: 'Annotations private to {@code userId}.' })
      .exactOptional(),
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Attachments private to {@code userId}.' })
      .exactOptional(),
    contextualAddOnMarkup: z.array(GoogleChatV1ContextualAddOnMarkupSchema).exactOptional(),
    gsuiteIntegrationMetadata: z.array(GsuiteIntegrationMetadataSchema).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Text private to {@code user_id}. Initial restriction: Only one of public text or private text is rendered on the client. So if public text is set, private text is ignored.',
      })
      .exactOptional(),
    userId: UserIdSchema.meta({
      description: 'Required. The elements in this struct are visible to this user.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Private message information specific to a given user. DEPRECATED: Use the privateMessageViewer field in CreateMessageInfo instead.',
  })

export type PrivateMessageInfo = z.infer<typeof PrivateMessageInfoSchema>

export const MessagePropsSchema = z
  .object({ babelProps: BabelMessagePropsSchema.exactOptional() })
  .meta({
    description:
      'Container for storing properties applicable to messages. For now (until storage consolidation is complete), it will only be used for babel props. In the future it could be used to house Dynamite properties for experimenting/rapid prototyping.',
  })

export type MessageProps = z.infer<typeof MessagePropsSchema>

export const QuotedMessageMetadataSchema = z
  .object({
    annotations: z
      .array(AnnotationSchema)
      .meta({
        description: 'Output only. Snapshot of the annotations of the quoted message.',
        readOnly: true,
      })
      .exactOptional(),
    appProfile: AppsDynamiteSharedAppProfileSchema.meta({
      description:
        'Output only. Custom display profile info for apps. Will be empty for real users.',
      readOnly: true,
    }).exactOptional(),
    botAttachmentState: z
      .enum([
        'BOT_ATTACHMENT_STATE_UNSPECIFIED',
        'BOT_ATTACHMENT_STATE_HAS_BOT_ATTACHMENT',
        'BOT_ATTACHMENT_STATE_NO_BOT_ATTACHMENT',
      ])
      .meta({
        description:
          'Output only. The bot attachment state of the quoted message. Used by clients to display a bot attachment indicator in the UI.',
        readOnly: true,
      })
      .exactOptional(),
    createTimeMicros: z
      .string()
      .meta({
        description: 'Output only. Time when the quoted message was posted in microseconds.',
        readOnly: true,
      })
      .exactOptional(),
    creatorId: UserIdSchema.meta({
      description:
        'Output only. ID of the User who posted the quoted message. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
      readOnly: true,
    }).exactOptional(),
    lastEditTimeMicros: z
      .string()
      .meta({
        description:
          'Output only. Time when the quoted message was last edited by a user at the time when quoting action happens. Time is in microseconds.',
        readOnly: true,
      })
      .exactOptional(),
    lastUpdateTimeWhenQuotedMicros: z
      .string()
      .meta({
        description:
          'The `last_update_time` of the original message when the client initiated the quote creation. This is derived from the request payload passed from clients. Used to fetch the quoted message contents at a specific time on the read path. This field is populated from storage directly.',
      })
      .exactOptional(),
    messageId: MessageIdSchema.meta({
      description:
        'MessageId of the original message that is being quoted. This is derived from the request payload passed from clients. This field is populated from storage directly.',
    }).exactOptional(),
    messageState: z
      .enum([
        'MESSAGE_STATE_UNSPECIFIED',
        'MESSAGE_STATE_ACTIVE',
        'MESSAGE_STATE_DELETED',
        'MESSAGE_STATE_OTR_EDITED',
      ])
      .meta({
        description:
          'Output only. The state of the quoted message. Used by clients to display tombstones for quotes that reference a deleted message.',
        readOnly: true,
      })
      .exactOptional(),
    retentionSettings: AppsDynamiteSharedRetentionSettingsSchema.meta({
      description: 'Output only. The retention (OTR) settings of the quoted message.',
      readOnly: true,
    }).exactOptional(),
    textBody: z
      .string()
      .meta({
        description: 'Output only. Snapshot of the text body of the quoted message.',
        readOnly: true,
      })
      .exactOptional(),
    updaterId: UserIdSchema.meta({
      description:
        'Output only. ID of the User who last updated (created/edited/deleted) the quoted message at the time when quoting action happens. This includes information to identify if the quoted message was posted by an App on behalf of a user.',
      readOnly: true,
    }).exactOptional(),
    uploadMetadata: z
      .array(UploadMetadataSchema)
      .meta({ description: 'Output only. Upload metadata of the quoted message.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      "Quote metadata: go/message-quoting-be-dd-v2. This proto is only used on the read path. For the request proto, refer to `QuotedMessagePayload`. Fields are either derived from storage directly from the Item this metadata belongs to, or is hydrated at read time from another Item read. Note: QuotedMessageMetadata proto is similar to Message proto with less field. Reasons to differtiate QuotedMessageMetadata from Message are: 1. Not all fields for original message is applicable for quoted message. (E.g. reactions, is_inline_reply, etc.), thus separting out for confusion. 2. We don't support nested message quoting. For more detailed discussion, please see http://shortn/_VsSXQb2C7P. For future reference: if your new feature/field will be supported in message quoting feature (go/chat-quoting-prd), you will need to add that field within QuotedMessageMetadata",
  })

export type QuotedMessageMetadata = z.infer<typeof QuotedMessageMetadataSchema>

export const TombstoneMetadataSchema = z
  .object({
    tombstoneType: z
      .enum([
        'TOMBSTONE_UNSPECIFIED',
        'CREATOR',
        'ROOM_OWNER',
        'ADMIN',
        'APP_MESSAGE_EXPIRY',
        'CREATOR_VIA_APP',
        'ROOM_OWNER_VIA_APP',
      ])
      .meta({ description: 'Indicates the type of Tombstone.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Tombstoning is the act of leaving a contextual trace when deleting a message. See more: go/tombstone-prd, go/hub-dynamite-tombstones-server-design-v2.',
  })

export type TombstoneMetadata = z.infer<typeof TombstoneMetadataSchema>

export const MessageSchema = z
  .object({
    annotations: z
      .array(AnnotationSchema)
      .meta({ description: 'Annotations parsed and extracted from the text body.' })
      .exactOptional(),
    appProfile: AppsDynamiteSharedAppProfileSchema.meta({
      description: 'Custom display profile info for apps. Leave the field empty for real users.',
    }).exactOptional(),
    attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Attachments parsed from incoming webhooks' })
      .exactOptional(),
    attributes: MessageAttributesSchema.meta({
      description:
        'Lightweight message attributes which values are calculated and set in the servers.',
    }).exactOptional(),
    botResponses: z
      .array(BotResponseSchema)
      .meta({ description: 'Responses from bots indicating if extra auth/config is needed.' })
      .exactOptional(),
    communalLabels: z
      .array(CommunalLabelTagSchema)
      .meta({
        description:
          'Communal labels associated with a message. These exist on the message itself regardless of which user fetches them. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details.',
      })
      .exactOptional(),
    contentReportSummary: ContentReportSummarySchema.meta({ readOnly: true }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Time when the Message was posted in microseconds.' })
      .exactOptional(),
    creatorId: UserIdSchema.meta({
      description:
        'ID of the User who posted the Message. This includes information to identify if this was posted by an App on behalf of a user.',
    }).exactOptional(),
    deletableBy: z
      .enum([
        'PERMISSION_UNSPECIFIED',
        'PERMISSION_NO_ONE',
        'PERMISSION_CREATOR',
        'PERMISSION_MEMBER',
      ])
      .meta({
        description:
          'Indicates who can delete the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Time when the Message was deleted in microseconds. This field is set to nonzero value only for Messages deleted globally.',
      })
      .exactOptional(),
    deleteTimeForRequester: z
      .string()
      .meta({
        description:
          'Time when the Message was per-user deleted by the message requester in microseconds. This field is set to nonzero value only for Message per-user deleted by the requester.',
      })
      .exactOptional(),
    deletedByVault: z
      .boolean()
      .meta({
        description:
          'Was this message deleted by Vault (Only used for Vault support) This is false if message is live or message was deleted by user.',
      })
      .exactOptional(),
    dlpScanSummary: DlpScanSummarySchema.meta({
      description:
        'Data Loss Prevention scan information for this message. Messages are evaluated in the backend on create message/topic and edit message actions. DEPRECATED: Use DATA_LOSS_PREVENTION Annotation.',
    }).exactOptional(),
    editableBy: z
      .enum([
        'PERMISSION_UNSPECIFIED',
        'PERMISSION_NO_ONE',
        'PERMISSION_CREATOR',
        'PERMISSION_MEMBER',
      ])
      .meta({
        description:
          'Indicates who can edit the message. This field is set on the read path (e.g. ListTopics) but doesn’t have any effect on the write path (e.g. CreateMessageRequest).',
      })
      .exactOptional(),
    fallbackText: z
      .string()
      .meta({
        description:
          'A plain-text description of the attachment, used when clients cannot display formatted attachment (e.g. mobile push notifications).',
      })
      .exactOptional(),
    id: MessageIdSchema.meta({ description: 'ID of the resource.' }).exactOptional(),
    isContentPurged: z
      .boolean()
      .meta({
        description:
          'Whether the message is content purged. Content purged messages contain only data required for tombstone (see go/chat-infinite-tombstone). This field is only used by Vault to display tombstone and should only be set to true if the message is a tombstone.',
      })
      .exactOptional(),
    isInlineReply: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates if the message is an inline reply. Set to true only if the message's ParentPath is non-NULL. Currently, only inline replies have non-NULL ParentPath. See go/chat-be-inline-reply-indicator.",
        readOnly: true,
      })
      .exactOptional(),
    lastEditTime: z
      .string()
      .meta({
        description:
          'If the message was edited by a user, timestamp of the last edit, in microseconds.',
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'Time when the Message text was last updated in microseconds.' })
      .exactOptional(),
    localId: z
      .string()
      .meta({ description: 'A unique id specified on the client side.' })
      .exactOptional(),
    messageIntegrationPayload: AppsDynamiteSharedMessageIntegrationPayloadSchema.meta({
      description:
        'An optional payload (restricted to 1P applications) that will be stored with this message. This can only be set by the 1P API and should be used to deliver additional data such a 1P sync version, 1P entity ID to the client for more advanced functionality [Eg. inform Group Tasks tab of new version while linking, fetch & render a live Task/Meet call tile].',
    }).exactOptional(),
    messageOrigin: z
      .enum([
        'ORIGIN_NOT_SET',
        'ORIGIN_DYNAMITE',
        'ORIGIN_BABEL_INTEROP_LIVE',
        'ORIGIN_BABEL_INTEROP_RETRY',
        'ORIGIN_BABEL',
        'ORIGIN_BABEL_DUAL_WRITE',
        'ORIGIN_BABEL_DUAL_WRITE_RETRY',
        'ORIGIN_BACKFILL_FROM_PAPYRUS',
        'ORIGIN_BACKFILL_FROM_GMAIL_ARCHIVE',
      ])
      .meta({ description: 'Where the message was posted from' })
      .exactOptional(),
    messageState: z
      .enum(['PUBLIC', 'PRIVATE'])
      .meta({
        description:
          'State of the message, indicating whether the message is visible to all members in the group or is only visible to the sender only, or the private_message_viewer if it is set.',
      })
      .exactOptional(),
    originAppSuggestions: z
      .array(AppsDynamiteSharedOriginAppSuggestionSchema)
      .meta({
        description:
          'Indicates if this message contains any suggestions that were provided by any Apps.',
      })
      .exactOptional(),
    personalLabels: z
      .array(PersonalLabelTagSchema)
      .meta({
        description:
          'Personal labels associated with a message for the viewing user. Order of entries is arbitrary and will not list duplicates of the same label_id. See go/chat-labels-design for details. NOTE: This will be unpopulated in the case of SpaceChangelog events.',
      })
      .exactOptional(),
    privateMessageInfos: z
      .array(PrivateMessageInfoSchema)
      .meta({
        description:
          'A list of per-user private information. This is deprecated, because we no longer plan to support partially private messages or private messages for multiple users. The message_state and private_message_viewer fields should be sufficient for this infrastructure.',
      })
      .exactOptional(),
    privateMessageViewer: UserIdSchema.meta({
      description:
        'Should only be set if the Message State is PRIVATE. If set, the message content is only visible to this user (and any apps associated with the message), as well as the message creator. If unset, a private message is visible to the message creator only.',
    }).exactOptional(),
    props: MessagePropsSchema.meta({
      description:
        'Contains additional (currently Hangouts Classic only) properties applicable to this message.',
    }).exactOptional(),
    quotedByState: z
      .enum([
        'QUOTED_BY_STATE_UNSPECIFIED',
        'QUOTED_BY_STATE_HAS_BEEN_QUOTED',
        'QUOTED_BY_STATE_HAS_NOT_BEEN_QUOTED',
      ])
      .meta({
        description:
          'Output only. Whether this message has been quoted by another message or not. Used by clients to handle message edit flows for messages that have been quoted.',
        readOnly: true,
      })
      .exactOptional(),
    quotedMessageMetadata: QuotedMessageMetadataSchema.meta({
      description: 'Output only. Metadata for a message that is quoted by this message.',
      readOnly: true,
    }).exactOptional(),
    reactions: z
      .array(AppsDynamiteSharedReactionSchema)
      .meta({
        description:
          'A list of user reactions to this message. Ordered by the timestamp of the first reaction, ascending (oldest to newest).',
      })
      .exactOptional(),
    reports: z
      .array(ContentReportSchema)
      .meta({
        description:
          'Output only. Details of content reports. Set only when the request asks for it.',
        readOnly: true,
      })
      .exactOptional(),
    retentionSettings: AppsDynamiteSharedRetentionSettingsSchema.meta({
      description: 'The retention settings of the message.',
    }).exactOptional(),
    richTextFormattingType: z
      .enum([
        'NONE',
        'MARKDOWN',
        'FORMAT_ANNOTATIONS',
        'FORMAT_ANNOTATIONS_IGNORED',
        'FORMAT_ANNOTATIONS_IGNORED_WITH_MARKDOWN',
      ])
      .meta({
        description:
          'Used by clients to correctly log format type for message creation due to complexity with client side optimistic update (see go/content-metric-post-send-logging for details). Currently, only set by server in the message or topic creation path.',
      })
      .exactOptional(),
    secondaryMessageKey: z
      .string()
      .meta({
        description:
          'A client-specified string that can be used to uniquely identify a message in a space, in lieu of `id.message_id`.',
      })
      .exactOptional(),
    textBody: z.string().meta({ description: 'Plaintext body of the Message.' }).exactOptional(),
    tombstoneMetadata: TombstoneMetadataSchema.meta({
      description: 'Information for the stoning of a Message.',
    }).exactOptional(),
    updaterId: UserIdSchema.meta({
      description:
        'ID of the User who last updated (created/edited/deleted) the Message. This includes information to identify if this was updated by an App on behalf of a user.',
    }).exactOptional(),
    uploadMetadata: z
      .array(UploadMetadataSchema)
      .meta({
        description:
          'UploadMetadata b/36864213 is an ongoing effort to move UploadMetadata out of annotations field and save it to upload_metadata field only. After the migration, UploadMetadata will only be saved in this field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message posted to a Space.' })

export type Message = z.infer<typeof MessageSchema>

export const MessageInfoSchema = z.object({
  authorUserType: z
    .enum(['HUMAN', 'BOT'])
    .meta({ description: 'Message author’s user type (human/bot).' })
    .exactOptional(),
  message: MessageSchema.meta({
    description: 'The content of a matching message.',
  }).exactOptional(),
  searcherMembershipState: z
    .enum([
      'MEMBER_UNKNOWN',
      'MEMBER_INVITED',
      'MEMBER_JOINED',
      'MEMBER_NOT_A_MEMBER',
      'MEMBER_FAILED',
    ])
    .meta({ description: "Searcher's membership state in the space where the message is posted." })
    .exactOptional(),
})

export type MessageInfo = z.infer<typeof MessageInfoSchema>

export const ResultDisplayFieldSchema = z
  .object({
    label: z.string().meta({ description: 'The display label for the property.' }).exactOptional(),
    operatorName: z
      .string()
      .meta({ description: 'The operator name of the property.' })
      .exactOptional(),
    property: NamedPropertySchema.meta({
      description: 'The name value pair for the property.',
    }).exactOptional(),
  })
  .meta({ description: 'Display Fields for Search Results' })

export type ResultDisplayField = z.infer<typeof ResultDisplayFieldSchema>

export const ResultDisplayLineSchema = z
  .object({ fields: z.array(ResultDisplayFieldSchema).exactOptional() })
  .meta({ description: 'The collection of fields that make up a displayed line' })

export type ResultDisplayLine = z.infer<typeof ResultDisplayLineSchema>

export const ResultDisplayMetadataSchema = z.object({
  metalines: z
    .array(ResultDisplayLineSchema)
    .meta({ description: 'The metalines content to be displayed with the result.' })
    .exactOptional(),
  objectTypeLabel: z
    .string()
    .meta({ description: 'The display label for the object.' })
    .exactOptional(),
})

export type ResultDisplayMetadata = z.infer<typeof ResultDisplayMetadataSchema>

export const NameSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          "The read-only display name formatted according to the locale specified by the viewer's account or the `Accept-Language` HTTP header.",
      })
      .exactOptional(),
  })
  .meta({ description: "A person's name." })

export type Name = z.infer<typeof NameSchema>

export const PhoneNumberSchema = z
  .object({
    phoneNumber: z
      .string()
      .meta({ description: 'The phone number of the person.' })
      .exactOptional(),
    type: z.enum(['OTHER', 'MOBILE', 'OFFICE']).exactOptional(),
  })
  .meta({ description: "A person's Phone Number" })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const PhotoSchema = z
  .object({ url: z.string().meta({ description: 'The URL of the photo.' }).exactOptional() })
  .meta({ description: "A person's photo." })

export type Photo = z.infer<typeof PhotoSchema>

export const PersonSchema = z
  .object({
    emailAddresses: z
      .array(EmailAddressSchema)
      .meta({ description: "The person's email addresses" })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the person to provide information about. See [`People.get`](https://developers.google.com/people/api/rest/v1/people/get) from the Google People API.',
      })
      .exactOptional(),
    obfuscatedId: z.string().meta({ description: 'Obfuscated ID of a person.' }).exactOptional(),
    personNames: z.array(NameSchema).meta({ description: "The person's name" }).exactOptional(),
    phoneNumbers: z
      .array(PhoneNumberSchema)
      .meta({ description: "The person's phone numbers" })
      .exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({
        description:
          "A person's read-only photo. A picture shown next to the person's name to help others recognize the person in search results.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Object to represent a person.' })

export type Person = z.infer<typeof PersonSchema>

export const MetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time for this document or object in the search result.' })
      .exactOptional(),
    displayOptions: ResultDisplayMetadataSchema.meta({
      description: 'Options that specify how to display a structured data search result.',
    }).exactOptional(),
    fields: z
      .array(NamedPropertySchema)
      .meta({
        description: 'Indexed fields in structured data, returned as a generic named property.',
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'Mime type of the search result.' }).exactOptional(),
    objectType: z
      .string()
      .meta({ description: 'Object type of the search result.' })
      .exactOptional(),
    owner: PersonSchema.meta({
      description: 'Owner (usually creator) of the document or object of the search result.',
    }).exactOptional(),
    source: SourceSchema.meta({
      description: 'The named source for the result, such as Gmail.',
    }).exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({ description: 'The thumbnail URL of the result.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'The last modified date for the object in the search result. If not set in the item, the value returned here is empty. When `updateTime` is used for calculating freshness and is not set, this value defaults to 2 years from the current time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of a matched search result.' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetalineSchema = z
  .object({
    properties: z
      .array(DisplayedPropertySchema)
      .meta({
        description:
          'The list of displayed properties for the metaline. The maximum number of properties is 5.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A metaline is a list of properties that are displayed along with the search result to provide context.',
  })

export type Metaline = z.infer<typeof MetalineSchema>

export const ObjectDisplayOptionsSchema = z
  .object({
    metalines: z
      .array(MetalineSchema)
      .meta({
        description:
          'Defines the properties that are displayed in the metalines of the search results. The property values are displayed in the order given here. If a property holds multiple values, all of the values are displayed before the next properties. For this reason, it is a good practice to specify singular properties before repeated properties in this list. All of the properties must set is_returnable to true. The maximum number of metalines is 3.',
      })
      .exactOptional(),
    objectDisplayLabel: z
      .string()
      .meta({
        description:
          "The user friendly label to display in the search result to indicate the type of the item. This is OPTIONAL; if not provided, an object label isn't displayed on the context line of the search results. The maximum length is 64 characters.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The display options for an object.' })

export type ObjectDisplayOptions = z.infer<typeof ObjectDisplayOptionsSchema>

export const ObjectOptionsSchema = z
  .object({
    displayOptions: ObjectDisplayOptionsSchema.meta({
      description:
        'The options that determine how the object is displayed in the Cloud Search results page.',
    }).exactOptional(),
    freshnessOptions: FreshnessOptionsSchema.meta({
      description: 'The freshness options for an object.',
    }).exactOptional(),
    suggestionFilteringOperators: z
      .array(z.string())
      .meta({
        description:
          'Operators that can be used to filter suggestions. For Suggest API, only operators mentioned here will be honored in the FilterOptions. Only TEXT and ENUM operators are supported. NOTE: "objecttype", "type" and "mimetype" are already supported. This property is to configure schema specific operators. Even though this is an array, only one operator can be specified. This is an array for future extensibility. Operators mapping to multiple properties within the same object are not supported. If the operator spans across different object types, this option has to be set once for each object definition.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The options for an object.' })

export type ObjectOptions = z.infer<typeof ObjectOptionsSchema>

export const PropertyDisplayOptionsSchema = z
  .object({
    displayLabel: z
      .string()
      .meta({
        description:
          "The user friendly label for the property that is used if the property is specified to be displayed in ObjectDisplayOptions. If provided, the display label is shown in front of the property values when the property is part of the object display options. For example, if the property value is '1', the value by itself may not be useful context for the user. If the display name given was 'priority', then the user sees 'priority : 1' in the search results which provides clear context to search users. This is OPTIONAL; if not given, only the property values are displayed. The maximum length is 64 characters.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The display options for a property.' })

export type PropertyDisplayOptions = z.infer<typeof PropertyDisplayOptionsSchema>

export const TextOperatorOptionsSchema = z
  .object({
    exactMatchWithOperator: z
      .boolean()
      .meta({
        description:
          'If true, the text value is tokenized as one atomic value in operator searches and facet matches. For example, if the operator name is "genre" and the value is "science-fiction" the query restrictions "genre:science" and "genre:fiction" doesn\'t match the item; "genre:science-fiction" does. Text value matching is case-sensitive and does not remove special characters. If false, the text is tokenized. For example, if the value is "science-fiction" the queries "genre:science" and "genre:fiction" matches the item.',
      })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the text property. For example, if operatorName is *subject* and the property's name is *subjectLine*, then queries like *subject:<value>* show results only where the value of the property named *subjectLine* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any text properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for text properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type TextOperatorOptions = z.infer<typeof TextOperatorOptionsSchema>

export const TextPropertyOptionsSchema = z
  .object({
    operatorOptions: TextOperatorOptionsSchema.meta({
      description: 'If set, describes how the property should be used as a search operator.',
    }).exactOptional(),
    retrievalImportance: RetrievalImportanceSchema.meta({
      description:
        'Indicates the search quality importance of the tokens within the field when used for retrieval.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for text properties.' })

export type TextPropertyOptions = z.infer<typeof TextPropertyOptionsSchema>

export const TimestampOperatorOptionsSchema = z
  .object({
    greaterThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the greater-than operator. For example, if greaterThanOperatorName is *closedafter* and the property's name is *closeDate*, then queries like *closedafter:<value>* show results only where the value of the property named *closeDate* is later than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    lessThanOperatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property using the less-than operator. For example, if lessThanOperatorName is *closedbefore* and the property's name is *closeDate*, then queries like *closedbefore:<value>* show results only where the value of the property named *closeDate* is earlier than *<value>*. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
    operatorName: z
      .string()
      .meta({
        description:
          "Indicates the operator name required in the query in order to isolate the timestamp property. For example, if operatorName is *closedon* and the property's name is *closeDate*, then queries like *closedon:<value>* show results only where the value of the property named *closeDate* matches *<value>*. By contrast, a search that uses the same *<value>* without an operator returns all items where *<value>* matches the value of any String properties or text within the content field for the item. The operator name can only contain lowercase letters (a-z). The maximum length is 32 characters.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to provide a search operator for timestamp properties. This is optional. Search operators let users restrict the query to specific fields relevant to the type of item being searched.',
  })

export type TimestampOperatorOptions = z.infer<typeof TimestampOperatorOptionsSchema>

export const TimestampPropertyOptionsSchema = z
  .object({
    operatorOptions: TimestampOperatorOptionsSchema.meta({
      description: 'If set, describes how the timestamp should be used as a search operator.',
    }).exactOptional(),
  })
  .meta({ description: 'The options for timestamp properties.' })

export type TimestampPropertyOptions = z.infer<typeof TimestampPropertyOptionsSchema>

type PropertyDefinitionType = {
  booleanPropertyOptions?: z.infer<typeof BooleanPropertyOptionsSchema>
  datePropertyOptions?: z.infer<typeof DatePropertyOptionsSchema>
  displayOptions?: z.infer<typeof PropertyDisplayOptionsSchema>
  doublePropertyOptions?: z.infer<typeof DoublePropertyOptionsSchema>
  enumPropertyOptions?: z.infer<typeof EnumPropertyOptionsSchema>
  htmlPropertyOptions?: z.infer<typeof HtmlPropertyOptionsSchema>
  integerPropertyOptions?: z.infer<typeof IntegerPropertyOptionsSchema>
  isFacetable?: boolean
  isRepeatable?: boolean
  isReturnable?: boolean
  isSortable?: boolean
  isSuggestable?: boolean
  isWildcardSearchable?: boolean
  name?: string
  objectPropertyOptions?: z.infer<typeof ObjectPropertyOptionsSchema>
  textPropertyOptions?: z.infer<typeof TextPropertyOptionsSchema>
  timestampPropertyOptions?: z.infer<typeof TimestampPropertyOptionsSchema>
}

export const PropertyDefinitionSchema: z.ZodType<PropertyDefinitionType> = z
  .object({
    booleanPropertyOptions: BooleanPropertyOptionsSchema.exactOptional(),
    datePropertyOptions: DatePropertyOptionsSchema.exactOptional(),
    displayOptions: PropertyDisplayOptionsSchema.meta({
      description:
        "The options that determine how the property is displayed in the Cloud Search results page if it's specified to be displayed in the object's display options.",
    }).exactOptional(),
    doublePropertyOptions: DoublePropertyOptionsSchema.exactOptional(),
    enumPropertyOptions: EnumPropertyOptionsSchema.exactOptional(),
    htmlPropertyOptions: HtmlPropertyOptionsSchema.exactOptional(),
    integerPropertyOptions: IntegerPropertyOptionsSchema.exactOptional(),
    isFacetable: z
      .boolean()
      .meta({
        description:
          'Indicates that the property can be used for generating facets. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, enum, integer, and text properties.',
      })
      .exactOptional(),
    isRepeatable: z
      .boolean()
      .meta({
        description:
          'Indicates that multiple values are allowed for the property. For example, a document only has one description but can have multiple comments. Cannot be true for properties whose type is a boolean. If set to false, properties that contain more than one value cause the indexing request for that item to be rejected.',
      })
      .exactOptional(),
    isReturnable: z
      .boolean()
      .meta({
        description:
          'Indicates that the property identifies data that should be returned in search results via the Query API. If set to *true*, indicates that Query API users can use matching property fields in results. However, storing fields requires more space allocation and uses more bandwidth for search queries, which impacts performance over large datasets. Set to *true* here only if the field is needed for search results. Cannot be true for properties whose type is an object.',
      })
      .exactOptional(),
    isSortable: z
      .boolean()
      .meta({
        description:
          'Indicates that the property can be used for sorting. Cannot be true for properties that are repeatable. Cannot be true for properties whose type is object. IsReturnable must be true to set this option. Only supported for boolean, date, double, integer, and timestamp properties.',
      })
      .exactOptional(),
    isSuggestable: z
      .boolean()
      .meta({
        description: 'Indicates that the property can be used for generating query suggestions.',
      })
      .exactOptional(),
    isWildcardSearchable: z
      .boolean()
      .meta({
        description:
          'Indicates that users can perform wildcard search for this property. Only supported for Text properties. IsReturnable must be true to set this option. In a given datasource maximum of 5 properties can be marked as is_wildcard_searchable. For more details, see [Define object properties](https://developers.google.com/cloud-search/docs/guides/schema-guide#properties)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the property. Item indexing requests sent to the Indexing API should set the property name equal to this value. For example, if name is *subject_line*, then indexing requests for document items with subject fields should set the name for that field equal to *subject_line*. Use the name as the identifier for the object property. Once registered as a property for an object, you cannot re-use this name for another property within that object. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      })
      .exactOptional(),
    objectPropertyOptions: z.lazy(() => ObjectPropertyOptionsSchema).exactOptional(),
    textPropertyOptions: TextPropertyOptionsSchema.exactOptional(),
    timestampPropertyOptions: TimestampPropertyOptionsSchema.exactOptional(),
  })
  .meta({ description: 'The definition of a property within an object.' })

export type PropertyDefinition = z.infer<typeof PropertyDefinitionSchema>

type ObjectPropertyOptionsType = {
  subobjectProperties?: z.infer<typeof PropertyDefinitionSchema>[]
}

export const ObjectPropertyOptionsSchema: z.ZodType<ObjectPropertyOptionsType> = z
  .object({
    subobjectProperties: z
      .array(z.lazy(() => PropertyDefinitionSchema))
      .meta({
        description:
          'The properties of the sub-object. These properties represent a nested object. For example, if this property represents a postal address, the subobjectProperties might be named *street*, *city*, and *state*. The maximum number of elements is 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The options for object properties.' })

export type ObjectPropertyOptions = z.infer<typeof ObjectPropertyOptionsSchema>

export const ObjectDefinitionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name for the object, which then defines its type. Item indexing requests should set the objectType field equal to this value. For example, if *name* is *Document*, then indexing requests for items of type Document should set objectType equal to *Document*. Each object definition must be uniquely named within a schema. The name must start with a letter and can only contain letters (A-Z, a-z) or numbers (0-9). The maximum length is 256 characters.',
      })
      .exactOptional(),
    options: ObjectOptionsSchema.meta({
      description: 'The optional object-specific options.',
    }).exactOptional(),
    propertyDefinitions: z
      .array(PropertyDefinitionSchema)
      .meta({
        description:
          'The property definitions for the object. The maximum number of elements is 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The definition for an object within a data source.' })

export type ObjectDefinition = z.infer<typeof ObjectDefinitionSchema>

export const PeopleSuggestionSchema = z
  .object({
    person: PersonSchema.meta({
      description: 'Suggested person. All fields of the person object might not be populated.',
    }).exactOptional(),
  })
  .meta({ description: 'This field contains information about the person being suggested.' })

export type PeopleSuggestion = z.infer<typeof PeopleSuggestionSchema>

export const PollItemsRequestSchema = z.object({
  connectorName: z
    .string()
    .meta({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    })
    .exactOptional(),
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
    })
    .exactOptional(),
  queue: z
    .string()
    .meta({
      description:
        "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
    })
    .exactOptional(),
  statusCodes: z
    .array(z.enum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED']))
    .meta({ description: 'Limit the items polled to the ones with these statuses.' })
    .exactOptional(),
})

export type PollItemsRequest = z.infer<typeof PollItemsRequestSchema>

export const PollItemsResponseSchema = z.object({
  items: z
    .array(ItemSchema)
    .meta({
      description:
        'Set of items from the queue available for connector to process. These items have the following subset of fields populated: version metadata.hash structured_data.hash content.hash payload status queue',
    })
    .exactOptional(),
})

export type PollItemsResponse = z.infer<typeof PollItemsResponseSchema>

export const PushItemSchema = z
  .object({
    contentHash: z
      .string()
      .meta({
        description:
          "Content hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      })
      .exactOptional(),
    metadataHash: z
      .string()
      .meta({
        description:
          "The metadata hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      })
      .exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'Provides additional document state information for the connector, such as an alternate repository ID and other metadata. The maximum length is 8192 bytes.',
      })
      .exactOptional(),
    queue: z
      .string()
      .meta({
        description:
          'Queue to which this item belongs. The `default` queue is chosen if this field is not specified. The maximum length is 512 characters.',
      })
      .exactOptional(),
    repositoryError: RepositoryErrorSchema.meta({
      description:
        'Populate this field to store Connector or repository error details. This information is displayed in the Admin Console. This field may only be populated when the Type is REPOSITORY_ERROR.',
    }).exactOptional(),
    structuredDataHash: z
      .string()
      .meta({
        description:
          "Structured data hash of the item according to the repository. If specified, this is used to determine how to modify this item's status. Setting this field and the type field results in argument error. The maximum length is 2048 characters.",
      })
      .exactOptional(),
    type: z
      .enum(['UNSPECIFIED', 'MODIFIED', 'NOT_MODIFIED', 'REPOSITORY_ERROR', 'REQUEUE'])
      .meta({ description: 'The type of the push operation that defines the push behavior.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an item to be pushed to the indexing queue.' })

export type PushItem = z.infer<typeof PushItemSchema>

export const PushItemRequestSchema = z.object({
  connectorName: z
    .string()
    .meta({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    })
    .exactOptional(),
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  item: PushItemSchema.meta({ description: 'Item to push onto the queue.' }).exactOptional(),
})

export type PushItemRequest = z.infer<typeof PushItemRequestSchema>

export const QueryInterpretationSchema = z.object({
  interpretationType: z.enum(['NONE', 'BLEND', 'REPLACE']).exactOptional(),
  interpretedQuery: z
    .string()
    .meta({
      description:
        'The interpretation of the query used in search. For example, queries with natural language intent like "email from john" will be interpreted as "from:john source:mail". This field will not be filled when the reason is NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY.',
    })
    .exactOptional(),
  reason: z
    .enum([
      'UNSPECIFIED',
      'QUERY_HAS_NATURAL_LANGUAGE_INTENT',
      'NOT_ENOUGH_RESULTS_FOUND_FOR_USER_QUERY',
    ])
    .meta({
      description:
        'The reason for interpretation of the query. This field will not be UNSPECIFIED if the interpretation type is not NONE.',
    })
    .exactOptional(),
})

export type QueryInterpretation = z.infer<typeof QueryInterpretationSchema>

export const QueryInterpretationOptionsSchema = z
  .object({
    disableNlInterpretation: z
      .boolean()
      .meta({
        description:
          'Flag to disable natural language (NL) interpretation of queries. Default is false, Set to true to disable natural language interpretation. NL interpretation only applies to predefined datasources.',
      })
      .exactOptional(),
    disableSupplementalResults: z
      .boolean()
      .meta({
        description:
          'Use this flag to disable supplemental results for a query. Supplemental results setting chosen at SearchApplication level will take precedence if set to True.',
      })
      .exactOptional(),
    enableVerbatimMode: z
      .boolean()
      .meta({
        description:
          'Enable this flag to turn off all internal optimizations like natural language (NL) interpretation of queries, supplemental result retrieval, and usage of synonyms including custom ones. Nl interpretation will be disabled if either one of the two flags is true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options to interpret user query.' })

export type QueryInterpretationOptions = z.infer<typeof QueryInterpretationOptionsSchema>

export const QueryItemSchema = z
  .object({
    isSynthetic: z
      .boolean()
      .meta({
        description: 'True if the text was generated by means other than a previous user search.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information relevant only to a query entry.' })

export type QueryItem = z.infer<typeof QueryItemSchema>

export const QuerySuggestionSchema = z
  .object({})
  .meta({
    description:
      'This field does not contain anything as of now and is just used as an indicator that the suggest result was a phrase completion.',
  })

export type QuerySuggestion = z.infer<typeof QuerySuggestionSchema>

export const RequestOptionsSchema = z
  .object({
    debugOptions: DebugOptionsSchema.meta({
      description: 'Debug options of the request',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier. For translations. Set this field using the language set in browser or for the page. In the event that the user\'s language preference is known, set this field to the known user language. When specified, the documents in search results are biased towards the specified language. From Suggest API perspective, for 3p suggest this is used as a hint while making predictions to add language boosting.',
      })
      .exactOptional(),
    searchApplicationId: z
      .string()
      .meta({
        description:
          'The ID generated when you create a search application using the [admin console](https://support.google.com/a/answer/9043922).',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Current user\'s time zone id, such as "America/Los_Angeles" or "Australia/Sydney". These IDs are defined by [Unicode Common Locale Data Repository (CLDR)](http://cldr.unicode.org/) project, and currently available in the file [timezone.xml](http://unicode.org/repos/cldr/trunk/common/bcp47/timezone.xml). This field is used to correctly interpret date and time queries. If this field is not specified, the default time zone (UTC) is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Shared request options for all RPC methods.' })

export type RequestOptions = z.infer<typeof RequestOptionsSchema>

export const ResetSearchApplicationRequestSchema = z.object({
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
})

export type ResetSearchApplicationRequest = z.infer<typeof ResetSearchApplicationRequestSchema>

export const ResponseDebugInfoSchema = z
  .object({
    formattedDebugInfo: z
      .string()
      .meta({ description: 'General debug info formatted for display.' })
      .exactOptional(),
  })
  .meta({ description: 'Debugging information about the response.' })

export type ResponseDebugInfo = z.infer<typeof ResponseDebugInfoSchema>

export const RestrictItemSchema = z
  .object({
    driveFollowUpRestrict: DriveFollowUpRestrictSchema.exactOptional(),
    driveLocationRestrict: DriveLocationRestrictSchema.exactOptional(),
    driveMimeTypeRestrict: DriveMimeTypeRestrictSchema.meta({
      description: 'Drive Types.',
    }).exactOptional(),
    driveTimeSpanRestrict: DriveTimeSpanRestrictSchema.exactOptional(),
    searchOperator: z
      .string()
      .meta({ description: 'The search restrict (e.g. "after:2017-09-11 before:2017-09-12").' })
      .exactOptional(),
  })
  .meta({ description: 'Information relevant only to a restrict entry. NextId: 12' })

export type RestrictItem = z.infer<typeof RestrictItemSchema>

export const SourceResultCountSchema = z
  .object({
    hasMoreResults: z
      .boolean()
      .meta({ description: 'Whether there are more search results for this source.' })
      .exactOptional(),
    resultCountEstimate: z
      .string()
      .meta({ description: 'The estimated result count for this source.' })
      .exactOptional(),
    resultCountExact: z
      .string()
      .meta({ description: 'The exact result count for this source.' })
      .exactOptional(),
    source: SourceSchema.meta({
      description: 'The source the result count information is associated with.',
    }).exactOptional(),
  })
  .meta({ description: 'Per source result count information.' })

export type SourceResultCount = z.infer<typeof SourceResultCountSchema>

export const ResultCountsSchema = z
  .object({
    sourceResultCounts: z
      .array(SourceResultCountSchema)
      .meta({ description: 'Result count information for each source with results.' })
      .exactOptional(),
  })
  .meta({ description: 'Result count information' })

export type ResultCounts = z.infer<typeof ResultCountsSchema>

export const ResultDebugInfoSchema = z
  .object({
    formattedDebugInfo: z
      .string()
      .meta({ description: 'General debug info formatted for display.' })
      .exactOptional(),
  })
  .meta({ description: 'Debugging information about the result.' })

export type ResultDebugInfo = z.infer<typeof ResultDebugInfoSchema>

export const SchemaSchema = z
  .object({
    objectDefinitions: z
      .array(ObjectDefinitionSchema)
      .meta({
        description:
          'The list of top-level objects for the data source. The maximum number of elements is 10.',
      })
      .exactOptional(),
    operationIds: z
      .array(z.string())
      .meta({
        description:
          'IDs of the Long Running Operations (LROs) currently running for this schema. After modifying the schema, wait for operations to complete before indexing additional content.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema definition for a data source.' })

export type Schema = z.infer<typeof SchemaSchema>

export const SearchItemsByViewUrlRequestSchema = z.object({
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  pageToken: z
    .string()
    .meta({ description: 'The next_page_token value returned from a previous request, if any.' })
    .exactOptional(),
  viewUrl: z
    .string()
    .meta({
      description:
        'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
    })
    .exactOptional(),
})

export type SearchItemsByViewUrlRequest = z.infer<typeof SearchItemsByViewUrlRequestSchema>

export const SearchItemsByViewUrlResponseSchema = z.object({
  items: z.array(ItemSchema).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    })
    .exactOptional(),
})

export type SearchItemsByViewUrlResponse = z.infer<typeof SearchItemsByViewUrlResponseSchema>

export const SearchRequestSchema = z
  .object({
    contextAttributes: z
      .array(ContextAttributeSchema)
      .meta({
        description:
          'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
      })
      .exactOptional(),
    dataSourceRestrictions: z
      .array(DataSourceRestrictionSchema)
      .meta({
        description:
          'The sources to use for querying. If not specified, all data sources from the current search application are used.',
      })
      .exactOptional(),
    facetOptions: z.array(FacetOptionsSchema).exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
      })
      .exactOptional(),
    queryInterpretationOptions: QueryInterpretationOptionsSchema.meta({
      description: 'Options to interpret the user query.',
    }).exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description: 'Request options, such as the search application and user timezone.',
    }).exactOptional(),
    sortOptions: SortOptionsSchema.meta({
      description: 'The options for sorting the search results',
    }).exactOptional(),
    start: z.int32().meta({ description: 'Starting index of the results.' }).exactOptional(),
  })
  .meta({ description: 'The search API request.' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SnippetSchema = z
  .object({
    matchRanges: z
      .array(MatchRangeSchema)
      .meta({ description: 'The matched ranges in the snippet.' })
      .exactOptional(),
    snippet: z
      .string()
      .meta({
        description:
          'The snippet of the document. The snippet of the document. May contain escaped HTML character that should be unescaped prior to rendering.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Snippet of the search result, which summarizes the content of the resulting page.',
  })

export type Snippet = z.infer<typeof SnippetSchema>

type SearchResultType = {
  clusteredResults?: SearchResultType[]
  debugInfo?: z.infer<typeof ResultDebugInfoSchema>
  metadata?: z.infer<typeof MetadataSchema>
  snippet?: z.infer<typeof SnippetSchema>
  title?: string
  url?: string
}

export const SearchResultSchema: z.ZodType<SearchResultType> = z
  .object({
    clusteredResults: z
      .array(z.lazy(() => SearchResultSchema))
      .meta({
        description:
          'If source is clustered, provide list of clustered results. There will only be one level of clustered results. If current source is not enabled for clustering, this field will be empty.',
      })
      .exactOptional(),
    debugInfo: ResultDebugInfoSchema.meta({
      description: 'Debugging information about this search result.',
    }).exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'Metadata of the search result.',
    }).exactOptional(),
    snippet: SnippetSchema.meta({
      description: 'The concatenation of all snippets (summaries) available for this result.',
    }).exactOptional(),
    title: z.string().meta({ description: 'Title of the search result.' }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "The URL of the search result. The URL contains a Google redirect to the actual item. This URL is signed and shouldn't be changed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Results containing indexed information for a document.' })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SpellResultSchema = z.object({
  suggestedQuery: z
    .string()
    .meta({ description: 'The suggested spelling of the query.' })
    .exactOptional(),
})

export type SpellResult = z.infer<typeof SpellResultSchema>

export const StructuredResultSchema = z
  .object({
    person: PersonSchema.meta({ description: 'Representation of a person' }).exactOptional(),
  })
  .meta({ description: 'Structured results that are returned as part of search request.' })

export type StructuredResult = z.infer<typeof StructuredResultSchema>

export const SearchResponseSchema = z
  .object({
    debugInfo: ResponseDebugInfoSchema.meta({
      description: 'Debugging information about the response.',
    }).exactOptional(),
    errorInfo: ErrorInfoSchema.meta({
      description: 'Error information about the response.',
    }).exactOptional(),
    facetResults: z
      .array(FacetResultSchema)
      .meta({ description: 'Repeated facet results.' })
      .exactOptional(),
    hasMoreResults: z
      .boolean()
      .meta({ description: 'Whether there are more search results matching the query.' })
      .exactOptional(),
    queryInterpretation: QueryInterpretationSchema.meta({
      description:
        'Query interpretation result for user query. Empty if query interpretation is disabled.',
    }).exactOptional(),
    resultCountEstimate: z
      .string()
      .meta({ description: 'The estimated result count for this query.' })
      .exactOptional(),
    resultCountExact: z
      .string()
      .meta({ description: 'The exact result count for this query.' })
      .exactOptional(),
    resultCounts: ResultCountsSchema.meta({
      description: 'Expanded result count information.',
    }).exactOptional(),
    results: z
      .array(SearchResultSchema)
      .meta({ description: 'Results from a search query.' })
      .exactOptional(),
    spellResults: z
      .array(SpellResultSchema)
      .meta({ description: 'Suggested spelling for the query.' })
      .exactOptional(),
    structuredResults: z
      .array(StructuredResultSchema)
      .meta({
        description:
          'Structured results for the user query. These results are not counted against the page_size.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The search API response.' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const StartUploadItemRequestSchema = z
  .object({
    connectorName: z
      .string()
      .meta({
        description:
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
      })
      .exactOptional(),
    debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  })
  .meta({ description: 'Start upload file request.' })

export type StartUploadItemRequest = z.infer<typeof StartUploadItemRequestSchema>

export const SuggestRequestSchema = z
  .object({
    dataSourceRestrictions: z
      .array(DataSourceRestrictionSchema)
      .meta({
        description:
          'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
      })
      .exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description: 'Request options, such as the search application and user timezone.',
    }).exactOptional(),
  })
  .meta({ description: 'Request of suggest API.' })

export type SuggestRequest = z.infer<typeof SuggestRequestSchema>

export const SuggestResultSchema = z
  .object({
    peopleSuggestion: PeopleSuggestionSchema.meta({
      description:
        'This is present when the suggestion indicates a person. It contains more information about the person - like their email ID, name etc.',
    }).exactOptional(),
    querySuggestion: QuerySuggestionSchema.meta({
      description: 'This field will be present if the suggested query is a word/phrase completion.',
    }).exactOptional(),
    source: SourceSchema.meta({ description: 'The source of the suggestion.' }).exactOptional(),
    suggestedQuery: z
      .string()
      .meta({
        description:
          'The suggested query that will be used for search, when the user clicks on the suggestion',
      })
      .exactOptional(),
  })
  .meta({ description: 'One suggestion result.' })

export type SuggestResult = z.infer<typeof SuggestResultSchema>

export const SuggestResponseSchema = z
  .object({
    suggestResults: z
      .array(SuggestResultSchema)
      .meta({ description: 'List of suggestions.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of the suggest API.' })

export type SuggestResponse = z.infer<typeof SuggestResponseSchema>

export const UnreserveItemsRequestSchema = z.object({
  connectorName: z
    .string()
    .meta({
      description:
        'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
    })
    .exactOptional(),
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  queue: z
    .string()
    .meta({ description: 'The name of a queue to unreserve items from.' })
    .exactOptional(),
})

export type UnreserveItemsRequest = z.infer<typeof UnreserveItemsRequestSchema>

export const UpdateDataSourceRequestSchema = z.object({
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  source: DataSourceSchema.exactOptional(),
  updateMask: z
    .string()
    .meta({
      description:
        "Only applies to [`settings.datasources.patch`](https://developers.google.com/cloud-search/docs/reference/rest/v1/settings.datasources/patch). Update mask to control which fields to update. Example field paths: `name`, `displayName`. * If `update_mask` is non-empty, then only the fields specified in the `update_mask` are updated. * If you specify a field in the `update_mask`, but don't specify its value in the source, that field is cleared. * If the `update_mask` is not present or empty or has the value `*`, then all fields are updated.",
    })
    .exactOptional(),
})

export type UpdateDataSourceRequest = z.infer<typeof UpdateDataSourceRequestSchema>

export const UpdateSchemaRequestSchema = z.object({
  debugOptions: DebugOptionsSchema.meta({ description: 'Common debug options.' }).exactOptional(),
  schema: SchemaSchema.meta({ description: 'The new schema for the source.' }).exactOptional(),
  validateOnly: z
    .boolean()
    .meta({
      description:
        'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
    })
    .exactOptional(),
})

export type UpdateSchemaRequest = z.infer<typeof UpdateSchemaRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchItemsByViewUrlRequestSchema,
  response: SearchItemsByViewUrlResponseSchema,
})

export const postV1DebugNameCheckAccessHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  json: PrincipalSchema,
  response: CheckAccessResponseSchema,
})

export const getV1DebugParentItemsForunmappedidentityHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    groupResourceName: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    userResourceName: z.string().exactOptional(),
  }),
  response: ListItemNamesForUnmappedIdentityResponseSchema,
})

export const getV1DebugParentUnmappedidsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    resolutionStatusCode: z
      .enum([
        'CODE_UNSPECIFIED',
        'NOT_FOUND',
        'IDENTITY_SOURCE_NOT_FOUND',
        'IDENTITY_SOURCE_MISCONFIGURED',
        'TOO_MANY_MAPPINGS_FOUND',
        'INTERNAL_ERROR',
      ])
      .exactOptional(),
  }),
  response: ListUnmappedIdentitiesResponseSchema,
})

export const getV1IndexingNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    connectorName: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  response: ItemSchema,
})

export const deleteV1IndexingNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    connectorName: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    mode: z.enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']).exactOptional(),
    version: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1IndexingNameItemsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    brief: z.stringbool().exactOptional(),
    connectorName: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListItemsResponseSchema,
})

export const postV1IndexingNameItemsDeleteQueueItemsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DeleteQueueItemsRequestSchema,
  response: OperationSchema,
})

export const postV1IndexingNameItemsPollHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PollItemsRequestSchema,
  response: PollItemsResponseSchema,
})

export const postV1IndexingNameItemsUnreserveHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UnreserveItemsRequestSchema,
  response: OperationSchema,
})

export const getV1IndexingNameSchemaHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  response: SchemaSchema,
})

export const putV1IndexingNameSchemaHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpdateSchemaRequestSchema,
  response: OperationSchema,
})

export const deleteV1IndexingNameSchemaHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1IndexingNameIndexHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: IndexItemRequestSchema,
  response: OperationSchema,
})

export const postV1IndexingNamePushHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PushItemRequestSchema,
  response: ItemSchema,
})

export const postV1IndexingNameUploadHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartUploadItemRequestSchema,
  response: UploadItemRefSchema,
})

export const postV1MediaResourceNameHandler = defineHandler({
  param: z.object({ resourceName: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MediaSchema,
})

export const postV1QuerySearchHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const getV1QuerySourcesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
    'requestOptions.debugOptions.enableDebugging': z.stringbool().exactOptional(),
    'requestOptions.languageCode': z.string().exactOptional(),
    'requestOptions.searchApplicationId': z.string().exactOptional(),
    'requestOptions.timeZone': z.string().exactOptional(),
  }),
  response: ListQuerySourcesResponseSchema,
})

export const postV1QuerySuggestHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SuggestRequestSchema,
  response: SuggestResponseSchema,
})

export const getV1SettingsCustomerHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CustomerSettingsSchema,
})

export const patchV1SettingsCustomerHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: CustomerSettingsSchema,
  response: OperationSchema,
})

export const getV1SettingsDatasourcesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDataSourceResponseSchema,
})

export const postV1SettingsDatasourcesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DataSourceSchema,
  response: OperationSchema,
})

export const getV1SettingsSearchapplicationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSearchApplicationsResponseSchema,
})

export const postV1SettingsSearchapplicationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchApplicationSchema,
  response: OperationSchema,
})

export const getV1SettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  response: SearchApplicationSchema,
})

export const putV1SettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: SearchApplicationSchema,
  response: OperationSchema,
})

export const deleteV1SettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'debugOptions.enableDebugging': z.stringbool().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1SettingsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: SearchApplicationSchema,
  response: OperationSchema,
})

export const postV1SettingsNameResetHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResetSearchApplicationRequestSchema,
  response: OperationSchema,
})

export const getV1StatsIndexHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetCustomerIndexStatsResponseSchema,
})

export const getV1StatsIndexNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetDataSourceIndexStatsResponseSchema,
})

export const getV1StatsQueryHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetCustomerQueryStatsResponseSchema,
})

export const getV1StatsQueryNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetSearchApplicationQueryStatsResponseSchema,
})

export const getV1StatsSearchapplicationHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'endDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'endDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'endDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'startDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'startDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'startDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetCustomerSearchApplicationStatsResponseSchema,
})

export const getV1StatsSessionHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetCustomerSessionStatsResponseSchema,
})

export const getV1StatsSessionNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetSearchApplicationSessionStatsResponseSchema,
})

export const getV1StatsUserHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetCustomerUserStatsResponseSchema,
})

export const getV1StatsUserNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'fromDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'fromDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.day': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.month': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'toDate.year': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GetSearchApplicationUserStatsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1NameLroHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1InitializeCustomerHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InitializeCustomerRequestSchema,
  response: OperationSchema,
})
