import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AcceptChatMessageRequestResponseDataSchema = Schema.Struct({
  accepted: Schema.Boolean.annotate({ description: 'Whether the message request was accepted.' }),
}).annotate({ identifier: 'AcceptChatMessageRequestResponseData' })

export type AcceptChatMessageRequestResponseData = Schema.Schema.Type<
  typeof AcceptChatMessageRequestResponseDataSchema
>

export const ResourceNotFoundProblemSchema = Schema.Struct({
  detail: Schema.String,
  parameter: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/resource-not-found'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResourceNotFoundProblem' })

export type ResourceNotFoundProblem = Schema.Schema.Type<typeof ResourceNotFoundProblemSchema>

export const InvalidRequestProblemSchema = Schema.Struct({
  detail: Schema.String,
  parameter: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/invalid-request'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InvalidRequestProblem' })

export type InvalidRequestProblem = Schema.Schema.Type<typeof InvalidRequestProblemSchema>

export const NotAuthorizedForResourceProblemSchema = Schema.Struct({
  detail: Schema.String,
  parameter: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.String,
  section: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/not-authorized-for-resource'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotAuthorizedForResourceProblem' })

export type NotAuthorizedForResourceProblem = Schema.Schema.Type<
  typeof NotAuthorizedForResourceProblemSchema
>

export const NotAuthorizedForFieldProblemSchema = Schema.Struct({
  detail: Schema.String,
  field: Schema.String,
  parameter: Schema.optionalKey(Schema.String),
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/not-authorized-for-field'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotAuthorizedForFieldProblem' })

export type NotAuthorizedForFieldProblem = Schema.Schema.Type<
  typeof NotAuthorizedForFieldProblemSchema
>

export const FieldUnauthorizedProblemSchema = Schema.Struct({
  detail: Schema.String,
  field: Schema.String,
  resource_type: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/field-unauthorized'),
}).annotate({ identifier: 'FieldUnauthorizedProblem' })

export type FieldUnauthorizedProblem = Schema.Schema.Type<typeof FieldUnauthorizedProblemSchema>

export const FieldHydrationFailureProblemSchema = Schema.Struct({
  detail: Schema.String,
  field: Schema.String,
  resource_type: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/field-hydration-failure'),
}).annotate({ identifier: 'FieldHydrationFailureProblem' })

export type FieldHydrationFailureProblem = Schema.Schema.Type<
  typeof FieldHydrationFailureProblemSchema
>

export const ResourceUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/resource-unavailable'),
}).annotate({ identifier: 'ResourceUnavailableProblem' })

export type ResourceUnavailableProblem = Schema.Schema.Type<typeof ResourceUnavailableProblemSchema>

export const DisallowedResourceProblemSchema = Schema.Struct({
  detail: Schema.String,
  resource_id: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(Schema.String),
  section: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/disallowed-resource'),
}).annotate({ identifier: 'DisallowedResourceProblem' })

export type DisallowedResourceProblem = Schema.Schema.Type<typeof DisallowedResourceProblemSchema>

export const RecipientNotMessageableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/recipient-not-messageable'),
}).annotate({ identifier: 'RecipientNotMessageableProblem' })

export type RecipientNotMessageableProblem = Schema.Schema.Type<
  typeof RecipientNotMessageableProblemSchema
>

export const InternalErrorProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/internal-error'),
}).annotate({ identifier: 'InternalErrorProblem' })

export type InternalErrorProblem = Schema.Schema.Type<typeof InternalErrorProblemSchema>

export const ChatPermissionsUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
}).annotate({ identifier: 'ChatPermissionsUnavailableProblem' })

export type ChatPermissionsUnavailableProblem = Schema.Schema.Type<
  typeof ChatPermissionsUnavailableProblemSchema
>

export const EncryptionRequiredProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/encryption-required'),
}).annotate({ identifier: 'EncryptionRequiredProblem' })

export type EncryptionRequiredProblem = Schema.Schema.Type<typeof EncryptionRequiredProblemSchema>

export const MessageRequestNotSupportedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/message-request-not-supported'),
}).annotate({ identifier: 'MessageRequestNotSupportedProblem' })

export type MessageRequestNotSupportedProblem = Schema.Schema.Type<
  typeof MessageRequestNotSupportedProblemSchema
>

export const RecipientXchatSetupRequiredProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
}).annotate({ identifier: 'RecipientXchatSetupRequiredProblem' })

export type RecipientXchatSetupRequiredProblem = Schema.Schema.Type<
  typeof RecipientXchatSetupRequiredProblemSchema
>

export const UnencryptedSendNotAllowedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
}).annotate({ identifier: 'UnencryptedSendNotAllowedProblem' })

export type UnencryptedSendNotAllowedProblem = Schema.Schema.Type<
  typeof UnencryptedSendNotAllowedProblemSchema
>

export const XchatSetupRequiredProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/xchat-setup-required'),
}).annotate({ identifier: 'XchatSetupRequiredProblem' })

export type XchatSetupRequiredProblem = Schema.Schema.Type<typeof XchatSetupRequiredProblemSchema>

export const DmBadAttachmentProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-attachment'),
}).annotate({ identifier: 'DmBadAttachmentProblem' })

export type DmBadAttachmentProblem = Schema.Schema.Type<typeof DmBadAttachmentProblemSchema>

export const DmBadCtaProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-cta'),
}).annotate({ identifier: 'DmBadCtaProblem' })

export type DmBadCtaProblem = Schema.Schema.Type<typeof DmBadCtaProblemSchema>

export const DmBadCustomProfileProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
}).annotate({ identifier: 'DmBadCustomProfileProblem' })

export type DmBadCustomProfileProblem = Schema.Schema.Type<typeof DmBadCustomProfileProblemSchema>

export const DmBadMediaProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-media'),
}).annotate({ identifier: 'DmBadMediaProblem' })

export type DmBadMediaProblem = Schema.Schema.Type<typeof DmBadMediaProblemSchema>

export const DmBadQuickReplyProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
}).annotate({ identifier: 'DmBadQuickReplyProblem' })

export type DmBadQuickReplyProblem = Schema.Schema.Type<typeof DmBadQuickReplyProblemSchema>

export const DmBadUrlProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-bad-url'),
}).annotate({ identifier: 'DmBadUrlProblem' })

export type DmBadUrlProblem = Schema.Schema.Type<typeof DmBadUrlProblemSchema>

export const DmConversationNameTooLongProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
}).annotate({ identifier: 'DmConversationNameTooLongProblem' })

export type DmConversationNameTooLongProblem = Schema.Schema.Type<
  typeof DmConversationNameTooLongProblemSchema
>

export const DmConversationNotFoundProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-conversation-not-found'),
}).annotate({ identifier: 'DmConversationNotFoundProblem' })

export type DmConversationNotFoundProblem = Schema.Schema.Type<
  typeof DmConversationNotFoundProblemSchema
>

export const DmDuplicateProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-duplicate'),
}).annotate({ identifier: 'DmDuplicateProblem' })

export type DmDuplicateProblem = Schema.Schema.Type<typeof DmDuplicateProblemSchema>

export const DmInactiveDeviceProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-inactive-device'),
}).annotate({ identifier: 'DmInactiveDeviceProblem' })

export type DmInactiveDeviceProblem = Schema.Schema.Type<typeof DmInactiveDeviceProblemSchema>

export const DmNotDeliveredProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-not-delivered'),
}).annotate({ identifier: 'DmNotDeliveredProblem' })

export type DmNotDeliveredProblem = Schema.Schema.Type<typeof DmNotDeliveredProblemSchema>

export const DmNotFoundProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-not-found'),
}).annotate({ identifier: 'DmNotFoundProblem' })

export type DmNotFoundProblem = Schema.Schema.Type<typeof DmNotFoundProblemSchema>

export const DmNotOwnerProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-not-owner'),
}).annotate({ identifier: 'DmNotOwnerProblem' })

export type DmNotOwnerProblem = Schema.Schema.Type<typeof DmNotOwnerProblemSchema>

export const DmParticipantNotAddedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-participant-not-added'),
}).annotate({ identifier: 'DmParticipantNotAddedProblem' })

export type DmParticipantNotAddedProblem = Schema.Schema.Type<
  typeof DmParticipantNotAddedProblemSchema
>

export const DmParticipantNotFoundProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-participant-not-found'),
}).annotate({ identifier: 'DmParticipantNotFoundProblem' })

export type DmParticipantNotFoundProblem = Schema.Schema.Type<
  typeof DmParticipantNotFoundProblemSchema
>

export const DmParticipantRestrictedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-participant-restricted'),
}).annotate({ identifier: 'DmParticipantRestrictedProblem' })

export type DmParticipantRestrictedProblem = Schema.Schema.Type<
  typeof DmParticipantRestrictedProblemSchema
>

export const DmParticipantUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-participant-unavailable'),
}).annotate({ identifier: 'DmParticipantUnavailableProblem' })

export type DmParticipantUnavailableProblem = Schema.Schema.Type<
  typeof DmParticipantUnavailableProblemSchema
>

export const DmRateLimitedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-rate-limited'),
}).annotate({ identifier: 'DmRateLimitedProblem' })

export type DmRateLimitedProblem = Schema.Schema.Type<typeof DmRateLimitedProblemSchema>

export const DmRecipientBlocksSenderProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
}).annotate({ identifier: 'DmRecipientBlocksSenderProblem' })

export type DmRecipientBlocksSenderProblem = Schema.Schema.Type<
  typeof DmRecipientBlocksSenderProblemSchema
>

export const DmRecipientCannotReceiveProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
}).annotate({ identifier: 'DmRecipientCannotReceiveProblem' })

export type DmRecipientCannotReceiveProblem = Schema.Schema.Type<
  typeof DmRecipientCannotReceiveProblemSchema
>

export const DmRecipientEncryptedUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
}).annotate({ identifier: 'DmRecipientEncryptedUnavailableProblem' })

export type DmRecipientEncryptedUnavailableProblem = Schema.Schema.Type<
  typeof DmRecipientEncryptedUnavailableProblemSchema
>

export const DmRecipientNotAcceptingProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
}).annotate({ identifier: 'DmRecipientNotAcceptingProblem' })

export type DmRecipientNotAcceptingProblem = Schema.Schema.Type<
  typeof DmRecipientNotAcceptingProblemSchema
>

export const DmRecipientNotFoundProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-not-found'),
}).annotate({ identifier: 'DmRecipientNotFoundProblem' })

export type DmRecipientNotFoundProblem = Schema.Schema.Type<typeof DmRecipientNotFoundProblemSchema>

export const DmRecipientRestrictsGroupsProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
}).annotate({ identifier: 'DmRecipientRestrictsGroupsProblem' })

export type DmRecipientRestrictsGroupsProblem = Schema.Schema.Type<
  typeof DmRecipientRestrictsGroupsProblemSchema
>

export const DmRecipientUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
}).annotate({ identifier: 'DmRecipientUnavailableProblem' })

export type DmRecipientUnavailableProblem = Schema.Schema.Type<
  typeof DmRecipientUnavailableProblemSchema
>

export const DmRequestInProgressProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-request-in-progress'),
}).annotate({ identifier: 'DmRequestInProgressProblem' })

export type DmRequestInProgressProblem = Schema.Schema.Type<typeof DmRequestInProgressProblemSchema>

export const DmSafetyLimitedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-safety-limited'),
}).annotate({ identifier: 'DmSafetyLimitedProblem' })

export type DmSafetyLimitedProblem = Schema.Schema.Type<typeof DmSafetyLimitedProblemSchema>

export const DmSafetyRejectedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-safety-rejected'),
}).annotate({ identifier: 'DmSafetyRejectedProblem' })

export type DmSafetyRejectedProblem = Schema.Schema.Type<typeof DmSafetyRejectedProblemSchema>

export const DmSenderBlocksRecipientProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
}).annotate({ identifier: 'DmSenderBlocksRecipientProblem' })

export type DmSenderBlocksRecipientProblem = Schema.Schema.Type<
  typeof DmSenderBlocksRecipientProblemSchema
>

export const DmSenderDeclinedDmsProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
}).annotate({ identifier: 'DmSenderDeclinedDmsProblem' })

export type DmSenderDeclinedDmsProblem = Schema.Schema.Type<typeof DmSenderDeclinedDmsProblemSchema>

export const DmSenderDmsClosedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
}).annotate({ identifier: 'DmSenderDmsClosedProblem' })

export type DmSenderDmsClosedProblem = Schema.Schema.Type<typeof DmSenderDmsClosedProblemSchema>

export const DmSenderEncryptedUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
}).annotate({ identifier: 'DmSenderEncryptedUnavailableProblem' })

export type DmSenderEncryptedUnavailableProblem = Schema.Schema.Type<
  typeof DmSenderEncryptedUnavailableProblemSchema
>

export const DmSenderNotInConversationProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
}).annotate({ identifier: 'DmSenderNotInConversationProblem' })

export type DmSenderNotInConversationProblem = Schema.Schema.Type<
  typeof DmSenderNotInConversationProblemSchema
>

export const DmSenderNotPermittedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
}).annotate({ identifier: 'DmSenderNotPermittedProblem' })

export type DmSenderNotPermittedProblem = Schema.Schema.Type<
  typeof DmSenderNotPermittedProblemSchema
>

export const DmSenderNotVerifiedProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-verified'),
}).annotate({ identifier: 'DmSenderNotVerifiedProblem' })

export type DmSenderNotVerifiedProblem = Schema.Schema.Type<typeof DmSenderNotVerifiedProblemSchema>

export const DmSenderPhoneRequiredProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-phone-required'),
}).annotate({ identifier: 'DmSenderPhoneRequiredProblem' })

export type DmSenderPhoneRequiredProblem = Schema.Schema.Type<
  typeof DmSenderPhoneRequiredProblemSchema
>

export const DmSenderReadOnlyProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-read-only'),
}).annotate({ identifier: 'DmSenderReadOnlyProblem' })

export type DmSenderReadOnlyProblem = Schema.Schema.Type<typeof DmSenderReadOnlyProblemSchema>

export const DmSenderUnavailableProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-sender-unavailable'),
}).annotate({ identifier: 'DmSenderUnavailableProblem' })

export type DmSenderUnavailableProblem = Schema.Schema.Type<typeof DmSenderUnavailableProblemSchema>

export const DmTextEmptyProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-text-empty'),
}).annotate({ identifier: 'DmTextEmptyProblem' })

export type DmTextEmptyProblem = Schema.Schema.Type<typeof DmTextEmptyProblemSchema>

export const DmTextTooLongProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-text-too-long'),
}).annotate({ identifier: 'DmTextTooLongProblem' })

export type DmTextTooLongProblem = Schema.Schema.Type<typeof DmTextTooLongProblemSchema>

export const DmTooFewParticipantsProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-too-few-participants'),
}).annotate({ identifier: 'DmTooFewParticipantsProblem' })

export type DmTooFewParticipantsProblem = Schema.Schema.Type<
  typeof DmTooFewParticipantsProblemSchema
>

export const DmTooManyParticipantsProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-too-many-participants'),
}).annotate({ identifier: 'DmTooManyParticipantsProblem' })

export type DmTooManyParticipantsProblem = Schema.Schema.Type<
  typeof DmTooManyParticipantsProblemSchema
>

export const DmUnsupportedMessageProblemSchema = Schema.Struct({
  detail: Schema.String,
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.Literal('https://api.x.com/2/problems/dm-unsupported-message'),
}).annotate({ identifier: 'DmUnsupportedMessageProblem' })

export type DmUnsupportedMessageProblem = Schema.Schema.Type<
  typeof DmUnsupportedMessageProblemSchema
>

export const DuplicateRuleProblemSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  title: Schema.String,
  type: Schema.Literal('https://api.twitter.com/2/problems/duplicate-rules'),
  value: Schema.String,
}).annotate({ identifier: 'DuplicateRuleProblem' })

export type DuplicateRuleProblem = Schema.Schema.Type<typeof DuplicateRuleProblemSchema>

export const InvalidRuleProblemSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  details: Schema.Array(Schema.String),
  title: Schema.String,
  type: Schema.Literal('https://api.twitter.com/2/problems/invalid-rules'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InvalidRuleProblem' })

export type InvalidRuleProblem = Schema.Schema.Type<typeof InvalidRuleProblemSchema>

export const ProblemSchema = Schema.Union([
  (() => {
    const M0 = ResourceNotFoundProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/resource-not-found'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InvalidRequestProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/invalid-request'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = NotAuthorizedForResourceProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/not-authorized-for-resource'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = NotAuthorizedForFieldProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/not-authorized-for-field'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FieldUnauthorizedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/field-unauthorized'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FieldHydrationFailureProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/field-hydration-failure'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ResourceUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/resource-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DisallowedResourceProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/disallowed-resource'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RecipientNotMessageableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/recipient-not-messageable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InternalErrorProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/internal-error'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ChatPermissionsUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = EncryptionRequiredProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/encryption-required'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MessageRequestNotSupportedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/message-request-not-supported'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RecipientXchatSetupRequiredProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UnencryptedSendNotAllowedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = XchatSetupRequiredProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/xchat-setup-required'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadAttachmentProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-bad-attachment'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadCtaProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-bad-cta') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadCustomProfileProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadMediaProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-bad-media') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadQuickReplyProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmBadUrlProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-bad-url') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmConversationNameTooLongProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmConversationNotFoundProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-conversation-not-found'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmDuplicateProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-duplicate') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmInactiveDeviceProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-inactive-device'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmNotDeliveredProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-not-delivered'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmNotFoundProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-not-found') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmNotOwnerProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-not-owner') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmParticipantNotAddedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-participant-not-added'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmParticipantNotFoundProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-participant-not-found'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmParticipantRestrictedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-participant-restricted'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmParticipantUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-participant-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRateLimitedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-rate-limited'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientBlocksSenderProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientCannotReceiveProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientEncryptedUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientNotAcceptingProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientNotFoundProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-not-found'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientRestrictsGroupsProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRecipientUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmRequestInProgressProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-request-in-progress'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSafetyLimitedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-safety-limited'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSafetyRejectedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-safety-rejected'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderBlocksRecipientProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderDeclinedDmsProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderDmsClosedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderEncryptedUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderNotInConversationProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderNotPermittedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderNotVerifiedProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-not-verified'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderPhoneRequiredProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-phone-required'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderReadOnlyProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-read-only'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmSenderUnavailableProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-sender-unavailable'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmTextEmptyProblemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('https://api.x.com/2/problems/dm-text-empty') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmTextTooLongProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-text-too-long'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmTooFewParticipantsProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-too-few-participants'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmTooManyParticipantsProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-too-many-participants'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DmUnsupportedMessageProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.x.com/2/problems/dm-unsupported-message'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DuplicateRuleProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.twitter.com/2/problems/duplicate-rules'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InvalidRuleProblemSchema
    const M1 = Schema.Struct({
      type: Schema.Literal('https://api.twitter.com/2/problems/invalid-rules'),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'Problem' })

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const AcceptChatMessageRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AcceptChatMessageRequestResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AcceptChatMessageRequestResponse' })

export type AcceptChatMessageRequestResponse = Schema.Schema.Type<
  typeof AcceptChatMessageRequestResponseSchema
>

export const ActivityEventIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({
    description: 'The unique identifier of an Activity event.',
    jsonSchemaExamples: ['1146654567674912769'],
  })
  .annotate({ identifier: 'ActivityEventId' })

export type ActivityEventId = Schema.Schema.Type<typeof ActivityEventIdSchema>

export const KeywordSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 150, {
    expected: 'a string of at most 150 characters',
  }),
)
  .annotate({ description: 'A keyword to filter on.', jsonSchemaExamples: ['The President'] })
  .annotate({ identifier: 'Keyword' })

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const UserIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a User', jsonSchemaExamples: ['2244994945'] })
  .annotate({ identifier: 'UserId' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const ActivitySubscriptionFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.Literals(['inbound', 'outbound']).annotate({
        description: 'Optional direction filter for directional events.',
      }),
    ),
    keyword: Schema.optionalKey(KeywordSchema),
    qualifiers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: Schema.optionalKey(UserIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['direction', 'keyword', 'qualifiers', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An XAA subscription filter.' })
  .annotate({ identifier: 'ActivitySubscriptionFilter' })

export type ActivitySubscriptionFilter = Schema.Schema.Type<typeof ActivitySubscriptionFilterSchema>

export const CallSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'XChat conversation the call belongs to, if any.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time (RFC 3339).' }),
  ),
  host_id: Schema.optionalKey(
    Schema.String.annotate({ description: "X user id of the call's host." }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the call; also its join secret.' }),
  ),
  join_policy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
    }),
  ),
  join_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link people open to join the call on X.' }),
  ),
  participant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'People in the call right now.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the call.' })),
  viewer_may_join: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the authenticated user may join without asking the host.',
    }),
  ),
}).annotate({ identifier: 'Call' })

export type Call = Schema.Schema.Type<typeof CallSchema>

export const MediaNonPublicMetricsSchema = Schema.Struct({
  playback_0_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who started playback (0% quartile) of this video.',
    }),
  ),
  playback_100_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who completed playback (100% quartile) of this video.',
    }),
  ),
  playback_25_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 25% of this video.' }),
  ),
  playback_50_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 50% of this video.' }),
  ),
  playback_75_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 75% of this video.' }),
  ),
})
  .annotate({
    description: 'Nonpublic engagement metrics for the media at the time of the request.',
  })
  .annotate({ identifier: 'MediaNonPublicMetrics' })

export type MediaNonPublicMetrics = Schema.Schema.Type<typeof MediaNonPublicMetricsSchema>

export const MediaOrganicMetricsSchema = Schema.Struct({
  cta_url_click_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: "Number of clicks on the video's call-to-action URL." }),
  ),
  cta_watch_click_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of clicks on the video\'s "watch" call to action.' }),
  ),
  playback_0_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who started playback (0% quartile) of this video.',
    }),
  ),
  playback_100_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who completed playback (100% quartile) of this video.',
    }),
  ),
  playback_25_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 25% of this video.' }),
  ),
  playback_50_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 50% of this video.' }),
  ),
  playback_75_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 75% of this video.' }),
  ),
  view_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'The number of organic views of this video.' }),
  ),
  watch_time_ms: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Total time this video has been watched, in milliseconds.' }),
  ),
})
  .annotate({
    description:
      'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
  })
  .annotate({ identifier: 'MediaOrganicMetrics' })

export type MediaOrganicMetrics = Schema.Schema.Type<typeof MediaOrganicMetricsSchema>

export const MediaPromotedMetricsSchema = Schema.Struct({
  playback_0_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who started playback (0% quartile) of this video.',
    }),
  ),
  playback_100_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description: 'Number of users who completed playback (100% quartile) of this video.',
    }),
  ),
  playback_25_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 25% of this video.' }),
  ),
  playback_50_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 50% of this video.' }),
  ),
  playback_75_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of users who watched at least 75% of this video.' }),
  ),
  view_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({
      description:
        'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
    }),
  ),
})
  .annotate({
    description: 'Promoted nonpublic engagement metrics for the media at the time of the request.',
  })
  .annotate({ identifier: 'MediaPromotedMetrics' })

export type MediaPromotedMetrics = Schema.Schema.Type<typeof MediaPromotedMetricsSchema>

export const MediaPublicMetricsSchema = Schema.Struct({
  view_count: Schema.Union([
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
    .annotate({ description: 'The number of times this video has been viewed.' }),
})
  .annotate({ description: 'Public engagement metrics for the media at the time of the request.' })
  .annotate({ identifier: 'MediaPublicMetrics' })

export type MediaPublicMetrics = Schema.Schema.Type<typeof MediaPublicMetricsSchema>

export const MediaRevenueSchema = Schema.Struct({
  amount_micros: Schema.Union([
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
      description: 'Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.',
    }),
  currency_code: Schema.String.annotate({
    description: 'ISO 4217 code of the currency `amount_micros` is denominated in.',
  }),
})
  .annotate({
    description:
      'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
  })
  .annotate({ identifier: 'MediaRevenue' })

export type MediaRevenue = Schema.Schema.Type<typeof MediaRevenueSchema>

export const MediaVariantsSchema = Schema.Array(
  Schema.Struct({
    bit_rate: Schema.optionalKey(
      Schema.NullOr(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({
        description:
          'The bit rate of this variant, in bits per second. Absent for playlist variants.',
      }),
    ),
    content_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
      }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The URL to this media variant.' }),
    ),
  }).annotate({ description: 'A single playback or display variant of a media object.' }),
)
  .annotate({
    description:
      'Each media object may have multiple display or playback variants, with different resolutions or formats.',
  })
  .annotate({ identifier: 'MediaVariants' })

export type MediaVariants = Schema.Schema.Type<typeof MediaVariantsSchema>

export const MediaSchema = Schema.Struct({
  alt_text: Schema.optionalKey(Schema.String),
  duration_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  media_key: Schema.optionalKey(Schema.String),
  non_public_metrics: Schema.optionalKey(MediaNonPublicMetricsSchema),
  organic_metrics: Schema.optionalKey(MediaOrganicMetricsSchema),
  preview_image_url: Schema.optionalKey(Schema.String),
  promoted_metrics: Schema.optionalKey(MediaPromotedMetricsSchema),
  public_metrics: Schema.optionalKey(MediaPublicMetricsSchema),
  revenue: Schema.optionalKey(MediaRevenueSchema),
  type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  variants: Schema.optionalKey(MediaVariantsSchema),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Media' })

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const PlaceContainedWithinSchema = Schema.Array(Schema.String)
  .annotate({ description: 'A list of unique identifiers of the Places that contain this place.' })
  .annotate({ identifier: 'PlaceContainedWithin' })

export type PlaceContainedWithin = Schema.Schema.Type<typeof PlaceContainedWithinSchema>

export const PlaceGeoSchema = Schema.Struct({
  bbox: Schema.Array(Schema.Number)
    .check(Schema.isBetweenLength(4, 4))
    .annotate({
      description:
        'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
    }),
  properties: Schema.Struct({}).annotate({ description: 'Additional GeoJSON feature properties.' }),
  type: Schema.Union([Schema.Literal('Feature')]).annotate({
    description: 'The GeoJSON feature type.',
  }),
})
  .annotate({
    description: 'The geographic location of this place, expressed as a GeoJSON Feature.',
  })
  .annotate({ identifier: 'PlaceGeo' })

export type PlaceGeo = Schema.Schema.Type<typeof PlaceGeoSchema>

export const PlaceSchema = Schema.Struct({
  contained_within: Schema.optionalKey(PlaceContainedWithinSchema),
  country: Schema.optionalKey(Schema.String),
  country_code: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  geo: Schema.optionalKey(PlaceGeoSchema),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  place_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Place' })

export type Place = Schema.Schema.Type<typeof PlaceSchema>

export const PollOptionsSchema = Schema.Array(
  Schema.Struct({
    label: Schema.String.annotate({ description: 'The text label of this poll option.' }),
    position: Schema.Union([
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
      .annotate({ description: 'The 1-based position of this option within the poll.' }),
    votes: Schema.Union([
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
      .annotate({ description: 'The number of votes this option has received.' }),
  }).annotate({ description: 'A single option (choice) available in a poll.' }),
)
  .annotate({ description: 'The list of options (choices) available in this poll.' })
  .annotate({ identifier: 'PollOptions' })

export type PollOptions = Schema.Schema.Type<typeof PollOptionsSchema>

export const PollSchema = Schema.Struct({
  duration_minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end_datetime: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(PollOptionsSchema),
  voting_status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Poll' })

export type Poll = Schema.Schema.Type<typeof PollSchema>

export const PostAttachmentsSchema = Schema.Struct({
  media_keys: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Media keys of media attached to this Post.',
    }),
  ),
  media_source_tweet_id: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'IDs of the source Posts the attached media originated from.',
    }),
  ),
  poll_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'IDs of polls attached to this Post.',
    }),
  ),
})
  .annotate({ description: 'Specifies the type of attachments (if any) present in this Post.' })
  .annotate({ identifier: 'PostAttachments' })

export type PostAttachments = Schema.Schema.Type<typeof PostAttachmentsSchema>

export const PostContextAnnotationsSchema = Schema.Array(
  Schema.Struct({
    domain: Schema.Union([
      Schema.Struct({
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }).annotate({ description: 'A domain or entity referenced by a context annotation.' }),
    ]).annotate({ description: 'The domain (broad category) this annotation belongs to.' }),
    entity: Schema.Union([
      Schema.Struct({
        description: Schema.optionalKey(Schema.NullOr(Schema.String)),
        id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }).annotate({ description: 'A domain or entity referenced by a context annotation.' }),
    ]).annotate({ description: 'The specific entity recognized within the domain.' }),
  }).annotate({
    description: 'A single inferred annotation about the Post (domain and entity context).',
  }),
)
  .annotate({ description: 'Annotations inferred about the Post (domain and entity context).' })
  .annotate({ identifier: 'PostContextAnnotations' })

export type PostContextAnnotations = Schema.Schema.Type<typeof PostContextAnnotationsSchema>

export const PostDisplayTextRangeSchema = Schema.Array(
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
)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({
    description:
      'The inclusive start and exclusive end indices of the displayable content of the Post.',
  })
  .annotate({ identifier: 'PostDisplayTextRange' })

export type PostDisplayTextRange = Schema.Schema.Type<typeof PostDisplayTextRangeSchema>

export const PostEditControlsSchema = Schema.Struct({
  editable_until: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The time until which this Post can be edited.',
    }),
  ),
  edits_remaining: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of edits still allowed for this Post.' }),
  ),
  is_edit_eligible: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates whether this Post is eligible to be edited.',
    }),
  ),
})
  .annotate({ description: 'Indicates how much longer (if at all) this Post can be edited.' })
  .annotate({ identifier: 'PostEditControls' })

export type PostEditControls = Schema.Schema.Type<typeof PostEditControlsSchema>

export const PostEntitiesSchema = Schema.Struct({
  cashtags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'End index in the text (exclusive).' }),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Start index in the text (inclusive).' }),
          tag: Schema.String,
        }).annotate({ description: 'A hashtag or cashtag entity.' }),
      ),
    ),
  ),
  hashtags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'End index in the text (exclusive).' }),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Start index in the text (inclusive).' }),
          tag: Schema.String,
        }).annotate({ description: 'A hashtag or cashtag entity.' }),
      ),
    ),
  ),
  mentions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          username: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }).annotate({ description: 'A user mention entity.' }),
      ),
    ),
  ),
  urls: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Description of the linked page, when available.',
            }),
          ),
          display_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL as displayed in the Post text.',
            }),
          ),
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expanded_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The fully resolved URL.' }),
          ),
          images: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  height: Schema.optionalKey(
                    Schema.NullOr(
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
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                    ),
                  ),
                  url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  width: Schema.optionalKey(
                    Schema.NullOr(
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
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                    ),
                  ),
                }).annotate({ description: 'A preview image for a linked page.' }),
              ),
            ),
          ),
          media_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          status: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({ description: 'HTTP status from resolving the URL.' }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Title of the linked page, when available.',
            }),
          ),
          unwound_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The final destination after following redirects.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The t.co shortened URL.' }),
          ),
        }).annotate({
          description: 'A URL entity found in the Post text, enriched with link metadata.',
        }),
      ),
    ),
  ),
})
  .annotate({
    description: 'A list of metadata entities (hashtags, mentions, URLs) found in the Post text.',
  })
  .annotate({ identifier: 'PostEntities' })

export type PostEntities = Schema.Schema.Type<typeof PostEntitiesSchema>

export const PostGeoSchema = Schema.Struct({
  coordinates: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        coordinates: Schema.Array(Schema.Number)
          .check(Schema.isBetweenLength(2, 2))
          .annotate({ description: '[longitude, latitude].' }),
        type: Schema.Literal('Point').annotate({ description: 'The GeoJSON geometry type.' }),
      }),
    ).annotate({ description: 'A GeoJSON Point geometry.' }),
  ),
  place_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of the tagged place.',
    }),
  ),
})
  .annotate({ description: 'The location tagged on the Post, if the user provided one.' })
  .annotate({ identifier: 'PostGeo' })

export type PostGeo = Schema.Schema.Type<typeof PostGeoSchema>

export const PostMatchedMediaNotesSchema = Schema.Array(
  Schema.Struct({
    match_status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The status of the media note match.' }),
    ),
    note_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The matched note's unique identifier.",
      }),
    ),
  }).annotate({ description: 'A Community-Notes media match for this Post.' }),
)
  .annotate({ description: 'Community-Notes media matches for this Post.' })
  .annotate({ identifier: 'PostMatchedMediaNotes' })

export type PostMatchedMediaNotes = Schema.Schema.Type<typeof PostMatchedMediaNotesSchema>

export const PostMediaMetadataSchema = Schema.Array(
  Schema.Struct({
    alt_text: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Alternative text describing the media for accessibility.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of the media.' }),
    ),
    media_key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The unique identifier of the media.' }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Title of the media.' }),
    ),
  }).annotate({ description: 'Metadata for one media item attached to this Post.' }),
)
  .annotate({ description: 'Metadata for media attached to this Post.' })
  .annotate({ identifier: 'PostMediaMetadata' })

export type PostMediaMetadata = Schema.Schema.Type<typeof PostMediaMetadataSchema>

export const PostNotePostSchema = Schema.Struct({
  entities: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cashtags: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'End index in the text (exclusive).' }),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Start index in the text (inclusive).' }),
                tag: Schema.String,
              }).annotate({ description: 'A hashtag or cashtag entity.' }),
            ),
          ),
        ),
        hashtags: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'End index in the text (exclusive).' }),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Start index in the text (inclusive).' }),
                tag: Schema.String,
              }).annotate({ description: 'A hashtag or cashtag entity.' }),
            ),
          ),
        ),
        mentions: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                username: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }).annotate({ description: 'A user mention entity.' }),
            ),
          ),
        ),
        urls: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                display_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                expanded_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                url: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }).annotate({ description: 'A URL entity found in note Post text.' }),
            ),
          ),
        ),
      }),
    ).annotate({
      description:
        'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
    }),
  ),
  text: Schema.String.annotate({ description: 'The full note text of the Post.' }),
})
  .annotate({ description: 'The full content of the Post, including text beyond 280 characters.' })
  .annotate({ identifier: 'PostNotePost' })

export type PostNotePost = Schema.Schema.Type<typeof PostNotePostSchema>

export const PostNoteRequestSuggestionsSchema = Schema.Array(
  Schema.Struct({
    source_link: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A suggested source link supporting the note request.',
      }),
    ),
    suggestion: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The text of the note request suggestion.',
      }),
    ),
    suggestion_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the note request suggestion.',
      }),
    ),
  }).annotate({ description: 'A Community-Notes request suggestion for this Post.' }),
)
  .annotate({ description: 'Community-Notes request suggestions for this Post.' })
  .annotate({ identifier: 'PostNoteRequestSuggestions' })

export type PostNoteRequestSuggestions = Schema.Schema.Type<typeof PostNoteRequestSuggestionsSchema>

export const PostPublicMetricsSchema = Schema.Struct({
  bookmark_count: Schema.Union([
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
    .annotate({ description: 'Number of times this Post has been bookmarked.' }),
  impression_count: Schema.Union([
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
    .annotate({ description: 'Number of times this Post has been viewed.' }),
  like_count: Schema.Union([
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
    .annotate({ description: 'Number of likes on this Post.' }),
  quote_count: Schema.Union([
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
    .annotate({ description: 'Number of quote Posts of this Post.' }),
  reply_count: Schema.Union([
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
    .annotate({ description: 'Number of replies to this Post.' }),
  repost_count: Schema.Union([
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
    .annotate({ description: 'Number of times this Post has been reposted.' }),
})
  .annotate({ description: 'Engagement metrics for the Post at the time of the request.' })
  .annotate({ identifier: 'PostPublicMetrics' })

export type PostPublicMetrics = Schema.Schema.Type<typeof PostPublicMetricsSchema>

export const PostReferencedPostsSchema = Schema.Array(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique identifier of the referenced Post.' }),
    type: Schema.Union([
      Schema.Literals(['retweeted', 'quoted', 'replied_to']).annotate({
        description: 'The kind of Post-to-Post reference.',
      }),
    ]).annotate({ description: 'How this Post references the other Post.' }),
  }).annotate({
    description: 'A reference from this Post to another Post (repost, quote, or reply).',
  }),
)
  .annotate({
    description:
      "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
  })
  .annotate({ identifier: 'PostReferencedPosts' })

export type PostReferencedPosts = Schema.Schema.Type<typeof PostReferencedPostsSchema>

export const PostScopesSchema = Schema.Struct({
  followers: Schema.Boolean.annotate({
    description: "Indicates whether visibility of this Post is limited to the author's followers.",
  }),
})
  .annotate({ description: 'The scopes for this Post.' })
  .annotate({ identifier: 'PostScopes' })

export type PostScopes = Schema.Schema.Type<typeof PostScopesSchema>

export const PostSuggestedSourceLinksSchema = Schema.Array(Schema.String)
  .annotate({ description: 'URLs suggested as sources for this Post.' })
  .annotate({ identifier: 'PostSuggestedSourceLinks' })

export type PostSuggestedSourceLinks = Schema.Schema.Type<typeof PostSuggestedSourceLinksSchema>

export const PostSuggestedSourceLinksWithCountsSchema = Schema.Array(
  Schema.Struct({
    count: Schema.optionalKey(
      Schema.NullOr(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ).annotate({ description: 'Number of times this source link was suggested.' }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The suggested source URL.' }),
    ),
  }).annotate({
    description: 'A suggested source URL for this Post with the number of times it was suggested.',
  }),
)
  .annotate({
    description:
      'Suggested source URLs for this Post, each with the number of times it was suggested.',
  })
  .annotate({ identifier: 'PostSuggestedSourceLinksWithCounts' })

export type PostSuggestedSourceLinksWithCounts = Schema.Schema.Type<
  typeof PostSuggestedSourceLinksWithCountsSchema
>

export const PostWithheldSchema = Schema.Struct({
  copyright: Schema.Boolean.annotate({
    description: 'Indicates whether this content is withheld due to a copyright claim.',
  }),
  country_codes: Schema.Array(Schema.String).annotate({
    description: 'Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.',
  }),
  scope: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['post', 'user'])).annotate({
      description: 'Whether the withholding applies to a Post or a User.',
    }),
  ),
})
  .annotate({ description: 'Withholding details for withheld content.' })
  .annotate({ identifier: 'PostWithheld' })

export type PostWithheld = Schema.Schema.Type<typeof PostWithheldSchema>

export const PostSchema = Schema.Struct({
  article: Schema.optionalKey(Schema.Struct({})),
  article_title: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Metadata about the long-form Article attached to this Post, if any.',
    }),
  ),
  attachments: Schema.optionalKey(PostAttachmentsSchema),
  author_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the author of this Post.' }),
  ),
  card_uri: Schema.optionalKey(Schema.String),
  community_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Community this Post belongs to, if any.',
    }),
  ),
  context_annotations: Schema.optionalKey(PostContextAnnotationsSchema),
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the conversation this Post belongs to (matches the root Post's ID).",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time of the Post.' }),
  ),
  display_text_range: Schema.optionalKey(PostDisplayTextRangeSchema),
  edit_controls: Schema.optionalKey(PostEditControlsSchema),
  edit_history_post_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of Post IDs in this Post's edit history chain.",
    }),
  ),
  entities: Schema.optionalKey(PostEntitiesSchema),
  geo: Schema.optionalKey(PostGeoSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this Post.' }),
  ),
  in_reply_to_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the User this Post is replying to.',
    }),
  ),
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Language of the Post, if detected by X. Returned as a BCP47 language tag.',
    }),
  ),
  matched_media_notes: Schema.optionalKey(PostMatchedMediaNotesSchema),
  media_metadata: Schema.optionalKey(PostMediaMetadataSchema),
  non_public_metrics: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Nonpublic engagement metrics for the Post at the time of the request.',
    }),
  ),
  note_post: Schema.optionalKey(PostNotePostSchema),
  note_request_suggestions: Schema.optionalKey(PostNoteRequestSuggestionsSchema),
  organic_metrics: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Organic nonpublic engagement metrics for the Post at the time of the request.',
    }),
  ),
  paid_partnership: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
    }),
  ),
  possibly_sensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
    }),
  ),
  promoted_metrics: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Promoted nonpublic engagement metrics for the Post at the time of the request.',
    }),
  ),
  public_metrics: Schema.optionalKey(PostPublicMetricsSchema),
  referenced_posts: Schema.optionalKey(PostReferencedPostsSchema),
  reply_settings: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shows who can reply to this Post.' }),
  ),
  scopes: Schema.optionalKey(PostScopesSchema),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the app the user posted from. This is deprecated.',
    }),
  ),
  suggested_source_links: Schema.optionalKey(PostSuggestedSourceLinksSchema),
  suggested_source_links_with_counts: Schema.optionalKey(PostSuggestedSourceLinksWithCountsSchema),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The content of the Post.' })),
  username: Schema.optionalKey(Schema.String),
  withheld: Schema.optionalKey(PostWithheldSchema),
}).annotate({ identifier: 'Post' })

export type Post = Schema.Schema.Type<typeof PostSchema>

export const TopicSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Topic' })

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const UserAffiliationSchema = Schema.Struct({
  badge_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "URL of the affiliation badge image shown on the User's profile.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Description of the affiliation.' }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'URL associated with the affiliation.' }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'A list of unique identifiers of the accounts this User is affiliated with.',
    }),
  ),
})
  .annotate({ description: "Metadata about a user's affiliation." })
  .annotate({ identifier: 'UserAffiliation' })

export type UserAffiliation = Schema.Schema.Type<typeof UserAffiliationSchema>

export const UserConnectionStatusSchema = Schema.Array(
  Schema.Literals([
    'blocking',
    'follow_request_received',
    'follow_request_sent',
    'followed_by',
    'following',
    'muting',
  ]).annotate({ description: 'A connection between the authenticated User and this User.' }),
)
  .annotate({
    description: 'Returns detailed information about the relationship between two users.',
  })
  .annotate({ identifier: 'UserConnectionStatus' })

export type UserConnectionStatus = Schema.Schema.Type<typeof UserConnectionStatusSchema>

export const UserEntitiesSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        cashtags: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'End index in the text (exclusive).' }),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Start index in the text (inclusive).' }),
                tag: Schema.String,
              }).annotate({ description: 'A hashtag or cashtag entity.' }),
            ),
          ),
        ),
        hashtags: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'End index in the text (exclusive).' }),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Start index in the text (inclusive).' }),
                tag: Schema.String,
              }).annotate({ description: 'A hashtag or cashtag entity.' }),
            ),
          ),
        ),
        mentions: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                username: Schema.String,
              }).annotate({ description: 'A user mention entity.' }),
            ),
          ),
        ),
        urls: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Description of the linked page, when available.',
                  }),
                ),
                display_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The URL as displayed in the Post text.',
                  }),
                ),
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                expanded_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'The fully resolved URL.' }),
                ),
                images: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Array(
                      Schema.Struct({
                        height: Schema.optionalKey(
                          Schema.NullOr(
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
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                          ),
                        ),
                        url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        width: Schema.optionalKey(
                          Schema.NullOr(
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
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                          ),
                        ),
                      }).annotate({ description: 'A preview image for a linked page.' }),
                    ),
                  ),
                ),
                media_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                status: Schema.optionalKey(
                  Schema.NullOr(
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                  ).annotate({ description: 'HTTP status from resolving the URL.' }),
                ),
                title: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Title of the linked page, when available.',
                  }),
                ),
                unwound_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The final destination after following redirects.',
                  }),
                ),
                url: Schema.String.annotate({ description: 'The t.co shortened URL.' }),
              }).annotate({ description: 'A URL entity found in profile text.' }),
            ),
          ),
        ),
      }),
    ).annotate({ description: "Entities found in the User's bio." }),
  ),
  url: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        urls: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Description of the linked page, when available.',
                  }),
                ),
                display_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The URL as displayed in the Post text.',
                  }),
                ),
                end: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                expanded_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'The fully resolved URL.' }),
                ),
                images: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Array(
                      Schema.Struct({
                        height: Schema.optionalKey(
                          Schema.NullOr(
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
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                          ),
                        ),
                        url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        width: Schema.optionalKey(
                          Schema.NullOr(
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
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                          ),
                        ),
                      }).annotate({ description: 'A preview image for a linked page.' }),
                    ),
                  ),
                ),
                media_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
                start: Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                status: Schema.optionalKey(
                  Schema.NullOr(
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                  ).annotate({ description: 'HTTP status from resolving the URL.' }),
                ),
                title: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Title of the linked page, when available.',
                  }),
                ),
                unwound_url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The final destination after following redirects.',
                  }),
                ),
                url: Schema.String.annotate({ description: 'The t.co shortened URL.' }),
              }).annotate({ description: 'A URL entity found in profile text.' }),
            ),
          ),
        ),
      }),
    ).annotate({ description: "Entities for the User's profile website URL." }),
  ),
})
  .annotate({ description: "A list of metadata found in the User's profile description." })
  .annotate({ identifier: 'UserEntities' })

export type UserEntities = Schema.Schema.Type<typeof UserEntitiesSchema>

export const UserPublicMetricsSchema = Schema.Struct({
  followers_count: Schema.Union([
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
    .annotate({ description: 'Number of Users who follow this User.' }),
  following_count: Schema.Union([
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
    .annotate({ description: 'Number of Users this User follows.' }),
  like_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of Posts this User has liked.' }),
  ),
  listed_count: Schema.Union([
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
    .annotate({ description: 'Number of Lists that include this User.' }),
  media_count: Schema.optionalKey(
    Schema.NullOr(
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
    ).annotate({ description: 'Number of media items posted by this User.' }),
  ),
  post_count: Schema.Union([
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
    .annotate({ description: 'Number of Posts (including Reposts) created by this User.' }),
})
  .annotate({ description: 'A list of metrics for this User.' })
  .annotate({ identifier: 'UserPublicMetrics' })

export type UserPublicMetrics = Schema.Schema.Type<typeof UserPublicMetricsSchema>

export const UserSubscriptionSchema = Schema.Struct({
  subscribes_to_you: Schema.Boolean.annotate({
    description: 'Indicates if this User subscribes to you.',
  }),
})
  .annotate({ description: 'The subscription relationship between this User and you.' })
  .annotate({ identifier: 'UserSubscription' })

export type UserSubscription = Schema.Schema.Type<typeof UserSubscriptionSchema>

export const UserWithheldSchema = Schema.Struct({
  country_codes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('user')).annotate({
      description:
        'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
    }),
  ),
})
  .annotate({ description: 'Withholding details for withheld content.' })
  .annotate({ identifier: 'UserWithheld' })

export type UserWithheld = Schema.Schema.Type<typeof UserWithheldSchema>

export const UserSchema = Schema.Struct({
  active_follower_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
    }),
  ),
  affiliation: Schema.optionalKey(UserAffiliationSchema),
  confirmed_email: Schema.optionalKey(Schema.String),
  connection_status: Schema.optionalKey(UserConnectionStatusSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time of this User.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text of this User's profile description (also known as bio), if the User provided one.",
    }),
  ),
  entities: Schema.optionalKey(UserEntitiesSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this User.' }),
  ),
  is_identity_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this User has completed identity verification.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
    }),
  ),
  most_recent_post_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique identifier of this User's most recent Post." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The friendly name of this User, as shown on their profile.',
    }),
  ),
  org_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
    }),
  ),
  parody: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if this User is a parody account.' }),
  ),
  pinned_post_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Unique identifier of this User's pinned Post." }),
  ),
  profile_banner_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to the profile banner for this User.' }),
  ),
  profile_image_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to the profile image for this User.' }),
  ),
  protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
    }),
  ),
  public_metrics: Schema.optionalKey(UserPublicMetricsSchema),
  receives_your_chat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
    }),
  ),
  receives_your_dm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
    }),
  ),
  subscriber_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of Premium subscribers of this User.',
    }),
  ),
  subscribes_to_you: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if this User subscribes to you.' }),
  ),
  subscription: Schema.optionalKey(UserSubscriptionSchema),
  subscription_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL specified in the User's profile." }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The X handle (screen name) of this User.' }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if this User is a verified X User.' }),
  ),
  verified_followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of verified followers of this User.',
    }),
  ),
  verified_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The X Blue verified type of the user, e.g.: blue, government, business or none.',
    }),
  ),
  withheld: Schema.optionalKey(UserWithheldSchema),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ExpansionsSchema = Schema.Struct({
  calls: Schema.optionalKey(Schema.Array(CallSchema)),
  media: Schema.optionalKey(Schema.Array(MediaSchema)),
  places: Schema.optionalKey(Schema.Array(PlaceSchema)),
  polls: Schema.optionalKey(Schema.Array(PollSchema)),
  posts: Schema.optionalKey(Schema.Array(PostSchema)),
  topics: Schema.optionalKey(Schema.Array(TopicSchema)),
  users: Schema.optionalKey(Schema.Array(UserSchema)),
}).annotate({ identifier: 'Expansions' })

export type Expansions = Schema.Schema.Type<typeof ExpansionsSchema>

export const ProfileUpdateActivityResponsePayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['after', 'before'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfileUpdateActivityResponsePayload' })

export type ProfileUpdateActivityResponsePayload = Schema.Schema.Type<
  typeof ProfileUpdateActivityResponsePayloadSchema
>

export const NewsActivityResponsePayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    headline: Schema.optionalKey(Schema.String),
    hook: Schema.optionalKey(Schema.String),
    summary: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['category', 'headline', 'hook', 'summary'].includes(key)),
    ),
  )
  .annotate({ identifier: 'NewsActivityResponsePayload' })

export type NewsActivityResponsePayload = Schema.Schema.Type<
  typeof NewsActivityResponsePayloadSchema
>

export const TrendActivityLocationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.optionalKey(Schema.String),
    country_code: Schema.optionalKey(Schema.String),
    name: Schema.String,
    parent_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    place_type: Schema.optionalKey(Schema.Literals(['town', 'country', 'supername'])),
    woeid: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The location where the trend surfaced.' })
  .annotate({ identifier: 'TrendActivityLocation' })

export type TrendActivityLocation = Schema.Schema.Type<typeof TrendActivityLocationSchema>

export const TrendActivityResponsePayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    location: TrendActivityLocationSchema,
    trend_name: Schema.String,
    tweet_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['location', 'trend_name', 'tweet_count'].includes(key)),
    ),
  )
  .annotate({ description: 'A newly surfaced trend in a WOEID location.' })
  .annotate({ identifier: 'TrendActivityResponsePayload' })

export type TrendActivityResponsePayload = Schema.Schema.Type<
  typeof TrendActivityResponsePayloadSchema
>

export const FollowActivityResponsePayloadSchema = Schema.StructWithRest(
  Schema.Struct({ source: Schema.optionalKey(UserSchema), target: Schema.optionalKey(UserSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['source', 'target'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FollowActivityResponsePayload' })

export type FollowActivityResponsePayload = Schema.Schema.Type<
  typeof FollowActivityResponsePayloadSchema
>

export const PostIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({
    description: 'Unique identifier of a Post',
    jsonSchemaExamples: ['1346889436626259968'],
  })
  .annotate({ identifier: 'PostId' })

export type PostId = Schema.Schema.Type<typeof PostIdSchema>

export const PostDeleteActivityResponsePayloadSchema = Schema.StructWithRest(
  Schema.Struct({ author_id: UserIdSchema, id: PostIdSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['author_id', 'id'].includes(key)),
    ),
  )
  .annotate({ description: 'The identity of a deleted Post.' })
  .annotate({ identifier: 'PostDeleteActivityResponsePayload' })

export type PostDeleteActivityResponsePayload = Schema.Schema.Type<
  typeof PostDeleteActivityResponsePayloadSchema
>

export const LikeIdSchema = Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,40}$/))
  .annotate({
    description: 'The unique identifier of this Like.',
    jsonSchemaExamples: ['8ba4f34e6235d905a46bac021d98e923'],
  })
  .annotate({ identifier: 'LikeId' })

export type LikeId = Schema.Schema.Type<typeof LikeIdSchema>

export const LikeWithPostAuthorSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation time of the Tweet.',
      jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
    }),
  ),
  id: Schema.optionalKey(LikeIdSchema),
  liked_tweet_id: Schema.optionalKey(PostIdSchema),
  timestamp_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Timestamp in milliseconds of creation.',
    }),
  ),
  tweet_author_id: Schema.optionalKey(UserIdSchema),
})
  .annotate({ description: 'A Like event, with the tweet author user and the tweet being liked' })
  .annotate({ identifier: 'LikeWithPostAuthor' })

export type LikeWithPostAuthor = Schema.Schema.Type<typeof LikeWithPostAuthorSchema>

export const ActivityStreamingResponsePayloadSchema = Schema.Union([
  (() => {
    const M0 = ProfileUpdateActivityResponsePayloadSchema
    const M1 = Schema.Struct({
      '../event_type': Schema.Literals([
        'profile.update.affiliate_badge',
        'profile.update.banner_picture',
        'profile.update.bio',
        'profile.update.geo',
        'profile.update.handle',
        'profile.update.profile_picture',
        'profile.update.screenname',
        'profile.update.url',
        'profile.update.verified_badge',
      ]),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = NewsActivityResponsePayloadSchema
    const M1 = Schema.Struct({ '../event_type': Schema.Literal('news.new') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TrendActivityResponsePayloadSchema
    const M1 = Schema.Struct({ '../event_type': Schema.Literal('trends.new') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FollowActivityResponsePayloadSchema
    const M1 = Schema.Struct({
      '../event_type': Schema.Literals([
        'follow.follow',
        'follow.unfollow',
        'subscriptions.subscribe',
        'subscriptions.unsubscribe',
      ]),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PostSchema
    const M1 = Schema.Struct({
      '../event_type': Schema.Literals([
        'post.create',
        'post.mention.create',
        'post.quote.create',
        'post.reply.create',
        'post.repost.create',
      ]),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PostDeleteActivityResponsePayloadSchema
    const M1 = Schema.Struct({ '../event_type': Schema.Literal('post.delete') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LikeWithPostAuthorSchema
    const M1 = Schema.Struct({ '../event_type': Schema.Literal('like.create') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'ActivityStreamingResponsePayload' })

export type ActivityStreamingResponsePayload = Schema.Schema.Type<
  typeof ActivityStreamingResponsePayloadSchema
>

export const ActivityStreamResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The time the activity occurred, not when it was delivered.',
          jsonSchemaExamples: ['2026-10-06T22:20:14.123Z'],
        }),
      ),
      event_type: Schema.optionalKey(Schema.String),
      event_uuid: Schema.optionalKey(ActivityEventIdSchema),
      filter: Schema.optionalKey(ActivitySubscriptionFilterSchema),
      includes: Schema.optionalKey(ExpansionsSchema),
      payload: Schema.optionalKey(ActivityStreamingResponsePayloadSchema),
      tag: Schema.optionalKey(Schema.String),
    }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})
  .annotate({
    description: 'An activity event or error that can be returned by the x activity streaming API.',
  })
  .annotate({ identifier: 'ActivityStreamResponse' })

export type ActivityStreamResponse = Schema.Schema.Type<typeof ActivityStreamResponseSchema>

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier: 'AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'AddChatGroupAdminsActionSignaturesMessageEventSignature' })

export type AddChatGroupAdminsActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupAdminsActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema.annotate({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'AddChatGroupAdminsActionSignatures' })

export type AddChatGroupAdminsActionSignatures = Schema.Schema.Type<
  typeof AddChatGroupAdminsActionSignaturesSchema
>

export const AddChatGroupAdminsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(AddChatGroupAdminsActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'List of member user IDs to make admins.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures', 'user_ids'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AddChatGroupAdminsRequest' })

export type AddChatGroupAdminsRequest = Schema.Schema.Type<typeof AddChatGroupAdminsRequestSchema>

export const AddChatGroupAdminsResponseDataSchema = Schema.Struct({
  added: Schema.Boolean.annotate({ description: 'Whether the admins were added.' }),
}).annotate({ identifier: 'AddChatGroupAdminsResponseData' })

export type AddChatGroupAdminsResponseData = Schema.Schema.Type<
  typeof AddChatGroupAdminsResponseDataSchema
>

export const AddChatGroupAdminsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddChatGroupAdminsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddChatGroupAdminsResponse' })

export type AddChatGroupAdminsResponse = Schema.Schema.Type<typeof AddChatGroupAdminsResponseSchema>

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier: 'AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'AddChatGroupMembersActionSignaturesMessageEventSignature' })

export type AddChatGroupMembersActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupMembersActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddChatGroupMembersActionSignaturesMessageEventSignatureSchema.annotate({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'AddChatGroupMembersActionSignatures' })

export type AddChatGroupMembersActionSignatures = Schema.Schema.Type<
  typeof AddChatGroupMembersActionSignaturesSchema
>

export const AddChatGroupMembersConversationParticipantKeysSchema = Schema.Struct({
  encrypted_conversation_key: Schema.String.annotate({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: Schema.String.annotate({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: Schema.String.annotate({ description: 'Participant user ID.' }),
}).annotate({ identifier: 'AddChatGroupMembersConversationParticipantKeys' })

export type AddChatGroupMembersConversationParticipantKeys = Schema.Schema.Type<
  typeof AddChatGroupMembersConversationParticipantKeysSchema
>

export const AddChatGroupMembersRequestSchema = Schema.Struct({
  action_signatures: Schema.optionalKey(
    Schema.Array(AddChatGroupMembersActionSignaturesSchema).annotate({
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  conversation_key_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the new rotated conversation key.' }),
  ),
  conversation_participant_keys: Schema.optionalKey(
    Schema.Array(AddChatGroupMembersConversationParticipantKeysSchema).annotate({
      description: 'Encrypted conversation keys for each participant.',
    }),
  ),
  encrypted_avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Re-encrypted group avatar URL with new conversation key.',
    }),
  ),
  encrypted_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Re-encrypted group title with new conversation key.' }),
  ),
  user_ids: Schema.Array(Schema.String).annotate({
    description: 'List of user IDs to add to the group conversation.',
  }),
}).annotate({ identifier: 'AddChatGroupMembersRequest' })

export type AddChatGroupMembersRequest = Schema.Schema.Type<typeof AddChatGroupMembersRequestSchema>

export const AddChatGroupMembersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddChatGroupMembersResponse' })

export type AddChatGroupMembersResponse = Schema.Schema.Type<
  typeof AddChatGroupMembersResponseSchema
>

export const AddChatModeratorRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
      description: 'The user to appoint as a moderator.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))))
  .annotate({ identifier: 'AddChatModeratorRequest' })

export type AddChatModeratorRequest = Schema.Schema.Type<typeof AddChatModeratorRequestSchema>

export const AddChatModeratorResponseDataSchema = Schema.Struct({
  moderator_user_ids: Schema.Array(Schema.String).annotate({
    description: 'The user IDs currently appointed as chat moderators.',
  }),
}).annotate({ identifier: 'AddChatModeratorResponseData' })

export type AddChatModeratorResponseData = Schema.Schema.Type<
  typeof AddChatModeratorResponseDataSchema
>

export const AddChatModeratorResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddChatModeratorResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddChatModeratorResponse' })

export type AddChatModeratorResponse = Schema.Schema.Type<typeof AddChatModeratorResponseSchema>

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier: 'AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'AddConversationKeysActionSignaturesMessageEventSignature' })

export type AddConversationKeysActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof AddConversationKeysActionSignaturesMessageEventSignatureSchema
>

export const AddConversationKeysActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddConversationKeysActionSignaturesMessageEventSignatureSchema.annotate({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'AddConversationKeysActionSignatures' })

export type AddConversationKeysActionSignatures = Schema.Schema.Type<
  typeof AddConversationKeysActionSignaturesSchema
>

export const AddConversationKeysConversationParticipantKeysSchema = Schema.Struct({
  encrypted_conversation_key: Schema.String.annotate({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: Schema.String.annotate({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: Schema.String.annotate({ description: 'Participant user ID.' }),
}).annotate({ identifier: 'AddConversationKeysConversationParticipantKeys' })

export type AddConversationKeysConversationParticipantKeys = Schema.Schema.Type<
  typeof AddConversationKeysConversationParticipantKeysSchema
>

export const AddConversationKeysRequestSchema = Schema.Struct({
  action_signatures: Schema.optionalKey(
    Schema.Array(AddConversationKeysActionSignaturesSchema).annotate({
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  base64_encoded_key_rotation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base64-encoded key rotation payload for ratchet tree key management.',
    }),
  ),
  conversation_key_version: Schema.String.annotate({
    description:
      'Version of the conversation encryption key (typically a timestamp in milliseconds).',
  }),
  conversation_participant_keys: Schema.Array(
    AddConversationKeysConversationParticipantKeysSchema,
  ).annotate({ description: 'Encrypted conversation keys for each participant.' }),
}).annotate({ identifier: 'AddConversationKeysRequest' })

export type AddConversationKeysRequest = Schema.Schema.Type<typeof AddConversationKeysRequestSchema>

export const AddConversationKeysResponseDataSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Canonical ID of the conversation.' }),
  ),
  sequence_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sequence ID of the key change.' }),
  ),
}).annotate({ identifier: 'AddConversationKeysResponseData' })

export type AddConversationKeysResponseData = Schema.Schema.Type<
  typeof AddConversationKeysResponseDataSchema
>

export const AddConversationKeysResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddConversationKeysResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddConversationKeysResponse' })

export type AddConversationKeysResponse = Schema.Schema.Type<
  typeof AddConversationKeysResponseSchema
>

export const AddListsMemberRequestSchema = Schema.StructWithRest(
  Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))))
  .annotate({ identifier: 'AddListsMemberRequest' })

export type AddListsMemberRequest = Schema.Schema.Type<typeof AddListsMemberRequestSchema>

export const AddListsMemberResponseDataSchema = Schema.Struct({
  is_member: Schema.Boolean.annotate({
    description: 'Indicates whether the user is a member of the List.',
  }),
}).annotate({ identifier: 'AddListsMemberResponseData' })

export type AddListsMemberResponseData = Schema.Schema.Type<typeof AddListsMemberResponseDataSchema>

export const AddListsMemberResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddListsMemberResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddListsMemberResponse' })

export type AddListsMemberResponse = Schema.Schema.Type<typeof AddListsMemberResponseSchema>

export const AddMediaToLibraryMonetizationSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_countries: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z]{2}$/))).annotate({
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt()))
        .check(Schema.isMaxLength(2))
        .annotate({
          description:
            'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_countries',
          'blocked_advertiser_category_ids',
          'blocked_advertiser_ids',
          'enabled',
          'program_id',
          'video_category_ids',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddMediaToLibraryMonetization' })

export type AddMediaToLibraryMonetization = Schema.Schema.Type<
  typeof AddMediaToLibraryMonetizationSchema
>

export const AddMediaToLibraryRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Description shown with the video in the player card.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label of the item in the library.' }),
  ),
  media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)).annotate({
    description: 'The media key of the uploaded image, GIF or video to add.',
  }),
  monetization: Schema.optionalKey(
    AddMediaToLibraryMonetizationSchema.annotate({
      description: 'Monetization settings. Videos only.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the item in the library.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({ description: 'Title shown with the video in the player card.' }),
  ),
}).annotate({ identifier: 'AddMediaToLibraryRequest' })

export type AddMediaToLibraryRequest = Schema.Schema.Type<typeof AddMediaToLibraryRequestSchema>

export const AddMediaToLibraryResponseDataSchema = Schema.Struct({
  media_key: Schema.String.annotate({ description: 'The media key of the library item.' }),
}).annotate({ identifier: 'AddMediaToLibraryResponseData' })

export type AddMediaToLibraryResponseData = Schema.Schema.Type<
  typeof AddMediaToLibraryResponseDataSchema
>

export const AddMediaToLibraryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddMediaToLibraryResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddMediaToLibraryResponse' })

export type AddMediaToLibraryResponse = Schema.Schema.Type<typeof AddMediaToLibraryResponseSchema>

export const AddPostToAmplifyProgramsRequestSchema = Schema.Struct({
  blocked_advertiser_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).annotate({
      description: 'Advertiser account ids whose pre-rolls may not run on this post.',
    }),
  ),
  post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The post to publish. It must belong to the user.',
  }),
  program_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)))
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The programs to publish the post into.' }),
  promotion_ends_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When promotion of the post ends (ISO 8601).' }),
  ),
}).annotate({ identifier: 'AddPostToAmplifyProgramsRequest' })

export type AddPostToAmplifyProgramsRequest = Schema.Schema.Type<
  typeof AddPostToAmplifyProgramsRequestSchema
>

export const AddPostToAmplifyProgramsResponseDataSchema = Schema.Struct({
  added: Schema.Boolean.annotate({
    description: 'Whether the post was published into the programs.',
  }),
}).annotate({ identifier: 'AddPostToAmplifyProgramsResponseData' })

export type AddPostToAmplifyProgramsResponseData = Schema.Schema.Type<
  typeof AddPostToAmplifyProgramsResponseDataSchema
>

export const AddPostToAmplifyProgramsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddPostToAmplifyProgramsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddPostToAmplifyProgramsResponse' })

export type AddPostToAmplifyProgramsResponse = Schema.Schema.Type<
  typeof AddPostToAmplifyProgramsResponseSchema
>

export const AddUserPublicKeyPublicKeySchema = Schema.Struct({
  identity_public_key_signature: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signature over the identity public key.' }),
  ),
  public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity public key (base64 encoded).' }),
  ),
  public_key_fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fingerprint of the identity public key.' }),
  ),
  registration_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'Registration method for the public key.' }),
  ),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signing public key (base64 encoded).' }),
  ),
  signing_public_key_signature: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signature over the signing public key.' }),
  ),
}).annotate({ identifier: 'AddUserPublicKeyPublicKey' })

export type AddUserPublicKeyPublicKey = Schema.Schema.Type<typeof AddUserPublicKeyPublicKeySchema>

export const AddUserPublicKeyRequestSchema = Schema.Struct({
  public_key: AddUserPublicKeyPublicKeySchema.annotate({
    description: 'Public key registration payload.',
  }),
}).annotate({ identifier: 'AddUserPublicKeyRequest' })

export type AddUserPublicKeyRequest = Schema.Schema.Type<typeof AddUserPublicKeyRequestSchema>

export const AddUserPublicKeyResponseDataSchema = Schema.Struct({
  juicebox_config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Juicebox recovery-service configuration for this key.',
    }),
  ),
  public_key_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version assigned to the registered public key.' }),
  ),
}).annotate({ identifier: 'AddUserPublicKeyResponseData' })

export type AddUserPublicKeyResponseData = Schema.Schema.Type<
  typeof AddUserPublicKeyResponseDataSchema
>

export const AddUserPublicKeyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AddUserPublicKeyResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AddUserPublicKeyResponse' })

export type AddUserPublicKeyResponse = Schema.Schema.Type<typeof AddUserPublicKeyResponseSchema>

export const AnalyticsTimestampedMetricsSchema = Schema.Array(
  Schema.Struct({
    metrics: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          app_install_attempts: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          app_opens: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          bookmarks: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          detail_expands: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          email_tweet: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          engagements: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          follows: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          hashtag_clicks: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          impressions: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          likes: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          media_views: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          permalink_clicks: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          quote_tweets: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          replies: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          retweets: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          shares: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          unfollows: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          unlikes: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          url_clicks: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          user_profile_clicks: Schema.optionalKey(
            Schema.NullOr(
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ).annotate({ description: 'Engagement metric counts for this bucket.' }),
    ),
    timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Start of the metrics bucket, as an ISO 8601 date-time.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Time-bucketed engagement metrics for the Post, one entry per granularity bucket.',
  })
  .annotate({ identifier: 'AnalyticsTimestampedMetrics' })

export type AnalyticsTimestampedMetrics = Schema.Schema.Type<
  typeof AnalyticsTimestampedMetricsSchema
>

export const AnalyticsSchema = Schema.Struct({
  app_install_attempts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  app_opens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bookmarks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  detail_expands: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  email_tweet: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  engagements: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  follows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hashtag_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  impressions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  likes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  media_views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  permalink_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quote_tweets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  replies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retweets: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  shares: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timestamp: Schema.optionalKey(Schema.String),
  timestamped_metrics: Schema.optionalKey(AnalyticsTimestampedMetricsSchema),
  unfollows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unlikes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  url_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_profile_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Analytics' })

export type Analytics = Schema.Schema.Type<typeof AnalyticsSchema>

export const AnalyticsIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a Analytics' })
  .annotate({ identifier: 'AnalyticsId' })

export type AnalyticsId = Schema.Schema.Type<typeof AnalyticsIdSchema>

export const AppendMediaUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
      description:
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    segment_index: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ).annotate({ description: "The segment's position in the file, counting from 0." }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['media', 'segment_index'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AppendMediaUploadRequest' })

export type AppendMediaUploadRequest = Schema.Schema.Type<typeof AppendMediaUploadRequestSchema>

export const AppendMediaUploadResponseDataSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch seconds when the upload session expires.',
    }),
  ),
}).annotate({ identifier: 'AppendMediaUploadResponseData' })

export type AppendMediaUploadResponseData = Schema.Schema.Type<
  typeof AppendMediaUploadResponseDataSchema
>

export const AppendMediaUploadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AppendMediaUploadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'AppendMediaUploadResponse' })

export type AppendMediaUploadResponse = Schema.Schema.Type<typeof AppendMediaUploadResponseSchema>

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({ identifier: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const ApproveChatGroupAdminRequestActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'ApproveChatGroupAdminRequestActionSignatures' })

export type ApproveChatGroupAdminRequestActionSignatures = Schema.Schema.Type<
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema
>

export const ApproveChatGroupAdminRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(ApproveChatGroupAdminRequestActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ApproveChatGroupAdminRequestRequest' })

export type ApproveChatGroupAdminRequestRequest = Schema.Schema.Type<
  typeof ApproveChatGroupAdminRequestRequestSchema
>

export const ApproveChatGroupAdminRequestResponseDataSchema = Schema.Struct({
  approved: Schema.Boolean.annotate({ description: 'Whether the admin request was approved.' }),
}).annotate({ identifier: 'ApproveChatGroupAdminRequestResponseData' })

export type ApproveChatGroupAdminRequestResponseData = Schema.Schema.Type<
  typeof ApproveChatGroupAdminRequestResponseDataSchema
>

export const ApproveChatGroupAdminRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ApproveChatGroupAdminRequestResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ApproveChatGroupAdminRequestResponse' })

export type ApproveChatGroupAdminRequestResponse = Schema.Schema.Type<
  typeof ApproveChatGroupAdminRequestResponseSchema
>

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'ArchiveChatConversationActionSignaturesMessageEventSignature' })

export type ArchiveChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const ArchiveChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    ArchiveChatConversationActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'ArchiveChatConversationActionSignatures' })

export type ArchiveChatConversationActionSignatures = Schema.Schema.Type<
  typeof ArchiveChatConversationActionSignaturesSchema
>

export const ArchiveChatConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(ArchiveChatConversationActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArchiveChatConversationRequest' })

export type ArchiveChatConversationRequest = Schema.Schema.Type<
  typeof ArchiveChatConversationRequestSchema
>

export const ArchiveChatConversationResponseDataSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
}).annotate({ identifier: 'ArchiveChatConversationResponseData' })

export type ArchiveChatConversationResponseData = Schema.Schema.Type<
  typeof ArchiveChatConversationResponseDataSchema
>

export const ArchiveChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ArchiveChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ArchiveChatConversationResponse' })

export type ArchiveChatConversationResponse = Schema.Schema.Type<
  typeof ArchiveChatConversationResponseSchema
>

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = Schema.StructWithRest(
  Schema.Struct({
    from_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start index of the tagged span.',
    }),
    text: Schema.String.annotate({ description: 'The tagged text.' }),
    to_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'End index of the tagged span.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['from_index', 'text', 'to_index'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksDataCashtags' })

export type ArticleCreateDraftContentStateBlocksDataCashtags = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = Schema.StructWithRest(
  Schema.Struct({
    from_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start index of the tagged span.',
    }),
    text: Schema.String.annotate({ description: 'The tagged text.' }),
    to_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'End index of the tagged span.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['from_index', 'text', 'to_index'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksDataHashtags' })

export type ArticleCreateDraftContentStateBlocksDataHashtags = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = Schema.StructWithRest(
  Schema.Struct({
    from_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start index of the tagged span.',
    }),
    text: Schema.String.annotate({ description: 'The tagged text.' }),
    to_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'End index of the tagged span.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['from_index', 'text', 'to_index'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksDataMentions' })

export type ArticleCreateDraftContentStateBlocksDataMentions = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema
>

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    from_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start index of the tagged span.',
    }),
    text: Schema.String.annotate({ description: 'The tagged text.' }),
    to_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'End index of the tagged span.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['from_index', 'text', 'to_index'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksDataUrls' })

export type ArticleCreateDraftContentStateBlocksDataUrls = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksDataUrlsSchema
>

export const ArticleCreateDraftContentStateBlocksDataSchema = Schema.StructWithRest(
  Schema.Struct({
    cashtags: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksDataCashtagsSchema).annotate({
        description: 'Cashtag spans in this block.',
      }),
    ),
    hashtags: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksDataHashtagsSchema).annotate({
        description: 'Hashtag spans in this block.',
      }),
    ),
    mentions: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksDataMentionsSchema).annotate({
        description: 'Mention spans in this block.',
      }),
    ),
    urls: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksDataUrlsSchema).annotate({
        description: 'URL spans in this block.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cashtags', 'hashtags', 'mentions', 'urls'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksData' })

export type ArticleCreateDraftContentStateBlocksData = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksDataSchema
>

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The key of the referenced entity, as an integer.',
    }),
    length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Length of the entity range.',
    }),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start offset in the text.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'length', 'offset'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksEntityRanges' })

export type ArticleCreateDraftContentStateBlocksEntityRanges = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema
>

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = Schema.StructWithRest(
  Schema.Struct({
    length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Length of the styled range.',
    }),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Start offset in the text.',
    }),
    style: Schema.Literals(['bold', 'italic', 'strikethrough']).annotate({
      description: 'The inline style.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['length', 'offset', 'style'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocksInlineStyleRanges' })

export type ArticleCreateDraftContentStateBlocksInlineStyleRanges = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema
>

export const ArticleCreateDraftContentStateBlocksSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      ArticleCreateDraftContentStateBlocksDataSchema.annotate({
        description: 'Block-level metadata for mentions, hashtags, cashtags, and URLs.',
      }),
    ),
    entity_ranges: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksEntityRangesSchema).annotate({
        description:
          'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
      }),
    ),
    inline_style_ranges: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema).annotate({
        description:
          'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
      }),
    ),
    key: Schema.optionalKey(Schema.String.annotate({ description: 'Optional block key.' })),
    text: Schema.String.annotate({
      description:
        'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
    }),
    type: Schema.Literals([
      'unstyled',
      'header-one',
      'header-two',
      'unordered-list-item',
      'ordered-list-item',
      'blockquote',
      'atomic',
    ]).annotate({
      description:
        'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['data', 'entity_ranges', 'inline_style_ranges', 'key', 'text', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateBlocks' })

export type ArticleCreateDraftContentStateBlocks = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateBlocksSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema =
  Schema.StructWithRest(Schema.Struct({ media_category: Schema.String, media_id: Schema.String }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['media_category', 'media_id'].includes(key)),
      ),
    )
    .annotate({ identifier: 'ArticleCreateDraftContentStateEntitiesValueDataMediaItems' })

export type ArticleCreateDraftContentStateEntitiesValueDataMediaItems = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.String.annotate({ description: 'Caption text.' })),
    entity_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
      }),
    ),
    markdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
      }),
    ),
    media_items: Schema.optionalKey(
      Schema.Array(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema).annotate({
        description: 'Media keys. Used with type image.',
      }),
    ),
    post_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the post to embed. Used with type post.' }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({ description: 'The URL. Used with type link.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['caption', 'entity_key', 'markdown', 'media_items', 'post_id', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateEntitiesValueData' })

export type ArticleCreateDraftContentStateEntitiesValueData = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateEntitiesValueDataSchema
>

export const ArticleCreateDraftContentStateEntitiesValueSchema = Schema.StructWithRest(
  Schema.Struct({
    data: ArticleCreateDraftContentStateEntitiesValueDataSchema.annotate({
      description:
        'Fields: post_id (post), url (link), media_items (image), markdown (markdown), entity_key (emoji). divider and latex use an empty data object; latex source is the block text, and emoji uses the block text for the character(s). Tables are markdown; article storage has no table entity type.',
    }),
    mutability: Schema.Literals(['immutable', 'mutable', 'segmented']).annotate({
      description:
        'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
    }),
    type: Schema.Literals([
      'post',
      'link',
      'image',
      'emoji',
      'markdown',
      'divider',
      'latex',
    ]).annotate({
      description:
        'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'mutability', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateEntitiesValue' })

export type ArticleCreateDraftContentStateEntitiesValue = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateEntitiesValueSchema
>

export const ArticleCreateDraftContentStateEntitiesSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({
      description:
        'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
    }),
    value: ArticleCreateDraftContentStateEntitiesValueSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentStateEntities' })

export type ArticleCreateDraftContentStateEntities = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateEntitiesSchema
>

export const ArticleCreateDraftContentStateSchema = Schema.StructWithRest(
  Schema.Struct({
    blocks: Schema.Array(ArticleCreateDraftContentStateBlocksSchema).annotate({
      description: 'The text blocks that make up the article body.',
    }),
    entities: Schema.Array(ArticleCreateDraftContentStateEntitiesSchema).annotate({
      description:
        'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['blocks', 'entities'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftContentState' })

export type ArticleCreateDraftContentState = Schema.Schema.Type<
  typeof ArticleCreateDraftContentStateSchema
>

export const ArticleCreateDraftCoverMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    media_category: Schema.String.annotate({
      description: 'The media category (e.g. tweet_image).',
    }),
    media_id: Schema.String.annotate({
      description: 'The media ID from the media upload endpoint.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['media_category', 'media_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArticleCreateDraftCoverMedia' })

export type ArticleCreateDraftCoverMedia = Schema.Schema.Type<
  typeof ArticleCreateDraftCoverMediaSchema
>

export const ArticleCreateDraftRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    content_state: ArticleCreateDraftContentStateSchema.annotate({
      description:
        'DraftJS content state representing the article body. Special formatting (markdown/code/tables, dividers, LaTeX, emoji, images, embedded posts) uses atomic blocks with entity_ranges pointing into entities.',
    }),
    cover_media: Schema.optionalKey(
      ArticleCreateDraftCoverMediaSchema.annotate({
        description: 'Optional cover media for the Article.',
      }),
    ),
    title: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The title of the Article.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content_state', 'cover_media', 'title'].includes(key)),
    ),
  )
  .annotate({ description: 'Create a draft Article.' })
  .annotate({ identifier: 'ArticleCreateDraftRequest' })

export type ArticleCreateDraftRequest = Schema.Schema.Type<typeof ArticleCreateDraftRequestSchema>

export const ArticleCreateDraftResponseDataSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'Unique identifier of the created draft Article.',
  }),
  title: Schema.String.annotate({ description: 'The title of the draft Article.' }),
}).annotate({ identifier: 'ArticleCreateDraftResponseData' })

export type ArticleCreateDraftResponseData = Schema.Schema.Type<
  typeof ArticleCreateDraftResponseDataSchema
>

export const ArticleCreateDraftResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ArticleCreateDraftResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ArticleCreateDraftResponse' })

export type ArticleCreateDraftResponse = Schema.Schema.Type<typeof ArticleCreateDraftResponseSchema>

export const ArticlePublishResponseDataSchema = Schema.Struct({
  post_id: Schema.String.annotate({
    description: 'The ID of the post created for the published Article.',
  }),
}).annotate({ identifier: 'ArticlePublishResponseData' })

export type ArticlePublishResponseData = Schema.Schema.Type<typeof ArticlePublishResponseDataSchema>

export const ArticlePublishResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ArticlePublishResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ArticlePublishResponse' })

export type ArticlePublishResponse = Schema.Schema.Type<typeof ArticlePublishResponseSchema>

export const BlockUsersDmsResponseDataSchema = Schema.Struct({
  blocked: Schema.Boolean.annotate({
    description: 'Indicates whether the target user is DM-blocked.',
  }),
}).annotate({ identifier: 'BlockUsersDmsResponseData' })

export type BlockUsersDmsResponseData = Schema.Schema.Type<typeof BlockUsersDmsResponseDataSchema>

export const BlockUsersDmsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(BlockUsersDmsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'BlockUsersDmsResponse' })

export type BlockUsersDmsResponse = Schema.Schema.Type<typeof BlockUsersDmsResponseSchema>

export const BroadcastSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(Schema.Boolean),
  broadcast_id: Schema.optionalKey(Schema.String),
  chat_option: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  created_at_ms: Schema.optionalKey(Schema.String),
  end_ms: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String),
  image_url: Schema.optionalKey(Schema.String),
  image_url_medium: Schema.optionalKey(Schema.String),
  image_url_small: Schema.optionalKey(Schema.String),
  is_high_latency: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(Schema.String),
  live_category_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
    }),
  ),
  media_key: Schema.optionalKey(Schema.String),
  scheduled_end_ms: Schema.optionalKey(Schema.String),
  scheduled_start_ms: Schema.optionalKey(Schema.String),
  share_url: Schema.optionalKey(Schema.String),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the source the broadcast streams from, as returned by GET /2/sources.',
    }),
  ),
  start_ms: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  total_watched: Schema.optionalKey(Schema.String),
  total_watching: Schema.optionalKey(Schema.String),
  tweet_id: Schema.optionalKey(Schema.String),
  twitter_user_id: Schema.optionalKey(Schema.String),
  updated_at_ms: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Broadcast' })

export type Broadcast = Schema.Schema.Type<typeof BroadcastSchema>

export const BroadcastChatMessageSchema = Schema.Struct({
  author_id: Schema.optionalKey(Schema.String),
  author_name: Schema.optionalKey(Schema.String),
  author_username: Schema.optionalKey(Schema.String),
  broadcast_id: Schema.optionalKey(Schema.String),
  created_at_ms: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  relay_source: Schema.optionalKey(Schema.String),
  relay_user: Schema.optionalKey(Schema.String),
  reply_to: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BroadcastChatMessage' })

export type BroadcastChatMessage = Schema.Schema.Type<typeof BroadcastChatMessageSchema>

export const BroadcastChatMuteSchema = Schema.Struct({
  end_at_ms: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String.annotate({ description: "The muted user's ID." })),
}).annotate({ identifier: 'BroadcastChatMute' })

export type BroadcastChatMute = Schema.Schema.Type<typeof BroadcastChatMuteSchema>

export const CancelScheduledCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    cancelled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the occurrences are cancelled.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['cancelled'].includes(key))),
  )
  .annotate({ identifier: 'CancelScheduledCallResponseData' })

export type CancelScheduledCallResponseData = Schema.Schema.Type<
  typeof CancelScheduledCallResponseDataSchema
>

export const CancelScheduledCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CancelScheduledCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CancelScheduledCallResponse' })

export type CancelScheduledCallResponse = Schema.Schema.Type<
  typeof CancelScheduledCallResponseSchema
>

export const ChatConversationAdminSettingsSchema = Schema.Struct({
  add_member: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether only admins may add members.' }),
  ),
  block_screen_capture: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
    }),
  ),
  edit_group_info: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether only admins may edit group info.',
    }),
  ),
  edit_message_ttl: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether only admins may edit the message TTL.',
    }),
  ),
  send_message: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether only admins may send messages.',
    }),
  ),
  start_call: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether only admins may start a call.',
    }),
  ),
})
  .annotate({
    description:
      'Group actions restricted to admins. true means only admins can perform the action.',
  })
  .annotate({ identifier: 'ChatConversationAdminSettings' })

export type ChatConversationAdminSettings = Schema.Schema.Type<
  typeof ChatConversationAdminSettingsSchema
>

export const ChatConversationInviteSchema = Schema.Struct({
  admin_user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the admin who turned on the invite link.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'When the invite link stops working.' }),
  ),
  invite_url: Schema.String.annotate({ description: 'The shareable invite link.' }),
  token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Token identifying this invite link.' }),
  ),
  welcome_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Message shown to Users who join through the invite link.',
    }),
  ),
})
  .annotate({ description: 'An active invite link for a group Chat conversation.' })
  .annotate({ identifier: 'ChatConversationInvite' })

export type ChatConversationInvite = Schema.Schema.Type<typeof ChatConversationInviteSchema>

export const ChatConversationPendingMemberIdsSchema = Schema.Array(Schema.String)
  .annotate({
    description:
      'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
  })
  .annotate({ identifier: 'ChatConversationPendingMemberIds' })

export type ChatConversationPendingMemberIds = Schema.Schema.Type<
  typeof ChatConversationPendingMemberIdsSchema
>

export const ChatConversationSchema = Schema.Struct({
  admin_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  admin_settings: Schema.optionalKey(ChatConversationAdminSettingsSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  group_avatar_url: Schema.optionalKey(Schema.String),
  group_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group description, encrypted with the conversation key like group_name.',
    }),
  ),
  group_description_key_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The conversation key version that group_description is encrypted with.',
    }),
  ),
  group_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  invite: Schema.optionalKey(ChatConversationInviteSchema),
  is_archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the authenticated user archived this conversation.',
    }),
  ),
  is_muted: Schema.optionalKey(Schema.Boolean),
  last_read_event_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
    }),
  ),
  member_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  message_ttl_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  newest_event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the latest notifying message in the conversation.',
    }),
  ),
  participant_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  pending_member_ids: Schema.optionalKey(ChatConversationPendingMemberIdsSchema),
  screen_capture_blocking_enabled: Schema.optionalKey(Schema.Boolean),
  screen_capture_detection_enabled: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  unread: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'ChatConversation' })

export type ChatConversation = Schema.Schema.Type<typeof ChatConversationSchema>

export const ChatGroupInviteSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the group conversation the link joins.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    }),
  ),
  group_avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group name shown on the invite preview, stored unencrypted.',
    }),
  ),
  invite_url: Schema.optionalKey(Schema.String.annotate({ description: 'Shareable invite link.' })),
  join_state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
    }),
  ),
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of members in the group.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    }),
  ),
  welcome_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message shown to people who open the link.' }),
  ),
}).annotate({ identifier: 'ChatGroupInvite' })

export type ChatGroupInvite = Schema.Schema.Type<typeof ChatGroupInviteSchema>

export const ChatMediaUploadAppendRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_id: Schema.String.annotate({
      description: 'The XChat conversation the upload belongs to.',
    }),
    media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
      description:
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_hash_key: Schema.String.annotate({
      description: 'The media hash key returned by the initialize step.',
    }),
    segment_index: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({ description: 'The index of this segment in the upload sequence.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conversation_id', 'media', 'media_hash_key', 'segment_index'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChatMediaUploadAppendRequest' })

export type ChatMediaUploadAppendRequest = Schema.Schema.Type<
  typeof ChatMediaUploadAppendRequestSchema
>

export const ChatMediaUploadAppendResponseDataSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch seconds when the upload session expires.',
    }),
  ),
}).annotate({ identifier: 'ChatMediaUploadAppendResponseData' })

export type ChatMediaUploadAppendResponseData = Schema.Schema.Type<
  typeof ChatMediaUploadAppendResponseDataSchema
>

export const ChatMediaUploadAppendResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatMediaUploadAppendResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ChatMediaUploadAppendResponse' })

export type ChatMediaUploadAppendResponse = Schema.Schema.Type<
  typeof ChatMediaUploadAppendResponseSchema
>

export const ChatMediaUploadFinalizeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_id: Schema.String.annotate({
      description: 'The XChat conversation the upload belongs to.',
    }),
    media_hash_key: Schema.String.annotate({
      description: 'The media hash key returned by the initialize step.',
    }),
    message_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional message identifier associated with the upload.',
      }),
    ),
    num_parts: Schema.String.annotate({
      description: 'Total number of uploaded parts, as a numeric string.',
    }),
    ttl_msec: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional TTL for the media in milliseconds, as a numeric string.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conversation_id', 'media_hash_key', 'message_id', 'num_parts', 'ttl_msec'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChatMediaUploadFinalizeRequest' })

export type ChatMediaUploadFinalizeRequest = Schema.Schema.Type<
  typeof ChatMediaUploadFinalizeRequestSchema
>

export const ChatMediaUploadFinalizeResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the upload was finalized.' }),
}).annotate({ identifier: 'ChatMediaUploadFinalizeResponseData' })

export type ChatMediaUploadFinalizeResponseData = Schema.Schema.Type<
  typeof ChatMediaUploadFinalizeResponseDataSchema
>

export const ChatMediaUploadFinalizeResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatMediaUploadFinalizeResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ChatMediaUploadFinalizeResponse' })

export type ChatMediaUploadFinalizeResponse = Schema.Schema.Type<
  typeof ChatMediaUploadFinalizeResponseSchema
>

export const ChatMediaUploadInitializeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_id: Schema.String.annotate({
      description: 'The XChat conversation the upload belongs to.',
    }),
    total_bytes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total size of the media upload in bytes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['conversation_id', 'total_bytes'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ChatMediaUploadInitializeRequest' })

export type ChatMediaUploadInitializeRequest = Schema.Schema.Type<
  typeof ChatMediaUploadInitializeRequestSchema
>

export const ChatMediaUploadInitializeResponseDataSchema = Schema.Struct({
  conversation_id: Schema.String.annotate({ description: 'Canonical ID of the conversation.' }),
  media_hash_key: Schema.String.annotate({
    description: 'Hash key addressing the uploaded media.',
  }),
  session_id: Schema.String.annotate({ description: 'Upload session ID.' }),
}).annotate({ identifier: 'ChatMediaUploadInitializeResponseData' })

export type ChatMediaUploadInitializeResponseData = Schema.Schema.Type<
  typeof ChatMediaUploadInitializeResponseDataSchema
>

export const ChatMediaUploadInitializeResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatMediaUploadInitializeResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ChatMediaUploadInitializeResponse' })

export type ChatMediaUploadInitializeResponse = Schema.Schema.Type<
  typeof ChatMediaUploadInitializeResponseSchema
>

export const ChatMessageEventSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(Schema.String),
  conversation_key_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
    }),
  ),
  conversation_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Usually present on encrypted events; unencrypted events have none.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  encoded_event: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_trusted: Schema.optionalKey(Schema.Boolean),
  message_event_signature: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
    }),
  ),
  previous_id: Schema.optionalKey(Schema.String),
  sender_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ChatMessageEvent' })

export type ChatMessageEvent = Schema.Schema.Type<typeof ChatMessageEventSchema>

export const ChatMessageRequestConversationKeyEventsSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'The conversation key change events needed to decrypt `message_events`.',
  })
  .annotate({ identifier: 'ChatMessageRequestConversationKeyEvents' })

export type ChatMessageRequestConversationKeyEvents = Schema.Schema.Type<
  typeof ChatMessageRequestConversationKeyEventsSchema
>

export const ChatMessageRequestMessageEventsSchema = Schema.Array(Schema.String)
  .annotate({
    description:
      "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
  })
  .annotate({ identifier: 'ChatMessageRequestMessageEvents' })

export type ChatMessageRequestMessageEvents = Schema.Schema.Type<
  typeof ChatMessageRequestMessageEventsSchema
>

export const ChatMessageRequestSocialProofUserIdsSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'IDs of users the authenticated user follows who also follow the sender.',
  })
  .annotate({ identifier: 'ChatMessageRequestSocialProofUserIds' })

export type ChatMessageRequestSocialProofUserIds = Schema.Schema.Type<
  typeof ChatMessageRequestSocialProofUserIdsSchema
>

export const ChatMessageRequestSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.',
    }),
  ),
  conversation_key_events: Schema.optionalKey(ChatMessageRequestConversationKeyEventsSchema),
  encoded_message_create_event: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
    }),
  ),
  has_more_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the conversation has older message events than `message_events`.',
    }),
  ),
  message_events: Schema.optionalKey(ChatMessageRequestMessageEventsSchema),
  sender_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user ID of the user who sent the request.' }),
  ),
  sender_recently_modified_profile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
    }),
  ),
  social_proof_user_ids: Schema.optionalKey(ChatMessageRequestSocialProofUserIdsSchema),
}).annotate({ identifier: 'ChatMessageRequest' })

export type ChatMessageRequest = Schema.Schema.Type<typeof ChatMessageRequestSchema>

export const ChatMessageRequestDetailConversationKeyEventsSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'The conversation key change events needed to decrypt `message_events`.',
  })
  .annotate({ identifier: 'ChatMessageRequestDetailConversationKeyEvents' })

export type ChatMessageRequestDetailConversationKeyEvents = Schema.Schema.Type<
  typeof ChatMessageRequestDetailConversationKeyEventsSchema
>

export const ChatMessageRequestDetailMessageEventsSchema = Schema.Array(Schema.String)
  .annotate({
    description:
      'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
  })
  .annotate({ identifier: 'ChatMessageRequestDetailMessageEvents' })

export type ChatMessageRequestDetailMessageEvents = Schema.Schema.Type<
  typeof ChatMessageRequestDetailMessageEventsSchema
>

export const ChatMessageRequestDetailSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.',
    }),
  ),
  conversation_key_events: Schema.optionalKey(ChatMessageRequestDetailConversationKeyEventsSchema),
  has_more_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
    }),
  ),
  message_events: Schema.optionalKey(ChatMessageRequestDetailMessageEventsSchema),
  message_request_state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
    }),
  ),
  participant_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The other user in the conversation: the sender when `message_request_state` is `received`.',
    }),
  ),
}).annotate({ identifier: 'ChatMessageRequestDetail' })

export type ChatMessageRequestDetail = Schema.Schema.Type<typeof ChatMessageRequestDetailSchema>

export const ChatPinnedMessageSchema = Schema.Struct({
  encoded_event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base64-encoded Thrift pin event with end-to-end encrypted contents.',
    }),
  ),
}).annotate({ identifier: 'ChatPinnedMessage' })

export type ChatPinnedMessage = Schema.Schema.Type<typeof ChatPinnedMessageSchema>

export const ChatSettingsAvSettingsSchema = Schema.Struct({
  av_call_permissions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        accept_calls_from_addressbook: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the user accepts calls from address-book contacts.',
          }),
        ),
        accept_calls_from_everyone: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the user accepts calls from anyone.',
          }),
        ),
        accept_calls_from_following: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the user accepts calls from accounts they follow.',
          }),
        ),
        accept_calls_from_verified: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the user accepts calls from verified accounts.',
          }),
        ),
      }),
    ).annotate({ description: 'Who may place audio or video calls to the user.' }),
  ),
  has_av_calls_enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether audio and video calls are enabled.',
    }),
  ),
  has_enhanced_call_privacy_enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether enhanced call privacy is enabled.',
    }),
  ),
})
  .annotate({ description: 'Audio and video call settings.' })
  .annotate({ identifier: 'ChatSettingsAvSettings' })

export type ChatSettingsAvSettings = Schema.Schema.Type<typeof ChatSettingsAvSettingsSchema>

export const ChatSettingsSchema = Schema.Struct({
  allow_dms_from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
    }),
  ),
  always_allow_dms_from_subscribers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    }),
  ),
  av_settings: Schema.optionalKey(ChatSettingsAvSettingsSchema),
  dm_quality_filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
    }),
  ),
  dm_receipt_settings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
    }),
  ),
}).annotate({ identifier: 'ChatSettings' })

export type ChatSettings = Schema.Schema.Type<typeof ChatSettingsSchema>

export const CommunitySchema = Schema.Struct({
  access: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  join_policy: Schema.optionalKey(Schema.String),
  member_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Community' })

export type Community = Schema.Schema.Type<typeof CommunitySchema>

export const CommunityIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a Community' })
  .annotate({ identifier: 'CommunityId' })

export type CommunityId = Schema.Schema.Type<typeof CommunityIdSchema>

export const ComplianceJobSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String),
  download_expires_at: Schema.optionalKey(Schema.String),
  download_url: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  resumable: Schema.optionalKey(Schema.Boolean),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  upload_expires_at: Schema.optionalKey(Schema.String),
  upload_url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ComplianceJob' })

export type ComplianceJob = Schema.Schema.Type<typeof ComplianceJobSchema>

export const ConnectionSchema = Schema.Struct({
  client_ip: Schema.optionalKey(Schema.String),
  connected_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  disconnect_reason: Schema.optionalKey(Schema.String),
  disconnected_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  endpoint_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Connection' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))
  .annotate({
    description: 'A two-letter ISO 3166-1 alpha-2 country code.',
    jsonSchemaExamples: ['US'],
  })
  .annotate({ identifier: 'CountryCode' })

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const CreateAccountActivitySubscriptionRequestSchema = Schema.Struct({}).annotate({
  identifier: 'CreateAccountActivitySubscriptionRequest',
})

export type CreateAccountActivitySubscriptionRequest = Schema.Schema.Type<
  typeof CreateAccountActivitySubscriptionRequestSchema
>

export const CreateAccountActivitySubscriptionResponseDataSchema = Schema.Struct({
  subscribed: Schema.Boolean.annotate({ description: 'Whether the subscription is active.' }),
}).annotate({ identifier: 'CreateAccountActivitySubscriptionResponseData' })

export type CreateAccountActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof CreateAccountActivitySubscriptionResponseDataSchema
>

export const CreateAccountActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateAccountActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateAccountActivitySubscriptionResponse' })

export type CreateAccountActivitySubscriptionResponse = Schema.Schema.Type<
  typeof CreateAccountActivitySubscriptionResponseSchema
>

export const CreateActivitySubscriptionFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.Literals(['inbound', 'outbound']).annotate({
        description:
          'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
      }),
    ),
    keyword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional keyword filter.' }),
    ),
    qualifiers: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Optional event-specific string predicates.' }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['direction', 'keyword', 'qualifiers', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateActivitySubscriptionFilter' })

export type CreateActivitySubscriptionFilter = Schema.Schema.Type<
  typeof CreateActivitySubscriptionFilterSchema
>

export const CreateActivitySubscriptionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    event_type: Schema.Literals([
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
    ]).annotate({
      description:
        'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
    }),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
      }),
    ),
    filter: CreateActivitySubscriptionFilterSchema.annotate({
      description: 'Subscription filter.',
    }),
    tag: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['event_type', 'expires_at', 'filter', 'tag', 'webhook_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateActivitySubscriptionRequest' })

export type CreateActivitySubscriptionRequest = Schema.Schema.Type<
  typeof CreateActivitySubscriptionRequestSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional keyword filter.' }),
    ),
    qualifiers: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'User the subscription is scoped to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['direction', 'keyword', 'qualifiers', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateActivitySubscriptionResponseDataSubscriptionFilter' })

export type CreateActivitySubscriptionResponseDataSubscriptionFilter = Schema.Schema.Type<
  typeof CreateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription creation time.' }),
    ),
    event_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Activity event type in dot notation.' }),
    ),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription expiration time.' }),
    ),
    filter: Schema.optionalKey(
      CreateActivitySubscriptionResponseDataSubscriptionFilterSchema.annotate({
        description: 'Subscription filter.',
      }),
    ),
    subscription_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional caller-defined tag.' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription last-update time.' }),
    ),
    webhook_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Webhook receiving the subscription events.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created_at',
          'event_type',
          'expires_at',
          'filter',
          'subscription_id',
          'tag',
          'updated_at',
          'webhook_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateActivitySubscriptionResponseDataSubscription' })

export type CreateActivitySubscriptionResponseDataSubscription = Schema.Schema.Type<
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema
>

export const CreateActivitySubscriptionResponseDataSchema = Schema.Struct({
  subscription: Schema.optionalKey(CreateActivitySubscriptionResponseDataSubscriptionSchema),
}).annotate({ identifier: 'CreateActivitySubscriptionResponseData' })

export type CreateActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof CreateActivitySubscriptionResponseDataSchema
>

export const CreateActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateActivitySubscriptionResponse' })

export type CreateActivitySubscriptionResponse = Schema.Schema.Type<
  typeof CreateActivitySubscriptionResponseSchema
>

export const CreateBotRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: "The bot's display name; defaults to the handle." }),
    ),
    handle: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9_]{5,15}$/),
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({
      description:
        "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
    }),
    org_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
      }),
    ),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['display_name', 'handle', 'org_only', 'scopes'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateBotRequest' })

export type CreateBotRequest = Schema.Schema.Type<typeof CreateBotRequestSchema>

export const CreateBotResponseDataSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: "Unique identifier of the bot's User account.",
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The bot's display name." })),
  org_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Scopes granted to the bot's bearer token.",
    }),
  ),
  token: Schema.String.annotate({
    description: "The bot's bearer token. Returned exactly once; store it securely.",
  }),
  token_expires_at_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Expiry of the bot's bearer token, in epoch milliseconds.",
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: "The bot's X handle (screen name)." }),
  ),
}).annotate({ identifier: 'CreateBotResponseData' })

export type CreateBotResponseData = Schema.Schema.Type<typeof CreateBotResponseDataSchema>

export const CreateBotResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateBotResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateBotResponse' })

export type CreateBotResponse = Schema.Schema.Type<typeof CreateBotResponseSchema>

export const CreateBroadcastRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additional_source_ids: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(2))
        .annotate({
          description:
            "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
        }),
    ),
    chat_option: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(6),
      ).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
      }),
    ),
    locale: Schema.optionalKey(
      Schema.String.annotate({ description: 'Broadcast language, e.g. `en`.' }),
    ),
    should_not_tweet: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Skip the Post announcing the broadcast. Defaults to false.',
      }),
    ),
    source_id: Schema.String.annotate({
      description:
        "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
    }),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: "Broadcast title. Defaults to the user's display name.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'additional_source_ids',
          'chat_option',
          'live_category_id',
          'locale',
          'should_not_tweet',
          'source_id',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateBroadcastRequest' })

export type CreateBroadcastRequest = Schema.Schema.Type<typeof CreateBroadcastRequestSchema>

export const CreateBroadcastResponseDataSchema = Schema.Struct({
  broadcast_id: Schema.String.annotate({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  id: Schema.String.annotate({ description: 'Broadcast id.' }),
  language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
  live_category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The broadcast's live category. Missing when it has none.",
    }),
  ),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media key of the broadcast.' }),
  ),
  share_url: Schema.String.annotate({ description: "The broadcast's watch page." }),
  start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  state: Schema.String.annotate({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
  tweet_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    }),
  ),
}).annotate({ identifier: 'CreateBroadcastResponseData' })

export type CreateBroadcastResponseData = Schema.Schema.Type<
  typeof CreateBroadcastResponseDataSchema
>

export const CreateBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateBroadcastResponse' })

export type CreateBroadcastResponse = Schema.Schema.Type<typeof CreateBroadcastResponseSchema>

export const CreateCallRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    audio_only: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Start the call without video.' }),
    ),
    conversation_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9:_-]+$/),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'XChat conversation to start the call in.' }),
    ),
    join_policy: Schema.optionalKey(
      Schema.Literals(['open', 'closed', 'trusted']).annotate({
        description:
          "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Title shown to participants.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['audio_only', 'conversation_id', 'join_policy', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateCallRequest' })

export type CreateCallRequest = Schema.Schema.Type<typeof CreateCallRequestSchema>

export const CreateCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Creation time (RFC 3339).' }),
    ),
    host_id: Schema.optionalKey(
      Schema.String.annotate({ description: "X user id of the call's host." }),
    ),
    id: Schema.String.annotate({
      description: 'Unique identifier of the call; also its join secret.',
    }),
    join_policy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link people open to join the call on X.' }),
    ),
    participant_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'People in the call right now.',
      }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the call.' })),
    viewer_may_join: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'conversation_id',
          'created_at',
          'host_id',
          'id',
          'join_policy',
          'join_url',
          'participant_count',
          'title',
          'viewer_may_join',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateCallResponseData' })

export type CreateCallResponseData = Schema.Schema.Type<typeof CreateCallResponseDataSchema>

export const CreateCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateCallResponse' })

export type CreateCallResponse = Schema.Schema.Type<typeof CreateCallResponseSchema>

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'CreateChatConversationActionSignaturesMessageEventSignature' })

export type CreateChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof CreateChatConversationActionSignaturesMessageEventSignatureSchema
>

export const CreateChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    CreateChatConversationActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'CreateChatConversationActionSignatures' })

export type CreateChatConversationActionSignatures = Schema.Schema.Type<
  typeof CreateChatConversationActionSignaturesSchema
>

export const CreateChatConversationConversationParticipantKeysSchema = Schema.Struct({
  encrypted_conversation_key: Schema.String.annotate({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: Schema.String.annotate({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: Schema.String.annotate({ description: 'Participant user ID.' }),
}).annotate({ identifier: 'CreateChatConversationConversationParticipantKeys' })

export type CreateChatConversationConversationParticipantKeys = Schema.Schema.Type<
  typeof CreateChatConversationConversationParticipantKeysSchema
>

export const CreateChatConversationRequestSchema = Schema.Struct({
  action_signatures: Schema.optionalKey(
    Schema.Array(CreateChatConversationActionSignaturesSchema).annotate({
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  base64_encoded_key_rotation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64-encoded key rotation payload.' }),
  ),
  conversation_id: Schema.String.annotate({ description: 'Client-generated conversation ID.' }),
  conversation_key_version: Schema.String.annotate({
    description: 'Version of the conversation encryption key.',
  }),
  conversation_participant_keys: Schema.Array(
    CreateChatConversationConversationParticipantKeysSchema,
  ).annotate({ description: 'Encrypted conversation keys for each participant.' }),
  group_admins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'User IDs of group admins. Defaults to the creator if omitted.',
    }),
  ),
  group_avatar_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the avatar image for the group conversation.' }),
  ),
  group_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description for the group conversation.' }),
  ),
  group_members: Schema.Array(Schema.String).annotate({
    description: 'User IDs of group members to include in the conversation.',
  }),
  group_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name for the group conversation.' }),
  ),
  ttl_msec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message time-to-live in milliseconds. Messages expire after this duration.',
    }),
  ),
}).annotate({ identifier: 'CreateChatConversationRequest' })

export type CreateChatConversationRequest = Schema.Schema.Type<
  typeof CreateChatConversationRequestSchema
>

export const CreateChatConversationResponseDataSchema = Schema.Struct({
  conversation_id: Schema.String.annotate({
    description: 'Canonical ID of the created conversation.',
  }),
  conversation_key_change_sequence_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sequence ID of the conversation key change.' }),
  ),
}).annotate({ identifier: 'CreateChatConversationResponseData' })

export type CreateChatConversationResponseData = Schema.Schema.Type<
  typeof CreateChatConversationResponseDataSchema
>

export const CreateChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateChatConversationResponse' })

export type CreateChatConversationResponse = Schema.Schema.Type<
  typeof CreateChatConversationResponseSchema
>

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = Schema.Struct(
  {
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  },
).annotate({ identifier: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupAdminRequestActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'CreateChatGroupAdminRequestActionSignatures' })

export type CreateChatGroupAdminRequestActionSignatures = Schema.Schema.Type<
  typeof CreateChatGroupAdminRequestActionSignaturesSchema
>

export const CreateChatGroupAdminRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(CreateChatGroupAdminRequestActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateChatGroupAdminRequestRequest' })

export type CreateChatGroupAdminRequestRequest = Schema.Schema.Type<
  typeof CreateChatGroupAdminRequestRequestSchema
>

export const CreateChatGroupAdminRequestResponseDataSchema = Schema.Struct({
  requested: Schema.Boolean.annotate({ description: 'Whether the admin request was created.' }),
}).annotate({ identifier: 'CreateChatGroupAdminRequestResponseData' })

export type CreateChatGroupAdminRequestResponseData = Schema.Schema.Type<
  typeof CreateChatGroupAdminRequestResponseDataSchema
>

export const CreateChatGroupAdminRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateChatGroupAdminRequestResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateChatGroupAdminRequestResponse' })

export type CreateChatGroupAdminRequestResponse = Schema.Schema.Type<
  typeof CreateChatGroupAdminRequestResponseSchema
>

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignature' })

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupJoinRequestActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'CreateChatGroupJoinRequestActionSignatures' })

export type CreateChatGroupJoinRequestActionSignatures = Schema.Schema.Type<
  typeof CreateChatGroupJoinRequestActionSignaturesSchema
>

export const CreateChatGroupJoinRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(CreateChatGroupJoinRequestActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    token: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{10}$/)).annotate({
      description: "The 10-character invite token from the group's invite link.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures', 'token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateChatGroupJoinRequestRequest' })

export type CreateChatGroupJoinRequestRequest = Schema.Schema.Type<
  typeof CreateChatGroupJoinRequestRequestSchema
>

export const CreateChatGroupJoinRequestResponseDataSchema = Schema.Struct({
  requested: Schema.Boolean.annotate({ description: 'Whether the join request was created.' }),
}).annotate({ identifier: 'CreateChatGroupJoinRequestResponseData' })

export type CreateChatGroupJoinRequestResponseData = Schema.Schema.Type<
  typeof CreateChatGroupJoinRequestResponseDataSchema
>

export const CreateChatGroupJoinRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateChatGroupJoinRequestResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateChatGroupJoinRequestResponse' })

export type CreateChatGroupJoinRequestResponse = Schema.Schema.Type<
  typeof CreateChatGroupJoinRequestResponseSchema
>

export const CreateCommunityNotesInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    classification: Schema.Literals([
      'misinformed_or_potentially_misleading',
      'not_misleading',
    ]).annotate({ description: 'Community Note classification.' }),
    is_media_note: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the note is a media note.' }),
    ),
    misleading_tags: Schema.Array(
      Schema.Literals([
        'disputed_claim_as_fact',
        'factual_error',
        'manipulated_media',
        'misinterpreted_satire',
        'missing_important_context',
        'other',
        'outdated_information',
      ]),
    ).annotate({ description: 'Tags describing why the Post is misleading.' }),
    text: Schema.String.check(Schema.isPattern(/^(?=[\s\S]*https?:\/\/\S+)[\s\S]+$/)).annotate({
      description: 'The text summary of the Community Note (must contain a URL).',
    }),
    trustworthy_sources: Schema.Boolean.annotate({
      description: 'Whether the note cites trustworthy sources.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'classification',
          'is_media_note',
          'misleading_tags',
          'text',
          'trustworthy_sources',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateCommunityNotesInfo' })

export type CreateCommunityNotesInfo = Schema.Schema.Type<typeof CreateCommunityNotesInfoSchema>

export const CreateCommunityNotesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    info: CreateCommunityNotesInfoSchema.annotate({ description: 'The Community Note contents.' }),
    post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'ID of the Post the note is about.',
    }),
    test_mode: Schema.Boolean.annotate({
      description: 'If true, the note is only for testing and is not publicly visible.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['info', 'post_id', 'test_mode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateCommunityNotesRequest' })

export type CreateCommunityNotesRequest = Schema.Schema.Type<
  typeof CreateCommunityNotesRequestSchema
>

export const CreateCommunityNotesResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the created Community Note.' }),
}).annotate({ identifier: 'CreateCommunityNotesResponseData' })

export type CreateCommunityNotesResponseData = Schema.Schema.Type<
  typeof CreateCommunityNotesResponseDataSchema
>

export const CreateCommunityNotesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateCommunityNotesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateCommunityNotesResponse' })

export type CreateCommunityNotesResponse = Schema.Schema.Type<
  typeof CreateCommunityNotesResponseSchema
>

export const CreateComplianceJobsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'A user-provided name for this job.' }),
    ),
    resumable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to enable the upload URL with support for resumable uploads.',
      }),
    ),
    type: Schema.Literals(['tweets', 'users']).annotate({
      description: 'Type of compliance job to list.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'resumable', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateComplianceJobsRequest' })

export type CreateComplianceJobsRequest = Schema.Schema.Type<
  typeof CreateComplianceJobsRequestSchema
>

export const CreateComplianceJobsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateComplianceJobsResponse' })

export type CreateComplianceJobsResponse = Schema.Schema.Type<
  typeof CreateComplianceJobsResponseSchema
>

export const CreateDirectMessagesByConversationIdAttachmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    media_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'A media id to attach to the message.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['media_id'].includes(key))),
  )
  .annotate({ identifier: 'CreateDirectMessagesByConversationIdAttachments' })

export type CreateDirectMessagesByConversationIdAttachments = Schema.Schema.Type<
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema
>

export const CreateDirectMessagesByConversationIdRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({ description: 'At least one of `text`, `attachments` is required.' })
  .annotate({ identifier: 'CreateDirectMessagesByConversationIdRequest' })

export type CreateDirectMessagesByConversationIdRequest = Schema.Schema.Type<
  typeof CreateDirectMessagesByConversationIdRequestSchema
>

export const CreateDirectMessagesByConversationIdResponseDataSchema = Schema.Struct({
  dm_conversation_id: Schema.String.annotate({
    description: 'The conversation the message was sent to.',
  }),
  dm_event_id: Schema.String.annotate({ description: 'The id of the created DM event.' }),
}).annotate({ identifier: 'CreateDirectMessagesByConversationIdResponseData' })

export type CreateDirectMessagesByConversationIdResponseData = Schema.Schema.Type<
  typeof CreateDirectMessagesByConversationIdResponseDataSchema
>

export const CreateDirectMessagesByConversationIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateDirectMessagesByConversationIdResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateDirectMessagesByConversationIdResponse' })

export type CreateDirectMessagesByConversationIdResponse = Schema.Schema.Type<
  typeof CreateDirectMessagesByConversationIdResponseSchema
>

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    media_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'A media id to attach to the message.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['media_id'].includes(key))),
  )
  .annotate({ identifier: 'CreateDirectMessagesByParticipantIdAttachments' })

export type CreateDirectMessagesByParticipantIdAttachments = Schema.Schema.Type<
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema
>

export const CreateDirectMessagesByParticipantIdRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({ description: 'At least one of `text`, `attachments` is required.' })
  .annotate({ identifier: 'CreateDirectMessagesByParticipantIdRequest' })

export type CreateDirectMessagesByParticipantIdRequest = Schema.Schema.Type<
  typeof CreateDirectMessagesByParticipantIdRequestSchema
>

export const CreateDirectMessagesByParticipantIdResponseDataSchema = Schema.Struct({
  dm_conversation_id: Schema.String.annotate({
    description: 'The conversation the message was sent to.',
  }),
  dm_event_id: Schema.String.annotate({ description: 'The id of the created DM event.' }),
}).annotate({ identifier: 'CreateDirectMessagesByParticipantIdResponseData' })

export type CreateDirectMessagesByParticipantIdResponseData = Schema.Schema.Type<
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema
>

export const CreateDirectMessagesByParticipantIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateDirectMessagesByParticipantIdResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateDirectMessagesByParticipantIdResponse' })

export type CreateDirectMessagesByParticipantIdResponse = Schema.Schema.Type<
  typeof CreateDirectMessagesByParticipantIdResponseSchema
>

export const CreateDirectMessagesConversationMessageAttachmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    media_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'A media id to attach to the message.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['media_id'].includes(key))),
  )
  .annotate({ identifier: 'CreateDirectMessagesConversationMessageAttachments' })

export type CreateDirectMessagesConversationMessageAttachments = Schema.Schema.Type<
  typeof CreateDirectMessagesConversationMessageAttachmentsSchema
>

export const CreateDirectMessagesConversationMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    attachments: Schema.optionalKey(
      Schema.Array(CreateDirectMessagesConversationMessageAttachmentsSchema).annotate({
        description: 'Attachments to include with the message.',
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Text of the Direct Message.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['attachments', 'text'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateDirectMessagesConversationMessage' })

export type CreateDirectMessagesConversationMessage = Schema.Schema.Type<
  typeof CreateDirectMessagesConversationMessageSchema
>

export const CreateDirectMessagesConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_type: Schema.Literal('Group').annotate({
      description: 'The conversation type to create. Supports `Group` only.',
    }),
    message: CreateDirectMessagesConversationMessageSchema.annotate({
      description: 'The initial Direct Message to send to the conversation.',
    }),
    participant_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(2), Schema.isMaxLength(49))
      .annotate({ description: 'Participants for the conversation.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['conversation_type', 'message', 'participant_ids'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateDirectMessagesConversationRequest' })

export type CreateDirectMessagesConversationRequest = Schema.Schema.Type<
  typeof CreateDirectMessagesConversationRequestSchema
>

export const CreateDirectMessagesConversationResponseDataSchema = Schema.Struct({
  dm_conversation_id: Schema.String.annotate({
    description: 'The id of the created conversation.',
  }),
  dm_event_id: Schema.String.annotate({ description: 'The id of the created DM event.' }),
}).annotate({ identifier: 'CreateDirectMessagesConversationResponseData' })

export type CreateDirectMessagesConversationResponseData = Schema.Schema.Type<
  typeof CreateDirectMessagesConversationResponseDataSchema
>

export const CreateDirectMessagesConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateDirectMessagesConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateDirectMessagesConversationResponse' })

export type CreateDirectMessagesConversationResponse = Schema.Schema.Type<
  typeof CreateDirectMessagesConversationResponseSchema
>

export const CreateListsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Description of the List (up to 100 characters).' }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({ description: 'Name of the List (1-25 characters).' }),
    private: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the List is private.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'private'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateListsRequest' })

export type CreateListsRequest = Schema.Schema.Type<typeof CreateListsRequestSchema>

export const CreateListsResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the created List.' }),
  name: Schema.String.annotate({ description: 'The name of the created List.' }),
}).annotate({ identifier: 'CreateListsResponseData' })

export type CreateListsResponseData = Schema.Schema.Type<typeof CreateListsResponseDataSchema>

export const CreateListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateListsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateListsResponse' })

export type CreateListsResponse = Schema.Schema.Type<typeof CreateListsResponseSchema>

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = Schema.Struct({
  allow_download: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CreateMediaMetadataMetadataAllowDownloadStatus' })

export type CreateMediaMetadataMetadataAllowDownloadStatus = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema
>

export const CreateMediaMetadataMetadataAltTextSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ),
}).annotate({ identifier: 'CreateMediaMetadataMetadataAltText' })

export type CreateMediaMetadataMetadataAltText = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataAltTextSchema
>

export const CreateMediaMetadataMetadataContentExpirationSchema = Schema.Struct({
  timestamp_sec: Schema.Number,
}).annotate({ identifier: 'CreateMediaMetadataMetadataContentExpiration' })

export type CreateMediaMetadataMetadataContentExpiration = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataContentExpirationSchema
>

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = Schema.Struct({
  whitelist: Schema.Array(Schema.String),
}).annotate({ identifier: 'CreateMediaMetadataMetadataDomainRestrictions' })

export type CreateMediaMetadataMetadataDomainRestrictions = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema
>

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = Schema.Struct({
  id: Schema.String,
  provider: Schema.String,
}).annotate({ identifier: 'CreateMediaMetadataMetadataFoundMediaOrigin' })

export type CreateMediaMetadataMetadataFoundMediaOrigin = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema
>

export const CreateMediaMetadataMetadataManagementInfoSchema = Schema.Struct({
  managed: Schema.Boolean,
}).annotate({ identifier: 'CreateMediaMetadataMetadataManagementInfo' })

export type CreateMediaMetadataMetadataManagementInfo = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataManagementInfoSchema
>

export const CreateMediaMetadataMetadataPreviewImageSchema = Schema.Struct({
  media_key: Schema.Struct({}),
}).annotate({ identifier: 'CreateMediaMetadataMetadataPreviewImage' })

export type CreateMediaMetadataMetadataPreviewImage = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataPreviewImageSchema
>

export const CreateMediaMetadataMetadataSharedInfoSchema = Schema.Struct({
  shared: Schema.Boolean,
}).annotate({ identifier: 'CreateMediaMetadataMetadataSharedInfo' })

export type CreateMediaMetadataMetadataSharedInfo = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataSharedInfoSchema
>

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = Schema.Struct({}).annotate({
  identifier: 'CreateMediaMetadataMetadataStickerInfoStickers',
})

export type CreateMediaMetadataMetadataStickerInfoStickers = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema
>

export const CreateMediaMetadataMetadataStickerInfoSchema = Schema.Struct({
  stickers: Schema.Array(CreateMediaMetadataMetadataStickerInfoStickersSchema),
}).annotate({ identifier: 'CreateMediaMetadataMetadataStickerInfo' })

export type CreateMediaMetadataMetadataStickerInfo = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataStickerInfoSchema
>

export const CreateMediaMetadataMetadataUploadSourceSchema = Schema.Struct({
  upload_source: Schema.String,
}).annotate({ identifier: 'CreateMediaMetadataMetadataUploadSource' })

export type CreateMediaMetadataMetadataUploadSource = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataUploadSourceSchema
>

export const CreateMediaMetadataMetadataSchema = Schema.Struct({
  allow_download_status: Schema.optionalKey(CreateMediaMetadataMetadataAllowDownloadStatusSchema),
  alt_text: Schema.optionalKey(CreateMediaMetadataMetadataAltTextSchema),
  audience_policy: Schema.optionalKey(Schema.Struct({})),
  content_expiration: Schema.optionalKey(CreateMediaMetadataMetadataContentExpirationSchema),
  domain_restrictions: Schema.optionalKey(CreateMediaMetadataMetadataDomainRestrictionsSchema),
  found_media_origin: Schema.optionalKey(CreateMediaMetadataMetadataFoundMediaOriginSchema),
  geo_restrictions: Schema.optionalKey(Schema.Struct({})),
  management_info: Schema.optionalKey(CreateMediaMetadataMetadataManagementInfoSchema),
  preview_image: Schema.optionalKey(CreateMediaMetadataMetadataPreviewImageSchema),
  sensitive_media_warning: Schema.optionalKey(Schema.Struct({})),
  shared_info: Schema.optionalKey(CreateMediaMetadataMetadataSharedInfoSchema),
  sticker_info: Schema.optionalKey(CreateMediaMetadataMetadataStickerInfoSchema),
  upload_source: Schema.optionalKey(CreateMediaMetadataMetadataUploadSourceSchema),
}).annotate({ identifier: 'CreateMediaMetadataMetadata' })

export type CreateMediaMetadataMetadata = Schema.Schema.Type<
  typeof CreateMediaMetadataMetadataSchema
>

export const CreateMediaMetadataRequestSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The media id the metadata is attached to.',
  }),
  metadata: CreateMediaMetadataMetadataSchema.annotate({
    description: 'User-defined metadata to associate with the media.',
  }),
}).annotate({ identifier: 'CreateMediaMetadataRequest' })

export type CreateMediaMetadataRequest = Schema.Schema.Type<typeof CreateMediaMetadataRequestSchema>

export const CreateMediaMetadataResponseDataSchema = Schema.Struct({
  associated_metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The metadata now associated with the media.' }),
  ),
  id: Schema.String.annotate({ description: 'The media id the metadata was attached to.' }),
}).annotate({ identifier: 'CreateMediaMetadataResponseData' })

export type CreateMediaMetadataResponseData = Schema.Schema.Type<
  typeof CreateMediaMetadataResponseDataSchema
>

export const CreateMediaMetadataResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateMediaMetadataResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateMediaMetadataResponse' })

export type CreateMediaMetadataResponse = Schema.Schema.Type<
  typeof CreateMediaMetadataResponseSchema
>

export const CreateMediaSubtitlesSubtitlesSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language name in a human readable form.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'The media id of the subtitle track.',
    }),
  ),
  language_code: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
      description: 'BCP47 language code of the subtitle track.',
    }),
  ),
}).annotate({ identifier: 'CreateMediaSubtitlesSubtitles' })

export type CreateMediaSubtitlesSubtitles = Schema.Schema.Type<
  typeof CreateMediaSubtitlesSubtitlesSchema
>

export const CreateMediaSubtitlesRequestSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The media id of the video the subtitles belong to.',
  }),
  media_category: Schema.Literals(['AmplifyVideo', 'TweetVideo']).annotate({
    description: 'The media category of the target media.',
  }),
  subtitles: CreateMediaSubtitlesSubtitlesSchema.annotate({
    description: 'The subtitle tracks to associate with the media.',
  }),
}).annotate({ identifier: 'CreateMediaSubtitlesRequest' })

export type CreateMediaSubtitlesRequest = Schema.Schema.Type<
  typeof CreateMediaSubtitlesRequestSchema
>

export const CreateMediaSubtitlesResponseDataSchema = Schema.Struct({
  associated_subtitles: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The subtitles now associated with the media.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The media id.' })),
  media_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The media category.' }),
  ),
}).annotate({ identifier: 'CreateMediaSubtitlesResponseData' })

export type CreateMediaSubtitlesResponseData = Schema.Schema.Type<
  typeof CreateMediaSubtitlesResponseDataSchema
>

export const CreateMediaSubtitlesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateMediaSubtitlesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateMediaSubtitlesResponse' })

export type CreateMediaSubtitlesResponse = Schema.Schema.Type<
  typeof CreateMediaSubtitlesResponseSchema
>

export const CreatePostDraftClipSchema = Schema.StructWithRest(
  Schema.Struct({
    end_seconds: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Second of the video at which the clip starts.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['end_seconds', 'post_id', 'start_seconds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftClip' })

export type CreatePostDraftClip = Schema.Schema.Type<typeof CreatePostDraftClipSchema>

export const CreatePostDraftEditOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'The ID of the Post being edited.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['previous_post_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftEditOptions' })

export type CreatePostDraftEditOptions = Schema.Schema.Type<typeof CreatePostDraftEditOptionsSchema>

export const CreatePostDraftGeoSchema = Schema.StructWithRest(
  Schema.Struct({ place_id: Schema.String.annotate({ description: 'Place ID for geo tagging.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['place_id'].includes(key))),
  )
  .annotate({ identifier: 'CreatePostDraftGeo' })

export type CreatePostDraftGeo = Schema.Schema.Type<typeof CreatePostDraftGeoSchema>

export const CreatePostDraftMediaCallToActionsAppInstallSchema = Schema.StructWithRest(
  Schema.Struct({
    app_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apple App Store iPhone app id.' }),
    ),
    ipad_app_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apple App Store iPad app id.' }),
    ),
    play_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Google Play Store app id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['app_store_id', 'ipad_app_store_id', 'play_store_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftMediaCallToActionsAppInstall' })

export type CreatePostDraftMediaCallToActionsAppInstall = Schema.Schema.Type<
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema
>

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.String.annotate({ description: 'HTTPS URL the CTA links to.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'CreatePostDraftMediaCallToActionsVisitSite' })

export type CreatePostDraftMediaCallToActionsVisitSite = Schema.Schema.Type<
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema
>

export const CreatePostDraftMediaCallToActionsWatchNowSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.String.annotate({ description: 'HTTPS URL the CTA links to.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'CreatePostDraftMediaCallToActionsWatchNow' })

export type CreatePostDraftMediaCallToActionsWatchNow = Schema.Schema.Type<
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema
>

export const CreatePostDraftMediaCallToActionsSchema = Schema.StructWithRest(
  Schema.Struct({
    app_install: Schema.optionalKey(
      CreatePostDraftMediaCallToActionsAppInstallSchema.annotate({
        description: 'App Install CTA. At least one store id should be provided.',
      }),
    ),
    visit_site: Schema.optionalKey(
      CreatePostDraftMediaCallToActionsVisitSiteSchema.annotate({ description: 'Visit Site CTA.' }),
    ),
    watch_now: Schema.optionalKey(
      CreatePostDraftMediaCallToActionsWatchNowSchema.annotate({ description: 'Watch Now CTA.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['app_install', 'visit_site', 'watch_now'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftMediaCallToActions' })

export type CreatePostDraftMediaCallToActions = Schema.Schema.Type<
  typeof CreatePostDraftMediaCallToActionsSchema
>

export const CreatePostDraftMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    call_to_actions: Schema.optionalKey(
      CreatePostDraftMediaCallToActionsSchema.annotate({
        description: 'Call-to-action button rendered on the media entity.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(1), Schema.isMaxLength(20))
      .annotate({ description: 'Media IDs to attach to the Post, in the order given.' }),
    preview_media_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'User IDs tagged in the media.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'call_to_actions',
          'description',
          'embeddable',
          'media_ids',
          'preview_media_id',
          'tagged_user_ids',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftMedia' })

export type CreatePostDraftMedia = Schema.Schema.Type<typeof CreatePostDraftMediaSchema>

export const CreatePostDraftPollSchema = Schema.StructWithRest(
  Schema.Struct({
    duration_minutes: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(10080),
    ).annotate({ description: 'Duration of the poll in minutes.' }),
    options: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(2), Schema.isMaxLength(4))
      .annotate({ description: 'Poll options (2-4 choices, 1-25 characters each).' }),
    reply_settings: Schema.optionalKey(
      Schema.Literals(['following', 'mentionedUsers', 'subscribers', 'verified']).annotate({
        description:
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['duration_minutes', 'options', 'reply_settings'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftPoll' })

export type CreatePostDraftPoll = Schema.Schema.Type<typeof CreatePostDraftPollSchema>

export const CreatePostDraftReplySchema = Schema.StructWithRest(
  Schema.Struct({
    auto_populate_reply_metadata: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'User IDs to exclude from the reply thread.',
      }),
    ),
    in_reply_to_tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'The ID of the tweet being replied to.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['auto_populate_reply_metadata', 'exclude_reply_user_ids', 'in_reply_to_tweet_id'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftReply' })

export type CreatePostDraftReply = Schema.Schema.Type<typeof CreatePostDraftReplySchema>

export const CreatePostDraftRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    card_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Card URI parameter.' })),
    clip: Schema.optionalKey(
      CreatePostDraftClipSchema.annotate({
        description:
          "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
      }),
    ),
    community_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Community to post the tweet to.',
      }),
    ),
    direct_message_deep_link: Schema.optionalKey(
      Schema.String.annotate({ description: 'Direct message deep link.' }),
    ),
    edit_options: Schema.optionalKey(
      CreatePostDraftEditOptionsSchema.annotate({
        description: 'Edit an existing tweet rather than creating a new one.',
      }),
    ),
    for_super_followers_only: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: Schema.optionalKey(
      CreatePostDraftGeoSchema.annotate({ description: 'Geo location for the tweet.' }),
    ),
    made_with_ai: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Disclose that the tweet contains AI-generated media.',
      }),
    ),
    media: Schema.optionalKey(
      CreatePostDraftMediaSchema.annotate({ description: 'Media attachments.' }),
    ),
    nullcast: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, the tweet is not shown in the public timeline.',
      }),
    ),
    paid_partnership: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: Schema.optionalKey(
      CreatePostDraftPollSchema.annotate({ description: 'Poll configuration.' }),
    ),
    quote_tweet_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Tweet ID to quote.',
      }),
    ),
    reply: Schema.optionalKey(
      CreatePostDraftReplySchema.annotate({ description: 'Tweet reply configuration.' }),
    ),
    reply_settings: Schema.optionalKey(
      Schema.Literals(['following', 'mentionedUsers', 'subscribers', 'verified']).annotate({
        description: 'Who can reply to this tweet.',
      }),
    ),
    share_with_followers: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Share an exclusive (super-follower) tweet with all followers.',
      }),
    ),
    text: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'card_uri',
          'clip',
          'community_id',
          'direct_message_deep_link',
          'edit_options',
          'for_super_followers_only',
          'geo',
          'made_with_ai',
          'media',
          'nullcast',
          'paid_partnership',
          'poll',
          'quote_tweet_id',
          'reply',
          'reply_settings',
          'share_with_followers',
          'text',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostDraftRequest' })

export type CreatePostDraftRequest = Schema.Schema.Type<typeof CreatePostDraftRequestSchema>

export const CreatePostDraftResponseDataSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'Unique identifier of the saved draft.',
  }),
  text: Schema.String.annotate({ description: 'The text of the saved draft.' }),
}).annotate({ identifier: 'CreatePostDraftResponseData' })

export type CreatePostDraftResponseData = Schema.Schema.Type<
  typeof CreatePostDraftResponseDataSchema
>

export const CreatePostDraftResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreatePostDraftResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreatePostDraftResponse' })

export type CreatePostDraftResponse = Schema.Schema.Type<typeof CreatePostDraftResponseSchema>

export const CreatePostsClipSchema = Schema.StructWithRest(
  Schema.Struct({
    end_seconds: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Second of the video at which the clip starts.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['end_seconds', 'post_id', 'start_seconds'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostsClip' })

export type CreatePostsClip = Schema.Schema.Type<typeof CreatePostsClipSchema>

export const CreatePostsEditOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'The ID of the Post being edited.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['previous_post_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostsEditOptions' })

export type CreatePostsEditOptions = Schema.Schema.Type<typeof CreatePostsEditOptionsSchema>

export const CreatePostsGeoSchema = Schema.StructWithRest(
  Schema.Struct({ place_id: Schema.String.annotate({ description: 'Place ID for geo tagging.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['place_id'].includes(key))),
  )
  .annotate({ identifier: 'CreatePostsGeo' })

export type CreatePostsGeo = Schema.Schema.Type<typeof CreatePostsGeoSchema>

export const CreatePostsMediaCallToActionsAppInstallSchema = Schema.StructWithRest(
  Schema.Struct({
    app_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apple App Store iPhone app id.' }),
    ),
    ipad_app_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apple App Store iPad app id.' }),
    ),
    play_store_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Google Play Store app id.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['app_store_id', 'ipad_app_store_id', 'play_store_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostsMediaCallToActionsAppInstall' })

export type CreatePostsMediaCallToActionsAppInstall = Schema.Schema.Type<
  typeof CreatePostsMediaCallToActionsAppInstallSchema
>

export const CreatePostsMediaCallToActionsVisitSiteSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.String.annotate({ description: 'HTTPS URL the CTA links to.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'CreatePostsMediaCallToActionsVisitSite' })

export type CreatePostsMediaCallToActionsVisitSite = Schema.Schema.Type<
  typeof CreatePostsMediaCallToActionsVisitSiteSchema
>

export const CreatePostsMediaCallToActionsWatchNowSchema = Schema.StructWithRest(
  Schema.Struct({ url: Schema.String.annotate({ description: 'HTTPS URL the CTA links to.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({ identifier: 'CreatePostsMediaCallToActionsWatchNow' })

export type CreatePostsMediaCallToActionsWatchNow = Schema.Schema.Type<
  typeof CreatePostsMediaCallToActionsWatchNowSchema
>

export const CreatePostsMediaCallToActionsSchema = Schema.StructWithRest(
  Schema.Struct({
    app_install: Schema.optionalKey(
      CreatePostsMediaCallToActionsAppInstallSchema.annotate({
        description: 'App Install CTA. At least one store id should be provided.',
      }),
    ),
    visit_site: Schema.optionalKey(
      CreatePostsMediaCallToActionsVisitSiteSchema.annotate({ description: 'Visit Site CTA.' }),
    ),
    watch_now: Schema.optionalKey(
      CreatePostsMediaCallToActionsWatchNowSchema.annotate({ description: 'Watch Now CTA.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['app_install', 'visit_site', 'watch_now'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreatePostsMediaCallToActions' })

export type CreatePostsMediaCallToActions = Schema.Schema.Type<
  typeof CreatePostsMediaCallToActionsSchema
>

export const CreatePostsMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    call_to_actions: Schema.optionalKey(
      CreatePostsMediaCallToActionsSchema.annotate({
        description: 'Call-to-action button rendered on the media entity.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(1), Schema.isMaxLength(20))
      .annotate({ description: 'Media IDs to attach to the Post, in the order given.' }),
    preview_media_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
        .check(Schema.isMaxLength(10))
        .annotate({ description: 'User IDs tagged in the media.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'call_to_actions',
          'description',
          'embeddable',
          'media_ids',
          'preview_media_id',
          'tagged_user_ids',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostsMedia' })

export type CreatePostsMedia = Schema.Schema.Type<typeof CreatePostsMediaSchema>

export const CreatePostsPollSchema = Schema.StructWithRest(
  Schema.Struct({
    duration_minutes: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(10080),
    ).annotate({ description: 'Duration of the poll in minutes.' }),
    options: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(2), Schema.isMaxLength(4))
      .annotate({ description: 'Poll options (2-4 choices, 1-25 characters each).' }),
    reply_settings: Schema.optionalKey(
      Schema.Literals(['following', 'mentionedUsers', 'subscribers', 'verified']).annotate({
        description:
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['duration_minutes', 'options', 'reply_settings'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostsPoll' })

export type CreatePostsPoll = Schema.Schema.Type<typeof CreatePostsPollSchema>

export const CreatePostsReplySchema = Schema.StructWithRest(
  Schema.Struct({
    auto_populate_reply_metadata: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'User IDs to exclude from the reply thread.',
      }),
    ),
    in_reply_to_tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'The ID of the tweet being replied to.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['auto_populate_reply_metadata', 'exclude_reply_user_ids', 'in_reply_to_tweet_id'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostsReply' })

export type CreatePostsReply = Schema.Schema.Type<typeof CreatePostsReplySchema>

export const CreatePostsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    card_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Card URI parameter.' })),
    clip: Schema.optionalKey(
      CreatePostsClipSchema.annotate({
        description:
          "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
      }),
    ),
    community_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Community to post the tweet to.',
      }),
    ),
    direct_message_deep_link: Schema.optionalKey(
      Schema.String.annotate({ description: 'Direct message deep link.' }),
    ),
    edit_options: Schema.optionalKey(
      CreatePostsEditOptionsSchema.annotate({
        description: 'Edit an existing tweet rather than creating a new one.',
      }),
    ),
    for_super_followers_only: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: Schema.optionalKey(
      CreatePostsGeoSchema.annotate({ description: 'Geo location for the tweet.' }),
    ),
    made_with_ai: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Disclose that the tweet contains AI-generated media.',
      }),
    ),
    media: Schema.optionalKey(
      CreatePostsMediaSchema.annotate({ description: 'Media attachments.' }),
    ),
    nullcast: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, the tweet is not shown in the public timeline.',
      }),
    ),
    paid_partnership: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: Schema.optionalKey(
      CreatePostsPollSchema.annotate({ description: 'Poll configuration.' }),
    ),
    quote_tweet_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Tweet ID to quote.',
      }),
    ),
    reply: Schema.optionalKey(
      CreatePostsReplySchema.annotate({ description: 'Tweet reply configuration.' }),
    ),
    reply_settings: Schema.optionalKey(
      Schema.Literals(['following', 'mentionedUsers', 'subscribers', 'verified']).annotate({
        description: 'Who can reply to this tweet.',
      }),
    ),
    share_with_followers: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Share an exclusive (super-follower) tweet with all followers.',
      }),
    ),
    text: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
      description:
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'card_uri',
          'clip',
          'community_id',
          'direct_message_deep_link',
          'edit_options',
          'for_super_followers_only',
          'geo',
          'made_with_ai',
          'media',
          'nullcast',
          'paid_partnership',
          'poll',
          'quote_tweet_id',
          'reply',
          'reply_settings',
          'share_with_followers',
          'text',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreatePostsRequest' })

export type CreatePostsRequest = Schema.Schema.Type<typeof CreatePostsRequestSchema>

export const CreatePostsResponseDataSchema = Schema.Struct({
  edit_history_post_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Post IDs in this Post's edit history chain.",
    }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'Unique identifier of the created Post.',
  }),
  text: Schema.String.annotate({ description: 'The content of the created Post.' }),
}).annotate({ identifier: 'CreatePostsResponseData' })

export type CreatePostsResponseData = Schema.Schema.Type<typeof CreatePostsResponseDataSchema>

export const CreatePostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreatePostsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreatePostsResponse' })

export type CreatePostsResponse = Schema.Schema.Type<typeof CreatePostsResponseSchema>

export const CreateScheduledBroadcastRecurrenceSchema = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.Literals(['Daily', 'Weekly']).annotate({
      description: 'Recurrence frequency.',
    }),
    repeats: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'Number of repeats (numeric string).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['frequency', 'repeats'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateScheduledBroadcastRecurrence' })

export type CreateScheduledBroadcastRecurrence = Schema.Schema.Type<
  typeof CreateScheduledBroadcastRecurrenceSchema
>

export const CreateScheduledBroadcastRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable replay.' }),
    ),
    chat_option: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
    is_locked: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Lock the broadcast.' })),
    locale: Schema.optionalKey(Schema.String.annotate({ description: 'Locale.' })),
    manual_publish: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    recurrence: Schema.optionalKey(
      CreateScheduledBroadcastRecurrenceSchema.annotate({
        description:
          'Deprecated: recurring schedules are being retired and requests that include `recurrence` will be rejected. Create each occurrence as its own scheduled broadcast.',
      }),
    ),
    scheduled_end_ms: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
      }),
    ),
    scheduled_start_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    }),
    telecast_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          'Deprecated: telecast associations are being retired and this field will be ignored.',
      }),
    ),
    thumbnail_media_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title / status text.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'chat_option',
          'description',
          'is_locked',
          'locale',
          'manual_publish',
          'recurrence',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'source_id',
          'telecast_id',
          'thumbnail_media_id',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateScheduledBroadcastRequest' })

export type CreateScheduledBroadcastRequest = Schema.Schema.Type<
  typeof CreateScheduledBroadcastRequestSchema
>

export const CreateScheduledBroadcastResponseDataSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether replay is enabled.' }),
  ),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
    }),
  ),
  chat_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional description.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Optional locale.' })),
  manual_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric scheduler id. Required in the update request body.',
    }),
  ),
  scheduled_end_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  scheduled_start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  thumbnail_media_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional pre-live slate media id.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title / status text.' }),
  ),
}).annotate({ identifier: 'CreateScheduledBroadcastResponseData' })

export type CreateScheduledBroadcastResponseData = Schema.Schema.Type<
  typeof CreateScheduledBroadcastResponseDataSchema
>

export const CreateScheduledBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateScheduledBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateScheduledBroadcastResponse' })

export type CreateScheduledBroadcastResponse = Schema.Schema.Type<
  typeof CreateScheduledBroadcastResponseSchema
>

export const CreateSourceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Label for the source.' }),
    region: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'region'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateSourceRequest' })

export type CreateSourceRequest = Schema.Schema.Type<typeof CreateSourceRequestSchema>

export const CreateSourceResponseDataSchema = Schema.Struct({
  created_at_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an encoder is currently sending video to the source.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'Ingest URL.' })),
  rtmps_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
  stream_key: Schema.String.annotate({
    description: 'Stream key. A credential: anyone with it can stream to the source.',
  }),
}).annotate({ identifier: 'CreateSourceResponseData' })

export type CreateSourceResponseData = Schema.Schema.Type<typeof CreateSourceResponseDataSchema>

export const CreateSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateSourceResponse' })

export type CreateSourceResponse = Schema.Schema.Type<typeof CreateSourceResponseSchema>

export const CreateUserBroadcastRequestSchema = Schema.Struct({
  is_low_latency: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
      description: 'Ignored.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ignored: the source sets the region.' }),
  ),
  source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)).annotate({
    description: "The source's `rtmp_stream_key`.",
  }),
}).annotate({ identifier: 'CreateUserBroadcastRequest' })

export type CreateUserBroadcastRequest = Schema.Schema.Type<typeof CreateUserBroadcastRequestSchema>

export const CreateUserBroadcastResponseDataBroadcastSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast id.' })),
    chat_option: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'End time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video height in pixels.' }),
    ),
    id: Schema.String.annotate({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Thumbnail URL.' })),
    image_url_medium: Schema.optionalKey(
      Schema.String.annotate({ description: 'Medium thumbnail URL.' }),
    ),
    image_url_small: Schema.optionalKey(
      Schema.String.annotate({ description: 'Small thumbnail URL.' }),
    ),
    is_high_latency: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
    media_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Numeric media id from `media_key`.' }),
    ),
    media_key: Schema.optionalKey(
      Schema.String.annotate({ description: "Media key of the broadcast's video." }),
    ),
    scheduled_end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
    total_watched: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total viewers (decimal string).' }),
    ),
    total_watching: Schema.optionalKey(
      Schema.String.annotate({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Schema.optionalKey(
      Schema.String.annotate({ description: "Owner's user id." }),
    ),
    updated_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'broadcast_id',
          'chat_option',
          'created_at_ms',
          'end_ms',
          'height',
          'id',
          'image_url',
          'image_url_medium',
          'image_url_small',
          'is_high_latency',
          'language',
          'media_id',
          'media_key',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'start_ms',
          'state',
          'status',
          'total_watched',
          'total_watching',
          'tweet_id',
          'twitter_user_id',
          'updated_at_ms',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateUserBroadcastResponseDataBroadcast' })

export type CreateUserBroadcastResponseDataBroadcast = Schema.Schema.Type<
  typeof CreateUserBroadcastResponseDataBroadcastSchema
>

export const CreateUserBroadcastResponseDataVideoAccessSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'CreateUserBroadcastResponseDataVideoAccess' })

export type CreateUserBroadcastResponseDataVideoAccess = Schema.Schema.Type<
  typeof CreateUserBroadcastResponseDataVideoAccessSchema
>

export const CreateUserBroadcastResponseDataSchema = Schema.Struct({
  broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
  share_url: Schema.String.annotate({ description: "The broadcast's watch page." }),
  video_access: CreateUserBroadcastResponseDataVideoAccessSchema.annotate({
    description: 'Always empty.',
  }),
}).annotate({ identifier: 'CreateUserBroadcastResponseData' })

export type CreateUserBroadcastResponseData = Schema.Schema.Type<
  typeof CreateUserBroadcastResponseDataSchema
>

export const CreateUserBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateUserBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateUserBroadcastResponse' })

export type CreateUserBroadcastResponse = Schema.Schema.Type<
  typeof CreateUserBroadcastResponseSchema
>

export const CreateUserSourceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Label for the source.' }),
    region: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'region'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateUserSourceRequest' })

export type CreateUserSourceRequest = Schema.Schema.Type<typeof CreateUserSourceRequestSchema>

export const CreateUserSourceResponseDataSourceCreationOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateUserSourceResponseDataSourceCreationOrigin' })

export type CreateUserSourceResponseDataSourceCreationOrigin = Schema.Schema.Type<
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema
>

export const CreateUserSourceResponseDataSourceVideoServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CreateUserSourceResponseDataSourceVideoService' })

export type CreateUserSourceResponseDataSourceVideoService = Schema.Schema.Type<
  typeof CreateUserSourceResponseDataSourceVideoServiceSchema
>

export const CreateUserSourceResponseDataSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    creation_origin: Schema.optionalKey(
      CreateUserSourceResponseDataSourceCreationOriginSchema.annotate({
        description:
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
      }),
    ),
    creation_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Creation time, ms since Unix epoch.',
      }),
    ),
    id: Schema.String.annotate({ description: 'Source id; also the RTMP stream key.' }),
    is360: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the source streams 360° video.' }),
    ),
    is_stream_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether an encoder is currently sending video to the source.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
    owner_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stream key; equal to `id`.' }),
    ),
    rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'RTMP ingest URL.' })),
    rtmps_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'RTMPS ingest URL (port 443).' }),
    ),
    video_service: Schema.optionalKey(
      CreateUserSourceResponseDataSourceVideoServiceSchema.annotate({
        description:
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'creation_origin',
          'creation_time',
          'id',
          'is360',
          'is_stream_active',
          'name',
          'owner_id',
          'rtmp_region',
          'rtmp_stream_key',
          'rtmp_url',
          'rtmps_url',
          'video_service',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreateUserSourceResponseDataSource' })

export type CreateUserSourceResponseDataSource = Schema.Schema.Type<
  typeof CreateUserSourceResponseDataSourceSchema
>

export const CreateUserSourceResponseDataSchema = Schema.Struct({
  source: CreateUserSourceResponseDataSourceSchema,
}).annotate({ identifier: 'CreateUserSourceResponseData' })

export type CreateUserSourceResponseData = Schema.Schema.Type<
  typeof CreateUserSourceResponseDataSchema
>

export const CreateUserSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateUserSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateUserSourceResponse' })

export type CreateUserSourceResponse = Schema.Schema.Type<typeof CreateUserSourceResponseSchema>

export const CreateUsersBookmarkFolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({ description: 'Name of the Bookmark folder (1-25 characters).' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'CreateUsersBookmarkFolderRequest' })

export type CreateUsersBookmarkFolderRequest = Schema.Schema.Type<
  typeof CreateUsersBookmarkFolderRequestSchema
>

export const CreateUsersBookmarkFolderResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the created Bookmark folder.' }),
  name: Schema.String.annotate({ description: 'The name of the created Bookmark folder.' }),
}).annotate({ identifier: 'CreateUsersBookmarkFolderResponseData' })

export type CreateUsersBookmarkFolderResponseData = Schema.Schema.Type<
  typeof CreateUsersBookmarkFolderResponseDataSchema
>

export const CreateUsersBookmarkFolderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateUsersBookmarkFolderResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateUsersBookmarkFolderResponse' })

export type CreateUsersBookmarkFolderResponse = Schema.Schema.Type<
  typeof CreateUsersBookmarkFolderResponseSchema
>

export const CreateUsersBookmarkRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown])
  .annotate({ description: 'At least one of `tweet_id`, `tweet_ids` is required.' })
  .annotate({ identifier: 'CreateUsersBookmarkRequest' })

export type CreateUsersBookmarkRequest = Schema.Schema.Type<typeof CreateUsersBookmarkRequestSchema>

export const CreateUsersBookmarkResponseSchema = Schema.Union([
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Struct({
        bookmarked: Schema.Boolean.annotate({
          description: 'Indicates whether the Post is bookmarked by the user.',
        }),
      }),
    ),
  }),
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          bookmarked: Schema.Boolean.annotate({
            description: 'Indicates whether the Post is bookmarked by the user.',
          }),
          tweet_id: Schema.String.annotate({ description: 'The Post ID that was bookmarked.' }),
        }),
      ).annotate({ description: 'Successfully bookmarked Posts, in request order.' }),
    ),
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          detail: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          tweet_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Post ID the failure applies to.' }),
          ),
        }),
      ).annotate({ description: 'Per-id failures; remaining IDs are still bookmarked.' }),
    ),
  }),
]).annotate({ identifier: 'CreateUsersBookmarkResponse' })

export type CreateUsersBookmarkResponse = Schema.Schema.Type<
  typeof CreateUsersBookmarkResponseSchema
>

export const CreateWebhookReplayJobRequestSchema = Schema.Struct({
  from_date: Schema.String.check(Schema.isPattern(/^[0-9]{12}$/)).annotate({
    description:
      'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
  }),
  to_date: Schema.String.check(Schema.isPattern(/^[0-9]{12}$/)).annotate({
    description:
      'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
  }),
  webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The ID of the webhook to replay events to.',
  }),
}).annotate({ identifier: 'CreateWebhookReplayJobRequest' })

export type CreateWebhookReplayJobRequest = Schema.Schema.Type<
  typeof CreateWebhookReplayJobRequestSchema
>

export const CreateWebhookReplayJobResponseDataSchema = Schema.Struct({
  created_at: Schema.String.annotate({
    description: 'The UTC timestamp when the replay job was created.',
  }),
  job_id: Schema.String.annotate({
    description: 'The unique identifier for the initiated replay job.',
  }),
}).annotate({ identifier: 'CreateWebhookReplayJobResponseData' })

export type CreateWebhookReplayJobResponseData = Schema.Schema.Type<
  typeof CreateWebhookReplayJobResponseDataSchema
>

export const CreateWebhookReplayJobResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateWebhookReplayJobResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateWebhookReplayJobResponse' })

export type CreateWebhookReplayJobResponse = Schema.Schema.Type<
  typeof CreateWebhookReplayJobResponseSchema
>

export const CreateWebhooksRequestSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The URL the webhook delivers events to.' }),
}).annotate({ identifier: 'CreateWebhooksRequest' })

export type CreateWebhooksRequest = Schema.Schema.Type<typeof CreateWebhooksRequestSchema>

export const CreateWebhooksResponseDataSchema = Schema.Struct({
  created_at: Schema.String.annotate({
    description: 'Creation time of the webhook configuration.',
  }),
  id: Schema.String.annotate({ description: 'Unique identifier of the webhook configuration.' }),
  url: Schema.String.annotate({ description: 'The URL the webhook delivers events to.' }),
  valid: Schema.Boolean.annotate({
    description: 'Indicates whether the webhook URL passed validation.',
  }),
}).annotate({ identifier: 'CreateWebhooksResponseData' })

export type CreateWebhooksResponseData = Schema.Schema.Type<typeof CreateWebhooksResponseDataSchema>

export const CreateWebhooksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateWebhooksResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateWebhooksResponse' })

export type CreateWebhooksResponse = Schema.Schema.Type<typeof CreateWebhooksResponseSchema>

export const CreateWebhooksStreamLinkResponseDataSchema = Schema.Struct({
  provisioned: Schema.Boolean.annotate({
    description: 'Indicates whether the stream link was provisioned.',
  }),
}).annotate({ identifier: 'CreateWebhooksStreamLinkResponseData' })

export type CreateWebhooksStreamLinkResponseData = Schema.Schema.Type<
  typeof CreateWebhooksStreamLinkResponseDataSchema
>

export const CreateWebhooksStreamLinkResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CreateWebhooksStreamLinkResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'CreateWebhooksStreamLinkResponse' })

export type CreateWebhooksStreamLinkResponse = Schema.Schema.Type<
  typeof CreateWebhooksStreamLinkResponseSchema
>

export const DeleteAccountActivitySubscriptionResponseDataSchema = Schema.Struct({
  subscribed: Schema.Boolean.annotate({
    description: 'Whether the user has an active subscription.',
  }),
}).annotate({ identifier: 'DeleteAccountActivitySubscriptionResponseData' })

export type DeleteAccountActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof DeleteAccountActivitySubscriptionResponseDataSchema
>

export const DeleteAccountActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteAccountActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteAccountActivitySubscriptionResponse' })

export type DeleteAccountActivitySubscriptionResponse = Schema.Schema.Type<
  typeof DeleteAccountActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the subscription was deleted.' }),
}).annotate({ identifier: 'DeleteActivitySubscriptionResponseData' })

export type DeleteActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof DeleteActivitySubscriptionResponseDataSchema
>

export const DeleteActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteActivitySubscriptionResponse' })

export type DeleteActivitySubscriptionResponse = Schema.Schema.Type<
  typeof DeleteActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionsByIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        deleted: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the subscription was deleted.' }),
        ),
        subscription_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Id of the deleted subscription.' }),
        ),
      }),
    ),
  ),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'Human-readable failure detail.' }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({ description: 'Machine-readable failure reason.' }),
        ),
        subscription_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Id the failure applies to.' }),
        ),
      }),
    ).annotate({ description: 'Per-id failures; deletion continues for the remaining ids.' }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({
      total_subscriptions: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Subscriptions remaining after deletion.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'DeleteActivitySubscriptionsByIdsResponse' })

export type DeleteActivitySubscriptionsByIdsResponse = Schema.Schema.Type<
  typeof DeleteActivitySubscriptionsByIdsResponseSchema
>

export const DeleteAllConnectionsResponseDataResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    error_message: Schema.optionalKey(Schema.String),
    success: Schema.Boolean,
    uuid: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error_message', 'success', 'uuid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteAllConnectionsResponseDataResults' })

export type DeleteAllConnectionsResponseDataResults = Schema.Schema.Type<
  typeof DeleteAllConnectionsResponseDataResultsSchema
>

export const DeleteAllConnectionsResponseDataSchema = Schema.Struct({
  failed_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections that could not be terminated.',
  }),
  results: Schema.optionalKey(Schema.Array(DeleteAllConnectionsResponseDataResultsSchema)),
  successful_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections successfully terminated.',
  }),
}).annotate({ identifier: 'DeleteAllConnectionsResponseData' })

export type DeleteAllConnectionsResponseData = Schema.Schema.Type<
  typeof DeleteAllConnectionsResponseDataSchema
>

export const DeleteAllConnectionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteAllConnectionsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteAllConnectionsResponse' })

export type DeleteAllConnectionsResponse = Schema.Schema.Type<
  typeof DeleteAllConnectionsResponseSchema
>

export const DeleteBotResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the bot was deleted.' }),
}).annotate({ identifier: 'DeleteBotResponseData' })

export type DeleteBotResponseData = Schema.Schema.Type<typeof DeleteBotResponseDataSchema>

export const DeleteBotResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteBotResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteBotResponse' })

export type DeleteBotResponse = Schema.Schema.Type<typeof DeleteBotResponseSchema>

export const DeleteBroadcastChatMessageResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the chat message was removed.' }),
}).annotate({ identifier: 'DeleteBroadcastChatMessageResponseData' })

export type DeleteBroadcastChatMessageResponseData = Schema.Schema.Type<
  typeof DeleteBroadcastChatMessageResponseDataSchema
>

export const DeleteBroadcastChatMessageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteBroadcastChatMessageResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteBroadcastChatMessageResponse' })

export type DeleteBroadcastChatMessageResponse = Schema.Schema.Type<
  typeof DeleteBroadcastChatMessageResponseSchema
>

export const DeleteBroadcastResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the broadcast was deleted.' }),
}).annotate({ identifier: 'DeleteBroadcastResponseData' })

export type DeleteBroadcastResponseData = Schema.Schema.Type<
  typeof DeleteBroadcastResponseDataSchema
>

export const DeleteBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteBroadcastResponse' })

export type DeleteBroadcastResponse = Schema.Schema.Type<typeof DeleteBroadcastResponseSchema>

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'DeleteChatConversationActionSignaturesMessageEventSignature' })

export type DeleteChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DeleteChatConversationActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'DeleteChatConversationActionSignatures' })

export type DeleteChatConversationActionSignatures = Schema.Schema.Type<
  typeof DeleteChatConversationActionSignaturesSchema
>

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({ identifier: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignature' })

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationLegacyActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'DeleteChatConversationLegacyActionSignatures' })

export type DeleteChatConversationLegacyActionSignatures = Schema.Schema.Type<
  typeof DeleteChatConversationLegacyActionSignaturesSchema
>

export const DeleteChatConversationLegacyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(DeleteChatConversationLegacyActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteChatConversationLegacyRequest' })

export type DeleteChatConversationLegacyRequest = Schema.Schema.Type<
  typeof DeleteChatConversationLegacyRequestSchema
>

export const DeleteChatConversationLegacyResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the conversation was deleted.' }),
}).annotate({ identifier: 'DeleteChatConversationLegacyResponseData' })

export type DeleteChatConversationLegacyResponseData = Schema.Schema.Type<
  typeof DeleteChatConversationLegacyResponseDataSchema
>

export const DeleteChatConversationLegacyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteChatConversationLegacyResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteChatConversationLegacyResponse' })

export type DeleteChatConversationLegacyResponse = Schema.Schema.Type<
  typeof DeleteChatConversationLegacyResponseSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({
    identifier: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature',
  })

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature =
  Schema.Schema.Type<
    typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
  >

export const DeleteChatConversationMessageTtlActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'DeleteChatConversationMessageTtlActionSignatures' })

export type DeleteChatConversationMessageTtlActionSignatures = Schema.Schema.Type<
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema
>

export const DeleteChatConversationMessageTtlRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(DeleteChatConversationMessageTtlActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteChatConversationMessageTtlRequest' })

export type DeleteChatConversationMessageTtlRequest = Schema.Schema.Type<
  typeof DeleteChatConversationMessageTtlRequestSchema
>

export const DeleteChatConversationMessageTtlResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the message lifetime was removed.' }),
}).annotate({ identifier: 'DeleteChatConversationMessageTtlResponseData' })

export type DeleteChatConversationMessageTtlResponseData = Schema.Schema.Type<
  typeof DeleteChatConversationMessageTtlResponseDataSchema
>

export const DeleteChatConversationMessageTtlResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteChatConversationMessageTtlResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteChatConversationMessageTtlResponse' })

export type DeleteChatConversationMessageTtlResponse = Schema.Schema.Type<
  typeof DeleteChatConversationMessageTtlResponseSchema
>

export const DeleteChatConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(DeleteChatConversationActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteChatConversationRequest' })

export type DeleteChatConversationRequest = Schema.Schema.Type<
  typeof DeleteChatConversationRequestSchema
>

export const DeleteChatConversationResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the conversation was deleted.' }),
}).annotate({ identifier: 'DeleteChatConversationResponseData' })

export type DeleteChatConversationResponseData = Schema.Schema.Type<
  typeof DeleteChatConversationResponseDataSchema
>

export const DeleteChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteChatConversationResponse' })

export type DeleteChatConversationResponse = Schema.Schema.Type<
  typeof DeleteChatConversationResponseSchema
>

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier: 'DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'DeleteChatMessagesActionSignaturesMessageEventSignature' })

export type DeleteChatMessagesActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatMessagesActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: DeleteChatMessagesActionSignaturesMessageEventSignatureSchema.annotate({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'DeleteChatMessagesActionSignatures' })

export type DeleteChatMessagesActionSignatures = Schema.Schema.Type<
  typeof DeleteChatMessagesActionSignaturesSchema
>

export const DeleteChatMessagesRequestSchema = Schema.Struct({
  action_signatures: Schema.Array(DeleteChatMessagesActionSignaturesSchema).annotate({
    description: 'Signatures for this action, forwarded in the order they are sent.',
  }),
  delete_message_action: Schema.Literals(['delete_for_all', 'delete_for_self']).annotate({
    description:
      "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
  }),
  media_hash_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
    }),
  ),
  sequence_ids: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Sequence IDs of the messages to delete.' }),
}).annotate({ identifier: 'DeleteChatMessagesRequest' })

export type DeleteChatMessagesRequest = Schema.Schema.Type<typeof DeleteChatMessagesRequestSchema>

export const DeleteChatMessagesResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the messages were deleted.' }),
}).annotate({ identifier: 'DeleteChatMessagesResponseData' })

export type DeleteChatMessagesResponseData = Schema.Schema.Type<
  typeof DeleteChatMessagesResponseDataSchema
>

export const DeleteChatMessagesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteChatMessagesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteChatMessagesResponse' })

export type DeleteChatMessagesResponse = Schema.Schema.Type<typeof DeleteChatMessagesResponseSchema>

export const DeleteCommunityNotesResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the Community Note was deleted.',
  }),
}).annotate({ identifier: 'DeleteCommunityNotesResponseData' })

export type DeleteCommunityNotesResponseData = Schema.Schema.Type<
  typeof DeleteCommunityNotesResponseDataSchema
>

export const DeleteCommunityNotesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteCommunityNotesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteCommunityNotesResponse' })

export type DeleteCommunityNotesResponse = Schema.Schema.Type<
  typeof DeleteCommunityNotesResponseSchema
>

export const DeleteComplianceJobsByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteComplianceJobsByIdResponse' })

export type DeleteComplianceJobsByIdResponse = Schema.Schema.Type<
  typeof DeleteComplianceJobsByIdResponseSchema
>

export const DeleteConnectionsByEndpointResponseDataResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    error_message: Schema.optionalKey(Schema.String),
    success: Schema.Boolean,
    uuid: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error_message', 'success', 'uuid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteConnectionsByEndpointResponseDataResults' })

export type DeleteConnectionsByEndpointResponseDataResults = Schema.Schema.Type<
  typeof DeleteConnectionsByEndpointResponseDataResultsSchema
>

export const DeleteConnectionsByEndpointResponseDataSchema = Schema.Struct({
  failed_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections that could not be terminated.',
  }),
  results: Schema.optionalKey(Schema.Array(DeleteConnectionsByEndpointResponseDataResultsSchema)),
  successful_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections successfully terminated.',
  }),
}).annotate({ identifier: 'DeleteConnectionsByEndpointResponseData' })

export type DeleteConnectionsByEndpointResponseData = Schema.Schema.Type<
  typeof DeleteConnectionsByEndpointResponseDataSchema
>

export const DeleteConnectionsByEndpointResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteConnectionsByEndpointResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteConnectionsByEndpointResponse' })

export type DeleteConnectionsByEndpointResponse = Schema.Schema.Type<
  typeof DeleteConnectionsByEndpointResponseSchema
>

export const DeleteConnectionsByUuidsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    uuids: Schema.Array(Schema.String)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({ description: 'Connection UUIDs to terminate (1-100).' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['uuids'].includes(key))))
  .annotate({ identifier: 'DeleteConnectionsByUuidsRequest' })

export type DeleteConnectionsByUuidsRequest = Schema.Schema.Type<
  typeof DeleteConnectionsByUuidsRequestSchema
>

export const DeleteConnectionsByUuidsResponseDataResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    error_message: Schema.optionalKey(Schema.String),
    success: Schema.Boolean,
    uuid: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error_message', 'success', 'uuid'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeleteConnectionsByUuidsResponseDataResults' })

export type DeleteConnectionsByUuidsResponseDataResults = Schema.Schema.Type<
  typeof DeleteConnectionsByUuidsResponseDataResultsSchema
>

export const DeleteConnectionsByUuidsResponseDataSchema = Schema.Struct({
  failed_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections that could not be terminated.',
  }),
  results: Schema.optionalKey(Schema.Array(DeleteConnectionsByUuidsResponseDataResultsSchema)),
  successful_kills: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of connections successfully terminated.',
  }),
}).annotate({ identifier: 'DeleteConnectionsByUuidsResponseData' })

export type DeleteConnectionsByUuidsResponseData = Schema.Schema.Type<
  typeof DeleteConnectionsByUuidsResponseDataSchema
>

export const DeleteConnectionsByUuidsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteConnectionsByUuidsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteConnectionsByUuidsResponse' })

export type DeleteConnectionsByUuidsResponse = Schema.Schema.Type<
  typeof DeleteConnectionsByUuidsResponseSchema
>

export const DeleteDirectMessagesEventsResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the event was deleted.' }),
}).annotate({ identifier: 'DeleteDirectMessagesEventsResponseData' })

export type DeleteDirectMessagesEventsResponseData = Schema.Schema.Type<
  typeof DeleteDirectMessagesEventsResponseDataSchema
>

export const DeleteDirectMessagesEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteDirectMessagesEventsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteDirectMessagesEventsResponse' })

export type DeleteDirectMessagesEventsResponse = Schema.Schema.Type<
  typeof DeleteDirectMessagesEventsResponseSchema
>

export const DeleteListsResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Indicates whether the List was deleted.' }),
}).annotate({ identifier: 'DeleteListsResponseData' })

export type DeleteListsResponseData = Schema.Schema.Type<typeof DeleteListsResponseDataSchema>

export const DeleteListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteListsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteListsResponse' })

export type DeleteListsResponse = Schema.Schema.Type<typeof DeleteListsResponseSchema>

export const DeleteMediaSubtitlesRequestSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The media id of the video the subtitles belong to.' }),
  language_code: Schema.String.annotate({
    description: 'The language code of the subtitles to delete.',
  }),
  media_category: Schema.String.annotate({
    description: 'The media category of the target media.',
  }),
}).annotate({ identifier: 'DeleteMediaSubtitlesRequest' })

export type DeleteMediaSubtitlesRequest = Schema.Schema.Type<
  typeof DeleteMediaSubtitlesRequestSchema
>

export const DeleteMediaSubtitlesResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the subtitles were deleted.',
  }),
}).annotate({ identifier: 'DeleteMediaSubtitlesResponseData' })

export type DeleteMediaSubtitlesResponseData = Schema.Schema.Type<
  typeof DeleteMediaSubtitlesResponseDataSchema
>

export const DeleteMediaSubtitlesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteMediaSubtitlesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteMediaSubtitlesResponse' })

export type DeleteMediaSubtitlesResponse = Schema.Schema.Type<
  typeof DeleteMediaSubtitlesResponseSchema
>

export const DeletePostDraftResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description: "Whether the draft is gone from the user's drafts.",
  }),
}).annotate({ identifier: 'DeletePostDraftResponseData' })

export type DeletePostDraftResponseData = Schema.Schema.Type<
  typeof DeletePostDraftResponseDataSchema
>

export const DeletePostDraftResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeletePostDraftResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeletePostDraftResponse' })

export type DeletePostDraftResponse = Schema.Schema.Type<typeof DeletePostDraftResponseSchema>

export const DeletePostsResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the Post was deleted.' }),
}).annotate({ identifier: 'DeletePostsResponseData' })

export type DeletePostsResponseData = Schema.Schema.Type<typeof DeletePostsResponseDataSchema>

export const DeletePostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeletePostsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeletePostsResponse' })

export type DeletePostsResponse = Schema.Schema.Type<typeof DeletePostsResponseSchema>

export const DeleteScheduledBroadcastResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the scheduled broadcast was deleted.' }),
}).annotate({ identifier: 'DeleteScheduledBroadcastResponseData' })

export type DeleteScheduledBroadcastResponseData = Schema.Schema.Type<
  typeof DeleteScheduledBroadcastResponseDataSchema
>

export const DeleteScheduledBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteScheduledBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteScheduledBroadcastResponse' })

export type DeleteScheduledBroadcastResponse = Schema.Schema.Type<
  typeof DeleteScheduledBroadcastResponseSchema
>

export const DeleteSourceResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the source was deleted.' }),
}).annotate({ identifier: 'DeleteSourceResponseData' })

export type DeleteSourceResponseData = Schema.Schema.Type<typeof DeleteSourceResponseDataSchema>

export const DeleteSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteSourceResponse' })

export type DeleteSourceResponse = Schema.Schema.Type<typeof DeleteSourceResponseSchema>

export const DeleteUserBroadcastResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Always `true` on success.' }),
}).annotate({ identifier: 'DeleteUserBroadcastResponseData' })

export type DeleteUserBroadcastResponseData = Schema.Schema.Type<
  typeof DeleteUserBroadcastResponseDataSchema
>

export const DeleteUserBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteUserBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteUserBroadcastResponse' })

export type DeleteUserBroadcastResponse = Schema.Schema.Type<
  typeof DeleteUserBroadcastResponseSchema
>

export const DeleteUserSourceResponseDataSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteUserSourceResponseData',
})

export type DeleteUserSourceResponseData = Schema.Schema.Type<
  typeof DeleteUserSourceResponseDataSchema
>

export const DeleteUserSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteUserSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteUserSourceResponse' })

export type DeleteUserSourceResponse = Schema.Schema.Type<typeof DeleteUserSourceResponseSchema>

export const DeleteUsersBookmarkResponseDataSchema = Schema.Struct({
  bookmarked: Schema.Boolean.annotate({ description: 'Whether the Post is bookmarked.' }),
}).annotate({ identifier: 'DeleteUsersBookmarkResponseData' })

export type DeleteUsersBookmarkResponseData = Schema.Schema.Type<
  typeof DeleteUsersBookmarkResponseDataSchema
>

export const DeleteUsersBookmarkResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteUsersBookmarkResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteUsersBookmarkResponse' })

export type DeleteUsersBookmarkResponse = Schema.Schema.Type<
  typeof DeleteUsersBookmarkResponseSchema
>

export const DeleteWebhooksResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the webhook configuration was deleted.',
  }),
}).annotate({ identifier: 'DeleteWebhooksResponseData' })

export type DeleteWebhooksResponseData = Schema.Schema.Type<typeof DeleteWebhooksResponseDataSchema>

export const DeleteWebhooksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteWebhooksResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteWebhooksResponse' })

export type DeleteWebhooksResponse = Schema.Schema.Type<typeof DeleteWebhooksResponseSchema>

export const DeleteWebhooksStreamLinkResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the stream link was deleted.',
  }),
}).annotate({ identifier: 'DeleteWebhooksStreamLinkResponseData' })

export type DeleteWebhooksStreamLinkResponseData = Schema.Schema.Type<
  typeof DeleteWebhooksStreamLinkResponseDataSchema
>

export const DeleteWebhooksStreamLinkResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DeleteWebhooksStreamLinkResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DeleteWebhooksStreamLinkResponse' })

export type DeleteWebhooksStreamLinkResponse = Schema.Schema.Type<
  typeof DeleteWebhooksStreamLinkResponseSchema
>

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'DisableChatGroupInviteActionSignaturesMessageEventSignature' })

export type DisableChatGroupInviteActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const DisableChatGroupInviteActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'DisableChatGroupInviteActionSignatures' })

export type DisableChatGroupInviteActionSignatures = Schema.Schema.Type<
  typeof DisableChatGroupInviteActionSignaturesSchema
>

export const DisableChatGroupInviteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(DisableChatGroupInviteActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DisableChatGroupInviteRequest' })

export type DisableChatGroupInviteRequest = Schema.Schema.Type<
  typeof DisableChatGroupInviteRequestSchema
>

export const DisableChatGroupInviteResponseDataSchema = Schema.Struct({
  disabled: Schema.Boolean.annotate({ description: 'Whether the invite link was turned off.' }),
}).annotate({ identifier: 'DisableChatGroupInviteResponseData' })

export type DisableChatGroupInviteResponseData = Schema.Schema.Type<
  typeof DisableChatGroupInviteResponseDataSchema
>

export const DisableChatGroupInviteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DisableChatGroupInviteResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'DisableChatGroupInviteResponse' })

export type DisableChatGroupInviteResponse = Schema.Schema.Type<
  typeof DisableChatGroupInviteResponseSchema
>

export const DmEventAttachmentsSchema = Schema.Struct({
  card_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'IDs of cards attached to this Direct Message.',
    }),
  ),
  media_keys: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Media keys of media (including audio) attached to this Direct Message.',
    }),
  ),
})
  .annotate({ description: 'Media and card attachments present in this Direct Message event.' })
  .annotate({ identifier: 'DmEventAttachments' })

export type DmEventAttachments = Schema.Schema.Type<typeof DmEventAttachmentsSchema>

export const DmEventEntitiesSchema = Schema.Struct({
  cashtags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'End index in the text (exclusive).' }),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Start index in the text (inclusive).' }),
          tag: Schema.String,
        }).annotate({ description: 'A hashtag or cashtag entity.' }),
      ),
    ),
  ),
  hashtags: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'End index in the text (exclusive).' }),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Start index in the text (inclusive).' }),
          tag: Schema.String,
        }).annotate({ description: 'A hashtag or cashtag entity.' }),
      ),
    ),
  ),
  mentions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          username: Schema.String,
        }).annotate({ description: 'A user mention entity.' }),
      ),
    ),
  ),
  urls: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          display_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL as displayed in the Direct Message text.',
            }),
          ),
          end: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expanded_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The fully resolved URL.' }),
          ),
          start: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          url: Schema.String.annotate({ description: 'The t.co shortened URL.' }),
        }).annotate({ description: 'A URL entity.' }),
      ),
    ),
  ),
})
  .annotate({
    description:
      'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
  })
  .annotate({ identifier: 'DmEventEntities' })

export type DmEventEntities = Schema.Schema.Type<typeof DmEventEntitiesSchema>

export const DmEventReferencedPostsSchema = Schema.Array(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique identifier of the referenced Post.' }),
  }).annotate({ description: 'A reference from this event to a Post.' }),
).annotate({ identifier: 'DmEventReferencedPosts' })

export type DmEventReferencedPosts = Schema.Schema.Type<typeof DmEventReferencedPostsSchema>

export const DmEventSchema = Schema.Struct({
  attachments: Schema.optionalKey(DmEventAttachmentsSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dm_conversation_id: Schema.optionalKey(Schema.String),
  entities: Schema.optionalKey(DmEventEntitiesSchema),
  event_type: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  participant_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  referenced_posts: Schema.optionalKey(DmEventReferencedPostsSchema),
  sender_id: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DmEvent' })

export type DmEvent = Schema.Schema.Type<typeof DmEventSchema>

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'EnableChatGroupInviteActionSignaturesMessageEventSignature' })

export type EnableChatGroupInviteActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const EnableChatGroupInviteActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'EnableChatGroupInviteActionSignatures' })

export type EnableChatGroupInviteActionSignatures = Schema.Schema.Type<
  typeof EnableChatGroupInviteActionSignaturesSchema
>

export const EnableChatGroupInviteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(EnableChatGroupInviteActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    affiliate_user_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'ID of the affiliate account to associate with the link.',
      }),
    ),
    decrypted_avatar_url: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^https:\/\//),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({ description: 'Group avatar URL (https) to show on the invite preview.' }),
    ),
    decrypted_title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Group name to show on the invite preview.' }),
    ),
    invite_url: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/,
        ),
      ).annotate({
        description:
          "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
      }),
    ),
    validity_duration_msec: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
      }),
    ),
    validity_expiry_timestamp_msec: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
      }),
    ),
    welcome_message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Message shown to people who open the link.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'action_signatures',
          'affiliate_user_id',
          'decrypted_avatar_url',
          'decrypted_title',
          'invite_url',
          'validity_duration_msec',
          'validity_expiry_timestamp_msec',
          'welcome_message',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EnableChatGroupInviteRequest' })

export type EnableChatGroupInviteRequest = Schema.Schema.Type<
  typeof EnableChatGroupInviteRequestSchema
>

export const EnableChatGroupInviteResponseDataSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the group conversation the link joins.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    }),
  ),
  group_avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group name shown on the invite preview, stored unencrypted.',
    }),
  ),
  invite_url: Schema.optionalKey(Schema.String.annotate({ description: 'Shareable invite link.' })),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    }),
  ),
  welcome_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message shown to people who open the link.' }),
  ),
}).annotate({ identifier: 'EnableChatGroupInviteResponseData' })

export type EnableChatGroupInviteResponseData = Schema.Schema.Type<
  typeof EnableChatGroupInviteResponseDataSchema
>

export const EnableChatGroupInviteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EnableChatGroupInviteResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'EnableChatGroupInviteResponse' })

export type EnableChatGroupInviteResponse = Schema.Schema.Type<
  typeof EnableChatGroupInviteResponseSchema
>

export const EnsureAccountRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\x00-\uFFFF]*$/),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
    }),
  ),
}).annotate({ identifier: 'EnsureAccountRequest' })

export type EnsureAccountRequest = Schema.Schema.Type<typeof EnsureAccountRequestSchema>

export const EnsureAccountResponseDataSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'Unique identifier of the developer account.',
  }),
  created: Schema.Boolean.annotate({ description: 'Whether this request created the account.' }),
}).annotate({ identifier: 'EnsureAccountResponseData' })

export type EnsureAccountResponseData = Schema.Schema.Type<typeof EnsureAccountResponseDataSchema>

export const EnsureAccountResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EnsureAccountResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'EnsureAccountResponse' })

export type EnsureAccountResponse = Schema.Schema.Type<typeof EnsureAccountResponseSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()),
  message: Schema.String,
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EvaluateCommunityNotesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    note_text: Schema.String.annotate({ description: 'Text of the community note to evaluate.' }),
    post_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'ID of the Post the note evaluates.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['note_text', 'post_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EvaluateCommunityNotesRequest' })

export type EvaluateCommunityNotesRequest = Schema.Schema.Type<
  typeof EvaluateCommunityNotesRequestSchema
>

export const EvaluateCommunityNotesResponseDataSchema = Schema.Struct({
  claim_opinion_score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The evaluated claim-opinion score for the note.' }),
  ),
}).annotate({ identifier: 'EvaluateCommunityNotesResponseData' })

export type EvaluateCommunityNotesResponseData = Schema.Schema.Type<
  typeof EvaluateCommunityNotesResponseDataSchema
>

export const EvaluateCommunityNotesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EvaluateCommunityNotesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'EvaluateCommunityNotesResponse' })

export type EvaluateCommunityNotesResponse = Schema.Schema.Type<
  typeof EvaluateCommunityNotesResponseSchema
>

export const FinalizeMediaUploadResponseDataImageSchema = Schema.StructWithRest(
  Schema.Struct({
    h: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Height in pixels.' }),
    ),
    image_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the uploaded image.' }),
    ),
    w: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['h', 'image_type', 'w'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FinalizeMediaUploadResponseDataImage' })

export type FinalizeMediaUploadResponseDataImage = Schema.Schema.Type<
  typeof FinalizeMediaUploadResponseDataImageSchema
>

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    check_after_secs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Processing completion percentage.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Processing state (pending, in_progress, failed, succeeded).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['check_after_secs', 'progress_percent', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'FinalizeMediaUploadResponseDataProcessingInfo' })

export type FinalizeMediaUploadResponseDataProcessingInfo = Schema.Schema.Type<
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema
>

export const FinalizeMediaUploadResponseDataVideoSchema = Schema.StructWithRest(
  Schema.Struct({
    video_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the processed video.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['video_type'].includes(key))),
  )
  .annotate({ identifier: 'FinalizeMediaUploadResponseDataVideo' })

export type FinalizeMediaUploadResponseDataVideo = Schema.Schema.Type<
  typeof FinalizeMediaUploadResponseDataVideoSchema
>

export const FinalizeMediaUploadResponseDataSchema = Schema.Struct({
  expires_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of the media.' }),
  image: Schema.optionalKey(FinalizeMediaUploadResponseDataImageSchema),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The media key for the uploaded media.' }),
  ),
  processing_info: Schema.optionalKey(FinalizeMediaUploadResponseDataProcessingInfoSchema),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total size of the media in bytes.',
    }),
  ),
  video: Schema.optionalKey(FinalizeMediaUploadResponseDataVideoSchema),
}).annotate({ identifier: 'FinalizeMediaUploadResponseData' })

export type FinalizeMediaUploadResponseData = Schema.Schema.Type<
  typeof FinalizeMediaUploadResponseDataSchema
>

export const FinalizeMediaUploadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(FinalizeMediaUploadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'FinalizeMediaUploadResponse' })

export type FinalizeMediaUploadResponse = Schema.Schema.Type<
  typeof FinalizeMediaUploadResponseSchema
>

export const FollowListRequestSchema = Schema.StructWithRest(
  Schema.Struct({ list_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['list_id'].includes(key))))
  .annotate({ identifier: 'FollowListRequest' })

export type FollowListRequest = Schema.Schema.Type<typeof FollowListRequestSchema>

export const FollowListResponseDataSchema = Schema.Struct({
  following: Schema.Boolean.annotate({ description: 'Whether the user is following the List.' }),
}).annotate({ identifier: 'FollowListResponseData' })

export type FollowListResponseData = Schema.Schema.Type<typeof FollowListResponseDataSchema>

export const FollowListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(FollowListResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'FollowListResponse' })

export type FollowListResponse = Schema.Schema.Type<typeof FollowListResponseSchema>

export const FollowUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({ target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target_user_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FollowUserRequest' })

export type FollowUserRequest = Schema.Schema.Type<typeof FollowUserRequestSchema>

export const FollowUserResponseDataSchema = Schema.Struct({
  following: Schema.Boolean.annotate({
    description: 'Whether the source User is following the target User.',
  }),
  pending_follow: Schema.Boolean.annotate({
    description: "Whether the follow request is pending the target User's approval.",
  }),
}).annotate({ identifier: 'FollowUserResponseData' })

export type FollowUserResponseData = Schema.Schema.Type<typeof FollowUserResponseDataSchema>

export const FollowUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(FollowUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'FollowUserResponse' })

export type FollowUserResponse = Schema.Schema.Type<typeof FollowUserResponseSchema>

export const GetAccountActivitySubscriptionCountResponseDataSchema = Schema.Struct({
  account_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the subscribing account.' }),
  ),
  provisioned_count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of subscriptions provisioned for the app.' }),
  ),
  subscriptions_count_all: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of active subscriptions across all event types.',
    }),
  ),
  subscriptions_count_direct_messages: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of active Direct Message subscriptions.' }),
  ),
}).annotate({ identifier: 'GetAccountActivitySubscriptionCountResponseData' })

export type GetAccountActivitySubscriptionCountResponseData = Schema.Schema.Type<
  typeof GetAccountActivitySubscriptionCountResponseDataSchema
>

export const GetAccountActivitySubscriptionCountResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetAccountActivitySubscriptionCountResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetAccountActivitySubscriptionCountResponse' })

export type GetAccountActivitySubscriptionCountResponse = Schema.Schema.Type<
  typeof GetAccountActivitySubscriptionCountResponseSchema
>

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    user_id: Schema.optionalKey(Schema.String.annotate({ description: 'Subscribed user.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['user_id'].includes(key))))
  .annotate({ identifier: 'GetAccountActivitySubscriptionsResponseDataSubscriptions' })

export type GetAccountActivitySubscriptionsResponseDataSubscriptions = Schema.Schema.Type<
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema
>

export const GetAccountActivitySubscriptionsResponseDataSchema = Schema.Struct({
  application_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'App the subscriptions belong to.' }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema),
  ),
  webhook_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Webhook receiving the subscription events.' }),
  ),
  webhook_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL the webhook delivers events to.' }),
  ),
}).annotate({ identifier: 'GetAccountActivitySubscriptionsResponseData' })

export type GetAccountActivitySubscriptionsResponseData = Schema.Schema.Type<
  typeof GetAccountActivitySubscriptionsResponseDataSchema
>

export const GetAccountActivitySubscriptionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetAccountActivitySubscriptionsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetAccountActivitySubscriptionsResponse' })

export type GetAccountActivitySubscriptionsResponse = Schema.Schema.Type<
  typeof GetAccountActivitySubscriptionsResponseSchema
>

export const GetActivitySubscriptionsResponseDataFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional keyword filter.' }),
    ),
    qualifiers: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'User the subscription is scoped to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['direction', 'keyword', 'qualifiers', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetActivitySubscriptionsResponseDataFilter' })

export type GetActivitySubscriptionsResponseDataFilter = Schema.Schema.Type<
  typeof GetActivitySubscriptionsResponseDataFilterSchema
>

export const GetActivitySubscriptionsResponseDataSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subscription creation time.' }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Activity event type in dot notation.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subscription expiration time.' }),
  ),
  filter: Schema.optionalKey(GetActivitySubscriptionsResponseDataFilterSchema),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the subscription.' }),
  ),
  tag: Schema.optionalKey(Schema.String.annotate({ description: 'Optional caller-defined tag.' })),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subscription last-update time.' }),
  ),
  webhook_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Webhook receiving the subscription events.' }),
  ),
}).annotate({ identifier: 'GetActivitySubscriptionsResponseData' })

export type GetActivitySubscriptionsResponseData = Schema.Schema.Type<
  typeof GetActivitySubscriptionsResponseDataSchema
>

export const GetActivitySubscriptionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetActivitySubscriptionsResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetActivitySubscriptionsResponse' })

export type GetActivitySubscriptionsResponse = Schema.Schema.Type<
  typeof GetActivitySubscriptionsResponseSchema
>

export const GetAmplifyProgramPostsResponseDataSchema = Schema.Struct({
  added_at: Schema.String.annotate({
    description: 'When the post was published into the program (ISO 8601).',
  }),
  post_id: Schema.String.annotate({ description: 'Identifier of the post.' }),
  promotion_ends_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When promotion of the post ends (ISO 8601), when one was set.',
    }),
  ),
}).annotate({ identifier: 'GetAmplifyProgramPostsResponseData' })

export type GetAmplifyProgramPostsResponseData = Schema.Schema.Type<
  typeof GetAmplifyProgramPostsResponseDataSchema
>

export const GetAmplifyProgramPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetAmplifyProgramPostsResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetAmplifyProgramPostsResponse' })

export type GetAmplifyProgramPostsResponse = Schema.Schema.Type<
  typeof GetAmplifyProgramPostsResponseSchema
>

export const GetAmplifyProgramResponseDataSchema = Schema.Struct({
  advertiser_ids: Schema.Array(Schema.String).annotate({
    description: 'Advertiser account ids sponsoring the program.',
  }),
  id: Schema.String.annotate({ description: 'Identifier of the program.' }),
  name: Schema.String.annotate({ description: 'Display name of the program.' }),
  publisher_ids: Schema.Array(Schema.String).annotate({
    description: 'User ids of the publishers enrolled in the program.',
  }),
  state: Schema.Literals(['active', 'inactive', 'deleted']).annotate({
    description: 'Lifecycle state of the program. Only `active` programs accept posts.',
  }),
}).annotate({ identifier: 'GetAmplifyProgramResponseData' })

export type GetAmplifyProgramResponseData = Schema.Schema.Type<
  typeof GetAmplifyProgramResponseDataSchema
>

export const GetAmplifyProgramResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetAmplifyProgramResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetAmplifyProgramResponse' })

export type GetAmplifyProgramResponse = Schema.Schema.Type<typeof GetAmplifyProgramResponseSchema>

export const GetAmplifyProgramsResponseDataSchema = Schema.Struct({
  advertiser_ids: Schema.Array(Schema.String).annotate({
    description: 'Advertiser account ids sponsoring the program.',
  }),
  id: Schema.String.annotate({ description: 'Identifier of the program.' }),
  name: Schema.String.annotate({ description: 'Display name of the program.' }),
  publisher_ids: Schema.Array(Schema.String).annotate({
    description: 'User ids of the publishers enrolled in the program.',
  }),
  state: Schema.Literals(['active', 'inactive', 'deleted']).annotate({
    description: 'Lifecycle state of the program. Only `active` programs accept posts.',
  }),
}).annotate({ identifier: 'GetAmplifyProgramsResponseData' })

export type GetAmplifyProgramsResponseData = Schema.Schema.Type<
  typeof GetAmplifyProgramsResponseDataSchema
>

export const GetAmplifyProgramsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetAmplifyProgramsResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetAmplifyProgramsResponse' })

export type GetAmplifyProgramsResponse = Schema.Schema.Type<typeof GetAmplifyProgramsResponseSchema>

export const GetBotsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      max_bots: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetBotsResponse' })

export type GetBotsResponse = Schema.Schema.Type<typeof GetBotsResponseSchema>

export const GetBroadcastChatResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BroadcastChatMessageSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetBroadcastChatResponse' })

export type GetBroadcastChatResponse = Schema.Schema.Type<typeof GetBroadcastChatResponseSchema>

export const GetBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(BroadcastSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetBroadcastResponse' })

export type GetBroadcastResponse = Schema.Schema.Type<typeof GetBroadcastResponseSchema>

export const GetCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CallSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetCallResponse' })

export type GetCallResponse = Schema.Schema.Type<typeof GetCallResponseSchema>

export const GetChatConversationEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ChatMessageEventSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      conversation_key_events: Schema.optionalKey(Schema.Array(Schema.String)),
      has_more: Schema.optionalKey(Schema.Boolean),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetChatConversationEventsResponse' })

export type GetChatConversationEventsResponse = Schema.Schema.Type<
  typeof GetChatConversationEventsResponseSchema
>

export const GetChatConversationPinnedMessagesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ChatPinnedMessageSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetChatConversationPinnedMessagesResponse' })

export type GetChatConversationPinnedMessagesResponse = Schema.Schema.Type<
  typeof GetChatConversationPinnedMessagesResponseSchema
>

export const GetChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatConversationSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetChatConversationResponse' })

export type GetChatConversationResponse = Schema.Schema.Type<
  typeof GetChatConversationResponseSchema
>

export const GetChatConversationsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ChatConversationSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      has_message_requests: Schema.optionalKey(Schema.Boolean),
      has_more: Schema.optionalKey(Schema.Boolean),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetChatConversationsResponse' })

export type GetChatConversationsResponse = Schema.Schema.Type<
  typeof GetChatConversationsResponseSchema
>

export const GetChatGroupAdminRequestsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
      total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({ identifier: 'GetChatGroupAdminRequestsResponse' })

export type GetChatGroupAdminRequestsResponse = Schema.Schema.Type<
  typeof GetChatGroupAdminRequestsResponseSchema
>

export const GetChatGroupInviteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatGroupInviteSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetChatGroupInviteResponse' })

export type GetChatGroupInviteResponse = Schema.Schema.Type<typeof GetChatGroupInviteResponseSchema>

export const GetChatMessageRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatMessageRequestDetailSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetChatMessageRequestResponse' })

export type GetChatMessageRequestResponse = Schema.Schema.Type<
  typeof GetChatMessageRequestResponseSchema
>

export const GetChatMessageRequestsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ChatMessageRequestSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
      total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({ identifier: 'GetChatMessageRequestsResponse' })

export type GetChatMessageRequestsResponse = Schema.Schema.Type<
  typeof GetChatMessageRequestsResponseSchema
>

export const GetChatModeratorsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetChatModeratorsResponse' })

export type GetChatModeratorsResponse = Schema.Schema.Type<typeof GetChatModeratorsResponseSchema>

export const GetChatMutedUsersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BroadcastChatMuteSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetChatMutedUsersResponse' })

export type GetChatMutedUsersResponse = Schema.Schema.Type<typeof GetChatMutedUsersResponseSchema>

export const GetChatSettingsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ChatSettingsSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetChatSettingsResponse' })

export type GetChatSettingsResponse = Schema.Schema.Type<typeof GetChatSettingsResponseSchema>

export const GetCommunitiesByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CommunitySchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetCommunitiesByIdResponse' })

export type GetCommunitiesByIdResponse = Schema.Schema.Type<typeof GetCommunitiesByIdResponseSchema>

export const GetComplianceJobsByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetComplianceJobsByIdResponse' })

export type GetComplianceJobsByIdResponse = Schema.Schema.Type<
  typeof GetComplianceJobsByIdResponseSchema
>

export const GetComplianceJobsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ComplianceJobSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetComplianceJobsResponse' })

export type GetComplianceJobsResponse = Schema.Schema.Type<typeof GetComplianceJobsResponseSchema>

export const GetConnectionHistoryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ConnectionSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetConnectionHistoryResponse' })

export type GetConnectionHistoryResponse = Schema.Schema.Type<
  typeof GetConnectionHistoryResponseSchema
>

export const GetDeveloperAccountResponseDataSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: 'Unique identifier of the developer account.',
  }),
  created_at: Schema.String.annotate({ description: 'Creation time of the account (ISO 8601).' }),
  name: Schema.String.annotate({ description: 'Display name of the developer account.' }),
}).annotate({ identifier: 'GetDeveloperAccountResponseData' })

export type GetDeveloperAccountResponseData = Schema.Schema.Type<
  typeof GetDeveloperAccountResponseDataSchema
>

export const GetDeveloperAccountResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetDeveloperAccountResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetDeveloperAccountResponse' })

export type GetDeveloperAccountResponse = Schema.Schema.Type<
  typeof GetDeveloperAccountResponseSchema
>

export const GetDirectMessagesEventsByConversationIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetDirectMessagesEventsByConversationIdResponse' })

export type GetDirectMessagesEventsByConversationIdResponse = Schema.Schema.Type<
  typeof GetDirectMessagesEventsByConversationIdResponseSchema
>

export const GetDirectMessagesEventsByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DmEventSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetDirectMessagesEventsByIdResponse' })

export type GetDirectMessagesEventsByIdResponse = Schema.Schema.Type<
  typeof GetDirectMessagesEventsByIdResponseSchema
>

export const GetDirectMessagesEventsByParticipantIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetDirectMessagesEventsByParticipantIdResponse' })

export type GetDirectMessagesEventsByParticipantIdResponse = Schema.Schema.Type<
  typeof GetDirectMessagesEventsByParticipantIdResponseSchema
>

export const GetDirectMessagesEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetDirectMessagesEventsResponse' })

export type GetDirectMessagesEventsResponse = Schema.Schema.Type<
  typeof GetDirectMessagesEventsResponseSchema
>

export const ListFollowerCountSchema = Schema.Union([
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
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({ description: 'The number of users who follow this List.' })
  .annotate({ identifier: 'ListFollowerCount' })

export type ListFollowerCount = Schema.Schema.Type<typeof ListFollowerCountSchema>

export const ListMemberCountSchema = Schema.Union([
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
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({ description: 'The number of members in this List.' })
  .annotate({ identifier: 'ListMemberCount' })

export type ListMemberCount = Schema.Schema.Type<typeof ListMemberCountSchema>

export const ListSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  follower_count: Schema.optionalKey(ListFollowerCountSchema),
  id: Schema.optionalKey(Schema.String),
  member_count: Schema.optionalKey(ListMemberCountSchema),
  name: Schema.optionalKey(Schema.String),
  owner_id: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'List' })

export type List = Schema.Schema.Type<typeof ListSchema>

export const GetListsByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ListSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetListsByIdResponse' })

export type GetListsByIdResponse = Schema.Schema.Type<typeof GetListsByIdResponseSchema>

export const GetListsFollowersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetListsFollowersResponse' })

export type GetListsFollowersResponse = Schema.Schema.Type<typeof GetListsFollowersResponseSchema>

export const GetListsMembersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetListsMembersResponse' })

export type GetListsMembersResponse = Schema.Schema.Type<typeof GetListsMembersResponseSchema>

export const GetListsPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetListsPostsResponse' })

export type GetListsPostsResponse = Schema.Schema.Type<typeof GetListsPostsResponseSchema>

export const MediaAnalyticsTimestampedMetricsSchema = Schema.Array(
  Schema.Struct({
    metrics: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          cta_url_clicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          cta_watch_clicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          play_from_tap: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          playback25: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          playback50: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          playback75: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          playback_complete: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          playback_start: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          video_views: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
          watch_time_ms: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.String,
              ]),
            ).annotate({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            }),
          ),
        }),
      ).annotate({
        description:
          'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Start of the metrics bucket, as an ISO 8601 date-time.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Time-bucketed video metrics for the media, one entry per granularity bucket.',
  })
  .annotate({ identifier: 'MediaAnalyticsTimestampedMetrics' })

export type MediaAnalyticsTimestampedMetrics = Schema.Schema.Type<
  typeof MediaAnalyticsTimestampedMetricsSchema
>

export const MediaAnalyticsSchema = Schema.Struct({
  cta_url_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cta_watch_clicks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  media_key: Schema.optionalKey(Schema.String),
  play_from_tap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playback25: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playback50: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playback75: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playback_complete: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  playback_start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timestamp: Schema.optionalKey(Schema.String),
  timestamped_metrics: Schema.optionalKey(MediaAnalyticsTimestampedMetricsSchema),
  video_views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  watch_time_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'MediaAnalytics' })

export type MediaAnalytics = Schema.Schema.Type<typeof MediaAnalyticsSchema>

export const GetMediaAnalyticsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MediaAnalyticsSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetMediaAnalyticsResponse' })

export type GetMediaAnalyticsResponse = Schema.Schema.Type<typeof GetMediaAnalyticsResponseSchema>

export const GetMediaByMediaKeyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MediaSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetMediaByMediaKeyResponse' })

export type GetMediaByMediaKeyResponse = Schema.Schema.Type<typeof GetMediaByMediaKeyResponseSchema>

export const GetMediaByMediaKeysResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MediaSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetMediaByMediaKeysResponse' })

export type GetMediaByMediaKeysResponse = Schema.Schema.Type<
  typeof GetMediaByMediaKeysResponseSchema
>

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema =
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.String.annotate({
        description: 'Human readable name, localized to `lang` when a translation exists.',
      }),
      id: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['description', 'id'].includes(key)),
      ),
    )
    .annotate({ identifier: 'GetMediaLibraryCategoriesResponseDataAdvertiserCategories' })

export type GetMediaLibraryCategoriesResponseDataAdvertiserCategories = Schema.Schema.Type<
  typeof GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description: 'Human readable name, localized to `lang` when a translation exists.',
    }),
    id: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetMediaLibraryCategoriesResponseDataVideoCategories' })

export type GetMediaLibraryCategoriesResponseDataVideoCategories = Schema.Schema.Type<
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataSchema = Schema.Struct({
  advertiser_categories: Schema.Array(
    GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema,
  ).annotate({ description: 'Advertiser categories that can be blocked.' }),
  video_categories: Schema.Array(
    GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema,
  ).annotate({ description: 'Video categories a library item can be assigned.' }),
}).annotate({ identifier: 'GetMediaLibraryCategoriesResponseData' })

export type GetMediaLibraryCategoriesResponseData = Schema.Schema.Type<
  typeof GetMediaLibraryCategoriesResponseDataSchema
>

export const GetMediaLibraryCategoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetMediaLibraryCategoriesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetMediaLibraryCategoriesResponse' })

export type GetMediaLibraryCategoriesResponse = Schema.Schema.Type<
  typeof GetMediaLibraryCategoriesResponseSchema
>

export const GetMediaUploadStatusResponseDataImageSchema = Schema.StructWithRest(
  Schema.Struct({
    h: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Height in pixels.' }),
    ),
    image_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the uploaded image.' }),
    ),
    w: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['h', 'image_type', 'w'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetMediaUploadStatusResponseDataImage' })

export type GetMediaUploadStatusResponseDataImage = Schema.Schema.Type<
  typeof GetMediaUploadStatusResponseDataImageSchema
>

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    check_after_secs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Processing completion percentage.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Processing state (pending, in_progress, failed, succeeded).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['check_after_secs', 'progress_percent', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetMediaUploadStatusResponseDataProcessingInfo' })

export type GetMediaUploadStatusResponseDataProcessingInfo = Schema.Schema.Type<
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema
>

export const GetMediaUploadStatusResponseDataVideoSchema = Schema.StructWithRest(
  Schema.Struct({
    video_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the processed video.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['video_type'].includes(key))),
  )
  .annotate({ identifier: 'GetMediaUploadStatusResponseDataVideo' })

export type GetMediaUploadStatusResponseDataVideo = Schema.Schema.Type<
  typeof GetMediaUploadStatusResponseDataVideoSchema
>

export const GetMediaUploadStatusResponseDataSchema = Schema.Struct({
  expires_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of the media.' }),
  image: Schema.optionalKey(GetMediaUploadStatusResponseDataImageSchema),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The media key for the uploaded media.' }),
  ),
  processing_info: Schema.optionalKey(GetMediaUploadStatusResponseDataProcessingInfoSchema),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total size of the media in bytes.',
    }),
  ),
  video: Schema.optionalKey(GetMediaUploadStatusResponseDataVideoSchema),
}).annotate({ identifier: 'GetMediaUploadStatusResponseData' })

export type GetMediaUploadStatusResponseData = Schema.Schema.Type<
  typeof GetMediaUploadStatusResponseDataSchema
>

export const GetMediaUploadStatusResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetMediaUploadStatusResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetMediaUploadStatusResponse' })

export type GetMediaUploadStatusResponse = Schema.Schema.Type<
  typeof GetMediaUploadStatusResponseSchema
>

export const NewsClusterPostsResultsSchema = Schema.Array(
  Schema.Struct({
    post_id: Schema.String.annotate({ description: 'Unique identifier of the Post.' }),
  }).annotate({ description: "A Post belonging to this news story's cluster." }),
).annotate({ identifier: 'NewsClusterPostsResults' })

export type NewsClusterPostsResults = Schema.Schema.Type<typeof NewsClusterPostsResultsSchema>

export const NewsSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  cluster_posts_results: Schema.optionalKey(NewsClusterPostsResultsSchema),
  contexts: Schema.optionalKey(Schema.Struct({})),
  disclaimer: Schema.optionalKey(Schema.String),
  hook: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  keywords: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'News' })

export type News = Schema.Schema.Type<typeof NewsSchema>

export const GetNewsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(NewsSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetNewsResponse' })

export type GetNewsResponse = Schema.Schema.Type<typeof GetNewsResponseSchema>

export const GetPostDraftsResponseDataMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    media_ids: Schema.Array(Schema.String).annotate({
      description: 'Media IDs attached to the Post, in order.',
    }),
    tagged_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'IDs of the users tagged in any of the media.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['media_ids', 'tagged_user_ids'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetPostDraftsResponseDataMedia' })

export type GetPostDraftsResponseDataMedia = Schema.Schema.Type<
  typeof GetPostDraftsResponseDataMediaSchema
>

export const GetPostDraftsResponseDataReplySchema = Schema.StructWithRest(
  Schema.Struct({
    exclude_reply_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'IDs of the users the reply does not mention.',
      }),
    ),
    in_reply_to_tweet_id: Schema.String.annotate({
      description: 'The ID of the Post the draft replies to.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['exclude_reply_user_ids', 'in_reply_to_tweet_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetPostDraftsResponseDataReply' })

export type GetPostDraftsResponseDataReply = Schema.Schema.Type<
  typeof GetPostDraftsResponseDataReplySchema
>

export const GetPostDraftsResponseDataThreadMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    media_ids: Schema.Array(Schema.String).annotate({
      description: 'Media IDs attached to the Post, in order.',
    }),
    tagged_user_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'IDs of the users tagged in any of the media.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['media_ids', 'tagged_user_ids'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetPostDraftsResponseDataThreadMedia' })

export type GetPostDraftsResponseDataThreadMedia = Schema.Schema.Type<
  typeof GetPostDraftsResponseDataThreadMediaSchema
>

export const GetPostDraftsResponseDataThreadSchema = Schema.StructWithRest(
  Schema.Struct({
    media: Schema.optionalKey(
      GetPostDraftsResponseDataThreadMediaSchema.annotate({
        description: 'Media attached to the Post.',
      }),
    ),
    quote_tweet_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the Post this Post quotes.' }),
    ),
    text: Schema.String.annotate({
      description: 'The text of the Post. Empty when it only has media.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['media', 'quote_tweet_id', 'text'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetPostDraftsResponseDataThread' })

export type GetPostDraftsResponseDataThread = Schema.Schema.Type<
  typeof GetPostDraftsResponseDataThreadSchema
>

export const GetPostDraftsResponseDataSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the draft was saved (RFC 3339).' }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'Unique identifier of the draft.',
  }),
  made_with_ai: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the draft discloses AI-generated media.' }),
  ),
  media: Schema.optionalKey(
    GetPostDraftsResponseDataMediaSchema.annotate({ description: 'Media attached to the Post.' }),
  ),
  paid_partnership: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the draft discloses a paid partnership.' }),
  ),
  quote_tweet_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Post this Post quotes.' }),
  ),
  reply: Schema.optionalKey(
    GetPostDraftsResponseDataReplySchema.annotate({
      description: 'Present when the draft is a reply.',
    }),
  ),
  text: Schema.String.annotate({
    description: 'The text of the draft. Empty for a draft that only has media.',
  }),
  thread: Schema.optionalKey(
    Schema.Array(GetPostDraftsResponseDataThreadSchema).annotate({
      description:
        'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
    }),
  ),
  unsupported_content: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'text_formatting',
        'inline_media',
        'media_tags',
        'possibly_sensitive',
        'attachment',
        'cashtag_attachment',
      ]),
    ).annotate({
      description:
        'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the draft last changed (RFC 3339).' }),
  ),
}).annotate({ identifier: 'GetPostDraftsResponseData' })

export type GetPostDraftsResponseData = Schema.Schema.Type<typeof GetPostDraftsResponseDataSchema>

export const GetPostDraftsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetPostDraftsResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostDraftsResponse' })

export type GetPostDraftsResponse = Schema.Schema.Type<typeof GetPostDraftsResponseSchema>

export const GetPostsAnalyticsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AnalyticsSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetPostsAnalyticsResponse' })

export type GetPostsAnalyticsResponse = Schema.Schema.Type<typeof GetPostsAnalyticsResponseSchema>

export const GetPostsByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetPostsByIdResponse' })

export type GetPostsByIdResponse = Schema.Schema.Type<typeof GetPostsByIdResponseSchema>

export const GetPostsByIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsByIdsResponse' })

export type GetPostsByIdsResponse = Schema.Schema.Type<typeof GetPostsByIdsResponseSchema>

export const GetPostsCountsAllResponseDataSchema = Schema.Struct({
  end: Schema.String.annotate({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of Posts in the bucket.',
  }),
  start: Schema.String.annotate({
    description: 'Start of the count bucket (inclusive), RFC 3339.',
  }),
}).annotate({ identifier: 'GetPostsCountsAllResponseData' })

export type GetPostsCountsAllResponseData = Schema.Schema.Type<
  typeof GetPostsCountsAllResponseDataSchema
>

export const GetPostsCountsAllResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetPostsCountsAllResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      total_post_count: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsCountsAllResponse' })

export type GetPostsCountsAllResponse = Schema.Schema.Type<typeof GetPostsCountsAllResponseSchema>

export const GetPostsCountsRecentResponseDataSchema = Schema.Struct({
  end: Schema.String.annotate({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of Posts in the bucket.',
  }),
  start: Schema.String.annotate({
    description: 'Start of the count bucket (inclusive), RFC 3339.',
  }),
}).annotate({ identifier: 'GetPostsCountsRecentResponseData' })

export type GetPostsCountsRecentResponseData = Schema.Schema.Type<
  typeof GetPostsCountsRecentResponseDataSchema
>

export const GetPostsCountsRecentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetPostsCountsRecentResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      total_post_count: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsCountsRecentResponse' })

export type GetPostsCountsRecentResponse = Schema.Schema.Type<
  typeof GetPostsCountsRecentResponseSchema
>

export const GetPostsLikingUsersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsLikingUsersResponse' })

export type GetPostsLikingUsersResponse = Schema.Schema.Type<
  typeof GetPostsLikingUsersResponseSchema
>

export const GetPostsQuotedPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsQuotedPostsResponse' })

export type GetPostsQuotedPostsResponse = Schema.Schema.Type<
  typeof GetPostsQuotedPostsResponseSchema
>

export const GetPostsRepostedByResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsRepostedByResponse' })

export type GetPostsRepostedByResponse = Schema.Schema.Type<typeof GetPostsRepostedByResponseSchema>

export const GetPostsRepostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetPostsRepostsResponse' })

export type GetPostsRepostsResponse = Schema.Schema.Type<typeof GetPostsRepostsResponseSchema>

export const GetRegionResponseSchema = Schema.Struct({
  region: Schema.Literals(['us-east-1', 'us-west-2']).annotate({
    description: 'Ingest region. Pass it as `region` when creating a stream source.',
  }),
}).annotate({ identifier: 'GetRegionResponse' })

export type GetRegionResponse = Schema.Schema.Type<typeof GetRegionResponseSchema>

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = Schema.StructWithRest(
  Schema.Struct({
    client_app_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of rules configured for the client application.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['client_app_id', 'rule_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetRuleCountsResponseDataAllProjectClientApps' })

export type GetRuleCountsResponseDataAllProjectClientApps = Schema.Schema.Type<
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema
>

export const GetRuleCountsResponseDataClientAppRulesCountSchema = Schema.StructWithRest(
  Schema.Struct({
    client_app_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of rules configured for the client application.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['client_app_id', 'rule_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetRuleCountsResponseDataClientAppRulesCount' })

export type GetRuleCountsResponseDataClientAppRulesCount = Schema.Schema.Type<
  typeof GetRuleCountsResponseDataClientAppRulesCountSchema
>

export const GetRuleCountsResponseDataSchema = Schema.Struct({
  all_project_client_apps: Schema.optionalKey(
    Schema.Array(GetRuleCountsResponseDataAllProjectClientAppsSchema).annotate({
      description: 'Per-client-app rule counts across the project.',
    }),
  ),
  cap_per_client_app: Schema.String.annotate({
    description: 'Maximum number of rules allowed per client application.',
  }),
  cap_per_project: Schema.String.annotate({
    description: 'Maximum number of rules allowed across the project.',
  }),
  client_app_rules_count: GetRuleCountsResponseDataClientAppRulesCountSchema.annotate({
    description: "The calling client application's own rule count.",
  }),
  project_rules_count: Schema.String.annotate({
    description: 'Number of rules across every client application in the project.',
  }),
}).annotate({ identifier: 'GetRuleCountsResponseData' })

export type GetRuleCountsResponseData = Schema.Schema.Type<typeof GetRuleCountsResponseDataSchema>

export const GetRuleCountsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetRuleCountsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetRuleCountsResponse' })

export type GetRuleCountsResponse = Schema.Schema.Type<typeof GetRuleCountsResponseSchema>

export const GetRulesResponseDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of the rule.' })),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional caller-defined label for the rule.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: "The rule's filter expression." }),
  ),
}).annotate({ identifier: 'GetRulesResponseData' })

export type GetRulesResponseData = Schema.Schema.Type<typeof GetRulesResponseDataSchema>

export const GetRulesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetRulesResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetRulesResponse' })

export type GetRulesResponse = Schema.Schema.Type<typeof GetRulesResponseSchema>

export const GetScheduledBroadcastResponseDataSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether replay is enabled.' }),
  ),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
    }),
  ),
  chat_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional description.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Optional locale.' })),
  manual_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric scheduler id. Required in the update request body.',
    }),
  ),
  scheduled_end_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  scheduled_start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  thumbnail_media_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional pre-live slate media id.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title / status text.' }),
  ),
}).annotate({ identifier: 'GetScheduledBroadcastResponseData' })

export type GetScheduledBroadcastResponseData = Schema.Schema.Type<
  typeof GetScheduledBroadcastResponseDataSchema
>

export const GetScheduledBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetScheduledBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetScheduledBroadcastResponse' })

export type GetScheduledBroadcastResponse = Schema.Schema.Type<
  typeof GetScheduledBroadcastResponseSchema
>

export const ScheduledCallInviteesSchema = Schema.Array(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'X user id of the invitee.' }),
    response: Schema.String.annotate({
      description: 'accepted, declined, tentative, or none for no answer yet.',
    }),
  }).annotate({ description: 'Someone invited to a scheduled call, other than the organizer.' }),
)
  .annotate({
    description: 'Everyone invited, except the organizer. Not set for linked calendars.',
  })
  .annotate({ identifier: 'ScheduledCallInvitees' })

export type ScheduledCallInvitees = Schema.Schema.Type<typeof ScheduledCallInviteesSchema>

export const ScheduledCallSchema = Schema.Struct({
  calendar: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
    }),
  ),
  call_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The X call people join; also its join secret.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'What the call is about.' }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'End of this occurrence (RFC 3339).' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
    }),
  ),
  invitees: Schema.optionalKey(ScheduledCallInviteesSchema),
  join_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link people open to join the call on X.' }),
  ),
  occurrence_start_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
    }),
  ),
  organizer_id: Schema.optionalKey(
    Schema.String.annotate({ description: "X user id of the call's organizer." }),
  ),
  recurrence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start of this occurrence (RFC 3339).' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'scheduled, or cancelled for a cancelled occurrence.' }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'IANA time zone the recurrence follows.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the call.' })),
}).annotate({ identifier: 'ScheduledCall' })

export type ScheduledCall = Schema.Schema.Type<typeof ScheduledCallSchema>

export const GetScheduledCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ScheduledCallSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetScheduledCallResponse' })

export type GetScheduledCallResponse = Schema.Schema.Type<typeof GetScheduledCallResponseSchema>

export const GetSourceResponseDataSchema = Schema.Struct({
  created_at_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an encoder is currently sending video to the source.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'Ingest URL.' })),
  rtmps_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
}).annotate({ identifier: 'GetSourceResponseData' })

export type GetSourceResponseData = Schema.Schema.Type<typeof GetSourceResponseDataSchema>

export const GetSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetSourceResponse' })

export type GetSourceResponse = Schema.Schema.Type<typeof GetSourceResponseSchema>

export const GetSourceStreamKeyResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Source id.' }),
  stream_key: Schema.String.annotate({
    description: 'Stream key. A credential: anyone with it can stream to the source.',
  }),
}).annotate({ identifier: 'GetSourceStreamKeyResponseData' })

export type GetSourceStreamKeyResponseData = Schema.Schema.Type<
  typeof GetSourceStreamKeyResponseDataSchema
>

export const GetSourceStreamKeyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetSourceStreamKeyResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetSourceStreamKeyResponse' })

export type GetSourceStreamKeyResponse = Schema.Schema.Type<typeof GetSourceStreamKeyResponseSchema>

export const GetSpacesBuyersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetSpacesBuyersResponse' })

export type GetSpacesBuyersResponse = Schema.Schema.Type<typeof GetSpacesBuyersResponseSchema>

export const SpaceHostIdsSchema = Schema.Array(Schema.String)
  .annotate({ description: 'A list of unique identifiers of the Users who host this Space.' })
  .annotate({ identifier: 'SpaceHostIds' })

export type SpaceHostIds = Schema.Schema.Type<typeof SpaceHostIdsSchema>

export const SpaceInvitedUserIdsSchema = Schema.Array(Schema.String)
  .annotate({ description: 'A list of unique identifiers of the Users invited to this Space.' })
  .annotate({ identifier: 'SpaceInvitedUserIds' })

export type SpaceInvitedUserIds = Schema.Schema.Type<typeof SpaceInvitedUserIdsSchema>

export const SpaceSpeakerIdsSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'A list of unique identifiers of the Users who are speakers in this Space.',
  })
  .annotate({ identifier: 'SpaceSpeakerIds' })

export type SpaceSpeakerIds = Schema.Schema.Type<typeof SpaceSpeakerIdsSchema>

export const SpaceTopicIdsSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'A list of unique identifiers of the Topics associated with this Space.',
  })
  .annotate({ identifier: 'SpaceTopicIds' })

export type SpaceTopicIds = Schema.Schema.Type<typeof SpaceTopicIdsSchema>

export const SpaceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator_id: Schema.optionalKey(Schema.String),
  ended_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  host_ids: Schema.optionalKey(SpaceHostIdsSchema),
  id: Schema.optionalKey(Schema.String),
  invited_user_ids: Schema.optionalKey(SpaceInvitedUserIdsSchema),
  is_ticketed: Schema.optionalKey(Schema.Boolean),
  lang: Schema.optionalKey(Schema.String),
  participant_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  scheduled_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  speaker_ids: Schema.optionalKey(SpaceSpeakerIdsSchema),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  state: Schema.optionalKey(Schema.String),
  subscriber_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  topic_ids: Schema.optionalKey(SpaceTopicIdsSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Space' })

export type Space = Schema.Schema.Type<typeof SpaceSchema>

export const GetSpacesByCreatorIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetSpacesByCreatorIdsResponse' })

export type GetSpacesByCreatorIdsResponse = Schema.Schema.Type<
  typeof GetSpacesByCreatorIdsResponseSchema
>

export const GetSpacesByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SpaceSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetSpacesByIdResponse' })

export type GetSpacesByIdResponse = Schema.Schema.Type<typeof GetSpacesByIdResponseSchema>

export const GetSpacesByIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetSpacesByIdsResponse' })

export type GetSpacesByIdsResponse = Schema.Schema.Type<typeof GetSpacesByIdsResponseSchema>

export const GetSpacesPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetSpacesPostsResponse' })

export type GetSpacesPostsResponse = Schema.Schema.Type<typeof GetSpacesPostsResponseSchema>

export const TrendSchema = Schema.Struct({
  trend_name: Schema.optionalKey(Schema.String),
  tweet_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Trend' })

export type Trend = Schema.Schema.Type<typeof TrendSchema>

export const GetTrendsByWoeidResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TrendSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(Schema.Struct({ location: Schema.optionalKey(Schema.Struct({})) })),
}).annotate({ identifier: 'GetTrendsByWoeidResponse' })

export type GetTrendsByWoeidResponse = Schema.Schema.Type<typeof GetTrendsByWoeidResponseSchema>

export const TrendLocationSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The location's name." })),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
    }),
  ),
  place_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
    }),
  ),
  woeid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`.",
    }),
  ),
}).annotate({ identifier: 'TrendLocation' })

export type TrendLocation = Schema.Schema.Type<typeof TrendLocationSchema>

export const GetTrendsLocationsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TrendLocationSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetTrendsLocationsResponse' })

export type GetTrendsLocationsResponse = Schema.Schema.Type<typeof GetTrendsLocationsResponseSchema>

export const PersonalizedTrendSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  post_count: Schema.optionalKey(Schema.String),
  trend_name: Schema.optionalKey(Schema.String),
  trending_since: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PersonalizedTrend' })

export type PersonalizedTrend = Schema.Schema.Type<typeof PersonalizedTrendSchema>

export const GetTrendsPersonalizedTrendsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PersonalizedTrendSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetTrendsPersonalizedTrendsResponse' })

export type GetTrendsPersonalizedTrendsResponse = Schema.Schema.Type<
  typeof GetTrendsPersonalizedTrendsResponseSchema
>

export const GetUsageCreditsResponseDataFreeGrantsSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.annotate({ description: 'USD remaining in this free grant.' }),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['amount', 'expires_at'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetUsageCreditsResponseDataFreeGrants' })

export type GetUsageCreditsResponseDataFreeGrants = Schema.Schema.Type<
  typeof GetUsageCreditsResponseDataFreeGrantsSchema
>

export const GetUsageCreditsResponseDataSchema = Schema.Struct({
  free_balance: Schema.Number.annotate({
    description: 'USD remaining across unexpired free grants.',
  }),
  free_grants: Schema.Array(GetUsageCreditsResponseDataFreeGrantsSchema).annotate({
    description: 'Unexpired free grants, soonest expiry first.',
  }),
  prepaid_balance: Schema.Number.annotate({
    description:
      'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
  }),
  total_balance: Schema.Number.annotate({
    description:
      'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
  }),
}).annotate({ identifier: 'GetUsageCreditsResponseData' })

export type GetUsageCreditsResponseData = Schema.Schema.Type<
  typeof GetUsageCreditsResponseDataSchema
>

export const GetUsageCreditsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetUsageCreditsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsageCreditsResponse' })

export type GetUsageCreditsResponse = Schema.Schema.Type<typeof GetUsageCreditsResponseSchema>

export const UsageDailyClientAppUsageSchema = Schema.Array(
  Schema.Struct({
    client_app_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier of the client app.',
      }),
    ),
    usage: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          date: Schema.String.annotate({
            description: 'The day of the usage entry, as an ISO 8601 date-time.',
          }),
          usage: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of Posts used on this day.',
            }),
          ),
        }).annotate({ description: "A single day's usage entry." }),
      ).annotate({ description: 'Daily usage entries for this client app.' }),
    ),
    usage_result_count: Schema.Union([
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
      .annotate({ description: 'Number of daily usage entries returned for this client app.' }),
  }).annotate({ description: 'Per-client-app daily Post usage entry.' }),
)
  .annotate({ description: "Per-client-app daily Post usage for the caller's project." })
  .annotate({ identifier: 'UsageDailyClientAppUsage' })

export type UsageDailyClientAppUsage = Schema.Schema.Type<typeof UsageDailyClientAppUsageSchema>

export const UsageDailyProjectUsageSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Unique identifier of the project.' }),
  ),
  usage: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          date: Schema.String.annotate({
            description: 'The day of the usage entry, as an ISO 8601 date-time.',
          }),
          usage: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of Posts used on this day.',
            }),
          ),
        }).annotate({ description: "A single day's usage entry." }),
      ),
    ).annotate({ description: 'Daily usage entries for the project.' }),
  ),
})
  .annotate({ description: "Project-level daily Post usage for the caller's project." })
  .annotate({ identifier: 'UsageDailyProjectUsage' })

export type UsageDailyProjectUsage = Schema.Schema.Type<typeof UsageDailyProjectUsageSchema>

export const UsageSchema = Schema.Struct({
  cap_reset_day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  daily_client_app_usage: Schema.optionalKey(UsageDailyClientAppUsageSchema),
  daily_project_usage: Schema.optionalKey(UsageDailyProjectUsageSchema),
  project_cap: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(Schema.String),
  project_usage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Usage' })

export type Usage = Schema.Schema.Type<typeof UsageSchema>

export const GetUsageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UsageSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsageResponse' })

export type GetUsageResponse = Schema.Schema.Type<typeof GetUsageResponseSchema>

export const GetUserBroadcastResponseDataBroadcastSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast id.' })),
    chat_option: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'End time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video height in pixels.' }),
    ),
    id: Schema.String.annotate({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Thumbnail URL.' })),
    image_url_medium: Schema.optionalKey(
      Schema.String.annotate({ description: 'Medium thumbnail URL.' }),
    ),
    image_url_small: Schema.optionalKey(
      Schema.String.annotate({ description: 'Small thumbnail URL.' }),
    ),
    is_high_latency: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
    media_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Numeric media id from `media_key`.' }),
    ),
    media_key: Schema.optionalKey(
      Schema.String.annotate({ description: "Media key of the broadcast's video." }),
    ),
    scheduled_end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
    total_watched: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total viewers (decimal string).' }),
    ),
    total_watching: Schema.optionalKey(
      Schema.String.annotate({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Schema.optionalKey(
      Schema.String.annotate({ description: "Owner's user id." }),
    ),
    updated_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'broadcast_id',
          'chat_option',
          'created_at_ms',
          'end_ms',
          'height',
          'id',
          'image_url',
          'image_url_medium',
          'image_url_small',
          'is_high_latency',
          'language',
          'media_id',
          'media_key',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'start_ms',
          'state',
          'status',
          'total_watched',
          'total_watching',
          'tweet_id',
          'twitter_user_id',
          'updated_at_ms',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetUserBroadcastResponseDataBroadcast' })

export type GetUserBroadcastResponseDataBroadcast = Schema.Schema.Type<
  typeof GetUserBroadcastResponseDataBroadcastSchema
>

export const GetUserBroadcastResponseDataSchema = Schema.Struct({
  broadcast: GetUserBroadcastResponseDataBroadcastSchema,
}).annotate({ identifier: 'GetUserBroadcastResponseData' })

export type GetUserBroadcastResponseData = Schema.Schema.Type<
  typeof GetUserBroadcastResponseDataSchema
>

export const GetUserBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetUserBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUserBroadcastResponse' })

export type GetUserBroadcastResponse = Schema.Schema.Type<typeof GetUserBroadcastResponseSchema>

export const GetUserSourceResponseDataSourceCreationOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetUserSourceResponseDataSourceCreationOrigin' })

export type GetUserSourceResponseDataSourceCreationOrigin = Schema.Schema.Type<
  typeof GetUserSourceResponseDataSourceCreationOriginSchema
>

export const GetUserSourceResponseDataSourceVideoServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetUserSourceResponseDataSourceVideoService' })

export type GetUserSourceResponseDataSourceVideoService = Schema.Schema.Type<
  typeof GetUserSourceResponseDataSourceVideoServiceSchema
>

export const GetUserSourceResponseDataSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    creation_origin: Schema.optionalKey(
      GetUserSourceResponseDataSourceCreationOriginSchema.annotate({
        description:
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
      }),
    ),
    creation_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Creation time, ms since Unix epoch.',
      }),
    ),
    id: Schema.String.annotate({ description: 'Source id; also the RTMP stream key.' }),
    is360: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the source streams 360° video.' }),
    ),
    is_stream_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether an encoder is currently sending video to the source.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
    owner_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stream key; equal to `id`.' }),
    ),
    rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'RTMP ingest URL.' })),
    rtmps_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'RTMPS ingest URL (port 443).' }),
    ),
    video_service: Schema.optionalKey(
      GetUserSourceResponseDataSourceVideoServiceSchema.annotate({
        description:
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'creation_origin',
          'creation_time',
          'id',
          'is360',
          'is_stream_active',
          'name',
          'owner_id',
          'rtmp_region',
          'rtmp_stream_key',
          'rtmp_url',
          'rtmps_url',
          'video_service',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetUserSourceResponseDataSource' })

export type GetUserSourceResponseDataSource = Schema.Schema.Type<
  typeof GetUserSourceResponseDataSourceSchema
>

export const GetUserSourceResponseDataSchema = Schema.Struct({
  source: GetUserSourceResponseDataSourceSchema,
}).annotate({ identifier: 'GetUserSourceResponseData' })

export type GetUserSourceResponseData = Schema.Schema.Type<typeof GetUserSourceResponseDataSchema>

export const GetUserSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GetUserSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUserSourceResponse' })

export type GetUserSourceResponse = Schema.Schema.Type<typeof GetUserSourceResponseSchema>

export const GetUsersAffiliatesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersAffiliatesResponse' })

export type GetUsersAffiliatesResponse = Schema.Schema.Type<typeof GetUsersAffiliatesResponseSchema>

export const GetUsersBlockingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersBlockingResponse' })

export type GetUsersBlockingResponse = Schema.Schema.Type<typeof GetUsersBlockingResponseSchema>

export const GetUsersBookmarkFoldersResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier of the bookmark folder.' }),
  name: Schema.String.annotate({ description: 'Display name of the bookmark folder.' }),
}).annotate({ identifier: 'GetUsersBookmarkFoldersResponseData' })

export type GetUsersBookmarkFoldersResponseData = Schema.Schema.Type<
  typeof GetUsersBookmarkFoldersResponseDataSchema
>

export const GetUsersBookmarkFoldersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetUsersBookmarkFoldersResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsersBookmarkFoldersResponse' })

export type GetUsersBookmarkFoldersResponse = Schema.Schema.Type<
  typeof GetUsersBookmarkFoldersResponseSchema
>

export const GetUsersBookmarksByFolderIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: PostIdSchema })).annotate({
      description: 'The Posts in this bookmark folder, by ID.',
    }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsersBookmarksByFolderIdResponse' })

export type GetUsersBookmarksByFolderIdResponse = Schema.Schema.Type<
  typeof GetUsersBookmarksByFolderIdResponseSchema
>

export const GetUsersBookmarksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersBookmarksResponse' })

export type GetUsersBookmarksResponse = Schema.Schema.Type<typeof GetUsersBookmarksResponseSchema>

export const GetUsersByIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetUsersByIdResponse' })

export type GetUsersByIdResponse = Schema.Schema.Type<typeof GetUsersByIdResponseSchema>

export const GetUsersByIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetUsersByIdsResponse' })

export type GetUsersByIdsResponse = Schema.Schema.Type<typeof GetUsersByIdsResponseSchema>

export const GetUsersByUsernameResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetUsersByUsernameResponse' })

export type GetUsersByUsernameResponse = Schema.Schema.Type<typeof GetUsersByUsernameResponseSchema>

export const GetUsersByUsernamesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetUsersByUsernamesResponse' })

export type GetUsersByUsernamesResponse = Schema.Schema.Type<
  typeof GetUsersByUsernamesResponseSchema
>

export const GetUsersFollowedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersFollowedListsResponse' })

export type GetUsersFollowedListsResponse = Schema.Schema.Type<
  typeof GetUsersFollowedListsResponseSchema
>

export const GetUsersFollowersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersFollowersResponse' })

export type GetUsersFollowersResponse = Schema.Schema.Type<typeof GetUsersFollowersResponseSchema>

export const GetUsersFollowingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersFollowingResponse' })

export type GetUsersFollowingResponse = Schema.Schema.Type<typeof GetUsersFollowingResponseSchema>

export const GetUsersLikedPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersLikedPostsResponse' })

export type GetUsersLikedPostsResponse = Schema.Schema.Type<typeof GetUsersLikedPostsResponseSchema>

export const GetUsersListMembershipsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersListMembershipsResponse' })

export type GetUsersListMembershipsResponse = Schema.Schema.Type<
  typeof GetUsersListMembershipsResponseSchema
>

export const GetUsersMeFollowersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersMeFollowersResponse' })

export type GetUsersMeFollowersResponse = Schema.Schema.Type<
  typeof GetUsersMeFollowersResponseSchema
>

export const GetUsersMeFollowingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersMeFollowingResponse' })

export type GetUsersMeFollowingResponse = Schema.Schema.Type<
  typeof GetUsersMeFollowingResponseSchema
>

export const GetUsersMeResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'GetUsersMeResponse' })

export type GetUsersMeResponse = Schema.Schema.Type<typeof GetUsersMeResponseSchema>

export const GetUsersMentionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Most recent ID in the data array.' }),
      ),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Oldest ID in the data array.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersMentionsResponse' })

export type GetUsersMentionsResponse = Schema.Schema.Type<typeof GetUsersMentionsResponseSchema>

export const GetUsersMutingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersMutingResponse' })

export type GetUsersMutingResponse = Schema.Schema.Type<typeof GetUsersMutingResponseSchema>

export const GetUsersOwnedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersOwnedListsResponse' })

export type GetUsersOwnedListsResponse = Schema.Schema.Type<typeof GetUsersOwnedListsResponseSchema>

export const GetUsersPinnedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersPinnedListsResponse' })

export type GetUsersPinnedListsResponse = Schema.Schema.Type<
  typeof GetUsersPinnedListsResponseSchema
>

export const GetUsersPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Most recent ID in the data array.' }),
      ),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Oldest ID in the data array.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersPostsResponse' })

export type GetUsersPostsResponse = Schema.Schema.Type<typeof GetUsersPostsResponseSchema>

export const PublicKeySchema = Schema.Struct({
  identity_public_key_signature: Schema.optionalKey(Schema.String),
  juicebox_config: Schema.optionalKey(Schema.Struct({})),
  public_key: Schema.optionalKey(Schema.String),
  public_key_version: Schema.optionalKey(Schema.String),
  signing_public_key: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
    }),
  ),
}).annotate({ identifier: 'PublicKey' })

export type PublicKey = Schema.Schema.Type<typeof PublicKeySchema>

export const GetUsersPublicKeyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PublicKeySchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsersPublicKeyResponse' })

export type GetUsersPublicKeyResponse = Schema.Schema.Type<typeof GetUsersPublicKeyResponseSchema>

export const GetUsersPublicKeysResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PublicKeySchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetUsersPublicKeysResponse' })

export type GetUsersPublicKeysResponse = Schema.Schema.Type<typeof GetUsersPublicKeysResponseSchema>

export const GetUsersRepostsOfMeResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersRepostsOfMeResponse' })

export type GetUsersRepostsOfMeResponse = Schema.Schema.Type<
  typeof GetUsersRepostsOfMeResponseSchema
>

export const GetUsersTimelineResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Most recent ID in the data array.' }),
      ),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Oldest ID in the data array.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetUsersTimelineResponse' })

export type GetUsersTimelineResponse = Schema.Schema.Type<typeof GetUsersTimelineResponseSchema>

export const WebhookConfigSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  valid: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'WebhookConfig' })

export type WebhookConfig = Schema.Schema.Type<typeof WebhookConfigSchema>

export const GetWebhooksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookConfigSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'GetWebhooksResponse' })

export type GetWebhooksResponse = Schema.Schema.Type<typeof GetWebhooksResponseSchema>

export const GetWebhooksStreamLinksResponseDataSchema = Schema.Struct({
  application_id: Schema.optionalKey(Schema.String.annotate({ description: 'The application ID' })),
  business_user_id: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID' })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The datetime the webhook was linked to the stream' }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Requested fields to be rendered' }),
  ),
  instance_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stream ID associated with the FilteredStream instance',
    }),
  ),
  webhook_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the webhook' }),
  ),
}).annotate({ identifier: 'GetWebhooksStreamLinksResponseData' })

export type GetWebhooksStreamLinksResponseData = Schema.Schema.Type<
  typeof GetWebhooksStreamLinksResponseDataSchema
>

export const GetWebhooksStreamLinksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GetWebhooksStreamLinksResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GetWebhooksStreamLinksResponse' })

export type GetWebhooksStreamLinksResponse = Schema.Schema.Type<
  typeof GetWebhooksStreamLinksResponseSchema
>

export const GoLiveScheduledBroadcastResponseDataSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether replay is enabled.' }),
  ),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
    }),
  ),
  chat_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional description.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Optional locale.' })),
  manual_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric scheduler id. Required in the update request body.',
    }),
  ),
  scheduled_end_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  scheduled_start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  thumbnail_media_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional pre-live slate media id.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title / status text.' }),
  ),
}).annotate({ identifier: 'GoLiveScheduledBroadcastResponseData' })

export type GoLiveScheduledBroadcastResponseData = Schema.Schema.Type<
  typeof GoLiveScheduledBroadcastResponseDataSchema
>

export const GoLiveScheduledBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GoLiveScheduledBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'GoLiveScheduledBroadcastResponse' })

export type GoLiveScheduledBroadcastResponse = Schema.Schema.Type<
  typeof GoLiveScheduledBroadcastResponseSchema
>

export const HidePostsReplyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    hidden: Schema.Boolean.annotate({ description: 'Whether the reply should be hidden.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['hidden'].includes(key))))
  .annotate({ identifier: 'HidePostsReplyRequest' })

export type HidePostsReplyRequest = Schema.Schema.Type<typeof HidePostsReplyRequestSchema>

export const HidePostsReplyResponseDataSchema = Schema.Struct({
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the reply is hidden.' }),
  ),
}).annotate({ identifier: 'HidePostsReplyResponseData' })

export type HidePostsReplyResponseData = Schema.Schema.Type<typeof HidePostsReplyResponseDataSchema>

export const HidePostsReplyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(HidePostsReplyResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'HidePostsReplyResponse' })

export type HidePostsReplyResponse = Schema.Schema.Type<typeof HidePostsReplyResponseSchema>

export const InitializeChatGroupResponseDataSchema = Schema.Struct({
  conversation_id: Schema.String.annotate({
    description: 'Unique ID for the new group conversation.',
  }),
}).annotate({ identifier: 'InitializeChatGroupResponseData' })

export type InitializeChatGroupResponseData = Schema.Schema.Type<
  typeof InitializeChatGroupResponseDataSchema
>

export const InitializeChatGroupResponseSchema = Schema.Struct({
  data: Schema.optionalKey(InitializeChatGroupResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'InitializeChatGroupResponse' })

export type InitializeChatGroupResponse = Schema.Schema.Type<
  typeof InitializeChatGroupResponseSchema
>

export const InitializeMediaUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additional_owners: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).annotate({
        description: 'User ids granted access to the uploaded media.',
      }),
    ),
    media_category: Schema.optionalKey(
      Schema.Literals([
        'amplify_video',
        'tweet_gif',
        'tweet_image',
        'tweet_video',
        'dm_gif',
        'dm_image',
        'dm_video',
        'subtitles',
      ]).annotate({ description: 'The media category of the upload.' }),
    ),
    media_type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The type of media.' }),
    ),
    shared: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this media is shared or not.' }),
    ),
    total_bytes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(17179869184),
      ).annotate({ description: 'The total size of the media upload in bytes.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additional_owners', 'media_category', 'media_type', 'shared', 'total_bytes'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'InitializeMediaUploadRequest' })

export type InitializeMediaUploadRequest = Schema.Schema.Type<
  typeof InitializeMediaUploadRequestSchema
>

export const InitializeMediaUploadResponseDataSchema = Schema.Struct({
  expires_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of the upload session.' }),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The media key for the uploaded media.' }),
  ),
}).annotate({ identifier: 'InitializeMediaUploadResponseData' })

export type InitializeMediaUploadResponseData = Schema.Schema.Type<
  typeof InitializeMediaUploadResponseDataSchema
>

export const InitializeMediaUploadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(InitializeMediaUploadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'InitializeMediaUploadResponse' })

export type InitializeMediaUploadResponse = Schema.Schema.Type<
  typeof InitializeMediaUploadResponseSchema
>

export const JoinCallMediaAudioSchema = Schema.StructWithRest(
  Schema.Struct({
    encoding: Schema.optionalKey(
      Schema.Literal('pcm16').annotate({
        description: 'Audio encoding on the media WebSocket (PCM16 little-endian mono).',
      }),
    ),
    sample_rate: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '8000, 16000, 24000 (default) or 48000.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['encoding', 'sample_rate'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JoinCallMediaAudio' })

export type JoinCallMediaAudio = Schema.Schema.Type<typeof JoinCallMediaAudioSchema>

export const JoinCallMediaSchema = Schema.StructWithRest(
  Schema.Struct({
    audio: Schema.optionalKey(
      JoinCallMediaAudioSchema.annotate({
        description: 'The audio format your agent sends and receives.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('websocket').annotate({
        description: 'websocket (default): your agent over the media WebSocket.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['audio', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'JoinCallMedia' })

export type JoinCallMedia = Schema.Schema.Type<typeof JoinCallMediaSchema>

export const JoinCallRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    media: Schema.optionalKey(
      JoinCallMediaSchema.annotate({ description: 'The media session to start.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['media'].includes(key))))
  .annotate({ identifier: 'JoinCallRequest' })

export type JoinCallRequest = Schema.Schema.Type<typeof JoinCallRequestSchema>

export const JoinCallResponseDataCallSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Creation time (RFC 3339).' }),
    ),
    host_id: Schema.optionalKey(
      Schema.String.annotate({ description: "X user id of the call's host." }),
    ),
    id: Schema.String.annotate({
      description: 'Unique identifier of the call; also its join secret.',
    }),
    join_policy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link people open to join the call on X.' }),
    ),
    participant_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'People in the call right now.',
      }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the call.' })),
    viewer_may_join: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'conversation_id',
          'created_at',
          'host_id',
          'id',
          'join_policy',
          'join_url',
          'participant_count',
          'title',
          'viewer_may_join',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JoinCallResponseDataCall' })

export type JoinCallResponseDataCall = Schema.Schema.Type<typeof JoinCallResponseDataCallSchema>

export const JoinCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    admission: Schema.optionalKey(
      Schema.String.annotate({
        description: 'immediate, or requires_approval when the host must admit the session.',
      }),
    ),
    call: Schema.optionalKey(JoinCallResponseDataCallSchema.annotate({ description: 'The call.' })),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'When media_token expires (RFC 3339).' }),
    ),
    media_token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Bearer token for media_url; single use, short-lived.',
      }),
    ),
    media_type: Schema.optionalKey(Schema.String.annotate({ description: 'websocket.' })),
    media_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Where to open the media WebSocket.' }),
    ),
    session_id: Schema.String.annotate({ description: 'Media session id.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'admission',
          'call',
          'expires_at',
          'media_token',
          'media_type',
          'media_url',
          'session_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'JoinCallResponseData' })

export type JoinCallResponseData = Schema.Schema.Type<typeof JoinCallResponseDataSchema>

export const JoinCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(JoinCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'JoinCallResponse' })

export type JoinCallResponse = Schema.Schema.Type<typeof JoinCallResponseSchema>

export const LeaveCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    left: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user left the call.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['left'].includes(key))))
  .annotate({ identifier: 'LeaveCallResponseData' })

export type LeaveCallResponseData = Schema.Schema.Type<typeof LeaveCallResponseDataSchema>

export const LeaveCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(LeaveCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'LeaveCallResponse' })

export type LeaveCallResponse = Schema.Schema.Type<typeof LeaveCallResponseSchema>

export const UnlikeComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  favorite: Schema.Struct({ id: PostIdSchema, user_id: UserIdSchema }),
}).annotate({ identifier: 'UnlikeComplianceSchema' })

export type UnlikeComplianceSchema = Schema.Schema.Type<typeof UnlikeComplianceSchemaSchema>

export const LikeComplianceSchemaSchema = Schema.Struct({
  delete: UnlikeComplianceSchemaSchema,
}).annotate({ identifier: 'LikeComplianceSchema' })

export type LikeComplianceSchema = Schema.Schema.Type<typeof LikeComplianceSchemaSchema>

export const LikePostRequestSchema = Schema.StructWithRest(
  Schema.Struct({ tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['tweet_id'].includes(key))),
  )
  .annotate({ identifier: 'LikePostRequest' })

export type LikePostRequest = Schema.Schema.Type<typeof LikePostRequestSchema>

export const LikePostResponseDataSchema = Schema.Struct({
  liked: Schema.Boolean.annotate({ description: 'Whether the User likes the Post.' }),
}).annotate({ identifier: 'LikePostResponseData' })

export type LikePostResponseData = Schema.Schema.Type<typeof LikePostResponseDataSchema>

export const LikePostResponseSchema = Schema.Struct({
  data: Schema.optionalKey(LikePostResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'LikePostResponse' })

export type LikePostResponse = Schema.Schema.Type<typeof LikePostResponseSchema>

export const ListBroadcastsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BroadcastSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ListBroadcastsResponse' })

export type ListBroadcastsResponse = Schema.Schema.Type<typeof ListBroadcastsResponseSchema>

export const ListIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({
    description: 'Unique identifier of a List',
    jsonSchemaExamples: ['1146654567674912769'],
  })
  .annotate({ identifier: 'ListId' })

export type ListId = Schema.Schema.Type<typeof ListIdSchema>

export const ListLiveCategoriesResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
  }),
  name: Schema.String.annotate({ description: 'Display name, e.g. `Gaming`. Can change.' }),
}).annotate({ identifier: 'ListLiveCategoriesResponseData' })

export type ListLiveCategoriesResponseData = Schema.Schema.Type<
  typeof ListLiveCategoriesResponseDataSchema
>

export const ListLiveCategoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListLiveCategoriesResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ListLiveCategoriesResponse' })

export type ListLiveCategoriesResponse = Schema.Schema.Type<typeof ListLiveCategoriesResponseSchema>

export const ListScheduledBroadcastsResponseDataSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether replay is enabled.' }),
  ),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
    }),
  ),
  chat_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional description.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Optional locale.' })),
  manual_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric scheduler id. Required in the update request body.',
    }),
  ),
  scheduled_end_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  scheduled_start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  thumbnail_media_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional pre-live slate media id.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title / status text.' }),
  ),
}).annotate({ identifier: 'ListScheduledBroadcastsResponseData' })

export type ListScheduledBroadcastsResponseData = Schema.Schema.Type<
  typeof ListScheduledBroadcastsResponseDataSchema
>

export const ListScheduledBroadcastsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListScheduledBroadcastsResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ListScheduledBroadcastsResponse' })

export type ListScheduledBroadcastsResponse = Schema.Schema.Type<
  typeof ListScheduledBroadcastsResponseSchema
>

export const ListScheduledCallsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ScheduledCallSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ListScheduledCallsResponse' })

export type ListScheduledCallsResponse = Schema.Schema.Type<typeof ListScheduledCallsResponseSchema>

export const ListSourcesResponseDataSchema = Schema.Struct({
  created_at_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an encoder is currently sending video to the source.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'Ingest URL.' })),
  rtmps_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
}).annotate({ identifier: 'ListSourcesResponseData' })

export type ListSourcesResponseData = Schema.Schema.Type<typeof ListSourcesResponseDataSchema>

export const ListSourcesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSourcesResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ListSourcesResponse' })

export type ListSourcesResponse = Schema.Schema.Type<typeof ListSourcesResponseSchema>

export const ListUserBroadcastsResponseDataBroadcastsSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast id.' })),
    chat_option: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'End time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video height in pixels.' }),
    ),
    id: Schema.String.annotate({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Thumbnail URL.' })),
    image_url_medium: Schema.optionalKey(
      Schema.String.annotate({ description: 'Medium thumbnail URL.' }),
    ),
    image_url_small: Schema.optionalKey(
      Schema.String.annotate({ description: 'Small thumbnail URL.' }),
    ),
    is_high_latency: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
    media_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Numeric media id from `media_key`.' }),
    ),
    media_key: Schema.optionalKey(
      Schema.String.annotate({ description: "Media key of the broadcast's video." }),
    ),
    scheduled_end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
    total_watched: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total viewers (decimal string).' }),
    ),
    total_watching: Schema.optionalKey(
      Schema.String.annotate({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Schema.optionalKey(
      Schema.String.annotate({ description: "Owner's user id." }),
    ),
    updated_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'broadcast_id',
          'chat_option',
          'created_at_ms',
          'end_ms',
          'height',
          'id',
          'image_url',
          'image_url_medium',
          'image_url_small',
          'is_high_latency',
          'language',
          'media_id',
          'media_key',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'start_ms',
          'state',
          'status',
          'total_watched',
          'total_watching',
          'tweet_id',
          'twitter_user_id',
          'updated_at_ms',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ListUserBroadcastsResponseDataBroadcasts' })

export type ListUserBroadcastsResponseDataBroadcasts = Schema.Schema.Type<
  typeof ListUserBroadcastsResponseDataBroadcastsSchema
>

export const ListUserBroadcastsResponseDataNextTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    offset: Schema.String.annotate({
      description: 'Pass as `pagination_token` to read the next page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['offset'].includes(key))))
  .annotate({ identifier: 'ListUserBroadcastsResponseDataNextToken' })

export type ListUserBroadcastsResponseDataNextToken = Schema.Schema.Type<
  typeof ListUserBroadcastsResponseDataNextTokenSchema
>

export const ListUserBroadcastsResponseDataSchema = Schema.Struct({
  broadcasts: Schema.Array(ListUserBroadcastsResponseDataBroadcastsSchema),
  next_token: Schema.optionalKey(ListUserBroadcastsResponseDataNextTokenSchema),
}).annotate({ identifier: 'ListUserBroadcastsResponseData' })

export type ListUserBroadcastsResponseData = Schema.Schema.Type<
  typeof ListUserBroadcastsResponseDataSchema
>

export const ListUserBroadcastsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ListUserBroadcastsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ListUserBroadcastsResponse' })

export type ListUserBroadcastsResponse = Schema.Schema.Type<typeof ListUserBroadcastsResponseSchema>

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ListUserSourcesResponseDataSourcesCreationOrigin' })

export type ListUserSourcesResponseDataSourcesCreationOrigin = Schema.Schema.Type<
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema
>

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ListUserSourcesResponseDataSourcesVideoService' })

export type ListUserSourcesResponseDataSourcesVideoService = Schema.Schema.Type<
  typeof ListUserSourcesResponseDataSourcesVideoServiceSchema
>

export const ListUserSourcesResponseDataSourcesSchema = Schema.StructWithRest(
  Schema.Struct({
    creation_origin: Schema.optionalKey(
      ListUserSourcesResponseDataSourcesCreationOriginSchema.annotate({
        description:
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
      }),
    ),
    creation_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Creation time, ms since Unix epoch.',
      }),
    ),
    id: Schema.String.annotate({ description: 'Source id; also the RTMP stream key.' }),
    is360: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the source streams 360° video.' }),
    ),
    is_stream_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether an encoder is currently sending video to the source.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
    owner_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stream key; equal to `id`.' }),
    ),
    rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'RTMP ingest URL.' })),
    rtmps_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'RTMPS ingest URL (port 443).' }),
    ),
    video_service: Schema.optionalKey(
      ListUserSourcesResponseDataSourcesVideoServiceSchema.annotate({
        description:
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'creation_origin',
          'creation_time',
          'id',
          'is360',
          'is_stream_active',
          'name',
          'owner_id',
          'rtmp_region',
          'rtmp_stream_key',
          'rtmp_url',
          'rtmps_url',
          'video_service',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ListUserSourcesResponseDataSources' })

export type ListUserSourcesResponseDataSources = Schema.Schema.Type<
  typeof ListUserSourcesResponseDataSourcesSchema
>

export const ListUserSourcesResponseDataSchema = Schema.Struct({
  sources: Schema.Array(ListUserSourcesResponseDataSourcesSchema),
}).annotate({ identifier: 'ListUserSourcesResponseData' })

export type ListUserSourcesResponseData = Schema.Schema.Type<
  typeof ListUserSourcesResponseDataSchema
>

export const ListUserSourcesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ListUserSourcesResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ListUserSourcesResponse' })

export type ListUserSourcesResponse = Schema.Schema.Type<typeof ListUserSourcesResponseSchema>

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'MarkChatConversationReadActionSignaturesMessageEventSignature' })

export type MarkChatConversationReadActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureSchema
>

export const MarkChatConversationReadActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    MarkChatConversationReadActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'MarkChatConversationReadActionSignatures' })

export type MarkChatConversationReadActionSignatures = Schema.Schema.Type<
  typeof MarkChatConversationReadActionSignaturesSchema
>

export const MarkChatConversationReadRequestSchema = Schema.Struct({
  action_signatures: Schema.optionalKey(
    Schema.Array(MarkChatConversationReadActionSignaturesSchema).annotate({
      description:
        'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
    }),
  ),
}).annotate({ identifier: 'MarkChatConversationReadRequest' })

export type MarkChatConversationReadRequest = Schema.Schema.Type<
  typeof MarkChatConversationReadRequestSchema
>

export const MarkChatConversationReadResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the conversation was marked read.' }),
}).annotate({ identifier: 'MarkChatConversationReadResponseData' })

export type MarkChatConversationReadResponseData = Schema.Schema.Type<
  typeof MarkChatConversationReadResponseDataSchema
>

export const MarkChatConversationReadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MarkChatConversationReadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MarkChatConversationReadResponse' })

export type MarkChatConversationReadResponse = Schema.Schema.Type<
  typeof MarkChatConversationReadResponseSchema
>

export const MarkChatConversationUnreadResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the conversation was marked unread.' }),
}).annotate({ identifier: 'MarkChatConversationUnreadResponseData' })

export type MarkChatConversationUnreadResponseData = Schema.Schema.Type<
  typeof MarkChatConversationUnreadResponseDataSchema
>

export const MarkChatConversationUnreadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MarkChatConversationUnreadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MarkChatConversationUnreadResponse' })

export type MarkChatConversationUnreadResponse = Schema.Schema.Type<
  typeof MarkChatConversationUnreadResponseSchema
>

export const MediaIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a Media' })
  .annotate({ identifier: 'MediaId' })

export type MediaId = Schema.Schema.Type<typeof MediaIdSchema>

export const MediaUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    additional_owners: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Comma-separated list of user IDs who can use this media.',
      }),
    ),
    media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
      description:
        'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_category: Schema.Literals([
      'tweet_image',
      'tweet_video',
      'tweet_gif',
      'dm_image',
      'dm_video',
      'dm_gif',
      'subtitles',
    ]).annotate({ description: 'The category of the media being uploaded.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['additional_owners', 'media', 'media_category'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaUploadRequest' })

export type MediaUploadRequest = Schema.Schema.Type<typeof MediaUploadRequestSchema>

export const MediaUploadResponseDataImageSchema = Schema.StructWithRest(
  Schema.Struct({
    h: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Height in pixels.' }),
    ),
    image_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the uploaded image.' }),
    ),
    w: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['h', 'image_type', 'w'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MediaUploadResponseDataImage' })

export type MediaUploadResponseDataImage = Schema.Schema.Type<
  typeof MediaUploadResponseDataImageSchema
>

export const MediaUploadResponseDataProcessingInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    check_after_secs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Seconds to wait before polling status again.',
      }),
    ),
    progress_percent: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Processing completion percentage.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Processing state (pending, in_progress, failed, succeeded).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['check_after_secs', 'progress_percent', 'state'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaUploadResponseDataProcessingInfo' })

export type MediaUploadResponseDataProcessingInfo = Schema.Schema.Type<
  typeof MediaUploadResponseDataProcessingInfoSchema
>

export const MediaUploadResponseDataVideoSchema = Schema.StructWithRest(
  Schema.Struct({
    video_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'MIME type of the processed video.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['video_type'].includes(key))),
  )
  .annotate({ identifier: 'MediaUploadResponseDataVideo' })

export type MediaUploadResponseDataVideo = Schema.Schema.Type<
  typeof MediaUploadResponseDataVideoSchema
>

export const MediaUploadResponseDataSchema = Schema.Struct({
  expires_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Seconds until the upload session expires.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier of the media.' }),
  image: Schema.optionalKey(MediaUploadResponseDataImageSchema),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The media key for the uploaded media.' }),
  ),
  processing_info: Schema.optionalKey(MediaUploadResponseDataProcessingInfoSchema),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total size of the media in bytes.',
    }),
  ),
  video: Schema.optionalKey(MediaUploadResponseDataVideoSchema),
}).annotate({ identifier: 'MediaUploadResponseData' })

export type MediaUploadResponseData = Schema.Schema.Type<typeof MediaUploadResponseDataSchema>

export const MediaUploadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MediaUploadResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MediaUploadResponse' })

export type MediaUploadResponse = Schema.Schema.Type<typeof MediaUploadResponseSchema>

export const MuteBroadcastChatUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    end_at_ms: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
        description: 'A chat message to remove while muting the user.',
      }),
    ),
    user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
      description: 'The user to mute.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['end_at_ms', 'message_id', 'user_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MuteBroadcastChatUserRequest' })

export type MuteBroadcastChatUserRequest = Schema.Schema.Type<
  typeof MuteBroadcastChatUserRequestSchema
>

export const MuteBroadcastChatUserResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the user is muted in this broadcast chat.',
  }),
}).annotate({ identifier: 'MuteBroadcastChatUserResponseData' })

export type MuteBroadcastChatUserResponseData = Schema.Schema.Type<
  typeof MuteBroadcastChatUserResponseDataSchema
>

export const MuteBroadcastChatUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MuteBroadcastChatUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MuteBroadcastChatUserResponse' })

export type MuteBroadcastChatUserResponse = Schema.Schema.Type<
  typeof MuteBroadcastChatUserResponseSchema
>

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'MuteChatConversationActionSignaturesMessageEventSignature' })

export type MuteChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof MuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const MuteChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: MuteChatConversationActionSignaturesMessageEventSignatureSchema.annotate(
    { description: 'Message event signature supplied with an action signature.' },
  ),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'MuteChatConversationActionSignatures' })

export type MuteChatConversationActionSignatures = Schema.Schema.Type<
  typeof MuteChatConversationActionSignaturesSchema
>

export const MuteChatConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(MuteChatConversationActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MuteChatConversationRequest' })

export type MuteChatConversationRequest = Schema.Schema.Type<
  typeof MuteChatConversationRequestSchema
>

export const MuteChatConversationResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the conversation is muted for the authenticated user.',
  }),
}).annotate({ identifier: 'MuteChatConversationResponseData' })

export type MuteChatConversationResponseData = Schema.Schema.Type<
  typeof MuteChatConversationResponseDataSchema
>

export const MuteChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MuteChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MuteChatConversationResponse' })

export type MuteChatConversationResponse = Schema.Schema.Type<
  typeof MuteChatConversationResponseSchema
>

export const MuteChatUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    broadcast_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)).annotate({
        description:
          "A broadcast whose host's chats the user is muted in. Required with `message_id`.",
      }),
    ),
    end_at_ms: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
        description: 'A chat message in `broadcast_id` to remove while muting the user.',
      }),
    ),
    user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)).annotate({
      description: 'The user to mute.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['broadcast_id', 'end_at_ms', 'message_id', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MuteChatUserRequest' })

export type MuteChatUserRequest = Schema.Schema.Type<typeof MuteChatUserRequestSchema>

export const MuteChatUserResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the user is muted in this broadcast chat.',
  }),
}).annotate({ identifier: 'MuteChatUserResponseData' })

export type MuteChatUserResponseData = Schema.Schema.Type<typeof MuteChatUserResponseDataSchema>

export const MuteChatUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MuteChatUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MuteChatUserResponse' })

export type MuteChatUserResponse = Schema.Schema.Type<typeof MuteChatUserResponseSchema>

export const MuteUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({ target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target_user_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MuteUserRequest' })

export type MuteUserRequest = Schema.Schema.Type<typeof MuteUserRequestSchema>

export const MuteUserResponseDataSchema = Schema.Struct({
  muting: Schema.Boolean.annotate({
    description: 'Whether the source User is muting the target User.',
  }),
}).annotate({ identifier: 'MuteUserResponseData' })

export type MuteUserResponseData = Schema.Schema.Type<typeof MuteUserResponseDataSchema>

export const MuteUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MuteUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'MuteUserResponse' })

export type MuteUserResponse = Schema.Schema.Type<typeof MuteUserResponseSchema>

export const NoteInfoSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'How the noted Post was classified (snake_case).',
    }),
  ),
  misleading_tags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Reasons the noted Post may be misleading (snake_case).',
    }),
  ),
  post_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the Post this note is about.',
    }),
  ),
  rating_status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Current rating status of the note.' }),
  ),
  text: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The text of the Community Note.' }),
  ),
  trustworthy_sources: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the note cites trustworthy sources.',
    }),
  ),
})
  .annotate({
    description: "Details about the Community Note's content, classification and source.",
  })
  .annotate({ identifier: 'NoteInfo' })

export type NoteInfo = Schema.Schema.Type<typeof NoteInfoSchema>

export const NoteScoringStatusSchema = Schema.Struct({
  has_access: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the caller has access to the scoring details.',
    }),
  ),
  rating_counts_per_model: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          model_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Name of the scoring model.' }),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                negative_factor_bucket_counts: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      not_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      not_helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      somewhat_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                    }),
                  ).annotate({ description: 'Helpfulness counts for one rating factor bucket.' }),
                ),
                neutral_factor_bucket_counts: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      not_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      not_helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      somewhat_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                    }),
                  ).annotate({ description: 'Helpfulness counts for one rating factor bucket.' }),
                ),
                positive_factor_bucket_counts: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      not_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                      not_helpful_tag_counts: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              tag_count: Schema.optionalKey(
                                Schema.NullOr(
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
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                ),
                              ),
                              tag_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            }).annotate({ description: 'A tag and its count.' }),
                          ),
                        ),
                      ),
                      somewhat_helpful_count: Schema.optionalKey(
                        Schema.NullOr(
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
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      ),
                    }),
                  ).annotate({ description: 'Helpfulness counts for one rating factor bucket.' }),
                ),
              }),
            ).annotate({ description: 'Per-factor bucket counts for a scoring model.' }),
          ),
        }).annotate({ description: 'Rating counts for one scoring model.' }),
      ),
    ).annotate({ description: 'Rating counts broken down per scoring model.' }),
  ),
})
  .annotate({ description: 'Per-model scoring breakdown for the Community Note.' })
  .annotate({ identifier: 'NoteScoringStatus' })

export type NoteScoringStatus = Schema.Schema.Type<typeof NoteScoringStatusSchema>

export const NoteTestResultSchema = Schema.Struct({
  evaluation_outcome: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          evaluator_score_bucket: Schema.String.annotate({
            description: 'The score bucket the evaluator assigned.',
          }),
          evaluator_type: Schema.String.annotate({
            description: 'The type of evaluator that produced this outcome.',
          }),
        }).annotate({ description: "A single evaluator's outcome for a Community Note." }),
      ),
    ).annotate({ description: 'Per-evaluator outcomes for the note.' }),
  ),
})
  .annotate({
    description: 'AI evaluation results for the Community Note (returned in test mode).',
  })
  .annotate({ identifier: 'NoteTestResult' })

export type NoteTestResult = Schema.Schema.Type<typeof NoteTestResultSchema>

export const NoteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(NoteInfoSchema),
  scoring_status: Schema.optionalKey(NoteScoringStatusSchema),
  status: Schema.optionalKey(Schema.String),
  test_result: Schema.optionalKey(NoteTestResultSchema),
}).annotate({ identifier: 'Note' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const NoteIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a Note' })
  .annotate({ identifier: 'NoteId' })

export type NoteId = Schema.Schema.Type<typeof NoteIdSchema>

export const PinListRequestSchema = Schema.StructWithRest(
  Schema.Struct({ list_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['list_id'].includes(key))))
  .annotate({ identifier: 'PinListRequest' })

export type PinListRequest = Schema.Schema.Type<typeof PinListRequestSchema>

export const PinListResponseDataSchema = Schema.Struct({
  pinned: Schema.Boolean.annotate({
    description: 'Indicates whether the List is pinned by the authenticated user.',
  }),
}).annotate({ identifier: 'PinListResponseData' })

export type PinListResponseData = Schema.Schema.Type<typeof PinListResponseDataSchema>

export const PinListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PinListResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'PinListResponse' })

export type PinListResponse = Schema.Schema.Type<typeof PinListResponseSchema>

export const PostComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: Schema.optionalKey(PostIdSchema),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: PostIdSchema }),
}).annotate({ identifier: 'PostComplianceSchema' })

export type PostComplianceSchema = Schema.Schema.Type<typeof PostComplianceSchemaSchema>

export const PostDeleteComplianceSchemaSchema = Schema.Struct({
  delete: PostComplianceSchemaSchema,
}).annotate({ identifier: 'PostDeleteComplianceSchema' })

export type PostDeleteComplianceSchema = Schema.Schema.Type<typeof PostDeleteComplianceSchemaSchema>

export const PostTakedownComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: Schema.optionalKey(PostIdSchema),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: PostIdSchema }),
  withheld_in_countries: Schema.Array(CountryCodeSchema).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'PostTakedownComplianceSchema' })

export type PostTakedownComplianceSchema = Schema.Schema.Type<
  typeof PostTakedownComplianceSchemaSchema
>

export const PostWithheldComplianceSchemaSchema = Schema.Struct({
  withheld: PostTakedownComplianceSchemaSchema,
}).annotate({ identifier: 'PostWithheldComplianceSchema' })

export type PostWithheldComplianceSchema = Schema.Schema.Type<
  typeof PostWithheldComplianceSchemaSchema
>

export const PostDropComplianceSchemaSchema = Schema.Struct({
  drop: PostComplianceSchemaSchema,
}).annotate({ identifier: 'PostDropComplianceSchema' })

export type PostDropComplianceSchema = Schema.Schema.Type<typeof PostDropComplianceSchemaSchema>

export const PostUndropComplianceSchemaSchema = Schema.Struct({
  undrop: PostComplianceSchemaSchema,
}).annotate({ identifier: 'PostUndropComplianceSchema' })

export type PostUndropComplianceSchema = Schema.Schema.Type<typeof PostUndropComplianceSchemaSchema>

export const PostEditComplianceObjectSchemaSchema = Schema.Struct({
  edit_tweet_ids: Schema.Array(PostIdSchema).check(Schema.isMinLength(1)),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  initial_tweet_id: PostIdSchema,
  tweet: Schema.Struct({ id: PostIdSchema }),
}).annotate({ identifier: 'PostEditComplianceObjectSchema' })

export type PostEditComplianceObjectSchema = Schema.Schema.Type<
  typeof PostEditComplianceObjectSchemaSchema
>

export const PostEditComplianceSchemaSchema = Schema.Struct({
  tweet_edit: PostEditComplianceObjectSchemaSchema,
}).annotate({ identifier: 'PostEditComplianceSchema' })

export type PostEditComplianceSchema = Schema.Schema.Type<typeof PostEditComplianceSchemaSchema>

export const PostComplianceDataSchema = Schema.Union([
  PostDeleteComplianceSchemaSchema,
  PostWithheldComplianceSchemaSchema,
  PostDropComplianceSchemaSchema,
  PostUndropComplianceSchemaSchema,
  PostEditComplianceSchemaSchema,
])
  .annotate({ description: 'Tweet compliance data.' })
  .annotate({ identifier: 'PostComplianceData' })

export type PostComplianceData = Schema.Schema.Type<typeof PostComplianceDataSchema>

export const PostNoticeSchema = Schema.Struct({
  application: Schema.String.annotate({
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    jsonSchemaExamples: ['apply'],
  }),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information shown on the Tweet label' }),
  ),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  event_type: Schema.String.annotate({
    description: 'The type of label on the Tweet',
    jsonSchemaExamples: ['misleading'],
  }),
  extended_details_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to more information about this kind of label' }),
  ),
  label_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title/header of the Tweet label' }),
  ),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: PostIdSchema }),
}).annotate({ identifier: 'PostNotice' })

export type PostNotice = Schema.Schema.Type<typeof PostNoticeSchema>

export const PostNoticeSchemaSchema = Schema.Struct({
  public_tweet_notice: PostNoticeSchema,
}).annotate({ identifier: 'PostNoticeSchema' })

export type PostNoticeSchema = Schema.Schema.Type<typeof PostNoticeSchemaSchema>

export const PostUnviewableSchema = Schema.Struct({
  application: Schema.String.annotate({
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    jsonSchemaExamples: ['apply'],
  }),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: PostIdSchema }),
}).annotate({ identifier: 'PostUnviewable' })

export type PostUnviewable = Schema.Schema.Type<typeof PostUnviewableSchema>

export const PostUnviewableSchemaSchema = Schema.Struct({
  public_tweet_unviewable: PostUnviewableSchema,
}).annotate({ identifier: 'PostUnviewableSchema' })

export type PostUnviewableSchema = Schema.Schema.Type<typeof PostUnviewableSchemaSchema>

export const PostLabelDataSchema = Schema.Union([
  PostNoticeSchemaSchema,
  PostUnviewableSchemaSchema,
])
  .annotate({ description: 'Tweet label data.' })
  .annotate({ identifier: 'PostLabelData' })

export type PostLabelData = Schema.Schema.Type<typeof PostLabelDataSchema>

export const PublicKeyIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a PublicKey' })
  .annotate({ identifier: 'PublicKeyId' })

export type PublicKeyId = Schema.Schema.Type<typeof PublicKeyIdSchema>

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = Schema.Struct(
  {
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  },
).annotate({ identifier: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupAdminRequestActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'RejectChatGroupAdminRequestActionSignatures' })

export type RejectChatGroupAdminRequestActionSignatures = Schema.Schema.Type<
  typeof RejectChatGroupAdminRequestActionSignaturesSchema
>

export const RejectChatGroupAdminRequestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(RejectChatGroupAdminRequestActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RejectChatGroupAdminRequestRequest' })

export type RejectChatGroupAdminRequestRequest = Schema.Schema.Type<
  typeof RejectChatGroupAdminRequestRequestSchema
>

export const RejectChatGroupAdminRequestResponseDataSchema = Schema.Struct({
  rejected: Schema.Boolean.annotate({ description: 'Whether the admin request was rejected.' }),
}).annotate({ identifier: 'RejectChatGroupAdminRequestResponseData' })

export type RejectChatGroupAdminRequestResponseData = Schema.Schema.Type<
  typeof RejectChatGroupAdminRequestResponseDataSchema
>

export const RejectChatGroupAdminRequestResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RejectChatGroupAdminRequestResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RejectChatGroupAdminRequestResponse' })

export type RejectChatGroupAdminRequestResponse = Schema.Schema.Type<
  typeof RejectChatGroupAdminRequestResponseSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = Schema.Struct(
  {
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  },
).annotate({ identifier: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature' })

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'RejectChatGroupJoinRequestsActionSignatures' })

export type RejectChatGroupJoinRequestsActionSignatures = Schema.Schema.Type<
  typeof RejectChatGroupJoinRequestsActionSignaturesSchema
>

export const RejectChatGroupJoinRequestsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(RejectChatGroupJoinRequestsActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'List of user IDs whose join requests to reject.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures', 'user_ids'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RejectChatGroupJoinRequestsRequest' })

export type RejectChatGroupJoinRequestsRequest = Schema.Schema.Type<
  typeof RejectChatGroupJoinRequestsRequestSchema
>

export const RejectChatGroupJoinRequestsResponseDataSchema = Schema.Struct({
  rejected: Schema.Boolean.annotate({ description: 'Whether the join requests were rejected.' }),
}).annotate({ identifier: 'RejectChatGroupJoinRequestsResponseData' })

export type RejectChatGroupJoinRequestsResponseData = Schema.Schema.Type<
  typeof RejectChatGroupJoinRequestsResponseDataSchema
>

export const RejectChatGroupJoinRequestsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RejectChatGroupJoinRequestsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RejectChatGroupJoinRequestsResponse' })

export type RejectChatGroupJoinRequestsResponse = Schema.Schema.Type<
  typeof RejectChatGroupJoinRequestsResponseSchema
>

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignature' })

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupAdminsActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'RemoveChatGroupAdminsActionSignatures' })

export type RemoveChatGroupAdminsActionSignatures = Schema.Schema.Type<
  typeof RemoveChatGroupAdminsActionSignaturesSchema
>

export const RemoveChatGroupAdminsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(RemoveChatGroupAdminsActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'List of admin user IDs to revoke admin rights from.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures', 'user_ids'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RemoveChatGroupAdminsRequest' })

export type RemoveChatGroupAdminsRequest = Schema.Schema.Type<
  typeof RemoveChatGroupAdminsRequestSchema
>

export const RemoveChatGroupAdminsResponseDataSchema = Schema.Struct({
  removed: Schema.Boolean.annotate({ description: 'Whether the admins were removed.' }),
}).annotate({ identifier: 'RemoveChatGroupAdminsResponseData' })

export type RemoveChatGroupAdminsResponseData = Schema.Schema.Type<
  typeof RemoveChatGroupAdminsResponseDataSchema
>

export const RemoveChatGroupAdminsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RemoveChatGroupAdminsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RemoveChatGroupAdminsResponse' })

export type RemoveChatGroupAdminsResponse = Schema.Schema.Type<
  typeof RemoveChatGroupAdminsResponseSchema
>

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'RemoveChatGroupMembersActionSignaturesMessageEventSignature' })

export type RemoveChatGroupMembersActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupMembersActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'RemoveChatGroupMembersActionSignatures' })

export type RemoveChatGroupMembersActionSignatures = Schema.Schema.Type<
  typeof RemoveChatGroupMembersActionSignaturesSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema =
  Schema.Struct({
    encrypted_conversation_key: Schema.String.annotate({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: Schema.String.annotate({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: Schema.String.annotate({ description: 'Participant user ID.' }),
  }).annotate({
    identifier: 'RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys',
  })

export type RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys =
  Schema.Schema.Type<
    typeof RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema
  >

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = Schema.Struct({
  base64_encoded_encrypted_edit_message_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    }),
  ),
  base64_encoded_encrypted_message_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    }),
  ),
  base64_encoded_encrypted_pmk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    }),
  ),
  message_sequence_id: Schema.String.annotate({
    description: 'Sequence ID of the message the key belongs to.',
  }),
  pme_sequence_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Sequence ID of the key's origin event." }),
  ),
}).annotate({ identifier: 'RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle' })

export type RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle = Schema.Schema.Type<
  typeof RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = Schema.Struct({
  base64_encoded_key_rotation: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64-encoded key rotation payload.' }),
  ),
  conversation_key_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the new rotated conversation key.' }),
  ),
  conversation_participant_keys: Schema.optionalKey(
    Schema.Array(
      RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema,
    ).annotate({ description: 'Encrypted conversation keys for each participant.' }),
  ),
  encrypted_avatar: Schema.optionalKey(
    Schema.String.annotate({ description: 'Re-encrypted group avatar with new conversation key.' }),
  ),
  encrypted_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Re-encrypted group description with new conversation key.',
    }),
  ),
  encrypted_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Re-encrypted group title with new conversation key.' }),
  ),
  rotated_pmk_bundle: Schema.optionalKey(
    Schema.Array(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema).annotate({
      description: 'Pin keys re-wrapped with the rotated conversation key.',
    }),
  ),
}).annotate({ identifier: 'RemoveChatGroupMembersGroupKeyRotationData' })

export type RemoveChatGroupMembersGroupKeyRotationData = Schema.Schema.Type<
  typeof RemoveChatGroupMembersGroupKeyRotationDataSchema
>

export const RemoveChatGroupMembersRequestSchema = Schema.Struct({
  action_signatures: Schema.optionalKey(
    Schema.Array(RemoveChatGroupMembersActionSignaturesSchema).annotate({
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
  ),
  group_key_rotation_data: Schema.optionalKey(
    RemoveChatGroupMembersGroupKeyRotationDataSchema.annotate({
      description:
        'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
    }),
  ),
  user_ids: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of user IDs to remove from the group conversation.' }),
}).annotate({ identifier: 'RemoveChatGroupMembersRequest' })

export type RemoveChatGroupMembersRequest = Schema.Schema.Type<
  typeof RemoveChatGroupMembersRequestSchema
>

export const RemoveChatGroupMembersResponseDataSchema = Schema.Struct({
  removed: Schema.Boolean.annotate({ description: 'Whether the members were removed.' }),
}).annotate({ identifier: 'RemoveChatGroupMembersResponseData' })

export type RemoveChatGroupMembersResponseData = Schema.Schema.Type<
  typeof RemoveChatGroupMembersResponseDataSchema
>

export const RemoveChatGroupMembersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RemoveChatGroupMembersResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RemoveChatGroupMembersResponse' })

export type RemoveChatGroupMembersResponse = Schema.Schema.Type<
  typeof RemoveChatGroupMembersResponseSchema
>

export const RemoveChatModeratorResponseDataSchema = Schema.Struct({
  moderator_user_ids: Schema.Array(Schema.String).annotate({
    description: 'The user IDs currently appointed as chat moderators.',
  }),
}).annotate({ identifier: 'RemoveChatModeratorResponseData' })

export type RemoveChatModeratorResponseData = Schema.Schema.Type<
  typeof RemoveChatModeratorResponseDataSchema
>

export const RemoveChatModeratorResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RemoveChatModeratorResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RemoveChatModeratorResponse' })

export type RemoveChatModeratorResponse = Schema.Schema.Type<
  typeof RemoveChatModeratorResponseSchema
>

export const RemoveListsMemberByUserIdResponseDataSchema = Schema.Struct({
  is_member: Schema.Boolean.annotate({
    description: 'Indicates whether the user is a member of the List.',
  }),
}).annotate({ identifier: 'RemoveListsMemberByUserIdResponseData' })

export type RemoveListsMemberByUserIdResponseData = Schema.Schema.Type<
  typeof RemoveListsMemberByUserIdResponseDataSchema
>

export const RemoveListsMemberByUserIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RemoveListsMemberByUserIdResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RemoveListsMemberByUserIdResponse' })

export type RemoveListsMemberByUserIdResponse = Schema.Schema.Type<
  typeof RemoveListsMemberByUserIdResponseSchema
>

export const RemoveMediaFromLibraryRequestSchema = Schema.Struct({}).annotate({
  identifier: 'RemoveMediaFromLibraryRequest',
})

export type RemoveMediaFromLibraryRequest = Schema.Schema.Type<
  typeof RemoveMediaFromLibraryRequestSchema
>

export const RemoveMediaFromLibraryResponseDataSchema = Schema.Struct({
  deleted: Schema.Boolean.annotate({ description: 'Whether the library item was removed.' }),
}).annotate({ identifier: 'RemoveMediaFromLibraryResponseData' })

export type RemoveMediaFromLibraryResponseData = Schema.Schema.Type<
  typeof RemoveMediaFromLibraryResponseDataSchema
>

export const RemoveMediaFromLibraryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RemoveMediaFromLibraryResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RemoveMediaFromLibraryResponse' })

export type RemoveMediaFromLibraryResponse = Schema.Schema.Type<
  typeof RemoveMediaFromLibraryResponseSchema
>

export const RepostPostRequestSchema = Schema.StructWithRest(
  Schema.Struct({ tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['tweet_id'].includes(key))),
  )
  .annotate({ identifier: 'RepostPostRequest' })

export type RepostPostRequest = Schema.Schema.Type<typeof RepostPostRequestSchema>

export const RepostPostResponseDataSchema = Schema.Struct({
  rest_id: Schema.String.annotate({ description: 'The ID of the reposted Post.' }),
  retweeted: Schema.Boolean.annotate({
    description: 'Indicates whether the user reposted the Post.',
  }),
}).annotate({ identifier: 'RepostPostResponseData' })

export type RepostPostResponseData = Schema.Schema.Type<typeof RepostPostResponseDataSchema>

export const RepostPostResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RepostPostResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RepostPostResponse' })

export type RepostPostResponse = Schema.Schema.Type<typeof RepostPostResponseSchema>

export const RespondToScheduledCallRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    occurrence_start_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
        ),
      ).annotate({
        description:
          'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
      }),
    ),
    response: Schema.Literals(['accepted', 'declined', 'tentative']).annotate({
      description: 'The answer to the invitation.',
    }),
    scope: Schema.optionalKey(
      Schema.Literals(['all', 'this', 'this_and_following']).annotate({
        description:
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['occurrence_start_time', 'response', 'scope'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RespondToScheduledCallRequest' })

export type RespondToScheduledCallRequest = Schema.Schema.Type<
  typeof RespondToScheduledCallRequestSchema
>

export const RespondToScheduledCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    response: Schema.optionalKey(
      Schema.String.annotate({ description: 'The answer now on the invitation.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['response'].includes(key))),
  )
  .annotate({ identifier: 'RespondToScheduledCallResponseData' })

export type RespondToScheduledCallResponseData = Schema.Schema.Type<
  typeof RespondToScheduledCallResponseDataSchema
>

export const RespondToScheduledCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RespondToScheduledCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RespondToScheduledCallResponse' })

export type RespondToScheduledCallResponse = Schema.Schema.Type<
  typeof RespondToScheduledCallResponseSchema
>

export const RevokeBotTokenResponseDataSchema = Schema.Struct({
  revoked: Schema.Boolean.annotate({ description: "Whether the bot's token was revoked." }),
}).annotate({ identifier: 'RevokeBotTokenResponseData' })

export type RevokeBotTokenResponseData = Schema.Schema.Type<typeof RevokeBotTokenResponseDataSchema>

export const RevokeBotTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RevokeBotTokenResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RevokeBotTokenResponse' })

export type RevokeBotTokenResponse = Schema.Schema.Type<typeof RevokeBotTokenResponseSchema>

export const RotateBotTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['scopes'].includes(key))))
  .annotate({ identifier: 'RotateBotTokenRequest' })

export type RotateBotTokenRequest = Schema.Schema.Type<typeof RotateBotTokenRequestSchema>

export const RotateBotTokenResponseDataSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: "Unique identifier of the bot's User account.",
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The bot's display name. May be absent for an org-only bot.",
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scopes granted to the new bearer token.',
    }),
  ),
  token: Schema.String.annotate({
    description:
      "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
  }),
  token_expires_at_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Expiry of the new bearer token, in epoch milliseconds.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: "The bot's X handle (screen name). May be absent for an org-only bot.",
    }),
  ),
}).annotate({ identifier: 'RotateBotTokenResponseData' })

export type RotateBotTokenResponseData = Schema.Schema.Type<typeof RotateBotTokenResponseDataSchema>

export const RotateBotTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(RotateBotTokenResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'RotateBotTokenResponse' })

export type RotateBotTokenResponse = Schema.Schema.Type<typeof RotateBotTokenResponseSchema>

export const RuleIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({
    description: 'Unique identifier of this rule.',
    jsonSchemaExamples: ['120897978112909812'],
  })
  .annotate({ identifier: 'RuleId' })

export type RuleId = Schema.Schema.Type<typeof RuleIdSchema>

export const RuleTagSchema = Schema.String.annotate({
  description: 'A tag meant for the labeling of user provided rules.',
  jsonSchemaExamples: ['Non-retweeted coffee Posts'],
}).annotate({ identifier: 'RuleTag' })

export type RuleTag = Schema.Schema.Type<typeof RuleTagSchema>

export const RulesCountAllProjectClientAppsSchema = Schema.Array(
  Schema.Struct({
    client_app_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier of the client application.',
      }),
    ),
    rule_count: Schema.Union([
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
      .annotate({ description: 'Number of rules configured for the client application.' }),
  }).annotate({ description: 'A count of filtered-stream rules for a single client application.' }),
).annotate({ identifier: 'RulesCountAllProjectClientApps' })

export type RulesCountAllProjectClientApps = Schema.Schema.Type<
  typeof RulesCountAllProjectClientAppsSchema
>

export const RulesCountClientAppRulesCountSchema = Schema.Struct({
  client_app_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the client application.',
    }),
  ),
  rule_count: Schema.Union([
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
    .annotate({ description: 'Number of rules configured for the client application.' }),
})
  .annotate({ description: 'A count of filtered-stream rules for a single client application.' })
  .annotate({ identifier: 'RulesCountClientAppRulesCount' })

export type RulesCountClientAppRulesCount = Schema.Schema.Type<
  typeof RulesCountClientAppRulesCountSchema
>

export const RulesCountSchema = Schema.Struct({
  all_project_client_apps: Schema.optionalKey(RulesCountAllProjectClientAppsSchema),
  cap_per_client_app: Schema.optionalKey(Schema.String),
  cap_per_project: Schema.optionalKey(Schema.String),
  client_app_rules_count: Schema.optionalKey(RulesCountClientAppRulesCountSchema),
  project_rules_count: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RulesCount' })

export type RulesCount = Schema.Schema.Type<typeof RulesCountSchema>

export const ScheduleCallRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'What the call is about.' }),
    ),
    duration_minutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(44640),
      ).annotate({
        description: 'How long the call lasts, in minutes. Defaults to 30; at most 31 days.',
      }),
    ),
    invitee_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)))
        .check(Schema.isMaxLength(25))
        .annotate({ description: 'X user ids of the people to invite.' }),
    ),
    notify_invitees: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether invitees get an email about the call. Defaults to true.',
      }),
    ),
    recurrence: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
      }),
    ),
    start_time: Schema.String.check(
      Schema.isPattern(
        /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
      ),
    ).annotate({ description: 'When the call starts (RFC 3339); not in the past.' }),
    time_zone: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description: 'IANA time zone the recurrence follows, such as America/Los_Angeles.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'Title invitees see.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'duration_minutes',
          'invitee_ids',
          'notify_invitees',
          'recurrence',
          'start_time',
          'time_zone',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleCallRequest' })

export type ScheduleCallRequest = Schema.Schema.Type<typeof ScheduleCallRequestSchema>

export const ScheduleCallResponseDataInviteesSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ description: 'X user id of the invitee.' })),
    response: Schema.optionalKey(
      Schema.String.annotate({
        description: 'accepted, declined, tentative, or none for no answer yet.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'response'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ScheduleCallResponseDataInvitees' })

export type ScheduleCallResponseDataInvitees = Schema.Schema.Type<
  typeof ScheduleCallResponseDataInviteesSchema
>

export const ScheduleCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    calendar: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
      }),
    ),
    call_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The X call people join; also its join secret.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'What the call is about.' }),
    ),
    end_time: Schema.optionalKey(
      Schema.String.annotate({ description: 'End of this occurrence (RFC 3339).' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
      }),
    ),
    invitees: Schema.optionalKey(
      Schema.Array(ScheduleCallResponseDataInviteesSchema).annotate({
        description: 'Everyone invited, except the organizer. Not set for linked calendars.',
      }),
    ),
    join_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link people open to join the call on X.' }),
    ),
    occurrence_start_time: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
      }),
    ),
    organizer_id: Schema.optionalKey(
      Schema.String.annotate({ description: "X user id of the call's organizer." }),
    ),
    recurrence: Schema.optionalKey(
      Schema.String.annotate({
        description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
      }),
    ),
    start_time: Schema.optionalKey(
      Schema.String.annotate({ description: 'Start of this occurrence (RFC 3339).' }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description: 'scheduled, or cancelled for a cancelled occurrence.',
      }),
    ),
    time_zone: Schema.optionalKey(
      Schema.String.annotate({ description: 'IANA time zone the recurrence follows.' }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the call.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'calendar',
          'call_id',
          'description',
          'end_time',
          'id',
          'invitees',
          'join_url',
          'occurrence_start_time',
          'organizer_id',
          'recurrence',
          'start_time',
          'status',
          'time_zone',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ScheduleCallResponseData' })

export type ScheduleCallResponseData = Schema.Schema.Type<typeof ScheduleCallResponseDataSchema>

export const ScheduleCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ScheduleCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ScheduleCallResponse' })

export type ScheduleCallResponse = Schema.Schema.Type<typeof ScheduleCallResponseSchema>

export const SearchCommunitiesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(CommunitySchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchCommunitiesResponse' })

export type SearchCommunitiesResponse = Schema.Schema.Type<typeof SearchCommunitiesResponseSchema>

export const SearchCommunityNotesWrittenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(NoteSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchCommunityNotesWrittenResponse' })

export type SearchCommunityNotesWrittenResponse = Schema.Schema.Type<
  typeof SearchCommunityNotesWrittenResponseSchema
>

export const SearchEligiblePostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchEligiblePostsResponse' })

export type SearchEligiblePostsResponse = Schema.Schema.Type<
  typeof SearchEligiblePostsResponseSchema
>

export const SearchNewsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(NewsSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchNewsResponse' })

export type SearchNewsResponse = Schema.Schema.Type<typeof SearchNewsResponseSchema>

export const SearchPostsAllResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Most recent ID in the data array.' }),
      ),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Oldest ID in the data array.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchPostsAllResponse' })

export type SearchPostsAllResponse = Schema.Schema.Type<typeof SearchPostsAllResponseSchema>

export const SearchPostsRecentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PostSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Most recent ID in the data array.' }),
      ),
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      oldest_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Oldest ID in the data array.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchPostsRecentResponse' })

export type SearchPostsRecentResponse = Schema.Schema.Type<typeof SearchPostsRecentResponseSchema>

export const SearchSpacesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      result_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of items in the data array.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchSpacesResponse' })

export type SearchSpacesResponse = Schema.Schema.Type<typeof SearchSpacesResponseSchema>

export const SearchUsersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination token for the next page of results.' }),
      ),
      previous_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination token for the previous page of results.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchUsersResponse' })

export type SearchUsersResponse = Schema.Schema.Type<typeof SearchUsersResponseSchema>

export const SendBroadcastChatRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    relay_source: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({
        description:
          "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
      }),
    ),
    relay_user: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
      }),
    ),
    reply_to: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Message id to reply to, returned as timestamp when sent.',
      }),
    ),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'The chat message text.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['relay_source', 'relay_user', 'reply_to', 'text'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SendBroadcastChatRequest' })

export type SendBroadcastChatRequest = Schema.Schema.Type<typeof SendBroadcastChatRequestSchema>

export const SendBroadcastChatResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the chat message was sent.' }),
  timestamp: Schema.String.annotate({
    description: 'Server timestamp of the message, in nanoseconds.',
  }),
}).annotate({ identifier: 'SendBroadcastChatResponseData' })

export type SendBroadcastChatResponseData = Schema.Schema.Type<
  typeof SendBroadcastChatResponseDataSchema
>

export const SendBroadcastChatResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SendBroadcastChatResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'SendBroadcastChatResponse' })

export type SendBroadcastChatResponse = Schema.Schema.Type<typeof SendBroadcastChatResponseSchema>

export const SendChatMessageContentMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Text of the message.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))
  .annotate({ identifier: 'SendChatMessageContentMessage' })

export type SendChatMessageContentMessage = Schema.Schema.Type<
  typeof SendChatMessageContentMessageSchema
>

export const SendChatMessageContentReactionAddSchema = Schema.StructWithRest(
  Schema.Struct({
    emoji: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Emoji of the reaction.' }),
    event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'ID of the message event the reaction is on.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['emoji', 'event_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SendChatMessageContentReactionAdd' })

export type SendChatMessageContentReactionAdd = Schema.Schema.Type<
  typeof SendChatMessageContentReactionAddSchema
>

export const SendChatMessageContentReactionRemoveSchema = Schema.StructWithRest(
  Schema.Struct({
    emoji: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Emoji of the reaction.' }),
    event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'ID of the message event the reaction is on.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['emoji', 'event_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SendChatMessageContentReactionRemove' })

export type SendChatMessageContentReactionRemove = Schema.Schema.Type<
  typeof SendChatMessageContentReactionRemoveSchema
>

export const SendChatMessageContentSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      SendChatMessageContentMessageSchema.annotate({ description: 'A text message.' }),
    ),
    reaction_add: Schema.optionalKey(
      SendChatMessageContentReactionAddSchema.annotate({
        description: 'Adds a reaction to a message.',
      }),
    ),
    reaction_remove: Schema.optionalKey(
      SendChatMessageContentReactionRemoveSchema.annotate({
        description: 'Removes a reaction from a message.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['message', 'reaction_add', 'reaction_remove'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SendChatMessageContent' })

export type SendChatMessageContent = Schema.Schema.Type<typeof SendChatMessageContentSchema>

export const SendChatMessageRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown])
  .annotate({
    description: 'At least one of `encoded_message_create_event`, `content` is required.',
  })
  .annotate({ identifier: 'SendChatMessageRequest' })

export type SendChatMessageRequest = Schema.Schema.Type<typeof SendChatMessageRequestSchema>

export const SendChatMessageResponseDataSchema = Schema.Struct({
  encoded_message_event: Schema.String.annotate({
    description: 'Base64-encoded Thrift message event for the sent message.',
  }),
}).annotate({ identifier: 'SendChatMessageResponseData' })

export type SendChatMessageResponseData = Schema.Schema.Type<
  typeof SendChatMessageResponseDataSchema
>

export const SendChatMessageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SendChatMessageResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'SendChatMessageResponse' })

export type SendChatMessageResponse = Schema.Schema.Type<typeof SendChatMessageResponseSchema>

export const SendChatTypingIndicatorResponseDataSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'Whether the typing indicator was sent.' }),
}).annotate({ identifier: 'SendChatTypingIndicatorResponseData' })

export type SendChatTypingIndicatorResponseData = Schema.Schema.Type<
  typeof SendChatTypingIndicatorResponseDataSchema
>

export const SendChatTypingIndicatorResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SendChatTypingIndicatorResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'SendChatTypingIndicatorResponse' })

export type SendChatTypingIndicatorResponse = Schema.Schema.Type<
  typeof SendChatTypingIndicatorResponseSchema
>

export const StreamLabelsComplianceResponseSchema = Schema.Union([
  Schema.Struct({ data: PostLabelDataSchema }).annotate({ description: 'Tweet Label event.' }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
])
  .annotate({ description: 'Tweet label stream events.' })
  .annotate({ identifier: 'StreamLabelsComplianceResponse' })

export type StreamLabelsComplianceResponse = Schema.Schema.Type<
  typeof StreamLabelsComplianceResponseSchema
>

export const StreamLikesComplianceResponseSchema = Schema.Union([
  Schema.Struct({ data: LikeComplianceSchemaSchema }).annotate({
    description: 'Compliance event.',
  }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
])
  .annotate({ description: 'Likes compliance stream events.' })
  .annotate({ identifier: 'StreamLikesComplianceResponse' })

export type StreamLikesComplianceResponse = Schema.Schema.Type<
  typeof StreamLikesComplianceResponseSchema
>

export const StreamLikesFirehoseResponseSchema = Schema.Struct({
  data: Schema.optionalKey(LikeWithPostAuthorSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamLikesFirehoseResponse' })

export type StreamLikesFirehoseResponse = Schema.Schema.Type<
  typeof StreamLikesFirehoseResponseSchema
>

export const StreamLikesSample10ResponseSchema = Schema.Struct({
  data: Schema.optionalKey(LikeWithPostAuthorSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamLikesSample10Response' })

export type StreamLikesSample10Response = Schema.Schema.Type<
  typeof StreamLikesSample10ResponseSchema
>

export const StreamPostsComplianceResponseSchema = Schema.Union([
  Schema.Struct({ data: PostComplianceDataSchema }).annotate({ description: 'Compliance event.' }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
])
  .annotate({ description: 'Tweet compliance stream events.' })
  .annotate({ identifier: 'StreamPostsComplianceResponse' })

export type StreamPostsComplianceResponse = Schema.Schema.Type<
  typeof StreamPostsComplianceResponseSchema
>

export const StreamPostsFirehoseEnResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsFirehoseEnResponse' })

export type StreamPostsFirehoseEnResponse = Schema.Schema.Type<
  typeof StreamPostsFirehoseEnResponseSchema
>

export const StreamPostsFirehoseJaResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsFirehoseJaResponse' })

export type StreamPostsFirehoseJaResponse = Schema.Schema.Type<
  typeof StreamPostsFirehoseJaResponseSchema
>

export const StreamPostsFirehoseKoResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsFirehoseKoResponse' })

export type StreamPostsFirehoseKoResponse = Schema.Schema.Type<
  typeof StreamPostsFirehoseKoResponseSchema
>

export const StreamPostsFirehosePtResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsFirehosePtResponse' })

export type StreamPostsFirehosePtResponse = Schema.Schema.Type<
  typeof StreamPostsFirehosePtResponseSchema
>

export const StreamPostsFirehoseResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsFirehoseResponse' })

export type StreamPostsFirehoseResponse = Schema.Schema.Type<
  typeof StreamPostsFirehoseResponseSchema
>

export const StreamPostsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  matching_rules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: RuleIdSchema, tag: Schema.optionalKey(RuleTagSchema) }),
    ).annotate({ description: 'The list of rules which matched the Tweet' }),
  ),
})
  .annotate({
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  })
  .annotate({ identifier: 'StreamPostsResponse' })

export type StreamPostsResponse = Schema.Schema.Type<typeof StreamPostsResponseSchema>

export const StreamPostsSample10ResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsSample10Response' })

export type StreamPostsSample10Response = Schema.Schema.Type<
  typeof StreamPostsSample10ResponseSchema
>

export const StreamPostsSampleResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PostSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
}).annotate({ identifier: 'StreamPostsSampleResponse' })

export type StreamPostsSampleResponse = Schema.Schema.Type<typeof StreamPostsSampleResponseSchema>

export const UserComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  user: Schema.Struct({ id: UserIdSchema }),
}).annotate({ identifier: 'UserComplianceSchema' })

export type UserComplianceSchema = Schema.Schema.Type<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = Schema.Struct({
  user_protect: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserProtectComplianceSchema' })

export type UserProtectComplianceSchema = Schema.Schema.Type<
  typeof UserProtectComplianceSchemaSchema
>

export const UserUnprotectComplianceSchemaSchema = Schema.Struct({
  user_unprotect: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserUnprotectComplianceSchema' })

export type UserUnprotectComplianceSchema = Schema.Schema.Type<
  typeof UserUnprotectComplianceSchemaSchema
>

export const UserDeleteComplianceSchemaSchema = Schema.Struct({
  user_delete: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserDeleteComplianceSchema' })

export type UserDeleteComplianceSchema = Schema.Schema.Type<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = Schema.Struct({
  user_undelete: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserUndeleteComplianceSchema' })

export type UserUndeleteComplianceSchema = Schema.Schema.Type<
  typeof UserUndeleteComplianceSchemaSchema
>

export const UserSuspendComplianceSchemaSchema = Schema.Struct({
  user_suspend: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserSuspendComplianceSchema' })

export type UserSuspendComplianceSchema = Schema.Schema.Type<
  typeof UserSuspendComplianceSchemaSchema
>

export const UserUnsuspendComplianceSchemaSchema = Schema.Struct({
  user_unsuspend: UserComplianceSchemaSchema,
}).annotate({ identifier: 'UserUnsuspendComplianceSchema' })

export type UserUnsuspendComplianceSchema = Schema.Schema.Type<
  typeof UserUnsuspendComplianceSchemaSchema
>

export const UserTakedownComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  user: Schema.Struct({ id: UserIdSchema }),
  withheld_in_countries: Schema.Array(CountryCodeSchema).check(Schema.isMinLength(1)),
}).annotate({ identifier: 'UserTakedownComplianceSchema' })

export type UserTakedownComplianceSchema = Schema.Schema.Type<
  typeof UserTakedownComplianceSchemaSchema
>

export const UserWithheldComplianceSchemaSchema = Schema.Struct({
  user_withheld: UserTakedownComplianceSchemaSchema,
}).annotate({ identifier: 'UserWithheldComplianceSchema' })

export type UserWithheldComplianceSchema = Schema.Schema.Type<
  typeof UserWithheldComplianceSchemaSchema
>

export const UserScrubGeoObjectSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  up_to_tweet_id: PostIdSchema,
  user: Schema.Struct({ id: UserIdSchema }),
}).annotate({ identifier: 'UserScrubGeoObjectSchema' })

export type UserScrubGeoObjectSchema = Schema.Schema.Type<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = Schema.Struct({
  scrub_geo: UserScrubGeoObjectSchemaSchema,
}).annotate({ identifier: 'UserScrubGeoSchema' })

export type UserScrubGeoSchema = Schema.Schema.Type<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  new_value: Schema.String,
  profile_field: Schema.String,
  user: Schema.Struct({ id: UserIdSchema }),
}).annotate({ identifier: 'UserProfileModificationObjectSchema' })

export type UserProfileModificationObjectSchema = Schema.Schema.Type<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = Schema.Struct({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
}).annotate({ identifier: 'UserProfileModificationComplianceSchema' })

export type UserProfileModificationComplianceSchema = Schema.Schema.Type<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = Schema.Union([
  UserProtectComplianceSchemaSchema,
  UserUnprotectComplianceSchemaSchema,
  UserDeleteComplianceSchemaSchema,
  UserUndeleteComplianceSchemaSchema,
  UserSuspendComplianceSchemaSchema,
  UserUnsuspendComplianceSchemaSchema,
  UserWithheldComplianceSchemaSchema,
  UserScrubGeoSchemaSchema,
  UserProfileModificationComplianceSchemaSchema,
])
  .annotate({ description: 'User compliance data.' })
  .annotate({ identifier: 'UserComplianceData' })

export type UserComplianceData = Schema.Schema.Type<typeof UserComplianceDataSchema>

export const StreamUsersComplianceResponseSchema = Schema.Union([
  Schema.Struct({ data: UserComplianceDataSchema }).annotate({
    description: 'User compliance event.',
  }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
])
  .annotate({ description: 'User compliance stream events.' })
  .annotate({ identifier: 'StreamUsersComplianceResponse' })

export type StreamUsersComplianceResponse = Schema.Schema.Type<
  typeof StreamUsersComplianceResponseSchema
>

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'UnarchiveChatConversationActionSignaturesMessageEventSignature' })

export type UnarchiveChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UnarchiveChatConversationActionSignatures' })

export type UnarchiveChatConversationActionSignatures = Schema.Schema.Type<
  typeof UnarchiveChatConversationActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({
    identifier: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature',
  })

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature =
  Schema.Schema.Type<
    typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema
  >

export const UnarchiveChatConversationLegacyActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UnarchiveChatConversationLegacyActionSignatures' })

export type UnarchiveChatConversationLegacyActionSignatures = Schema.Schema.Type<
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(UnarchiveChatConversationLegacyActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UnarchiveChatConversationLegacyRequest' })

export type UnarchiveChatConversationLegacyRequest = Schema.Schema.Type<
  typeof UnarchiveChatConversationLegacyRequestSchema
>

export const UnarchiveChatConversationLegacyResponseDataSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
}).annotate({ identifier: 'UnarchiveChatConversationLegacyResponseData' })

export type UnarchiveChatConversationLegacyResponseData = Schema.Schema.Type<
  typeof UnarchiveChatConversationLegacyResponseDataSchema
>

export const UnarchiveChatConversationLegacyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnarchiveChatConversationLegacyResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnarchiveChatConversationLegacyResponse' })

export type UnarchiveChatConversationLegacyResponse = Schema.Schema.Type<
  typeof UnarchiveChatConversationLegacyResponseSchema
>

export const UnarchiveChatConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(UnarchiveChatConversationActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UnarchiveChatConversationRequest' })

export type UnarchiveChatConversationRequest = Schema.Schema.Type<
  typeof UnarchiveChatConversationRequestSchema
>

export const UnarchiveChatConversationResponseDataSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'Whether the conversation is archived for the authenticated user.',
  }),
}).annotate({ identifier: 'UnarchiveChatConversationResponseData' })

export type UnarchiveChatConversationResponseData = Schema.Schema.Type<
  typeof UnarchiveChatConversationResponseDataSchema
>

export const UnarchiveChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnarchiveChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnarchiveChatConversationResponse' })

export type UnarchiveChatConversationResponse = Schema.Schema.Type<
  typeof UnarchiveChatConversationResponseSchema
>

export const UnblockUsersDmsResponseDataSchema = Schema.Struct({
  blocked: Schema.Boolean.annotate({
    description: 'Indicates whether the target user is DM-blocked.',
  }),
}).annotate({ identifier: 'UnblockUsersDmsResponseData' })

export type UnblockUsersDmsResponseData = Schema.Schema.Type<
  typeof UnblockUsersDmsResponseDataSchema
>

export const UnblockUsersDmsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnblockUsersDmsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnblockUsersDmsResponse' })

export type UnblockUsersDmsResponse = Schema.Schema.Type<typeof UnblockUsersDmsResponseSchema>

export const UnfollowListResponseDataSchema = Schema.Struct({
  following: Schema.Boolean.annotate({
    description: 'Indicates whether the user is following the List.',
  }),
}).annotate({ identifier: 'UnfollowListResponseData' })

export type UnfollowListResponseData = Schema.Schema.Type<typeof UnfollowListResponseDataSchema>

export const UnfollowListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnfollowListResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnfollowListResponse' })

export type UnfollowListResponse = Schema.Schema.Type<typeof UnfollowListResponseSchema>

export const UnfollowUserResponseDataSchema = Schema.Struct({
  following: Schema.Boolean.annotate({ description: 'Whether the user is followed.' }),
}).annotate({ identifier: 'UnfollowUserResponseData' })

export type UnfollowUserResponseData = Schema.Schema.Type<typeof UnfollowUserResponseDataSchema>

export const UnfollowUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnfollowUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnfollowUserResponse' })

export type UnfollowUserResponse = Schema.Schema.Type<typeof UnfollowUserResponseSchema>

export const UnlikePostResponseDataSchema = Schema.Struct({
  liked: Schema.Boolean.annotate({ description: 'Whether the Post is liked.' }),
}).annotate({ identifier: 'UnlikePostResponseData' })

export type UnlikePostResponseData = Schema.Schema.Type<typeof UnlikePostResponseDataSchema>

export const UnlikePostResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnlikePostResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnlikePostResponse' })

export type UnlikePostResponse = Schema.Schema.Type<typeof UnlikePostResponseSchema>

export const UnmuteBroadcastChatUserResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the user is muted in this broadcast chat.',
  }),
}).annotate({ identifier: 'UnmuteBroadcastChatUserResponseData' })

export type UnmuteBroadcastChatUserResponseData = Schema.Schema.Type<
  typeof UnmuteBroadcastChatUserResponseDataSchema
>

export const UnmuteBroadcastChatUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnmuteBroadcastChatUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnmuteBroadcastChatUserResponse' })

export type UnmuteBroadcastChatUserResponse = Schema.Schema.Type<
  typeof UnmuteBroadcastChatUserResponseSchema
>

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'UnmuteChatConversationActionSignaturesMessageEventSignature' })

export type UnmuteChatConversationActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnmuteChatConversationActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UnmuteChatConversationActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UnmuteChatConversationActionSignatures' })

export type UnmuteChatConversationActionSignatures = Schema.Schema.Type<
  typeof UnmuteChatConversationActionSignaturesSchema
>

export const UnmuteChatConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(UnmuteChatConversationActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UnmuteChatConversationRequest' })

export type UnmuteChatConversationRequest = Schema.Schema.Type<
  typeof UnmuteChatConversationRequestSchema
>

export const UnmuteChatConversationResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the conversation is muted for the authenticated user.',
  }),
}).annotate({ identifier: 'UnmuteChatConversationResponseData' })

export type UnmuteChatConversationResponseData = Schema.Schema.Type<
  typeof UnmuteChatConversationResponseDataSchema
>

export const UnmuteChatConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnmuteChatConversationResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnmuteChatConversationResponse' })

export type UnmuteChatConversationResponse = Schema.Schema.Type<
  typeof UnmuteChatConversationResponseSchema
>

export const UnmuteChatUserResponseDataSchema = Schema.Struct({
  muted: Schema.Boolean.annotate({
    description: 'Whether the user is muted in this broadcast chat.',
  }),
}).annotate({ identifier: 'UnmuteChatUserResponseData' })

export type UnmuteChatUserResponseData = Schema.Schema.Type<typeof UnmuteChatUserResponseDataSchema>

export const UnmuteChatUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnmuteChatUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnmuteChatUserResponse' })

export type UnmuteChatUserResponse = Schema.Schema.Type<typeof UnmuteChatUserResponseSchema>

export const UnmuteUserResponseDataSchema = Schema.Struct({
  muting: Schema.Boolean.annotate({ description: 'Whether the user is muted.' }),
}).annotate({ identifier: 'UnmuteUserResponseData' })

export type UnmuteUserResponseData = Schema.Schema.Type<typeof UnmuteUserResponseDataSchema>

export const UnmuteUserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnmuteUserResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnmuteUserResponse' })

export type UnmuteUserResponse = Schema.Schema.Type<typeof UnmuteUserResponseSchema>

export const UnpinListResponseDataSchema = Schema.Struct({
  pinned: Schema.Boolean.annotate({
    description: 'Indicates whether the List is pinned by the authenticated user.',
  }),
}).annotate({ identifier: 'UnpinListResponseData' })

export type UnpinListResponseData = Schema.Schema.Type<typeof UnpinListResponseDataSchema>

export const UnpinListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnpinListResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnpinListResponse' })

export type UnpinListResponse = Schema.Schema.Type<typeof UnpinListResponseSchema>

export const UnrepostPostResponseDataSchema = Schema.Struct({
  retweeted: Schema.Boolean.annotate({ description: 'Whether the Post is reposted.' }),
}).annotate({ identifier: 'UnrepostPostResponseData' })

export type UnrepostPostResponseData = Schema.Schema.Type<typeof UnrepostPostResponseDataSchema>

export const UnrepostPostResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UnrepostPostResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UnrepostPostResponse' })

export type UnrepostPostResponse = Schema.Schema.Type<typeof UnrepostPostResponseSchema>

export const UpdateActivitySubscriptionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['tag', 'webhook_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateActivitySubscriptionRequest' })

export type UpdateActivitySubscriptionRequest = Schema.Schema.Type<
  typeof UpdateActivitySubscriptionRequestSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional keyword filter.' }),
    ),
    qualifiers: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'User the subscription is scoped to.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['direction', 'keyword', 'qualifiers', 'user_id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateActivitySubscriptionResponseDataSubscriptionFilter' })

export type UpdateActivitySubscriptionResponseDataSubscriptionFilter = Schema.Schema.Type<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription creation time.' }),
    ),
    event_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Activity event type in dot notation.' }),
    ),
    expires_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription expiration time.' }),
    ),
    filter: Schema.optionalKey(
      UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema.annotate({
        description: 'Subscription filter.',
      }),
    ),
    subscription_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional caller-defined tag.' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ description: 'Subscription last-update time.' }),
    ),
    webhook_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Webhook receiving the subscription events.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created_at',
          'event_type',
          'expires_at',
          'filter',
          'subscription_id',
          'tag',
          'updated_at',
          'webhook_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateActivitySubscriptionResponseDataSubscription' })

export type UpdateActivitySubscriptionResponseDataSubscription = Schema.Schema.Type<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema
>

export const UpdateActivitySubscriptionResponseDataSchema = Schema.Struct({
  subscription: Schema.optionalKey(UpdateActivitySubscriptionResponseDataSubscriptionSchema),
  total_subscriptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total active subscriptions for the instance.',
    }),
  ),
}).annotate({ identifier: 'UpdateActivitySubscriptionResponseData' })

export type UpdateActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof UpdateActivitySubscriptionResponseDataSchema
>

export const UpdateActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateActivitySubscriptionResponse' })

export type UpdateActivitySubscriptionResponse = Schema.Schema.Type<
  typeof UpdateActivitySubscriptionResponseSchema
>

export const UpdateBotRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'New display name.' }),
    ),
    dm_permission: Schema.optionalKey(
      Schema.Literals(['everyone', 'premium', 'no_one']).annotate({
        description:
          "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
      }),
    ),
    handle: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_]{5,15}$/),
        Schema.makeFilter((input) => [...input].length >= 5, {
          expected: 'a string of at least 5 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ).annotate({
        description:
          'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['display_name', 'dm_permission', 'handle'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateBotRequest' })

export type UpdateBotRequest = Schema.Schema.Type<typeof UpdateBotRequestSchema>

export const UpdateBotResponseDataSchema = Schema.Struct({
  updated: Schema.Boolean.annotate({ description: 'Whether the bot was updated.' }),
}).annotate({ identifier: 'UpdateBotResponseData' })

export type UpdateBotResponseData = Schema.Schema.Type<typeof UpdateBotResponseDataSchema>

export const UpdateBotResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateBotResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateBotResponse' })

export type UpdateBotResponse = Schema.Schema.Type<typeof UpdateBotResponseSchema>

export const UpdateBroadcastRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    chat_option: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(6),
      ).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'New broadcast title.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['chat_option', 'live_category_id', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateBroadcastRequest' })

export type UpdateBroadcastRequest = Schema.Schema.Type<typeof UpdateBroadcastRequestSchema>

export const UpdateBroadcastResponseDataSchema = Schema.Struct({
  broadcast_id: Schema.String.annotate({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    }),
  ),
  id: Schema.String.annotate({ description: 'Broadcast id.' }),
  language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
  live_category_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The broadcast's live category. Missing when it has none.",
    }),
  ),
  media_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media key of the broadcast.' }),
  ),
  share_url: Schema.String.annotate({ description: "The broadcast's watch page." }),
  start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  state: Schema.String.annotate({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
  tweet_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    }),
  ),
}).annotate({ identifier: 'UpdateBroadcastResponseData' })

export type UpdateBroadcastResponseData = Schema.Schema.Type<
  typeof UpdateBroadcastResponseDataSchema
>

export const UpdateBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateBroadcastResponse' })

export type UpdateBroadcastResponse = Schema.Schema.Type<typeof UpdateBroadcastResponseSchema>

export const UpdateBroadcastStateRequestSchema = Schema.Struct({
  chat_option: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Not allowed with `END`.' }),
  ),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Not allowed with `END`.' })),
  should_not_tweet: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Not allowed with `END`.' }),
  ),
  state: Schema.String.annotate({ description: '`END`. `PUBLISH` is not supported.' }),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Not allowed with `END`.' })),
}).annotate({ identifier: 'UpdateBroadcastStateRequest' })

export type UpdateBroadcastStateRequest = Schema.Schema.Type<
  typeof UpdateBroadcastStateRequestSchema
>

export const UpdateBroadcastStateResponseDataSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Broadcast id.' }),
  state: Schema.String.annotate({ description: 'Always `ENDED`.' }),
}).annotate({ identifier: 'UpdateBroadcastStateResponseData' })

export type UpdateBroadcastStateResponseData = Schema.Schema.Type<
  typeof UpdateBroadcastStateResponseDataSchema
>

export const UpdateBroadcastStateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateBroadcastStateResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateBroadcastStateResponse' })

export type UpdateBroadcastStateResponse = Schema.Schema.Type<
  typeof UpdateBroadcastStateResponseSchema
>

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({
    identifier: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature',
  })

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature =
  Schema.Schema.Type<
    typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationMessageTtlActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UpdateChatConversationMessageTtlActionSignatures' })

export type UpdateChatConversationMessageTtlActionSignatures = Schema.Schema.Type<
  typeof UpdateChatConversationMessageTtlActionSignaturesSchema
>

export const UpdateChatConversationMessageTtlRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(UpdateChatConversationMessageTtlActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    message_ttl_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'How long new messages last, in milliseconds.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action_signatures', 'message_ttl_ms'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateChatConversationMessageTtlRequest' })

export type UpdateChatConversationMessageTtlRequest = Schema.Schema.Type<
  typeof UpdateChatConversationMessageTtlRequestSchema
>

export const UpdateChatConversationMessageTtlResponseDataSchema = Schema.Struct({
  updated: Schema.Boolean.annotate({ description: 'Whether the message lifetime was set.' }),
}).annotate({ identifier: 'UpdateChatConversationMessageTtlResponseData' })

export type UpdateChatConversationMessageTtlResponseData = Schema.Schema.Type<
  typeof UpdateChatConversationMessageTtlResponseDataSchema
>

export const UpdateChatConversationMessageTtlResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateChatConversationMessageTtlResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateChatConversationMessageTtlResponse' })

export type UpdateChatConversationMessageTtlResponse = Schema.Schema.Type<
  typeof UpdateChatConversationMessageTtlResponseSchema
>

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({
    identifier: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature',
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature =
  Schema.Schema.Type<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema.annotate(
      { description: 'Message event signature supplied with an action signature.' },
    ),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UpdateChatConversationScreenCaptureBlockingActionSignatures' })

export type UpdateChatConversationScreenCaptureBlockingActionSignatures = Schema.Schema.Type<
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({
    identifier: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature',
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature =
  Schema.Schema.Type<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema.annotate(
      { description: 'Message event signature supplied with an action signature.' },
    ),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UpdateChatConversationScreenCaptureDetectionActionSignatures' })

export type UpdateChatConversationScreenCaptureDetectionActionSignatures = Schema.Schema.Type<
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({ description: 'At least one of `blocking`, `detection` is required.' })
  .annotate({ identifier: 'UpdateChatConversationScreenCaptureRequest' })

export type UpdateChatConversationScreenCaptureRequest = Schema.Schema.Type<
  typeof UpdateChatConversationScreenCaptureRequestSchema
>

export const UpdateChatConversationScreenCaptureResponseDataSchema = Schema.Struct({
  blocking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The screenshot blocking setting, when changed.' }),
  ),
  detection: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The screenshot detection setting, when changed.' }),
  ),
}).annotate({ identifier: 'UpdateChatConversationScreenCaptureResponseData' })

export type UpdateChatConversationScreenCaptureResponseData = Schema.Schema.Type<
  typeof UpdateChatConversationScreenCaptureResponseDataSchema
>

export const UpdateChatConversationScreenCaptureResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateChatConversationScreenCaptureResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateChatConversationScreenCaptureResponse' })

export type UpdateChatConversationScreenCaptureResponse = Schema.Schema.Type<
  typeof UpdateChatConversationScreenCaptureResponseSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier: 'UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = Schema.Struct({
  message_signing_key_info_list: Schema.optionalKey(
    Schema.Array(
      UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    ).annotate({ description: 'List of signing key information for message verification.' }),
  ),
  public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the public key used for signing.',
  }),
  signature: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The signature of the message event.' }),
  signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'The version of the signature algorithm.',
  }),
  signing_public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key used for signing.' }),
  ),
}).annotate({ identifier: 'UpdateChatGroupActionSignaturesMessageEventSignature' })

export type UpdateChatGroupActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: UpdateChatGroupActionSignaturesMessageEventSignatureSchema.annotate({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UpdateChatGroupActionSignatures' })

export type UpdateChatGroupActionSignatures = Schema.Schema.Type<
  typeof UpdateChatGroupActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Schema.Struct({
    member_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The member ID associated with this signing key.' }),
    ),
    public_key_version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the public key.' }),
    ),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The signing public key.' }),
    ),
  }).annotate({
    identifier:
      'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Schema.Schema.Type<
    typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema =
  Schema.Struct({
    message_signing_key_info_list: Schema.optionalKey(
      Schema.Array(
        UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      ).annotate({ description: 'List of signing key information for message verification.' }),
    ),
    public_key_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the public key used for signing.',
    }),
    signature: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The signature of the message event.' }),
    signature_version: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The public key used for signing.' }),
    ),
  }).annotate({ identifier: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature' })

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature = Schema.Schema.Type<
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = Schema.Struct({
  encoded_message_event_detail: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9+\/=_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema.annotate({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    }),
  ),
}).annotate({ identifier: 'UpdateChatGroupAdminSettingsActionSignatures' })

export type UpdateChatGroupAdminSettingsActionSignatures = Schema.Schema.Type<
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({
    description:
      'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
  })
  .annotate({ identifier: 'UpdateChatGroupAdminSettingsRequest' })

export type UpdateChatGroupAdminSettingsRequest = Schema.Schema.Type<
  typeof UpdateChatGroupAdminSettingsRequestSchema
>

export const UpdateChatGroupAdminSettingsResponseDataSchema = Schema.Struct({
  updated: Schema.Boolean.annotate({ description: 'Whether the admin settings were updated.' }),
}).annotate({ identifier: 'UpdateChatGroupAdminSettingsResponseData' })

export type UpdateChatGroupAdminSettingsResponseData = Schema.Schema.Type<
  typeof UpdateChatGroupAdminSettingsResponseDataSchema
>

export const UpdateChatGroupAdminSettingsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateChatGroupAdminSettingsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateChatGroupAdminSettingsResponse' })

export type UpdateChatGroupAdminSettingsResponse = Schema.Schema.Type<
  typeof UpdateChatGroupAdminSettingsResponseSchema
>

export const UpdateChatGroupConversationParticipantKeysSchema = Schema.Struct({
  encrypted_conversation_key: Schema.String.annotate({
    description: "Conversation key encrypted with this participant's public key.",
  }),
  public_key_version: Schema.String.annotate({
    description: "Version of the participant's public key used for encryption.",
  }),
  user_id: Schema.String.annotate({ description: 'Participant user ID.' }),
}).annotate({ identifier: 'UpdateChatGroupConversationParticipantKeys' })

export type UpdateChatGroupConversationParticipantKeys = Schema.Schema.Type<
  typeof UpdateChatGroupConversationParticipantKeysSchema
>

export const UpdateChatGroupRotatedPmkBundleSchema = Schema.Struct({
  base64_encoded_encrypted_edit_message_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    }),
  ),
  base64_encoded_encrypted_message_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    }),
  ),
  base64_encoded_encrypted_pmk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    }),
  ),
  message_sequence_id: Schema.String.annotate({
    description: 'Sequence ID of the message the key belongs to.',
  }),
  pme_sequence_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Sequence ID of the key's origin event." }),
  ),
}).annotate({ identifier: 'UpdateChatGroupRotatedPmkBundle' })

export type UpdateChatGroupRotatedPmkBundle = Schema.Schema.Type<
  typeof UpdateChatGroupRotatedPmkBundleSchema
>

export const UpdateChatGroupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_signatures: Schema.optionalKey(
      Schema.Array(UpdateChatGroupActionSignaturesSchema).annotate({
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    base64_encoded_key_rotation: Schema.optionalKey(
      Schema.String.annotate({ description: 'Base64-encoded key rotation payload.' }),
    ),
    conversation_key_version: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'Version of the conversation key the values are encrypted with.',
    }),
    conversation_participant_keys: Schema.optionalKey(
      Schema.Array(UpdateChatGroupConversationParticipantKeysSchema).annotate({
        description: 'Encrypted conversation keys for each participant.',
      }),
    ),
    group_avatar_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encrypted group avatar URL.' }),
    ),
    group_description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encrypted group description.' }),
    ),
    group_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encrypted group name.' }),
    ),
    modified_fields: Schema.Array(
      Schema.Literals(['group_name', 'group_avatar_url', 'group_description']),
    )
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The group values this request changes.' }),
    rotated_pmk_bundle: Schema.optionalKey(
      Schema.Array(UpdateChatGroupRotatedPmkBundleSchema).annotate({
        description: 'Pin keys re-wrapped with the rotated conversation key.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'action_signatures',
          'base64_encoded_key_rotation',
          'conversation_key_version',
          'conversation_participant_keys',
          'group_avatar_url',
          'group_description',
          'group_name',
          'modified_fields',
          'rotated_pmk_bundle',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateChatGroupRequest' })

export type UpdateChatGroupRequest = Schema.Schema.Type<typeof UpdateChatGroupRequestSchema>

export const UpdateChatGroupResponseDataSchema = Schema.Struct({
  conversation_key_change_sequence_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sequence ID of the key change, when the edit rotated the key.',
    }),
  ),
  updated: Schema.Boolean.annotate({ description: 'Whether the group was updated.' }),
}).annotate({ identifier: 'UpdateChatGroupResponseData' })

export type UpdateChatGroupResponseData = Schema.Schema.Type<
  typeof UpdateChatGroupResponseDataSchema
>

export const UpdateChatGroupResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateChatGroupResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateChatGroupResponse' })

export type UpdateChatGroupResponse = Schema.Schema.Type<typeof UpdateChatGroupResponseSchema>

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    accept_calls_from_addressbook: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user accepts calls from address-book contacts.',
      }),
    ),
    accept_calls_from_everyone: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the user accepts calls from anyone.' }),
    ),
    accept_calls_from_following: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user accepts calls from accounts they follow.',
      }),
    ),
    accept_calls_from_verified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user accepts calls from verified accounts.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accept_calls_from_addressbook',
          'accept_calls_from_everyone',
          'accept_calls_from_following',
          'accept_calls_from_verified',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateChatSettingsAvSettingsAvCallPermissions' })

export type UpdateChatSettingsAvSettingsAvCallPermissions = Schema.Schema.Type<
  typeof UpdateChatSettingsAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsAvSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    av_call_permissions: Schema.optionalKey(
      UpdateChatSettingsAvSettingsAvCallPermissionsSchema.annotate({
        description: 'Who may place audio or video calls to the user.',
      }),
    ),
    has_av_calls_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'av_call_permissions',
          'has_av_calls_enabled',
          'has_enhanced_call_privacy_enabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateChatSettingsAvSettings' })

export type UpdateChatSettingsAvSettings = Schema.Schema.Type<
  typeof UpdateChatSettingsAvSettingsSchema
>

export const UpdateChatSettingsRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({
    description:
      'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
  })
  .annotate({ identifier: 'UpdateChatSettingsRequest' })

export type UpdateChatSettingsRequest = Schema.Schema.Type<typeof UpdateChatSettingsRequestSchema>

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema =
  Schema.StructWithRest(
    Schema.Struct({
      accept_calls_from_addressbook: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the user accepts calls from address-book contacts.',
        }),
      ),
      accept_calls_from_everyone: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the user accepts calls from anyone.' }),
      ),
      accept_calls_from_following: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the user accepts calls from accounts they follow.',
        }),
      ),
      accept_calls_from_verified: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the user accepts calls from verified accounts.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'accept_calls_from_addressbook',
            'accept_calls_from_everyone',
            'accept_calls_from_following',
            'accept_calls_from_verified',
          ].includes(key),
        ),
      ),
    )
    .annotate({ identifier: 'UpdateChatSettingsResponseDataAvSettingsAvCallPermissions' })

export type UpdateChatSettingsResponseDataAvSettingsAvCallPermissions = Schema.Schema.Type<
  typeof UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsResponseDataAvSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    av_call_permissions: Schema.optionalKey(
      UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema.annotate({
        description: 'Who may place audio or video calls to the user.',
      }),
    ),
    has_av_calls_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'av_call_permissions',
          'has_av_calls_enabled',
          'has_enhanced_call_privacy_enabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateChatSettingsResponseDataAvSettings' })

export type UpdateChatSettingsResponseDataAvSettings = Schema.Schema.Type<
  typeof UpdateChatSettingsResponseDataAvSettingsSchema
>

export const UpdateChatSettingsResponseDataSchema = Schema.Struct({
  allow_dms_from: Schema.optionalKey(
    Schema.Literals(['all', 'verified', 'following']).annotate({
      description:
        "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
    }),
  ),
  always_allow_dms_from_subscribers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    }),
  ),
  av_settings: Schema.optionalKey(
    UpdateChatSettingsResponseDataAvSettingsSchema.annotate({
      description: 'Audio and video call settings.',
    }),
  ),
  dm_quality_filter: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
    }),
  ),
  dm_receipt_settings: Schema.optionalKey(
    Schema.Literals(['all_enabled', 'all_disabled']).annotate({
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
    }),
  ),
}).annotate({ identifier: 'UpdateChatSettingsResponseData' })

export type UpdateChatSettingsResponseData = Schema.Schema.Type<
  typeof UpdateChatSettingsResponseDataSchema
>

export const UpdateChatSettingsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateChatSettingsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateChatSettingsResponse' })

export type UpdateChatSettingsResponse = Schema.Schema.Type<typeof UpdateChatSettingsResponseSchema>

export const UpdateListsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: 'New description for the List (up to 100 characters).' }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).annotate({ description: 'New name for the List (1-25 characters).' }),
    ),
    private: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the List is private.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name', 'private'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateListsRequest' })

export type UpdateListsRequest = Schema.Schema.Type<typeof UpdateListsRequestSchema>

export const UpdateListsResponseDataSchema = Schema.Struct({
  updated: Schema.Boolean.annotate({ description: 'Indicates whether the List was updated.' }),
}).annotate({ identifier: 'UpdateListsResponseData' })

export type UpdateListsResponseData = Schema.Schema.Type<typeof UpdateListsResponseDataSchema>

export const UpdateListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateListsResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateListsResponse' })

export type UpdateListsResponse = Schema.Schema.Type<typeof UpdateListsResponseSchema>

export const UpdateMediaInLibraryMonetizationSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_countries: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z]{2}$/))).annotate({
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt()))
        .check(Schema.isMaxLength(2))
        .annotate({
          description:
            'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_countries',
          'blocked_advertiser_category_ids',
          'blocked_advertiser_ids',
          'enabled',
          'program_id',
          'video_category_ids',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateMediaInLibraryMonetization' })

export type UpdateMediaInLibraryMonetization = Schema.Schema.Type<
  typeof UpdateMediaInLibraryMonetizationSchema
>

export const UpdateMediaInLibraryRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Description shown with the video in the player card.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label of the item in the library.' }),
  ),
  monetization: Schema.optionalKey(
    UpdateMediaInLibraryMonetizationSchema.annotate({
      description: 'Monetization settings. Videos only.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the item in the library.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({ description: 'Title shown with the video in the player card.' }),
  ),
}).annotate({ identifier: 'UpdateMediaInLibraryRequest' })

export type UpdateMediaInLibraryRequest = Schema.Schema.Type<
  typeof UpdateMediaInLibraryRequestSchema
>

export const UpdateMediaInLibraryResponseDataSchema = Schema.Struct({
  updated: Schema.Boolean.annotate({ description: 'Whether the library item was updated.' }),
}).annotate({ identifier: 'UpdateMediaInLibraryResponseData' })

export type UpdateMediaInLibraryResponseData = Schema.Schema.Type<
  typeof UpdateMediaInLibraryResponseDataSchema
>

export const UpdateMediaInLibraryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateMediaInLibraryResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateMediaInLibraryResponse' })

export type UpdateMediaInLibraryResponse = Schema.Schema.Type<
  typeof UpdateMediaInLibraryResponseSchema
>

export const UpdateRulesAddSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional caller-defined label for the rule.' }),
    ),
    value: Schema.String.annotate({ description: 'Rule filter expression.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag', 'value'].includes(key))),
  )
  .annotate({ identifier: 'UpdateRulesAdd' })

export type UpdateRulesAdd = Schema.Schema.Type<typeof UpdateRulesAddSchema>

export const UpdateRulesDeleteSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])).annotate({
        description: 'Rule ids (Snowflake external ids) to delete.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Rule values to delete.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ids', 'values'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateRulesDelete' })

export type UpdateRulesDelete = Schema.Schema.Type<typeof UpdateRulesDeleteSchema>

export const UpdateRulesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    add: Schema.optionalKey(
      Schema.Array(UpdateRulesAddSchema).annotate({ description: 'Rules to add.' }),
    ),
    delete: Schema.optionalKey(
      UpdateRulesDeleteSchema.annotate({ description: 'Rules to delete by id or by value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['add', 'delete'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateRulesRequest' })

export type UpdateRulesRequest = Schema.Schema.Type<typeof UpdateRulesRequestSchema>

export const UpdateRulesResponseDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier of the rule.' })),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional caller-defined label for the rule.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: "The rule's filter expression." }),
  ),
}).annotate({ identifier: 'UpdateRulesResponseData' })

export type UpdateRulesResponseData = Schema.Schema.Type<typeof UpdateRulesResponseDataSchema>

export const UpdateRulesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UpdateRulesResponseDataSchema)),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
  meta: Schema.optionalKey(
    Schema.Struct({
      sent: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
}).annotate({ identifier: 'UpdateRulesResponse' })

export type UpdateRulesResponse = Schema.Schema.Type<typeof UpdateRulesResponseSchema>

export const UpdateScheduledBroadcastRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable replay.' }),
    ),
    chat_option: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
    is_locked: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Lock the broadcast.' })),
    locale: Schema.optionalKey(Schema.String.annotate({ description: 'Locale.' })),
    manual_publish: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    roll_forward: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Deprecated: recurring schedules are being retired and `true` will be rejected.',
      }),
    ),
    scheduled_broadcast_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'Numeric scheduler id from create/list/get.',
    }),
    scheduled_end_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'End time, ms since Unix epoch (decimal string).',
    }),
    scheduled_start_ms: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
      }),
    ),
    thumbnail_media_id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title / status text.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'chat_option',
          'description',
          'is_locked',
          'locale',
          'manual_publish',
          'roll_forward',
          'scheduled_broadcast_id',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'source_id',
          'thumbnail_media_id',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateScheduledBroadcastRequest' })

export type UpdateScheduledBroadcastRequest = Schema.Schema.Type<
  typeof UpdateScheduledBroadcastRequestSchema
>

export const UpdateScheduledBroadcastResponseDataSchema = Schema.Struct({
  available_for_replay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether replay is enabled.' }),
  ),
  broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
    }),
  ),
  chat_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Optional description.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'Optional locale.' })),
  manual_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    }),
  ),
  recurring_schedule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  scheduled_broadcast_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Numeric scheduler id. Required in the update request body.',
    }),
  ),
  scheduled_end_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  scheduled_start_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    }),
  ),
  telecast_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: always null for new schedules.' }),
  ),
  thumbnail_media_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional pre-live slate media id.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title / status text.' }),
  ),
}).annotate({ identifier: 'UpdateScheduledBroadcastResponseData' })

export type UpdateScheduledBroadcastResponseData = Schema.Schema.Type<
  typeof UpdateScheduledBroadcastResponseDataSchema
>

export const UpdateScheduledBroadcastResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateScheduledBroadcastResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateScheduledBroadcastResponse' })

export type UpdateScheduledBroadcastResponse = Schema.Schema.Type<
  typeof UpdateScheduledBroadcastResponseSchema
>

export const UpdateScheduledCallRequestSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
])
  .annotate({
    description:
      'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
  })
  .annotate({ identifier: 'UpdateScheduledCallRequest' })

export type UpdateScheduledCallRequest = Schema.Schema.Type<typeof UpdateScheduledCallRequestSchema>

export const UpdateScheduledCallResponseDataSchema = Schema.StructWithRest(
  Schema.Struct({
    updated: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the scheduled call was changed.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['updated'].includes(key))))
  .annotate({ identifier: 'UpdateScheduledCallResponseData' })

export type UpdateScheduledCallResponseData = Schema.Schema.Type<
  typeof UpdateScheduledCallResponseDataSchema
>

export const UpdateScheduledCallResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateScheduledCallResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateScheduledCallResponse' })

export type UpdateScheduledCallResponse = Schema.Schema.Type<
  typeof UpdateScheduledCallResponseSchema
>

export const UpdateSourceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'New label for the source.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'UpdateSourceRequest' })

export type UpdateSourceRequest = Schema.Schema.Type<typeof UpdateSourceRequestSchema>

export const UpdateSourceResponseDataSchema = Schema.Struct({
  created_at_ms: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Creation time, milliseconds since Unix epoch (decimal string).',
    }),
  ),
  id: Schema.String.annotate({
    description:
      'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  }),
  is_stream_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether an encoder is currently sending video to the source.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    }),
  ),
  rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'Ingest URL.' })),
  rtmps_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    }),
  ),
}).annotate({ identifier: 'UpdateSourceResponseData' })

export type UpdateSourceResponseData = Schema.Schema.Type<typeof UpdateSourceResponseDataSchema>

export const UpdateSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateSourceResponse' })

export type UpdateSourceResponse = Schema.Schema.Type<typeof UpdateSourceResponseSchema>

export const UpdateUserBroadcastStateRequestSchema = Schema.Struct({
  chat_option: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast language. `PUBLISH` only.' }),
  ),
  should_not_tweet: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
      description:
        'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
    }),
  ),
  state: Schema.String.annotate({ description: '`PUBLISH` or `END`.' }),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Broadcast title. `PUBLISH` only.' }),
  ),
}).annotate({ identifier: 'UpdateUserBroadcastStateRequest' })

export type UpdateUserBroadcastStateRequest = Schema.Schema.Type<
  typeof UpdateUserBroadcastStateRequestSchema
>

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = Schema.StructWithRest(
  Schema.Struct({
    available_for_replay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast id.' })),
    chat_option: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'End time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video height in pixels.' }),
    ),
    id: Schema.String.annotate({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Thumbnail URL.' })),
    image_url_medium: Schema.optionalKey(
      Schema.String.annotate({ description: 'Medium thumbnail URL.' }),
    ),
    image_url_small: Schema.optionalKey(
      Schema.String.annotate({ description: 'Small thumbnail URL.' }),
    ),
    is_high_latency: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast language.' })),
    media_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Numeric media id from `media_key`.' }),
    ),
    media_key: Schema.optionalKey(
      Schema.String.annotate({ description: "Media key of the broadcast's video." }),
    ),
    scheduled_end_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Broadcast title.' })),
    total_watched: Schema.optionalKey(
      Schema.String.annotate({ description: 'Total viewers (decimal string).' }),
    ),
    total_watching: Schema.optionalKey(
      Schema.String.annotate({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Schema.optionalKey(
      Schema.String.annotate({ description: "Owner's user id." }),
    ),
    updated_at_ms: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Video width in pixels.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'available_for_replay',
          'broadcast_id',
          'chat_option',
          'created_at_ms',
          'end_ms',
          'height',
          'id',
          'image_url',
          'image_url_medium',
          'image_url_small',
          'is_high_latency',
          'language',
          'media_id',
          'media_key',
          'scheduled_end_ms',
          'scheduled_start_ms',
          'start_ms',
          'state',
          'status',
          'total_watched',
          'total_watching',
          'tweet_id',
          'twitter_user_id',
          'updated_at_ms',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateUserBroadcastStateResponseDataBroadcast' })

export type UpdateUserBroadcastStateResponseDataBroadcast = Schema.Schema.Type<
  typeof UpdateUserBroadcastStateResponseDataBroadcastSchema
>

export const UpdateUserBroadcastStateResponseDataSchema = Schema.Struct({
  broadcast: Schema.optionalKey(
    UpdateUserBroadcastStateResponseDataBroadcastSchema.annotate({
      description: 'The published broadcast, on `PUBLISH`.',
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '`true` once `END` succeeds.' }),
  ),
  tweet_error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
    }),
  ),
}).annotate({ identifier: 'UpdateUserBroadcastStateResponseData' })

export type UpdateUserBroadcastStateResponseData = Schema.Schema.Type<
  typeof UpdateUserBroadcastStateResponseDataSchema
>

export const UpdateUserBroadcastStateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateUserBroadcastStateResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateUserBroadcastStateResponse' })

export type UpdateUserBroadcastStateResponse = Schema.Schema.Type<
  typeof UpdateUserBroadcastStateResponseSchema
>

export const UpdateUserSourceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'New label for the source.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'UpdateUserSourceRequest' })

export type UpdateUserSourceRequest = Schema.Schema.Type<typeof UpdateUserSourceRequestSchema>

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateUserSourceResponseDataSourceCreationOrigin' })

export type UpdateUserSourceResponseDataSourceCreationOrigin = Schema.Schema.Type<
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema
>

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric value.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'original_name', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UpdateUserSourceResponseDataSourceVideoService' })

export type UpdateUserSourceResponseDataSourceVideoService = Schema.Schema.Type<
  typeof UpdateUserSourceResponseDataSourceVideoServiceSchema
>

export const UpdateUserSourceResponseDataSourceSchema = Schema.StructWithRest(
  Schema.Struct({
    creation_origin: Schema.optionalKey(
      UpdateUserSourceResponseDataSourceCreationOriginSchema.annotate({
        description:
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
      }),
    ),
    creation_time: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Creation time, ms since Unix epoch.',
      }),
    ),
    id: Schema.String.annotate({ description: 'Source id; also the RTMP stream key.' }),
    is360: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the source streams 360° video.' }),
    ),
    is_stream_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether an encoder is currently sending video to the source.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Label for the source.' })),
    owner_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Stream key; equal to `id`.' }),
    ),
    rtmp_url: Schema.optionalKey(Schema.String.annotate({ description: 'RTMP ingest URL.' })),
    rtmps_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'RTMPS ingest URL (port 443).' }),
    ),
    video_service: Schema.optionalKey(
      UpdateUserSourceResponseDataSourceVideoServiceSchema.annotate({
        description:
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'creation_origin',
          'creation_time',
          'id',
          'is360',
          'is_stream_active',
          'name',
          'owner_id',
          'rtmp_region',
          'rtmp_stream_key',
          'rtmp_url',
          'rtmps_url',
          'video_service',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'UpdateUserSourceResponseDataSource' })

export type UpdateUserSourceResponseDataSource = Schema.Schema.Type<
  typeof UpdateUserSourceResponseDataSourceSchema
>

export const UpdateUserSourceResponseDataSchema = Schema.Struct({
  source: UpdateUserSourceResponseDataSourceSchema,
}).annotate({ identifier: 'UpdateUserSourceResponseData' })

export type UpdateUserSourceResponseData = Schema.Schema.Type<
  typeof UpdateUserSourceResponseDataSchema
>

export const UpdateUserSourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UpdateUserSourceResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UpdateUserSourceResponse' })

export type UpdateUserSourceResponse = Schema.Schema.Type<typeof UpdateUserSourceResponseSchema>

export const UploadComplianceJobSubmissionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    submission: Schema.instanceOf(File).annotate({
      description: 'The newline-delimited ID file, forwarded verbatim.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['submission'].includes(key))),
  )
  .annotate({ identifier: 'UploadComplianceJobSubmissionRequest' })

export type UploadComplianceJobSubmissionRequest = Schema.Schema.Type<
  typeof UploadComplianceJobSubmissionRequestSchema
>

export const UploadComplianceJobSubmissionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UploadComplianceJobSubmissionResponse' })

export type UploadComplianceJobSubmissionResponse = Schema.Schema.Type<
  typeof UploadComplianceJobSubmissionResponseSchema
>

export const UsersIdBlockRequestSchema = Schema.StructWithRest(
  Schema.Struct({ target_user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target_user_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UsersIdBlockRequest' })

export type UsersIdBlockRequest = Schema.Schema.Type<typeof UsersIdBlockRequestSchema>

export const UsersIdBlockResponseDataSchema = Schema.Struct({
  blocking: Schema.Boolean.annotate({
    description: 'Indicates whether the user is blocked by the source user.',
  }),
}).annotate({ identifier: 'UsersIdBlockResponseData' })

export type UsersIdBlockResponseData = Schema.Schema.Type<typeof UsersIdBlockResponseDataSchema>

export const UsersIdBlockResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UsersIdBlockResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UsersIdBlockResponse' })

export type UsersIdBlockResponse = Schema.Schema.Type<typeof UsersIdBlockResponseSchema>

export const UsersIdUnblockResponseDataSchema = Schema.Struct({
  blocking: Schema.Boolean.annotate({
    description: 'Indicates whether the source User is blocking the target User.',
  }),
}).annotate({ identifier: 'UsersIdUnblockResponseData' })

export type UsersIdUnblockResponseData = Schema.Schema.Type<typeof UsersIdUnblockResponseDataSchema>

export const UsersIdUnblockResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UsersIdUnblockResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'UsersIdUnblockResponse' })

export type UsersIdUnblockResponse = Schema.Schema.Type<typeof UsersIdUnblockResponseSchema>

export const ValidateAccountActivitySubscriptionResponseDataSchema = Schema.Struct({
  subscribed: Schema.Boolean.annotate({
    description: 'Whether the user has an active subscription.',
  }),
}).annotate({ identifier: 'ValidateAccountActivitySubscriptionResponseData' })

export type ValidateAccountActivitySubscriptionResponseData = Schema.Schema.Type<
  typeof ValidateAccountActivitySubscriptionResponseDataSchema
>

export const ValidateAccountActivitySubscriptionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ValidateAccountActivitySubscriptionResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ValidateAccountActivitySubscriptionResponse' })

export type ValidateAccountActivitySubscriptionResponse = Schema.Schema.Type<
  typeof ValidateAccountActivitySubscriptionResponseSchema
>

export const ValidateWebhooksResponseDataSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description: 'Indicates whether the CRC validation check was triggered.',
  }),
}).annotate({ identifier: 'ValidateWebhooksResponseData' })

export type ValidateWebhooksResponseData = Schema.Schema.Type<
  typeof ValidateWebhooksResponseDataSchema
>

export const ValidateWebhooksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ValidateWebhooksResponseDataSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema)),
}).annotate({ identifier: 'ValidateWebhooksResponse' })

export type ValidateWebhooksResponse = Schema.Schema.Type<typeof ValidateWebhooksResponseSchema>

export const WebhookConfigIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))
  .annotate({ description: 'Unique identifier of a WebhookConfig' })
  .annotate({ identifier: 'WebhookConfigId' })

export type WebhookConfigId = Schema.Schema.Type<typeof WebhookConfigIdSchema>

export const AnalyticsFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'app_install_attempts',
                'app_opens',
                'bookmarks',
                'detail_expands',
                'email_tweet',
                'engagements',
                'follows',
                'hashtag_clicks',
                'id',
                'impressions',
                'likes',
                'media_views',
                'permalink_clicks',
                'quote_tweets',
                'replies',
                'retweets',
                'shares',
                'timestamp',
                'timestamped_metrics',
                'unfollows',
                'unlikes',
                'url_clicks',
                'user_profile_clicks',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Analytics object.' }),
      ),
    ),
  ),
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('author_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ),
      ),
    ),
  ),
)
export const BroadcastChatMessageFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'author_name',
                'author_username',
                'broadcast_id',
                'created_at_ms',
                'id',
                'relay_source',
                'relay_user',
                'reply_to',
                'text',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a BroadcastChatMessage object.' }),
      ),
    ),
  ),
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('user_id')).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const BroadcastChatMuteFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('end_at_ms')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ).annotate({ description: 'The fields available for a BroadcastChatMute object.' }),
      ),
    ),
  ),
)
export const BroadcastFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'available_for_replay',
                'broadcast_id',
                'chat_option',
                'created_at_ms',
                'end_ms',
                'height',
                'id',
                'image_url',
                'image_url_medium',
                'image_url_small',
                'is_high_latency',
                'language',
                'live_category_id',
                'media_key',
                'scheduled_end_ms',
                'scheduled_start_ms',
                'share_url',
                'source_id',
                'start_ms',
                'state',
                'title',
                'total_watched',
                'total_watching',
                'tweet_id',
                'twitter_user_id',
                'updated_at_ms',
                'width',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Broadcast object.' }),
      ),
    ),
  ),
)
export const CallExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('host_id')).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const CallFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'conversation_id',
                'created_at',
                'id',
                'join_policy',
                'join_url',
                'participant_count',
                'title',
                'viewer_may_join',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Call object.' }),
      ),
    ),
  ),
)
export const ChatConversationExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ),
      ),
    ),
  ),
)
export const ChatConversationFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'admin_settings',
                'created_at',
                'group_avatar_url',
                'group_description',
                'group_description_key_version',
                'group_name',
                'id',
                'invite',
                'is_archived',
                'is_muted',
                'last_read_event_id',
                'message_ttl_ms',
                'newest_event_id',
                'pending_member_ids',
                'screen_capture_blocking_enabled',
                'screen_capture_detection_enabled',
                'type',
                'unread',
                'updated_at',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatConversation object.' }),
      ),
    ),
  ),
)
export const ChatGroupInviteFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'conversation_id',
                'expires_at',
                'group_avatar_url',
                'group_name',
                'invite_url',
                'join_state',
                'member_count',
                'token',
                'welcome_message',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatGroupInvite object.' }),
      ),
    ),
  ),
)
export const ChatMessageEventFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'conversation_id',
                'conversation_key_version',
                'conversation_token',
                'created_at',
                'encoded_event',
                'id',
                'is_trusted',
                'message_event_signature',
                'previous_id',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatMessageEvent object.' }),
      ),
    ),
  ),
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'conversation_id',
                'conversation_key_events',
                'has_more_events',
                'message_events',
                'message_request_state',
                'participant_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatMessageRequestDetail object.' }),
      ),
    ),
  ),
)
export const ChatMessageRequestFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'conversation_id',
                'conversation_key_events',
                'encoded_message_create_event',
                'has_more_events',
                'message_events',
                'sender_id',
                'sender_recently_modified_profile',
                'social_proof_user_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatMessageRequest object.' }),
      ),
    ),
  ),
)
export const ChatPinnedMessageFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('encoded_event')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ).annotate({ description: 'The fields available for a ChatPinnedMessage object.' }),
      ),
    ),
  ),
)
export const ChatSettingsFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'allow_dms_from',
                'always_allow_dms_from_subscribers',
                'av_settings',
                'dm_quality_filter',
                'dm_receipt_settings',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ChatSettings object.' }),
      ),
    ),
  ),
)
export const CommunityFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'access',
                'created_at',
                'description',
                'id',
                'join_policy',
                'member_count',
                'name',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Community object.' }),
      ),
    ),
  ),
)
export const ComplianceJobFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'created_at',
                'download_expires_at',
                'download_url',
                'id',
                'name',
                'resumable',
                'status',
                'type',
                'upload_expires_at',
                'upload_url',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
      ),
    ),
  ),
)
export const ConnectionFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'client_ip',
                'connected_at',
                'disconnect_reason',
                'disconnected_at',
                'endpoint_name',
                'id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Connection object.' }),
      ),
    ),
  ),
)
export const DmEventExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'attachments.media_keys',
                'attachments.media_keys',
                'participant_ids',
                'referenced_posts',
                'sender_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const DmEventFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'attachments',
                'created_at',
                'dm_conversation_id',
                'entities',
                'event_type',
                'id',
                'text',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a DmEvent object.' }),
      ),
    ),
  ),
)
export const ListExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literal('owner_id')).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ),
      ),
    ),
  ),
)
export const ListFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'created_at',
                'description',
                'follower_count',
                'id',
                'member_count',
                'name',
                'private',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a List object.' }),
      ),
    ),
  ),
)
export const MediaAnalyticsFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'cta_url_clicks',
                'cta_watch_clicks',
                'media_key',
                'play_from_tap',
                'playback25',
                'playback50',
                'playback75',
                'playback_complete',
                'playback_start',
                'timestamp',
                'timestamped_metrics',
                'video_views',
                'watch_time_ms',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a MediaAnalytics object.' }),
      ),
    ),
  ),
)
export const MediaFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'alt_text',
                'duration_ms',
                'height',
                'media_key',
                'non_public_metrics',
                'organic_metrics',
                'preview_image_url',
                'promoted_metrics',
                'public_metrics',
                'revenue',
                'type',
                'url',
                'variants',
                'width',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Media object.' }),
      ),
    ),
  ),
)
export const NewsFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'category',
                'cluster_posts_results',
                'contexts',
                'contexts',
                'contexts',
                'contexts',
                'disclaimer',
                'hook',
                'id',
                'keywords',
                'name',
                'summary',
                'updated_at',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a News object.' }),
      ),
    ),
  ),
)
export const NoteFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals(['id', 'info', 'scoring_status', 'status', 'test_result']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Note object.' }),
      ),
    ),
  ),
)
export const PersonalizedTrendFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals(['category', 'post_count', 'trend_name', 'trending_since']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a PersonalizedTrend object.' }),
      ),
    ),
  ),
)
export const PlaceFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'contained_within',
                'country',
                'country_code',
                'full_name',
                'geo',
                'id',
                'name',
                'place_type',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Place object.' }),
      ),
    ),
  ),
)
export const PollFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'duration_minutes',
                'end_datetime',
                'id',
                'options',
                'voting_status',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Poll object.' }),
      ),
    ),
  ),
)
export const PostExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'article.cover_media',
                'article.media_entities',
                'attachments.media_keys',
                'attachments.media_source_tweet',
                'attachments.poll_ids',
                'author_id',
                'edit_history_post_ids',
                'entities.mentions.username',
                'geo.place_id',
                'in_reply_to_user_id',
                'referenced_posts',
                'username',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const PostFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'article',
                'article_title',
                'attachments',
                'card_uri',
                'community_id',
                'context_annotations',
                'conversation_id',
                'created_at',
                'display_text_range',
                'edit_controls',
                'entities',
                'geo',
                'id',
                'lang',
                'matched_media_notes',
                'media_metadata',
                'non_public_metrics',
                'note_post',
                'note_request_suggestions',
                'organic_metrics',
                'paid_partnership',
                'possibly_sensitive',
                'promoted_metrics',
                'public_metrics',
                'reply_settings',
                'scopes',
                'source',
                'suggested_source_links',
                'suggested_source_links_with_counts',
                'text',
                'withheld',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Post object.' }),
      ),
    ),
  ),
)
export const PublicKeyFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'identity_public_key_signature',
                'juicebox_config',
                'public_key',
                'public_key_version',
                'signing_public_key',
                'user_id',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a PublicKey object.' }),
      ),
    ),
  ),
)
export const RulesCountFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'all_project_client_apps',
                'cap_per_client_app',
                'cap_per_project',
                'client_app_rules_count',
                'project_rules_count',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a RulesCount object.' }),
      ),
    ),
  ),
)
export const ScheduledCallExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ),
      ),
    ),
  ),
)
export const ScheduledCallFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'calendar',
                'call_id',
                'description',
                'end_time',
                'id',
                'join_url',
                'occurrence_start_time',
                'recurrence',
                'start_time',
                'status',
                'time_zone',
                'title',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a ScheduledCall object.' }),
      ),
    ),
  ),
)
export const SpaceExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'creator_id',
                'host_ids',
                'invited_user_ids',
                'speaker_ids',
                'topic_ids',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const SpaceFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'created_at',
                'ended_at',
                'id',
                'is_ticketed',
                'lang',
                'participant_count',
                'scheduled_start',
                'started_at',
                'state',
                'subscriber_count',
                'title',
                'updated_at',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Space object.' }),
      ),
    ),
  ),
)
export const TopicFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ).annotate({ description: 'The fields available for a Topic object.' }),
      ),
    ),
  ),
)
export const TrendFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['trend_name', 'tweet_count'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ).annotate({ description: 'The fields available for a Trend object.' }),
      ),
    ),
  ),
)
export const TrendLocationFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'country',
                'country_code',
                'name',
                'parent_id',
                'place_type',
                'woeid',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a TrendLocation object.' }),
      ),
    ),
  ),
)
export const UsageFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'cap_reset_day',
                'daily_client_app_usage',
                'daily_project_usage',
                'project_cap',
                'project_id',
                'project_usage',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a Usage object.' }),
      ),
    ),
  ),
)
export const UserExpansionsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    ),
  ),
)
export const UserFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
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
              Schema.Literals([
                'active_follower_count',
                'confirmed_email',
                'connection_status',
                'created_at',
                'description',
                'entities',
                'id',
                'is_identity_verified',
                'location',
                'name',
                'org_only',
                'parody',
                'profile_banner_url',
                'profile_image_url',
                'protected',
                'public_metrics',
                'receives_your_chat',
                'receives_your_dm',
                'subscriber_count',
                'subscribes_to_you',
                'subscription',
                'subscription_type',
                'url',
                'username',
                'verified',
                'verified_followers_count',
                'verified_type',
                'withheld',
              ]),
            ).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ).annotate({ description: 'The fields available for a User object.' }),
      ),
    ),
  ),
)
export const WebhookConfigFieldsParameterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['created_at', 'id', 'url', 'valid'])).check(
              Schema.isMinLength(1),
              Schema.isUnique(),
            ),
          ),
        ).annotate({ description: 'The fields available for a WebhookConfig object.' }),
      ),
    ),
  ),
)

export const BearerTokenSecurityScheme = { type: 'http', scheme: 'bearer' }
export const OAuth2UserTokenSecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.x.com/2/oauth2/authorize',
      tokenUrl: 'https://api.x.com/2/oauth2/token',
      scopes: {
        'block.read': 'View accounts you have blocked.',
        'block.write': 'Block and unblock accounts on your behalf.',
        'bookmark.read': 'Read your bookmarked Posts.',
        'bookmark.write': 'Create and delete your bookmarks.',
        'broadcast.read': 'View your live broadcasts and their chat.',
        'broadcast.write': 'Manage your live broadcasts and send chat messages on your behalf.',
        'calls.join':
          'Join X calls for you, and listen, speak, send chat messages, and admit people who ask to join.',
        'calls.read': 'View your X calls and the calls on your calendar.',
        'calls.write':
          'Start, schedule, change, and cancel X calls for you, and answer invitations.',
        'developer.read': 'View your developer accounts, apps, and settings.',
        'developer.write': 'Create and manage your X Developer Platform account.',
        'dm.read': 'Read all your Direct Messages.',
        'dm.write': 'Send and manage your Direct Messages.',
        'follows.read': 'View accounts you follow and accounts following you.',
        'follows.write': 'Follow and unfollow accounts on your behalf.',
        'like.read': 'View Posts you have liked and likes you can see.',
        'like.write': 'Like and unlike Posts on your behalf.',
        'list.read':
          'View Lists, members, and followers of Lists you created or are a member of, including private Lists.',
        'list.write': 'Create and manage Lists on your behalf.',
        'media.library.read':
          'View your media library, its analytics, and its monetization settings.',
        'media.library.write':
          'Add media to your media library and manage its monetization settings.',
        'media.write': 'Upload media, such as photos and videos, on your behalf.',
        'mute.read': 'View accounts you have muted.',
        'mute.write': 'Mute and unmute accounts on your behalf.',
        'offline.access': 'Request a refresh token for the app.',
        'saved_search.read': 'View your saved searches.',
        'saved_search.write': 'Create and delete saved searches for you.',
        'settings.read': 'View your account settings.',
        'settings.write': 'Change your account settings for you.',
        'space.read': 'View all Spaces you have access to.',
        'timeline.read': 'View all Custom Timelines you can see.',
        'tweet.moderate.write': 'Hide and unhide replies to your posts.',
        'tweet.read': 'View all posts you can see, including those from protected accounts.',
        'tweet.write': 'Create and repost on your behalf.',
        'users.read': 'View any account you can see, including protected accounts.',
        'users.write': 'Update your profile, including your name, bio, profile image, and banner.',
      },
    },
  },
}
export const UserTokenSecurityScheme = { type: 'http', scheme: 'OAuth' }
