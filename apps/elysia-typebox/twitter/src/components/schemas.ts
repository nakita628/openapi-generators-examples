import { t } from 'elysia'

export const AcceptChatMessageRequestResponseDataSchema = t.Object({
  accepted: t.Boolean({ description: 'Whether the message request was accepted.' }),
})

export const ResourceNotFoundProblemSchema = t.Object({
  detail: t.String(),
  parameter: t.Optional(t.String()),
  resource_id: t.Optional(t.String()),
  resource_type: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/resource-not-found'),
  value: t.Optional(t.String()),
})

export const InvalidRequestProblemSchema = t.Object({
  detail: t.String(),
  parameter: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/invalid-request'),
  value: t.Optional(t.String()),
})

export const NotAuthorizedForResourceProblemSchema = t.Object({
  detail: t.String(),
  parameter: t.Optional(t.String()),
  resource_id: t.Optional(t.String()),
  resource_type: t.String(),
  section: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/not-authorized-for-resource'),
  value: t.Optional(t.String()),
})

export const NotAuthorizedForFieldProblemSchema = t.Object({
  detail: t.String(),
  field: t.String(),
  parameter: t.Optional(t.String()),
  resource_id: t.Optional(t.String()),
  resource_type: t.Optional(t.String()),
  section: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/not-authorized-for-field'),
  value: t.Optional(t.String()),
})

export const FieldUnauthorizedProblemSchema = t.Object({
  detail: t.String(),
  field: t.String(),
  resource_type: t.Optional(t.String()),
  section: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/field-unauthorized'),
})

export const FieldHydrationFailureProblemSchema = t.Object({
  detail: t.String(),
  field: t.String(),
  resource_type: t.Optional(t.String()),
  section: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/field-hydration-failure'),
})

export const ResourceUnavailableProblemSchema = t.Object({
  detail: t.String(),
  resource_id: t.Optional(t.String()),
  resource_type: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/resource-unavailable'),
})

export const DisallowedResourceProblemSchema = t.Object({
  detail: t.String(),
  resource_id: t.Optional(t.String()),
  resource_type: t.Optional(t.String()),
  section: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/disallowed-resource'),
})

export const RecipientNotMessageableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/recipient-not-messageable'),
})

export const InternalErrorProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/internal-error'),
})

export const ChatPermissionsUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
})

export const EncryptionRequiredProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/encryption-required'),
})

export const MessageRequestNotSupportedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/message-request-not-supported'),
})

export const RecipientXchatSetupRequiredProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
})

export const UnencryptedSendNotAllowedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
})

export const XchatSetupRequiredProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/xchat-setup-required'),
})

export const DmBadAttachmentProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-attachment'),
})

export const DmBadCtaProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-cta'),
})

export const DmBadCustomProfileProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
})

export const DmBadMediaProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-media'),
})

export const DmBadQuickReplyProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
})

export const DmBadUrlProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-bad-url'),
})

export const DmConversationNameTooLongProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
})

export const DmConversationNotFoundProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-conversation-not-found'),
})

export const DmDuplicateProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-duplicate'),
})

export const DmInactiveDeviceProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-inactive-device'),
})

export const DmNotDeliveredProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-not-delivered'),
})

export const DmNotFoundProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-not-found'),
})

export const DmNotOwnerProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-not-owner'),
})

export const DmParticipantNotAddedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-participant-not-added'),
})

export const DmParticipantNotFoundProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-participant-not-found'),
})

export const DmParticipantRestrictedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-participant-restricted'),
})

export const DmParticipantUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-participant-unavailable'),
})

export const DmRateLimitedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-rate-limited'),
})

export const DmRecipientBlocksSenderProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
})

export const DmRecipientCannotReceiveProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
})

export const DmRecipientEncryptedUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
})

export const DmRecipientNotAcceptingProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
})

export const DmRecipientNotFoundProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-not-found'),
})

export const DmRecipientRestrictsGroupsProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
})

export const DmRecipientUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
})

export const DmRequestInProgressProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-request-in-progress'),
})

export const DmSafetyLimitedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-safety-limited'),
})

export const DmSafetyRejectedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-safety-rejected'),
})

export const DmSenderBlocksRecipientProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
})

export const DmSenderDeclinedDmsProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
})

export const DmSenderDmsClosedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
})

export const DmSenderEncryptedUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
})

export const DmSenderNotInConversationProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
})

export const DmSenderNotPermittedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
})

export const DmSenderNotVerifiedProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-not-verified'),
})

export const DmSenderPhoneRequiredProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-phone-required'),
})

export const DmSenderReadOnlyProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-read-only'),
})

export const DmSenderUnavailableProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-sender-unavailable'),
})

export const DmTextEmptyProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-text-empty'),
})

export const DmTextTooLongProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-text-too-long'),
})

export const DmTooFewParticipantsProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-too-few-participants'),
})

export const DmTooManyParticipantsProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-too-many-participants'),
})

export const DmUnsupportedMessageProblemSchema = t.Object({
  detail: t.String(),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.String(),
  type: t.Literal('https://api.x.com/2/problems/dm-unsupported-message'),
})

export const DuplicateRuleProblemSchema = t.Object({
  detail: t.Optional(t.String()),
  id: t.Optional(t.String()),
  title: t.String(),
  type: t.Literal('https://api.twitter.com/2/problems/duplicate-rules'),
  value: t.String(),
})

export const InvalidRuleProblemSchema = t.Object({
  detail: t.Optional(t.String()),
  details: t.Array(t.String()),
  title: t.String(),
  type: t.Literal('https://api.twitter.com/2/problems/invalid-rules'),
  value: t.Optional(t.String()),
})

export const ProblemSchema = t.Union([
  ResourceNotFoundProblemSchema,
  InvalidRequestProblemSchema,
  NotAuthorizedForResourceProblemSchema,
  NotAuthorizedForFieldProblemSchema,
  FieldUnauthorizedProblemSchema,
  FieldHydrationFailureProblemSchema,
  ResourceUnavailableProblemSchema,
  DisallowedResourceProblemSchema,
  RecipientNotMessageableProblemSchema,
  InternalErrorProblemSchema,
  ChatPermissionsUnavailableProblemSchema,
  EncryptionRequiredProblemSchema,
  MessageRequestNotSupportedProblemSchema,
  RecipientXchatSetupRequiredProblemSchema,
  UnencryptedSendNotAllowedProblemSchema,
  XchatSetupRequiredProblemSchema,
  DmBadAttachmentProblemSchema,
  DmBadCtaProblemSchema,
  DmBadCustomProfileProblemSchema,
  DmBadMediaProblemSchema,
  DmBadQuickReplyProblemSchema,
  DmBadUrlProblemSchema,
  DmConversationNameTooLongProblemSchema,
  DmConversationNotFoundProblemSchema,
  DmDuplicateProblemSchema,
  DmInactiveDeviceProblemSchema,
  DmNotDeliveredProblemSchema,
  DmNotFoundProblemSchema,
  DmNotOwnerProblemSchema,
  DmParticipantNotAddedProblemSchema,
  DmParticipantNotFoundProblemSchema,
  DmParticipantRestrictedProblemSchema,
  DmParticipantUnavailableProblemSchema,
  DmRateLimitedProblemSchema,
  DmRecipientBlocksSenderProblemSchema,
  DmRecipientCannotReceiveProblemSchema,
  DmRecipientEncryptedUnavailableProblemSchema,
  DmRecipientNotAcceptingProblemSchema,
  DmRecipientNotFoundProblemSchema,
  DmRecipientRestrictsGroupsProblemSchema,
  DmRecipientUnavailableProblemSchema,
  DmRequestInProgressProblemSchema,
  DmSafetyLimitedProblemSchema,
  DmSafetyRejectedProblemSchema,
  DmSenderBlocksRecipientProblemSchema,
  DmSenderDeclinedDmsProblemSchema,
  DmSenderDmsClosedProblemSchema,
  DmSenderEncryptedUnavailableProblemSchema,
  DmSenderNotInConversationProblemSchema,
  DmSenderNotPermittedProblemSchema,
  DmSenderNotVerifiedProblemSchema,
  DmSenderPhoneRequiredProblemSchema,
  DmSenderReadOnlyProblemSchema,
  DmSenderUnavailableProblemSchema,
  DmTextEmptyProblemSchema,
  DmTextTooLongProblemSchema,
  DmTooFewParticipantsProblemSchema,
  DmTooManyParticipantsProblemSchema,
  DmUnsupportedMessageProblemSchema,
  DuplicateRuleProblemSchema,
  InvalidRuleProblemSchema,
])

export const AcceptChatMessageRequestResponseSchema = t.Object({
  data: t.Optional(AcceptChatMessageRequestResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ActivityEventIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1146654567674912769',
  description: 'The unique identifier of an Activity event.',
})

export const KeywordSchema = t.String({
  minLength: 1,
  maxLength: 150,
  example: 'The President',
  description: 'A keyword to filter on.',
})

export const UserIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '2244994945',
  description: 'Unique identifier of a User',
})

export const ActivitySubscriptionFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        description: 'Optional direction filter for directional events.',
        default: undefined,
      }),
    ),
    keyword: t.Optional(KeywordSchema),
    qualifiers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: t.Optional(UserIdSchema),
  },
  { additionalProperties: false, description: 'An XAA subscription filter.' },
)

export const CallSchema = t.Object({
  conversation_id: t.Optional(
    t.String({ description: 'XChat conversation the call belongs to, if any.' }),
  ),
  created_at: t.Optional(t.String({ description: 'Creation time (RFC 3339).' })),
  host_id: t.Optional(t.String({ description: "X user id of the call's host." })),
  id: t.Optional(t.String({ description: 'Unique identifier of the call; also its join secret.' })),
  join_policy: t.Optional(
    t.String({
      description:
        "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
    }),
  ),
  join_url: t.Optional(t.String({ description: 'Link people open to join the call on X.' })),
  participant_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'People in the call right now.' }),
  ),
  title: t.Optional(t.String({ description: 'Title of the call.' })),
  viewer_may_join: t.Optional(
    t.Boolean({ description: 'Whether the authenticated user may join without asking the host.' }),
  ),
})

export const MediaNonPublicMetricsSchema = t.Object(
  {
    playback_0_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_100_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_25_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 25% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_50_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 50% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_75_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 75% of this video.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Nonpublic engagement metrics for the media at the time of the request.' },
)

export const MediaOrganicMetricsSchema = t.Object(
  {
    cta_url_click_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: "Number of clicks on the video's call-to-action URL.",
        }),
        t.Null(),
      ]),
    ),
    cta_watch_click_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of clicks on the video\'s "watch" call to action.',
        }),
        t.Null(),
      ]),
    ),
    playback_0_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_100_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_25_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 25% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_50_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 50% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_75_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 75% of this video.',
        }),
        t.Null(),
      ]),
    ),
    view_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of organic views of this video.',
        }),
        t.Null(),
      ]),
    ),
    watch_time_ms: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Total time this video has been watched, in milliseconds.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
  },
)

export const MediaPromotedMetricsSchema = t.Object(
  {
    playback_0_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_100_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_25_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 25% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_50_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 50% of this video.',
        }),
        t.Null(),
      ]),
    ),
    playback_75_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of users who watched at least 75% of this video.',
        }),
        t.Null(),
      ]),
    ),
    view_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description: 'Promoted nonpublic engagement metrics for the media at the time of the request.',
  },
)

export const MediaPublicMetricsSchema = t.Object(
  {
    view_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of times this video has been viewed.',
    }),
  },
  { description: 'Public engagement metrics for the media at the time of the request.' },
)

export const MediaRevenueSchema = t.Object(
  {
    amount_micros: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.',
    }),
    currency_code: t.String({
      description: 'ISO 4217 code of the currency `amount_micros` is denominated in.',
    }),
  },
  {
    description:
      'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
  },
)

export const MediaVariantsSchema = t.Array(
  t.Object(
    {
      bit_rate: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The bit rate of this variant, in bits per second. Absent for playlist variants.',
          }),
          t.Null(),
        ]),
      ),
      content_type: t.Optional(
        t.Union([
          t.String({
            description:
              'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
          }),
          t.Null(),
        ]),
      ),
      url: t.Optional(
        t.Union([t.String({ description: 'The URL to this media variant.' }), t.Null()]),
      ),
    },
    { description: 'A single playback or display variant of a media object.' },
  ),
  {
    description:
      'Each media object may have multiple display or playback variants, with different resolutions or formats.',
  },
)

export const MediaSchema = t.Object({
  alt_text: t.Optional(t.String()),
  duration_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  media_key: t.Optional(t.String()),
  non_public_metrics: t.Optional(MediaNonPublicMetricsSchema),
  organic_metrics: t.Optional(MediaOrganicMetricsSchema),
  preview_image_url: t.Optional(t.String()),
  promoted_metrics: t.Optional(MediaPromotedMetricsSchema),
  public_metrics: t.Optional(MediaPublicMetricsSchema),
  revenue: t.Optional(MediaRevenueSchema),
  type: t.Optional(t.String()),
  url: t.Optional(t.String()),
  variants: t.Optional(MediaVariantsSchema),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PlaceContainedWithinSchema = t.Array(t.String(), {
  description: 'A list of unique identifiers of the Places that contain this place.',
})

export const PlaceGeoSchema = t.Object(
  {
    bbox: t.Array(t.Number({ format: 'double' }), {
      minItems: 4,
      maxItems: 4,
      description:
        'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
    }),
    properties: t.Object({}, { description: 'Additional GeoJSON feature properties.' }),
    type: t.Literal('Feature'),
  },
  { description: 'The geographic location of this place, expressed as a GeoJSON Feature.' },
)

export const PlaceSchema = t.Object({
  contained_within: t.Optional(PlaceContainedWithinSchema),
  country: t.Optional(t.String()),
  country_code: t.Optional(t.String()),
  full_name: t.Optional(t.String()),
  geo: t.Optional(PlaceGeoSchema),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  place_type: t.Optional(t.String()),
})

export const PollOptionsSchema = t.Array(
  t.Object(
    {
      label: t.String({ description: 'The text label of this poll option.' }),
      position: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The 1-based position of this option within the poll.',
      }),
      votes: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of votes this option has received.',
      }),
    },
    { description: 'A single option (choice) available in a poll.' },
  ),
  { description: 'The list of options (choices) available in this poll.' },
)

export const PollSchema = t.Object({
  duration_minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end_datetime: t.Optional(t.String()),
  id: t.Optional(t.String()),
  options: t.Optional(PollOptionsSchema),
  voting_status: t.Optional(t.String()),
})

export const PostAttachmentsSchema = t.Object(
  {
    media_keys: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Media keys of media attached to this Post.' }),
        t.Null(),
      ]),
    ),
    media_source_tweet_id: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'IDs of the source Posts the attached media originated from.',
        }),
        t.Null(),
      ]),
    ),
    poll_ids: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'IDs of polls attached to this Post.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Specifies the type of attachments (if any) present in this Post.' },
)

export const PostContextAnnotationsSchema = t.Array(
  t.Object(
    {
      domain: t.Object(
        {
          description: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
        },
        { description: 'A domain or entity referenced by a context annotation.' },
      ),
      entity: t.Object(
        {
          description: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
        },
        { description: 'A domain or entity referenced by a context annotation.' },
      ),
    },
    { description: 'A single inferred annotation about the Post (domain and entity context).' },
  ),
  { description: 'Annotations inferred about the Post (domain and entity context).' },
)

export const PostDisplayTextRangeSchema = t.Array(
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  {
    minItems: 2,
    maxItems: 2,
    description:
      'The inclusive start and exclusive end indices of the displayable content of the Post.',
  },
)

export const PostEditControlsSchema = t.Object(
  {
    editable_until: t.Optional(
      t.Union([
        t.String({ description: 'The time until which this Post can be edited.' }),
        t.Null(),
      ]),
    ),
    edits_remaining: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of edits still allowed for this Post.',
        }),
        t.Null(),
      ]),
    ),
    is_edit_eligible: t.Optional(
      t.Union([
        t.Boolean({ description: 'Indicates whether this Post is eligible to be edited.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Indicates how much longer (if at all) this Post can be edited.' },
)

export const PostEntitiesSchema = t.Object(
  {
    cashtags: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'End index in the text (exclusive).',
              }),
              start: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Start index in the text (inclusive).',
              }),
              tag: t.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    hashtags: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'End index in the text (exclusive).',
              }),
              start: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Start index in the text (inclusive).',
              }),
              tag: t.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    mentions: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              id: t.Optional(t.Union([t.String(), t.Null()])),
              start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              username: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { description: 'A user mention entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    urls: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              description: t.Optional(
                t.Union([
                  t.String({ description: 'Description of the linked page, when available.' }),
                  t.Null(),
                ]),
              ),
              display_url: t.Optional(
                t.Union([
                  t.String({ description: 'The URL as displayed in the Post text.' }),
                  t.Null(),
                ]),
              ),
              end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              expanded_url: t.Optional(
                t.Union([t.String({ description: 'The fully resolved URL.' }), t.Null()]),
              ),
              images: t.Optional(
                t.Union([
                  t.Array(
                    t.Object(
                      {
                        height: t.Optional(
                          t.Union([
                            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                            t.Null(),
                          ]),
                        ),
                        url: t.Optional(t.Union([t.String(), t.Null()])),
                        width: t.Optional(
                          t.Union([
                            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                            t.Null(),
                          ]),
                        ),
                      },
                      { description: 'A preview image for a linked page.' },
                    ),
                  ),
                  t.Null(),
                ]),
              ),
              media_key: t.Optional(t.Union([t.String(), t.Null()])),
              start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              status: t.Optional(
                t.Union([
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'HTTP status from resolving the URL.',
                  }),
                  t.Null(),
                ]),
              ),
              title: t.Optional(
                t.Union([
                  t.String({ description: 'Title of the linked page, when available.' }),
                  t.Null(),
                ]),
              ),
              unwound_url: t.Optional(
                t.Union([
                  t.String({ description: 'The final destination after following redirects.' }),
                  t.Null(),
                ]),
              ),
              url: t.Optional(
                t.Union([t.String({ description: 'The t.co shortened URL.' }), t.Null()]),
              ),
            },
            { description: 'A URL entity found in the Post text, enriched with link metadata.' },
          ),
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'A list of metadata entities (hashtags, mentions, URLs) found in the Post text.' },
)

export const PostGeoSchema = t.Object(
  {
    coordinates: t.Optional(
      t.Union([
        t.Object(
          {
            coordinates: t.Array(t.Number({ format: 'double' }), {
              minItems: 2,
              maxItems: 2,
              description: '[longitude, latitude].',
            }),
            type: t.Literal('Point', { description: 'The GeoJSON geometry type.' }),
          },
          { description: 'A GeoJSON Point geometry.' },
        ),
        t.Null(),
      ]),
    ),
    place_id: t.Optional(
      t.Union([t.String({ description: 'The unique identifier of the tagged place.' }), t.Null()]),
    ),
  },
  { description: 'The location tagged on the Post, if the user provided one.' },
)

export const PostMatchedMediaNotesSchema = t.Array(
  t.Object(
    {
      match_status: t.Optional(
        t.Union([t.String({ description: 'The status of the media note match.' }), t.Null()]),
      ),
      note_id: t.Optional(
        t.Union([t.String({ description: "The matched note's unique identifier." }), t.Null()]),
      ),
    },
    { description: 'A Community-Notes media match for this Post.' },
  ),
  { description: 'Community-Notes media matches for this Post.' },
)

export const PostMediaMetadataSchema = t.Array(
  t.Object(
    {
      alt_text: t.Optional(
        t.Union([
          t.String({ description: 'Alternative text describing the media for accessibility.' }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([t.String({ description: 'Description of the media.' }), t.Null()]),
      ),
      media_key: t.Optional(
        t.Union([t.String({ description: 'The unique identifier of the media.' }), t.Null()]),
      ),
      title: t.Optional(t.Union([t.String({ description: 'Title of the media.' }), t.Null()])),
    },
    { description: 'Metadata for one media item attached to this Post.' },
  ),
  { description: 'Metadata for media attached to this Post.' },
)

export const PostNotePostSchema = t.Object(
  {
    entities: t.Optional(
      t.Union([
        t.Object(
          {
            cashtags: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'End index in the text (exclusive).',
                      }),
                      start: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'Start index in the text (inclusive).',
                      }),
                      tag: t.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            hashtags: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'End index in the text (exclusive).',
                      }),
                      start: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'Start index in the text (inclusive).',
                      }),
                      tag: t.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            mentions: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      id: t.Optional(t.Union([t.String(), t.Null()])),
                      start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      username: t.Optional(t.Union([t.String(), t.Null()])),
                    },
                    { description: 'A user mention entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            urls: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      display_url: t.Optional(t.Union([t.String(), t.Null()])),
                      end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      expanded_url: t.Optional(t.Union([t.String(), t.Null()])),
                      start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      url: t.Optional(t.Union([t.String(), t.Null()])),
                    },
                    { description: 'A URL entity found in note Post text.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
          },
        ),
        t.Null(),
      ]),
    ),
    text: t.String({ description: 'The full note text of the Post.' }),
  },
  { description: 'The full content of the Post, including text beyond 280 characters.' },
)

export const PostNoteRequestSuggestionsSchema = t.Array(
  t.Object(
    {
      source_link: t.Optional(
        t.Union([
          t.String({ description: 'A suggested source link supporting the note request.' }),
          t.Null(),
        ]),
      ),
      suggestion: t.Optional(
        t.Union([t.String({ description: 'The text of the note request suggestion.' }), t.Null()]),
      ),
      suggestion_id: t.Optional(
        t.Union([
          t.String({ description: 'The unique identifier of the note request suggestion.' }),
          t.Null(),
        ]),
      ),
    },
    { description: 'A Community-Notes request suggestion for this Post.' },
  ),
  { description: 'Community-Notes request suggestions for this Post.' },
)

export const PostPublicMetricsSchema = t.Object(
  {
    bookmark_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of times this Post has been bookmarked.',
    }),
    impression_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of times this Post has been viewed.',
    }),
    like_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of likes on this Post.',
    }),
    quote_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of quote Posts of this Post.',
    }),
    reply_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of replies to this Post.',
    }),
    repost_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of times this Post has been reposted.',
    }),
  },
  { description: 'Engagement metrics for the Post at the time of the request.' },
)

export const PostReferencedPostsSchema = t.Array(
  t.Object(
    {
      id: t.String({ description: 'Unique identifier of the referenced Post.' }),
      type: t.UnionEnum(['retweeted', 'quoted', 'replied_to'], {
        description: 'The kind of Post-to-Post reference.',
        default: undefined,
      }),
    },
    { description: 'A reference from this Post to another Post (repost, quote, or reply).' },
  ),
  {
    description:
      "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
  },
)

export const PostScopesSchema = t.Object(
  {
    followers: t.Boolean({
      description:
        "Indicates whether visibility of this Post is limited to the author's followers.",
    }),
  },
  { description: 'The scopes for this Post.' },
)

export const PostSuggestedSourceLinksSchema = t.Array(t.String(), {
  description: 'URLs suggested as sources for this Post.',
})

export const PostSuggestedSourceLinksWithCountsSchema = t.Array(
  t.Object(
    {
      count: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Number of times this source link was suggested.',
          }),
          t.Null(),
        ]),
      ),
      url: t.Optional(t.Union([t.String({ description: 'The suggested source URL.' }), t.Null()])),
    },
    {
      description:
        'A suggested source URL for this Post with the number of times it was suggested.',
    },
  ),
  {
    description:
      'Suggested source URLs for this Post, each with the number of times it was suggested.',
  },
)

export const PostWithheldSchema = t.Object(
  {
    copyright: t.Boolean({
      description: 'Indicates whether this content is withheld due to a copyright claim.',
    }),
    country_codes: t.Array(t.String(), {
      description: 'Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.',
    }),
    scope: t.Optional(
      t.Union([
        t.UnionEnum(['post', 'user'], {
          description: 'Whether the withholding applies to a Post or a User.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Withholding details for withheld content.' },
)

export const PostSchema = t.Object({
  article: t.Optional(t.Object({})),
  article_title: t.Optional(
    t.Object(
      {},
      { description: 'Metadata about the long-form Article attached to this Post, if any.' },
    ),
  ),
  attachments: t.Optional(PostAttachmentsSchema),
  author_id: t.Optional(t.String({ description: 'Unique identifier of the author of this Post.' })),
  card_uri: t.Optional(t.String()),
  community_id: t.Optional(
    t.String({
      description: 'The unique identifier of the Community this Post belongs to, if any.',
    }),
  ),
  context_annotations: t.Optional(PostContextAnnotationsSchema),
  conversation_id: t.Optional(
    t.String({
      description: "The ID of the conversation this Post belongs to (matches the root Post's ID).",
    }),
  ),
  created_at: t.Optional(t.Date({ description: 'Creation time of the Post.' })),
  display_text_range: t.Optional(PostDisplayTextRangeSchema),
  edit_controls: t.Optional(PostEditControlsSchema),
  edit_history_post_ids: t.Optional(
    t.Array(t.String(), { description: "A list of Post IDs in this Post's edit history chain." }),
  ),
  entities: t.Optional(PostEntitiesSchema),
  geo: t.Optional(PostGeoSchema),
  id: t.Optional(t.String({ description: 'Unique identifier of this Post.' })),
  in_reply_to_user_id: t.Optional(
    t.String({ description: 'Unique identifier of the User this Post is replying to.' }),
  ),
  lang: t.Optional(
    t.String({
      description: 'Language of the Post, if detected by X. Returned as a BCP47 language tag.',
    }),
  ),
  matched_media_notes: t.Optional(PostMatchedMediaNotesSchema),
  media_metadata: t.Optional(PostMediaMetadataSchema),
  non_public_metrics: t.Optional(
    t.Object(
      {},
      { description: 'Nonpublic engagement metrics for the Post at the time of the request.' },
    ),
  ),
  note_post: t.Optional(PostNotePostSchema),
  note_request_suggestions: t.Optional(PostNoteRequestSuggestionsSchema),
  organic_metrics: t.Optional(
    t.Object(
      {},
      {
        description:
          'Organic nonpublic engagement metrics for the Post at the time of the request.',
      },
    ),
  ),
  paid_partnership: t.Optional(
    t.Boolean({
      description:
        'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
    }),
  ),
  possibly_sensitive: t.Optional(
    t.Boolean({
      description:
        'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
    }),
  ),
  promoted_metrics: t.Optional(
    t.Object(
      {},
      {
        description:
          'Promoted nonpublic engagement metrics for the Post at the time of the request.',
      },
    ),
  ),
  public_metrics: t.Optional(PostPublicMetricsSchema),
  referenced_posts: t.Optional(PostReferencedPostsSchema),
  reply_settings: t.Optional(t.String({ description: 'Shows who can reply to this Post.' })),
  scopes: t.Optional(PostScopesSchema),
  source: t.Optional(
    t.String({ description: 'The name of the app the user posted from. This is deprecated.' }),
  ),
  suggested_source_links: t.Optional(PostSuggestedSourceLinksSchema),
  suggested_source_links_with_counts: t.Optional(PostSuggestedSourceLinksWithCountsSchema),
  text: t.Optional(t.String({ description: 'The content of the Post.' })),
  username: t.Optional(t.String()),
  withheld: t.Optional(PostWithheldSchema),
})

export const TopicSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const UserAffiliationSchema = t.Object(
  {
    badge_url: t.Optional(
      t.Union([
        t.String({
          description: "URL of the affiliation badge image shown on the User's profile.",
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the affiliation.' }), t.Null()]),
    ),
    url: t.Optional(
      t.Union([t.String({ description: 'URL associated with the affiliation.' }), t.Null()]),
    ),
    user_id: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'A list of unique identifiers of the accounts this User is affiliated with.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: "Metadata about a user's affiliation." },
)

export const UserConnectionStatusSchema = t.Array(
  t.UnionEnum(
    [
      'blocking',
      'follow_request_received',
      'follow_request_sent',
      'followed_by',
      'following',
      'muting',
    ],
    {
      description: 'A connection between the authenticated User and this User.',
      default: undefined,
    },
  ),
  { description: 'Returns detailed information about the relationship between two users.' },
)

export const UserEntitiesSchema = t.Object(
  {
    description: t.Optional(
      t.Union([
        t.Object(
          {
            cashtags: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'End index in the text (exclusive).',
                      }),
                      start: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'Start index in the text (inclusive).',
                      }),
                      tag: t.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            hashtags: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'End index in the text (exclusive).',
                      }),
                      start: t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description: 'Start index in the text (inclusive).',
                      }),
                      tag: t.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            mentions: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      id: t.Optional(t.Union([t.String(), t.Null()])),
                      start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      username: t.String(),
                    },
                    { description: 'A user mention entity.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
            urls: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      description: t.Optional(
                        t.Union([
                          t.String({
                            description: 'Description of the linked page, when available.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      display_url: t.Optional(
                        t.Union([
                          t.String({ description: 'The URL as displayed in the Post text.' }),
                          t.Null(),
                        ]),
                      ),
                      end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      expanded_url: t.Optional(
                        t.Union([t.String({ description: 'The fully resolved URL.' }), t.Null()]),
                      ),
                      images: t.Optional(
                        t.Union([
                          t.Array(
                            t.Object(
                              {
                                height: t.Optional(
                                  t.Union([
                                    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                    t.Null(),
                                  ]),
                                ),
                                url: t.Optional(t.Union([t.String(), t.Null()])),
                                width: t.Optional(
                                  t.Union([
                                    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                    t.Null(),
                                  ]),
                                ),
                              },
                              { description: 'A preview image for a linked page.' },
                            ),
                          ),
                          t.Null(),
                        ]),
                      ),
                      media_key: t.Optional(t.Union([t.String(), t.Null()])),
                      start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      status: t.Optional(
                        t.Union([
                          t.Integer({
                            format: 'int64',
                            maximum: 9007199254740991,
                            description: 'HTTP status from resolving the URL.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      title: t.Optional(
                        t.Union([
                          t.String({ description: 'Title of the linked page, when available.' }),
                          t.Null(),
                        ]),
                      ),
                      unwound_url: t.Optional(
                        t.Union([
                          t.String({
                            description: 'The final destination after following redirects.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      url: t.String({ description: 'The t.co shortened URL.' }),
                    },
                    { description: 'A URL entity found in profile text.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
          },
          { description: "Entities found in the User's bio." },
        ),
        t.Null(),
      ]),
    ),
    url: t.Optional(
      t.Union([
        t.Object(
          {
            urls: t.Optional(
              t.Union([
                t.Array(
                  t.Object(
                    {
                      description: t.Optional(
                        t.Union([
                          t.String({
                            description: 'Description of the linked page, when available.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      display_url: t.Optional(
                        t.Union([
                          t.String({ description: 'The URL as displayed in the Post text.' }),
                          t.Null(),
                        ]),
                      ),
                      end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      expanded_url: t.Optional(
                        t.Union([t.String({ description: 'The fully resolved URL.' }), t.Null()]),
                      ),
                      images: t.Optional(
                        t.Union([
                          t.Array(
                            t.Object(
                              {
                                height: t.Optional(
                                  t.Union([
                                    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                    t.Null(),
                                  ]),
                                ),
                                url: t.Optional(t.Union([t.String(), t.Null()])),
                                width: t.Optional(
                                  t.Union([
                                    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                    t.Null(),
                                  ]),
                                ),
                              },
                              { description: 'A preview image for a linked page.' },
                            ),
                          ),
                          t.Null(),
                        ]),
                      ),
                      media_key: t.Optional(t.Union([t.String(), t.Null()])),
                      start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                      status: t.Optional(
                        t.Union([
                          t.Integer({
                            format: 'int64',
                            maximum: 9007199254740991,
                            description: 'HTTP status from resolving the URL.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      title: t.Optional(
                        t.Union([
                          t.String({ description: 'Title of the linked page, when available.' }),
                          t.Null(),
                        ]),
                      ),
                      unwound_url: t.Optional(
                        t.Union([
                          t.String({
                            description: 'The final destination after following redirects.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      url: t.String({ description: 'The t.co shortened URL.' }),
                    },
                    { description: 'A URL entity found in profile text.' },
                  ),
                ),
                t.Null(),
              ]),
            ),
          },
          { description: "Entities for the User's profile website URL." },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: "A list of metadata found in the User's profile description." },
)

export const UserPublicMetricsSchema = t.Object(
  {
    followers_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of Users who follow this User.',
    }),
    following_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of Users this User follows.',
    }),
    like_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of Posts this User has liked.',
        }),
        t.Null(),
      ]),
    ),
    listed_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of Lists that include this User.',
    }),
    media_count: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Number of media items posted by this User.',
        }),
        t.Null(),
      ]),
    ),
    post_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of Posts (including Reposts) created by this User.',
    }),
  },
  { description: 'A list of metrics for this User.' },
)

export const UserSubscriptionSchema = t.Object(
  { subscribes_to_you: t.Boolean({ description: 'Indicates if this User subscribes to you.' }) },
  { description: 'The subscription relationship between this User and you.' },
)

export const UserWithheldSchema = t.Object(
  {
    country_codes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
        }),
        t.Null(),
      ]),
    ),
    scope: t.Optional(
      t.Union([
        t.Literal('user', {
          description:
            'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Withholding details for withheld content.' },
)

export const UserSchema = t.Object({
  active_follower_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
    }),
  ),
  affiliation: t.Optional(UserAffiliationSchema),
  confirmed_email: t.Optional(t.String()),
  connection_status: t.Optional(UserConnectionStatusSchema),
  created_at: t.Optional(t.Date({ description: 'Creation time of this User.' })),
  description: t.Optional(
    t.String({
      description:
        "The text of this User's profile description (also known as bio), if the User provided one.",
    }),
  ),
  entities: t.Optional(UserEntitiesSchema),
  id: t.Optional(t.String({ description: 'Unique identifier of this User.' })),
  is_identity_verified: t.Optional(
    t.Boolean({ description: 'Indicates if this User has completed identity verification.' }),
  ),
  location: t.Optional(
    t.String({
      description:
        "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
    }),
  ),
  most_recent_post_id: t.Optional(
    t.String({ description: "Unique identifier of this User's most recent Post." }),
  ),
  name: t.Optional(
    t.String({ description: 'The friendly name of this User, as shown on their profile.' }),
  ),
  org_only: t.Optional(
    t.Boolean({
      description:
        "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
    }),
  ),
  parody: t.Optional(t.Boolean({ description: 'Indicates if this User is a parody account.' })),
  pinned_post_id: t.Optional(
    t.String({ description: "Unique identifier of this User's pinned Post." }),
  ),
  profile_banner_url: t.Optional(
    t.String({ description: 'The URL to the profile banner for this User.' }),
  ),
  profile_image_url: t.Optional(
    t.String({ description: 'The URL to the profile image for this User.' }),
  ),
  protected: t.Optional(
    t.Boolean({
      description:
        "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
    }),
  ),
  public_metrics: t.Optional(UserPublicMetricsSchema),
  receives_your_chat: t.Optional(
    t.String({
      description:
        "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
    }),
  ),
  receives_your_dm: t.Optional(
    t.Boolean({
      description:
        "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
    }),
  ),
  subscriber_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of Premium subscribers of this User.',
    }),
  ),
  subscribes_to_you: t.Optional(
    t.Boolean({ description: 'Indicates if this User subscribes to you.' }),
  ),
  subscription: t.Optional(UserSubscriptionSchema),
  subscription_type: t.Optional(
    t.String({
      description:
        'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
    }),
  ),
  url: t.Optional(t.String({ description: "The URL specified in the User's profile." })),
  username: t.Optional(t.String({ description: 'The X handle (screen name) of this User.' })),
  verified: t.Optional(t.Boolean({ description: 'Indicates if this User is a verified X User.' })),
  verified_followers_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of verified followers of this User.',
    }),
  ),
  verified_type: t.Optional(
    t.String({
      description:
        'The X Blue verified type of the user, e.g.: blue, government, business or none.',
    }),
  ),
  withheld: t.Optional(UserWithheldSchema),
})

export const ExpansionsSchema = t.Object({
  calls: t.Optional(t.Array(CallSchema)),
  media: t.Optional(t.Array(MediaSchema)),
  places: t.Optional(t.Array(PlaceSchema)),
  polls: t.Optional(t.Array(PollSchema)),
  posts: t.Optional(t.Array(PostSchema)),
  topics: t.Optional(t.Array(TopicSchema)),
  users: t.Optional(t.Array(UserSchema)),
})

export const ProfileUpdateActivityResponsePayloadSchema = t.Object(
  { after: t.Optional(t.String()), before: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const NewsActivityResponsePayloadSchema = t.Object(
  {
    category: t.Optional(t.String()),
    headline: t.Optional(t.String()),
    hook: t.Optional(t.String()),
    summary: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const TrendActivityLocationSchema = t.Object(
  {
    country: t.Optional(t.String()),
    country_code: t.Optional(t.String()),
    name: t.String(),
    parent_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    place_type: t.Optional(t.UnionEnum(['town', 'country', 'supername'], { default: undefined })),
    woeid: t.Integer({ maximum: 9007199254740991 }),
  },
  { additionalProperties: false, description: 'The location where the trend surfaced.' },
)

export const TrendActivityResponsePayloadSchema = t.Object(
  {
    location: TrendActivityLocationSchema,
    trend_name: t.String(),
    tweet_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { additionalProperties: false, description: 'A newly surfaced trend in a WOEID location.' },
)

export const FollowActivityResponsePayloadSchema = t.Object(
  { source: t.Optional(UserSchema), target: t.Optional(UserSchema) },
  { additionalProperties: false },
)

export const PostIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1346889436626259968',
  description: 'Unique identifier of a Post',
})

export const PostDeleteActivityResponsePayloadSchema = t.Object(
  { author_id: UserIdSchema, id: PostIdSchema },
  { additionalProperties: false, description: 'The identity of a deleted Post.' },
)

export const LikeIdSchema = t.String({
  pattern: '^[A-Za-z0-9_]{1,40}$',
  example: '8ba4f34e6235d905a46bac021d98e923',
  description: 'The unique identifier of this Like.',
})

export const LikeWithPostAuthorSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2021-01-06T18:40:40.000Z', description: 'Creation time of the Tweet.' }),
    ),
    id: t.Optional(LikeIdSchema),
    liked_tweet_id: t.Optional(PostIdSchema),
    timestamp_ms: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Timestamp in milliseconds of creation.',
      }),
    ),
    tweet_author_id: t.Optional(UserIdSchema),
  },
  { description: 'A Like event, with the tweet author user and the tweet being liked' },
)

export const ActivityStreamingResponsePayloadSchema = t.Union([
  ProfileUpdateActivityResponsePayloadSchema,
  NewsActivityResponsePayloadSchema,
  TrendActivityResponsePayloadSchema,
  FollowActivityResponsePayloadSchema,
  PostSchema,
  PostDeleteActivityResponsePayloadSchema,
  LikeWithPostAuthorSchema,
])

export const ActivityStreamResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        created_at: t.Optional(
          t.Date({
            example: '2026-10-06T22:20:14.123Z',
            description: 'The time the activity occurred, not when it was delivered.',
          }),
        ),
        event_type: t.Optional(t.String()),
        event_uuid: t.Optional(ActivityEventIdSchema),
        filter: t.Optional(ActivitySubscriptionFilterSchema),
        includes: t.Optional(ExpansionsSchema),
        payload: t.Optional(ActivityStreamingResponsePayloadSchema),
        tag: t.Optional(t.String()),
      }),
    ),
    errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  },
  {
    description: 'An activity event or error that can be returned by the x activity streaming API.',
  },
)

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const AddChatGroupAdminsActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const AddChatGroupAdminsRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(AddChatGroupAdminsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of member user IDs to make admins.',
    }),
  },
  { additionalProperties: false },
)

export const AddChatGroupAdminsResponseDataSchema = t.Object({
  added: t.Boolean({ description: 'Whether the admins were added.' }),
})

export const AddChatGroupAdminsResponseSchema = t.Object({
  data: t.Optional(AddChatGroupAdminsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const AddChatGroupMembersActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: AddChatGroupMembersActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const AddChatGroupMembersConversationParticipantKeysSchema = t.Object({
  encrypted_conversation_key: t.String({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: t.String({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: t.String({ description: 'Participant user ID.' }),
})

export const AddChatGroupMembersRequestSchema = t.Object({
  action_signatures: t.Optional(
    t.Array(AddChatGroupMembersActionSignaturesSchema, {
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  conversation_key_version: t.Optional(
    t.String({ description: 'Version of the new rotated conversation key.' }),
  ),
  conversation_participant_keys: t.Optional(
    t.Array(AddChatGroupMembersConversationParticipantKeysSchema, {
      description: 'Encrypted conversation keys for each participant.',
    }),
  ),
  encrypted_avatar_url: t.Optional(
    t.String({ description: 'Re-encrypted group avatar URL with new conversation key.' }),
  ),
  encrypted_title: t.Optional(
    t.String({ description: 'Re-encrypted group title with new conversation key.' }),
  ),
  user_ids: t.Array(t.String(), {
    description: 'List of user IDs to add to the group conversation.',
  }),
})

export const AddChatGroupMembersResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddChatModeratorRequestSchema = t.Object(
  {
    user_id: t.String({
      pattern: '^[1-9][0-9]{0,18}$',
      description: 'The user to appoint as a moderator.',
    }),
  },
  { additionalProperties: false },
)

export const AddChatModeratorResponseDataSchema = t.Object({
  moderator_user_ids: t.Array(t.String(), {
    description: 'The user IDs currently appointed as chat moderators.',
  }),
})

export const AddChatModeratorResponseSchema = t.Object({
  data: t.Optional(AddChatModeratorResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const AddConversationKeysActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: AddConversationKeysActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const AddConversationKeysConversationParticipantKeysSchema = t.Object({
  encrypted_conversation_key: t.String({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: t.String({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: t.String({ description: 'Participant user ID.' }),
})

export const AddConversationKeysRequestSchema = t.Object({
  action_signatures: t.Optional(
    t.Array(AddConversationKeysActionSignaturesSchema, {
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  base64_encoded_key_rotation: t.Optional(
    t.String({
      description: 'Base64-encoded key rotation payload for ratchet tree key management.',
    }),
  ),
  conversation_key_version: t.String({
    description:
      'Version of the conversation encryption key (typically a timestamp in milliseconds).',
  }),
  conversation_participant_keys: t.Array(AddConversationKeysConversationParticipantKeysSchema, {
    description: 'Encrypted conversation keys for each participant.',
  }),
})

export const AddConversationKeysResponseDataSchema = t.Object({
  conversation_id: t.Optional(t.String({ description: 'Canonical ID of the conversation.' })),
  sequence_id: t.Optional(t.String({ description: 'Sequence ID of the key change.' })),
})

export const AddConversationKeysResponseSchema = t.Object({
  data: t.Optional(AddConversationKeysResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddListsMemberRequestSchema = t.Object(
  { user_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const AddListsMemberResponseDataSchema = t.Object({
  is_member: t.Boolean({ description: 'Indicates whether the user is a member of the List.' }),
})

export const AddListsMemberResponseSchema = t.Object({
  data: t.Optional(AddListsMemberResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddMediaToLibraryMonetizationSchema = t.Object(
  {
    allowed_countries: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z]{2}$' }), {
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: t.Optional(
      t.Array(t.String(), {
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: t.Optional(
      t.String({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        maxItems: 2,
        description:
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddMediaToLibraryRequestSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 200,
      description: 'Description shown with the video in the player card.',
    }),
  ),
  label: t.Optional(t.String({ description: 'Label of the item in the library.' })),
  media_key: t.String({
    pattern: '^[0-9]+_[0-9]+$',
    description: 'The media key of the uploaded image, GIF or video to add.',
  }),
  monetization: t.Optional(AddMediaToLibraryMonetizationSchema),
  name: t.Optional(t.String({ description: 'Name of the item in the library.' })),
  title: t.Optional(
    t.String({ maxLength: 70, description: 'Title shown with the video in the player card.' }),
  ),
})

export const AddMediaToLibraryResponseDataSchema = t.Object({
  media_key: t.String({ description: 'The media key of the library item.' }),
})

export const AddMediaToLibraryResponseSchema = t.Object({
  data: t.Optional(AddMediaToLibraryResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddPostToAmplifyProgramsRequestSchema = t.Object({
  blocked_advertiser_ids: t.Optional(
    t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      description: 'Advertiser account ids whose pre-rolls may not run on this post.',
    }),
  ),
  post_id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: 'The post to publish. It must belong to the user.',
  }),
  program_ids: t.Array(t.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }), {
    minItems: 1,
    description: 'The programs to publish the post into.',
  }),
  promotion_ends_at: t.Optional(
    t.String({ description: 'When promotion of the post ends (ISO 8601).' }),
  ),
})

export const AddPostToAmplifyProgramsResponseDataSchema = t.Object({
  added: t.Boolean({ description: 'Whether the post was published into the programs.' }),
})

export const AddPostToAmplifyProgramsResponseSchema = t.Object({
  data: t.Optional(AddPostToAmplifyProgramsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AddUserPublicKeyPublicKeySchema = t.Object({
  identity_public_key_signature: t.Optional(
    t.String({ description: 'Signature over the identity public key.' }),
  ),
  public_key: t.Optional(t.String({ description: 'Identity public key (base64 encoded).' })),
  public_key_fingerprint: t.Optional(
    t.String({ description: 'Fingerprint of the identity public key.' }),
  ),
  registration_method: t.Optional(
    t.String({ description: 'Registration method for the public key.' }),
  ),
  signing_public_key: t.Optional(t.String({ description: 'Signing public key (base64 encoded).' })),
  signing_public_key_signature: t.Optional(
    t.String({ description: 'Signature over the signing public key.' }),
  ),
})

export const AddUserPublicKeyRequestSchema = t.Object({
  public_key: AddUserPublicKeyPublicKeySchema,
})

export const AddUserPublicKeyResponseDataSchema = t.Object({
  juicebox_config: t.Optional(
    t.Object({}, { description: 'Juicebox recovery-service configuration for this key.' }),
  ),
  public_key_version: t.Optional(
    t.String({ description: 'Version assigned to the registered public key.' }),
  ),
})

export const AddUserPublicKeyResponseSchema = t.Object({
  data: t.Optional(AddUserPublicKeyResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const AnalyticsTimestampedMetricsSchema = t.Array(
  t.Object({
    metrics: t.Optional(
      t.Union([
        t.Object(
          {
            app_install_attempts: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            app_opens: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            bookmarks: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            detail_expands: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            email_tweet: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            engagements: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            follows: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            hashtag_clicks: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            impressions: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            likes: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            media_views: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            permalink_clicks: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            quote_tweets: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            replies: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            retweets: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            shares: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            unfollows: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            unlikes: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            url_clicks: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
            user_profile_clicks: t.Optional(
              t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
            ),
          },
          { description: 'Engagement metric counts for this bucket.' },
        ),
        t.Null(),
      ]),
    ),
    timestamp: t.Optional(
      t.Union([
        t.String({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' }),
        t.Null(),
      ]),
    ),
  }),
  {
    description: 'Time-bucketed engagement metrics for the Post, one entry per granularity bucket.',
  },
)

export const AnalyticsSchema = t.Object({
  app_install_attempts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  app_opens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bookmarks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  detail_expands: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  email_tweet: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  engagements: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  follows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hashtag_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  impressions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  likes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  media_views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  permalink_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quote_tweets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  replies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retweets: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  shares: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String()),
  timestamped_metrics: t.Optional(AnalyticsTimestampedMetricsSchema),
  unfollows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  unlikes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  url_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user_profile_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AnalyticsIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Analytics',
})

export const AppendMediaUploadRequestSchema = t.Object(
  {
    media: t.Union([t.File(), t.String({ format: 'byte' })], {
      description:
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    segment_index: t.Integer({
      minimum: 0,
      maximum: 9999,
      description: "The segment's position in the file, counting from 0.",
    }),
  },
  { additionalProperties: false },
)

export const AppendMediaUploadResponseDataSchema = t.Object({
  expires_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch seconds when the upload session expires.',
    }),
  ),
})

export const AppendMediaUploadResponseSchema = t.Object({
  data: t.Optional(AppendMediaUploadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const ApproveChatGroupAdminRequestActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const ApproveChatGroupAdminRequestRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(ApproveChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApproveChatGroupAdminRequestResponseDataSchema = t.Object({
  approved: t.Boolean({ description: 'Whether the admin request was approved.' }),
})

export const ApproveChatGroupAdminRequestResponseSchema = t.Object({
  data: t.Optional(ApproveChatGroupAdminRequestResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const ArchiveChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: ArchiveChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const ArchiveChatConversationRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(ArchiveChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ArchiveChatConversationResponseDataSchema = t.Object({
  archived: t.Boolean({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
})

export const ArchiveChatConversationResponseSchema = t.Object({
  data: t.Optional(ArchiveChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = t.Object(
  {
    from_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start index of the tagged span.',
    }),
    text: t.String({ description: 'The tagged text.' }),
    to_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'End index of the tagged span.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = t.Object(
  {
    from_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start index of the tagged span.',
    }),
    text: t.String({ description: 'The tagged text.' }),
    to_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'End index of the tagged span.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = t.Object(
  {
    from_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start index of the tagged span.',
    }),
    text: t.String({ description: 'The tagged text.' }),
    to_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'End index of the tagged span.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = t.Object(
  {
    from_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start index of the tagged span.',
    }),
    text: t.String({ description: 'The tagged text.' }),
    to_index: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'End index of the tagged span.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksDataSchema = t.Object(
  {
    cashtags: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksDataCashtagsSchema, {
        description: 'Cashtag spans in this block.',
      }),
    ),
    hashtags: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksDataHashtagsSchema, {
        description: 'Hashtag spans in this block.',
      }),
    ),
    mentions: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksDataMentionsSchema, {
        description: 'Mention spans in this block.',
      }),
    ),
    urls: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksDataUrlsSchema, {
        description: 'URL spans in this block.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = t.Object(
  {
    key: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The key of the referenced entity, as an integer.',
    }),
    length: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Length of the entity range.',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start offset in the text.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = t.Object(
  {
    length: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Length of the styled range.',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start offset in the text.',
    }),
    style: t.UnionEnum(['bold', 'italic', 'strikethrough'], {
      description: 'The inline style.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateBlocksSchema = t.Object(
  {
    data: t.Optional(ArticleCreateDraftContentStateBlocksDataSchema),
    entity_ranges: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksEntityRangesSchema, {
        description:
          'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
      }),
    ),
    inline_style_ranges: t.Optional(
      t.Array(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema, {
        description:
          'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
      }),
    ),
    key: t.Optional(t.String({ description: 'Optional block key.' })),
    text: t.String({
      description:
        'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
    }),
    type: t.UnionEnum(
      [
        'unstyled',
        'header-one',
        'header-two',
        'unordered-list-item',
        'ordered-list-item',
        'blockquote',
        'atomic',
      ],
      {
        description:
          'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = t.Object(
  { media_category: t.String(), media_id: t.String() },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'Caption text.' })),
    entity_key: t.Optional(
      t.String({
        description:
          'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
      }),
    ),
    markdown: t.Optional(
      t.String({
        description:
          'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
      }),
    ),
    media_items: t.Optional(
      t.Array(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema, {
        description: 'Media keys. Used with type image.',
      }),
    ),
    post_id: t.Optional(
      t.String({ description: 'The ID of the post to embed. Used with type post.' }),
    ),
    url: t.Optional(t.String({ description: 'The URL. Used with type link.' })),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateEntitiesValueSchema = t.Object(
  {
    data: ArticleCreateDraftContentStateEntitiesValueDataSchema,
    mutability: t.UnionEnum(['immutable', 'mutable', 'segmented'], {
      description:
        'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
      default: undefined,
    }),
    type: t.UnionEnum(['post', 'link', 'image', 'emoji', 'markdown', 'divider', 'latex'], {
      description:
        'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateEntitiesSchema = t.Object(
  {
    key: t.String({
      description:
        'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
    }),
    value: ArticleCreateDraftContentStateEntitiesValueSchema,
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftContentStateSchema = t.Object(
  {
    blocks: t.Array(ArticleCreateDraftContentStateBlocksSchema, {
      description: 'The text blocks that make up the article body.',
    }),
    entities: t.Array(ArticleCreateDraftContentStateEntitiesSchema, {
      description:
        'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
    }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftCoverMediaSchema = t.Object(
  {
    media_category: t.String({ description: 'The media category (e.g. tweet_image).' }),
    media_id: t.String({ description: 'The media ID from the media upload endpoint.' }),
  },
  { additionalProperties: false },
)

export const ArticleCreateDraftRequestSchema = t.Object(
  {
    content_state: ArticleCreateDraftContentStateSchema,
    cover_media: t.Optional(ArticleCreateDraftCoverMediaSchema),
    title: t.String({ minLength: 1, description: 'The title of the Article.' }),
  },
  { additionalProperties: false, description: 'Create a draft Article.' },
)

export const ArticleCreateDraftResponseDataSchema = t.Object({
  id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: 'Unique identifier of the created draft Article.',
  }),
  title: t.String({ description: 'The title of the draft Article.' }),
})

export const ArticleCreateDraftResponseSchema = t.Object({
  data: t.Optional(ArticleCreateDraftResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ArticlePublishResponseDataSchema = t.Object({
  post_id: t.String({ description: 'The ID of the post created for the published Article.' }),
})

export const ArticlePublishResponseSchema = t.Object({
  data: t.Optional(ArticlePublishResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const BlockUsersDmsResponseDataSchema = t.Object({
  blocked: t.Boolean({ description: 'Indicates whether the target user is DM-blocked.' }),
})

export const BlockUsersDmsResponseSchema = t.Object({
  data: t.Optional(BlockUsersDmsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const BroadcastSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean()),
  broadcast_id: t.Optional(t.String()),
  chat_option: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  created_at_ms: t.Optional(t.String()),
  end_ms: t.Optional(t.String()),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  image_url: t.Optional(t.String()),
  image_url_medium: t.Optional(t.String()),
  image_url_small: t.Optional(t.String()),
  is_high_latency: t.Optional(t.Boolean()),
  language: t.Optional(t.String()),
  live_category_id: t.Optional(
    t.String({
      description:
        'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
    }),
  ),
  media_key: t.Optional(t.String()),
  scheduled_end_ms: t.Optional(t.String()),
  scheduled_start_ms: t.Optional(t.String()),
  share_url: t.Optional(t.String()),
  source_id: t.Optional(
    t.String({
      description: 'Id of the source the broadcast streams from, as returned by GET /2/sources.',
    }),
  ),
  start_ms: t.Optional(t.String()),
  state: t.Optional(t.String()),
  title: t.Optional(t.String()),
  total_watched: t.Optional(t.String()),
  total_watching: t.Optional(t.String()),
  tweet_id: t.Optional(t.String()),
  twitter_user_id: t.Optional(t.String()),
  updated_at_ms: t.Optional(t.String()),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BroadcastChatMessageSchema = t.Object({
  author_id: t.Optional(t.String()),
  author_name: t.Optional(t.String()),
  author_username: t.Optional(t.String()),
  broadcast_id: t.Optional(t.String()),
  created_at_ms: t.Optional(t.String()),
  id: t.Optional(t.String()),
  relay_source: t.Optional(t.String()),
  relay_user: t.Optional(t.String()),
  reply_to: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const BroadcastChatMuteSchema = t.Object({
  end_at_ms: t.Optional(
    t.String({
      description:
        'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
    }),
  ),
  user_id: t.Optional(t.String({ description: "The muted user's ID." })),
})

export const CancelScheduledCallResponseDataSchema = t.Object(
  { cancelled: t.Optional(t.Boolean({ description: 'Whether the occurrences are cancelled.' })) },
  { additionalProperties: false },
)

export const CancelScheduledCallResponseSchema = t.Object({
  data: t.Optional(CancelScheduledCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ChatConversationAdminSettingsSchema = t.Object(
  {
    add_member: t.Optional(
      t.Union([t.Boolean({ description: 'Whether only admins may add members.' }), t.Null()]),
    ),
    block_screen_capture: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
        }),
        t.Null(),
      ]),
    ),
    edit_group_info: t.Optional(
      t.Union([t.Boolean({ description: 'Whether only admins may edit group info.' }), t.Null()]),
    ),
    edit_message_ttl: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether only admins may edit the message TTL.' }),
        t.Null(),
      ]),
    ),
    send_message: t.Optional(
      t.Union([t.Boolean({ description: 'Whether only admins may send messages.' }), t.Null()]),
    ),
    start_call: t.Optional(
      t.Union([t.Boolean({ description: 'Whether only admins may start a call.' }), t.Null()]),
    ),
  },
  {
    description:
      'Group actions restricted to admins. true means only admins can perform the action.',
  },
)

export const ChatConversationInviteSchema = t.Object(
  {
    admin_user_id: t.Optional(
      t.Union([
        t.String({ description: 'Unique identifier of the admin who turned on the invite link.' }),
        t.Null(),
      ]),
    ),
    expires_at: t.Optional(
      t.Union([t.String({ description: 'When the invite link stops working.' }), t.Null()]),
    ),
    invite_url: t.String({ description: 'The shareable invite link.' }),
    token: t.Optional(
      t.Union([t.String({ description: 'Token identifying this invite link.' }), t.Null()]),
    ),
    welcome_message: t.Optional(
      t.Union([
        t.String({ description: 'Message shown to Users who join through the invite link.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An active invite link for a group Chat conversation.' },
)

export const ChatConversationPendingMemberIdsSchema = t.Array(t.String(), {
  description:
    'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
})

export const ChatConversationSchema = t.Object({
  admin_ids: t.Optional(t.Array(t.String())),
  admin_settings: t.Optional(ChatConversationAdminSettingsSchema),
  created_at: t.Optional(t.Date()),
  group_avatar_url: t.Optional(t.String()),
  group_description: t.Optional(
    t.String({
      description: 'The group description, encrypted with the conversation key like group_name.',
    }),
  ),
  group_description_key_version: t.Optional(
    t.String({
      description: 'The conversation key version that group_description is encrypted with.',
    }),
  ),
  group_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  invite: t.Optional(ChatConversationInviteSchema),
  is_archived: t.Optional(
    t.Boolean({ description: 'Whether the authenticated user archived this conversation.' }),
  ),
  is_muted: t.Optional(t.Boolean()),
  last_read_event_id: t.Optional(
    t.String({
      description:
        'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
    }),
  ),
  member_ids: t.Optional(t.Array(t.String())),
  message_ttl_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  newest_event_id: t.Optional(
    t.String({ description: 'The ID of the latest notifying message in the conversation.' }),
  ),
  participant_ids: t.Optional(t.Array(t.String())),
  pending_member_ids: t.Optional(ChatConversationPendingMemberIdsSchema),
  screen_capture_blocking_enabled: t.Optional(t.Boolean()),
  screen_capture_detection_enabled: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  unread: t.Optional(
    t.Boolean({
      description:
        'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
    }),
  ),
  updated_at: t.Optional(t.Date()),
})

export const ChatGroupInviteSchema = t.Object({
  conversation_id: t.Optional(
    t.String({ description: 'ID of the group conversation the link joins.' }),
  ),
  expires_at: t.Optional(
    t.String({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    }),
  ),
  group_avatar_url: t.Optional(
    t.String({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    }),
  ),
  group_name: t.Optional(
    t.String({ description: 'Group name shown on the invite preview, stored unencrypted.' }),
  ),
  invite_url: t.Optional(t.String({ description: 'Shareable invite link.' })),
  join_state: t.Optional(
    t.String({
      description:
        "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
    }),
  ),
  member_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of members in the group.' }),
  ),
  token: t.Optional(
    t.String({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    }),
  ),
  welcome_message: t.Optional(
    t.String({ description: 'Message shown to people who open the link.' }),
  ),
})

export const ChatMediaUploadAppendRequestSchema = t.Object(
  {
    conversation_id: t.String({ description: 'The XChat conversation the upload belongs to.' }),
    media: t.Union([t.File(), t.String({ format: 'byte' })], {
      description:
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_hash_key: t.String({
      description: 'The media hash key returned by the initialize step.',
    }),
    segment_index: t.Integer({
      minimum: 0,
      maximum: 999,
      description: 'The index of this segment in the upload sequence.',
    }),
  },
  { additionalProperties: false },
)

export const ChatMediaUploadAppendResponseDataSchema = t.Object({
  expires_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch seconds when the upload session expires.',
    }),
  ),
})

export const ChatMediaUploadAppendResponseSchema = t.Object({
  data: t.Optional(ChatMediaUploadAppendResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ChatMediaUploadFinalizeRequestSchema = t.Object(
  {
    conversation_id: t.String({ description: 'The XChat conversation the upload belongs to.' }),
    media_hash_key: t.String({
      description: 'The media hash key returned by the initialize step.',
    }),
    message_id: t.Optional(
      t.String({ description: 'Optional message identifier associated with the upload.' }),
    ),
    num_parts: t.String({ description: 'Total number of uploaded parts, as a numeric string.' }),
    ttl_msec: t.Optional(
      t.String({ description: 'Optional TTL for the media in milliseconds, as a numeric string.' }),
    ),
  },
  { additionalProperties: false },
)

export const ChatMediaUploadFinalizeResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Whether the upload was finalized.' }),
})

export const ChatMediaUploadFinalizeResponseSchema = t.Object({
  data: t.Optional(ChatMediaUploadFinalizeResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ChatMediaUploadInitializeRequestSchema = t.Object(
  {
    conversation_id: t.String({ description: 'The XChat conversation the upload belongs to.' }),
    total_bytes: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total size of the media upload in bytes.',
    }),
  },
  { additionalProperties: false },
)

export const ChatMediaUploadInitializeResponseDataSchema = t.Object({
  conversation_id: t.String({ description: 'Canonical ID of the conversation.' }),
  media_hash_key: t.String({ description: 'Hash key addressing the uploaded media.' }),
  session_id: t.String({ description: 'Upload session ID.' }),
})

export const ChatMediaUploadInitializeResponseSchema = t.Object({
  data: t.Optional(ChatMediaUploadInitializeResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ChatMessageEventSchema = t.Object({
  conversation_id: t.Optional(t.String()),
  conversation_key_version: t.Optional(
    t.String({
      description:
        "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
    }),
  ),
  conversation_token: t.Optional(
    t.String({ description: 'Usually present on encrypted events; unencrypted events have none.' }),
  ),
  created_at: t.Optional(t.Date()),
  encoded_event: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_trusted: t.Optional(t.Boolean()),
  message_event_signature: t.Optional(
    t.Object(
      {},
      {
        description:
          'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
      },
    ),
  ),
  previous_id: t.Optional(t.String()),
  sender_id: t.Optional(t.String()),
})

export const ChatMessageRequestConversationKeyEventsSchema = t.Array(t.String(), {
  description: 'The conversation key change events needed to decrypt `message_events`.',
})

export const ChatMessageRequestMessageEventsSchema = t.Array(t.String(), {
  description:
    "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
})

export const ChatMessageRequestSocialProofUserIdsSchema = t.Array(t.String(), {
  description: 'IDs of users the authenticated user follows who also follow the sender.',
})

export const ChatMessageRequestSchema = t.Object({
  conversation_id: t.Optional(
    t.String({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' }),
  ),
  conversation_key_events: t.Optional(ChatMessageRequestConversationKeyEventsSchema),
  encoded_message_create_event: t.Optional(
    t.String({
      description:
        'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
    }),
  ),
  has_more_events: t.Optional(
    t.Boolean({
      description: 'Whether the conversation has older message events than `message_events`.',
    }),
  ),
  message_events: t.Optional(ChatMessageRequestMessageEventsSchema),
  sender_id: t.Optional(t.String({ description: 'The user ID of the user who sent the request.' })),
  sender_recently_modified_profile: t.Optional(
    t.Boolean({
      description:
        'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
    }),
  ),
  social_proof_user_ids: t.Optional(ChatMessageRequestSocialProofUserIdsSchema),
})

export const ChatMessageRequestDetailConversationKeyEventsSchema = t.Array(t.String(), {
  description: 'The conversation key change events needed to decrypt `message_events`.',
})

export const ChatMessageRequestDetailMessageEventsSchema = t.Array(t.String(), {
  description:
    'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
})

export const ChatMessageRequestDetailSchema = t.Object({
  conversation_id: t.Optional(
    t.String({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' }),
  ),
  conversation_key_events: t.Optional(ChatMessageRequestDetailConversationKeyEventsSchema),
  has_more_events: t.Optional(
    t.Boolean({
      description:
        "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
    }),
  ),
  message_events: t.Optional(ChatMessageRequestDetailMessageEventsSchema),
  message_request_state: t.Optional(
    t.String({
      description:
        "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
    }),
  ),
  participant_id: t.Optional(
    t.String({
      description:
        'The other user in the conversation: the sender when `message_request_state` is `received`.',
    }),
  ),
})

export const ChatPinnedMessageSchema = t.Object({
  encoded_event: t.Optional(
    t.String({
      description: 'Base64-encoded Thrift pin event with end-to-end encrypted contents.',
    }),
  ),
})

export const ChatSettingsAvSettingsSchema = t.Object(
  {
    av_call_permissions: t.Optional(
      t.Union([
        t.Object(
          {
            accept_calls_from_addressbook: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether the user accepts calls from address-book contacts.',
                }),
                t.Null(),
              ]),
            ),
            accept_calls_from_everyone: t.Optional(
              t.Union([
                t.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
                t.Null(),
              ]),
            ),
            accept_calls_from_following: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether the user accepts calls from accounts they follow.',
                }),
                t.Null(),
              ]),
            ),
            accept_calls_from_verified: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether the user accepts calls from verified accounts.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Who may place audio or video calls to the user.' },
        ),
        t.Null(),
      ]),
    ),
    has_av_calls_enabled: t.Optional(
      t.Union([t.Boolean({ description: 'Whether audio and video calls are enabled.' }), t.Null()]),
    ),
    has_enhanced_call_privacy_enabled: t.Optional(
      t.Union([t.Boolean({ description: 'Whether enhanced call privacy is enabled.' }), t.Null()]),
    ),
  },
  { description: 'Audio and video call settings.' },
)

export const ChatSettingsSchema = t.Object({
  allow_dms_from: t.Optional(
    t.String({
      description:
        'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
    }),
  ),
  always_allow_dms_from_subscribers: t.Optional(
    t.Boolean({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    }),
  ),
  av_settings: t.Optional(ChatSettingsAvSettingsSchema),
  dm_quality_filter: t.Optional(
    t.String({
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
    }),
  ),
  dm_receipt_settings: t.Optional(
    t.String({
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
    }),
  ),
})

export const CommunitySchema = t.Object({
  access: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  join_policy: t.Optional(t.String()),
  member_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const CommunityIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Community',
})

export const ComplianceJobSchema = t.Object({
  created_at: t.Optional(t.String()),
  download_expires_at: t.Optional(t.String()),
  download_url: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  resumable: t.Optional(t.Boolean()),
  status: t.Optional(t.String()),
  type: t.Optional(t.String()),
  upload_expires_at: t.Optional(t.String()),
  upload_url: t.Optional(t.String()),
})

export const ConnectionSchema = t.Object({
  client_ip: t.Optional(t.String()),
  connected_at: t.Optional(t.Date()),
  disconnect_reason: t.Optional(t.String()),
  disconnected_at: t.Optional(t.Date()),
  endpoint_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
})

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  example: 'US',
  description: 'A two-letter ISO 3166-1 alpha-2 country code.',
})

export const CreateAccountActivitySubscriptionRequestSchema = t.Object({})

export const CreateAccountActivitySubscriptionResponseDataSchema = t.Object({
  subscribed: t.Boolean({ description: 'Whether the subscription is active.' }),
})

export const CreateAccountActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(CreateAccountActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateActivitySubscriptionFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.UnionEnum(['inbound', 'outbound'], {
        description:
          'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
        default: undefined,
      }),
    ),
    keyword: t.Optional(t.String({ description: 'Optional keyword filter.' })),
    qualifiers: t.Optional(
      t.Object({}, { description: 'Optional event-specific string predicates.' }),
    ),
    user_id: t.Optional(
      t.String({
        description:
          'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateActivitySubscriptionRequestSchema = t.Object(
  {
    event_type: t.UnionEnum(
      [
        'profile.update.bio',
        'profile.update.profile_picture',
        'profile.update.banner_picture',
        'profile.update.screenname',
        'profile.update.geo',
        'profile.update.url',
        'profile.update.verified_badge',
        'profile.update.affiliate_badge',
        'profile.update.handle',
        'trends.new',
        'news.new',
        'follow.follow',
        'follow.unfollow',
        'subscriptions.subscribe',
        'subscriptions.unsubscribe',
        'spaces.start',
        'spaces.end',
        'broadcast.start',
        'broadcast.end',
        'broadcast.chat',
        'broadcast.chat.remove',
        'chat.received',
        'chat.sent',
        'chat.conversation.join',
        'chat.conversation_join',
        'chat.conversation.member_added',
        'chat.conversation.member_removed',
        'chat.conversation.admin_added',
        'chat.conversation.admin_removed',
        'chat.update.group_name',
        'chat.update.restrictions',
        'dm.sent',
        'dm.received',
        'dm.indicate_typing',
        'dm.read',
        'post.create',
        'post.delete',
        'post.mention.create',
        'post.reply.create',
        'post.quote.create',
        'post.repost.create',
        'like.create',
        'mute.mute',
        'mute.unmute',
        'block.block',
        'block.unblock',
      ],
      {
        description:
          'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
        default: undefined,
      },
    ),
    expires_at: t.Optional(
      t.String({
        description:
          'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
      }),
    ),
    filter: CreateActivitySubscriptionFilterSchema,
    tag: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: t.Optional(t.String({ description: 'Optional keyword filter.' })),
    qualifiers: t.Optional(
      t.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: t.Optional(t.String({ description: 'User the subscription is scoped to.' })),
  },
  { additionalProperties: false },
)

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'Subscription creation time.' })),
    event_type: t.Optional(t.String({ description: 'Activity event type in dot notation.' })),
    expires_at: t.Optional(t.String({ description: 'Subscription expiration time.' })),
    filter: t.Optional(CreateActivitySubscriptionResponseDataSubscriptionFilterSchema),
    subscription_id: t.Optional(
      t.String({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: t.Optional(t.String({ description: 'Optional caller-defined tag.' })),
    updated_at: t.Optional(t.String({ description: 'Subscription last-update time.' })),
    webhook_id: t.Optional(t.String({ description: 'Webhook receiving the subscription events.' })),
  },
  { additionalProperties: false },
)

export const CreateActivitySubscriptionResponseDataSchema = t.Object({
  subscription: t.Optional(CreateActivitySubscriptionResponseDataSubscriptionSchema),
})

export const CreateActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(CreateActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateBotRequestSchema = t.Object(
  {
    display_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description: "The bot's display name; defaults to the handle.",
      }),
    ),
    handle: t.String({
      pattern: '^[A-Za-z0-9_]{5,15}$',
      minLength: 5,
      maxLength: 15,
      description:
        "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
    }),
    org_only: t.Optional(
      t.Boolean({
        description:
          "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateBotResponseDataSchema = t.Object({
  id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: "Unique identifier of the bot's User account.",
  }),
  name: t.Optional(t.String({ description: "The bot's display name." })),
  org_only: t.Optional(
    t.Boolean({
      description:
        "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
    }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), { description: "Scopes granted to the bot's bearer token." }),
  ),
  token: t.String({
    description: "The bot's bearer token. Returned exactly once; store it securely.",
  }),
  token_expires_at_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "Expiry of the bot's bearer token, in epoch milliseconds.",
    }),
  ),
  username: t.Optional(t.String({ description: "The bot's X handle (screen name)." })),
})

export const CreateBotResponseSchema = t.Object({
  data: t.Optional(CreateBotResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateBroadcastRequestSchema = t.Object(
  {
    additional_source_ids: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 2,
        description:
          "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
      }),
    ),
    chat_option: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 6,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: t.Optional(
      t.String({
        maxLength: 64,
        description:
          'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
      }),
    ),
    locale: t.Optional(t.String({ description: 'Broadcast language, e.g. `en`.' })),
    should_not_tweet: t.Optional(
      t.Boolean({ description: 'Skip the Post announcing the broadcast. Defaults to false.' }),
    ),
    source_id: t.String({
      description:
        "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
    }),
    title: t.Optional(
      t.String({ description: "Broadcast title. Defaults to the user's display name." }),
    ),
  },
  { additionalProperties: false },
)

export const CreateBroadcastResponseDataSchema = t.Object({
  broadcast_id: t.String({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  id: t.String({ description: 'Broadcast id.' }),
  language: t.Optional(t.String({ description: 'Broadcast language.' })),
  live_category_id: t.Optional(
    t.String({ description: "The broadcast's live category. Missing when it has none." }),
  ),
  media_key: t.Optional(t.String({ description: 'Media key of the broadcast.' })),
  share_url: t.String({ description: "The broadcast's watch page." }),
  start_ms: t.Optional(
    t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
  ),
  state: t.String({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: t.Optional(t.String({ description: 'Broadcast title.' })),
  tweet_id: t.Optional(
    t.String({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    }),
  ),
})

export const CreateBroadcastResponseSchema = t.Object({
  data: t.Optional(CreateBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateCallRequestSchema = t.Object(
  {
    audio_only: t.Optional(t.Boolean({ description: 'Start the call without video.' })),
    conversation_id: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9:_-]+$',
        maxLength: 128,
        description: 'XChat conversation to start the call in.',
      }),
    ),
    join_policy: t.Optional(
      t.UnionEnum(['open', 'closed', 'trusted'], {
        description:
          "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
        default: undefined,
      }),
    ),
    title: t.Optional(t.String({ maxLength: 100, description: 'Title shown to participants.' })),
  },
  { additionalProperties: false },
)

export const CreateCallResponseDataSchema = t.Object(
  {
    conversation_id: t.Optional(
      t.String({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: t.Optional(t.String({ description: 'Creation time (RFC 3339).' })),
    host_id: t.Optional(t.String({ description: "X user id of the call's host." })),
    id: t.String({ description: 'Unique identifier of the call; also its join secret.' }),
    join_policy: t.Optional(
      t.String({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: t.Optional(t.String({ description: 'Link people open to join the call on X.' })),
    participant_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'People in the call right now.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the call.' })),
    viewer_may_join: t.Optional(
      t.Boolean({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateCallResponseSchema = t.Object({
  data: t.Optional(CreateCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const CreateChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: CreateChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const CreateChatConversationConversationParticipantKeysSchema = t.Object({
  encrypted_conversation_key: t.String({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: t.String({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: t.String({ description: 'Participant user ID.' }),
})

export const CreateChatConversationRequestSchema = t.Object({
  action_signatures: t.Optional(
    t.Array(CreateChatConversationActionSignaturesSchema, {
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  base64_encoded_key_rotation: t.Optional(
    t.String({ description: 'Base64-encoded key rotation payload.' }),
  ),
  conversation_id: t.String({ description: 'Client-generated conversation ID.' }),
  conversation_key_version: t.String({
    description: 'Version of the conversation encryption key.',
  }),
  conversation_participant_keys: t.Array(CreateChatConversationConversationParticipantKeysSchema, {
    description: 'Encrypted conversation keys for each participant.',
  }),
  group_admins: t.Optional(
    t.Array(t.String(), {
      description: 'User IDs of group admins. Defaults to the creator if omitted.',
    }),
  ),
  group_avatar_url: t.Optional(
    t.String({ description: 'URL of the avatar image for the group conversation.' }),
  ),
  group_description: t.Optional(
    t.String({ description: 'Description for the group conversation.' }),
  ),
  group_members: t.Array(t.String(), {
    description: 'User IDs of group members to include in the conversation.',
  }),
  group_name: t.Optional(t.String({ description: 'Display name for the group conversation.' })),
  ttl_msec: t.Optional(
    t.String({
      description: 'Message time-to-live in milliseconds. Messages expire after this duration.',
    }),
  ),
})

export const CreateChatConversationResponseDataSchema = t.Object({
  conversation_id: t.String({ description: 'Canonical ID of the created conversation.' }),
  conversation_key_change_sequence_id: t.Optional(
    t.String({ description: 'Sequence ID of the conversation key change.' }),
  ),
})

export const CreateChatConversationResponseSchema = t.Object({
  data: t.Optional(CreateChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const CreateChatGroupAdminRequestActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const CreateChatGroupAdminRequestRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(CreateChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateChatGroupAdminRequestResponseDataSchema = t.Object({
  requested: t.Boolean({ description: 'Whether the admin request was created.' }),
})

export const CreateChatGroupAdminRequestResponseSchema = t.Object({
  data: t.Optional(CreateChatGroupAdminRequestResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const CreateChatGroupJoinRequestActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const CreateChatGroupJoinRequestRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(CreateChatGroupJoinRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    token: t.String({
      pattern: '^[A-Za-z0-9_-]{10}$',
      description: "The 10-character invite token from the group's invite link.",
    }),
  },
  { additionalProperties: false },
)

export const CreateChatGroupJoinRequestResponseDataSchema = t.Object({
  requested: t.Boolean({ description: 'Whether the join request was created.' }),
})

export const CreateChatGroupJoinRequestResponseSchema = t.Object({
  data: t.Optional(CreateChatGroupJoinRequestResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateCommunityNotesInfoSchema = t.Object(
  {
    classification: t.UnionEnum(['misinformed_or_potentially_misleading', 'not_misleading'], {
      description: 'Community Note classification.',
      default: undefined,
    }),
    is_media_note: t.Optional(t.Boolean({ description: 'Whether the note is a media note.' })),
    misleading_tags: t.Array(
      t.UnionEnum(
        [
          'disputed_claim_as_fact',
          'factual_error',
          'manipulated_media',
          'misinterpreted_satire',
          'missing_important_context',
          'other',
          'outdated_information',
        ],
        { default: undefined },
      ),
      { description: 'Tags describing why the Post is misleading.' },
    ),
    text: t.String({
      pattern: '^(?=[\\s\\S]*https?://\\S+)[\\s\\S]+$',
      description: 'The text summary of the Community Note (must contain a URL).',
    }),
    trustworthy_sources: t.Boolean({ description: 'Whether the note cites trustworthy sources.' }),
  },
  { additionalProperties: false },
)

export const CreateCommunityNotesRequestSchema = t.Object(
  {
    info: CreateCommunityNotesInfoSchema,
    post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the Post the note is about.',
    }),
    test_mode: t.Boolean({
      description: 'If true, the note is only for testing and is not publicly visible.',
    }),
  },
  { additionalProperties: false },
)

export const CreateCommunityNotesResponseDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the created Community Note.' }),
})

export const CreateCommunityNotesResponseSchema = t.Object({
  data: t.Optional(CreateCommunityNotesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateComplianceJobsRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({ maxLength: 64, description: 'A user-provided name for this job.' }),
    ),
    resumable: t.Optional(
      t.Boolean({
        description: 'Whether to enable the upload URL with support for resumable uploads.',
      }),
    ),
    type: t.UnionEnum(['tweets', 'users'], {
      description: 'Type of compliance job to list.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const CreateComplianceJobsResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateDirectMessagesByConversationIdAttachmentsSchema = t.Object(
  {
    media_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { additionalProperties: false },
)

export const CreateDirectMessagesByConversationIdRequestSchema = t.Union(
  [t.Unknown(), t.Unknown()],
  { description: 'At least one of `text`, `attachments` is required.' },
)

export const CreateDirectMessagesByConversationIdResponseDataSchema = t.Object({
  dm_conversation_id: t.String({ description: 'The conversation the message was sent to.' }),
  dm_event_id: t.String({ description: 'The id of the created DM event.' }),
})

export const CreateDirectMessagesByConversationIdResponseSchema = t.Object({
  data: t.Optional(CreateDirectMessagesByConversationIdResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = t.Object(
  {
    media_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { additionalProperties: false },
)

export const CreateDirectMessagesByParticipantIdRequestSchema = t.Union(
  [t.Unknown(), t.Unknown()],
  { description: 'At least one of `text`, `attachments` is required.' },
)

export const CreateDirectMessagesByParticipantIdResponseDataSchema = t.Object({
  dm_conversation_id: t.String({ description: 'The conversation the message was sent to.' }),
  dm_event_id: t.String({ description: 'The id of the created DM event.' }),
})

export const CreateDirectMessagesByParticipantIdResponseSchema = t.Object({
  data: t.Optional(CreateDirectMessagesByParticipantIdResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateDirectMessagesConversationMessageAttachmentsSchema = t.Object(
  {
    media_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { additionalProperties: false },
)

export const CreateDirectMessagesConversationMessageSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(CreateDirectMessagesConversationMessageAttachmentsSchema, {
        description: 'Attachments to include with the message.',
      }),
    ),
    text: t.Optional(t.String({ minLength: 1, description: 'Text of the Direct Message.' })),
  },
  { additionalProperties: false },
)

export const CreateDirectMessagesConversationRequestSchema = t.Object(
  {
    conversation_type: t.Literal('Group', {
      description: 'The conversation type to create. Supports `Group` only.',
    }),
    message: CreateDirectMessagesConversationMessageSchema,
    participant_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 2,
      maxItems: 49,
      description: 'Participants for the conversation.',
    }),
  },
  { additionalProperties: false },
)

export const CreateDirectMessagesConversationResponseDataSchema = t.Object({
  dm_conversation_id: t.String({ description: 'The id of the created conversation.' }),
  dm_event_id: t.String({ description: 'The id of the created DM event.' }),
})

export const CreateDirectMessagesConversationResponseSchema = t.Object({
  data: t.Optional(CreateDirectMessagesConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateListsRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({ maxLength: 100, description: 'Description of the List (up to 100 characters).' }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 25,
      description: 'Name of the List (1-25 characters).',
    }),
    private: t.Optional(t.Boolean({ description: 'Whether the List is private.' })),
  },
  { additionalProperties: false },
)

export const CreateListsResponseDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the created List.' }),
  name: t.String({ description: 'The name of the created List.' }),
})

export const CreateListsResponseSchema = t.Object({
  data: t.Optional(CreateListsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = t.Object({
  allow_download: t.Optional(t.Boolean()),
})

export const CreateMediaMetadataMetadataAltTextSchema = t.Object({
  text: t.String({ maxLength: 1000 }),
})

export const CreateMediaMetadataMetadataContentExpirationSchema = t.Object({
  timestamp_sec: t.Number(),
})

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = t.Object({
  whitelist: t.Array(t.String()),
})

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = t.Object({
  id: t.String(),
  provider: t.String(),
})

export const CreateMediaMetadataMetadataManagementInfoSchema = t.Object({ managed: t.Boolean() })

export const CreateMediaMetadataMetadataPreviewImageSchema = t.Object({ media_key: t.Object({}) })

export const CreateMediaMetadataMetadataSharedInfoSchema = t.Object({ shared: t.Boolean() })

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = t.Object({})

export const CreateMediaMetadataMetadataStickerInfoSchema = t.Object({
  stickers: t.Array(CreateMediaMetadataMetadataStickerInfoStickersSchema),
})

export const CreateMediaMetadataMetadataUploadSourceSchema = t.Object({ upload_source: t.String() })

export const CreateMediaMetadataMetadataSchema = t.Object({
  allow_download_status: t.Optional(CreateMediaMetadataMetadataAllowDownloadStatusSchema),
  alt_text: t.Optional(CreateMediaMetadataMetadataAltTextSchema),
  audience_policy: t.Optional(t.Object({})),
  content_expiration: t.Optional(CreateMediaMetadataMetadataContentExpirationSchema),
  domain_restrictions: t.Optional(CreateMediaMetadataMetadataDomainRestrictionsSchema),
  found_media_origin: t.Optional(CreateMediaMetadataMetadataFoundMediaOriginSchema),
  geo_restrictions: t.Optional(t.Object({})),
  management_info: t.Optional(CreateMediaMetadataMetadataManagementInfoSchema),
  preview_image: t.Optional(CreateMediaMetadataMetadataPreviewImageSchema),
  sensitive_media_warning: t.Optional(t.Object({})),
  shared_info: t.Optional(CreateMediaMetadataMetadataSharedInfoSchema),
  sticker_info: t.Optional(CreateMediaMetadataMetadataStickerInfoSchema),
  upload_source: t.Optional(CreateMediaMetadataMetadataUploadSourceSchema),
})

export const CreateMediaMetadataRequestSchema = t.Object({
  id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: 'The media id the metadata is attached to.',
  }),
  metadata: CreateMediaMetadataMetadataSchema,
})

export const CreateMediaMetadataResponseDataSchema = t.Object({
  associated_metadata: t.Optional(
    t.Object({}, { description: 'The metadata now associated with the media.' }),
  ),
  id: t.String({ description: 'The media id the metadata was attached to.' }),
})

export const CreateMediaMetadataResponseSchema = t.Object({
  data: t.Optional(CreateMediaMetadataResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateMediaSubtitlesSubtitlesSchema = t.Object({
  display_name: t.Optional(t.String({ description: 'Language name in a human readable form.' })),
  id: t.Optional(
    t.String({ pattern: '^[0-9]{1,19}$', description: 'The media id of the subtitle track.' }),
  ),
  language_code: t.Optional(
    t.String({ pattern: '^[A-Z]{2}$', description: 'BCP47 language code of the subtitle track.' }),
  ),
})

export const CreateMediaSubtitlesRequestSchema = t.Object({
  id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: 'The media id of the video the subtitles belong to.',
  }),
  media_category: t.UnionEnum(['AmplifyVideo', 'TweetVideo'], {
    description: 'The media category of the target media.',
    default: undefined,
  }),
  subtitles: CreateMediaSubtitlesSubtitlesSchema,
})

export const CreateMediaSubtitlesResponseDataSchema = t.Object({
  associated_subtitles: t.Optional(
    t.Object({}, { description: 'The subtitles now associated with the media.' }),
  ),
  id: t.Optional(t.String({ description: 'The media id.' })),
  media_category: t.Optional(t.String({ description: 'The media category.' })),
})

export const CreateMediaSubtitlesResponseSchema = t.Object({
  data: t.Optional(CreateMediaSubtitlesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreatePostDraftClipSchema = t.Object(
  {
    end_seconds: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Second of the video at which the clip starts.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostDraftEditOptionsSchema = t.Object(
  {
    previous_post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the Post being edited.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostDraftGeoSchema = t.Object(
  { place_id: t.String({ description: 'Place ID for geo tagging.' }) },
  { additionalProperties: false },
)

export const CreatePostDraftMediaCallToActionsAppInstallSchema = t.Object(
  {
    app_store_id: t.Optional(t.String({ description: 'Apple App Store iPhone app id.' })),
    ipad_app_store_id: t.Optional(t.String({ description: 'Apple App Store iPad app id.' })),
    play_store_id: t.Optional(t.String({ description: 'Google Play Store app id.' })),
  },
  { additionalProperties: false },
)

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = t.Object(
  { url: t.String({ description: 'HTTPS URL the CTA links to.' }) },
  { additionalProperties: false },
)

export const CreatePostDraftMediaCallToActionsWatchNowSchema = t.Object(
  { url: t.String({ description: 'HTTPS URL the CTA links to.' }) },
  { additionalProperties: false },
)

export const CreatePostDraftMediaCallToActionsSchema = t.Object(
  {
    app_install: t.Optional(CreatePostDraftMediaCallToActionsAppInstallSchema),
    visit_site: t.Optional(CreatePostDraftMediaCallToActionsVisitSiteSchema),
    watch_now: t.Optional(CreatePostDraftMediaCallToActionsWatchNowSchema),
  },
  { additionalProperties: false },
)

export const CreatePostDraftMediaSchema = t.Object(
  {
    call_to_actions: t.Optional(CreatePostDraftMediaCallToActionsSchema),
    description: t.Optional(
      t.String({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: t.Optional(
      t.Boolean({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      maxItems: 20,
      description: 'Media IDs to attach to the Post, in the order given.',
    }),
    preview_media_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: t.Optional(
      t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 10,
        description: 'User IDs tagged in the media.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostDraftPollSchema = t.Object(
  {
    duration_minutes: t.Integer({
      minimum: 5,
      maximum: 10080,
      description: 'Duration of the poll in minutes.',
    }),
    options: t.Array(t.String({ minLength: 1, maxLength: 25 }), {
      minItems: 2,
      maxItems: 4,
      description: 'Poll options (2-4 choices, 1-25 characters each).',
    }),
    reply_settings: t.Optional(
      t.UnionEnum(['following', 'mentionedUsers', 'subscribers', 'verified'], {
        description:
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostDraftReplySchema = t.Object(
  {
    auto_populate_reply_metadata: t.Optional(
      t.Boolean({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: t.Optional(
      t.Array(t.String(), { description: 'User IDs to exclude from the reply thread.' }),
    ),
    in_reply_to_tweet_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the tweet being replied to.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostDraftRequestSchema = t.Object(
  {
    card_uri: t.Optional(t.String({ description: 'Card URI parameter.' })),
    clip: t.Optional(CreatePostDraftClipSchema),
    community_id: t.Optional(
      t.String({ pattern: '^[0-9]{1,19}$', description: 'Community to post the tweet to.' }),
    ),
    direct_message_deep_link: t.Optional(t.String({ description: 'Direct message deep link.' })),
    edit_options: t.Optional(CreatePostDraftEditOptionsSchema),
    for_super_followers_only: t.Optional(
      t.Boolean({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: t.Optional(CreatePostDraftGeoSchema),
    made_with_ai: t.Optional(
      t.Boolean({ description: 'Disclose that the tweet contains AI-generated media.' }),
    ),
    media: t.Optional(CreatePostDraftMediaSchema),
    nullcast: t.Optional(
      t.Boolean({ description: 'If true, the tweet is not shown in the public timeline.' }),
    ),
    paid_partnership: t.Optional(
      t.Boolean({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: t.Optional(CreatePostDraftPollSchema),
    quote_tweet_id: t.Optional(
      t.String({ pattern: '^[0-9]{1,19}$', description: 'Tweet ID to quote.' }),
    ),
    reply: t.Optional(CreatePostDraftReplySchema),
    reply_settings: t.Optional(
      t.UnionEnum(['following', 'mentionedUsers', 'subscribers', 'verified'], {
        description: 'Who can reply to this tweet.',
        default: undefined,
      }),
    ),
    share_with_followers: t.Optional(
      t.Boolean({ description: 'Share an exclusive (super-follower) tweet with all followers.' }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
        default: '',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostDraftResponseDataSchema = t.Object({
  id: t.String({ pattern: '^[0-9]{1,19}$', description: 'Unique identifier of the saved draft.' }),
  text: t.String({ description: 'The text of the saved draft.' }),
})

export const CreatePostDraftResponseSchema = t.Object({
  data: t.Optional(CreatePostDraftResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreatePostsClipSchema = t.Object(
  {
    end_seconds: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Second of the video at which the clip starts.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostsEditOptionsSchema = t.Object(
  {
    previous_post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the Post being edited.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostsGeoSchema = t.Object(
  { place_id: t.String({ description: 'Place ID for geo tagging.' }) },
  { additionalProperties: false },
)

export const CreatePostsMediaCallToActionsAppInstallSchema = t.Object(
  {
    app_store_id: t.Optional(t.String({ description: 'Apple App Store iPhone app id.' })),
    ipad_app_store_id: t.Optional(t.String({ description: 'Apple App Store iPad app id.' })),
    play_store_id: t.Optional(t.String({ description: 'Google Play Store app id.' })),
  },
  { additionalProperties: false },
)

export const CreatePostsMediaCallToActionsVisitSiteSchema = t.Object(
  { url: t.String({ description: 'HTTPS URL the CTA links to.' }) },
  { additionalProperties: false },
)

export const CreatePostsMediaCallToActionsWatchNowSchema = t.Object(
  { url: t.String({ description: 'HTTPS URL the CTA links to.' }) },
  { additionalProperties: false },
)

export const CreatePostsMediaCallToActionsSchema = t.Object(
  {
    app_install: t.Optional(CreatePostsMediaCallToActionsAppInstallSchema),
    visit_site: t.Optional(CreatePostsMediaCallToActionsVisitSiteSchema),
    watch_now: t.Optional(CreatePostsMediaCallToActionsWatchNowSchema),
  },
  { additionalProperties: false },
)

export const CreatePostsMediaSchema = t.Object(
  {
    call_to_actions: t.Optional(CreatePostsMediaCallToActionsSchema),
    description: t.Optional(
      t.String({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: t.Optional(
      t.Boolean({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      maxItems: 20,
      description: 'Media IDs to attach to the Post, in the order given.',
    }),
    preview_media_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: t.Optional(
      t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 10,
        description: 'User IDs tagged in the media.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostsPollSchema = t.Object(
  {
    duration_minutes: t.Integer({
      minimum: 5,
      maximum: 10080,
      description: 'Duration of the poll in minutes.',
    }),
    options: t.Array(t.String({ minLength: 1, maxLength: 25 }), {
      minItems: 2,
      maxItems: 4,
      description: 'Poll options (2-4 choices, 1-25 characters each).',
    }),
    reply_settings: t.Optional(
      t.UnionEnum(['following', 'mentionedUsers', 'subscribers', 'verified'], {
        description:
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostsReplySchema = t.Object(
  {
    auto_populate_reply_metadata: t.Optional(
      t.Boolean({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: t.Optional(
      t.Array(t.String(), { description: 'User IDs to exclude from the reply thread.' }),
    ),
    in_reply_to_tweet_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the tweet being replied to.',
    }),
  },
  { additionalProperties: false },
)

export const CreatePostsRequestSchema = t.Object(
  {
    card_uri: t.Optional(t.String({ description: 'Card URI parameter.' })),
    clip: t.Optional(CreatePostsClipSchema),
    community_id: t.Optional(
      t.String({ pattern: '^[0-9]{1,19}$', description: 'Community to post the tweet to.' }),
    ),
    direct_message_deep_link: t.Optional(t.String({ description: 'Direct message deep link.' })),
    edit_options: t.Optional(CreatePostsEditOptionsSchema),
    for_super_followers_only: t.Optional(
      t.Boolean({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: t.Optional(CreatePostsGeoSchema),
    made_with_ai: t.Optional(
      t.Boolean({ description: 'Disclose that the tweet contains AI-generated media.' }),
    ),
    media: t.Optional(CreatePostsMediaSchema),
    nullcast: t.Optional(
      t.Boolean({ description: 'If true, the tweet is not shown in the public timeline.' }),
    ),
    paid_partnership: t.Optional(
      t.Boolean({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: t.Optional(CreatePostsPollSchema),
    quote_tweet_id: t.Optional(
      t.String({ pattern: '^[0-9]{1,19}$', description: 'Tweet ID to quote.' }),
    ),
    reply: t.Optional(CreatePostsReplySchema),
    reply_settings: t.Optional(
      t.UnionEnum(['following', 'mentionedUsers', 'subscribers', 'verified'], {
        description: 'Who can reply to this tweet.',
        default: undefined,
      }),
    ),
    share_with_followers: t.Optional(
      t.Boolean({ description: 'Share an exclusive (super-follower) tweet with all followers.' }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
        default: '',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreatePostsResponseDataSchema = t.Object({
  edit_history_post_ids: t.Optional(
    t.Array(t.String(), { description: "Post IDs in this Post's edit history chain." }),
  ),
  id: t.String({ pattern: '^[0-9]{1,19}$', description: 'Unique identifier of the created Post.' }),
  text: t.String({ description: 'The content of the created Post.' }),
})

export const CreatePostsResponseSchema = t.Object({
  data: t.Optional(CreatePostsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateScheduledBroadcastRecurrenceSchema = t.Object(
  {
    frequency: t.UnionEnum(['Daily', 'Weekly'], {
      description: 'Recurrence frequency.',
      default: undefined,
    }),
    repeats: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Number of repeats (numeric string).',
    }),
  },
  { additionalProperties: false },
)

export const CreateScheduledBroadcastRequestSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Enable replay.' })),
    chat_option: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: t.Optional(t.String({ description: 'Description.' })),
    is_locked: t.Optional(t.Boolean({ description: 'Lock the broadcast.' })),
    locale: t.Optional(t.String({ description: 'Locale.' })),
    manual_publish: t.Optional(
      t.Boolean({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    recurrence: t.Optional(CreateScheduledBroadcastRecurrenceSchema),
    scheduled_end_ms: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
      }),
    ),
    scheduled_start_ms: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: t.String({
      minLength: 1,
      description:
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    }),
    telecast_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'Deprecated: telecast associations are being retired and this field will be ignored.',
      }),
    ),
    thumbnail_media_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title / status text.' })),
  },
  { additionalProperties: false },
)

export const CreateScheduledBroadcastResponseDataSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean({ description: 'Whether replay is enabled.' })),
  broadcast_id: t.Optional(
    t.String({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' }),
  ),
  chat_option: t.Optional(
    t.String({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description.' })),
  locale: t.Optional(t.String({ description: 'Optional locale.' })),
  manual_publish: t.Optional(
    t.Boolean({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: t.Optional(
    t.String({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: t.Optional(
    t.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
  ),
  scheduled_end_ms: t.Optional(
    t.String({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' }),
  ),
  scheduled_start_ms: t.Optional(
    t.String({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' }),
  ),
  source_id: t.Optional(
    t.String({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: t.Optional(t.String({ description: 'Deprecated: always null for new schedules.' })),
  thumbnail_media_id: t.Optional(t.String({ description: 'Optional pre-live slate media id.' })),
  title: t.Optional(t.String({ description: 'Broadcast title / status text.' })),
})

export const CreateScheduledBroadcastResponseSchema = t.Object({
  data: t.Optional(CreateScheduledBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: 'Label for the source.' }),
    region: t.String({
      minLength: 1,
      description:
        "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
    }),
  },
  { additionalProperties: false },
)

export const CreateSourceResponseDataSchema = t.Object({
  created_at_ms: t.Optional(
    t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
  ),
  id: t.String({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: t.Optional(
    t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
  ),
  name: t.Optional(t.String({ description: 'Label for the source.' })),
  region: t.Optional(
    t.String({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: t.Optional(t.String({ description: 'Ingest URL.' })),
  rtmps_url: t.Optional(
    t.String({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
  stream_key: t.String({
    description: 'Stream key. A credential: anyone with it can stream to the source.',
  }),
})

export const CreateSourceResponseSchema = t.Object({
  data: t.Optional(CreateSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateUserBroadcastRequestSchema = t.Object({
  is_low_latency: t.Optional(
    t.Union([t.Boolean(), t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description: 'Ignored.',
    }),
  ),
  region: t.Optional(t.String({ description: 'Ignored: the source sets the region.' })),
  source_id: t.String({
    pattern: '^[a-zA-Z0-9]{1,32}$',
    description: "The source's `rtmp_stream_key`.",
  }),
})

export const CreateUserBroadcastResponseDataBroadcastSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Whether a replay is available.' })),
    broadcast_id: t.Optional(t.String({ description: 'Broadcast id.' })),
    chat_option: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: t.Optional(
      t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
    ),
    end_ms: t.Optional(
      t.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video height in pixels.' }),
    ),
    id: t.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: t.Optional(t.String({ description: 'Thumbnail URL.' })),
    image_url_medium: t.Optional(t.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: t.Optional(t.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: t.Optional(
      t.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: t.Optional(t.String({ description: 'Broadcast language.' })),
    media_id: t.Optional(t.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: t.Optional(t.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: t.Optional(
      t.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: t.Optional(
      t.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: t.Optional(
      t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: t.Optional(
      t.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Broadcast title.' })),
    total_watched: t.Optional(t.String({ description: 'Total viewers (decimal string).' })),
    total_watching: t.Optional(t.String({ description: 'Current viewers (decimal string).' })),
    tweet_id: t.Optional(t.String({ description: 'Id of the Post announcing the broadcast.' })),
    twitter_user_id: t.Optional(t.String({ description: "Owner's user id." })),
    updated_at_ms: t.Optional(
      t.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video width in pixels.' }),
    ),
  },
  { additionalProperties: false },
)

export const CreateUserBroadcastResponseDataVideoAccessSchema = t.Object(
  {},
  { additionalProperties: false },
)

export const CreateUserBroadcastResponseDataSchema = t.Object({
  broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
  share_url: t.String({ description: "The broadcast's watch page." }),
  video_access: CreateUserBroadcastResponseDataVideoAccessSchema,
})

export const CreateUserBroadcastResponseSchema = t.Object({
  data: t.Optional(CreateUserBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateUserSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: 'Label for the source.' }),
    region: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CreateUserSourceResponseDataSourceCreationOriginSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const CreateUserSourceResponseDataSourceVideoServiceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const CreateUserSourceResponseDataSourceSchema = t.Object(
  {
    creation_origin: t.Optional(CreateUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: t.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: t.Optional(t.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: t.Optional(
      t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: t.Optional(t.String({ description: 'Label for the source.' })),
    owner_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: t.Optional(
      t.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: t.Optional(t.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: t.Optional(t.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: t.Optional(t.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: t.Optional(CreateUserSourceResponseDataSourceVideoServiceSchema),
  },
  { additionalProperties: false },
)

export const CreateUserSourceResponseDataSchema = t.Object({
  source: CreateUserSourceResponseDataSourceSchema,
})

export const CreateUserSourceResponseSchema = t.Object({
  data: t.Optional(CreateUserSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateUsersBookmarkFolderRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 25,
      description: 'Name of the Bookmark folder (1-25 characters).',
    }),
  },
  { additionalProperties: false },
)

export const CreateUsersBookmarkFolderResponseDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the created Bookmark folder.' }),
  name: t.String({ description: 'The name of the created Bookmark folder.' }),
})

export const CreateUsersBookmarkFolderResponseSchema = t.Object({
  data: t.Optional(CreateUsersBookmarkFolderResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateUsersBookmarkRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'At least one of `tweet_id`, `tweet_ids` is required.',
})

export const CreateUsersBookmarkResponseSchema = t.Union([
  t.Object({
    data: t.Optional(
      t.Object({
        bookmarked: t.Boolean({
          description: 'Indicates whether the Post is bookmarked by the user.',
        }),
      }),
    ),
  }),
  t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          bookmarked: t.Boolean({
            description: 'Indicates whether the Post is bookmarked by the user.',
          }),
          tweet_id: t.String({ description: 'The Post ID that was bookmarked.' }),
        }),
        { description: 'Successfully bookmarked Posts, in request order.' },
      ),
    ),
    errors: t.Optional(
      t.Array(
        t.Object({
          detail: t.Optional(t.String()),
          title: t.Optional(t.String()),
          tweet_id: t.Optional(t.String({ description: 'Post ID the failure applies to.' })),
        }),
        { description: 'Per-id failures; remaining IDs are still bookmarked.' },
      ),
    ),
  }),
])

export const CreateWebhookReplayJobRequestSchema = t.Object({
  from_date: t.String({
    pattern: '^[0-9]{12}$',
    description:
      'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
  }),
  to_date: t.String({
    pattern: '^[0-9]{12}$',
    description:
      'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
  }),
  webhook_id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: 'The ID of the webhook to replay events to.',
  }),
})

export const CreateWebhookReplayJobResponseDataSchema = t.Object({
  created_at: t.String({ description: 'The UTC timestamp when the replay job was created.' }),
  job_id: t.String({ description: 'The unique identifier for the initiated replay job.' }),
})

export const CreateWebhookReplayJobResponseSchema = t.Object({
  data: t.Optional(CreateWebhookReplayJobResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateWebhooksRequestSchema = t.Object({
  url: t.String({
    minLength: 1,
    maxLength: 200,
    description: 'The URL the webhook delivers events to.',
  }),
})

export const CreateWebhooksResponseDataSchema = t.Object({
  created_at: t.String({ description: 'Creation time of the webhook configuration.' }),
  id: t.String({ description: 'Unique identifier of the webhook configuration.' }),
  url: t.String({ description: 'The URL the webhook delivers events to.' }),
  valid: t.Boolean({ description: 'Indicates whether the webhook URL passed validation.' }),
})

export const CreateWebhooksResponseSchema = t.Object({
  data: t.Optional(CreateWebhooksResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const CreateWebhooksStreamLinkResponseDataSchema = t.Object({
  provisioned: t.Boolean({ description: 'Indicates whether the stream link was provisioned.' }),
})

export const CreateWebhooksStreamLinkResponseSchema = t.Object({
  data: t.Optional(CreateWebhooksStreamLinkResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteAccountActivitySubscriptionResponseDataSchema = t.Object({
  subscribed: t.Boolean({ description: 'Whether the user has an active subscription.' }),
})

export const DeleteAccountActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(DeleteAccountActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteActivitySubscriptionResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the subscription was deleted.' }),
})

export const DeleteActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(DeleteActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteActivitySubscriptionsByIdsResponseSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        deleted: t.Optional(t.Boolean({ description: 'Whether the subscription was deleted.' })),
        subscription_id: t.Optional(t.String({ description: 'Id of the deleted subscription.' })),
      }),
    ),
  ),
  errors: t.Optional(
    t.Array(
      t.Object({
        message: t.Optional(t.String({ description: 'Human-readable failure detail.' })),
        reason: t.Optional(t.String({ description: 'Machine-readable failure reason.' })),
        subscription_id: t.Optional(t.String({ description: 'Id the failure applies to.' })),
      }),
      { description: 'Per-id failures; deletion continues for the remaining ids.' },
    ),
  ),
  meta: t.Optional(
    t.Object({
      total_subscriptions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Subscriptions remaining after deletion.',
        }),
      ),
    }),
  ),
})

export const DeleteAllConnectionsResponseDataResultsSchema = t.Object(
  { error_message: t.Optional(t.String()), success: t.Boolean(), uuid: t.String() },
  { additionalProperties: false },
)

export const DeleteAllConnectionsResponseDataSchema = t.Object({
  failed_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections that could not be terminated.',
  }),
  results: t.Optional(t.Array(DeleteAllConnectionsResponseDataResultsSchema)),
  successful_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections successfully terminated.',
  }),
})

export const DeleteAllConnectionsResponseSchema = t.Object({
  data: t.Optional(DeleteAllConnectionsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteBotResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the bot was deleted.' }),
})

export const DeleteBotResponseSchema = t.Object({
  data: t.Optional(DeleteBotResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteBroadcastChatMessageResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the chat message was removed.' }),
})

export const DeleteBroadcastChatMessageResponseSchema = t.Object({
  data: t.Optional(DeleteBroadcastChatMessageResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteBroadcastResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the broadcast was deleted.' }),
})

export const DeleteBroadcastResponseSchema = t.Object({
  data: t.Optional(DeleteBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const DeleteChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: DeleteChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const DeleteChatConversationLegacyActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const DeleteChatConversationLegacyRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(DeleteChatConversationLegacyActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteChatConversationLegacyResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the conversation was deleted.' }),
})

export const DeleteChatConversationLegacyResponseSchema = t.Object({
  data: t.Optional(DeleteChatConversationLegacyResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = t.Object(
  {
    message_signing_key_info_list: t.Optional(
      t.Array(
        DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: t.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
  },
)

export const DeleteChatConversationMessageTtlActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature:
    DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const DeleteChatConversationMessageTtlRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(DeleteChatConversationMessageTtlActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteChatConversationMessageTtlResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the message lifetime was removed.' }),
})

export const DeleteChatConversationMessageTtlResponseSchema = t.Object({
  data: t.Optional(DeleteChatConversationMessageTtlResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteChatConversationRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(DeleteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeleteChatConversationResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the conversation was deleted.' }),
})

export const DeleteChatConversationResponseSchema = t.Object({
  data: t.Optional(DeleteChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const DeleteChatMessagesActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: DeleteChatMessagesActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const DeleteChatMessagesRequestSchema = t.Object({
  action_signatures: t.Array(DeleteChatMessagesActionSignaturesSchema, {
    description: 'Signatures for this action, forwarded in the order they are sent.',
  }),
  delete_message_action: t.UnionEnum(['delete_for_all', 'delete_for_self'], {
    description:
      "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
    default: undefined,
  }),
  media_hash_keys: t.Optional(
    t.Array(t.String(), {
      description:
        'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
    }),
  ),
  sequence_ids: t.Array(t.String(), {
    minItems: 1,
    description: 'Sequence IDs of the messages to delete.',
  }),
})

export const DeleteChatMessagesResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the messages were deleted.' }),
})

export const DeleteChatMessagesResponseSchema = t.Object({
  data: t.Optional(DeleteChatMessagesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteCommunityNotesResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Indicates whether the Community Note was deleted.' }),
})

export const DeleteCommunityNotesResponseSchema = t.Object({
  data: t.Optional(DeleteCommunityNotesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteComplianceJobsByIdResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteConnectionsByEndpointResponseDataResultsSchema = t.Object(
  { error_message: t.Optional(t.String()), success: t.Boolean(), uuid: t.String() },
  { additionalProperties: false },
)

export const DeleteConnectionsByEndpointResponseDataSchema = t.Object({
  failed_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections that could not be terminated.',
  }),
  results: t.Optional(t.Array(DeleteConnectionsByEndpointResponseDataResultsSchema)),
  successful_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections successfully terminated.',
  }),
})

export const DeleteConnectionsByEndpointResponseSchema = t.Object({
  data: t.Optional(DeleteConnectionsByEndpointResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteConnectionsByUuidsRequestSchema = t.Object(
  {
    uuids: t.Array(t.String(), {
      minItems: 1,
      maxItems: 100,
      description: 'Connection UUIDs to terminate (1-100).',
    }),
  },
  { additionalProperties: false },
)

export const DeleteConnectionsByUuidsResponseDataResultsSchema = t.Object(
  { error_message: t.Optional(t.String()), success: t.Boolean(), uuid: t.String() },
  { additionalProperties: false },
)

export const DeleteConnectionsByUuidsResponseDataSchema = t.Object({
  failed_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections that could not be terminated.',
  }),
  results: t.Optional(t.Array(DeleteConnectionsByUuidsResponseDataResultsSchema)),
  successful_kills: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections successfully terminated.',
  }),
})

export const DeleteConnectionsByUuidsResponseSchema = t.Object({
  data: t.Optional(DeleteConnectionsByUuidsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteDirectMessagesEventsResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the event was deleted.' }),
})

export const DeleteDirectMessagesEventsResponseSchema = t.Object({
  data: t.Optional(DeleteDirectMessagesEventsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteListsResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Indicates whether the List was deleted.' }),
})

export const DeleteListsResponseSchema = t.Object({
  data: t.Optional(DeleteListsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteMediaSubtitlesRequestSchema = t.Object({
  id: t.String({ description: 'The media id of the video the subtitles belong to.' }),
  language_code: t.String({ description: 'The language code of the subtitles to delete.' }),
  media_category: t.String({ description: 'The media category of the target media.' }),
})

export const DeleteMediaSubtitlesResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Indicates whether the subtitles were deleted.' }),
})

export const DeleteMediaSubtitlesResponseSchema = t.Object({
  data: t.Optional(DeleteMediaSubtitlesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeletePostDraftResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: "Whether the draft is gone from the user's drafts." }),
})

export const DeletePostDraftResponseSchema = t.Object({
  data: t.Optional(DeletePostDraftResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeletePostsResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the Post was deleted.' }),
})

export const DeletePostsResponseSchema = t.Object({
  data: t.Optional(DeletePostsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteScheduledBroadcastResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the scheduled broadcast was deleted.' }),
})

export const DeleteScheduledBroadcastResponseSchema = t.Object({
  data: t.Optional(DeleteScheduledBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteSourceResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the source was deleted.' }),
})

export const DeleteSourceResponseSchema = t.Object({
  data: t.Optional(DeleteSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteUserBroadcastResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Always `true` on success.' }),
})

export const DeleteUserBroadcastResponseSchema = t.Object({
  data: t.Optional(DeleteUserBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteUserSourceResponseDataSchema = t.Object({})

export const DeleteUserSourceResponseSchema = t.Object({
  data: t.Optional(DeleteUserSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteUsersBookmarkResponseDataSchema = t.Object({
  bookmarked: t.Boolean({ description: 'Whether the Post is bookmarked.' }),
})

export const DeleteUsersBookmarkResponseSchema = t.Object({
  data: t.Optional(DeleteUsersBookmarkResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteWebhooksResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Indicates whether the webhook configuration was deleted.' }),
})

export const DeleteWebhooksResponseSchema = t.Object({
  data: t.Optional(DeleteWebhooksResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DeleteWebhooksStreamLinkResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Indicates whether the stream link was deleted.' }),
})

export const DeleteWebhooksStreamLinkResponseSchema = t.Object({
  data: t.Optional(DeleteWebhooksStreamLinkResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const DisableChatGroupInviteActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const DisableChatGroupInviteRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(DisableChatGroupInviteActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DisableChatGroupInviteResponseDataSchema = t.Object({
  disabled: t.Boolean({ description: 'Whether the invite link was turned off.' }),
})

export const DisableChatGroupInviteResponseSchema = t.Object({
  data: t.Optional(DisableChatGroupInviteResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const DmEventAttachmentsSchema = t.Object(
  {
    card_ids: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'IDs of cards attached to this Direct Message.' }),
        t.Null(),
      ]),
    ),
    media_keys: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Media keys of media (including audio) attached to this Direct Message.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Media and card attachments present in this Direct Message event.' },
)

export const DmEventEntitiesSchema = t.Object(
  {
    cashtags: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'End index in the text (exclusive).',
              }),
              start: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Start index in the text (inclusive).',
              }),
              tag: t.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    hashtags: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'End index in the text (exclusive).',
              }),
              start: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Start index in the text (inclusive).',
              }),
              tag: t.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    mentions: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              id: t.Optional(t.Union([t.String(), t.Null()])),
              start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              username: t.String(),
            },
            { description: 'A user mention entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
    urls: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              display_url: t.Optional(
                t.Union([
                  t.String({ description: 'The URL as displayed in the Direct Message text.' }),
                  t.Null(),
                ]),
              ),
              end: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              expanded_url: t.Optional(
                t.Union([t.String({ description: 'The fully resolved URL.' }), t.Null()]),
              ),
              start: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
              url: t.String({ description: 'The t.co shortened URL.' }),
            },
            { description: 'A URL entity.' },
          ),
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
  },
)

export const DmEventReferencedPostsSchema = t.Array(
  t.Object(
    { id: t.String({ description: 'Unique identifier of the referenced Post.' }) },
    { description: 'A reference from this event to a Post.' },
  ),
)

export const DmEventSchema = t.Object({
  attachments: t.Optional(DmEventAttachmentsSchema),
  created_at: t.Optional(t.Date()),
  dm_conversation_id: t.Optional(t.String()),
  entities: t.Optional(DmEventEntitiesSchema),
  event_type: t.Optional(t.String()),
  id: t.Optional(t.String()),
  participant_ids: t.Optional(t.Array(t.String())),
  referenced_posts: t.Optional(DmEventReferencedPostsSchema),
  sender_id: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const EnableChatGroupInviteActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const EnableChatGroupInviteRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(EnableChatGroupInviteActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    affiliate_user_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'ID of the affiliate account to associate with the link.',
      }),
    ),
    decrypted_avatar_url: t.Optional(
      t.String({
        pattern: '^https://',
        maxLength: 2048,
        description: 'Group avatar URL (https) to show on the invite preview.',
      }),
    ),
    decrypted_title: t.Optional(
      t.String({ maxLength: 1024, description: 'Group name to show on the invite preview.' }),
    ),
    invite_url: t.Optional(
      t.String({
        pattern: '^https://x\\.com/i/chat/group_join/g[0-9]{1,19}/[A-Za-z0-9_-]{10}$',
        description:
          "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
      }),
    ),
    validity_duration_msec: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
      }),
    ),
    validity_expiry_timestamp_msec: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
      }),
    ),
    welcome_message: t.Optional(
      t.String({ maxLength: 1024, description: 'Message shown to people who open the link.' }),
    ),
  },
  { additionalProperties: false },
)

export const EnableChatGroupInviteResponseDataSchema = t.Object({
  conversation_id: t.Optional(
    t.String({ description: 'ID of the group conversation the link joins.' }),
  ),
  expires_at: t.Optional(
    t.String({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    }),
  ),
  group_avatar_url: t.Optional(
    t.String({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    }),
  ),
  group_name: t.Optional(
    t.String({ description: 'Group name shown on the invite preview, stored unencrypted.' }),
  ),
  invite_url: t.Optional(t.String({ description: 'Shareable invite link.' })),
  token: t.Optional(
    t.String({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    }),
  ),
  welcome_message: t.Optional(
    t.String({ description: 'Message shown to people who open the link.' }),
  ),
})

export const EnableChatGroupInviteResponseSchema = t.Object({
  data: t.Optional(EnableChatGroupInviteResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const EnsureAccountRequestSchema = t.Object({
  metadata: t.Optional(
    t.String({
      pattern: '^[\\x00-\\x{FFFF}]*$',
      maxLength: 64,
      description:
        'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
    }),
  ),
})

export const EnsureAccountResponseDataSchema = t.Object({
  account_id: t.String({ description: 'Unique identifier of the developer account.' }),
  created: t.Boolean({ description: 'Whether this request created the account.' }),
})

export const EnsureAccountResponseSchema = t.Object({
  data: t.Optional(EnsureAccountResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ErrorSchema = t.Object({
  code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  message: t.String(),
})

export const EvaluateCommunityNotesRequestSchema = t.Object(
  {
    note_text: t.String({ description: 'Text of the community note to evaluate.' }),
    post_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the Post the note evaluates.',
    }),
  },
  { additionalProperties: false },
)

export const EvaluateCommunityNotesResponseDataSchema = t.Object({
  claim_opinion_score: t.Optional(
    t.Number({ description: 'The evaluated claim-opinion score for the note.' }),
  ),
})

export const EvaluateCommunityNotesResponseSchema = t.Object({
  data: t.Optional(EvaluateCommunityNotesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const FinalizeMediaUploadResponseDataImageSchema = t.Object(
  {
    h: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Height in pixels.' })),
    image_type: t.Optional(t.String({ description: 'MIME type of the uploaded image.' })),
    w: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Width in pixels.' })),
  },
  { additionalProperties: false },
)

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = t.Object(
  {
    check_after_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Processing completion percentage.' }),
    ),
    state: t.Optional(
      t.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { additionalProperties: false },
)

export const FinalizeMediaUploadResponseDataVideoSchema = t.Object(
  { video_type: t.Optional(t.String({ description: 'MIME type of the processed video.' })) },
  { additionalProperties: false },
)

export const FinalizeMediaUploadResponseDataSchema = t.Object({
  expires_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: t.String({ description: 'Unique identifier of the media.' }),
  image: t.Optional(FinalizeMediaUploadResponseDataImageSchema),
  media_key: t.Optional(t.String({ description: 'The media key for the uploaded media.' })),
  processing_info: t.Optional(FinalizeMediaUploadResponseDataProcessingInfoSchema),
  size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total size of the media in bytes.' }),
  ),
  video: t.Optional(FinalizeMediaUploadResponseDataVideoSchema),
})

export const FinalizeMediaUploadResponseSchema = t.Object({
  data: t.Optional(FinalizeMediaUploadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const FollowListRequestSchema = t.Object(
  { list_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const FollowListResponseDataSchema = t.Object({
  following: t.Boolean({ description: 'Whether the user is following the List.' }),
})

export const FollowListResponseSchema = t.Object({
  data: t.Optional(FollowListResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const FollowUserRequestSchema = t.Object(
  { target_user_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const FollowUserResponseDataSchema = t.Object({
  following: t.Boolean({ description: 'Whether the source User is following the target User.' }),
  pending_follow: t.Boolean({
    description: "Whether the follow request is pending the target User's approval.",
  }),
})

export const FollowUserResponseSchema = t.Object({
  data: t.Optional(FollowUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetAccountActivitySubscriptionCountResponseDataSchema = t.Object({
  account_name: t.Optional(t.String({ description: 'Name of the subscribing account.' })),
  provisioned_count: t.Optional(
    t.String({ description: 'Number of subscriptions provisioned for the app.' }),
  ),
  subscriptions_count_all: t.Optional(
    t.String({ description: 'Number of active subscriptions across all event types.' }),
  ),
  subscriptions_count_direct_messages: t.Optional(
    t.String({ description: 'Number of active Direct Message subscriptions.' }),
  ),
})

export const GetAccountActivitySubscriptionCountResponseSchema = t.Object({
  data: t.Optional(GetAccountActivitySubscriptionCountResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = t.Object(
  { user_id: t.Optional(t.String({ description: 'Subscribed user.' })) },
  { additionalProperties: false },
)

export const GetAccountActivitySubscriptionsResponseDataSchema = t.Object({
  application_id: t.Optional(t.String({ description: 'App the subscriptions belong to.' })),
  subscriptions: t.Optional(
    t.Array(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema),
  ),
  webhook_id: t.Optional(t.String({ description: 'Webhook receiving the subscription events.' })),
  webhook_url: t.Optional(t.String({ description: 'URL the webhook delivers events to.' })),
})

export const GetAccountActivitySubscriptionsResponseSchema = t.Object({
  data: t.Optional(GetAccountActivitySubscriptionsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetActivitySubscriptionsResponseDataFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: t.Optional(t.String({ description: 'Optional keyword filter.' })),
    qualifiers: t.Optional(
      t.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: t.Optional(t.String({ description: 'User the subscription is scoped to.' })),
  },
  { additionalProperties: false },
)

export const GetActivitySubscriptionsResponseDataSchema = t.Object({
  created_at: t.Optional(t.String({ description: 'Subscription creation time.' })),
  event_type: t.Optional(t.String({ description: 'Activity event type in dot notation.' })),
  expires_at: t.Optional(t.String({ description: 'Subscription expiration time.' })),
  filter: t.Optional(GetActivitySubscriptionsResponseDataFilterSchema),
  subscription_id: t.Optional(t.String({ description: 'Unique identifier of the subscription.' })),
  tag: t.Optional(t.String({ description: 'Optional caller-defined tag.' })),
  updated_at: t.Optional(t.String({ description: 'Subscription last-update time.' })),
  webhook_id: t.Optional(t.String({ description: 'Webhook receiving the subscription events.' })),
})

export const GetActivitySubscriptionsResponseSchema = t.Object({
  data: t.Optional(t.Array(GetActivitySubscriptionsResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetAmplifyProgramPostsResponseDataSchema = t.Object({
  added_at: t.String({ description: 'When the post was published into the program (ISO 8601).' }),
  post_id: t.String({ description: 'Identifier of the post.' }),
  promotion_ends_at: t.Optional(
    t.String({ description: 'When promotion of the post ends (ISO 8601), when one was set.' }),
  ),
})

export const GetAmplifyProgramPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(GetAmplifyProgramPostsResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetAmplifyProgramResponseDataSchema = t.Object({
  advertiser_ids: t.Array(t.String(), {
    description: 'Advertiser account ids sponsoring the program.',
  }),
  id: t.String({ description: 'Identifier of the program.' }),
  name: t.String({ description: 'Display name of the program.' }),
  publisher_ids: t.Array(t.String(), {
    description: 'User ids of the publishers enrolled in the program.',
  }),
  state: t.UnionEnum(['active', 'inactive', 'deleted'], {
    description: 'Lifecycle state of the program. Only `active` programs accept posts.',
    default: undefined,
  }),
})

export const GetAmplifyProgramResponseSchema = t.Object({
  data: t.Optional(GetAmplifyProgramResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetAmplifyProgramsResponseDataSchema = t.Object({
  advertiser_ids: t.Array(t.String(), {
    description: 'Advertiser account ids sponsoring the program.',
  }),
  id: t.String({ description: 'Identifier of the program.' }),
  name: t.String({ description: 'Display name of the program.' }),
  publisher_ids: t.Array(t.String(), {
    description: 'User ids of the publishers enrolled in the program.',
  }),
  state: t.UnionEnum(['active', 'inactive', 'deleted'], {
    description: 'Lifecycle state of the program. Only `active` programs accept posts.',
    default: undefined,
  }),
})

export const GetAmplifyProgramsResponseSchema = t.Object({
  data: t.Optional(t.Array(GetAmplifyProgramsResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetBotsResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      max_bots: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetBroadcastChatResponseSchema = t.Object({
  data: t.Optional(t.Array(BroadcastChatMessageSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetBroadcastResponseSchema = t.Object({
  data: t.Optional(BroadcastSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetCallResponseSchema = t.Object({
  data: t.Optional(CallSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetChatConversationEventsResponseSchema = t.Object({
  data: t.Optional(t.Array(ChatMessageEventSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      conversation_key_events: t.Optional(t.Array(t.String())),
      has_more: t.Optional(t.Boolean()),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetChatConversationPinnedMessagesResponseSchema = t.Object({
  data: t.Optional(t.Array(ChatPinnedMessageSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetChatConversationResponseSchema = t.Object({
  data: t.Optional(ChatConversationSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetChatConversationsResponseSchema = t.Object({
  data: t.Optional(t.Array(ChatConversationSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      has_message_requests: t.Optional(t.Boolean()),
      has_more: t.Optional(t.Boolean()),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetChatGroupAdminRequestsResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
      total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const GetChatGroupInviteResponseSchema = t.Object({
  data: t.Optional(ChatGroupInviteSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetChatMessageRequestResponseSchema = t.Object({
  data: t.Optional(ChatMessageRequestDetailSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetChatMessageRequestsResponseSchema = t.Object({
  data: t.Optional(t.Array(ChatMessageRequestSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
      total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const GetChatModeratorsResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetChatMutedUsersResponseSchema = t.Object({
  data: t.Optional(t.Array(BroadcastChatMuteSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetChatSettingsResponseSchema = t.Object({
  data: t.Optional(ChatSettingsSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetCommunitiesByIdResponseSchema = t.Object({
  data: t.Optional(CommunitySchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetComplianceJobsByIdResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetComplianceJobsResponseSchema = t.Object({
  data: t.Optional(t.Array(ComplianceJobSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetConnectionHistoryResponseSchema = t.Object({
  data: t.Optional(t.Array(ConnectionSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetDeveloperAccountResponseDataSchema = t.Object({
  account_id: t.String({ description: 'Unique identifier of the developer account.' }),
  created_at: t.String({ description: 'Creation time of the account (ISO 8601).' }),
  name: t.String({ description: 'Display name of the developer account.' }),
})

export const GetDeveloperAccountResponseSchema = t.Object({
  data: t.Optional(GetDeveloperAccountResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetDirectMessagesEventsByConversationIdResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetDirectMessagesEventsByIdResponseSchema = t.Object({
  data: t.Optional(DmEventSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetDirectMessagesEventsByParticipantIdResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetDirectMessagesEventsResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const ListFollowerCountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The number of users who follow this List.',
})

export const ListMemberCountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The number of members in this List.',
})

export const ListSchema = t.Object({
  created_at: t.Optional(t.String()),
  description: t.Optional(t.String()),
  follower_count: t.Optional(ListFollowerCountSchema),
  id: t.Optional(t.String()),
  member_count: t.Optional(ListMemberCountSchema),
  name: t.Optional(t.String()),
  owner_id: t.Optional(t.String()),
  private: t.Optional(t.Boolean()),
})

export const GetListsByIdResponseSchema = t.Object({
  data: t.Optional(ListSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetListsFollowersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetListsMembersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetListsPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const MediaAnalyticsTimestampedMetricsSchema = t.Array(
  t.Object({
    metrics: t.Optional(
      t.Union([
        t.Object(
          {
            cta_url_clicks: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            cta_watch_clicks: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            play_from_tap: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            playback25: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            playback50: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            playback75: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            playback_complete: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            playback_start: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            video_views: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
            watch_time_ms: t.Optional(
              t.Union([
                t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
          },
        ),
        t.Null(),
      ]),
    ),
    timestamp: t.Optional(
      t.Union([
        t.String({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' }),
        t.Null(),
      ]),
    ),
  }),
  { description: 'Time-bucketed video metrics for the media, one entry per granularity bucket.' },
)

export const MediaAnalyticsSchema = t.Object({
  cta_url_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cta_watch_clicks: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  media_key: t.Optional(t.String()),
  play_from_tap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playback25: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playback50: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playback75: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playback_complete: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  playback_start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  timestamp: t.Optional(t.String()),
  timestamped_metrics: t.Optional(MediaAnalyticsTimestampedMetricsSchema),
  video_views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  watch_time_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GetMediaAnalyticsResponseSchema = t.Object({
  data: t.Optional(t.Array(MediaAnalyticsSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetMediaByMediaKeyResponseSchema = t.Object({
  data: t.Optional(MediaSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetMediaByMediaKeysResponseSchema = t.Object({
  data: t.Optional(t.Array(MediaSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = t.Object(
  {
    description: t.String({
      description: 'Human readable name, localized to `lang` when a translation exists.',
    }),
    id: t.Integer({
      maximum: 9007199254740991,
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
  },
  { additionalProperties: false },
)

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = t.Object(
  {
    description: t.String({
      description: 'Human readable name, localized to `lang` when a translation exists.',
    }),
    id: t.Integer({
      maximum: 9007199254740991,
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
  },
  { additionalProperties: false },
)

export const GetMediaLibraryCategoriesResponseDataSchema = t.Object({
  advertiser_categories: t.Array(GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema, {
    description: 'Advertiser categories that can be blocked.',
  }),
  video_categories: t.Array(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema, {
    description: 'Video categories a library item can be assigned.',
  }),
})

export const GetMediaLibraryCategoriesResponseSchema = t.Object({
  data: t.Optional(GetMediaLibraryCategoriesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetMediaUploadStatusResponseDataImageSchema = t.Object(
  {
    h: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Height in pixels.' })),
    image_type: t.Optional(t.String({ description: 'MIME type of the uploaded image.' })),
    w: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Width in pixels.' })),
  },
  { additionalProperties: false },
)

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = t.Object(
  {
    check_after_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Processing completion percentage.' }),
    ),
    state: t.Optional(
      t.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { additionalProperties: false },
)

export const GetMediaUploadStatusResponseDataVideoSchema = t.Object(
  { video_type: t.Optional(t.String({ description: 'MIME type of the processed video.' })) },
  { additionalProperties: false },
)

export const GetMediaUploadStatusResponseDataSchema = t.Object({
  expires_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: t.String({ description: 'Unique identifier of the media.' }),
  image: t.Optional(GetMediaUploadStatusResponseDataImageSchema),
  media_key: t.Optional(t.String({ description: 'The media key for the uploaded media.' })),
  processing_info: t.Optional(GetMediaUploadStatusResponseDataProcessingInfoSchema),
  size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total size of the media in bytes.' }),
  ),
  video: t.Optional(GetMediaUploadStatusResponseDataVideoSchema),
})

export const GetMediaUploadStatusResponseSchema = t.Object({
  data: t.Optional(GetMediaUploadStatusResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const NewsClusterPostsResultsSchema = t.Array(
  t.Object(
    { post_id: t.String({ description: 'Unique identifier of the Post.' }) },
    { description: "A Post belonging to this news story's cluster." },
  ),
)

export const NewsSchema = t.Object({
  category: t.Optional(t.String()),
  cluster_posts_results: t.Optional(NewsClusterPostsResultsSchema),
  contexts: t.Optional(t.Object({})),
  disclaimer: t.Optional(t.String()),
  hook: t.Optional(t.String()),
  id: t.Optional(t.String()),
  keywords: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const GetNewsResponseSchema = t.Object({
  data: t.Optional(NewsSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetPostDraftsResponseDataMediaSchema = t.Object(
  {
    media_ids: t.Array(t.String(), { description: 'Media IDs attached to the Post, in order.' }),
    tagged_user_ids: t.Optional(
      t.Array(t.String(), { description: 'IDs of the users tagged in any of the media.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetPostDraftsResponseDataReplySchema = t.Object(
  {
    exclude_reply_user_ids: t.Optional(
      t.Array(t.String(), { description: 'IDs of the users the reply does not mention.' }),
    ),
    in_reply_to_tweet_id: t.String({ description: 'The ID of the Post the draft replies to.' }),
  },
  { additionalProperties: false },
)

export const GetPostDraftsResponseDataThreadMediaSchema = t.Object(
  {
    media_ids: t.Array(t.String(), { description: 'Media IDs attached to the Post, in order.' }),
    tagged_user_ids: t.Optional(
      t.Array(t.String(), { description: 'IDs of the users tagged in any of the media.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetPostDraftsResponseDataThreadSchema = t.Object(
  {
    media: t.Optional(GetPostDraftsResponseDataThreadMediaSchema),
    quote_tweet_id: t.Optional(t.String({ description: 'The ID of the Post this Post quotes.' })),
    text: t.String({ description: 'The text of the Post. Empty when it only has media.' }),
  },
  { additionalProperties: false },
)

export const GetPostDraftsResponseDataSchema = t.Object({
  created_at: t.Optional(t.String({ description: 'When the draft was saved (RFC 3339).' })),
  id: t.String({ pattern: '^[0-9]{1,19}$', description: 'Unique identifier of the draft.' }),
  made_with_ai: t.Optional(
    t.Boolean({ description: 'Whether the draft discloses AI-generated media.' }),
  ),
  media: t.Optional(GetPostDraftsResponseDataMediaSchema),
  paid_partnership: t.Optional(
    t.Boolean({ description: 'Whether the draft discloses a paid partnership.' }),
  ),
  quote_tweet_id: t.Optional(t.String({ description: 'The ID of the Post this Post quotes.' })),
  reply: t.Optional(GetPostDraftsResponseDataReplySchema),
  text: t.String({ description: 'The text of the draft. Empty for a draft that only has media.' }),
  thread: t.Optional(
    t.Array(GetPostDraftsResponseDataThreadSchema, {
      description:
        'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
    }),
  ),
  unsupported_content: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'text_formatting',
          'inline_media',
          'media_tags',
          'possibly_sensitive',
          'attachment',
          'cashtag_attachment',
        ],
        { default: undefined },
      ),
      {
        description:
          'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
      },
    ),
  ),
  updated_at: t.Optional(t.String({ description: 'When the draft last changed (RFC 3339).' })),
})

export const GetPostDraftsResponseSchema = t.Object({
  data: t.Optional(t.Array(GetPostDraftsResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetPostsAnalyticsResponseSchema = t.Object({
  data: t.Optional(t.Array(AnalyticsSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetPostsByIdResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetPostsByIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetPostsCountsAllResponseDataSchema = t.Object({
  end: t.String({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of Posts in the bucket.',
  }),
  start: t.String({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
})

export const GetPostsCountsAllResponseSchema = t.Object({
  data: t.Optional(t.Array(GetPostsCountsAllResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      total_post_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
})

export const GetPostsCountsRecentResponseDataSchema = t.Object({
  end: t.String({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of Posts in the bucket.',
  }),
  start: t.String({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
})

export const GetPostsCountsRecentResponseSchema = t.Object({
  data: t.Optional(t.Array(GetPostsCountsRecentResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      total_post_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
})

export const GetPostsLikingUsersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetPostsQuotedPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetPostsRepostedByResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetPostsRepostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetRegionResponseSchema = t.Object({
  region: t.UnionEnum(['us-east-1', 'us-west-2'], {
    description: 'Ingest region. Pass it as `region` when creating a stream source.',
    default: undefined,
  }),
})

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = t.Object(
  {
    client_app_id: t.Optional(
      t.String({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of rules configured for the client application.',
    }),
  },
  { additionalProperties: false },
)

export const GetRuleCountsResponseDataClientAppRulesCountSchema = t.Object(
  {
    client_app_id: t.Optional(
      t.String({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of rules configured for the client application.',
    }),
  },
  { additionalProperties: false },
)

export const GetRuleCountsResponseDataSchema = t.Object({
  all_project_client_apps: t.Optional(
    t.Array(GetRuleCountsResponseDataAllProjectClientAppsSchema, {
      description: 'Per-client-app rule counts across the project.',
    }),
  ),
  cap_per_client_app: t.String({
    description: 'Maximum number of rules allowed per client application.',
  }),
  cap_per_project: t.String({ description: 'Maximum number of rules allowed across the project.' }),
  client_app_rules_count: GetRuleCountsResponseDataClientAppRulesCountSchema,
  project_rules_count: t.String({
    description: 'Number of rules across every client application in the project.',
  }),
})

export const GetRuleCountsResponseSchema = t.Object({
  data: t.Optional(GetRuleCountsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetRulesResponseDataSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of the rule.' })),
  tag: t.Optional(t.String({ description: 'Optional caller-defined label for the rule.' })),
  value: t.Optional(t.String({ description: "The rule's filter expression." })),
})

export const GetRulesResponseSchema = t.Object({
  data: t.Optional(t.Array(GetRulesResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetScheduledBroadcastResponseDataSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean({ description: 'Whether replay is enabled.' })),
  broadcast_id: t.Optional(
    t.String({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' }),
  ),
  chat_option: t.Optional(
    t.String({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description.' })),
  locale: t.Optional(t.String({ description: 'Optional locale.' })),
  manual_publish: t.Optional(
    t.Boolean({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: t.Optional(
    t.String({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: t.Optional(
    t.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
  ),
  scheduled_end_ms: t.Optional(
    t.String({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' }),
  ),
  scheduled_start_ms: t.Optional(
    t.String({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' }),
  ),
  source_id: t.Optional(
    t.String({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: t.Optional(t.String({ description: 'Deprecated: always null for new schedules.' })),
  thumbnail_media_id: t.Optional(t.String({ description: 'Optional pre-live slate media id.' })),
  title: t.Optional(t.String({ description: 'Broadcast title / status text.' })),
})

export const GetScheduledBroadcastResponseSchema = t.Object({
  data: t.Optional(GetScheduledBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ScheduledCallInviteesSchema = t.Array(
  t.Object(
    {
      id: t.String({ description: 'X user id of the invitee.' }),
      response: t.String({
        description: 'accepted, declined, tentative, or none for no answer yet.',
      }),
    },
    { description: 'Someone invited to a scheduled call, other than the organizer.' },
  ),
  { description: 'Everyone invited, except the organizer. Not set for linked calendars.' },
)

export const ScheduledCallSchema = t.Object({
  calendar: t.Optional(
    t.String({
      description:
        'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
    }),
  ),
  call_id: t.Optional(t.String({ description: 'The X call people join; also its join secret.' })),
  description: t.Optional(t.String({ description: 'What the call is about.' })),
  end_time: t.Optional(t.String({ description: 'End of this occurrence (RFC 3339).' })),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
    }),
  ),
  invitees: t.Optional(ScheduledCallInviteesSchema),
  join_url: t.Optional(t.String({ description: 'Link people open to join the call on X.' })),
  occurrence_start_time: t.Optional(
    t.String({
      description:
        "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
    }),
  ),
  organizer_id: t.Optional(t.String({ description: "X user id of the call's organizer." })),
  recurrence: t.Optional(
    t.String({ description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.' }),
  ),
  start_time: t.Optional(t.String({ description: 'Start of this occurrence (RFC 3339).' })),
  status: t.Optional(
    t.String({ description: 'scheduled, or cancelled for a cancelled occurrence.' }),
  ),
  time_zone: t.Optional(t.String({ description: 'IANA time zone the recurrence follows.' })),
  title: t.Optional(t.String({ description: 'Title of the call.' })),
})

export const GetScheduledCallResponseSchema = t.Object({
  data: t.Optional(ScheduledCallSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetSourceResponseDataSchema = t.Object({
  created_at_ms: t.Optional(
    t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
  ),
  id: t.String({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: t.Optional(
    t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
  ),
  name: t.Optional(t.String({ description: 'Label for the source.' })),
  region: t.Optional(
    t.String({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: t.Optional(t.String({ description: 'Ingest URL.' })),
  rtmps_url: t.Optional(
    t.String({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
})

export const GetSourceResponseSchema = t.Object({
  data: t.Optional(GetSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetSourceStreamKeyResponseDataSchema = t.Object({
  id: t.String({ description: 'Source id.' }),
  stream_key: t.String({
    description: 'Stream key. A credential: anyone with it can stream to the source.',
  }),
})

export const GetSourceStreamKeyResponseSchema = t.Object({
  data: t.Optional(GetSourceStreamKeyResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetSpacesBuyersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SpaceHostIdsSchema = t.Array(t.String(), {
  description: 'A list of unique identifiers of the Users who host this Space.',
})

export const SpaceInvitedUserIdsSchema = t.Array(t.String(), {
  description: 'A list of unique identifiers of the Users invited to this Space.',
})

export const SpaceSpeakerIdsSchema = t.Array(t.String(), {
  description: 'A list of unique identifiers of the Users who are speakers in this Space.',
})

export const SpaceTopicIdsSchema = t.Array(t.String(), {
  description: 'A list of unique identifiers of the Topics associated with this Space.',
})

export const SpaceSchema = t.Object({
  created_at: t.Optional(t.Date()),
  creator_id: t.Optional(t.String()),
  ended_at: t.Optional(t.Date()),
  host_ids: t.Optional(SpaceHostIdsSchema),
  id: t.Optional(t.String()),
  invited_user_ids: t.Optional(SpaceInvitedUserIdsSchema),
  is_ticketed: t.Optional(t.Boolean()),
  lang: t.Optional(t.String()),
  participant_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  scheduled_start: t.Optional(t.Date()),
  speaker_ids: t.Optional(SpaceSpeakerIdsSchema),
  started_at: t.Optional(t.Date()),
  state: t.Optional(t.String()),
  subscriber_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.Optional(t.String()),
  topic_ids: t.Optional(SpaceTopicIdsSchema),
  updated_at: t.Optional(t.Date()),
})

export const GetSpacesByCreatorIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetSpacesByIdResponseSchema = t.Object({
  data: t.Optional(SpaceSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetSpacesByIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetSpacesPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const TrendSchema = t.Object({
  trend_name: t.Optional(t.String()),
  tweet_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const GetTrendsByWoeidResponseSchema = t.Object({
  data: t.Optional(t.Array(TrendSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(t.Object({ location: t.Optional(t.Object({})) })),
})

export const TrendLocationSchema = t.Object({
  country: t.Optional(
    t.String({
      description:
        'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
    }),
  ),
  country_code: t.Optional(
    t.String({
      description:
        "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
    }),
  ),
  name: t.Optional(t.String({ description: "The location's name." })),
  parent_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
    }),
  ),
  place_type: t.Optional(
    t.String({
      description:
        'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
    }),
  ),
  woeid: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`.",
    }),
  ),
})

export const GetTrendsLocationsResponseSchema = t.Object({
  data: t.Optional(t.Array(TrendLocationSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const PersonalizedTrendSchema = t.Object({
  category: t.Optional(t.String()),
  post_count: t.Optional(t.String()),
  trend_name: t.Optional(t.String()),
  trending_since: t.Optional(t.String()),
})

export const GetTrendsPersonalizedTrendsResponseSchema = t.Object({
  data: t.Optional(t.Array(PersonalizedTrendSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsageCreditsResponseDataFreeGrantsSchema = t.Object(
  {
    amount: t.Number({ description: 'USD remaining in this free grant.' }),
    expires_at: t.Optional(
      t.String({
        description:
          'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetUsageCreditsResponseDataSchema = t.Object({
  free_balance: t.Number({ description: 'USD remaining across unexpired free grants.' }),
  free_grants: t.Array(GetUsageCreditsResponseDataFreeGrantsSchema, {
    description: 'Unexpired free grants, soonest expiry first.',
  }),
  prepaid_balance: t.Number({
    description:
      'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
  }),
  total_balance: t.Number({
    description:
      'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
  }),
})

export const GetUsageCreditsResponseSchema = t.Object({
  data: t.Optional(GetUsageCreditsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UsageDailyClientAppUsageSchema = t.Array(
  t.Object(
    {
      client_app_id: t.Optional(
        t.Union([t.String({ description: 'Unique identifier of the client app.' }), t.Null()]),
      ),
      usage: t.Optional(
        t.Array(
          t.Object(
            {
              date: t.String({
                description: 'The day of the usage entry, as an ISO 8601 date-time.',
              }),
              usage: t.Optional(
                t.Union([t.String({ description: 'Number of Posts used on this day.' }), t.Null()]),
              ),
            },
            { description: "A single day's usage entry." },
          ),
          { description: 'Daily usage entries for this client app.' },
        ),
      ),
      usage_result_count: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of daily usage entries returned for this client app.',
      }),
    },
    { description: 'Per-client-app daily Post usage entry.' },
  ),
  { description: "Per-client-app daily Post usage for the caller's project." },
)

export const UsageDailyProjectUsageSchema = t.Object(
  {
    project_id: t.Optional(
      t.Union([t.String({ description: 'Unique identifier of the project.' }), t.Null()]),
    ),
    usage: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              date: t.String({
                description: 'The day of the usage entry, as an ISO 8601 date-time.',
              }),
              usage: t.Optional(
                t.Union([t.String({ description: 'Number of Posts used on this day.' }), t.Null()]),
              ),
            },
            { description: "A single day's usage entry." },
          ),
          { description: 'Daily usage entries for the project.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: "Project-level daily Post usage for the caller's project." },
)

export const UsageSchema = t.Object({
  cap_reset_day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  daily_client_app_usage: t.Optional(UsageDailyClientAppUsageSchema),
  daily_project_usage: t.Optional(UsageDailyProjectUsageSchema),
  project_cap: t.Optional(t.String()),
  project_id: t.Optional(t.String()),
  project_usage: t.Optional(t.String()),
})

export const GetUsageResponseSchema = t.Object({
  data: t.Optional(UsageSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUserBroadcastResponseDataBroadcastSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Whether a replay is available.' })),
    broadcast_id: t.Optional(t.String({ description: 'Broadcast id.' })),
    chat_option: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: t.Optional(
      t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
    ),
    end_ms: t.Optional(
      t.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video height in pixels.' }),
    ),
    id: t.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: t.Optional(t.String({ description: 'Thumbnail URL.' })),
    image_url_medium: t.Optional(t.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: t.Optional(t.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: t.Optional(
      t.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: t.Optional(t.String({ description: 'Broadcast language.' })),
    media_id: t.Optional(t.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: t.Optional(t.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: t.Optional(
      t.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: t.Optional(
      t.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: t.Optional(
      t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: t.Optional(
      t.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Broadcast title.' })),
    total_watched: t.Optional(t.String({ description: 'Total viewers (decimal string).' })),
    total_watching: t.Optional(t.String({ description: 'Current viewers (decimal string).' })),
    tweet_id: t.Optional(t.String({ description: 'Id of the Post announcing the broadcast.' })),
    twitter_user_id: t.Optional(t.String({ description: "Owner's user id." })),
    updated_at_ms: t.Optional(
      t.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video width in pixels.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetUserBroadcastResponseDataSchema = t.Object({
  broadcast: GetUserBroadcastResponseDataBroadcastSchema,
})

export const GetUserBroadcastResponseSchema = t.Object({
  data: t.Optional(GetUserBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUserSourceResponseDataSourceCreationOriginSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const GetUserSourceResponseDataSourceVideoServiceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const GetUserSourceResponseDataSourceSchema = t.Object(
  {
    creation_origin: t.Optional(GetUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: t.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: t.Optional(t.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: t.Optional(
      t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: t.Optional(t.String({ description: 'Label for the source.' })),
    owner_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: t.Optional(
      t.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: t.Optional(t.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: t.Optional(t.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: t.Optional(t.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: t.Optional(GetUserSourceResponseDataSourceVideoServiceSchema),
  },
  { additionalProperties: false },
)

export const GetUserSourceResponseDataSchema = t.Object({
  source: GetUserSourceResponseDataSourceSchema,
})

export const GetUserSourceResponseSchema = t.Object({
  data: t.Optional(GetUserSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsersAffiliatesResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersBlockingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersBookmarkFoldersResponseDataSchema = t.Object({
  id: t.String({ description: 'Unique identifier of the bookmark folder.' }),
  name: t.String({ description: 'Display name of the bookmark folder.' }),
})

export const GetUsersBookmarkFoldersResponseSchema = t.Object({
  data: t.Optional(t.Array(GetUsersBookmarkFoldersResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsersBookmarksByFolderIdResponseSchema = t.Object({
  data: t.Optional(
    t.Array(t.Object({ id: PostIdSchema }), {
      description: 'The Posts in this bookmark folder, by ID.',
    }),
  ),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsersBookmarksResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersByIdResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetUsersByIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetUsersByUsernameResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetUsersByUsernamesResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetUsersFollowedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersFollowersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersFollowingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersLikedPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersListMembershipsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersMeFollowersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersMeFollowingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersMeResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
})

export const GetUsersMentionsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(t.String({ description: 'Most recent ID in the data array.' })),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: t.Optional(t.String({ description: 'Oldest ID in the data array.' })),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersMutingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersOwnedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersPinnedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersPostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(t.String({ description: 'Most recent ID in the data array.' })),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: t.Optional(t.String({ description: 'Oldest ID in the data array.' })),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const PublicKeySchema = t.Object({
  identity_public_key_signature: t.Optional(t.String()),
  juicebox_config: t.Optional(t.Object({})),
  public_key: t.Optional(t.String()),
  public_key_version: t.Optional(t.String()),
  signing_public_key: t.Optional(t.String()),
  user_id: t.Optional(
    t.String({
      description:
        'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
    }),
  ),
})

export const GetUsersPublicKeyResponseSchema = t.Object({
  data: t.Optional(t.Array(PublicKeySchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsersPublicKeysResponseSchema = t.Object({
  data: t.Optional(t.Array(PublicKeySchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GetUsersRepostsOfMeResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetUsersTimelineResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(t.String({ description: 'Most recent ID in the data array.' })),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: t.Optional(t.String({ description: 'Oldest ID in the data array.' })),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const WebhookConfigSchema = t.Object({
  created_at: t.Optional(t.String()),
  id: t.Optional(t.String()),
  url: t.Optional(t.String()),
  valid: t.Optional(t.Boolean()),
})

export const GetWebhooksResponseSchema = t.Object({
  data: t.Optional(t.Array(WebhookConfigSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const GetWebhooksStreamLinksResponseDataSchema = t.Object({
  application_id: t.Optional(t.String({ description: 'The application ID' })),
  business_user_id: t.Optional(t.String({ description: 'The user ID' })),
  created_at: t.Optional(
    t.String({ description: 'The datetime the webhook was linked to the stream' }),
  ),
  fields: t.Optional(t.Array(t.String(), { description: 'Requested fields to be rendered' })),
  instance_id: t.Optional(
    t.String({ description: 'The stream ID associated with the FilteredStream instance' }),
  ),
  webhook_id: t.Optional(t.String({ description: 'The unique identifier for the webhook' })),
})

export const GetWebhooksStreamLinksResponseSchema = t.Object({
  data: t.Optional(t.Array(GetWebhooksStreamLinksResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const GoLiveScheduledBroadcastResponseDataSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean({ description: 'Whether replay is enabled.' })),
  broadcast_id: t.Optional(
    t.String({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' }),
  ),
  chat_option: t.Optional(
    t.String({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description.' })),
  locale: t.Optional(t.String({ description: 'Optional locale.' })),
  manual_publish: t.Optional(
    t.Boolean({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: t.Optional(
    t.String({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: t.Optional(
    t.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
  ),
  scheduled_end_ms: t.Optional(
    t.String({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' }),
  ),
  scheduled_start_ms: t.Optional(
    t.String({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' }),
  ),
  source_id: t.Optional(
    t.String({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: t.Optional(t.String({ description: 'Deprecated: always null for new schedules.' })),
  thumbnail_media_id: t.Optional(t.String({ description: 'Optional pre-live slate media id.' })),
  title: t.Optional(t.String({ description: 'Broadcast title / status text.' })),
})

export const GoLiveScheduledBroadcastResponseSchema = t.Object({
  data: t.Optional(GoLiveScheduledBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const HidePostsReplyRequestSchema = t.Object(
  { hidden: t.Boolean({ description: 'Whether the reply should be hidden.' }) },
  { additionalProperties: false },
)

export const HidePostsReplyResponseDataSchema = t.Object({
  hidden: t.Optional(t.Boolean({ description: 'Whether the reply is hidden.' })),
})

export const HidePostsReplyResponseSchema = t.Object({
  data: t.Optional(HidePostsReplyResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const InitializeChatGroupResponseDataSchema = t.Object({
  conversation_id: t.String({ description: 'Unique ID for the new group conversation.' }),
})

export const InitializeChatGroupResponseSchema = t.Object({
  data: t.Optional(InitializeChatGroupResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const InitializeMediaUploadRequestSchema = t.Object(
  {
    additional_owners: t.Optional(
      t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
        description: 'User ids granted access to the uploaded media.',
      }),
    ),
    media_category: t.Optional(
      t.UnionEnum(
        [
          'amplify_video',
          'tweet_gif',
          'tweet_image',
          'tweet_video',
          'dm_gif',
          'dm_image',
          'dm_video',
          'subtitles',
        ],
        { description: 'The media category of the upload.', default: undefined },
      ),
    ),
    media_type: t.Optional(
      t.UnionEnum(
        [
          'video/mp4',
          'video/webm',
          'video/mp2t',
          'video/quicktime',
          'text/srt',
          'text/vtt',
          'image/jpeg',
          'image/gif',
          'image/bmp',
          'image/png',
          'image/webp',
          'image/pjpeg',
          'image/tiff',
          'model/gltf-binary',
          'model/vnd.usdz+zip',
        ],
        { description: 'The type of media.', default: undefined },
      ),
    ),
    shared: t.Optional(t.Boolean({ description: 'Whether this media is shared or not.' })),
    total_bytes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 17179869184,
        description: 'The total size of the media upload in bytes.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const InitializeMediaUploadResponseDataSchema = t.Object({
  expires_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: t.String({ description: 'Unique identifier of the upload session.' }),
  media_key: t.Optional(t.String({ description: 'The media key for the uploaded media.' })),
})

export const InitializeMediaUploadResponseSchema = t.Object({
  data: t.Optional(InitializeMediaUploadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const JoinCallMediaAudioSchema = t.Object(
  {
    encoding: t.Optional(
      t.Literal('pcm16', {
        description: 'Audio encoding on the media WebSocket (PCM16 little-endian mono).',
      }),
    ),
    sample_rate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '8000, 16000, 24000 (default) or 48000.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JoinCallMediaSchema = t.Object(
  {
    audio: t.Optional(JoinCallMediaAudioSchema),
    type: t.Optional(
      t.Literal('websocket', {
        description: 'websocket (default): your agent over the media WebSocket.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JoinCallRequestSchema = t.Object(
  { media: t.Optional(JoinCallMediaSchema) },
  { additionalProperties: false },
)

export const JoinCallResponseDataCallSchema = t.Object(
  {
    conversation_id: t.Optional(
      t.String({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: t.Optional(t.String({ description: 'Creation time (RFC 3339).' })),
    host_id: t.Optional(t.String({ description: "X user id of the call's host." })),
    id: t.String({ description: 'Unique identifier of the call; also its join secret.' }),
    join_policy: t.Optional(
      t.String({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: t.Optional(t.String({ description: 'Link people open to join the call on X.' })),
    participant_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'People in the call right now.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the call.' })),
    viewer_may_join: t.Optional(
      t.Boolean({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const JoinCallResponseDataSchema = t.Object(
  {
    admission: t.Optional(
      t.String({
        description: 'immediate, or requires_approval when the host must admit the session.',
      }),
    ),
    call: t.Optional(JoinCallResponseDataCallSchema),
    expires_at: t.Optional(t.String({ description: 'When media_token expires (RFC 3339).' })),
    media_token: t.Optional(
      t.String({ description: 'Bearer token for media_url; single use, short-lived.' }),
    ),
    media_type: t.Optional(t.String({ description: 'websocket.' })),
    media_url: t.Optional(t.String({ description: 'Where to open the media WebSocket.' })),
    session_id: t.String({ description: 'Media session id.' }),
  },
  { additionalProperties: false },
)

export const JoinCallResponseSchema = t.Object({
  data: t.Optional(JoinCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const LeaveCallResponseDataSchema = t.Object(
  { left: t.Optional(t.Boolean({ description: 'Whether the user left the call.' })) },
  { additionalProperties: false },
)

export const LeaveCallResponseSchema = t.Object({
  data: t.Optional(LeaveCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnlikeComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  favorite: t.Object({ id: PostIdSchema, user_id: UserIdSchema }),
})

export const LikeComplianceSchemaSchema = t.Object({ delete: UnlikeComplianceSchemaSchema })

export const LikePostRequestSchema = t.Object(
  { tweet_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const LikePostResponseDataSchema = t.Object({
  liked: t.Boolean({ description: 'Whether the User likes the Post.' }),
})

export const LikePostResponseSchema = t.Object({
  data: t.Optional(LikePostResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ListBroadcastsResponseSchema = t.Object({
  data: t.Optional(t.Array(BroadcastSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const ListIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1146654567674912769',
  description: 'Unique identifier of a List',
})

export const ListLiveCategoriesResponseDataSchema = t.Object({
  id: t.String({
    description:
      'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
  }),
  name: t.String({ description: 'Display name, e.g. `Gaming`. Can change.' }),
})

export const ListLiveCategoriesResponseSchema = t.Object({
  data: t.Optional(t.Array(ListLiveCategoriesResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const ListScheduledBroadcastsResponseDataSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean({ description: 'Whether replay is enabled.' })),
  broadcast_id: t.Optional(
    t.String({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' }),
  ),
  chat_option: t.Optional(
    t.String({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description.' })),
  locale: t.Optional(t.String({ description: 'Optional locale.' })),
  manual_publish: t.Optional(
    t.Boolean({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: t.Optional(
    t.String({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: t.Optional(
    t.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
  ),
  scheduled_end_ms: t.Optional(
    t.String({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' }),
  ),
  scheduled_start_ms: t.Optional(
    t.String({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' }),
  ),
  source_id: t.Optional(
    t.String({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: t.Optional(t.String({ description: 'Deprecated: always null for new schedules.' })),
  thumbnail_media_id: t.Optional(t.String({ description: 'Optional pre-live slate media id.' })),
  title: t.Optional(t.String({ description: 'Broadcast title / status text.' })),
})

export const ListScheduledBroadcastsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListScheduledBroadcastsResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ListScheduledCallsResponseSchema = t.Object({
  data: t.Optional(t.Array(ScheduledCallSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const ListSourcesResponseDataSchema = t.Object({
  created_at_ms: t.Optional(
    t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
  ),
  id: t.String({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: t.Optional(
    t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
  ),
  name: t.Optional(t.String({ description: 'Label for the source.' })),
  region: t.Optional(
    t.String({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: t.Optional(t.String({ description: 'Ingest URL.' })),
  rtmps_url: t.Optional(
    t.String({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
})

export const ListSourcesResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSourcesResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const ListUserBroadcastsResponseDataBroadcastsSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Whether a replay is available.' })),
    broadcast_id: t.Optional(t.String({ description: 'Broadcast id.' })),
    chat_option: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: t.Optional(
      t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
    ),
    end_ms: t.Optional(
      t.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video height in pixels.' }),
    ),
    id: t.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: t.Optional(t.String({ description: 'Thumbnail URL.' })),
    image_url_medium: t.Optional(t.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: t.Optional(t.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: t.Optional(
      t.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: t.Optional(t.String({ description: 'Broadcast language.' })),
    media_id: t.Optional(t.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: t.Optional(t.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: t.Optional(
      t.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: t.Optional(
      t.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: t.Optional(
      t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: t.Optional(
      t.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Broadcast title.' })),
    total_watched: t.Optional(t.String({ description: 'Total viewers (decimal string).' })),
    total_watching: t.Optional(t.String({ description: 'Current viewers (decimal string).' })),
    tweet_id: t.Optional(t.String({ description: 'Id of the Post announcing the broadcast.' })),
    twitter_user_id: t.Optional(t.String({ description: "Owner's user id." })),
    updated_at_ms: t.Optional(
      t.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video width in pixels.' }),
    ),
  },
  { additionalProperties: false },
)

export const ListUserBroadcastsResponseDataNextTokenSchema = t.Object(
  { offset: t.String({ description: 'Pass as `pagination_token` to read the next page.' }) },
  { additionalProperties: false },
)

export const ListUserBroadcastsResponseDataSchema = t.Object({
  broadcasts: t.Array(ListUserBroadcastsResponseDataBroadcastsSchema),
  next_token: t.Optional(ListUserBroadcastsResponseDataNextTokenSchema),
})

export const ListUserBroadcastsResponseSchema = t.Object({
  data: t.Optional(ListUserBroadcastsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const ListUserSourcesResponseDataSourcesSchema = t.Object(
  {
    creation_origin: t.Optional(ListUserSourcesResponseDataSourcesCreationOriginSchema),
    creation_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: t.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: t.Optional(t.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: t.Optional(
      t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: t.Optional(t.String({ description: 'Label for the source.' })),
    owner_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: t.Optional(
      t.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: t.Optional(t.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: t.Optional(t.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: t.Optional(t.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: t.Optional(ListUserSourcesResponseDataSourcesVideoServiceSchema),
  },
  { additionalProperties: false },
)

export const ListUserSourcesResponseDataSchema = t.Object({
  sources: t.Array(ListUserSourcesResponseDataSourcesSchema),
})

export const ListUserSourcesResponseSchema = t.Object({
  data: t.Optional(ListUserSourcesResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const MarkChatConversationReadActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: MarkChatConversationReadActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const MarkChatConversationReadRequestSchema = t.Object({
  action_signatures: t.Optional(
    t.Array(MarkChatConversationReadActionSignaturesSchema, {
      description:
        'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
    }),
  ),
})

export const MarkChatConversationReadResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Whether the conversation was marked read.' }),
})

export const MarkChatConversationReadResponseSchema = t.Object({
  data: t.Optional(MarkChatConversationReadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MarkChatConversationUnreadResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Whether the conversation was marked unread.' }),
})

export const MarkChatConversationUnreadResponseSchema = t.Object({
  data: t.Optional(MarkChatConversationUnreadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MediaIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Media',
})

export const MediaUploadRequestSchema = t.Object(
  {
    additional_owners: t.Optional(
      t.String({ description: 'Comma-separated list of user IDs who can use this media.' }),
    ),
    media: t.Union([t.File(), t.String({ format: 'byte' })], {
      description:
        'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_category: t.UnionEnum(
      ['tweet_image', 'tweet_video', 'tweet_gif', 'dm_image', 'dm_video', 'dm_gif', 'subtitles'],
      { description: 'The category of the media being uploaded.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const MediaUploadResponseDataImageSchema = t.Object(
  {
    h: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Height in pixels.' })),
    image_type: t.Optional(t.String({ description: 'MIME type of the uploaded image.' })),
    w: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Width in pixels.' })),
  },
  { additionalProperties: false },
)

export const MediaUploadResponseDataProcessingInfoSchema = t.Object(
  {
    check_after_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Processing completion percentage.' }),
    ),
    state: t.Optional(
      t.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { additionalProperties: false },
)

export const MediaUploadResponseDataVideoSchema = t.Object(
  { video_type: t.Optional(t.String({ description: 'MIME type of the processed video.' })) },
  { additionalProperties: false },
)

export const MediaUploadResponseDataSchema = t.Object({
  expires_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: t.String({ description: 'Unique identifier of the media.' }),
  image: t.Optional(MediaUploadResponseDataImageSchema),
  media_key: t.Optional(t.String({ description: 'The media key for the uploaded media.' })),
  processing_info: t.Optional(MediaUploadResponseDataProcessingInfoSchema),
  size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total size of the media in bytes.' }),
  ),
  video: t.Optional(MediaUploadResponseDataVideoSchema),
})

export const MediaUploadResponseSchema = t.Object({
  data: t.Optional(MediaUploadResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MuteBroadcastChatUserRequestSchema = t.Object(
  {
    end_at_ms: t.Optional(
      t.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: t.Optional(
      t.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description: 'A chat message to remove while muting the user.',
      }),
    ),
    user_id: t.String({ pattern: '^[1-9][0-9]{0,18}$', description: 'The user to mute.' }),
  },
  { additionalProperties: false },
)

export const MuteBroadcastChatUserResponseDataSchema = t.Object({
  muted: t.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export const MuteBroadcastChatUserResponseSchema = t.Object({
  data: t.Optional(MuteBroadcastChatUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const MuteChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: MuteChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const MuteChatConversationRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(MuteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MuteChatConversationResponseDataSchema = t.Object({
  muted: t.Boolean({
    description: 'Whether the conversation is muted for the authenticated user.',
  }),
})

export const MuteChatConversationResponseSchema = t.Object({
  data: t.Optional(MuteChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MuteChatUserRequestSchema = t.Object(
  {
    broadcast_id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]{1,24}$',
        description:
          "A broadcast whose host's chats the user is muted in. Required with `message_id`.",
      }),
    ),
    end_at_ms: t.Optional(
      t.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: t.Optional(
      t.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description: 'A chat message in `broadcast_id` to remove while muting the user.',
      }),
    ),
    user_id: t.String({ pattern: '^[1-9][0-9]{0,18}$', description: 'The user to mute.' }),
  },
  { additionalProperties: false },
)

export const MuteChatUserResponseDataSchema = t.Object({
  muted: t.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export const MuteChatUserResponseSchema = t.Object({
  data: t.Optional(MuteChatUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const MuteUserRequestSchema = t.Object(
  { target_user_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const MuteUserResponseDataSchema = t.Object({
  muting: t.Boolean({ description: 'Whether the source User is muting the target User.' }),
})

export const MuteUserResponseSchema = t.Object({
  data: t.Optional(MuteUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const NoteInfoSchema = t.Object(
  {
    classification: t.Optional(
      t.Union([
        t.String({ description: 'How the noted Post was classified (snake_case).' }),
        t.Null(),
      ]),
    ),
    misleading_tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Reasons the noted Post may be misleading (snake_case).',
        }),
        t.Null(),
      ]),
    ),
    post_id: t.Optional(
      t.Union([
        t.String({ description: 'Unique identifier of the Post this note is about.' }),
        t.Null(),
      ]),
    ),
    rating_status: t.Optional(
      t.Union([t.String({ description: 'Current rating status of the note.' }), t.Null()]),
    ),
    text: t.Optional(
      t.Union([t.String({ description: 'The text of the Community Note.' }), t.Null()]),
    ),
    trustworthy_sources: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the note cites trustworthy sources.' }),
        t.Null(),
      ]),
    ),
  },
  { description: "Details about the Community Note's content, classification and source." },
)

export const NoteScoringStatusSchema = t.Object(
  {
    has_access: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether the caller has access to the scoring details.' }),
        t.Null(),
      ]),
    ),
    rating_counts_per_model: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              model_name: t.Optional(
                t.Union([t.String({ description: 'Name of the scoring model.' }), t.Null()]),
              ),
              value: t.Optional(
                t.Union([
                  t.Object(
                    {
                      negative_factor_bucket_counts: t.Optional(
                        t.Union([
                          t.Object(
                            {
                              helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          t.Null(),
                        ]),
                      ),
                      neutral_factor_bucket_counts: t.Optional(
                        t.Union([
                          t.Object(
                            {
                              helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          t.Null(),
                        ]),
                      ),
                      positive_factor_bucket_counts: t.Optional(
                        t.Union([
                          t.Object(
                            {
                              helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                              not_helpful_tag_counts: t.Optional(
                                t.Union([
                                  t.Array(
                                    t.Object(
                                      {
                                        tag_count: t.Optional(
                                          t.Union([
                                            t.Integer({
                                              format: 'int64',
                                              maximum: 9007199254740991,
                                            }),
                                            t.Null(),
                                          ]),
                                        ),
                                        tag_name: t.Optional(t.Union([t.String(), t.Null()])),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  t.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: t.Optional(
                                t.Union([
                                  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                                  t.Null(),
                                ]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          t.Null(),
                        ]),
                      ),
                    },
                    { description: 'Per-factor bucket counts for a scoring model.' },
                  ),
                  t.Null(),
                ]),
              ),
            },
            { description: 'Rating counts for one scoring model.' },
          ),
          { description: 'Rating counts broken down per scoring model.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'Per-model scoring breakdown for the Community Note.' },
)

export const NoteTestResultSchema = t.Object(
  {
    evaluation_outcome: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              evaluator_score_bucket: t.String({
                description: 'The score bucket the evaluator assigned.',
              }),
              evaluator_type: t.String({
                description: 'The type of evaluator that produced this outcome.',
              }),
            },
            { description: "A single evaluator's outcome for a Community Note." },
          ),
          { description: 'Per-evaluator outcomes for the note.' },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'AI evaluation results for the Community Note (returned in test mode).' },
)

export const NoteSchema = t.Object({
  id: t.Optional(t.String()),
  info: t.Optional(NoteInfoSchema),
  scoring_status: t.Optional(NoteScoringStatusSchema),
  status: t.Optional(t.String()),
  test_result: t.Optional(NoteTestResultSchema),
})

export const NoteIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Note',
})

export const PinListRequestSchema = t.Object(
  { list_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const PinListResponseDataSchema = t.Object({
  pinned: t.Boolean({
    description: 'Indicates whether the List is pinned by the authenticated user.',
  }),
})

export const PinListResponseSchema = t.Object({
  data: t.Optional(PinListResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const PostComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  quote_tweet_id: t.Optional(PostIdSchema),
  tweet: t.Object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export const PostDeleteComplianceSchemaSchema = t.Object({ delete: PostComplianceSchemaSchema })

export const PostTakedownComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  quote_tweet_id: t.Optional(PostIdSchema),
  tweet: t.Object({ author_id: UserIdSchema, id: PostIdSchema }),
  withheld_in_countries: t.Array(CountryCodeSchema, { minItems: 1 }),
})

export const PostWithheldComplianceSchemaSchema = t.Object({
  withheld: PostTakedownComplianceSchemaSchema,
})

export const PostDropComplianceSchemaSchema = t.Object({ drop: PostComplianceSchemaSchema })

export const PostUndropComplianceSchemaSchema = t.Object({ undrop: PostComplianceSchemaSchema })

export const PostEditComplianceObjectSchemaSchema = t.Object({
  edit_tweet_ids: t.Array(PostIdSchema, { minItems: 1 }),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  initial_tweet_id: PostIdSchema,
  tweet: t.Object({ id: PostIdSchema }),
})

export const PostEditComplianceSchemaSchema = t.Object({
  tweet_edit: PostEditComplianceObjectSchemaSchema,
})

export const PostComplianceDataSchema = t.Union(
  [
    PostDeleteComplianceSchemaSchema,
    PostWithheldComplianceSchemaSchema,
    PostDropComplianceSchemaSchema,
    PostUndropComplianceSchemaSchema,
    PostEditComplianceSchemaSchema,
  ],
  { description: 'Tweet compliance data.' },
)

export const PostNoticeSchema = t.Object({
  application: t.String({
    example: 'apply',
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  }),
  details: t.Optional(t.String({ description: 'Information shown on the Tweet label' })),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  event_type: t.String({ example: 'misleading', description: 'The type of label on the Tweet' }),
  extended_details_url: t.Optional(
    t.String({ description: 'Link to more information about this kind of label' }),
  ),
  label_title: t.Optional(t.String({ description: 'Title/header of the Tweet label' })),
  tweet: t.Object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export const PostNoticeSchemaSchema = t.Object({ public_tweet_notice: PostNoticeSchema })

export const PostUnviewableSchema = t.Object({
  application: t.String({
    example: 'apply',
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  }),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  tweet: t.Object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export const PostUnviewableSchemaSchema = t.Object({
  public_tweet_unviewable: PostUnviewableSchema,
})

export const PostLabelDataSchema = t.Union([PostNoticeSchemaSchema, PostUnviewableSchemaSchema], {
  description: 'Tweet label data.',
})

export const PublicKeyIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a PublicKey',
})

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const RejectChatGroupAdminRequestActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const RejectChatGroupAdminRequestRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(RejectChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RejectChatGroupAdminRequestResponseDataSchema = t.Object({
  rejected: t.Boolean({ description: 'Whether the admin request was rejected.' }),
})

export const RejectChatGroupAdminRequestResponseSchema = t.Object({
  data: t.Optional(RejectChatGroupAdminRequestResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const RejectChatGroupJoinRequestsActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const RejectChatGroupJoinRequestsRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(RejectChatGroupJoinRequestsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of user IDs whose join requests to reject.',
    }),
  },
  { additionalProperties: false },
)

export const RejectChatGroupJoinRequestsResponseDataSchema = t.Object({
  rejected: t.Boolean({ description: 'Whether the join requests were rejected.' }),
})

export const RejectChatGroupJoinRequestsResponseSchema = t.Object({
  data: t.Optional(RejectChatGroupJoinRequestsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const RemoveChatGroupAdminsActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const RemoveChatGroupAdminsRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(RemoveChatGroupAdminsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of admin user IDs to revoke admin rights from.',
    }),
  },
  { additionalProperties: false },
)

export const RemoveChatGroupAdminsResponseDataSchema = t.Object({
  removed: t.Boolean({ description: 'Whether the admins were removed.' }),
})

export const RemoveChatGroupAdminsResponseSchema = t.Object({
  data: t.Optional(RemoveChatGroupAdminsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const RemoveChatGroupMembersActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema = t.Object(
  {
    encrypted_conversation_key: t.String({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: t.String({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: t.String({ description: 'Participant user ID.' }),
  },
)

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = t.Object({
  base64_encoded_encrypted_edit_message_key: t.Optional(
    t.String({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    }),
  ),
  base64_encoded_encrypted_message_key: t.Optional(
    t.String({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    }),
  ),
  base64_encoded_encrypted_pmk: t.Optional(
    t.String({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    }),
  ),
  message_sequence_id: t.String({ description: 'Sequence ID of the message the key belongs to.' }),
  pme_sequence_id: t.Optional(t.String({ description: "Sequence ID of the key's origin event." })),
})

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = t.Object({
  base64_encoded_key_rotation: t.Optional(
    t.String({ description: 'Base64-encoded key rotation payload.' }),
  ),
  conversation_key_version: t.Optional(
    t.String({ description: 'Version of the new rotated conversation key.' }),
  ),
  conversation_participant_keys: t.Optional(
    t.Array(RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema, {
      description: 'Encrypted conversation keys for each participant.',
    }),
  ),
  encrypted_avatar: t.Optional(
    t.String({ description: 'Re-encrypted group avatar with new conversation key.' }),
  ),
  encrypted_description: t.Optional(
    t.String({ description: 'Re-encrypted group description with new conversation key.' }),
  ),
  encrypted_title: t.Optional(
    t.String({ description: 'Re-encrypted group title with new conversation key.' }),
  ),
  rotated_pmk_bundle: t.Optional(
    t.Array(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema, {
      description: 'Pin keys re-wrapped with the rotated conversation key.',
    }),
  ),
})

export const RemoveChatGroupMembersRequestSchema = t.Object({
  action_signatures: t.Optional(
    t.Array(RemoveChatGroupMembersActionSignaturesSchema, {
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  group_key_rotation_data: t.Optional(RemoveChatGroupMembersGroupKeyRotationDataSchema),
  user_ids: t.Array(t.String(), {
    minItems: 1,
    description: 'List of user IDs to remove from the group conversation.',
  }),
})

export const RemoveChatGroupMembersResponseDataSchema = t.Object({
  removed: t.Boolean({ description: 'Whether the members were removed.' }),
})

export const RemoveChatGroupMembersResponseSchema = t.Object({
  data: t.Optional(RemoveChatGroupMembersResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RemoveChatModeratorResponseDataSchema = t.Object({
  moderator_user_ids: t.Array(t.String(), {
    description: 'The user IDs currently appointed as chat moderators.',
  }),
})

export const RemoveChatModeratorResponseSchema = t.Object({
  data: t.Optional(RemoveChatModeratorResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RemoveListsMemberByUserIdResponseDataSchema = t.Object({
  is_member: t.Boolean({ description: 'Indicates whether the user is a member of the List.' }),
})

export const RemoveListsMemberByUserIdResponseSchema = t.Object({
  data: t.Optional(RemoveListsMemberByUserIdResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RemoveMediaFromLibraryRequestSchema = t.Object({})

export const RemoveMediaFromLibraryResponseDataSchema = t.Object({
  deleted: t.Boolean({ description: 'Whether the library item was removed.' }),
})

export const RemoveMediaFromLibraryResponseSchema = t.Object({
  data: t.Optional(RemoveMediaFromLibraryResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RepostPostRequestSchema = t.Object(
  { tweet_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const RepostPostResponseDataSchema = t.Object({
  rest_id: t.String({ description: 'The ID of the reposted Post.' }),
  retweeted: t.Boolean({ description: 'Indicates whether the user reposted the Post.' }),
})

export const RepostPostResponseSchema = t.Object({
  data: t.Optional(RepostPostResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RespondToScheduledCallRequestSchema = t.Object(
  {
    occurrence_start_time: t.Optional(
      t.String({
        pattern:
          '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(\\.\\d{1,9})?(Z|[+-]([01]\\d|2[0-3]):[0-5]\\d)$',
        description:
          'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
      }),
    ),
    response: t.UnionEnum(['accepted', 'declined', 'tentative'], {
      description: 'The answer to the invitation.',
      default: undefined,
    }),
    scope: t.Optional(
      t.UnionEnum(['all', 'this', 'this_and_following'], {
        description:
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const RespondToScheduledCallResponseDataSchema = t.Object(
  { response: t.Optional(t.String({ description: 'The answer now on the invitation.' })) },
  { additionalProperties: false },
)

export const RespondToScheduledCallResponseSchema = t.Object({
  data: t.Optional(RespondToScheduledCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RevokeBotTokenResponseDataSchema = t.Object({
  revoked: t.Boolean({ description: "Whether the bot's token was revoked." }),
})

export const RevokeBotTokenResponseSchema = t.Object({
  data: t.Optional(RevokeBotTokenResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RotateBotTokenRequestSchema = t.Object(
  {
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RotateBotTokenResponseDataSchema = t.Object({
  id: t.String({
    pattern: '^[0-9]{1,19}$',
    description: "Unique identifier of the bot's User account.",
  }),
  name: t.Optional(
    t.String({ description: "The bot's display name. May be absent for an org-only bot." }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), { description: 'Scopes granted to the new bearer token.' }),
  ),
  token: t.String({
    description:
      "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
  }),
  token_expires_at_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Expiry of the new bearer token, in epoch milliseconds.',
    }),
  ),
  username: t.Optional(
    t.String({
      description: "The bot's X handle (screen name). May be absent for an org-only bot.",
    }),
  ),
})

export const RotateBotTokenResponseSchema = t.Object({
  data: t.Optional(RotateBotTokenResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const RuleIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '120897978112909812',
  description: 'Unique identifier of this rule.',
})

export const RuleTagSchema = t.String({
  example: 'Non-retweeted coffee Posts',
  description: 'A tag meant for the labeling of user provided rules.',
})

export const RulesCountAllProjectClientAppsSchema = t.Array(
  t.Object(
    {
      client_app_id: t.Optional(
        t.Union([
          t.String({ description: 'Unique identifier of the client application.' }),
          t.Null(),
        ]),
      ),
      rule_count: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of rules configured for the client application.',
      }),
    },
    { description: 'A count of filtered-stream rules for a single client application.' },
  ),
)

export const RulesCountClientAppRulesCountSchema = t.Object(
  {
    client_app_id: t.Optional(
      t.Union([
        t.String({ description: 'Unique identifier of the client application.' }),
        t.Null(),
      ]),
    ),
    rule_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of rules configured for the client application.',
    }),
  },
  { description: 'A count of filtered-stream rules for a single client application.' },
)

export const RulesCountSchema = t.Object({
  all_project_client_apps: t.Optional(RulesCountAllProjectClientAppsSchema),
  cap_per_client_app: t.Optional(t.String()),
  cap_per_project: t.Optional(t.String()),
  client_app_rules_count: t.Optional(RulesCountClientAppRulesCountSchema),
  project_rules_count: t.Optional(t.String()),
})

export const ScheduleCallRequestSchema = t.Object(
  {
    description: t.Optional(t.String({ maxLength: 1000, description: 'What the call is about.' })),
    duration_minutes: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 44640,
        description: 'How long the call lasts, in minutes. Defaults to 30; at most 31 days.',
      }),
    ),
    invitee_ids: t.Optional(
      t.Array(t.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 25,
        description: 'X user ids of the people to invite.',
      }),
    ),
    notify_invitees: t.Optional(
      t.Boolean({ description: 'Whether invitees get an email about the call. Defaults to true.' }),
    ),
    recurrence: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
      }),
    ),
    start_time: t.String({
      pattern:
        '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(\\.\\d{1,9})?(Z|[+-]([01]\\d|2[0-3]):[0-5]\\d)$',
      description: 'When the call starts (RFC 3339); not in the past.',
    }),
    time_zone: t.Optional(
      t.String({
        maxLength: 64,
        description: 'IANA time zone the recurrence follows, such as America/Los_Angeles.',
      }),
    ),
    title: t.Optional(t.String({ maxLength: 100, description: 'Title invitees see.' })),
  },
  { additionalProperties: false },
)

export const ScheduleCallResponseDataInviteesSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'X user id of the invitee.' })),
    response: t.Optional(
      t.String({ description: 'accepted, declined, tentative, or none for no answer yet.' }),
    ),
  },
  { additionalProperties: false },
)

export const ScheduleCallResponseDataSchema = t.Object(
  {
    calendar: t.Optional(
      t.String({
        description:
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
      }),
    ),
    call_id: t.Optional(t.String({ description: 'The X call people join; also its join secret.' })),
    description: t.Optional(t.String({ description: 'What the call is about.' })),
    end_time: t.Optional(t.String({ description: 'End of this occurrence (RFC 3339).' })),
    id: t.Optional(
      t.String({
        description:
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
      }),
    ),
    invitees: t.Optional(
      t.Array(ScheduleCallResponseDataInviteesSchema, {
        description: 'Everyone invited, except the organizer. Not set for linked calendars.',
      }),
    ),
    join_url: t.Optional(t.String({ description: 'Link people open to join the call on X.' })),
    occurrence_start_time: t.Optional(
      t.String({
        description:
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
      }),
    ),
    organizer_id: t.Optional(t.String({ description: "X user id of the call's organizer." })),
    recurrence: t.Optional(
      t.String({
        description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
      }),
    ),
    start_time: t.Optional(t.String({ description: 'Start of this occurrence (RFC 3339).' })),
    status: t.Optional(
      t.String({ description: 'scheduled, or cancelled for a cancelled occurrence.' }),
    ),
    time_zone: t.Optional(t.String({ description: 'IANA time zone the recurrence follows.' })),
    title: t.Optional(t.String({ description: 'Title of the call.' })),
  },
  { additionalProperties: false },
)

export const ScheduleCallResponseSchema = t.Object({
  data: t.Optional(ScheduleCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const SearchCommunitiesResponseSchema = t.Object({
  data: t.Optional(t.Array(CommunitySchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
    }),
  ),
})

export const SearchCommunityNotesWrittenResponseSchema = t.Object({
  data: t.Optional(t.Array(NoteSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchEligiblePostsResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchNewsResponseSchema = t.Object({
  data: t.Optional(t.Array(NewsSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchPostsAllResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(t.String({ description: 'Most recent ID in the data array.' })),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: t.Optional(t.String({ description: 'Oldest ID in the data array.' })),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchPostsRecentResponseSchema = t.Object({
  data: t.Optional(t.Array(PostSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(t.String({ description: 'Most recent ID in the data array.' })),
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: t.Optional(t.String({ description: 'Oldest ID in the data array.' })),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchSpacesResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      result_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
})

export const SearchUsersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(
        t.String({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: t.Optional(
        t.String({ description: 'Pagination token for the previous page of results.' }),
      ),
    }),
  ),
})

export const SendBroadcastChatRequestSchema = t.Object(
  {
    relay_source: t.Optional(
      t.String({
        maxLength: 32,
        description:
          "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
      }),
    ),
    relay_user: t.Optional(
      t.String({
        maxLength: 64,
        description:
          "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
      }),
    ),
    reply_to: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Message id to reply to, returned as timestamp when sent.',
      }),
    ),
    text: t.String({ minLength: 1, maxLength: 140, description: 'The chat message text.' }),
  },
  { additionalProperties: false },
)

export const SendBroadcastChatResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Whether the chat message was sent.' }),
  timestamp: t.String({ description: 'Server timestamp of the message, in nanoseconds.' }),
})

export const SendBroadcastChatResponseSchema = t.Object({
  data: t.Optional(SendBroadcastChatResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const SendChatMessageContentMessageSchema = t.Object(
  { text: t.String({ minLength: 1, description: 'Text of the message.' }) },
  { additionalProperties: false },
)

export const SendChatMessageContentReactionAddSchema = t.Object(
  {
    emoji: t.String({ minLength: 1, description: 'Emoji of the reaction.' }),
    event_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the message event the reaction is on.',
    }),
  },
  { additionalProperties: false },
)

export const SendChatMessageContentReactionRemoveSchema = t.Object(
  {
    emoji: t.String({ minLength: 1, description: 'Emoji of the reaction.' }),
    event_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the message event the reaction is on.',
    }),
  },
  { additionalProperties: false },
)

export const SendChatMessageContentSchema = t.Object(
  {
    message: t.Optional(SendChatMessageContentMessageSchema),
    reaction_add: t.Optional(SendChatMessageContentReactionAddSchema),
    reaction_remove: t.Optional(SendChatMessageContentReactionRemoveSchema),
  },
  { additionalProperties: false },
)

export const SendChatMessageRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'At least one of `encoded_message_create_event`, `content` is required.',
})

export const SendChatMessageResponseDataSchema = t.Object({
  encoded_message_event: t.String({
    description: 'Base64-encoded Thrift message event for the sent message.',
  }),
})

export const SendChatMessageResponseSchema = t.Object({
  data: t.Optional(SendChatMessageResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const SendChatTypingIndicatorResponseDataSchema = t.Object({
  success: t.Boolean({ description: 'Whether the typing indicator was sent.' }),
})

export const SendChatTypingIndicatorResponseSchema = t.Object({
  data: t.Optional(SendChatTypingIndicatorResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const StreamLabelsComplianceResponseSchema = t.Union(
  [
    t.Object({ data: PostLabelDataSchema }, { description: 'Tweet Label event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'Tweet label stream events.' },
)

export const StreamLikesComplianceResponseSchema = t.Union(
  [
    t.Object({ data: LikeComplianceSchemaSchema }, { description: 'Compliance event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'Likes compliance stream events.' },
)

export const StreamLikesFirehoseResponseSchema = t.Object({
  data: t.Optional(LikeWithPostAuthorSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamLikesSample10ResponseSchema = t.Object({
  data: t.Optional(LikeWithPostAuthorSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsComplianceResponseSchema = t.Union(
  [
    t.Object({ data: PostComplianceDataSchema }, { description: 'Compliance event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'Tweet compliance stream events.' },
)

export const StreamPostsFirehoseEnResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsFirehoseJaResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsFirehoseKoResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsFirehosePtResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsFirehoseResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsResponseSchema = t.Object(
  {
    data: t.Optional(PostSchema),
    errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
    includes: t.Optional(ExpansionsSchema),
    matching_rules: t.Optional(
      t.Array(t.Object({ id: RuleIdSchema, tag: t.Optional(RuleTagSchema) }), {
        description: 'The list of rules which matched the Tweet',
      }),
    ),
  },
  {
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  },
)

export const StreamPostsSample10ResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const StreamPostsSampleResponseSchema = t.Object({
  data: t.Optional(PostSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const UserComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  user: t.Object({ id: UserIdSchema }),
})

export const UserProtectComplianceSchemaSchema = t.Object({
  user_protect: UserComplianceSchemaSchema,
})

export const UserUnprotectComplianceSchemaSchema = t.Object({
  user_unprotect: UserComplianceSchemaSchema,
})

export const UserDeleteComplianceSchemaSchema = t.Object({
  user_delete: UserComplianceSchemaSchema,
})

export const UserUndeleteComplianceSchemaSchema = t.Object({
  user_undelete: UserComplianceSchemaSchema,
})

export const UserSuspendComplianceSchemaSchema = t.Object({
  user_suspend: UserComplianceSchemaSchema,
})

export const UserUnsuspendComplianceSchemaSchema = t.Object({
  user_unsuspend: UserComplianceSchemaSchema,
})

export const UserTakedownComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  user: t.Object({ id: UserIdSchema }),
  withheld_in_countries: t.Array(CountryCodeSchema, { minItems: 1 }),
})

export const UserWithheldComplianceSchemaSchema = t.Object({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export const UserScrubGeoObjectSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  up_to_tweet_id: PostIdSchema,
  user: t.Object({ id: UserIdSchema }),
})

export const UserScrubGeoSchemaSchema = t.Object({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export const UserProfileModificationObjectSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  new_value: t.String(),
  profile_field: t.String(),
  user: t.Object({ id: UserIdSchema }),
})

export const UserProfileModificationComplianceSchemaSchema = t.Object({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export const UserComplianceDataSchema = t.Union(
  [
    UserProtectComplianceSchemaSchema,
    UserUnprotectComplianceSchemaSchema,
    UserDeleteComplianceSchemaSchema,
    UserUndeleteComplianceSchemaSchema,
    UserSuspendComplianceSchemaSchema,
    UserUnsuspendComplianceSchemaSchema,
    UserWithheldComplianceSchemaSchema,
    UserScrubGeoSchemaSchema,
    UserProfileModificationComplianceSchemaSchema,
  ],
  { description: 'User compliance data.' },
)

export const StreamUsersComplianceResponseSchema = t.Union(
  [
    t.Object({ data: UserComplianceDataSchema }, { description: 'User compliance event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'User compliance stream events.' },
)

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const UnarchiveChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const UnarchiveChatConversationLegacyActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature:
    UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UnarchiveChatConversationLegacyRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(UnarchiveChatConversationLegacyActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UnarchiveChatConversationLegacyResponseDataSchema = t.Object({
  archived: t.Boolean({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
})

export const UnarchiveChatConversationLegacyResponseSchema = t.Object({
  data: t.Optional(UnarchiveChatConversationLegacyResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnarchiveChatConversationRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(UnarchiveChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UnarchiveChatConversationResponseDataSchema = t.Object({
  archived: t.Boolean({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
})

export const UnarchiveChatConversationResponseSchema = t.Object({
  data: t.Optional(UnarchiveChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnblockUsersDmsResponseDataSchema = t.Object({
  blocked: t.Boolean({ description: 'Indicates whether the target user is DM-blocked.' }),
})

export const UnblockUsersDmsResponseSchema = t.Object({
  data: t.Optional(UnblockUsersDmsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnfollowListResponseDataSchema = t.Object({
  following: t.Boolean({ description: 'Indicates whether the user is following the List.' }),
})

export const UnfollowListResponseSchema = t.Object({
  data: t.Optional(UnfollowListResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnfollowUserResponseDataSchema = t.Object({
  following: t.Boolean({ description: 'Whether the user is followed.' }),
})

export const UnfollowUserResponseSchema = t.Object({
  data: t.Optional(UnfollowUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnlikePostResponseDataSchema = t.Object({
  liked: t.Boolean({ description: 'Whether the Post is liked.' }),
})

export const UnlikePostResponseSchema = t.Object({
  data: t.Optional(UnlikePostResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnmuteBroadcastChatUserResponseDataSchema = t.Object({
  muted: t.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export const UnmuteBroadcastChatUserResponseSchema = t.Object({
  data: t.Optional(UnmuteBroadcastChatUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const UnmuteChatConversationActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: UnmuteChatConversationActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UnmuteChatConversationRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(UnmuteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UnmuteChatConversationResponseDataSchema = t.Object({
  muted: t.Boolean({
    description: 'Whether the conversation is muted for the authenticated user.',
  }),
})

export const UnmuteChatConversationResponseSchema = t.Object({
  data: t.Optional(UnmuteChatConversationResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnmuteChatUserResponseDataSchema = t.Object({
  muted: t.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export const UnmuteChatUserResponseSchema = t.Object({
  data: t.Optional(UnmuteChatUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnmuteUserResponseDataSchema = t.Object({
  muting: t.Boolean({ description: 'Whether the user is muted.' }),
})

export const UnmuteUserResponseSchema = t.Object({
  data: t.Optional(UnmuteUserResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnpinListResponseDataSchema = t.Object({
  pinned: t.Boolean({
    description: 'Indicates whether the List is pinned by the authenticated user.',
  }),
})

export const UnpinListResponseSchema = t.Object({
  data: t.Optional(UnpinListResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UnrepostPostResponseDataSchema = t.Object({
  retweeted: t.Boolean({ description: 'Whether the Post is reposted.' }),
})

export const UnrepostPostResponseSchema = t.Object({
  data: t.Optional(UnrepostPostResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateActivitySubscriptionRequestSchema = t.Object(
  {
    tag: t.Optional(
      t.String({ minLength: 1, maxLength: 200, description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = t.Object(
  {
    direction: t.Optional(
      t.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: t.Optional(t.String({ description: 'Optional keyword filter.' })),
    qualifiers: t.Optional(
      t.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: t.Optional(t.String({ description: 'User the subscription is scoped to.' })),
  },
  { additionalProperties: false },
)

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'Subscription creation time.' })),
    event_type: t.Optional(t.String({ description: 'Activity event type in dot notation.' })),
    expires_at: t.Optional(t.String({ description: 'Subscription expiration time.' })),
    filter: t.Optional(UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema),
    subscription_id: t.Optional(
      t.String({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: t.Optional(t.String({ description: 'Optional caller-defined tag.' })),
    updated_at: t.Optional(t.String({ description: 'Subscription last-update time.' })),
    webhook_id: t.Optional(t.String({ description: 'Webhook receiving the subscription events.' })),
  },
  { additionalProperties: false },
)

export const UpdateActivitySubscriptionResponseDataSchema = t.Object({
  subscription: t.Optional(UpdateActivitySubscriptionResponseDataSubscriptionSchema),
  total_subscriptions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total active subscriptions for the instance.',
    }),
  ),
})

export const UpdateActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(UpdateActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateBotRequestSchema = t.Object(
  {
    display_name: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'New display name.' }),
    ),
    dm_permission: t.Optional(
      t.UnionEnum(['everyone', 'premium', 'no_one'], {
        description:
          "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
        default: undefined,
      }),
    ),
    handle: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9_]{5,15}$',
        minLength: 5,
        maxLength: 15,
        description:
          'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateBotResponseDataSchema = t.Object({
  updated: t.Boolean({ description: 'Whether the bot was updated.' }),
})

export const UpdateBotResponseSchema = t.Object({
  data: t.Optional(UpdateBotResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateBroadcastRequestSchema = t.Object(
  {
    chat_option: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 6,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: t.Optional(
      t.String({
        maxLength: 64,
        description:
          "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
      }),
    ),
    title: t.Optional(t.String({ minLength: 1, description: 'New broadcast title.' })),
  },
  { additionalProperties: false },
)

export const UpdateBroadcastResponseDataSchema = t.Object({
  broadcast_id: t.String({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  id: t.String({ description: 'Broadcast id.' }),
  language: t.Optional(t.String({ description: 'Broadcast language.' })),
  live_category_id: t.Optional(
    t.String({ description: "The broadcast's live category. Missing when it has none." }),
  ),
  media_key: t.Optional(t.String({ description: 'Media key of the broadcast.' })),
  share_url: t.String({ description: "The broadcast's watch page." }),
  start_ms: t.Optional(
    t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
  ),
  state: t.String({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: t.Optional(t.String({ description: 'Broadcast title.' })),
  tweet_id: t.Optional(
    t.String({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    }),
  ),
})

export const UpdateBroadcastResponseSchema = t.Object({
  data: t.Optional(UpdateBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateBroadcastStateRequestSchema = t.Object({
  chat_option: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Not allowed with `END`.' }),
  ),
  locale: t.Optional(t.String({ description: 'Not allowed with `END`.' })),
  should_not_tweet: t.Optional(t.Boolean({ description: 'Not allowed with `END`.' })),
  state: t.String({ description: '`END`. `PUBLISH` is not supported.' }),
  title: t.Optional(t.String({ description: 'Not allowed with `END`.' })),
})

export const UpdateBroadcastStateResponseDataSchema = t.Object({
  id: t.String({ description: 'Broadcast id.' }),
  state: t.String({ description: 'Always `ENDED`.' }),
})

export const UpdateBroadcastStateResponseSchema = t.Object({
  data: t.Optional(UpdateBroadcastStateResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = t.Object(
  {
    message_signing_key_info_list: t.Optional(
      t.Array(
        UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: t.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
  },
)

export const UpdateChatConversationMessageTtlActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature:
    UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UpdateChatConversationMessageTtlRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(UpdateChatConversationMessageTtlActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    message_ttl_ms: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'How long new messages last, in milliseconds.',
    }),
  },
  { additionalProperties: false },
)

export const UpdateChatConversationMessageTtlResponseDataSchema = t.Object({
  updated: t.Boolean({ description: 'Whether the message lifetime was set.' }),
})

export const UpdateChatConversationMessageTtlResponseSchema = t.Object({
  data: t.Optional(UpdateChatConversationMessageTtlResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  t.Object({
    message_signing_key_info_list: t.Optional(
      t.Array(
        UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: t.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
  })

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature:
    UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  t.Object({
    message_signing_key_info_list: t.Optional(
      t.Array(
        UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: t.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: t.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
  })

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature:
    UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UpdateChatConversationScreenCaptureRequestSchema = t.Union(
  [t.Unknown(), t.Unknown()],
  { description: 'At least one of `blocking`, `detection` is required.' },
)

export const UpdateChatConversationScreenCaptureResponseDataSchema = t.Object({
  blocking: t.Optional(
    t.Boolean({ description: 'The screenshot blocking setting, when changed.' }),
  ),
  detection: t.Optional(
    t.Boolean({ description: 'The screenshot detection setting, when changed.' }),
  ),
})

export const UpdateChatConversationScreenCaptureResponseSchema = t.Object({
  data: t.Optional(UpdateChatConversationScreenCaptureResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema, {
      description: 'List of signing key information for message verification.',
    }),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const UpdateChatGroupActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: UpdateChatGroupActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  t.Object({
    member_id: t.Optional(
      t.String({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: t.Optional(t.String({ description: 'The version of the public key.' })),
    signing_public_key: t.Optional(t.String({ description: 'The signing public key.' })),
  })

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema = t.Object({
  message_signing_key_info_list: t.Optional(
    t.Array(
      UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      { description: 'List of signing key information for message verification.' },
    ),
  ),
  public_key_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the public key used for signing.',
  }),
  signature: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'The signature of the message event.',
  }),
  signature_version: t.String({
    pattern: '^[0-9]+$',
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: t.Optional(t.String({ description: 'The public key used for signing.' })),
})

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = t.Object({
  encoded_message_event_detail: t.String({
    pattern: '^[A-Za-z0-9+/=_-]+$',
    minLength: 1,
    description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
  }),
  message_event_signature: UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema,
  message_id: t.String({
    minLength: 1,
    description: 'Client-generated ID of the message being signed.',
  }),
  signature_payload: t.Optional(
    t.String({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
})

export const UpdateChatGroupAdminSettingsRequestSchema = t.Union(
  [t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()],
  {
    description:
      'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
  },
)

export const UpdateChatGroupAdminSettingsResponseDataSchema = t.Object({
  updated: t.Boolean({ description: 'Whether the admin settings were updated.' }),
})

export const UpdateChatGroupAdminSettingsResponseSchema = t.Object({
  data: t.Optional(UpdateChatGroupAdminSettingsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateChatGroupConversationParticipantKeysSchema = t.Object({
  encrypted_conversation_key: t.String({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: t.String({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: t.String({ description: 'Participant user ID.' }),
})

export const UpdateChatGroupRotatedPmkBundleSchema = t.Object({
  base64_encoded_encrypted_edit_message_key: t.Optional(
    t.String({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    }),
  ),
  base64_encoded_encrypted_message_key: t.Optional(
    t.String({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    }),
  ),
  base64_encoded_encrypted_pmk: t.Optional(
    t.String({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    }),
  ),
  message_sequence_id: t.String({ description: 'Sequence ID of the message the key belongs to.' }),
  pme_sequence_id: t.Optional(t.String({ description: "Sequence ID of the key's origin event." })),
})

export const UpdateChatGroupRequestSchema = t.Object(
  {
    action_signatures: t.Optional(
      t.Array(UpdateChatGroupActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    base64_encoded_key_rotation: t.Optional(
      t.String({ description: 'Base64-encoded key rotation payload.' }),
    ),
    conversation_key_version: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Version of the conversation key the values are encrypted with.',
    }),
    conversation_participant_keys: t.Optional(
      t.Array(UpdateChatGroupConversationParticipantKeysSchema, {
        description: 'Encrypted conversation keys for each participant.',
      }),
    ),
    group_avatar_url: t.Optional(t.String({ description: 'Encrypted group avatar URL.' })),
    group_description: t.Optional(t.String({ description: 'Encrypted group description.' })),
    group_name: t.Optional(t.String({ description: 'Encrypted group name.' })),
    modified_fields: t.Array(
      t.UnionEnum(['group_name', 'group_avatar_url', 'group_description'], { default: undefined }),
      { minItems: 1, description: 'The group values this request changes.' },
    ),
    rotated_pmk_bundle: t.Optional(
      t.Array(UpdateChatGroupRotatedPmkBundleSchema, {
        description: 'Pin keys re-wrapped with the rotated conversation key.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateChatGroupResponseDataSchema = t.Object({
  conversation_key_change_sequence_id: t.Optional(
    t.String({ description: 'Sequence ID of the key change, when the edit rotated the key.' }),
  ),
  updated: t.Boolean({ description: 'Whether the group was updated.' }),
})

export const UpdateChatGroupResponseSchema = t.Object({
  data: t.Optional(UpdateChatGroupResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = t.Object(
  {
    accept_calls_from_addressbook: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from address-book contacts.' }),
    ),
    accept_calls_from_everyone: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
    ),
    accept_calls_from_following: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from accounts they follow.' }),
    ),
    accept_calls_from_verified: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from verified accounts.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateChatSettingsAvSettingsSchema = t.Object(
  {
    av_call_permissions: t.Optional(UpdateChatSettingsAvSettingsAvCallPermissionsSchema),
    has_av_calls_enabled: t.Optional(
      t.Boolean({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: t.Optional(
      t.Boolean({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateChatSettingsRequestSchema = t.Union(
  [t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()],
  {
    description:
      'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
  },
)

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema = t.Object(
  {
    accept_calls_from_addressbook: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from address-book contacts.' }),
    ),
    accept_calls_from_everyone: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
    ),
    accept_calls_from_following: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from accounts they follow.' }),
    ),
    accept_calls_from_verified: t.Optional(
      t.Boolean({ description: 'Whether the user accepts calls from verified accounts.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateChatSettingsResponseDataAvSettingsSchema = t.Object(
  {
    av_call_permissions: t.Optional(
      UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema,
    ),
    has_av_calls_enabled: t.Optional(
      t.Boolean({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: t.Optional(
      t.Boolean({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateChatSettingsResponseDataSchema = t.Object({
  allow_dms_from: t.Optional(
    t.UnionEnum(['all', 'verified', 'following'], {
      description:
        "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
      default: undefined,
    }),
  ),
  always_allow_dms_from_subscribers: t.Optional(
    t.Boolean({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    }),
  ),
  av_settings: t.Optional(UpdateChatSettingsResponseDataAvSettingsSchema),
  dm_quality_filter: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
      default: undefined,
    }),
  ),
  dm_receipt_settings: t.Optional(
    t.UnionEnum(['all_enabled', 'all_disabled'], {
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
      default: undefined,
    }),
  ),
})

export const UpdateChatSettingsResponseSchema = t.Object({
  data: t.Optional(UpdateChatSettingsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateListsRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        maxLength: 100,
        description: 'New description for the List (up to 100 characters).',
      }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 25,
        description: 'New name for the List (1-25 characters).',
      }),
    ),
    private: t.Optional(t.Boolean({ description: 'Whether the List is private.' })),
  },
  { additionalProperties: false },
)

export const UpdateListsResponseDataSchema = t.Object({
  updated: t.Boolean({ description: 'Indicates whether the List was updated.' }),
})

export const UpdateListsResponseSchema = t.Object({
  data: t.Optional(UpdateListsResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateMediaInLibraryMonetizationSchema = t.Object(
  {
    allowed_countries: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z]{2}$' }), {
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: t.Optional(
      t.Array(t.String(), {
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: t.Optional(
      t.String({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        maxItems: 2,
        description:
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateMediaInLibraryRequestSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 200,
      description: 'Description shown with the video in the player card.',
    }),
  ),
  label: t.Optional(t.String({ description: 'Label of the item in the library.' })),
  monetization: t.Optional(UpdateMediaInLibraryMonetizationSchema),
  name: t.Optional(t.String({ description: 'Name of the item in the library.' })),
  title: t.Optional(
    t.String({ maxLength: 70, description: 'Title shown with the video in the player card.' }),
  ),
})

export const UpdateMediaInLibraryResponseDataSchema = t.Object({
  updated: t.Boolean({ description: 'Whether the library item was updated.' }),
})

export const UpdateMediaInLibraryResponseSchema = t.Object({
  data: t.Optional(UpdateMediaInLibraryResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateRulesAddSchema = t.Object(
  {
    tag: t.Optional(t.String({ description: 'Optional caller-defined label for the rule.' })),
    value: t.String({ description: 'Rule filter expression.' }),
  },
  { additionalProperties: false },
)

export const UpdateRulesDeleteSchema = t.Object(
  {
    ids: t.Optional(
      t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
        description: 'Rule ids (Snowflake external ids) to delete.',
      }),
    ),
    values: t.Optional(t.Array(t.String(), { description: 'Rule values to delete.' })),
  },
  { additionalProperties: false },
)

export const UpdateRulesRequestSchema = t.Object(
  {
    add: t.Optional(t.Array(UpdateRulesAddSchema, { description: 'Rules to add.' })),
    delete: t.Optional(UpdateRulesDeleteSchema),
  },
  { additionalProperties: false },
)

export const UpdateRulesResponseDataSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of the rule.' })),
  tag: t.Optional(t.String({ description: 'Optional caller-defined label for the rule.' })),
  value: t.Optional(t.String({ description: "The rule's filter expression." })),
})

export const UpdateRulesResponseSchema = t.Object({
  data: t.Optional(t.Array(UpdateRulesResponseDataSchema)),
  errors: t.Optional(t.Array(ProblemSchema)),
  meta: t.Optional(t.Object({ sent: t.Optional(t.String()), summary: t.Optional(t.Object({})) })),
})

export const UpdateScheduledBroadcastRequestSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Enable replay.' })),
    chat_option: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: t.Optional(t.String({ description: 'Description.' })),
    is_locked: t.Optional(t.Boolean({ description: 'Lock the broadcast.' })),
    locale: t.Optional(t.String({ description: 'Locale.' })),
    manual_publish: t.Optional(
      t.Boolean({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    roll_forward: t.Optional(
      t.Boolean({
        description:
          'Deprecated: recurring schedules are being retired and `true` will be rejected.',
      }),
    ),
    scheduled_broadcast_id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Numeric scheduler id from create/list/get.',
    }),
    scheduled_end_ms: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'End time, ms since Unix epoch (decimal string).',
    }),
    scheduled_start_ms: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: t.Optional(
      t.String({
        description:
          "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
      }),
    ),
    thumbnail_media_id: t.Optional(
      t.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title / status text.' })),
  },
  { additionalProperties: false },
)

export const UpdateScheduledBroadcastResponseDataSchema = t.Object({
  available_for_replay: t.Optional(t.Boolean({ description: 'Whether replay is enabled.' })),
  broadcast_id: t.Optional(
    t.String({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' }),
  ),
  chat_option: t.Optional(
    t.String({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description.' })),
  locale: t.Optional(t.String({ description: 'Optional locale.' })),
  manual_publish: t.Optional(
    t.Boolean({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: t.Optional(
    t.String({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: t.Optional(
    t.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
  ),
  scheduled_end_ms: t.Optional(
    t.String({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' }),
  ),
  scheduled_start_ms: t.Optional(
    t.String({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' }),
  ),
  source_id: t.Optional(
    t.String({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: t.Optional(t.String({ description: 'Deprecated: always null for new schedules.' })),
  thumbnail_media_id: t.Optional(t.String({ description: 'Optional pre-live slate media id.' })),
  title: t.Optional(t.String({ description: 'Broadcast title / status text.' })),
})

export const UpdateScheduledBroadcastResponseSchema = t.Object({
  data: t.Optional(UpdateScheduledBroadcastResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateScheduledCallRequestSchema = t.Union(
  [t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()],
  {
    description:
      'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
  },
)

export const UpdateScheduledCallResponseDataSchema = t.Object(
  { updated: t.Optional(t.Boolean({ description: 'Whether the scheduled call was changed.' })) },
  { additionalProperties: false },
)

export const UpdateScheduledCallResponseSchema = t.Object({
  data: t.Optional(UpdateScheduledCallResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateSourceRequestSchema = t.Object(
  { name: t.String({ minLength: 1, description: 'New label for the source.' }) },
  { additionalProperties: false },
)

export const UpdateSourceResponseDataSchema = t.Object({
  created_at_ms: t.Optional(
    t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
  ),
  id: t.String({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: t.Optional(
    t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
  ),
  name: t.Optional(t.String({ description: 'Label for the source.' })),
  region: t.Optional(
    t.String({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: t.Optional(t.String({ description: 'Ingest URL.' })),
  rtmps_url: t.Optional(
    t.String({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
})

export const UpdateSourceResponseSchema = t.Object({
  data: t.Optional(UpdateSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateUserBroadcastStateRequestSchema = t.Object({
  chat_option: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
    }),
  ),
  locale: t.Optional(t.String({ description: 'Broadcast language. `PUBLISH` only.' })),
  should_not_tweet: t.Optional(
    t.Union([t.Boolean(), t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description:
        'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
    }),
  ),
  state: t.String({ description: '`PUBLISH` or `END`.' }),
  title: t.Optional(t.String({ description: 'Broadcast title. `PUBLISH` only.' })),
})

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = t.Object(
  {
    available_for_replay: t.Optional(t.Boolean({ description: 'Whether a replay is available.' })),
    broadcast_id: t.Optional(t.String({ description: 'Broadcast id.' })),
    chat_option: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: t.Optional(
      t.String({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' }),
    ),
    end_ms: t.Optional(
      t.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video height in pixels.' }),
    ),
    id: t.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: t.Optional(t.String({ description: 'Thumbnail URL.' })),
    image_url_medium: t.Optional(t.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: t.Optional(t.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: t.Optional(
      t.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: t.Optional(t.String({ description: 'Broadcast language.' })),
    media_id: t.Optional(t.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: t.Optional(t.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: t.Optional(
      t.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: t.Optional(
      t.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: t.Optional(
      t.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: t.Optional(
      t.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: t.Optional(t.String({ description: 'Broadcast title.' })),
    total_watched: t.Optional(t.String({ description: 'Total viewers (decimal string).' })),
    total_watching: t.Optional(t.String({ description: 'Current viewers (decimal string).' })),
    tweet_id: t.Optional(t.String({ description: 'Id of the Post announcing the broadcast.' })),
    twitter_user_id: t.Optional(t.String({ description: "Owner's user id." })),
    updated_at_ms: t.Optional(
      t.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Video width in pixels.' }),
    ),
  },
  { additionalProperties: false },
)

export const UpdateUserBroadcastStateResponseDataSchema = t.Object({
  broadcast: t.Optional(UpdateUserBroadcastStateResponseDataBroadcastSchema),
  success: t.Optional(t.Boolean({ description: '`true` once `END` succeeds.' })),
  tweet_error: t.Optional(
    t.String({
      description:
        'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
    }),
  ),
})

export const UpdateUserBroadcastStateResponseSchema = t.Object({
  data: t.Optional(UpdateUserBroadcastStateResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UpdateUserSourceRequestSchema = t.Object(
  { name: t.String({ minLength: 1, description: 'New label for the source.' }) },
  { additionalProperties: false },
)

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: t.Optional(t.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numeric value.' })),
  },
  { additionalProperties: false },
)

export const UpdateUserSourceResponseDataSourceSchema = t.Object(
  {
    creation_origin: t.Optional(UpdateUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: t.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: t.Optional(t.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: t.Optional(
      t.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: t.Optional(t.String({ description: 'Label for the source.' })),
    owner_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: t.Optional(
      t.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: t.Optional(t.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: t.Optional(t.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: t.Optional(t.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: t.Optional(UpdateUserSourceResponseDataSourceVideoServiceSchema),
  },
  { additionalProperties: false },
)

export const UpdateUserSourceResponseDataSchema = t.Object({
  source: UpdateUserSourceResponseDataSourceSchema,
})

export const UpdateUserSourceResponseSchema = t.Object({
  data: t.Optional(UpdateUserSourceResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UploadComplianceJobSubmissionRequestSchema = t.Object(
  { submission: t.File({ description: 'The newline-delimited ID file, forwarded verbatim.' }) },
  { additionalProperties: false },
)

export const UploadComplianceJobSubmissionResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UsersIdBlockRequestSchema = t.Object(
  { target_user_id: t.String({ pattern: '^[0-9]{1,19}$' }) },
  { additionalProperties: false },
)

export const UsersIdBlockResponseDataSchema = t.Object({
  blocking: t.Boolean({ description: 'Indicates whether the user is blocked by the source user.' }),
})

export const UsersIdBlockResponseSchema = t.Object({
  data: t.Optional(UsersIdBlockResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const UsersIdUnblockResponseDataSchema = t.Object({
  blocking: t.Boolean({
    description: 'Indicates whether the source User is blocking the target User.',
  }),
})

export const UsersIdUnblockResponseSchema = t.Object({
  data: t.Optional(UsersIdUnblockResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ValidateAccountActivitySubscriptionResponseDataSchema = t.Object({
  subscribed: t.Boolean({ description: 'Whether the user has an active subscription.' }),
})

export const ValidateAccountActivitySubscriptionResponseSchema = t.Object({
  data: t.Optional(ValidateAccountActivitySubscriptionResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const ValidateWebhooksResponseDataSchema = t.Object({
  valid: t.Boolean({ description: 'Indicates whether the CRC validation check was triggered.' }),
})

export const ValidateWebhooksResponseSchema = t.Object({
  data: t.Optional(ValidateWebhooksResponseDataSchema),
  errors: t.Optional(t.Array(ProblemSchema)),
})

export const WebhookConfigIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a WebhookConfig',
})
