import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptChatMessageRequestResponseDataSchema = z.object({
  accepted: z.boolean().meta({ description: 'Whether the message request was accepted.' }),
})

export type AcceptChatMessageRequestResponseData = z.infer<
  typeof AcceptChatMessageRequestResponseDataSchema
>

export const ResourceNotFoundProblemSchema = z.object({
  detail: z.string(),
  parameter: z.string().exactOptional(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/resource-not-found'),
  value: z.string().exactOptional(),
})

export type ResourceNotFoundProblem = z.infer<typeof ResourceNotFoundProblemSchema>

export const InvalidRequestProblemSchema = z.object({
  detail: z.string(),
  parameter: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/invalid-request'),
  value: z.string().exactOptional(),
})

export type InvalidRequestProblem = z.infer<typeof InvalidRequestProblemSchema>

export const NotAuthorizedForResourceProblemSchema = z.object({
  detail: z.string(),
  parameter: z.string().exactOptional(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string(),
  section: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/not-authorized-for-resource'),
  value: z.string().exactOptional(),
})

export type NotAuthorizedForResourceProblem = z.infer<typeof NotAuthorizedForResourceProblemSchema>

export const NotAuthorizedForFieldProblemSchema = z.object({
  detail: z.string(),
  field: z.string(),
  parameter: z.string().exactOptional(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string().exactOptional(),
  section: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/not-authorized-for-field'),
  value: z.string().exactOptional(),
})

export type NotAuthorizedForFieldProblem = z.infer<typeof NotAuthorizedForFieldProblemSchema>

export const FieldUnauthorizedProblemSchema = z.object({
  detail: z.string(),
  field: z.string(),
  resource_type: z.string().exactOptional(),
  section: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/field-unauthorized'),
})

export type FieldUnauthorizedProblem = z.infer<typeof FieldUnauthorizedProblemSchema>

export const FieldHydrationFailureProblemSchema = z.object({
  detail: z.string(),
  field: z.string(),
  resource_type: z.string().exactOptional(),
  section: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/field-hydration-failure'),
})

export type FieldHydrationFailureProblem = z.infer<typeof FieldHydrationFailureProblemSchema>

export const ResourceUnavailableProblemSchema = z.object({
  detail: z.string(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/resource-unavailable'),
})

export type ResourceUnavailableProblem = z.infer<typeof ResourceUnavailableProblemSchema>

export const DisallowedResourceProblemSchema = z.object({
  detail: z.string(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string().exactOptional(),
  section: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/disallowed-resource'),
})

export type DisallowedResourceProblem = z.infer<typeof DisallowedResourceProblemSchema>

export const RecipientNotMessageableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/recipient-not-messageable'),
})

export type RecipientNotMessageableProblem = z.infer<typeof RecipientNotMessageableProblemSchema>

export const InternalErrorProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/internal-error'),
})

export type InternalErrorProblem = z.infer<typeof InternalErrorProblemSchema>

export const ChatPermissionsUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
})

export type ChatPermissionsUnavailableProblem = z.infer<
  typeof ChatPermissionsUnavailableProblemSchema
>

export const EncryptionRequiredProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/encryption-required'),
})

export type EncryptionRequiredProblem = z.infer<typeof EncryptionRequiredProblemSchema>

export const MessageRequestNotSupportedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/message-request-not-supported'),
})

export type MessageRequestNotSupportedProblem = z.infer<
  typeof MessageRequestNotSupportedProblemSchema
>

export const RecipientXchatSetupRequiredProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
})

export type RecipientXchatSetupRequiredProblem = z.infer<
  typeof RecipientXchatSetupRequiredProblemSchema
>

export const UnencryptedSendNotAllowedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
})

export type UnencryptedSendNotAllowedProblem = z.infer<
  typeof UnencryptedSendNotAllowedProblemSchema
>

export const XchatSetupRequiredProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/xchat-setup-required'),
})

export type XchatSetupRequiredProblem = z.infer<typeof XchatSetupRequiredProblemSchema>

export const DmBadAttachmentProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-attachment'),
})

export type DmBadAttachmentProblem = z.infer<typeof DmBadAttachmentProblemSchema>

export const DmBadCtaProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-cta'),
})

export type DmBadCtaProblem = z.infer<typeof DmBadCtaProblemSchema>

export const DmBadCustomProfileProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
})

export type DmBadCustomProfileProblem = z.infer<typeof DmBadCustomProfileProblemSchema>

export const DmBadMediaProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-media'),
})

export type DmBadMediaProblem = z.infer<typeof DmBadMediaProblemSchema>

export const DmBadQuickReplyProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
})

export type DmBadQuickReplyProblem = z.infer<typeof DmBadQuickReplyProblemSchema>

export const DmBadUrlProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-bad-url'),
})

export type DmBadUrlProblem = z.infer<typeof DmBadUrlProblemSchema>

export const DmConversationNameTooLongProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
})

export type DmConversationNameTooLongProblem = z.infer<
  typeof DmConversationNameTooLongProblemSchema
>

export const DmConversationNotFoundProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-conversation-not-found'),
})

export type DmConversationNotFoundProblem = z.infer<typeof DmConversationNotFoundProblemSchema>

export const DmDuplicateProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-duplicate'),
})

export type DmDuplicateProblem = z.infer<typeof DmDuplicateProblemSchema>

export const DmInactiveDeviceProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-inactive-device'),
})

export type DmInactiveDeviceProblem = z.infer<typeof DmInactiveDeviceProblemSchema>

export const DmNotDeliveredProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-not-delivered'),
})

export type DmNotDeliveredProblem = z.infer<typeof DmNotDeliveredProblemSchema>

export const DmNotFoundProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-not-found'),
})

export type DmNotFoundProblem = z.infer<typeof DmNotFoundProblemSchema>

export const DmNotOwnerProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-not-owner'),
})

export type DmNotOwnerProblem = z.infer<typeof DmNotOwnerProblemSchema>

export const DmParticipantNotAddedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-participant-not-added'),
})

export type DmParticipantNotAddedProblem = z.infer<typeof DmParticipantNotAddedProblemSchema>

export const DmParticipantNotFoundProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-participant-not-found'),
})

export type DmParticipantNotFoundProblem = z.infer<typeof DmParticipantNotFoundProblemSchema>

export const DmParticipantRestrictedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-participant-restricted'),
})

export type DmParticipantRestrictedProblem = z.infer<typeof DmParticipantRestrictedProblemSchema>

export const DmParticipantUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-participant-unavailable'),
})

export type DmParticipantUnavailableProblem = z.infer<typeof DmParticipantUnavailableProblemSchema>

export const DmRateLimitedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-rate-limited'),
})

export type DmRateLimitedProblem = z.infer<typeof DmRateLimitedProblemSchema>

export const DmRecipientBlocksSenderProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
})

export type DmRecipientBlocksSenderProblem = z.infer<typeof DmRecipientBlocksSenderProblemSchema>

export const DmRecipientCannotReceiveProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
})

export type DmRecipientCannotReceiveProblem = z.infer<typeof DmRecipientCannotReceiveProblemSchema>

export const DmRecipientEncryptedUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
})

export type DmRecipientEncryptedUnavailableProblem = z.infer<
  typeof DmRecipientEncryptedUnavailableProblemSchema
>

export const DmRecipientNotAcceptingProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
})

export type DmRecipientNotAcceptingProblem = z.infer<typeof DmRecipientNotAcceptingProblemSchema>

export const DmRecipientNotFoundProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-not-found'),
})

export type DmRecipientNotFoundProblem = z.infer<typeof DmRecipientNotFoundProblemSchema>

export const DmRecipientRestrictsGroupsProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
})

export type DmRecipientRestrictsGroupsProblem = z.infer<
  typeof DmRecipientRestrictsGroupsProblemSchema
>

export const DmRecipientUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
})

export type DmRecipientUnavailableProblem = z.infer<typeof DmRecipientUnavailableProblemSchema>

export const DmRequestInProgressProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-request-in-progress'),
})

export type DmRequestInProgressProblem = z.infer<typeof DmRequestInProgressProblemSchema>

export const DmSafetyLimitedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-safety-limited'),
})

export type DmSafetyLimitedProblem = z.infer<typeof DmSafetyLimitedProblemSchema>

export const DmSafetyRejectedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-safety-rejected'),
})

export type DmSafetyRejectedProblem = z.infer<typeof DmSafetyRejectedProblemSchema>

export const DmSenderBlocksRecipientProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
})

export type DmSenderBlocksRecipientProblem = z.infer<typeof DmSenderBlocksRecipientProblemSchema>

export const DmSenderDeclinedDmsProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
})

export type DmSenderDeclinedDmsProblem = z.infer<typeof DmSenderDeclinedDmsProblemSchema>

export const DmSenderDmsClosedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
})

export type DmSenderDmsClosedProblem = z.infer<typeof DmSenderDmsClosedProblemSchema>

export const DmSenderEncryptedUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
})

export type DmSenderEncryptedUnavailableProblem = z.infer<
  typeof DmSenderEncryptedUnavailableProblemSchema
>

export const DmSenderNotInConversationProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
})

export type DmSenderNotInConversationProblem = z.infer<
  typeof DmSenderNotInConversationProblemSchema
>

export const DmSenderNotPermittedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
})

export type DmSenderNotPermittedProblem = z.infer<typeof DmSenderNotPermittedProblemSchema>

export const DmSenderNotVerifiedProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-not-verified'),
})

export type DmSenderNotVerifiedProblem = z.infer<typeof DmSenderNotVerifiedProblemSchema>

export const DmSenderPhoneRequiredProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-phone-required'),
})

export type DmSenderPhoneRequiredProblem = z.infer<typeof DmSenderPhoneRequiredProblemSchema>

export const DmSenderReadOnlyProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-read-only'),
})

export type DmSenderReadOnlyProblem = z.infer<typeof DmSenderReadOnlyProblemSchema>

export const DmSenderUnavailableProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-sender-unavailable'),
})

export type DmSenderUnavailableProblem = z.infer<typeof DmSenderUnavailableProblemSchema>

export const DmTextEmptyProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-text-empty'),
})

export type DmTextEmptyProblem = z.infer<typeof DmTextEmptyProblemSchema>

export const DmTextTooLongProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-text-too-long'),
})

export type DmTextTooLongProblem = z.infer<typeof DmTextTooLongProblemSchema>

export const DmTooFewParticipantsProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-too-few-participants'),
})

export type DmTooFewParticipantsProblem = z.infer<typeof DmTooFewParticipantsProblemSchema>

export const DmTooManyParticipantsProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-too-many-participants'),
})

export type DmTooManyParticipantsProblem = z.infer<typeof DmTooManyParticipantsProblemSchema>

export const DmUnsupportedMessageProblemSchema = z.object({
  detail: z.string(),
  status: z.int().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.x.com/2/problems/dm-unsupported-message'),
})

export type DmUnsupportedMessageProblem = z.infer<typeof DmUnsupportedMessageProblemSchema>

export const DuplicateRuleProblemSchema = z.object({
  detail: z.string().exactOptional(),
  id: z.string().exactOptional(),
  title: z.string(),
  type: z.literal('https://api.twitter.com/2/problems/duplicate-rules'),
  value: z.string(),
})

export type DuplicateRuleProblem = z.infer<typeof DuplicateRuleProblemSchema>

export const InvalidRuleProblemSchema = z.object({
  detail: z.string().exactOptional(),
  details: z.array(z.string()),
  title: z.string(),
  type: z.literal('https://api.twitter.com/2/problems/invalid-rules'),
  value: z.string().exactOptional(),
})

export type InvalidRuleProblem = z.infer<typeof InvalidRuleProblemSchema>

export const ProblemSchema = z.xor([
  z.intersection(
    ResourceNotFoundProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/resource-not-found') }),
  ),
  z.intersection(
    InvalidRequestProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/invalid-request') }),
  ),
  z.intersection(
    NotAuthorizedForResourceProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/not-authorized-for-resource') }),
  ),
  z.intersection(
    NotAuthorizedForFieldProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/not-authorized-for-field') }),
  ),
  z.intersection(
    FieldUnauthorizedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/field-unauthorized') }),
  ),
  z.intersection(
    FieldHydrationFailureProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/field-hydration-failure') }),
  ),
  z.intersection(
    ResourceUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/resource-unavailable') }),
  ),
  z.intersection(
    DisallowedResourceProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/disallowed-resource') }),
  ),
  z.intersection(
    RecipientNotMessageableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/recipient-not-messageable') }),
  ),
  z.intersection(
    InternalErrorProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/internal-error') }),
  ),
  z.intersection(
    ChatPermissionsUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/chat-permissions-unavailable') }),
  ),
  z.intersection(
    EncryptionRequiredProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/encryption-required') }),
  ),
  z.intersection(
    MessageRequestNotSupportedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/message-request-not-supported') }),
  ),
  z.intersection(
    RecipientXchatSetupRequiredProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/recipient-xchat-setup-required') }),
  ),
  z.intersection(
    UnencryptedSendNotAllowedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/unencrypted-send-not-allowed') }),
  ),
  z.intersection(
    XchatSetupRequiredProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/xchat-setup-required') }),
  ),
  z.intersection(
    DmBadAttachmentProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-attachment') }),
  ),
  z.intersection(
    DmBadCtaProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-cta') }),
  ),
  z.intersection(
    DmBadCustomProfileProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-custom-profile') }),
  ),
  z.intersection(
    DmBadMediaProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-media') }),
  ),
  z.intersection(
    DmBadQuickReplyProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-quick-reply') }),
  ),
  z.intersection(
    DmBadUrlProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-bad-url') }),
  ),
  z.intersection(
    DmConversationNameTooLongProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-conversation-name-too-long') }),
  ),
  z.intersection(
    DmConversationNotFoundProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-conversation-not-found') }),
  ),
  z.intersection(
    DmDuplicateProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-duplicate') }),
  ),
  z.intersection(
    DmInactiveDeviceProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-inactive-device') }),
  ),
  z.intersection(
    DmNotDeliveredProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-not-delivered') }),
  ),
  z.intersection(
    DmNotFoundProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-not-found') }),
  ),
  z.intersection(
    DmNotOwnerProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-not-owner') }),
  ),
  z.intersection(
    DmParticipantNotAddedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-participant-not-added') }),
  ),
  z.intersection(
    DmParticipantNotFoundProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-participant-not-found') }),
  ),
  z.intersection(
    DmParticipantRestrictedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-participant-restricted') }),
  ),
  z.intersection(
    DmParticipantUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-participant-unavailable') }),
  ),
  z.intersection(
    DmRateLimitedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-rate-limited') }),
  ),
  z.intersection(
    DmRecipientBlocksSenderProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-blocks-sender') }),
  ),
  z.intersection(
    DmRecipientCannotReceiveProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-cannot-receive') }),
  ),
  z.intersection(
    DmRecipientEncryptedUnavailableProblemSchema,
    z.object({
      type: z.literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
    }),
  ),
  z.intersection(
    DmRecipientNotAcceptingProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-not-accepting') }),
  ),
  z.intersection(
    DmRecipientNotFoundProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-not-found') }),
  ),
  z.intersection(
    DmRecipientRestrictsGroupsProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-restricts-groups') }),
  ),
  z.intersection(
    DmRecipientUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-recipient-unavailable') }),
  ),
  z.intersection(
    DmRequestInProgressProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-request-in-progress') }),
  ),
  z.intersection(
    DmSafetyLimitedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-safety-limited') }),
  ),
  z.intersection(
    DmSafetyRejectedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-safety-rejected') }),
  ),
  z.intersection(
    DmSenderBlocksRecipientProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-blocks-recipient') }),
  ),
  z.intersection(
    DmSenderDeclinedDmsProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-declined-dms') }),
  ),
  z.intersection(
    DmSenderDmsClosedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-dms-closed') }),
  ),
  z.intersection(
    DmSenderEncryptedUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable') }),
  ),
  z.intersection(
    DmSenderNotInConversationProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-not-in-conversation') }),
  ),
  z.intersection(
    DmSenderNotPermittedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-not-permitted') }),
  ),
  z.intersection(
    DmSenderNotVerifiedProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-not-verified') }),
  ),
  z.intersection(
    DmSenderPhoneRequiredProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-phone-required') }),
  ),
  z.intersection(
    DmSenderReadOnlyProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-read-only') }),
  ),
  z.intersection(
    DmSenderUnavailableProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-sender-unavailable') }),
  ),
  z.intersection(
    DmTextEmptyProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-text-empty') }),
  ),
  z.intersection(
    DmTextTooLongProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-text-too-long') }),
  ),
  z.intersection(
    DmTooFewParticipantsProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-too-few-participants') }),
  ),
  z.intersection(
    DmTooManyParticipantsProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-too-many-participants') }),
  ),
  z.intersection(
    DmUnsupportedMessageProblemSchema,
    z.object({ type: z.literal('https://api.x.com/2/problems/dm-unsupported-message') }),
  ),
  z.intersection(
    DuplicateRuleProblemSchema,
    z.object({ type: z.literal('https://api.twitter.com/2/problems/duplicate-rules') }),
  ),
  z.intersection(
    InvalidRuleProblemSchema,
    z.object({ type: z.literal('https://api.twitter.com/2/problems/invalid-rules') }),
  ),
])

export type Problem = z.infer<typeof ProblemSchema>

export const AcceptChatMessageRequestResponseSchema = z.object({
  data: AcceptChatMessageRequestResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AcceptChatMessageRequestResponse = z.infer<
  typeof AcceptChatMessageRequestResponseSchema
>

export const ActivityEventIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({
    description: 'The unique identifier of an Activity event.',
    examples: ['1146654567674912769'],
  })

export type ActivityEventId = z.infer<typeof ActivityEventIdSchema>

export const KeywordSchema = z
  .string()
  .min(1)
  .max(150)
  .meta({ description: 'A keyword to filter on.', examples: ['The President'] })

export type Keyword = z.infer<typeof KeywordSchema>

export const UserIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a User', examples: ['2244994945'] })

export type UserId = z.infer<typeof UserIdSchema>

export const ActivitySubscriptionFilterSchema = z
  .strictObject({
    direction: z
      .enum(['inbound', 'outbound'])
      .meta({ description: 'Optional direction filter for directional events.' })
      .exactOptional(),
    keyword: KeywordSchema.exactOptional(),
    qualifiers: z
      .record(z.string(), z.string())
      .meta({ description: 'Event-specific string predicates applied to the subscription.' })
      .exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  })
  .meta({ description: 'An XAA subscription filter.' })

export type ActivitySubscriptionFilter = z.infer<typeof ActivitySubscriptionFilterSchema>

export const CallSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'XChat conversation the call belongs to, if any.' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'Creation time (RFC 3339).' }).exactOptional(),
  host_id: z.string().meta({ description: "X user id of the call's host." }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique identifier of the call; also its join secret.' })
    .exactOptional(),
  join_policy: z
    .string()
    .meta({
      description:
        "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
    })
    .exactOptional(),
  join_url: z
    .string()
    .meta({ description: 'Link people open to join the call on X.' })
    .exactOptional(),
  participant_count: z.int().meta({ description: 'People in the call right now.' }).exactOptional(),
  title: z.string().meta({ description: 'Title of the call.' }).exactOptional(),
  viewer_may_join: z
    .boolean()
    .meta({ description: 'Whether the authenticated user may join without asking the host.' })
    .exactOptional(),
})

export type Call = z.infer<typeof CallSchema>

export const MediaNonPublicMetricsSchema = z
  .object({
    playback_0_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who started playback (0% quartile) of this video.' })
      .exactOptional(),
    playback_100_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'Number of users who completed playback (100% quartile) of this video.',
      })
      .exactOptional(),
    playback_25_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 25% of this video.' })
      .exactOptional(),
    playback_50_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 50% of this video.' })
      .exactOptional(),
    playback_75_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 75% of this video.' })
      .exactOptional(),
  })
  .meta({ description: 'Nonpublic engagement metrics for the media at the time of the request.' })

export type MediaNonPublicMetrics = z.infer<typeof MediaNonPublicMetricsSchema>

export const MediaOrganicMetricsSchema = z
  .object({
    cta_url_click_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: "Number of clicks on the video's call-to-action URL." })
      .exactOptional(),
    cta_watch_click_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of clicks on the video\'s "watch" call to action.' })
      .exactOptional(),
    playback_0_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who started playback (0% quartile) of this video.' })
      .exactOptional(),
    playback_100_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'Number of users who completed playback (100% quartile) of this video.',
      })
      .exactOptional(),
    playback_25_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 25% of this video.' })
      .exactOptional(),
    playback_50_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 50% of this video.' })
      .exactOptional(),
    playback_75_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 75% of this video.' })
      .exactOptional(),
    view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The number of organic views of this video.' })
      .exactOptional(),
    watch_time_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Total time this video has been watched, in milliseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
  })

export type MediaOrganicMetrics = z.infer<typeof MediaOrganicMetricsSchema>

export const MediaPromotedMetricsSchema = z
  .object({
    playback_0_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who started playback (0% quartile) of this video.' })
      .exactOptional(),
    playback_100_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'Number of users who completed playback (100% quartile) of this video.',
      })
      .exactOptional(),
    playback_25_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 25% of this video.' })
      .exactOptional(),
    playback_50_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 50% of this video.' })
      .exactOptional(),
    playback_75_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of users who watched at least 75% of this video.' })
      .exactOptional(),
    view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Promoted nonpublic engagement metrics for the media at the time of the request.',
  })

export type MediaPromotedMetrics = z.infer<typeof MediaPromotedMetricsSchema>

export const MediaPublicMetricsSchema = z
  .object({
    view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of times this video has been viewed.' }),
  })
  .meta({ description: 'Public engagement metrics for the media at the time of the request.' })

export type MediaPublicMetrics = z.infer<typeof MediaPublicMetricsSchema>

export const MediaRevenueSchema = z
  .object({
    amount_micros: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.',
      }),
    currency_code: z
      .string()
      .meta({ description: 'ISO 4217 code of the currency `amount_micros` is denominated in.' }),
  })
  .meta({
    description:
      'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
  })

export type MediaRevenue = z.infer<typeof MediaRevenueSchema>

export const MediaVariantsSchema = z
  .array(
    z
      .object({
        bit_rate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The bit rate of this variant, in bits per second. Absent for playlist variants.',
          })
          .exactOptional(),
        content_type: z
          .string()
          .nullable()
          .meta({
            description:
              'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
          })
          .exactOptional(),
        url: z
          .string()
          .nullable()
          .meta({ description: 'The URL to this media variant.' })
          .exactOptional(),
      })
      .meta({ description: 'A single playback or display variant of a media object.' }),
  )
  .meta({
    description:
      'Each media object may have multiple display or playback variants, with different resolutions or formats.',
  })

export type MediaVariants = z.infer<typeof MediaVariantsSchema>

export const MediaSchema = z.object({
  alt_text: z.string().exactOptional(),
  duration_ms: z.int().exactOptional(),
  height: z.int().exactOptional(),
  media_key: z.string().exactOptional(),
  non_public_metrics: MediaNonPublicMetricsSchema.exactOptional(),
  organic_metrics: MediaOrganicMetricsSchema.exactOptional(),
  preview_image_url: z.string().exactOptional(),
  promoted_metrics: MediaPromotedMetricsSchema.exactOptional(),
  public_metrics: MediaPublicMetricsSchema.exactOptional(),
  revenue: MediaRevenueSchema.exactOptional(),
  type: z.string().exactOptional(),
  url: z.string().exactOptional(),
  variants: MediaVariantsSchema.exactOptional(),
  width: z.int().exactOptional(),
})

export type Media = z.infer<typeof MediaSchema>

export const PlaceContainedWithinSchema = z
  .array(z.string())
  .meta({ description: 'A list of unique identifiers of the Places that contain this place.' })

export type PlaceContainedWithin = z.infer<typeof PlaceContainedWithinSchema>

export const PlaceGeoSchema = z
  .object({
    bbox: z
      .array(z.number())
      .length(4)
      .meta({
        description:
          'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
      }),
    properties: z.object({}).meta({ description: 'Additional GeoJSON feature properties.' }),
    type: z.xor([z.literal('Feature')]).meta({ description: 'The GeoJSON feature type.' }),
  })
  .meta({ description: 'The geographic location of this place, expressed as a GeoJSON Feature.' })

export type PlaceGeo = z.infer<typeof PlaceGeoSchema>

export const PlaceSchema = z.object({
  contained_within: PlaceContainedWithinSchema.exactOptional(),
  country: z.string().exactOptional(),
  country_code: z.string().exactOptional(),
  full_name: z.string().exactOptional(),
  geo: PlaceGeoSchema.exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  place_type: z.string().exactOptional(),
})

export type Place = z.infer<typeof PlaceSchema>

export const PollOptionsSchema = z
  .array(
    z
      .object({
        label: z.string().meta({ description: 'The text label of this poll option.' }),
        position: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The 1-based position of this option within the poll.' }),
        votes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of votes this option has received.' }),
      })
      .meta({ description: 'A single option (choice) available in a poll.' }),
  )
  .meta({ description: 'The list of options (choices) available in this poll.' })

export type PollOptions = z.infer<typeof PollOptionsSchema>

export const PollSchema = z.object({
  duration_minutes: z.int().exactOptional(),
  end_datetime: z.string().exactOptional(),
  id: z.string().exactOptional(),
  options: PollOptionsSchema.exactOptional(),
  voting_status: z.string().exactOptional(),
})

export type Poll = z.infer<typeof PollSchema>

export const PostAttachmentsSchema = z
  .object({
    media_keys: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Media keys of media attached to this Post.' })
      .exactOptional(),
    media_source_tweet_id: z
      .array(z.string())
      .nullable()
      .meta({ description: 'IDs of the source Posts the attached media originated from.' })
      .exactOptional(),
    poll_ids: z
      .array(z.string())
      .nullable()
      .meta({ description: 'IDs of polls attached to this Post.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the type of attachments (if any) present in this Post.' })

export type PostAttachments = z.infer<typeof PostAttachmentsSchema>

export const PostContextAnnotationsSchema = z
  .array(
    z
      .object({
        domain: z
          .xor([
            z
              .object({
                description: z.string().nullable().exactOptional(),
                id: z.string().nullable().exactOptional(),
                name: z.string().nullable().exactOptional(),
              })
              .meta({ description: 'A domain or entity referenced by a context annotation.' }),
          ])
          .meta({ description: 'The domain (broad category) this annotation belongs to.' }),
        entity: z
          .xor([
            z
              .object({
                description: z.string().nullable().exactOptional(),
                id: z.string().nullable().exactOptional(),
                name: z.string().nullable().exactOptional(),
              })
              .meta({ description: 'A domain or entity referenced by a context annotation.' }),
          ])
          .meta({ description: 'The specific entity recognized within the domain.' }),
      })
      .meta({
        description: 'A single inferred annotation about the Post (domain and entity context).',
      }),
  )
  .meta({ description: 'Annotations inferred about the Post (domain and entity context).' })

export type PostContextAnnotations = z.infer<typeof PostContextAnnotationsSchema>

export const PostDisplayTextRangeSchema = z
  .array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  )
  .length(2)
  .meta({
    description:
      'The inclusive start and exclusive end indices of the displayable content of the Post.',
  })

export type PostDisplayTextRange = z.infer<typeof PostDisplayTextRangeSchema>

export const PostEditControlsSchema = z
  .object({
    editable_until: z
      .string()
      .nullable()
      .meta({ description: 'The time until which this Post can be edited.' })
      .exactOptional(),
    edits_remaining: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of edits still allowed for this Post.' })
      .exactOptional(),
    is_edit_eligible: z
      .boolean()
      .nullable()
      .meta({ description: 'Indicates whether this Post is eligible to be edited.' })
      .exactOptional(),
  })
  .meta({ description: 'Indicates how much longer (if at all) this Post can be edited.' })

export type PostEditControls = z.infer<typeof PostEditControlsSchema>

export const PostEntitiesSchema = z
  .object({
    cashtags: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'End index in the text (exclusive).' }),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Start index in the text (inclusive).' }),
            tag: z.string(),
          })
          .meta({ description: 'A hashtag or cashtag entity.' }),
      )
      .nullable()
      .exactOptional(),
    hashtags: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'End index in the text (exclusive).' }),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Start index in the text (inclusive).' }),
            tag: z.string(),
          })
          .meta({ description: 'A hashtag or cashtag entity.' }),
      )
      .nullable()
      .exactOptional(),
    mentions: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            id: z.string().nullable().exactOptional(),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            username: z.string().nullable().exactOptional(),
          })
          .meta({ description: 'A user mention entity.' }),
      )
      .nullable()
      .exactOptional(),
    urls: z
      .array(
        z
          .object({
            description: z
              .string()
              .nullable()
              .meta({ description: 'Description of the linked page, when available.' })
              .exactOptional(),
            display_url: z
              .string()
              .nullable()
              .meta({ description: 'The URL as displayed in the Post text.' })
              .exactOptional(),
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            expanded_url: z
              .string()
              .nullable()
              .meta({ description: 'The fully resolved URL.' })
              .exactOptional(),
            images: z
              .array(
                z
                  .object({
                    height: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    url: z.string().nullable().exactOptional(),
                    width: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                  })
                  .meta({ description: 'A preview image for a linked page.' }),
              )
              .nullable()
              .exactOptional(),
            media_key: z.string().nullable().exactOptional(),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            status: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'HTTP status from resolving the URL.' })
              .exactOptional(),
            title: z
              .string()
              .nullable()
              .meta({ description: 'Title of the linked page, when available.' })
              .exactOptional(),
            unwound_url: z
              .string()
              .nullable()
              .meta({ description: 'The final destination after following redirects.' })
              .exactOptional(),
            url: z
              .string()
              .nullable()
              .meta({ description: 'The t.co shortened URL.' })
              .exactOptional(),
          })
          .meta({
            description: 'A URL entity found in the Post text, enriched with link metadata.',
          }),
      )
      .nullable()
      .exactOptional(),
  })
  .meta({
    description: 'A list of metadata entities (hashtags, mentions, URLs) found in the Post text.',
  })

export type PostEntities = z.infer<typeof PostEntitiesSchema>

export const PostGeoSchema = z
  .object({
    coordinates: z
      .object({
        coordinates: z.array(z.number()).length(2).meta({ description: '[longitude, latitude].' }),
        type: z.literal('Point').meta({ description: 'The GeoJSON geometry type.' }),
      })
      .nullable()
      .meta({ description: 'A GeoJSON Point geometry.' })
      .exactOptional(),
    place_id: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier of the tagged place.' })
      .exactOptional(),
  })
  .meta({ description: 'The location tagged on the Post, if the user provided one.' })

export type PostGeo = z.infer<typeof PostGeoSchema>

export const PostMatchedMediaNotesSchema = z
  .array(
    z
      .object({
        match_status: z
          .string()
          .nullable()
          .meta({ description: 'The status of the media note match.' })
          .exactOptional(),
        note_id: z
          .string()
          .nullable()
          .meta({ description: "The matched note's unique identifier." })
          .exactOptional(),
      })
      .meta({ description: 'A Community-Notes media match for this Post.' }),
  )
  .meta({ description: 'Community-Notes media matches for this Post.' })

export type PostMatchedMediaNotes = z.infer<typeof PostMatchedMediaNotesSchema>

export const PostMediaMetadataSchema = z
  .array(
    z
      .object({
        alt_text: z
          .string()
          .nullable()
          .meta({ description: 'Alternative text describing the media for accessibility.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description of the media.' })
          .exactOptional(),
        media_key: z
          .string()
          .nullable()
          .meta({ description: 'The unique identifier of the media.' })
          .exactOptional(),
        title: z.string().nullable().meta({ description: 'Title of the media.' }).exactOptional(),
      })
      .meta({ description: 'Metadata for one media item attached to this Post.' }),
  )
  .meta({ description: 'Metadata for media attached to this Post.' })

export type PostMediaMetadata = z.infer<typeof PostMediaMetadataSchema>

export const PostNotePostSchema = z
  .object({
    entities: z
      .object({
        cashtags: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'End index in the text (exclusive).' }),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Start index in the text (inclusive).' }),
                tag: z.string(),
              })
              .meta({ description: 'A hashtag or cashtag entity.' }),
          )
          .nullable()
          .exactOptional(),
        hashtags: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'End index in the text (exclusive).' }),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Start index in the text (inclusive).' }),
                tag: z.string(),
              })
              .meta({ description: 'A hashtag or cashtag entity.' }),
          )
          .nullable()
          .exactOptional(),
        mentions: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                id: z.string().nullable().exactOptional(),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                username: z.string().nullable().exactOptional(),
              })
              .meta({ description: 'A user mention entity.' }),
          )
          .nullable()
          .exactOptional(),
        urls: z
          .array(
            z
              .object({
                display_url: z.string().nullable().exactOptional(),
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                expanded_url: z.string().nullable().exactOptional(),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                url: z.string().nullable().exactOptional(),
              })
              .meta({ description: 'A URL entity found in note Post text.' }),
          )
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
      })
      .exactOptional(),
    text: z.string().meta({ description: 'The full note text of the Post.' }),
  })
  .meta({ description: 'The full content of the Post, including text beyond 280 characters.' })

export type PostNotePost = z.infer<typeof PostNotePostSchema>

export const PostNoteRequestSuggestionsSchema = z
  .array(
    z
      .object({
        source_link: z
          .string()
          .nullable()
          .meta({ description: 'A suggested source link supporting the note request.' })
          .exactOptional(),
        suggestion: z
          .string()
          .nullable()
          .meta({ description: 'The text of the note request suggestion.' })
          .exactOptional(),
        suggestion_id: z
          .string()
          .nullable()
          .meta({ description: 'The unique identifier of the note request suggestion.' })
          .exactOptional(),
      })
      .meta({ description: 'A Community-Notes request suggestion for this Post.' }),
  )
  .meta({ description: 'Community-Notes request suggestions for this Post.' })

export type PostNoteRequestSuggestions = z.infer<typeof PostNoteRequestSuggestionsSchema>

export const PostPublicMetricsSchema = z
  .object({
    bookmark_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of times this Post has been bookmarked.' }),
    impression_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of times this Post has been viewed.' }),
    like_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of likes on this Post.' }),
    quote_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of quote Posts of this Post.' }),
    reply_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of replies to this Post.' }),
    repost_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of times this Post has been reposted.' }),
  })
  .meta({ description: 'Engagement metrics for the Post at the time of the request.' })

export type PostPublicMetrics = z.infer<typeof PostPublicMetricsSchema>

export const PostReferencedPostsSchema = z
  .array(
    z
      .object({
        id: z.string().meta({ description: 'Unique identifier of the referenced Post.' }),
        type: z
          .xor([
            z
              .enum(['retweeted', 'quoted', 'replied_to'])
              .meta({ description: 'The kind of Post-to-Post reference.' }),
          ])
          .meta({ description: 'How this Post references the other Post.' }),
      })
      .meta({
        description: 'A reference from this Post to another Post (repost, quote, or reply).',
      }),
  )
  .meta({
    description:
      "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
  })

export type PostReferencedPosts = z.infer<typeof PostReferencedPostsSchema>

export const PostScopesSchema = z
  .object({
    followers: z
      .boolean()
      .meta({
        description:
          "Indicates whether visibility of this Post is limited to the author's followers.",
      }),
  })
  .meta({ description: 'The scopes for this Post.' })

export type PostScopes = z.infer<typeof PostScopesSchema>

export const PostSuggestedSourceLinksSchema = z
  .array(z.string())
  .meta({ description: 'URLs suggested as sources for this Post.' })

export type PostSuggestedSourceLinks = z.infer<typeof PostSuggestedSourceLinksSchema>

export const PostSuggestedSourceLinksWithCountsSchema = z
  .array(
    z
      .object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Number of times this source link was suggested.' })
          .exactOptional(),
        url: z
          .string()
          .nullable()
          .meta({ description: 'The suggested source URL.' })
          .exactOptional(),
      })
      .meta({
        description:
          'A suggested source URL for this Post with the number of times it was suggested.',
      }),
  )
  .meta({
    description:
      'Suggested source URLs for this Post, each with the number of times it was suggested.',
  })

export type PostSuggestedSourceLinksWithCounts = z.infer<
  typeof PostSuggestedSourceLinksWithCountsSchema
>

export const PostWithheldSchema = z
  .object({
    copyright: z
      .boolean()
      .meta({
        description: 'Indicates whether this content is withheld due to a copyright claim.',
      }),
    country_codes: z
      .array(z.string())
      .meta({
        description: 'Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.',
      }),
    scope: z
      .enum(['post', 'user'])
      .nullable()
      .meta({ description: 'Whether the withholding applies to a Post or a User.' })
      .exactOptional(),
  })
  .meta({ description: 'Withholding details for withheld content.' })

export type PostWithheld = z.infer<typeof PostWithheldSchema>

export const PostSchema = z.object({
  article: z.object({}).exactOptional(),
  article_title: z
    .object({})
    .meta({ description: 'Metadata about the long-form Article attached to this Post, if any.' })
    .exactOptional(),
  attachments: PostAttachmentsSchema.exactOptional(),
  author_id: z
    .string()
    .meta({ description: 'Unique identifier of the author of this Post.' })
    .exactOptional(),
  card_uri: z.string().exactOptional(),
  community_id: z
    .string()
    .meta({ description: 'The unique identifier of the Community this Post belongs to, if any.' })
    .exactOptional(),
  context_annotations: PostContextAnnotationsSchema.exactOptional(),
  conversation_id: z
    .string()
    .meta({
      description: "The ID of the conversation this Post belongs to (matches the root Post's ID).",
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation time of the Post.' })
    .exactOptional(),
  display_text_range: PostDisplayTextRangeSchema.exactOptional(),
  edit_controls: PostEditControlsSchema.exactOptional(),
  edit_history_post_ids: z
    .array(z.string())
    .meta({ description: "A list of Post IDs in this Post's edit history chain." })
    .exactOptional(),
  entities: PostEntitiesSchema.exactOptional(),
  geo: PostGeoSchema.exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of this Post.' }).exactOptional(),
  in_reply_to_user_id: z
    .string()
    .meta({ description: 'Unique identifier of the User this Post is replying to.' })
    .exactOptional(),
  lang: z
    .string()
    .meta({
      description: 'Language of the Post, if detected by X. Returned as a BCP47 language tag.',
    })
    .exactOptional(),
  matched_media_notes: PostMatchedMediaNotesSchema.exactOptional(),
  media_metadata: PostMediaMetadataSchema.exactOptional(),
  non_public_metrics: z
    .object({})
    .meta({ description: 'Nonpublic engagement metrics for the Post at the time of the request.' })
    .exactOptional(),
  note_post: PostNotePostSchema.exactOptional(),
  note_request_suggestions: PostNoteRequestSuggestionsSchema.exactOptional(),
  organic_metrics: z
    .object({})
    .meta({
      description: 'Organic nonpublic engagement metrics for the Post at the time of the request.',
    })
    .exactOptional(),
  paid_partnership: z
    .boolean()
    .meta({
      description:
        'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
    })
    .exactOptional(),
  possibly_sensitive: z
    .boolean()
    .meta({
      description:
        'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
    })
    .exactOptional(),
  promoted_metrics: z
    .object({})
    .meta({
      description: 'Promoted nonpublic engagement metrics for the Post at the time of the request.',
    })
    .exactOptional(),
  public_metrics: PostPublicMetricsSchema.exactOptional(),
  referenced_posts: PostReferencedPostsSchema.exactOptional(),
  reply_settings: z
    .string()
    .meta({ description: 'Shows who can reply to this Post.' })
    .exactOptional(),
  scopes: PostScopesSchema.exactOptional(),
  source: z
    .string()
    .meta({ description: 'The name of the app the user posted from. This is deprecated.' })
    .exactOptional(),
  suggested_source_links: PostSuggestedSourceLinksSchema.exactOptional(),
  suggested_source_links_with_counts: PostSuggestedSourceLinksWithCountsSchema.exactOptional(),
  text: z.string().meta({ description: 'The content of the Post.' }).exactOptional(),
  username: z.string().exactOptional(),
  withheld: PostWithheldSchema.exactOptional(),
})

export type Post = z.infer<typeof PostSchema>

export const TopicSchema = z.object({
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Topic = z.infer<typeof TopicSchema>

export const UserAffiliationSchema = z
  .object({
    badge_url: z
      .string()
      .nullable()
      .meta({ description: "URL of the affiliation badge image shown on the User's profile." })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the affiliation.' })
      .exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({ description: 'URL associated with the affiliation.' })
      .exactOptional(),
    user_id: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'A list of unique identifiers of the accounts this User is affiliated with.',
      })
      .exactOptional(),
  })
  .meta({ description: "Metadata about a user's affiliation." })

export type UserAffiliation = z.infer<typeof UserAffiliationSchema>

export const UserConnectionStatusSchema = z
  .array(
    z
      .enum([
        'blocking',
        'follow_request_received',
        'follow_request_sent',
        'followed_by',
        'following',
        'muting',
      ])
      .meta({ description: 'A connection between the authenticated User and this User.' }),
  )
  .meta({ description: 'Returns detailed information about the relationship between two users.' })

export type UserConnectionStatus = z.infer<typeof UserConnectionStatusSchema>

export const UserEntitiesSchema = z
  .object({
    description: z
      .object({
        cashtags: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'End index in the text (exclusive).' }),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Start index in the text (inclusive).' }),
                tag: z.string(),
              })
              .meta({ description: 'A hashtag or cashtag entity.' }),
          )
          .nullable()
          .exactOptional(),
        hashtags: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'End index in the text (exclusive).' }),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Start index in the text (inclusive).' }),
                tag: z.string(),
              })
              .meta({ description: 'A hashtag or cashtag entity.' }),
          )
          .nullable()
          .exactOptional(),
        mentions: z
          .array(
            z
              .object({
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                id: z.string().nullable().exactOptional(),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                username: z.string(),
              })
              .meta({ description: 'A user mention entity.' }),
          )
          .nullable()
          .exactOptional(),
        urls: z
          .array(
            z
              .object({
                description: z
                  .string()
                  .nullable()
                  .meta({ description: 'Description of the linked page, when available.' })
                  .exactOptional(),
                display_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The URL as displayed in the Post text.' })
                  .exactOptional(),
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                expanded_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The fully resolved URL.' })
                  .exactOptional(),
                images: z
                  .array(
                    z
                      .object({
                        height: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .nullable()
                          .exactOptional(),
                        url: z.string().nullable().exactOptional(),
                        width: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .nullable()
                          .exactOptional(),
                      })
                      .meta({ description: 'A preview image for a linked page.' }),
                  )
                  .nullable()
                  .exactOptional(),
                media_key: z.string().nullable().exactOptional(),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                status: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .nullable()
                  .meta({ description: 'HTTP status from resolving the URL.' })
                  .exactOptional(),
                title: z
                  .string()
                  .nullable()
                  .meta({ description: 'Title of the linked page, when available.' })
                  .exactOptional(),
                unwound_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The final destination after following redirects.' })
                  .exactOptional(),
                url: z.string().meta({ description: 'The t.co shortened URL.' }),
              })
              .meta({ description: 'A URL entity found in profile text.' }),
          )
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .meta({ description: "Entities found in the User's bio." })
      .exactOptional(),
    url: z
      .object({
        urls: z
          .array(
            z
              .object({
                description: z
                  .string()
                  .nullable()
                  .meta({ description: 'Description of the linked page, when available.' })
                  .exactOptional(),
                display_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The URL as displayed in the Post text.' })
                  .exactOptional(),
                end: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                expanded_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The fully resolved URL.' })
                  .exactOptional(),
                images: z
                  .array(
                    z
                      .object({
                        height: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .nullable()
                          .exactOptional(),
                        url: z.string().nullable().exactOptional(),
                        width: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .nullable()
                          .exactOptional(),
                      })
                      .meta({ description: 'A preview image for a linked page.' }),
                  )
                  .nullable()
                  .exactOptional(),
                media_key: z.string().nullable().exactOptional(),
                start: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                status: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .nullable()
                  .meta({ description: 'HTTP status from resolving the URL.' })
                  .exactOptional(),
                title: z
                  .string()
                  .nullable()
                  .meta({ description: 'Title of the linked page, when available.' })
                  .exactOptional(),
                unwound_url: z
                  .string()
                  .nullable()
                  .meta({ description: 'The final destination after following redirects.' })
                  .exactOptional(),
                url: z.string().meta({ description: 'The t.co shortened URL.' }),
              })
              .meta({ description: 'A URL entity found in profile text.' }),
          )
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .meta({ description: "Entities for the User's profile website URL." })
      .exactOptional(),
  })
  .meta({ description: "A list of metadata found in the User's profile description." })

export type UserEntities = z.infer<typeof UserEntitiesSchema>

export const UserPublicMetricsSchema = z
  .object({
    followers_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Users who follow this User.' }),
    following_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Users this User follows.' }),
    like_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of Posts this User has liked.' })
      .exactOptional(),
    listed_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Lists that include this User.' }),
    media_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'Number of media items posted by this User.' })
      .exactOptional(),
    post_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of Posts (including Reposts) created by this User.' }),
  })
  .meta({ description: 'A list of metrics for this User.' })

export type UserPublicMetrics = z.infer<typeof UserPublicMetricsSchema>

export const UserSubscriptionSchema = z
  .object({
    subscribes_to_you: z
      .boolean()
      .meta({ description: 'Indicates if this User subscribes to you.' }),
  })
  .meta({ description: 'The subscription relationship between this User and you.' })

export type UserSubscription = z.infer<typeof UserSubscriptionSchema>

export const UserWithheldSchema = z
  .object({
    country_codes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
      })
      .exactOptional(),
    scope: z
      .literal('user')
      .nullable()
      .meta({
        description:
          'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Withholding details for withheld content.' })

export type UserWithheld = z.infer<typeof UserWithheldSchema>

export const UserSchema = z.object({
  active_follower_count: z
    .int()
    .meta({
      description:
        'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
    })
    .exactOptional(),
  affiliation: UserAffiliationSchema.exactOptional(),
  confirmed_email: z.string().exactOptional(),
  connection_status: UserConnectionStatusSchema.exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation time of this User.' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The text of this User's profile description (also known as bio), if the User provided one.",
    })
    .exactOptional(),
  entities: UserEntitiesSchema.exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of this User.' }).exactOptional(),
  is_identity_verified: z
    .boolean()
    .meta({ description: 'Indicates if this User has completed identity verification.' })
    .exactOptional(),
  location: z
    .string()
    .meta({
      description:
        "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
    })
    .exactOptional(),
  most_recent_post_id: z
    .string()
    .meta({ description: "Unique identifier of this User's most recent Post." })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The friendly name of this User, as shown on their profile.' })
    .exactOptional(),
  org_only: z
    .boolean()
    .meta({
      description:
        "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
    })
    .exactOptional(),
  parody: z
    .boolean()
    .meta({ description: 'Indicates if this User is a parody account.' })
    .exactOptional(),
  pinned_post_id: z
    .string()
    .meta({ description: "Unique identifier of this User's pinned Post." })
    .exactOptional(),
  profile_banner_url: z
    .string()
    .meta({ description: 'The URL to the profile banner for this User.' })
    .exactOptional(),
  profile_image_url: z
    .string()
    .meta({ description: 'The URL to the profile image for this User.' })
    .exactOptional(),
  protected: z
    .boolean()
    .meta({
      description:
        "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
    })
    .exactOptional(),
  public_metrics: UserPublicMetricsSchema.exactOptional(),
  receives_your_chat: z
    .string()
    .meta({
      description:
        "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
    })
    .exactOptional(),
  receives_your_dm: z
    .boolean()
    .meta({
      description:
        "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
    })
    .exactOptional(),
  subscriber_count: z
    .int()
    .meta({ description: 'The number of Premium subscribers of this User.' })
    .exactOptional(),
  subscribes_to_you: z
    .boolean()
    .meta({ description: 'Indicates if this User subscribes to you.' })
    .exactOptional(),
  subscription: UserSubscriptionSchema.exactOptional(),
  subscription_type: z
    .string()
    .meta({
      description:
        'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
    })
    .exactOptional(),
  url: z.string().meta({ description: "The URL specified in the User's profile." }).exactOptional(),
  username: z
    .string()
    .meta({ description: 'The X handle (screen name) of this User.' })
    .exactOptional(),
  verified: z
    .boolean()
    .meta({ description: 'Indicates if this User is a verified X User.' })
    .exactOptional(),
  verified_followers_count: z
    .int()
    .meta({ description: 'The number of verified followers of this User.' })
    .exactOptional(),
  verified_type: z
    .string()
    .meta({
      description:
        'The X Blue verified type of the user, e.g.: blue, government, business or none.',
    })
    .exactOptional(),
  withheld: UserWithheldSchema.exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const ExpansionsSchema = z.object({
  calls: z.array(CallSchema).exactOptional(),
  media: z.array(MediaSchema).exactOptional(),
  places: z.array(PlaceSchema).exactOptional(),
  polls: z.array(PollSchema).exactOptional(),
  posts: z.array(PostSchema).exactOptional(),
  topics: z.array(TopicSchema).exactOptional(),
  users: z.array(UserSchema).exactOptional(),
})

export type Expansions = z.infer<typeof ExpansionsSchema>

export const ProfileUpdateActivityResponsePayloadSchema = z.strictObject({
  after: z.string().exactOptional(),
  before: z.string().exactOptional(),
})

export type ProfileUpdateActivityResponsePayload = z.infer<
  typeof ProfileUpdateActivityResponsePayloadSchema
>

export const NewsActivityResponsePayloadSchema = z.strictObject({
  category: z.string().exactOptional(),
  headline: z.string().exactOptional(),
  hook: z.string().exactOptional(),
  summary: z.string().exactOptional(),
})

export type NewsActivityResponsePayload = z.infer<typeof NewsActivityResponsePayloadSchema>

export const TrendActivityLocationSchema = z
  .strictObject({
    country: z.string().exactOptional(),
    country_code: z.string().exactOptional(),
    name: z.string(),
    parent_id: z.int().exactOptional(),
    place_type: z.enum(['town', 'country', 'supername']).exactOptional(),
    woeid: z.int(),
  })
  .meta({ description: 'The location where the trend surfaced.' })

export type TrendActivityLocation = z.infer<typeof TrendActivityLocationSchema>

export const TrendActivityResponsePayloadSchema = z
  .strictObject({
    location: TrendActivityLocationSchema,
    trend_name: z.string(),
    tweet_count: z.int().exactOptional(),
  })
  .meta({ description: 'A newly surfaced trend in a WOEID location.' })

export type TrendActivityResponsePayload = z.infer<typeof TrendActivityResponsePayloadSchema>

export const FollowActivityResponsePayloadSchema = z.strictObject({
  source: UserSchema.exactOptional(),
  target: UserSchema.exactOptional(),
})

export type FollowActivityResponsePayload = z.infer<typeof FollowActivityResponsePayloadSchema>

export const PostIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a Post', examples: ['1346889436626259968'] })

export type PostId = z.infer<typeof PostIdSchema>

export const PostDeleteActivityResponsePayloadSchema = z
  .strictObject({ author_id: UserIdSchema, id: PostIdSchema })
  .meta({ description: 'The identity of a deleted Post.' })

export type PostDeleteActivityResponsePayload = z.infer<
  typeof PostDeleteActivityResponsePayloadSchema
>

export const LikeIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9_]{1,40}$/)
  .meta({
    description: 'The unique identifier of this Like.',
    examples: ['8ba4f34e6235d905a46bac021d98e923'],
  })

export type LikeId = z.infer<typeof LikeIdSchema>

export const LikeWithPostAuthorSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time of the Tweet.', examples: ['2021-01-06T18:40:40.000Z'] })
      .exactOptional(),
    id: LikeIdSchema.exactOptional(),
    liked_tweet_id: PostIdSchema.exactOptional(),
    timestamp_ms: z
      .int32()
      .meta({ description: 'Timestamp in milliseconds of creation.' })
      .exactOptional(),
    tweet_author_id: UserIdSchema.exactOptional(),
  })
  .meta({ description: 'A Like event, with the tweet author user and the tweet being liked' })

export type LikeWithPostAuthor = z.infer<typeof LikeWithPostAuthorSchema>

export const ActivityStreamingResponsePayloadSchema = z.xor([
  z.intersection(
    ProfileUpdateActivityResponsePayloadSchema,
    z.object({
      '../event_type': z.enum([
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
    }),
  ),
  z.intersection(
    NewsActivityResponsePayloadSchema,
    z.object({ '../event_type': z.literal('news.new') }),
  ),
  z.intersection(
    TrendActivityResponsePayloadSchema,
    z.object({ '../event_type': z.literal('trends.new') }),
  ),
  z.intersection(
    FollowActivityResponsePayloadSchema,
    z.object({
      '../event_type': z.enum([
        'follow.follow',
        'follow.unfollow',
        'subscriptions.subscribe',
        'subscriptions.unsubscribe',
      ]),
    }),
  ),
  z.intersection(
    PostSchema,
    z.object({
      '../event_type': z.enum([
        'post.create',
        'post.mention.create',
        'post.quote.create',
        'post.reply.create',
        'post.repost.create',
      ]),
    }),
  ),
  z.intersection(
    PostDeleteActivityResponsePayloadSchema,
    z.object({ '../event_type': z.literal('post.delete') }),
  ),
  z.intersection(LikeWithPostAuthorSchema, z.object({ '../event_type': z.literal('like.create') })),
])

export type ActivityStreamingResponsePayload = z.infer<
  typeof ActivityStreamingResponsePayloadSchema
>

export const ActivityStreamResponseSchema = z
  .object({
    data: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time the activity occurred, not when it was delivered.',
            examples: ['2026-10-06T22:20:14.123Z'],
          })
          .exactOptional(),
        event_type: z.string().exactOptional(),
        event_uuid: ActivityEventIdSchema.exactOptional(),
        filter: ActivitySubscriptionFilterSchema.exactOptional(),
        includes: ExpansionsSchema.exactOptional(),
        payload: ActivityStreamingResponsePayloadSchema.exactOptional(),
        tag: z.string().exactOptional(),
      })
      .exactOptional(),
    errors: z.array(ProblemSchema).min(1).exactOptional(),
  })
  .meta({
    description: 'An activity event or error that can be returned by the x activity streaming API.',
  })

export type ActivityStreamResponse = z.infer<typeof ActivityStreamResponseSchema>

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type AddChatGroupAdminsActionSignaturesMessageEventSignature = z.infer<
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupAdminsActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type AddChatGroupAdminsActionSignatures = z.infer<
  typeof AddChatGroupAdminsActionSignaturesSchema
>

export const AddChatGroupAdminsRequestSchema = z.strictObject({
  action_signatures: z
    .array(AddChatGroupAdminsActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  user_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(1)
    .meta({ description: 'List of member user IDs to make admins.' }),
})

export type AddChatGroupAdminsRequest = z.infer<typeof AddChatGroupAdminsRequestSchema>

export const AddChatGroupAdminsResponseDataSchema = z.object({
  added: z.boolean().meta({ description: 'Whether the admins were added.' }),
})

export type AddChatGroupAdminsResponseData = z.infer<typeof AddChatGroupAdminsResponseDataSchema>

export const AddChatGroupAdminsResponseSchema = z.object({
  data: AddChatGroupAdminsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddChatGroupAdminsResponse = z.infer<typeof AddChatGroupAdminsResponseSchema>

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type AddChatGroupMembersActionSignaturesMessageEventSignature = z.infer<
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupMembersActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddChatGroupMembersActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type AddChatGroupMembersActionSignatures = z.infer<
  typeof AddChatGroupMembersActionSignaturesSchema
>

export const AddChatGroupMembersConversationParticipantKeysSchema = z.object({
  encrypted_conversation_key: z
    .string()
    .meta({ description: "Conversation key encrypted with this participant's public key." }),
  public_key_version: z
    .string()
    .meta({ description: "Version of the participant's public key used for encryption." }),
  user_id: z.string().meta({ description: 'Participant user ID.' }),
})

export type AddChatGroupMembersConversationParticipantKeys = z.infer<
  typeof AddChatGroupMembersConversationParticipantKeysSchema
>

export const AddChatGroupMembersRequestSchema = z.object({
  action_signatures: z
    .array(AddChatGroupMembersActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  conversation_key_version: z
    .string()
    .meta({ description: 'Version of the new rotated conversation key.' })
    .exactOptional(),
  conversation_participant_keys: z
    .array(AddChatGroupMembersConversationParticipantKeysSchema)
    .meta({ description: 'Encrypted conversation keys for each participant.' })
    .exactOptional(),
  encrypted_avatar_url: z
    .string()
    .meta({ description: 'Re-encrypted group avatar URL with new conversation key.' })
    .exactOptional(),
  encrypted_title: z
    .string()
    .meta({ description: 'Re-encrypted group title with new conversation key.' })
    .exactOptional(),
  user_ids: z
    .array(z.string())
    .meta({ description: 'List of user IDs to add to the group conversation.' }),
})

export type AddChatGroupMembersRequest = z.infer<typeof AddChatGroupMembersRequestSchema>

export const AddChatGroupMembersResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddChatGroupMembersResponse = z.infer<typeof AddChatGroupMembersResponseSchema>

export const AddChatModeratorRequestSchema = z.strictObject({
  user_id: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({ description: 'The user to appoint as a moderator.' }),
})

export type AddChatModeratorRequest = z.infer<typeof AddChatModeratorRequestSchema>

export const AddChatModeratorResponseDataSchema = z.object({
  moderator_user_ids: z
    .array(z.string())
    .meta({ description: 'The user IDs currently appointed as chat moderators.' }),
})

export type AddChatModeratorResponseData = z.infer<typeof AddChatModeratorResponseDataSchema>

export const AddChatModeratorResponseSchema = z.object({
  data: AddChatModeratorResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddChatModeratorResponse = z.infer<typeof AddChatModeratorResponseSchema>

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type AddConversationKeysActionSignaturesMessageEventSignature = z.infer<
  typeof AddConversationKeysActionSignaturesMessageEventSignatureSchema
>

export const AddConversationKeysActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: AddConversationKeysActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type AddConversationKeysActionSignatures = z.infer<
  typeof AddConversationKeysActionSignaturesSchema
>

export const AddConversationKeysConversationParticipantKeysSchema = z.object({
  encrypted_conversation_key: z
    .string()
    .meta({ description: "Conversation key encrypted with this participant's public key." }),
  public_key_version: z
    .string()
    .meta({ description: "Version of the participant's public key used for encryption." }),
  user_id: z.string().meta({ description: 'Participant user ID.' }),
})

export type AddConversationKeysConversationParticipantKeys = z.infer<
  typeof AddConversationKeysConversationParticipantKeysSchema
>

export const AddConversationKeysRequestSchema = z.object({
  action_signatures: z
    .array(AddConversationKeysActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  base64_encoded_key_rotation: z
    .string()
    .meta({ description: 'Base64-encoded key rotation payload for ratchet tree key management.' })
    .exactOptional(),
  conversation_key_version: z
    .string()
    .meta({
      description:
        'Version of the conversation encryption key (typically a timestamp in milliseconds).',
    }),
  conversation_participant_keys: z
    .array(AddConversationKeysConversationParticipantKeysSchema)
    .meta({ description: 'Encrypted conversation keys for each participant.' }),
})

export type AddConversationKeysRequest = z.infer<typeof AddConversationKeysRequestSchema>

export const AddConversationKeysResponseDataSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'Canonical ID of the conversation.' })
    .exactOptional(),
  sequence_id: z.string().meta({ description: 'Sequence ID of the key change.' }).exactOptional(),
})

export type AddConversationKeysResponseData = z.infer<typeof AddConversationKeysResponseDataSchema>

export const AddConversationKeysResponseSchema = z.object({
  data: AddConversationKeysResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddConversationKeysResponse = z.infer<typeof AddConversationKeysResponseSchema>

export const AddListsMemberRequestSchema = z.strictObject({
  user_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type AddListsMemberRequest = z.infer<typeof AddListsMemberRequestSchema>

export const AddListsMemberResponseDataSchema = z.object({
  is_member: z
    .boolean()
    .meta({ description: 'Indicates whether the user is a member of the List.' }),
})

export type AddListsMemberResponseData = z.infer<typeof AddListsMemberResponseDataSchema>

export const AddListsMemberResponseSchema = z.object({
  data: AddListsMemberResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddListsMemberResponse = z.infer<typeof AddListsMemberResponseSchema>

export const AddMediaToLibraryMonetizationSchema = z.strictObject({
  allowed_countries: z
    .array(z.string().regex(/^[A-Za-z]{2}$/))
    .meta({
      description:
        'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
    })
    .exactOptional(),
  blocked_advertiser_category_ids: z
    .array(z.int())
    .meta({
      description:
        'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
    })
    .exactOptional(),
  blocked_advertiser_ids: z
    .array(z.string())
    .meta({ description: 'Advertiser account ids whose ads may not run against the video.' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
    })
    .exactOptional(),
  program_id: z
    .string()
    .meta({
      description:
        'Amplify program to monetize the video through, instead of `video_category_ids`.',
    })
    .exactOptional(),
  video_category_ids: z
    .array(z.int())
    .max(2)
    .meta({
      description:
        'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
    })
    .exactOptional(),
})

export type AddMediaToLibraryMonetization = z.infer<typeof AddMediaToLibraryMonetizationSchema>

export const AddMediaToLibraryRequestSchema = z.object({
  description: z
    .string()
    .max(200)
    .meta({ description: 'Description shown with the video in the player card.' })
    .exactOptional(),
  label: z.string().meta({ description: 'Label of the item in the library.' }).exactOptional(),
  media_key: z
    .string()
    .regex(/^[0-9]+_[0-9]+$/)
    .meta({ description: 'The media key of the uploaded image, GIF or video to add.' }),
  monetization: AddMediaToLibraryMonetizationSchema.meta({
    description: 'Monetization settings. Videos only.',
  }).exactOptional(),
  name: z.string().meta({ description: 'Name of the item in the library.' }).exactOptional(),
  title: z
    .string()
    .max(70)
    .meta({ description: 'Title shown with the video in the player card.' })
    .exactOptional(),
})

export type AddMediaToLibraryRequest = z.infer<typeof AddMediaToLibraryRequestSchema>

export const AddMediaToLibraryResponseDataSchema = z.object({
  media_key: z.string().meta({ description: 'The media key of the library item.' }),
})

export type AddMediaToLibraryResponseData = z.infer<typeof AddMediaToLibraryResponseDataSchema>

export const AddMediaToLibraryResponseSchema = z.object({
  data: AddMediaToLibraryResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddMediaToLibraryResponse = z.infer<typeof AddMediaToLibraryResponseSchema>

export const AddPostToAmplifyProgramsRequestSchema = z.object({
  blocked_advertiser_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .meta({ description: 'Advertiser account ids whose pre-rolls may not run on this post.' })
    .exactOptional(),
  post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The post to publish. It must belong to the user.' }),
  program_ids: z
    .array(z.string().regex(/^[A-Za-z0-9_-]{1,64}$/))
    .min(1)
    .meta({ description: 'The programs to publish the post into.' }),
  promotion_ends_at: z
    .string()
    .meta({ description: 'When promotion of the post ends (ISO 8601).' })
    .exactOptional(),
})

export type AddPostToAmplifyProgramsRequest = z.infer<typeof AddPostToAmplifyProgramsRequestSchema>

export const AddPostToAmplifyProgramsResponseDataSchema = z.object({
  added: z.boolean().meta({ description: 'Whether the post was published into the programs.' }),
})

export type AddPostToAmplifyProgramsResponseData = z.infer<
  typeof AddPostToAmplifyProgramsResponseDataSchema
>

export const AddPostToAmplifyProgramsResponseSchema = z.object({
  data: AddPostToAmplifyProgramsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddPostToAmplifyProgramsResponse = z.infer<
  typeof AddPostToAmplifyProgramsResponseSchema
>

export const AddUserPublicKeyPublicKeySchema = z.object({
  identity_public_key_signature: z
    .string()
    .meta({ description: 'Signature over the identity public key.' })
    .exactOptional(),
  public_key: z
    .string()
    .meta({ description: 'Identity public key (base64 encoded).' })
    .exactOptional(),
  public_key_fingerprint: z
    .string()
    .meta({ description: 'Fingerprint of the identity public key.' })
    .exactOptional(),
  registration_method: z
    .string()
    .meta({ description: 'Registration method for the public key.' })
    .exactOptional(),
  signing_public_key: z
    .string()
    .meta({ description: 'Signing public key (base64 encoded).' })
    .exactOptional(),
  signing_public_key_signature: z
    .string()
    .meta({ description: 'Signature over the signing public key.' })
    .exactOptional(),
})

export type AddUserPublicKeyPublicKey = z.infer<typeof AddUserPublicKeyPublicKeySchema>

export const AddUserPublicKeyRequestSchema = z.object({
  public_key: AddUserPublicKeyPublicKeySchema.meta({
    description: 'Public key registration payload.',
  }),
})

export type AddUserPublicKeyRequest = z.infer<typeof AddUserPublicKeyRequestSchema>

export const AddUserPublicKeyResponseDataSchema = z.object({
  juicebox_config: z
    .object({})
    .meta({ description: 'Juicebox recovery-service configuration for this key.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .meta({ description: 'Version assigned to the registered public key.' })
    .exactOptional(),
})

export type AddUserPublicKeyResponseData = z.infer<typeof AddUserPublicKeyResponseDataSchema>

export const AddUserPublicKeyResponseSchema = z.object({
  data: AddUserPublicKeyResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AddUserPublicKeyResponse = z.infer<typeof AddUserPublicKeyResponseSchema>

export const AnalyticsTimestampedMetricsSchema = z
  .array(
    z.object({
      metrics: z
        .object({
          app_install_attempts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          app_opens: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          bookmarks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          detail_expands: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          email_tweet: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          engagements: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          follows: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          hashtag_clicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          impressions: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          likes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          media_views: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          permalink_clicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          quote_tweets: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          replies: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          retweets: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          shares: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          unfollows: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          unlikes: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          url_clicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
          user_profile_clicks: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Engagement metric counts for this bucket.' })
        .exactOptional(),
      timestamp: z
        .string()
        .nullable()
        .meta({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Time-bucketed engagement metrics for the Post, one entry per granularity bucket.',
  })

export type AnalyticsTimestampedMetrics = z.infer<typeof AnalyticsTimestampedMetricsSchema>

export const AnalyticsSchema = z.object({
  app_install_attempts: z.int().exactOptional(),
  app_opens: z.int().exactOptional(),
  bookmarks: z.int().exactOptional(),
  detail_expands: z.int().exactOptional(),
  email_tweet: z.int().exactOptional(),
  engagements: z.int().exactOptional(),
  follows: z.int().exactOptional(),
  hashtag_clicks: z.int().exactOptional(),
  id: z.string().exactOptional(),
  impressions: z.int().exactOptional(),
  likes: z.int().exactOptional(),
  media_views: z.int().exactOptional(),
  permalink_clicks: z.int().exactOptional(),
  quote_tweets: z.int().exactOptional(),
  replies: z.int().exactOptional(),
  retweets: z.int().exactOptional(),
  shares: z.int().exactOptional(),
  timestamp: z.string().exactOptional(),
  timestamped_metrics: AnalyticsTimestampedMetricsSchema.exactOptional(),
  unfollows: z.int().exactOptional(),
  unlikes: z.int().exactOptional(),
  url_clicks: z.int().exactOptional(),
  user_profile_clicks: z.int().exactOptional(),
})

export type Analytics = z.infer<typeof AnalyticsSchema>

export const AnalyticsIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a Analytics' })

export type AnalyticsId = z.infer<typeof AnalyticsIdSchema>

export const AppendMediaUploadRequestSchema = z.strictObject({
  media: z
    .union([z.file(), z.string()])
    .meta({
      description:
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
  segment_index: z
    .int()
    .min(0)
    .max(9999)
    .meta({ description: "The segment's position in the file, counting from 0." }),
})

export type AppendMediaUploadRequest = z.infer<typeof AppendMediaUploadRequestSchema>

export const AppendMediaUploadResponseDataSchema = z.object({
  expires_at: z
    .int()
    .meta({ description: 'Epoch seconds when the upload session expires.' })
    .exactOptional(),
})

export type AppendMediaUploadResponseData = z.infer<typeof AppendMediaUploadResponseDataSchema>

export const AppendMediaUploadResponseSchema = z.object({
  data: AppendMediaUploadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type AppendMediaUploadResponse = z.infer<typeof AppendMediaUploadResponseSchema>

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature = z.infer<
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const ApproveChatGroupAdminRequestActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type ApproveChatGroupAdminRequestActionSignatures = z.infer<
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema
>

export const ApproveChatGroupAdminRequestRequestSchema = z.strictObject({
  action_signatures: z
    .array(ApproveChatGroupAdminRequestActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type ApproveChatGroupAdminRequestRequest = z.infer<
  typeof ApproveChatGroupAdminRequestRequestSchema
>

export const ApproveChatGroupAdminRequestResponseDataSchema = z.object({
  approved: z.boolean().meta({ description: 'Whether the admin request was approved.' }),
})

export type ApproveChatGroupAdminRequestResponseData = z.infer<
  typeof ApproveChatGroupAdminRequestResponseDataSchema
>

export const ApproveChatGroupAdminRequestResponseSchema = z.object({
  data: ApproveChatGroupAdminRequestResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ApproveChatGroupAdminRequestResponse = z.infer<
  typeof ApproveChatGroupAdminRequestResponseSchema
>

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type ArchiveChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const ArchiveChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: ArchiveChatConversationActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type ArchiveChatConversationActionSignatures = z.infer<
  typeof ArchiveChatConversationActionSignaturesSchema
>

export const ArchiveChatConversationRequestSchema = z.strictObject({
  action_signatures: z
    .array(ArchiveChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type ArchiveChatConversationRequest = z.infer<typeof ArchiveChatConversationRequestSchema>

export const ArchiveChatConversationResponseDataSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: 'Whether the conversation is archived for the authenticated user.' }),
})

export type ArchiveChatConversationResponseData = z.infer<
  typeof ArchiveChatConversationResponseDataSchema
>

export const ArchiveChatConversationResponseSchema = z.object({
  data: ArchiveChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ArchiveChatConversationResponse = z.infer<typeof ArchiveChatConversationResponseSchema>

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = z.strictObject({
  from_index: z.int().min(0).meta({ description: 'Start index of the tagged span.' }),
  text: z.string().meta({ description: 'The tagged text.' }),
  to_index: z.int().min(0).meta({ description: 'End index of the tagged span.' }),
})

export type ArticleCreateDraftContentStateBlocksDataCashtags = z.infer<
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = z.strictObject({
  from_index: z.int().min(0).meta({ description: 'Start index of the tagged span.' }),
  text: z.string().meta({ description: 'The tagged text.' }),
  to_index: z.int().min(0).meta({ description: 'End index of the tagged span.' }),
})

export type ArticleCreateDraftContentStateBlocksDataHashtags = z.infer<
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = z.strictObject({
  from_index: z.int().min(0).meta({ description: 'Start index of the tagged span.' }),
  text: z.string().meta({ description: 'The tagged text.' }),
  to_index: z.int().min(0).meta({ description: 'End index of the tagged span.' }),
})

export type ArticleCreateDraftContentStateBlocksDataMentions = z.infer<
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema
>

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = z.strictObject({
  from_index: z.int().min(0).meta({ description: 'Start index of the tagged span.' }),
  text: z.string().meta({ description: 'The tagged text.' }),
  to_index: z.int().min(0).meta({ description: 'End index of the tagged span.' }),
})

export type ArticleCreateDraftContentStateBlocksDataUrls = z.infer<
  typeof ArticleCreateDraftContentStateBlocksDataUrlsSchema
>

export const ArticleCreateDraftContentStateBlocksDataSchema = z.strictObject({
  cashtags: z
    .array(ArticleCreateDraftContentStateBlocksDataCashtagsSchema)
    .meta({ description: 'Cashtag spans in this block.' })
    .exactOptional(),
  hashtags: z
    .array(ArticleCreateDraftContentStateBlocksDataHashtagsSchema)
    .meta({ description: 'Hashtag spans in this block.' })
    .exactOptional(),
  mentions: z
    .array(ArticleCreateDraftContentStateBlocksDataMentionsSchema)
    .meta({ description: 'Mention spans in this block.' })
    .exactOptional(),
  urls: z
    .array(ArticleCreateDraftContentStateBlocksDataUrlsSchema)
    .meta({ description: 'URL spans in this block.' })
    .exactOptional(),
})

export type ArticleCreateDraftContentStateBlocksData = z.infer<
  typeof ArticleCreateDraftContentStateBlocksDataSchema
>

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = z.strictObject({
  key: z.int().min(0).meta({ description: 'The key of the referenced entity, as an integer.' }),
  length: z.int().min(0).meta({ description: 'Length of the entity range.' }),
  offset: z.int().min(0).meta({ description: 'Start offset in the text.' }),
})

export type ArticleCreateDraftContentStateBlocksEntityRanges = z.infer<
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema
>

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = z.strictObject({
  length: z.int().min(0).meta({ description: 'Length of the styled range.' }),
  offset: z.int().min(0).meta({ description: 'Start offset in the text.' }),
  style: z.enum(['bold', 'italic', 'strikethrough']).meta({ description: 'The inline style.' }),
})

export type ArticleCreateDraftContentStateBlocksInlineStyleRanges = z.infer<
  typeof ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema
>

export const ArticleCreateDraftContentStateBlocksSchema = z.strictObject({
  data: ArticleCreateDraftContentStateBlocksDataSchema.meta({
    description: 'Block-level metadata for mentions, hashtags, cashtags, and URLs.',
  }).exactOptional(),
  entity_ranges: z
    .array(ArticleCreateDraftContentStateBlocksEntityRangesSchema)
    .meta({
      description:
        'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
    })
    .exactOptional(),
  inline_style_ranges: z
    .array(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema)
    .meta({
      description:
        'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
    })
    .exactOptional(),
  key: z.string().meta({ description: 'Optional block key.' }).exactOptional(),
  text: z
    .string()
    .meta({
      description:
        'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
    }),
  type: z
    .enum([
      'unstyled',
      'header-one',
      'header-two',
      'unordered-list-item',
      'ordered-list-item',
      'blockquote',
      'atomic',
    ])
    .meta({
      description:
        'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
    }),
})

export type ArticleCreateDraftContentStateBlocks = z.infer<
  typeof ArticleCreateDraftContentStateBlocksSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = z.strictObject({
  media_category: z.string(),
  media_id: z.string(),
})

export type ArticleCreateDraftContentStateEntitiesValueDataMediaItems = z.infer<
  typeof ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = z.strictObject({
  caption: z.string().meta({ description: 'Caption text.' }).exactOptional(),
  entity_key: z
    .string()
    .meta({
      description:
        'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
    })
    .exactOptional(),
  markdown: z
    .string()
    .meta({
      description:
        'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
    })
    .exactOptional(),
  media_items: z
    .array(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema)
    .meta({ description: 'Media keys. Used with type image.' })
    .exactOptional(),
  post_id: z
    .string()
    .meta({ description: 'The ID of the post to embed. Used with type post.' })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL. Used with type link.' }).exactOptional(),
})

export type ArticleCreateDraftContentStateEntitiesValueData = z.infer<
  typeof ArticleCreateDraftContentStateEntitiesValueDataSchema
>

export const ArticleCreateDraftContentStateEntitiesValueSchema = z.strictObject({
  data: ArticleCreateDraftContentStateEntitiesValueDataSchema.meta({
    description:
      'Fields: post_id (post), url (link), media_items (image), markdown (markdown), entity_key (emoji). divider and latex use an empty data object; latex source is the block text, and emoji uses the block text for the character(s). Tables are markdown; article storage has no table entity type.',
  }),
  mutability: z
    .enum(['immutable', 'mutable', 'segmented'])
    .meta({
      description:
        'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
    }),
  type: z
    .enum(['post', 'link', 'image', 'emoji', 'markdown', 'divider', 'latex'])
    .meta({
      description:
        'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
    }),
})

export type ArticleCreateDraftContentStateEntitiesValue = z.infer<
  typeof ArticleCreateDraftContentStateEntitiesValueSchema
>

export const ArticleCreateDraftContentStateEntitiesSchema = z.strictObject({
  key: z
    .string()
    .meta({
      description:
        'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
    }),
  value: ArticleCreateDraftContentStateEntitiesValueSchema,
})

export type ArticleCreateDraftContentStateEntities = z.infer<
  typeof ArticleCreateDraftContentStateEntitiesSchema
>

export const ArticleCreateDraftContentStateSchema = z.strictObject({
  blocks: z
    .array(ArticleCreateDraftContentStateBlocksSchema)
    .meta({ description: 'The text blocks that make up the article body.' }),
  entities: z
    .array(ArticleCreateDraftContentStateEntitiesSchema)
    .meta({
      description:
        'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
    }),
})

export type ArticleCreateDraftContentState = z.infer<typeof ArticleCreateDraftContentStateSchema>

export const ArticleCreateDraftCoverMediaSchema = z.strictObject({
  media_category: z.string().meta({ description: 'The media category (e.g. tweet_image).' }),
  media_id: z.string().meta({ description: 'The media ID from the media upload endpoint.' }),
})

export type ArticleCreateDraftCoverMedia = z.infer<typeof ArticleCreateDraftCoverMediaSchema>

export const ArticleCreateDraftRequestSchema = z
  .strictObject({
    content_state: ArticleCreateDraftContentStateSchema.meta({
      description:
        'DraftJS content state representing the article body. Special formatting (markdown/code/tables, dividers, LaTeX, emoji, images, embedded posts) uses atomic blocks with entity_ranges pointing into entities.',
    }),
    cover_media: ArticleCreateDraftCoverMediaSchema.meta({
      description: 'Optional cover media for the Article.',
    }).exactOptional(),
    title: z.string().min(1).meta({ description: 'The title of the Article.' }),
  })
  .meta({ description: 'Create a draft Article.' })

export type ArticleCreateDraftRequest = z.infer<typeof ArticleCreateDraftRequestSchema>

export const ArticleCreateDraftResponseDataSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Unique identifier of the created draft Article.' }),
  title: z.string().meta({ description: 'The title of the draft Article.' }),
})

export type ArticleCreateDraftResponseData = z.infer<typeof ArticleCreateDraftResponseDataSchema>

export const ArticleCreateDraftResponseSchema = z.object({
  data: ArticleCreateDraftResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ArticleCreateDraftResponse = z.infer<typeof ArticleCreateDraftResponseSchema>

export const ArticlePublishResponseDataSchema = z.object({
  post_id: z
    .string()
    .meta({ description: 'The ID of the post created for the published Article.' }),
})

export type ArticlePublishResponseData = z.infer<typeof ArticlePublishResponseDataSchema>

export const ArticlePublishResponseSchema = z.object({
  data: ArticlePublishResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ArticlePublishResponse = z.infer<typeof ArticlePublishResponseSchema>

export const BlockUsersDmsResponseDataSchema = z.object({
  blocked: z.boolean().meta({ description: 'Indicates whether the target user is DM-blocked.' }),
})

export type BlockUsersDmsResponseData = z.infer<typeof BlockUsersDmsResponseDataSchema>

export const BlockUsersDmsResponseSchema = z.object({
  data: BlockUsersDmsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type BlockUsersDmsResponse = z.infer<typeof BlockUsersDmsResponseSchema>

export const BroadcastSchema = z.object({
  available_for_replay: z.boolean().exactOptional(),
  broadcast_id: z.string().exactOptional(),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  created_at_ms: z.string().exactOptional(),
  end_ms: z.string().exactOptional(),
  height: z.int().exactOptional(),
  id: z.string().exactOptional(),
  image_url: z.string().exactOptional(),
  image_url_medium: z.string().exactOptional(),
  image_url_small: z.string().exactOptional(),
  is_high_latency: z.boolean().exactOptional(),
  language: z.string().exactOptional(),
  live_category_id: z
    .string()
    .meta({
      description:
        'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
    })
    .exactOptional(),
  media_key: z.string().exactOptional(),
  scheduled_end_ms: z.string().exactOptional(),
  scheduled_start_ms: z.string().exactOptional(),
  share_url: z.string().exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the source the broadcast streams from, as returned by GET /2/sources.',
    })
    .exactOptional(),
  start_ms: z.string().exactOptional(),
  state: z.string().exactOptional(),
  title: z.string().exactOptional(),
  total_watched: z.string().exactOptional(),
  total_watching: z.string().exactOptional(),
  tweet_id: z.string().exactOptional(),
  twitter_user_id: z.string().exactOptional(),
  updated_at_ms: z.string().exactOptional(),
  width: z.int().exactOptional(),
})

export type Broadcast = z.infer<typeof BroadcastSchema>

export const BroadcastChatMessageSchema = z.object({
  author_id: z.string().exactOptional(),
  author_name: z.string().exactOptional(),
  author_username: z.string().exactOptional(),
  broadcast_id: z.string().exactOptional(),
  created_at_ms: z.string().exactOptional(),
  id: z.string().exactOptional(),
  relay_source: z.string().exactOptional(),
  relay_user: z.string().exactOptional(),
  reply_to: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type BroadcastChatMessage = z.infer<typeof BroadcastChatMessageSchema>

export const BroadcastChatMuteSchema = z.object({
  end_at_ms: z
    .string()
    .meta({
      description:
        'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
    })
    .exactOptional(),
  user_id: z.string().meta({ description: "The muted user's ID." }).exactOptional(),
})

export type BroadcastChatMute = z.infer<typeof BroadcastChatMuteSchema>

export const CancelScheduledCallResponseDataSchema = z.strictObject({
  cancelled: z
    .boolean()
    .meta({ description: 'Whether the occurrences are cancelled.' })
    .exactOptional(),
})

export type CancelScheduledCallResponseData = z.infer<typeof CancelScheduledCallResponseDataSchema>

export const CancelScheduledCallResponseSchema = z.object({
  data: CancelScheduledCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CancelScheduledCallResponse = z.infer<typeof CancelScheduledCallResponseSchema>

export const ChatConversationAdminSettingsSchema = z
  .object({
    add_member: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether only admins may add members.' })
      .exactOptional(),
    block_screen_capture: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
      })
      .exactOptional(),
    edit_group_info: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether only admins may edit group info.' })
      .exactOptional(),
    edit_message_ttl: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether only admins may edit the message TTL.' })
      .exactOptional(),
    send_message: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether only admins may send messages.' })
      .exactOptional(),
    start_call: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether only admins may start a call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Group actions restricted to admins. true means only admins can perform the action.',
  })

export type ChatConversationAdminSettings = z.infer<typeof ChatConversationAdminSettingsSchema>

export const ChatConversationInviteSchema = z
  .object({
    admin_user_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier of the admin who turned on the invite link.' })
      .exactOptional(),
    expires_at: z
      .string()
      .nullable()
      .meta({ description: 'When the invite link stops working.' })
      .exactOptional(),
    invite_url: z.string().meta({ description: 'The shareable invite link.' }),
    token: z
      .string()
      .nullable()
      .meta({ description: 'Token identifying this invite link.' })
      .exactOptional(),
    welcome_message: z
      .string()
      .nullable()
      .meta({ description: 'Message shown to Users who join through the invite link.' })
      .exactOptional(),
  })
  .meta({ description: 'An active invite link for a group Chat conversation.' })

export type ChatConversationInvite = z.infer<typeof ChatConversationInviteSchema>

export const ChatConversationPendingMemberIdsSchema = z
  .array(z.string())
  .meta({
    description:
      'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
  })

export type ChatConversationPendingMemberIds = z.infer<
  typeof ChatConversationPendingMemberIdsSchema
>

export const ChatConversationSchema = z.object({
  admin_ids: z.array(z.string()).exactOptional(),
  admin_settings: ChatConversationAdminSettingsSchema.exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  group_avatar_url: z.string().exactOptional(),
  group_description: z
    .string()
    .meta({
      description: 'The group description, encrypted with the conversation key like group_name.',
    })
    .exactOptional(),
  group_description_key_version: z
    .string()
    .meta({ description: 'The conversation key version that group_description is encrypted with.' })
    .exactOptional(),
  group_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  invite: ChatConversationInviteSchema.exactOptional(),
  is_archived: z
    .boolean()
    .meta({ description: 'Whether the authenticated user archived this conversation.' })
    .exactOptional(),
  is_muted: z.boolean().exactOptional(),
  last_read_event_id: z
    .string()
    .meta({
      description:
        'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
    })
    .exactOptional(),
  member_ids: z.array(z.string()).exactOptional(),
  message_ttl_ms: z.int().exactOptional(),
  newest_event_id: z
    .string()
    .meta({ description: 'The ID of the latest notifying message in the conversation.' })
    .exactOptional(),
  participant_ids: z.array(z.string()).exactOptional(),
  pending_member_ids: ChatConversationPendingMemberIdsSchema.exactOptional(),
  screen_capture_blocking_enabled: z.boolean().exactOptional(),
  screen_capture_detection_enabled: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  unread: z
    .boolean()
    .meta({
      description:
        'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
    })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ChatConversation = z.infer<typeof ChatConversationSchema>

export const ChatGroupInviteSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'ID of the group conversation the link joins.' })
    .exactOptional(),
  expires_at: z
    .string()
    .meta({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    })
    .exactOptional(),
  group_avatar_url: z
    .string()
    .meta({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    })
    .exactOptional(),
  group_name: z
    .string()
    .meta({ description: 'Group name shown on the invite preview, stored unencrypted.' })
    .exactOptional(),
  invite_url: z.string().meta({ description: 'Shareable invite link.' }).exactOptional(),
  join_state: z
    .string()
    .meta({
      description:
        "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
    })
    .exactOptional(),
  member_count: z.int().meta({ description: 'Number of members in the group.' }).exactOptional(),
  token: z
    .string()
    .meta({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    })
    .exactOptional(),
  welcome_message: z
    .string()
    .meta({ description: 'Message shown to people who open the link.' })
    .exactOptional(),
})

export type ChatGroupInvite = z.infer<typeof ChatGroupInviteSchema>

export const ChatMediaUploadAppendRequestSchema = z.strictObject({
  conversation_id: z
    .string()
    .meta({ description: 'The XChat conversation the upload belongs to.' }),
  media: z
    .union([z.file(), z.string()])
    .meta({
      description:
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
  media_hash_key: z
    .string()
    .meta({ description: 'The media hash key returned by the initialize step.' }),
  segment_index: z
    .int()
    .min(0)
    .max(999)
    .meta({ description: 'The index of this segment in the upload sequence.' }),
})

export type ChatMediaUploadAppendRequest = z.infer<typeof ChatMediaUploadAppendRequestSchema>

export const ChatMediaUploadAppendResponseDataSchema = z.object({
  expires_at: z
    .int()
    .meta({ description: 'Epoch seconds when the upload session expires.' })
    .exactOptional(),
})

export type ChatMediaUploadAppendResponseData = z.infer<
  typeof ChatMediaUploadAppendResponseDataSchema
>

export const ChatMediaUploadAppendResponseSchema = z.object({
  data: ChatMediaUploadAppendResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ChatMediaUploadAppendResponse = z.infer<typeof ChatMediaUploadAppendResponseSchema>

export const ChatMediaUploadFinalizeRequestSchema = z.strictObject({
  conversation_id: z
    .string()
    .meta({ description: 'The XChat conversation the upload belongs to.' }),
  media_hash_key: z
    .string()
    .meta({ description: 'The media hash key returned by the initialize step.' }),
  message_id: z
    .string()
    .meta({ description: 'Optional message identifier associated with the upload.' })
    .exactOptional(),
  num_parts: z
    .string()
    .meta({ description: 'Total number of uploaded parts, as a numeric string.' }),
  ttl_msec: z
    .string()
    .meta({ description: 'Optional TTL for the media in milliseconds, as a numeric string.' })
    .exactOptional(),
})

export type ChatMediaUploadFinalizeRequest = z.infer<typeof ChatMediaUploadFinalizeRequestSchema>

export const ChatMediaUploadFinalizeResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Whether the upload was finalized.' }),
})

export type ChatMediaUploadFinalizeResponseData = z.infer<
  typeof ChatMediaUploadFinalizeResponseDataSchema
>

export const ChatMediaUploadFinalizeResponseSchema = z.object({
  data: ChatMediaUploadFinalizeResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ChatMediaUploadFinalizeResponse = z.infer<typeof ChatMediaUploadFinalizeResponseSchema>

export const ChatMediaUploadInitializeRequestSchema = z.strictObject({
  conversation_id: z
    .string()
    .meta({ description: 'The XChat conversation the upload belongs to.' }),
  total_bytes: z.int().min(0).meta({ description: 'Total size of the media upload in bytes.' }),
})

export type ChatMediaUploadInitializeRequest = z.infer<
  typeof ChatMediaUploadInitializeRequestSchema
>

export const ChatMediaUploadInitializeResponseDataSchema = z.object({
  conversation_id: z.string().meta({ description: 'Canonical ID of the conversation.' }),
  media_hash_key: z.string().meta({ description: 'Hash key addressing the uploaded media.' }),
  session_id: z.string().meta({ description: 'Upload session ID.' }),
})

export type ChatMediaUploadInitializeResponseData = z.infer<
  typeof ChatMediaUploadInitializeResponseDataSchema
>

export const ChatMediaUploadInitializeResponseSchema = z.object({
  data: ChatMediaUploadInitializeResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ChatMediaUploadInitializeResponse = z.infer<
  typeof ChatMediaUploadInitializeResponseSchema
>

export const ChatMessageEventSchema = z.object({
  conversation_id: z.string().exactOptional(),
  conversation_key_version: z
    .string()
    .meta({
      description:
        "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
    })
    .exactOptional(),
  conversation_token: z
    .string()
    .meta({ description: 'Usually present on encrypted events; unencrypted events have none.' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  encoded_event: z.string().exactOptional(),
  id: z.string().exactOptional(),
  is_trusted: z.boolean().exactOptional(),
  message_event_signature: z
    .object({})
    .meta({
      description:
        'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
    })
    .exactOptional(),
  previous_id: z.string().exactOptional(),
  sender_id: z.string().exactOptional(),
})

export type ChatMessageEvent = z.infer<typeof ChatMessageEventSchema>

export const ChatMessageRequestConversationKeyEventsSchema = z
  .array(z.string())
  .meta({ description: 'The conversation key change events needed to decrypt `message_events`.' })

export type ChatMessageRequestConversationKeyEvents = z.infer<
  typeof ChatMessageRequestConversationKeyEventsSchema
>

export const ChatMessageRequestMessageEventsSchema = z
  .array(z.string())
  .meta({
    description:
      "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
  })

export type ChatMessageRequestMessageEvents = z.infer<typeof ChatMessageRequestMessageEventsSchema>

export const ChatMessageRequestSocialProofUserIdsSchema = z
  .array(z.string())
  .meta({ description: 'IDs of users the authenticated user follows who also follow the sender.' })

export type ChatMessageRequestSocialProofUserIds = z.infer<
  typeof ChatMessageRequestSocialProofUserIdsSchema
>

export const ChatMessageRequestSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' })
    .exactOptional(),
  conversation_key_events: ChatMessageRequestConversationKeyEventsSchema.exactOptional(),
  encoded_message_create_event: z
    .string()
    .meta({
      description:
        'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
    })
    .exactOptional(),
  has_more_events: z
    .boolean()
    .meta({
      description: 'Whether the conversation has older message events than `message_events`.',
    })
    .exactOptional(),
  message_events: ChatMessageRequestMessageEventsSchema.exactOptional(),
  sender_id: z
    .string()
    .meta({ description: 'The user ID of the user who sent the request.' })
    .exactOptional(),
  sender_recently_modified_profile: z
    .boolean()
    .meta({
      description:
        'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
    })
    .exactOptional(),
  social_proof_user_ids: ChatMessageRequestSocialProofUserIdsSchema.exactOptional(),
})

export type ChatMessageRequest = z.infer<typeof ChatMessageRequestSchema>

export const ChatMessageRequestDetailConversationKeyEventsSchema = z
  .array(z.string())
  .meta({ description: 'The conversation key change events needed to decrypt `message_events`.' })

export type ChatMessageRequestDetailConversationKeyEvents = z.infer<
  typeof ChatMessageRequestDetailConversationKeyEventsSchema
>

export const ChatMessageRequestDetailMessageEventsSchema = z
  .array(z.string())
  .meta({
    description:
      'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
  })

export type ChatMessageRequestDetailMessageEvents = z.infer<
  typeof ChatMessageRequestDetailMessageEventsSchema
>

export const ChatMessageRequestDetailSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' })
    .exactOptional(),
  conversation_key_events: ChatMessageRequestDetailConversationKeyEventsSchema.exactOptional(),
  has_more_events: z
    .boolean()
    .meta({
      description:
        "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
    })
    .exactOptional(),
  message_events: ChatMessageRequestDetailMessageEventsSchema.exactOptional(),
  message_request_state: z
    .string()
    .meta({
      description:
        "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
    })
    .exactOptional(),
  participant_id: z
    .string()
    .meta({
      description:
        'The other user in the conversation: the sender when `message_request_state` is `received`.',
    })
    .exactOptional(),
})

export type ChatMessageRequestDetail = z.infer<typeof ChatMessageRequestDetailSchema>

export const ChatPinnedMessageSchema = z.object({
  encoded_event: z
    .string()
    .meta({ description: 'Base64-encoded Thrift pin event with end-to-end encrypted contents.' })
    .exactOptional(),
})

export type ChatPinnedMessage = z.infer<typeof ChatPinnedMessageSchema>

export const ChatSettingsAvSettingsSchema = z
  .object({
    av_call_permissions: z
      .object({
        accept_calls_from_addressbook: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user accepts calls from address-book contacts.' })
          .exactOptional(),
        accept_calls_from_everyone: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user accepts calls from anyone.' })
          .exactOptional(),
        accept_calls_from_following: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user accepts calls from accounts they follow.' })
          .exactOptional(),
        accept_calls_from_verified: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user accepts calls from verified accounts.' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Who may place audio or video calls to the user.' })
      .exactOptional(),
    has_av_calls_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether audio and video calls are enabled.' })
      .exactOptional(),
    has_enhanced_call_privacy_enabled: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether enhanced call privacy is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Audio and video call settings.' })

export type ChatSettingsAvSettings = z.infer<typeof ChatSettingsAvSettingsSchema>

export const ChatSettingsSchema = z.object({
  allow_dms_from: z
    .string()
    .meta({
      description:
        'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
    })
    .exactOptional(),
  always_allow_dms_from_subscribers: z
    .boolean()
    .meta({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    })
    .exactOptional(),
  av_settings: ChatSettingsAvSettingsSchema.exactOptional(),
  dm_quality_filter: z
    .string()
    .meta({
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
    })
    .exactOptional(),
  dm_receipt_settings: z
    .string()
    .meta({
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
    })
    .exactOptional(),
})

export type ChatSettings = z.infer<typeof ChatSettingsSchema>

export const CommunitySchema = z.object({
  access: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  join_policy: z.string().exactOptional(),
  member_count: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type Community = z.infer<typeof CommunitySchema>

export const CommunityIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a Community' })

export type CommunityId = z.infer<typeof CommunityIdSchema>

export const ComplianceJobSchema = z.object({
  created_at: z.string().exactOptional(),
  download_expires_at: z.string().exactOptional(),
  download_url: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  resumable: z.boolean().exactOptional(),
  status: z.string().exactOptional(),
  type: z.string().exactOptional(),
  upload_expires_at: z.string().exactOptional(),
  upload_url: z.string().exactOptional(),
})

export type ComplianceJob = z.infer<typeof ComplianceJobSchema>

export const ConnectionSchema = z.object({
  client_ip: z.string().exactOptional(),
  connected_at: z.iso.datetime({ offset: true }).exactOptional(),
  disconnect_reason: z.string().exactOptional(),
  disconnected_at: z.iso.datetime({ offset: true }).exactOptional(),
  endpoint_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type Connection = z.infer<typeof ConnectionSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .meta({ description: 'A two-letter ISO 3166-1 alpha-2 country code.', examples: ['US'] })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CreateAccountActivitySubscriptionRequestSchema = z.object({})

export type CreateAccountActivitySubscriptionRequest = z.infer<
  typeof CreateAccountActivitySubscriptionRequestSchema
>

export const CreateAccountActivitySubscriptionResponseDataSchema = z.object({
  subscribed: z.boolean().meta({ description: 'Whether the subscription is active.' }),
})

export type CreateAccountActivitySubscriptionResponseData = z.infer<
  typeof CreateAccountActivitySubscriptionResponseDataSchema
>

export const CreateAccountActivitySubscriptionResponseSchema = z.object({
  data: CreateAccountActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateAccountActivitySubscriptionResponse = z.infer<
  typeof CreateAccountActivitySubscriptionResponseSchema
>

export const CreateActivitySubscriptionFilterSchema = z.strictObject({
  direction: z
    .enum(['inbound', 'outbound'])
    .meta({
      description:
        'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
    })
    .exactOptional(),
  keyword: z.string().meta({ description: 'Optional keyword filter.' }).exactOptional(),
  qualifiers: z
    .object({})
    .meta({ description: 'Optional event-specific string predicates.' })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description:
        'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
    })
    .exactOptional(),
})

export type CreateActivitySubscriptionFilter = z.infer<
  typeof CreateActivitySubscriptionFilterSchema
>

export const CreateActivitySubscriptionRequestSchema = z.strictObject({
  event_type: z
    .enum([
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
    ])
    .meta({
      description:
        'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
    }),
  expires_at: z
    .string()
    .meta({
      description:
        'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
    })
    .exactOptional(),
  filter: CreateActivitySubscriptionFilterSchema.meta({ description: 'Subscription filter.' }),
  tag: z
    .string()
    .min(1)
    .max(200)
    .meta({ description: 'Optional caller-defined tag.' })
    .exactOptional(),
  webhook_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Webhook to deliver the subscription events to.' })
    .exactOptional(),
})

export type CreateActivitySubscriptionRequest = z.infer<
  typeof CreateActivitySubscriptionRequestSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = z.strictObject({
  direction: z
    .string()
    .meta({
      description:
        'Optional direction filter for directional events. Not present for mute.* or block.* events.',
    })
    .exactOptional(),
  keyword: z.string().meta({ description: 'Optional keyword filter.' }).exactOptional(),
  qualifiers: z
    .object({})
    .meta({ description: 'Event-specific string predicates applied to the subscription.' })
    .exactOptional(),
  user_id: z.string().meta({ description: 'User the subscription is scoped to.' }).exactOptional(),
})

export type CreateActivitySubscriptionResponseDataSubscriptionFilter = z.infer<
  typeof CreateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = z.strictObject({
  created_at: z.string().meta({ description: 'Subscription creation time.' }).exactOptional(),
  event_type: z
    .string()
    .meta({ description: 'Activity event type in dot notation.' })
    .exactOptional(),
  expires_at: z.string().meta({ description: 'Subscription expiration time.' }).exactOptional(),
  filter: CreateActivitySubscriptionResponseDataSubscriptionFilterSchema.meta({
    description: 'Subscription filter.',
  }).exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'Unique identifier of the subscription.' })
    .exactOptional(),
  tag: z.string().meta({ description: 'Optional caller-defined tag.' }).exactOptional(),
  updated_at: z.string().meta({ description: 'Subscription last-update time.' }).exactOptional(),
  webhook_id: z
    .string()
    .meta({ description: 'Webhook receiving the subscription events.' })
    .exactOptional(),
})

export type CreateActivitySubscriptionResponseDataSubscription = z.infer<
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema
>

export const CreateActivitySubscriptionResponseDataSchema = z.object({
  subscription: CreateActivitySubscriptionResponseDataSubscriptionSchema.exactOptional(),
})

export type CreateActivitySubscriptionResponseData = z.infer<
  typeof CreateActivitySubscriptionResponseDataSchema
>

export const CreateActivitySubscriptionResponseSchema = z.object({
  data: CreateActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateActivitySubscriptionResponse = z.infer<
  typeof CreateActivitySubscriptionResponseSchema
>

export const CreateBotRequestSchema = z.strictObject({
  display_name: z
    .string()
    .min(1)
    .max(50)
    .meta({ description: "The bot's display name; defaults to the handle." })
    .exactOptional(),
  handle: z
    .string()
    .regex(/^[A-Za-z0-9_]{5,15}$/)
    .min(5)
    .max(15)
    .meta({
      description:
        "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
    }),
  org_only: z
    .boolean()
    .meta({
      description:
        "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
    })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
    })
    .exactOptional(),
})

export type CreateBotRequest = z.infer<typeof CreateBotRequestSchema>

export const CreateBotResponseDataSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: "Unique identifier of the bot's User account." }),
  name: z.string().meta({ description: "The bot's display name." }).exactOptional(),
  org_only: z
    .boolean()
    .meta({
      description:
        "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
    })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: "Scopes granted to the bot's bearer token." })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: "The bot's bearer token. Returned exactly once; store it securely." }),
  token_expires_at_ms: z
    .int()
    .meta({ description: "Expiry of the bot's bearer token, in epoch milliseconds." })
    .exactOptional(),
  username: z.string().meta({ description: "The bot's X handle (screen name)." }).exactOptional(),
})

export type CreateBotResponseData = z.infer<typeof CreateBotResponseDataSchema>

export const CreateBotResponseSchema = z.object({
  data: CreateBotResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateBotResponse = z.infer<typeof CreateBotResponseSchema>

export const CreateBroadcastRequestSchema = z.strictObject({
  additional_source_ids: z
    .array(z.string())
    .min(1)
    .max(2)
    .meta({
      description:
        "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
    })
    .exactOptional(),
  chat_option: z
    .int()
    .min(0)
    .max(6)
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  live_category_id: z
    .string()
    .max(64)
    .meta({
      description:
        'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
    })
    .exactOptional(),
  locale: z.string().meta({ description: 'Broadcast language, e.g. `en`.' }).exactOptional(),
  should_not_tweet: z
    .boolean()
    .meta({ description: 'Skip the Post announcing the broadcast. Defaults to false.' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description:
        "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
    }),
  title: z
    .string()
    .meta({ description: "Broadcast title. Defaults to the user's display name." })
    .exactOptional(),
})

export type CreateBroadcastRequest = z.infer<typeof CreateBroadcastRequestSchema>

export const CreateBroadcastResponseDataSchema = z.object({
  broadcast_id: z.string().meta({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Broadcast id.' }),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  live_category_id: z
    .string()
    .meta({ description: "The broadcast's live category. Missing when it has none." })
    .exactOptional(),
  media_key: z.string().meta({ description: 'Media key of the broadcast.' }).exactOptional(),
  share_url: z.string().meta({ description: "The broadcast's watch page." }),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z.string().meta({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  tweet_id: z
    .string()
    .meta({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    })
    .exactOptional(),
})

export type CreateBroadcastResponseData = z.infer<typeof CreateBroadcastResponseDataSchema>

export const CreateBroadcastResponseSchema = z.object({
  data: CreateBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateBroadcastResponse = z.infer<typeof CreateBroadcastResponseSchema>

export const CreateCallRequestSchema = z.strictObject({
  audio_only: z.boolean().meta({ description: 'Start the call without video.' }).exactOptional(),
  conversation_id: z
    .string()
    .regex(/^[A-Za-z0-9:_-]+$/)
    .max(128)
    .meta({ description: 'XChat conversation to start the call in.' })
    .exactOptional(),
  join_policy: z
    .enum(['open', 'closed', 'trusted'])
    .meta({
      description:
        "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
    })
    .exactOptional(),
  title: z.string().max(100).meta({ description: 'Title shown to participants.' }).exactOptional(),
})

export type CreateCallRequest = z.infer<typeof CreateCallRequestSchema>

export const CreateCallResponseDataSchema = z.strictObject({
  conversation_id: z
    .string()
    .meta({ description: 'XChat conversation the call belongs to, if any.' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'Creation time (RFC 3339).' }).exactOptional(),
  host_id: z.string().meta({ description: "X user id of the call's host." }).exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the call; also its join secret.' }),
  join_policy: z
    .string()
    .meta({
      description:
        "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
    })
    .exactOptional(),
  join_url: z
    .string()
    .meta({ description: 'Link people open to join the call on X.' })
    .exactOptional(),
  participant_count: z.int().meta({ description: 'People in the call right now.' }).exactOptional(),
  title: z.string().meta({ description: 'Title of the call.' }).exactOptional(),
  viewer_may_join: z
    .boolean()
    .meta({ description: 'Whether the authenticated user may join without asking the host.' })
    .exactOptional(),
})

export type CreateCallResponseData = z.infer<typeof CreateCallResponseDataSchema>

export const CreateCallResponseSchema = z.object({
  data: CreateCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateCallResponse = z.infer<typeof CreateCallResponseSchema>

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type CreateChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof CreateChatConversationActionSignaturesMessageEventSignatureSchema
>

export const CreateChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: CreateChatConversationActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type CreateChatConversationActionSignatures = z.infer<
  typeof CreateChatConversationActionSignaturesSchema
>

export const CreateChatConversationConversationParticipantKeysSchema = z.object({
  encrypted_conversation_key: z
    .string()
    .meta({ description: "Conversation key encrypted with this participant's public key." }),
  public_key_version: z
    .string()
    .meta({ description: "Version of the participant's public key used for encryption." }),
  user_id: z.string().meta({ description: 'Participant user ID.' }),
})

export type CreateChatConversationConversationParticipantKeys = z.infer<
  typeof CreateChatConversationConversationParticipantKeysSchema
>

export const CreateChatConversationRequestSchema = z.object({
  action_signatures: z
    .array(CreateChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  base64_encoded_key_rotation: z
    .string()
    .meta({ description: 'Base64-encoded key rotation payload.' })
    .exactOptional(),
  conversation_id: z.string().meta({ description: 'Client-generated conversation ID.' }),
  conversation_key_version: z
    .string()
    .meta({ description: 'Version of the conversation encryption key.' }),
  conversation_participant_keys: z
    .array(CreateChatConversationConversationParticipantKeysSchema)
    .meta({ description: 'Encrypted conversation keys for each participant.' }),
  group_admins: z
    .array(z.string())
    .meta({ description: 'User IDs of group admins. Defaults to the creator if omitted.' })
    .exactOptional(),
  group_avatar_url: z
    .string()
    .meta({ description: 'URL of the avatar image for the group conversation.' })
    .exactOptional(),
  group_description: z
    .string()
    .meta({ description: 'Description for the group conversation.' })
    .exactOptional(),
  group_members: z
    .array(z.string())
    .meta({ description: 'User IDs of group members to include in the conversation.' }),
  group_name: z
    .string()
    .meta({ description: 'Display name for the group conversation.' })
    .exactOptional(),
  ttl_msec: z
    .string()
    .meta({
      description: 'Message time-to-live in milliseconds. Messages expire after this duration.',
    })
    .exactOptional(),
})

export type CreateChatConversationRequest = z.infer<typeof CreateChatConversationRequestSchema>

export const CreateChatConversationResponseDataSchema = z.object({
  conversation_id: z.string().meta({ description: 'Canonical ID of the created conversation.' }),
  conversation_key_change_sequence_id: z
    .string()
    .meta({ description: 'Sequence ID of the conversation key change.' })
    .exactOptional(),
})

export type CreateChatConversationResponseData = z.infer<
  typeof CreateChatConversationResponseDataSchema
>

export const CreateChatConversationResponseSchema = z.object({
  data: CreateChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateChatConversationResponse = z.infer<typeof CreateChatConversationResponseSchema>

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignature = z.infer<
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupAdminRequestActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type CreateChatGroupAdminRequestActionSignatures = z.infer<
  typeof CreateChatGroupAdminRequestActionSignaturesSchema
>

export const CreateChatGroupAdminRequestRequestSchema = z.strictObject({
  action_signatures: z
    .array(CreateChatGroupAdminRequestActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type CreateChatGroupAdminRequestRequest = z.infer<
  typeof CreateChatGroupAdminRequestRequestSchema
>

export const CreateChatGroupAdminRequestResponseDataSchema = z.object({
  requested: z.boolean().meta({ description: 'Whether the admin request was created.' }),
})

export type CreateChatGroupAdminRequestResponseData = z.infer<
  typeof CreateChatGroupAdminRequestResponseDataSchema
>

export const CreateChatGroupAdminRequestResponseSchema = z.object({
  data: CreateChatGroupAdminRequestResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateChatGroupAdminRequestResponse = z.infer<
  typeof CreateChatGroupAdminRequestResponseSchema
>

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignature = z.infer<
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupJoinRequestActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type CreateChatGroupJoinRequestActionSignatures = z.infer<
  typeof CreateChatGroupJoinRequestActionSignaturesSchema
>

export const CreateChatGroupJoinRequestRequestSchema = z.strictObject({
  action_signatures: z
    .array(CreateChatGroupJoinRequestActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  token: z
    .string()
    .regex(/^[A-Za-z0-9_-]{10}$/)
    .meta({ description: "The 10-character invite token from the group's invite link." }),
})

export type CreateChatGroupJoinRequestRequest = z.infer<
  typeof CreateChatGroupJoinRequestRequestSchema
>

export const CreateChatGroupJoinRequestResponseDataSchema = z.object({
  requested: z.boolean().meta({ description: 'Whether the join request was created.' }),
})

export type CreateChatGroupJoinRequestResponseData = z.infer<
  typeof CreateChatGroupJoinRequestResponseDataSchema
>

export const CreateChatGroupJoinRequestResponseSchema = z.object({
  data: CreateChatGroupJoinRequestResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateChatGroupJoinRequestResponse = z.infer<
  typeof CreateChatGroupJoinRequestResponseSchema
>

export const CreateCommunityNotesInfoSchema = z.strictObject({
  classification: z
    .enum(['misinformed_or_potentially_misleading', 'not_misleading'])
    .meta({ description: 'Community Note classification.' }),
  is_media_note: z
    .boolean()
    .meta({ description: 'Whether the note is a media note.' })
    .exactOptional(),
  misleading_tags: z
    .array(
      z.enum([
        'disputed_claim_as_fact',
        'factual_error',
        'manipulated_media',
        'misinterpreted_satire',
        'missing_important_context',
        'other',
        'outdated_information',
      ]),
    )
    .meta({ description: 'Tags describing why the Post is misleading.' }),
  text: z
    .string()
    .regex(/^(?=[\s\S]*https?:\/\/\S+)[\s\S]+$/)
    .meta({ description: 'The text summary of the Community Note (must contain a URL).' }),
  trustworthy_sources: z
    .boolean()
    .meta({ description: 'Whether the note cites trustworthy sources.' }),
})

export type CreateCommunityNotesInfo = z.infer<typeof CreateCommunityNotesInfoSchema>

export const CreateCommunityNotesRequestSchema = z.strictObject({
  info: CreateCommunityNotesInfoSchema.meta({ description: 'The Community Note contents.' }),
  post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'ID of the Post the note is about.' }),
  test_mode: z
    .boolean()
    .meta({ description: 'If true, the note is only for testing and is not publicly visible.' }),
})

export type CreateCommunityNotesRequest = z.infer<typeof CreateCommunityNotesRequestSchema>

export const CreateCommunityNotesResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the created Community Note.' }),
})

export type CreateCommunityNotesResponseData = z.infer<
  typeof CreateCommunityNotesResponseDataSchema
>

export const CreateCommunityNotesResponseSchema = z.object({
  data: CreateCommunityNotesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateCommunityNotesResponse = z.infer<typeof CreateCommunityNotesResponseSchema>

export const CreateComplianceJobsRequestSchema = z.strictObject({
  name: z
    .string()
    .max(64)
    .meta({ description: 'A user-provided name for this job.' })
    .exactOptional(),
  resumable: z
    .boolean()
    .meta({ description: 'Whether to enable the upload URL with support for resumable uploads.' })
    .exactOptional(),
  type: z.enum(['tweets', 'users']).meta({ description: 'Type of compliance job to list.' }),
})

export type CreateComplianceJobsRequest = z.infer<typeof CreateComplianceJobsRequestSchema>

export const CreateComplianceJobsResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateComplianceJobsResponse = z.infer<typeof CreateComplianceJobsResponseSchema>

export const CreateDirectMessagesByConversationIdAttachmentsSchema = z.strictObject({
  media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'A media id to attach to the message.' }),
})

export type CreateDirectMessagesByConversationIdAttachments = z.infer<
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema
>

export const CreateDirectMessagesByConversationIdRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `text`, `attachments` is required.' })

export type CreateDirectMessagesByConversationIdRequest = z.infer<
  typeof CreateDirectMessagesByConversationIdRequestSchema
>

export const CreateDirectMessagesByConversationIdResponseDataSchema = z.object({
  dm_conversation_id: z.string().meta({ description: 'The conversation the message was sent to.' }),
  dm_event_id: z.string().meta({ description: 'The id of the created DM event.' }),
})

export type CreateDirectMessagesByConversationIdResponseData = z.infer<
  typeof CreateDirectMessagesByConversationIdResponseDataSchema
>

export const CreateDirectMessagesByConversationIdResponseSchema = z.object({
  data: CreateDirectMessagesByConversationIdResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateDirectMessagesByConversationIdResponse = z.infer<
  typeof CreateDirectMessagesByConversationIdResponseSchema
>

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = z.strictObject({
  media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'A media id to attach to the message.' }),
})

export type CreateDirectMessagesByParticipantIdAttachments = z.infer<
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema
>

export const CreateDirectMessagesByParticipantIdRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `text`, `attachments` is required.' })

export type CreateDirectMessagesByParticipantIdRequest = z.infer<
  typeof CreateDirectMessagesByParticipantIdRequestSchema
>

export const CreateDirectMessagesByParticipantIdResponseDataSchema = z.object({
  dm_conversation_id: z.string().meta({ description: 'The conversation the message was sent to.' }),
  dm_event_id: z.string().meta({ description: 'The id of the created DM event.' }),
})

export type CreateDirectMessagesByParticipantIdResponseData = z.infer<
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema
>

export const CreateDirectMessagesByParticipantIdResponseSchema = z.object({
  data: CreateDirectMessagesByParticipantIdResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateDirectMessagesByParticipantIdResponse = z.infer<
  typeof CreateDirectMessagesByParticipantIdResponseSchema
>

export const CreateDirectMessagesConversationMessageAttachmentsSchema = z.strictObject({
  media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'A media id to attach to the message.' }),
})

export type CreateDirectMessagesConversationMessageAttachments = z.infer<
  typeof CreateDirectMessagesConversationMessageAttachmentsSchema
>

export const CreateDirectMessagesConversationMessageSchema = z.strictObject({
  attachments: z
    .array(CreateDirectMessagesConversationMessageAttachmentsSchema)
    .meta({ description: 'Attachments to include with the message.' })
    .exactOptional(),
  text: z.string().min(1).meta({ description: 'Text of the Direct Message.' }).exactOptional(),
})

export type CreateDirectMessagesConversationMessage = z.infer<
  typeof CreateDirectMessagesConversationMessageSchema
>

export const CreateDirectMessagesConversationRequestSchema = z.strictObject({
  conversation_type: z
    .literal('Group')
    .meta({ description: 'The conversation type to create. Supports `Group` only.' }),
  message: CreateDirectMessagesConversationMessageSchema.meta({
    description: 'The initial Direct Message to send to the conversation.',
  }),
  participant_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(2)
    .max(49)
    .meta({ description: 'Participants for the conversation.' }),
})

export type CreateDirectMessagesConversationRequest = z.infer<
  typeof CreateDirectMessagesConversationRequestSchema
>

export const CreateDirectMessagesConversationResponseDataSchema = z.object({
  dm_conversation_id: z.string().meta({ description: 'The id of the created conversation.' }),
  dm_event_id: z.string().meta({ description: 'The id of the created DM event.' }),
})

export type CreateDirectMessagesConversationResponseData = z.infer<
  typeof CreateDirectMessagesConversationResponseDataSchema
>

export const CreateDirectMessagesConversationResponseSchema = z.object({
  data: CreateDirectMessagesConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateDirectMessagesConversationResponse = z.infer<
  typeof CreateDirectMessagesConversationResponseSchema
>

export const CreateListsRequestSchema = z.strictObject({
  description: z
    .string()
    .max(100)
    .meta({ description: 'Description of the List (up to 100 characters).' })
    .exactOptional(),
  name: z.string().min(1).max(25).meta({ description: 'Name of the List (1-25 characters).' }),
  private: z.boolean().meta({ description: 'Whether the List is private.' }).exactOptional(),
})

export type CreateListsRequest = z.infer<typeof CreateListsRequestSchema>

export const CreateListsResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the created List.' }),
  name: z.string().meta({ description: 'The name of the created List.' }),
})

export type CreateListsResponseData = z.infer<typeof CreateListsResponseDataSchema>

export const CreateListsResponseSchema = z.object({
  data: CreateListsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateListsResponse = z.infer<typeof CreateListsResponseSchema>

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = z.object({
  allow_download: z.boolean().exactOptional(),
})

export type CreateMediaMetadataMetadataAllowDownloadStatus = z.infer<
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema
>

export const CreateMediaMetadataMetadataAltTextSchema = z.object({ text: z.string().max(1000) })

export type CreateMediaMetadataMetadataAltText = z.infer<
  typeof CreateMediaMetadataMetadataAltTextSchema
>

export const CreateMediaMetadataMetadataContentExpirationSchema = z.object({
  timestamp_sec: z.number(),
})

export type CreateMediaMetadataMetadataContentExpiration = z.infer<
  typeof CreateMediaMetadataMetadataContentExpirationSchema
>

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = z.object({
  whitelist: z.array(z.string()),
})

export type CreateMediaMetadataMetadataDomainRestrictions = z.infer<
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema
>

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = z.object({
  id: z.string(),
  provider: z.string(),
})

export type CreateMediaMetadataMetadataFoundMediaOrigin = z.infer<
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema
>

export const CreateMediaMetadataMetadataManagementInfoSchema = z.object({ managed: z.boolean() })

export type CreateMediaMetadataMetadataManagementInfo = z.infer<
  typeof CreateMediaMetadataMetadataManagementInfoSchema
>

export const CreateMediaMetadataMetadataPreviewImageSchema = z.object({ media_key: z.object({}) })

export type CreateMediaMetadataMetadataPreviewImage = z.infer<
  typeof CreateMediaMetadataMetadataPreviewImageSchema
>

export const CreateMediaMetadataMetadataSharedInfoSchema = z.object({ shared: z.boolean() })

export type CreateMediaMetadataMetadataSharedInfo = z.infer<
  typeof CreateMediaMetadataMetadataSharedInfoSchema
>

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = z.object({})

export type CreateMediaMetadataMetadataStickerInfoStickers = z.infer<
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema
>

export const CreateMediaMetadataMetadataStickerInfoSchema = z.object({
  stickers: z.array(CreateMediaMetadataMetadataStickerInfoStickersSchema),
})

export type CreateMediaMetadataMetadataStickerInfo = z.infer<
  typeof CreateMediaMetadataMetadataStickerInfoSchema
>

export const CreateMediaMetadataMetadataUploadSourceSchema = z.object({ upload_source: z.string() })

export type CreateMediaMetadataMetadataUploadSource = z.infer<
  typeof CreateMediaMetadataMetadataUploadSourceSchema
>

export const CreateMediaMetadataMetadataSchema = z.object({
  allow_download_status: CreateMediaMetadataMetadataAllowDownloadStatusSchema.exactOptional(),
  alt_text: CreateMediaMetadataMetadataAltTextSchema.exactOptional(),
  audience_policy: z.object({}).exactOptional(),
  content_expiration: CreateMediaMetadataMetadataContentExpirationSchema.exactOptional(),
  domain_restrictions: CreateMediaMetadataMetadataDomainRestrictionsSchema.exactOptional(),
  found_media_origin: CreateMediaMetadataMetadataFoundMediaOriginSchema.exactOptional(),
  geo_restrictions: z.object({}).exactOptional(),
  management_info: CreateMediaMetadataMetadataManagementInfoSchema.exactOptional(),
  preview_image: CreateMediaMetadataMetadataPreviewImageSchema.exactOptional(),
  sensitive_media_warning: z.object({}).exactOptional(),
  shared_info: CreateMediaMetadataMetadataSharedInfoSchema.exactOptional(),
  sticker_info: CreateMediaMetadataMetadataStickerInfoSchema.exactOptional(),
  upload_source: CreateMediaMetadataMetadataUploadSourceSchema.exactOptional(),
})

export type CreateMediaMetadataMetadata = z.infer<typeof CreateMediaMetadataMetadataSchema>

export const CreateMediaMetadataRequestSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The media id the metadata is attached to.' }),
  metadata: CreateMediaMetadataMetadataSchema.meta({
    description: 'User-defined metadata to associate with the media.',
  }),
})

export type CreateMediaMetadataRequest = z.infer<typeof CreateMediaMetadataRequestSchema>

export const CreateMediaMetadataResponseDataSchema = z.object({
  associated_metadata: z
    .object({})
    .meta({ description: 'The metadata now associated with the media.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The media id the metadata was attached to.' }),
})

export type CreateMediaMetadataResponseData = z.infer<typeof CreateMediaMetadataResponseDataSchema>

export const CreateMediaMetadataResponseSchema = z.object({
  data: CreateMediaMetadataResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateMediaMetadataResponse = z.infer<typeof CreateMediaMetadataResponseSchema>

export const CreateMediaSubtitlesSubtitlesSchema = z.object({
  display_name: z
    .string()
    .meta({ description: 'Language name in a human readable form.' })
    .exactOptional(),
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The media id of the subtitle track.' })
    .exactOptional(),
  language_code: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .meta({ description: 'BCP47 language code of the subtitle track.' })
    .exactOptional(),
})

export type CreateMediaSubtitlesSubtitles = z.infer<typeof CreateMediaSubtitlesSubtitlesSchema>

export const CreateMediaSubtitlesRequestSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The media id of the video the subtitles belong to.' }),
  media_category: z
    .enum(['AmplifyVideo', 'TweetVideo'])
    .meta({ description: 'The media category of the target media.' }),
  subtitles: CreateMediaSubtitlesSubtitlesSchema.meta({
    description: 'The subtitle tracks to associate with the media.',
  }),
})

export type CreateMediaSubtitlesRequest = z.infer<typeof CreateMediaSubtitlesRequestSchema>

export const CreateMediaSubtitlesResponseDataSchema = z.object({
  associated_subtitles: z
    .object({})
    .meta({ description: 'The subtitles now associated with the media.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The media id.' }).exactOptional(),
  media_category: z.string().meta({ description: 'The media category.' }).exactOptional(),
})

export type CreateMediaSubtitlesResponseData = z.infer<
  typeof CreateMediaSubtitlesResponseDataSchema
>

export const CreateMediaSubtitlesResponseSchema = z.object({
  data: CreateMediaSubtitlesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateMediaSubtitlesResponse = z.infer<typeof CreateMediaSubtitlesResponseSchema>

export const CreatePostDraftClipSchema = z.strictObject({
  end_seconds: z
    .int()
    .min(1)
    .meta({
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
  post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
  start_seconds: z
    .int()
    .min(0)
    .meta({ description: 'Second of the video at which the clip starts.' }),
})

export type CreatePostDraftClip = z.infer<typeof CreatePostDraftClipSchema>

export const CreatePostDraftEditOptionsSchema = z.strictObject({
  previous_post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The ID of the Post being edited.' }),
})

export type CreatePostDraftEditOptions = z.infer<typeof CreatePostDraftEditOptionsSchema>

export const CreatePostDraftGeoSchema = z.strictObject({
  place_id: z.string().meta({ description: 'Place ID for geo tagging.' }),
})

export type CreatePostDraftGeo = z.infer<typeof CreatePostDraftGeoSchema>

export const CreatePostDraftMediaCallToActionsAppInstallSchema = z.strictObject({
  app_store_id: z.string().meta({ description: 'Apple App Store iPhone app id.' }).exactOptional(),
  ipad_app_store_id: z
    .string()
    .meta({ description: 'Apple App Store iPad app id.' })
    .exactOptional(),
  play_store_id: z.string().meta({ description: 'Google Play Store app id.' }).exactOptional(),
})

export type CreatePostDraftMediaCallToActionsAppInstall = z.infer<
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema
>

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = z.strictObject({
  url: z.string().meta({ description: 'HTTPS URL the CTA links to.' }),
})

export type CreatePostDraftMediaCallToActionsVisitSite = z.infer<
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema
>

export const CreatePostDraftMediaCallToActionsWatchNowSchema = z.strictObject({
  url: z.string().meta({ description: 'HTTPS URL the CTA links to.' }),
})

export type CreatePostDraftMediaCallToActionsWatchNow = z.infer<
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema
>

export const CreatePostDraftMediaCallToActionsSchema = z.strictObject({
  app_install: CreatePostDraftMediaCallToActionsAppInstallSchema.meta({
    description: 'App Install CTA. At least one store id should be provided.',
  }).exactOptional(),
  visit_site: CreatePostDraftMediaCallToActionsVisitSiteSchema.meta({
    description: 'Visit Site CTA.',
  }).exactOptional(),
  watch_now: CreatePostDraftMediaCallToActionsWatchNowSchema.meta({
    description: 'Watch Now CTA.',
  }).exactOptional(),
})

export type CreatePostDraftMediaCallToActions = z.infer<
  typeof CreatePostDraftMediaCallToActionsSchema
>

export const CreatePostDraftMediaSchema = z.strictObject({
  call_to_actions: CreatePostDraftMediaCallToActionsSchema.meta({
    description: 'Call-to-action button rendered on the media entity.',
  }).exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Description for the media, rendered on the Post card for video and Amplify content.',
    })
    .exactOptional(),
  embeddable: z
    .boolean()
    .meta({
      description:
        "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
    })
    .exactOptional(),
  media_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(1)
    .max(20)
    .meta({ description: 'Media IDs to attach to the Post, in the order given.' }),
  preview_media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Media id whose asset is used as the preview image.' })
    .exactOptional(),
  tagged_user_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .max(10)
    .meta({ description: 'User IDs tagged in the media.' })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: 'Title for the media, rendered on the Post card for video and Amplify content.',
    })
    .exactOptional(),
})

export type CreatePostDraftMedia = z.infer<typeof CreatePostDraftMediaSchema>

export const CreatePostDraftPollSchema = z.strictObject({
  duration_minutes: z
    .int()
    .min(5)
    .max(10080)
    .meta({ description: 'Duration of the poll in minutes.' }),
  options: z
    .array(z.string().min(1).max(25))
    .min(2)
    .max(4)
    .meta({ description: 'Poll options (2-4 choices, 1-25 characters each).' }),
  reply_settings: z
    .enum(['following', 'mentionedUsers', 'subscribers', 'verified'])
    .meta({
      description:
        'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
    })
    .exactOptional(),
})

export type CreatePostDraftPoll = z.infer<typeof CreatePostDraftPollSchema>

export const CreatePostDraftReplySchema = z.strictObject({
  auto_populate_reply_metadata: z
    .boolean()
    .meta({
      description:
        'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
    })
    .exactOptional(),
  exclude_reply_user_ids: z
    .array(z.string())
    .meta({ description: 'User IDs to exclude from the reply thread.' })
    .exactOptional(),
  in_reply_to_tweet_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The ID of the tweet being replied to.' }),
})

export type CreatePostDraftReply = z.infer<typeof CreatePostDraftReplySchema>

export const CreatePostDraftRequestSchema = z.strictObject({
  card_uri: z.string().meta({ description: 'Card URI parameter.' }).exactOptional(),
  clip: CreatePostDraftClipSchema.meta({
    description:
      "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
  }).exactOptional(),
  community_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Community to post the tweet to.' })
    .exactOptional(),
  direct_message_deep_link: z
    .string()
    .meta({ description: 'Direct message deep link.' })
    .exactOptional(),
  edit_options: CreatePostDraftEditOptionsSchema.meta({
    description: 'Edit an existing tweet rather than creating a new one.',
  }).exactOptional(),
  for_super_followers_only: z
    .boolean()
    .meta({ description: 'Restrict tweet to super followers.' })
    .exactOptional(),
  geo: CreatePostDraftGeoSchema.meta({
    description: 'Geo location for the tweet.',
  }).exactOptional(),
  made_with_ai: z
    .boolean()
    .meta({ description: 'Disclose that the tweet contains AI-generated media.' })
    .exactOptional(),
  media: CreatePostDraftMediaSchema.meta({ description: 'Media attachments.' }).exactOptional(),
  nullcast: z
    .boolean()
    .meta({ description: 'If true, the tweet is not shown in the public timeline.' })
    .exactOptional(),
  paid_partnership: z
    .boolean()
    .meta({ description: 'Disclose that the tweet is a paid partnership.' })
    .exactOptional(),
  poll: CreatePostDraftPollSchema.meta({ description: 'Poll configuration.' }).exactOptional(),
  quote_tweet_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Tweet ID to quote.' })
    .exactOptional(),
  reply: CreatePostDraftReplySchema.meta({
    description: 'Tweet reply configuration.',
  }).exactOptional(),
  reply_settings: z
    .enum(['following', 'mentionedUsers', 'subscribers', 'verified'])
    .meta({ description: 'Who can reply to this tweet.' })
    .exactOptional(),
  share_with_followers: z
    .boolean()
    .meta({ description: 'Share an exclusive (super-follower) tweet with all followers.' })
    .exactOptional(),
  text: z
    .string()
    .default('')
    .meta({
      description:
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
    })
    .exactOptional(),
})

export type CreatePostDraftRequest = z.infer<typeof CreatePostDraftRequestSchema>

export const CreatePostDraftResponseDataSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Unique identifier of the saved draft.' }),
  text: z.string().meta({ description: 'The text of the saved draft.' }),
})

export type CreatePostDraftResponseData = z.infer<typeof CreatePostDraftResponseDataSchema>

export const CreatePostDraftResponseSchema = z.object({
  data: CreatePostDraftResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreatePostDraftResponse = z.infer<typeof CreatePostDraftResponseSchema>

export const CreatePostsClipSchema = z.strictObject({
  end_seconds: z
    .int()
    .min(1)
    .meta({
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
  post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
  start_seconds: z
    .int()
    .min(0)
    .meta({ description: 'Second of the video at which the clip starts.' }),
})

export type CreatePostsClip = z.infer<typeof CreatePostsClipSchema>

export const CreatePostsEditOptionsSchema = z.strictObject({
  previous_post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The ID of the Post being edited.' }),
})

export type CreatePostsEditOptions = z.infer<typeof CreatePostsEditOptionsSchema>

export const CreatePostsGeoSchema = z.strictObject({
  place_id: z.string().meta({ description: 'Place ID for geo tagging.' }),
})

export type CreatePostsGeo = z.infer<typeof CreatePostsGeoSchema>

export const CreatePostsMediaCallToActionsAppInstallSchema = z.strictObject({
  app_store_id: z.string().meta({ description: 'Apple App Store iPhone app id.' }).exactOptional(),
  ipad_app_store_id: z
    .string()
    .meta({ description: 'Apple App Store iPad app id.' })
    .exactOptional(),
  play_store_id: z.string().meta({ description: 'Google Play Store app id.' }).exactOptional(),
})

export type CreatePostsMediaCallToActionsAppInstall = z.infer<
  typeof CreatePostsMediaCallToActionsAppInstallSchema
>

export const CreatePostsMediaCallToActionsVisitSiteSchema = z.strictObject({
  url: z.string().meta({ description: 'HTTPS URL the CTA links to.' }),
})

export type CreatePostsMediaCallToActionsVisitSite = z.infer<
  typeof CreatePostsMediaCallToActionsVisitSiteSchema
>

export const CreatePostsMediaCallToActionsWatchNowSchema = z.strictObject({
  url: z.string().meta({ description: 'HTTPS URL the CTA links to.' }),
})

export type CreatePostsMediaCallToActionsWatchNow = z.infer<
  typeof CreatePostsMediaCallToActionsWatchNowSchema
>

export const CreatePostsMediaCallToActionsSchema = z.strictObject({
  app_install: CreatePostsMediaCallToActionsAppInstallSchema.meta({
    description: 'App Install CTA. At least one store id should be provided.',
  }).exactOptional(),
  visit_site: CreatePostsMediaCallToActionsVisitSiteSchema.meta({
    description: 'Visit Site CTA.',
  }).exactOptional(),
  watch_now: CreatePostsMediaCallToActionsWatchNowSchema.meta({
    description: 'Watch Now CTA.',
  }).exactOptional(),
})

export type CreatePostsMediaCallToActions = z.infer<typeof CreatePostsMediaCallToActionsSchema>

export const CreatePostsMediaSchema = z.strictObject({
  call_to_actions: CreatePostsMediaCallToActionsSchema.meta({
    description: 'Call-to-action button rendered on the media entity.',
  }).exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Description for the media, rendered on the Post card for video and Amplify content.',
    })
    .exactOptional(),
  embeddable: z
    .boolean()
    .meta({
      description:
        "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
    })
    .exactOptional(),
  media_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(1)
    .max(20)
    .meta({ description: 'Media IDs to attach to the Post, in the order given.' }),
  preview_media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Media id whose asset is used as the preview image.' })
    .exactOptional(),
  tagged_user_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .max(10)
    .meta({ description: 'User IDs tagged in the media.' })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description: 'Title for the media, rendered on the Post card for video and Amplify content.',
    })
    .exactOptional(),
})

export type CreatePostsMedia = z.infer<typeof CreatePostsMediaSchema>

export const CreatePostsPollSchema = z.strictObject({
  duration_minutes: z
    .int()
    .min(5)
    .max(10080)
    .meta({ description: 'Duration of the poll in minutes.' }),
  options: z
    .array(z.string().min(1).max(25))
    .min(2)
    .max(4)
    .meta({ description: 'Poll options (2-4 choices, 1-25 characters each).' }),
  reply_settings: z
    .enum(['following', 'mentionedUsers', 'subscribers', 'verified'])
    .meta({
      description:
        'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
    })
    .exactOptional(),
})

export type CreatePostsPoll = z.infer<typeof CreatePostsPollSchema>

export const CreatePostsReplySchema = z.strictObject({
  auto_populate_reply_metadata: z
    .boolean()
    .meta({
      description:
        'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
    })
    .exactOptional(),
  exclude_reply_user_ids: z
    .array(z.string())
    .meta({ description: 'User IDs to exclude from the reply thread.' })
    .exactOptional(),
  in_reply_to_tweet_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The ID of the tweet being replied to.' }),
})

export type CreatePostsReply = z.infer<typeof CreatePostsReplySchema>

export const CreatePostsRequestSchema = z.strictObject({
  card_uri: z.string().meta({ description: 'Card URI parameter.' }).exactOptional(),
  clip: CreatePostsClipSchema.meta({
    description:
      "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
  }).exactOptional(),
  community_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Community to post the tweet to.' })
    .exactOptional(),
  direct_message_deep_link: z
    .string()
    .meta({ description: 'Direct message deep link.' })
    .exactOptional(),
  edit_options: CreatePostsEditOptionsSchema.meta({
    description: 'Edit an existing tweet rather than creating a new one.',
  }).exactOptional(),
  for_super_followers_only: z
    .boolean()
    .meta({ description: 'Restrict tweet to super followers.' })
    .exactOptional(),
  geo: CreatePostsGeoSchema.meta({ description: 'Geo location for the tweet.' }).exactOptional(),
  made_with_ai: z
    .boolean()
    .meta({ description: 'Disclose that the tweet contains AI-generated media.' })
    .exactOptional(),
  media: CreatePostsMediaSchema.meta({ description: 'Media attachments.' }).exactOptional(),
  nullcast: z
    .boolean()
    .meta({ description: 'If true, the tweet is not shown in the public timeline.' })
    .exactOptional(),
  paid_partnership: z
    .boolean()
    .meta({ description: 'Disclose that the tweet is a paid partnership.' })
    .exactOptional(),
  poll: CreatePostsPollSchema.meta({ description: 'Poll configuration.' }).exactOptional(),
  quote_tweet_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Tweet ID to quote.' })
    .exactOptional(),
  reply: CreatePostsReplySchema.meta({ description: 'Tweet reply configuration.' }).exactOptional(),
  reply_settings: z
    .enum(['following', 'mentionedUsers', 'subscribers', 'verified'])
    .meta({ description: 'Who can reply to this tweet.' })
    .exactOptional(),
  share_with_followers: z
    .boolean()
    .meta({ description: 'Share an exclusive (super-follower) tweet with all followers.' })
    .exactOptional(),
  text: z
    .string()
    .default('')
    .meta({
      description:
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
    })
    .exactOptional(),
})

export type CreatePostsRequest = z.infer<typeof CreatePostsRequestSchema>

export const CreatePostsResponseDataSchema = z.object({
  edit_history_post_ids: z
    .array(z.string())
    .meta({ description: "Post IDs in this Post's edit history chain." })
    .exactOptional(),
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Unique identifier of the created Post.' }),
  text: z.string().meta({ description: 'The content of the created Post.' }),
})

export type CreatePostsResponseData = z.infer<typeof CreatePostsResponseDataSchema>

export const CreatePostsResponseSchema = z.object({
  data: CreatePostsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreatePostsResponse = z.infer<typeof CreatePostsResponseSchema>

export const CreateScheduledBroadcastRecurrenceSchema = z.strictObject({
  frequency: z.enum(['Daily', 'Weekly']).meta({ description: 'Recurrence frequency.' }),
  repeats: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Number of repeats (numeric string).' }),
})

export type CreateScheduledBroadcastRecurrence = z.infer<
  typeof CreateScheduledBroadcastRecurrenceSchema
>

export const CreateScheduledBroadcastRequestSchema = z.strictObject({
  available_for_replay: z.boolean().meta({ description: 'Enable replay.' }).exactOptional(),
  chat_option: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description.' }).exactOptional(),
  is_locked: z.boolean().meta({ description: 'Lock the broadcast.' }).exactOptional(),
  locale: z.string().meta({ description: 'Locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({ description: 'If true, do not auto-publish at start; call POST .../live when ready.' })
    .exactOptional(),
  recurrence: CreateScheduledBroadcastRecurrenceSchema.meta({
    description:
      'Deprecated: recurring schedules are being retired and requests that include `recurrence` will be rejected. Create each occurrence as its own scheduled broadcast.',
  }).exactOptional(),
  scheduled_end_ms: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
    })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Start time, ms since Unix epoch (decimal string).' }),
  source_id: z
    .string()
    .min(1)
    .meta({
      description:
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    }),
  telecast_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'Deprecated: telecast associations are being retired and this field will be ignored.',
    })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Pre-live slate media id (numeric string).' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title / status text.' }).exactOptional(),
})

export type CreateScheduledBroadcastRequest = z.infer<typeof CreateScheduledBroadcastRequestSchema>

export const CreateScheduledBroadcastResponseDataSchema = z.object({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether replay is enabled.' })
    .exactOptional(),
  broadcast_id: z
    .string()
    .meta({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' })
    .exactOptional(),
  chat_option: z
    .string()
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Optional description.' }).exactOptional(),
  locale: z.string().meta({ description: 'Optional locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    })
    .exactOptional(),
  recurring_schedule_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .meta({ description: 'Numeric scheduler id. Required in the update request body.' })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    })
    .exactOptional(),
  telecast_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .meta({ description: 'Optional pre-live slate media id.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Broadcast title / status text.' }).exactOptional(),
})

export type CreateScheduledBroadcastResponseData = z.infer<
  typeof CreateScheduledBroadcastResponseDataSchema
>

export const CreateScheduledBroadcastResponseSchema = z.object({
  data: CreateScheduledBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateScheduledBroadcastResponse = z.infer<
  typeof CreateScheduledBroadcastResponseSchema
>

export const CreateSourceRequestSchema = z.strictObject({
  name: z.string().min(1).meta({ description: 'Label for the source.' }),
  region: z
    .string()
    .min(1)
    .meta({
      description:
        "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
    }),
})

export type CreateSourceRequest = z.infer<typeof CreateSourceRequestSchema>

export const CreateSourceResponseDataSchema = z.object({
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    })
    .exactOptional(),
  rtmp_url: z.string().meta({ description: 'Ingest URL.' }).exactOptional(),
  rtmps_url: z
    .string()
    .meta({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    })
    .exactOptional(),
  stream_key: z
    .string()
    .meta({ description: 'Stream key. A credential: anyone with it can stream to the source.' }),
})

export type CreateSourceResponseData = z.infer<typeof CreateSourceResponseDataSchema>

export const CreateSourceResponseSchema = z.object({
  data: CreateSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateSourceResponse = z.infer<typeof CreateSourceResponseSchema>

export const CreateUserBroadcastRequestSchema = z.object({
  is_low_latency: z
    .union([z.boolean(), z.string(), z.int()])
    .meta({ description: 'Ignored.' })
    .exactOptional(),
  region: z.string().meta({ description: 'Ignored: the source sets the region.' }).exactOptional(),
  source_id: z
    .string()
    .regex(/^[a-zA-Z0-9]{1,32}$/)
    .meta({ description: "The source's `rtmp_stream_key`." }),
})

export type CreateUserBroadcastRequest = z.infer<typeof CreateUserBroadcastRequestSchema>

export const CreateUserBroadcastResponseDataBroadcastSchema = z.strictObject({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether a replay is available.' })
    .exactOptional(),
  broadcast_id: z.string().meta({ description: 'Broadcast id.' }).exactOptional(),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  end_ms: z
    .string()
    .meta({ description: 'End time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  height: z.int().meta({ description: 'Video height in pixels.' }).exactOptional(),
  id: z.string().meta({ description: 'Broadcast id; equal to `broadcast_id`.' }),
  image_url: z.string().meta({ description: 'Thumbnail URL.' }).exactOptional(),
  image_url_medium: z.string().meta({ description: 'Medium thumbnail URL.' }).exactOptional(),
  image_url_small: z.string().meta({ description: 'Small thumbnail URL.' }).exactOptional(),
  is_high_latency: z
    .boolean()
    .meta({ description: 'Whether the broadcast is high latency.' })
    .exactOptional(),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  media_id: z.string().meta({ description: 'Numeric media id from `media_key`.' }).exactOptional(),
  media_key: z
    .string()
    .meta({ description: "Media key of the broadcast's video." })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  total_watched: z
    .string()
    .meta({ description: 'Total viewers (decimal string).' })
    .exactOptional(),
  total_watching: z
    .string()
    .meta({ description: 'Current viewers (decimal string).' })
    .exactOptional(),
  tweet_id: z
    .string()
    .meta({ description: 'Id of the Post announcing the broadcast.' })
    .exactOptional(),
  twitter_user_id: z.string().meta({ description: "Owner's user id." }).exactOptional(),
  updated_at_ms: z
    .string()
    .meta({ description: 'Last update time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  width: z.int().meta({ description: 'Video width in pixels.' }).exactOptional(),
})

export type CreateUserBroadcastResponseDataBroadcast = z.infer<
  typeof CreateUserBroadcastResponseDataBroadcastSchema
>

export const CreateUserBroadcastResponseDataVideoAccessSchema = z.strictObject({})

export type CreateUserBroadcastResponseDataVideoAccess = z.infer<
  typeof CreateUserBroadcastResponseDataVideoAccessSchema
>

export const CreateUserBroadcastResponseDataSchema = z.object({
  broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
  share_url: z.string().meta({ description: "The broadcast's watch page." }),
  video_access: CreateUserBroadcastResponseDataVideoAccessSchema.meta({
    description: 'Always empty.',
  }),
})

export type CreateUserBroadcastResponseData = z.infer<typeof CreateUserBroadcastResponseDataSchema>

export const CreateUserBroadcastResponseSchema = z.object({
  data: CreateUserBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateUserBroadcastResponse = z.infer<typeof CreateUserBroadcastResponseSchema>

export const CreateUserSourceRequestSchema = z.strictObject({
  name: z.string().min(1).meta({ description: 'Label for the source.' }),
  region: z
    .string()
    .min(1)
    .meta({
      description:
        'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
    })
    .exactOptional(),
})

export type CreateUserSourceRequest = z.infer<typeof CreateUserSourceRequestSchema>

export const CreateUserSourceResponseDataSourceCreationOriginSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type CreateUserSourceResponseDataSourceCreationOrigin = z.infer<
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema
>

export const CreateUserSourceResponseDataSourceVideoServiceSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type CreateUserSourceResponseDataSourceVideoService = z.infer<
  typeof CreateUserSourceResponseDataSourceVideoServiceSchema
>

export const CreateUserSourceResponseDataSourceSchema = z.strictObject({
  creation_origin: CreateUserSourceResponseDataSourceCreationOriginSchema.meta({
    description:
      'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  }).exactOptional(),
  creation_time: z
    .int()
    .meta({ description: 'Creation time, ms since Unix epoch.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Source id; also the RTMP stream key.' }),
  is360: z
    .boolean()
    .meta({ description: 'Whether the source streams 360° video.' })
    .exactOptional(),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  owner_id: z
    .int()
    .meta({
      description: "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
    })
    .exactOptional(),
  rtmp_region: z
    .string()
    .meta({
      description:
        'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
    })
    .exactOptional(),
  rtmp_stream_key: z.string().meta({ description: 'Stream key; equal to `id`.' }).exactOptional(),
  rtmp_url: z.string().meta({ description: 'RTMP ingest URL.' }).exactOptional(),
  rtmps_url: z.string().meta({ description: 'RTMPS ingest URL (port 443).' }).exactOptional(),
  video_service: CreateUserSourceResponseDataSourceVideoServiceSchema.meta({
    description:
      'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  }).exactOptional(),
})

export type CreateUserSourceResponseDataSource = z.infer<
  typeof CreateUserSourceResponseDataSourceSchema
>

export const CreateUserSourceResponseDataSchema = z.object({
  source: CreateUserSourceResponseDataSourceSchema,
})

export type CreateUserSourceResponseData = z.infer<typeof CreateUserSourceResponseDataSchema>

export const CreateUserSourceResponseSchema = z.object({
  data: CreateUserSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateUserSourceResponse = z.infer<typeof CreateUserSourceResponseSchema>

export const CreateUsersBookmarkFolderRequestSchema = z.strictObject({
  name: z
    .string()
    .min(1)
    .max(25)
    .meta({ description: 'Name of the Bookmark folder (1-25 characters).' }),
})

export type CreateUsersBookmarkFolderRequest = z.infer<
  typeof CreateUsersBookmarkFolderRequestSchema
>

export const CreateUsersBookmarkFolderResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the created Bookmark folder.' }),
  name: z.string().meta({ description: 'The name of the created Bookmark folder.' }),
})

export type CreateUsersBookmarkFolderResponseData = z.infer<
  typeof CreateUsersBookmarkFolderResponseDataSchema
>

export const CreateUsersBookmarkFolderResponseSchema = z.object({
  data: CreateUsersBookmarkFolderResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateUsersBookmarkFolderResponse = z.infer<
  typeof CreateUsersBookmarkFolderResponseSchema
>

export const CreateUsersBookmarkRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `tweet_id`, `tweet_ids` is required.' })

export type CreateUsersBookmarkRequest = z.infer<typeof CreateUsersBookmarkRequestSchema>

export const CreateUsersBookmarkResponseSchema = z.xor([
  z.object({
    data: z
      .object({
        bookmarked: z
          .boolean()
          .meta({ description: 'Indicates whether the Post is bookmarked by the user.' }),
      })
      .exactOptional(),
  }),
  z.object({
    data: z
      .array(
        z.object({
          bookmarked: z
            .boolean()
            .meta({ description: 'Indicates whether the Post is bookmarked by the user.' }),
          tweet_id: z.string().meta({ description: 'The Post ID that was bookmarked.' }),
        }),
      )
      .meta({ description: 'Successfully bookmarked Posts, in request order.' })
      .exactOptional(),
    errors: z
      .array(
        z.object({
          detail: z.string().exactOptional(),
          title: z.string().exactOptional(),
          tweet_id: z
            .string()
            .meta({ description: 'Post ID the failure applies to.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Per-id failures; remaining IDs are still bookmarked.' })
      .exactOptional(),
  }),
])

export type CreateUsersBookmarkResponse = z.infer<typeof CreateUsersBookmarkResponseSchema>

export const CreateWebhookReplayJobRequestSchema = z.object({
  from_date: z
    .string()
    .regex(/^[0-9]{12}$/)
    .meta({
      description:
        'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
    }),
  to_date: z
    .string()
    .regex(/^[0-9]{12}$/)
    .meta({
      description:
        'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
    }),
  webhook_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'The ID of the webhook to replay events to.' }),
})

export type CreateWebhookReplayJobRequest = z.infer<typeof CreateWebhookReplayJobRequestSchema>

export const CreateWebhookReplayJobResponseDataSchema = z.object({
  created_at: z
    .string()
    .meta({ description: 'The UTC timestamp when the replay job was created.' }),
  job_id: z.string().meta({ description: 'The unique identifier for the initiated replay job.' }),
})

export type CreateWebhookReplayJobResponseData = z.infer<
  typeof CreateWebhookReplayJobResponseDataSchema
>

export const CreateWebhookReplayJobResponseSchema = z.object({
  data: CreateWebhookReplayJobResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateWebhookReplayJobResponse = z.infer<typeof CreateWebhookReplayJobResponseSchema>

export const CreateWebhooksRequestSchema = z.object({
  url: z.string().min(1).max(200).meta({ description: 'The URL the webhook delivers events to.' }),
})

export type CreateWebhooksRequest = z.infer<typeof CreateWebhooksRequestSchema>

export const CreateWebhooksResponseDataSchema = z.object({
  created_at: z.string().meta({ description: 'Creation time of the webhook configuration.' }),
  id: z.string().meta({ description: 'Unique identifier of the webhook configuration.' }),
  url: z.string().meta({ description: 'The URL the webhook delivers events to.' }),
  valid: z.boolean().meta({ description: 'Indicates whether the webhook URL passed validation.' }),
})

export type CreateWebhooksResponseData = z.infer<typeof CreateWebhooksResponseDataSchema>

export const CreateWebhooksResponseSchema = z.object({
  data: CreateWebhooksResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateWebhooksResponse = z.infer<typeof CreateWebhooksResponseSchema>

export const CreateWebhooksStreamLinkResponseDataSchema = z.object({
  provisioned: z
    .boolean()
    .meta({ description: 'Indicates whether the stream link was provisioned.' }),
})

export type CreateWebhooksStreamLinkResponseData = z.infer<
  typeof CreateWebhooksStreamLinkResponseDataSchema
>

export const CreateWebhooksStreamLinkResponseSchema = z.object({
  data: CreateWebhooksStreamLinkResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type CreateWebhooksStreamLinkResponse = z.infer<
  typeof CreateWebhooksStreamLinkResponseSchema
>

export const DeleteAccountActivitySubscriptionResponseDataSchema = z.object({
  subscribed: z.boolean().meta({ description: 'Whether the user has an active subscription.' }),
})

export type DeleteAccountActivitySubscriptionResponseData = z.infer<
  typeof DeleteAccountActivitySubscriptionResponseDataSchema
>

export const DeleteAccountActivitySubscriptionResponseSchema = z.object({
  data: DeleteAccountActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteAccountActivitySubscriptionResponse = z.infer<
  typeof DeleteAccountActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the subscription was deleted.' }),
})

export type DeleteActivitySubscriptionResponseData = z.infer<
  typeof DeleteActivitySubscriptionResponseDataSchema
>

export const DeleteActivitySubscriptionResponseSchema = z.object({
  data: DeleteActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteActivitySubscriptionResponse = z.infer<
  typeof DeleteActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionsByIdsResponseSchema = z.object({
  data: z
    .array(
      z.object({
        deleted: z
          .boolean()
          .meta({ description: 'Whether the subscription was deleted.' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'Id of the deleted subscription.' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  errors: z
    .array(
      z.object({
        message: z.string().meta({ description: 'Human-readable failure detail.' }).exactOptional(),
        reason: z
          .string()
          .meta({ description: 'Machine-readable failure reason.' })
          .exactOptional(),
        subscription_id: z
          .string()
          .meta({ description: 'Id the failure applies to.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Per-id failures; deletion continues for the remaining ids.' })
    .exactOptional(),
  meta: z
    .object({
      total_subscriptions: z
        .int32()
        .meta({ description: 'Subscriptions remaining after deletion.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DeleteActivitySubscriptionsByIdsResponse = z.infer<
  typeof DeleteActivitySubscriptionsByIdsResponseSchema
>

export const DeleteAllConnectionsResponseDataResultsSchema = z.strictObject({
  error_message: z.string().exactOptional(),
  success: z.boolean(),
  uuid: z.string(),
})

export type DeleteAllConnectionsResponseDataResults = z.infer<
  typeof DeleteAllConnectionsResponseDataResultsSchema
>

export const DeleteAllConnectionsResponseDataSchema = z.object({
  failed_kills: z
    .int()
    .meta({ description: 'Number of connections that could not be terminated.' }),
  results: z.array(DeleteAllConnectionsResponseDataResultsSchema).exactOptional(),
  successful_kills: z.int().meta({ description: 'Number of connections successfully terminated.' }),
})

export type DeleteAllConnectionsResponseData = z.infer<
  typeof DeleteAllConnectionsResponseDataSchema
>

export const DeleteAllConnectionsResponseSchema = z.object({
  data: DeleteAllConnectionsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteAllConnectionsResponse = z.infer<typeof DeleteAllConnectionsResponseSchema>

export const DeleteBotResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the bot was deleted.' }),
})

export type DeleteBotResponseData = z.infer<typeof DeleteBotResponseDataSchema>

export const DeleteBotResponseSchema = z.object({
  data: DeleteBotResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteBotResponse = z.infer<typeof DeleteBotResponseSchema>

export const DeleteBroadcastChatMessageResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the chat message was removed.' }),
})

export type DeleteBroadcastChatMessageResponseData = z.infer<
  typeof DeleteBroadcastChatMessageResponseDataSchema
>

export const DeleteBroadcastChatMessageResponseSchema = z.object({
  data: DeleteBroadcastChatMessageResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteBroadcastChatMessageResponse = z.infer<
  typeof DeleteBroadcastChatMessageResponseSchema
>

export const DeleteBroadcastResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the broadcast was deleted.' }),
})

export type DeleteBroadcastResponseData = z.infer<typeof DeleteBroadcastResponseDataSchema>

export const DeleteBroadcastResponseSchema = z.object({
  data: DeleteBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteBroadcastResponse = z.infer<typeof DeleteBroadcastResponseSchema>

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type DeleteChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: DeleteChatConversationActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type DeleteChatConversationActionSignatures = z.infer<
  typeof DeleteChatConversationActionSignaturesSchema
>

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignature = z.infer<
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationLegacyActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type DeleteChatConversationLegacyActionSignatures = z.infer<
  typeof DeleteChatConversationLegacyActionSignaturesSchema
>

export const DeleteChatConversationLegacyRequestSchema = z.strictObject({
  action_signatures: z
    .array(DeleteChatConversationLegacyActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type DeleteChatConversationLegacyRequest = z.infer<
  typeof DeleteChatConversationLegacyRequestSchema
>

export const DeleteChatConversationLegacyResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the conversation was deleted.' }),
})

export type DeleteChatConversationLegacyResponseData = z.infer<
  typeof DeleteChatConversationLegacyResponseDataSchema
>

export const DeleteChatConversationLegacyResponseSchema = z.object({
  data: DeleteChatConversationLegacyResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteChatConversationLegacyResponse = z.infer<
  typeof DeleteChatConversationLegacyResponseSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = z.object(
  {
    message_signing_key_info_list: z
      .array(
        DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      )
      .meta({ description: 'List of signing key information for message verification.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the public key used for signing.' }),
    signature: z
      .string()
      .regex(/^[A-Za-z0-9+\/=_-]+$/)
      .min(1)
      .meta({ description: 'The signature of the message event.' }),
    signature_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the signature algorithm.' }),
    signing_public_key: z
      .string()
      .meta({ description: 'The public key used for signing.' })
      .exactOptional(),
  },
)

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature = z.infer<
  typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type DeleteChatConversationMessageTtlActionSignatures = z.infer<
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema
>

export const DeleteChatConversationMessageTtlRequestSchema = z.strictObject({
  action_signatures: z
    .array(DeleteChatConversationMessageTtlActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type DeleteChatConversationMessageTtlRequest = z.infer<
  typeof DeleteChatConversationMessageTtlRequestSchema
>

export const DeleteChatConversationMessageTtlResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the message lifetime was removed.' }),
})

export type DeleteChatConversationMessageTtlResponseData = z.infer<
  typeof DeleteChatConversationMessageTtlResponseDataSchema
>

export const DeleteChatConversationMessageTtlResponseSchema = z.object({
  data: DeleteChatConversationMessageTtlResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteChatConversationMessageTtlResponse = z.infer<
  typeof DeleteChatConversationMessageTtlResponseSchema
>

export const DeleteChatConversationRequestSchema = z.strictObject({
  action_signatures: z
    .array(DeleteChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type DeleteChatConversationRequest = z.infer<typeof DeleteChatConversationRequestSchema>

export const DeleteChatConversationResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the conversation was deleted.' }),
})

export type DeleteChatConversationResponseData = z.infer<
  typeof DeleteChatConversationResponseDataSchema
>

export const DeleteChatConversationResponseSchema = z.object({
  data: DeleteChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteChatConversationResponse = z.infer<typeof DeleteChatConversationResponseSchema>

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type DeleteChatMessagesActionSignaturesMessageEventSignature = z.infer<
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatMessagesActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: DeleteChatMessagesActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type DeleteChatMessagesActionSignatures = z.infer<
  typeof DeleteChatMessagesActionSignaturesSchema
>

export const DeleteChatMessagesRequestSchema = z.object({
  action_signatures: z
    .array(DeleteChatMessagesActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' }),
  delete_message_action: z
    .enum(['delete_for_all', 'delete_for_self'])
    .meta({
      description:
        "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
    }),
  media_hash_keys: z
    .array(z.string())
    .meta({
      description:
        'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
    })
    .exactOptional(),
  sequence_ids: z
    .array(z.string())
    .min(1)
    .meta({ description: 'Sequence IDs of the messages to delete.' }),
})

export type DeleteChatMessagesRequest = z.infer<typeof DeleteChatMessagesRequestSchema>

export const DeleteChatMessagesResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the messages were deleted.' }),
})

export type DeleteChatMessagesResponseData = z.infer<typeof DeleteChatMessagesResponseDataSchema>

export const DeleteChatMessagesResponseSchema = z.object({
  data: DeleteChatMessagesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteChatMessagesResponse = z.infer<typeof DeleteChatMessagesResponseSchema>

export const DeleteCommunityNotesResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Indicates whether the Community Note was deleted.' }),
})

export type DeleteCommunityNotesResponseData = z.infer<
  typeof DeleteCommunityNotesResponseDataSchema
>

export const DeleteCommunityNotesResponseSchema = z.object({
  data: DeleteCommunityNotesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteCommunityNotesResponse = z.infer<typeof DeleteCommunityNotesResponseSchema>

export const DeleteComplianceJobsByIdResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteComplianceJobsByIdResponse = z.infer<
  typeof DeleteComplianceJobsByIdResponseSchema
>

export const DeleteConnectionsByEndpointResponseDataResultsSchema = z.strictObject({
  error_message: z.string().exactOptional(),
  success: z.boolean(),
  uuid: z.string(),
})

export type DeleteConnectionsByEndpointResponseDataResults = z.infer<
  typeof DeleteConnectionsByEndpointResponseDataResultsSchema
>

export const DeleteConnectionsByEndpointResponseDataSchema = z.object({
  failed_kills: z
    .int()
    .meta({ description: 'Number of connections that could not be terminated.' }),
  results: z.array(DeleteConnectionsByEndpointResponseDataResultsSchema).exactOptional(),
  successful_kills: z.int().meta({ description: 'Number of connections successfully terminated.' }),
})

export type DeleteConnectionsByEndpointResponseData = z.infer<
  typeof DeleteConnectionsByEndpointResponseDataSchema
>

export const DeleteConnectionsByEndpointResponseSchema = z.object({
  data: DeleteConnectionsByEndpointResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteConnectionsByEndpointResponse = z.infer<
  typeof DeleteConnectionsByEndpointResponseSchema
>

export const DeleteConnectionsByUuidsRequestSchema = z.strictObject({
  uuids: z
    .array(z.string())
    .min(1)
    .max(100)
    .meta({ description: 'Connection UUIDs to terminate (1-100).' }),
})

export type DeleteConnectionsByUuidsRequest = z.infer<typeof DeleteConnectionsByUuidsRequestSchema>

export const DeleteConnectionsByUuidsResponseDataResultsSchema = z.strictObject({
  error_message: z.string().exactOptional(),
  success: z.boolean(),
  uuid: z.string(),
})

export type DeleteConnectionsByUuidsResponseDataResults = z.infer<
  typeof DeleteConnectionsByUuidsResponseDataResultsSchema
>

export const DeleteConnectionsByUuidsResponseDataSchema = z.object({
  failed_kills: z
    .int()
    .meta({ description: 'Number of connections that could not be terminated.' }),
  results: z.array(DeleteConnectionsByUuidsResponseDataResultsSchema).exactOptional(),
  successful_kills: z.int().meta({ description: 'Number of connections successfully terminated.' }),
})

export type DeleteConnectionsByUuidsResponseData = z.infer<
  typeof DeleteConnectionsByUuidsResponseDataSchema
>

export const DeleteConnectionsByUuidsResponseSchema = z.object({
  data: DeleteConnectionsByUuidsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteConnectionsByUuidsResponse = z.infer<
  typeof DeleteConnectionsByUuidsResponseSchema
>

export const DeleteDirectMessagesEventsResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the event was deleted.' }),
})

export type DeleteDirectMessagesEventsResponseData = z.infer<
  typeof DeleteDirectMessagesEventsResponseDataSchema
>

export const DeleteDirectMessagesEventsResponseSchema = z.object({
  data: DeleteDirectMessagesEventsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteDirectMessagesEventsResponse = z.infer<
  typeof DeleteDirectMessagesEventsResponseSchema
>

export const DeleteListsResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Indicates whether the List was deleted.' }),
})

export type DeleteListsResponseData = z.infer<typeof DeleteListsResponseDataSchema>

export const DeleteListsResponseSchema = z.object({
  data: DeleteListsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteListsResponse = z.infer<typeof DeleteListsResponseSchema>

export const DeleteMediaSubtitlesRequestSchema = z.object({
  id: z.string().meta({ description: 'The media id of the video the subtitles belong to.' }),
  language_code: z.string().meta({ description: 'The language code of the subtitles to delete.' }),
  media_category: z.string().meta({ description: 'The media category of the target media.' }),
})

export type DeleteMediaSubtitlesRequest = z.infer<typeof DeleteMediaSubtitlesRequestSchema>

export const DeleteMediaSubtitlesResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Indicates whether the subtitles were deleted.' }),
})

export type DeleteMediaSubtitlesResponseData = z.infer<
  typeof DeleteMediaSubtitlesResponseDataSchema
>

export const DeleteMediaSubtitlesResponseSchema = z.object({
  data: DeleteMediaSubtitlesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteMediaSubtitlesResponse = z.infer<typeof DeleteMediaSubtitlesResponseSchema>

export const DeletePostDraftResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: "Whether the draft is gone from the user's drafts." }),
})

export type DeletePostDraftResponseData = z.infer<typeof DeletePostDraftResponseDataSchema>

export const DeletePostDraftResponseSchema = z.object({
  data: DeletePostDraftResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeletePostDraftResponse = z.infer<typeof DeletePostDraftResponseSchema>

export const DeletePostsResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the Post was deleted.' }),
})

export type DeletePostsResponseData = z.infer<typeof DeletePostsResponseDataSchema>

export const DeletePostsResponseSchema = z.object({
  data: DeletePostsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeletePostsResponse = z.infer<typeof DeletePostsResponseSchema>

export const DeleteScheduledBroadcastResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the scheduled broadcast was deleted.' }),
})

export type DeleteScheduledBroadcastResponseData = z.infer<
  typeof DeleteScheduledBroadcastResponseDataSchema
>

export const DeleteScheduledBroadcastResponseSchema = z.object({
  data: DeleteScheduledBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteScheduledBroadcastResponse = z.infer<
  typeof DeleteScheduledBroadcastResponseSchema
>

export const DeleteSourceResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the source was deleted.' }),
})

export type DeleteSourceResponseData = z.infer<typeof DeleteSourceResponseDataSchema>

export const DeleteSourceResponseSchema = z.object({
  data: DeleteSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteSourceResponse = z.infer<typeof DeleteSourceResponseSchema>

export const DeleteUserBroadcastResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Always `true` on success.' }),
})

export type DeleteUserBroadcastResponseData = z.infer<typeof DeleteUserBroadcastResponseDataSchema>

export const DeleteUserBroadcastResponseSchema = z.object({
  data: DeleteUserBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteUserBroadcastResponse = z.infer<typeof DeleteUserBroadcastResponseSchema>

export const DeleteUserSourceResponseDataSchema = z.object({})

export type DeleteUserSourceResponseData = z.infer<typeof DeleteUserSourceResponseDataSchema>

export const DeleteUserSourceResponseSchema = z.object({
  data: DeleteUserSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteUserSourceResponse = z.infer<typeof DeleteUserSourceResponseSchema>

export const DeleteUsersBookmarkResponseDataSchema = z.object({
  bookmarked: z.boolean().meta({ description: 'Whether the Post is bookmarked.' }),
})

export type DeleteUsersBookmarkResponseData = z.infer<typeof DeleteUsersBookmarkResponseDataSchema>

export const DeleteUsersBookmarkResponseSchema = z.object({
  data: DeleteUsersBookmarkResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteUsersBookmarkResponse = z.infer<typeof DeleteUsersBookmarkResponseSchema>

export const DeleteWebhooksResponseDataSchema = z.object({
  deleted: z
    .boolean()
    .meta({ description: 'Indicates whether the webhook configuration was deleted.' }),
})

export type DeleteWebhooksResponseData = z.infer<typeof DeleteWebhooksResponseDataSchema>

export const DeleteWebhooksResponseSchema = z.object({
  data: DeleteWebhooksResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteWebhooksResponse = z.infer<typeof DeleteWebhooksResponseSchema>

export const DeleteWebhooksStreamLinkResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Indicates whether the stream link was deleted.' }),
})

export type DeleteWebhooksStreamLinkResponseData = z.infer<
  typeof DeleteWebhooksStreamLinkResponseDataSchema
>

export const DeleteWebhooksStreamLinkResponseSchema = z.object({
  data: DeleteWebhooksStreamLinkResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DeleteWebhooksStreamLinkResponse = z.infer<
  typeof DeleteWebhooksStreamLinkResponseSchema
>

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type DisableChatGroupInviteActionSignaturesMessageEventSignature = z.infer<
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const DisableChatGroupInviteActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type DisableChatGroupInviteActionSignatures = z.infer<
  typeof DisableChatGroupInviteActionSignaturesSchema
>

export const DisableChatGroupInviteRequestSchema = z.strictObject({
  action_signatures: z
    .array(DisableChatGroupInviteActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type DisableChatGroupInviteRequest = z.infer<typeof DisableChatGroupInviteRequestSchema>

export const DisableChatGroupInviteResponseDataSchema = z.object({
  disabled: z.boolean().meta({ description: 'Whether the invite link was turned off.' }),
})

export type DisableChatGroupInviteResponseData = z.infer<
  typeof DisableChatGroupInviteResponseDataSchema
>

export const DisableChatGroupInviteResponseSchema = z.object({
  data: DisableChatGroupInviteResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type DisableChatGroupInviteResponse = z.infer<typeof DisableChatGroupInviteResponseSchema>

export const DmEventAttachmentsSchema = z
  .object({
    card_ids: z
      .array(z.string())
      .nullable()
      .meta({ description: 'IDs of cards attached to this Direct Message.' })
      .exactOptional(),
    media_keys: z
      .array(z.string())
      .nullable()
      .meta({
        description: 'Media keys of media (including audio) attached to this Direct Message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Media and card attachments present in this Direct Message event.' })

export type DmEventAttachments = z.infer<typeof DmEventAttachmentsSchema>

export const DmEventEntitiesSchema = z
  .object({
    cashtags: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'End index in the text (exclusive).' }),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Start index in the text (inclusive).' }),
            tag: z.string(),
          })
          .meta({ description: 'A hashtag or cashtag entity.' }),
      )
      .nullable()
      .exactOptional(),
    hashtags: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'End index in the text (exclusive).' }),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Start index in the text (inclusive).' }),
            tag: z.string(),
          })
          .meta({ description: 'A hashtag or cashtag entity.' }),
      )
      .nullable()
      .exactOptional(),
    mentions: z
      .array(
        z
          .object({
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            id: z.string().nullable().exactOptional(),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            username: z.string(),
          })
          .meta({ description: 'A user mention entity.' }),
      )
      .nullable()
      .exactOptional(),
    urls: z
      .array(
        z
          .object({
            display_url: z
              .string()
              .nullable()
              .meta({ description: 'The URL as displayed in the Direct Message text.' })
              .exactOptional(),
            end: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            expanded_url: z
              .string()
              .nullable()
              .meta({ description: 'The fully resolved URL.' })
              .exactOptional(),
            start: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            url: z.string().meta({ description: 'The t.co shortened URL.' }),
          })
          .meta({ description: 'A URL entity.' }),
      )
      .nullable()
      .exactOptional(),
  })
  .meta({
    description:
      'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
  })

export type DmEventEntities = z.infer<typeof DmEventEntitiesSchema>

export const DmEventReferencedPostsSchema = z.array(
  z
    .object({ id: z.string().meta({ description: 'Unique identifier of the referenced Post.' }) })
    .meta({ description: 'A reference from this event to a Post.' }),
)

export type DmEventReferencedPosts = z.infer<typeof DmEventReferencedPostsSchema>

export const DmEventSchema = z.object({
  attachments: DmEventAttachmentsSchema.exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  dm_conversation_id: z.string().exactOptional(),
  entities: DmEventEntitiesSchema.exactOptional(),
  event_type: z.string().exactOptional(),
  id: z.string().exactOptional(),
  participant_ids: z.array(z.string()).exactOptional(),
  referenced_posts: DmEventReferencedPostsSchema.exactOptional(),
  sender_id: z.string().exactOptional(),
  text: z.string().exactOptional(),
})

export type DmEvent = z.infer<typeof DmEventSchema>

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type EnableChatGroupInviteActionSignaturesMessageEventSignature = z.infer<
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const EnableChatGroupInviteActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type EnableChatGroupInviteActionSignatures = z.infer<
  typeof EnableChatGroupInviteActionSignaturesSchema
>

export const EnableChatGroupInviteRequestSchema = z.strictObject({
  action_signatures: z
    .array(EnableChatGroupInviteActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  affiliate_user_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'ID of the affiliate account to associate with the link.' })
    .exactOptional(),
  decrypted_avatar_url: z
    .string()
    .regex(/^https:\/\//)
    .max(2048)
    .meta({ description: 'Group avatar URL (https) to show on the invite preview.' })
    .exactOptional(),
  decrypted_title: z
    .string()
    .max(1024)
    .meta({ description: 'Group name to show on the invite preview.' })
    .exactOptional(),
  invite_url: z
    .string()
    .regex(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/)
    .meta({
      description:
        "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
    })
    .exactOptional(),
  validity_duration_msec: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
    })
    .exactOptional(),
  validity_expiry_timestamp_msec: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
    })
    .exactOptional(),
  welcome_message: z
    .string()
    .max(1024)
    .meta({ description: 'Message shown to people who open the link.' })
    .exactOptional(),
})

export type EnableChatGroupInviteRequest = z.infer<typeof EnableChatGroupInviteRequestSchema>

export const EnableChatGroupInviteResponseDataSchema = z.object({
  conversation_id: z
    .string()
    .meta({ description: 'ID of the group conversation the link joins.' })
    .exactOptional(),
  expires_at: z
    .string()
    .meta({
      description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
    })
    .exactOptional(),
  group_avatar_url: z
    .string()
    .meta({
      description:
        'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
    })
    .exactOptional(),
  group_name: z
    .string()
    .meta({ description: 'Group name shown on the invite preview, stored unencrypted.' })
    .exactOptional(),
  invite_url: z.string().meta({ description: 'Shareable invite link.' }).exactOptional(),
  token: z
    .string()
    .meta({
      description: 'Invite token. Together with the conversation ID it identifies the link.',
    })
    .exactOptional(),
  welcome_message: z
    .string()
    .meta({ description: 'Message shown to people who open the link.' })
    .exactOptional(),
})

export type EnableChatGroupInviteResponseData = z.infer<
  typeof EnableChatGroupInviteResponseDataSchema
>

export const EnableChatGroupInviteResponseSchema = z.object({
  data: EnableChatGroupInviteResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type EnableChatGroupInviteResponse = z.infer<typeof EnableChatGroupInviteResponseSchema>

export const EnsureAccountRequestSchema = z.object({
  metadata: z
    .string()
    .regex(/^[\x00-\uFFFF]*$/)
    .max(64)
    .meta({
      description:
        'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
    })
    .exactOptional(),
})

export type EnsureAccountRequest = z.infer<typeof EnsureAccountRequestSchema>

export const EnsureAccountResponseDataSchema = z.object({
  account_id: z.string().meta({ description: 'Unique identifier of the developer account.' }),
  created: z.boolean().meta({ description: 'Whether this request created the account.' }),
})

export type EnsureAccountResponseData = z.infer<typeof EnsureAccountResponseDataSchema>

export const EnsureAccountResponseSchema = z.object({
  data: EnsureAccountResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type EnsureAccountResponse = z.infer<typeof EnsureAccountResponseSchema>

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const EvaluateCommunityNotesRequestSchema = z.strictObject({
  note_text: z.string().meta({ description: 'Text of the community note to evaluate.' }),
  post_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'ID of the Post the note evaluates.' }),
})

export type EvaluateCommunityNotesRequest = z.infer<typeof EvaluateCommunityNotesRequestSchema>

export const EvaluateCommunityNotesResponseDataSchema = z.object({
  claim_opinion_score: z
    .number()
    .meta({ description: 'The evaluated claim-opinion score for the note.' })
    .exactOptional(),
})

export type EvaluateCommunityNotesResponseData = z.infer<
  typeof EvaluateCommunityNotesResponseDataSchema
>

export const EvaluateCommunityNotesResponseSchema = z.object({
  data: EvaluateCommunityNotesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type EvaluateCommunityNotesResponse = z.infer<typeof EvaluateCommunityNotesResponseSchema>

export const FinalizeMediaUploadResponseDataImageSchema = z.strictObject({
  h: z.int().meta({ description: 'Height in pixels.' }).exactOptional(),
  image_type: z.string().meta({ description: 'MIME type of the uploaded image.' }).exactOptional(),
  w: z.int().meta({ description: 'Width in pixels.' }).exactOptional(),
})

export type FinalizeMediaUploadResponseDataImage = z.infer<
  typeof FinalizeMediaUploadResponseDataImageSchema
>

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = z.strictObject({
  check_after_secs: z
    .int()
    .meta({ description: 'Seconds to wait before polling status again.' })
    .exactOptional(),
  progress_percent: z
    .int()
    .meta({ description: 'Processing completion percentage.' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'Processing state (pending, in_progress, failed, succeeded).' })
    .exactOptional(),
})

export type FinalizeMediaUploadResponseDataProcessingInfo = z.infer<
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema
>

export const FinalizeMediaUploadResponseDataVideoSchema = z.strictObject({
  video_type: z.string().meta({ description: 'MIME type of the processed video.' }).exactOptional(),
})

export type FinalizeMediaUploadResponseDataVideo = z.infer<
  typeof FinalizeMediaUploadResponseDataVideoSchema
>

export const FinalizeMediaUploadResponseDataSchema = z.object({
  expires_after_secs: z
    .int()
    .meta({ description: 'Seconds until the upload session expires.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the media.' }),
  image: FinalizeMediaUploadResponseDataImageSchema.exactOptional(),
  media_key: z
    .string()
    .meta({ description: 'The media key for the uploaded media.' })
    .exactOptional(),
  processing_info: FinalizeMediaUploadResponseDataProcessingInfoSchema.exactOptional(),
  size: z.int().meta({ description: 'Total size of the media in bytes.' }).exactOptional(),
  video: FinalizeMediaUploadResponseDataVideoSchema.exactOptional(),
})

export type FinalizeMediaUploadResponseData = z.infer<typeof FinalizeMediaUploadResponseDataSchema>

export const FinalizeMediaUploadResponseSchema = z.object({
  data: FinalizeMediaUploadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type FinalizeMediaUploadResponse = z.infer<typeof FinalizeMediaUploadResponseSchema>

export const FollowListRequestSchema = z.strictObject({
  list_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type FollowListRequest = z.infer<typeof FollowListRequestSchema>

export const FollowListResponseDataSchema = z.object({
  following: z.boolean().meta({ description: 'Whether the user is following the List.' }),
})

export type FollowListResponseData = z.infer<typeof FollowListResponseDataSchema>

export const FollowListResponseSchema = z.object({
  data: FollowListResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type FollowListResponse = z.infer<typeof FollowListResponseSchema>

export const FollowUserRequestSchema = z.strictObject({
  target_user_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type FollowUserRequest = z.infer<typeof FollowUserRequestSchema>

export const FollowUserResponseDataSchema = z.object({
  following: z
    .boolean()
    .meta({ description: 'Whether the source User is following the target User.' }),
  pending_follow: z
    .boolean()
    .meta({ description: "Whether the follow request is pending the target User's approval." }),
})

export type FollowUserResponseData = z.infer<typeof FollowUserResponseDataSchema>

export const FollowUserResponseSchema = z.object({
  data: FollowUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type FollowUserResponse = z.infer<typeof FollowUserResponseSchema>

export const GetAccountActivitySubscriptionCountResponseDataSchema = z.object({
  account_name: z
    .string()
    .meta({ description: 'Name of the subscribing account.' })
    .exactOptional(),
  provisioned_count: z
    .string()
    .meta({ description: 'Number of subscriptions provisioned for the app.' })
    .exactOptional(),
  subscriptions_count_all: z
    .string()
    .meta({ description: 'Number of active subscriptions across all event types.' })
    .exactOptional(),
  subscriptions_count_direct_messages: z
    .string()
    .meta({ description: 'Number of active Direct Message subscriptions.' })
    .exactOptional(),
})

export type GetAccountActivitySubscriptionCountResponseData = z.infer<
  typeof GetAccountActivitySubscriptionCountResponseDataSchema
>

export const GetAccountActivitySubscriptionCountResponseSchema = z.object({
  data: GetAccountActivitySubscriptionCountResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetAccountActivitySubscriptionCountResponse = z.infer<
  typeof GetAccountActivitySubscriptionCountResponseSchema
>

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = z.strictObject({
  user_id: z.string().meta({ description: 'Subscribed user.' }).exactOptional(),
})

export type GetAccountActivitySubscriptionsResponseDataSubscriptions = z.infer<
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema
>

export const GetAccountActivitySubscriptionsResponseDataSchema = z.object({
  application_id: z
    .string()
    .meta({ description: 'App the subscriptions belong to.' })
    .exactOptional(),
  subscriptions: z
    .array(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema)
    .exactOptional(),
  webhook_id: z
    .string()
    .meta({ description: 'Webhook receiving the subscription events.' })
    .exactOptional(),
  webhook_url: z
    .string()
    .meta({ description: 'URL the webhook delivers events to.' })
    .exactOptional(),
})

export type GetAccountActivitySubscriptionsResponseData = z.infer<
  typeof GetAccountActivitySubscriptionsResponseDataSchema
>

export const GetAccountActivitySubscriptionsResponseSchema = z.object({
  data: GetAccountActivitySubscriptionsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetAccountActivitySubscriptionsResponse = z.infer<
  typeof GetAccountActivitySubscriptionsResponseSchema
>

export const GetActivitySubscriptionsResponseDataFilterSchema = z.strictObject({
  direction: z
    .string()
    .meta({
      description:
        'Optional direction filter for directional events. Not present for mute.* or block.* events.',
    })
    .exactOptional(),
  keyword: z.string().meta({ description: 'Optional keyword filter.' }).exactOptional(),
  qualifiers: z
    .object({})
    .meta({ description: 'Event-specific string predicates applied to the subscription.' })
    .exactOptional(),
  user_id: z.string().meta({ description: 'User the subscription is scoped to.' }).exactOptional(),
})

export type GetActivitySubscriptionsResponseDataFilter = z.infer<
  typeof GetActivitySubscriptionsResponseDataFilterSchema
>

export const GetActivitySubscriptionsResponseDataSchema = z.object({
  created_at: z.string().meta({ description: 'Subscription creation time.' }).exactOptional(),
  event_type: z
    .string()
    .meta({ description: 'Activity event type in dot notation.' })
    .exactOptional(),
  expires_at: z.string().meta({ description: 'Subscription expiration time.' }).exactOptional(),
  filter: GetActivitySubscriptionsResponseDataFilterSchema.exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'Unique identifier of the subscription.' })
    .exactOptional(),
  tag: z.string().meta({ description: 'Optional caller-defined tag.' }).exactOptional(),
  updated_at: z.string().meta({ description: 'Subscription last-update time.' }).exactOptional(),
  webhook_id: z
    .string()
    .meta({ description: 'Webhook receiving the subscription events.' })
    .exactOptional(),
})

export type GetActivitySubscriptionsResponseData = z.infer<
  typeof GetActivitySubscriptionsResponseDataSchema
>

export const GetActivitySubscriptionsResponseSchema = z.object({
  data: z.array(GetActivitySubscriptionsResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetActivitySubscriptionsResponse = z.infer<
  typeof GetActivitySubscriptionsResponseSchema
>

export const GetAmplifyProgramPostsResponseDataSchema = z.object({
  added_at: z
    .string()
    .meta({ description: 'When the post was published into the program (ISO 8601).' }),
  post_id: z.string().meta({ description: 'Identifier of the post.' }),
  promotion_ends_at: z
    .string()
    .meta({ description: 'When promotion of the post ends (ISO 8601), when one was set.' })
    .exactOptional(),
})

export type GetAmplifyProgramPostsResponseData = z.infer<
  typeof GetAmplifyProgramPostsResponseDataSchema
>

export const GetAmplifyProgramPostsResponseSchema = z.object({
  data: z.array(GetAmplifyProgramPostsResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetAmplifyProgramPostsResponse = z.infer<typeof GetAmplifyProgramPostsResponseSchema>

export const GetAmplifyProgramResponseDataSchema = z.object({
  advertiser_ids: z
    .array(z.string())
    .meta({ description: 'Advertiser account ids sponsoring the program.' }),
  id: z.string().meta({ description: 'Identifier of the program.' }),
  name: z.string().meta({ description: 'Display name of the program.' }),
  publisher_ids: z
    .array(z.string())
    .meta({ description: 'User ids of the publishers enrolled in the program.' }),
  state: z
    .enum(['active', 'inactive', 'deleted'])
    .meta({ description: 'Lifecycle state of the program. Only `active` programs accept posts.' }),
})

export type GetAmplifyProgramResponseData = z.infer<typeof GetAmplifyProgramResponseDataSchema>

export const GetAmplifyProgramResponseSchema = z.object({
  data: GetAmplifyProgramResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetAmplifyProgramResponse = z.infer<typeof GetAmplifyProgramResponseSchema>

export const GetAmplifyProgramsResponseDataSchema = z.object({
  advertiser_ids: z
    .array(z.string())
    .meta({ description: 'Advertiser account ids sponsoring the program.' }),
  id: z.string().meta({ description: 'Identifier of the program.' }),
  name: z.string().meta({ description: 'Display name of the program.' }),
  publisher_ids: z
    .array(z.string())
    .meta({ description: 'User ids of the publishers enrolled in the program.' }),
  state: z
    .enum(['active', 'inactive', 'deleted'])
    .meta({ description: 'Lifecycle state of the program. Only `active` programs accept posts.' }),
})

export type GetAmplifyProgramsResponseData = z.infer<typeof GetAmplifyProgramsResponseDataSchema>

export const GetAmplifyProgramsResponseSchema = z.object({
  data: z.array(GetAmplifyProgramsResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetAmplifyProgramsResponse = z.infer<typeof GetAmplifyProgramsResponseSchema>

export const GetBotsResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      max_bots: z.int().exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetBotsResponse = z.infer<typeof GetBotsResponseSchema>

export const GetBroadcastChatResponseSchema = z.object({
  data: z.array(BroadcastChatMessageSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetBroadcastChatResponse = z.infer<typeof GetBroadcastChatResponseSchema>

export const GetBroadcastResponseSchema = z.object({
  data: BroadcastSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetBroadcastResponse = z.infer<typeof GetBroadcastResponseSchema>

export const GetCallResponseSchema = z.object({
  data: CallSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetCallResponse = z.infer<typeof GetCallResponseSchema>

export const GetChatConversationEventsResponseSchema = z.object({
  data: z.array(ChatMessageEventSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      conversation_key_events: z.array(z.string()).exactOptional(),
      has_more: z.boolean().exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetChatConversationEventsResponse = z.infer<
  typeof GetChatConversationEventsResponseSchema
>

export const GetChatConversationPinnedMessagesResponseSchema = z.object({
  data: z.array(ChatPinnedMessageSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetChatConversationPinnedMessagesResponse = z.infer<
  typeof GetChatConversationPinnedMessagesResponseSchema
>

export const GetChatConversationResponseSchema = z.object({
  data: ChatConversationSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetChatConversationResponse = z.infer<typeof GetChatConversationResponseSchema>

export const GetChatConversationsResponseSchema = z.object({
  data: z.array(ChatConversationSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      has_message_requests: z.boolean().exactOptional(),
      has_more: z.boolean().exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetChatConversationsResponse = z.infer<typeof GetChatConversationsResponseSchema>

export const GetChatGroupAdminRequestsResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
      total_count: z.int().exactOptional(),
    })
    .exactOptional(),
})

export type GetChatGroupAdminRequestsResponse = z.infer<
  typeof GetChatGroupAdminRequestsResponseSchema
>

export const GetChatGroupInviteResponseSchema = z.object({
  data: ChatGroupInviteSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetChatGroupInviteResponse = z.infer<typeof GetChatGroupInviteResponseSchema>

export const GetChatMessageRequestResponseSchema = z.object({
  data: ChatMessageRequestDetailSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetChatMessageRequestResponse = z.infer<typeof GetChatMessageRequestResponseSchema>

export const GetChatMessageRequestsResponseSchema = z.object({
  data: z.array(ChatMessageRequestSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
      total_count: z.int().exactOptional(),
    })
    .exactOptional(),
})

export type GetChatMessageRequestsResponse = z.infer<typeof GetChatMessageRequestsResponseSchema>

export const GetChatModeratorsResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetChatModeratorsResponse = z.infer<typeof GetChatModeratorsResponseSchema>

export const GetChatMutedUsersResponseSchema = z.object({
  data: z.array(BroadcastChatMuteSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetChatMutedUsersResponse = z.infer<typeof GetChatMutedUsersResponseSchema>

export const GetChatSettingsResponseSchema = z.object({
  data: ChatSettingsSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetChatSettingsResponse = z.infer<typeof GetChatSettingsResponseSchema>

export const GetCommunitiesByIdResponseSchema = z.object({
  data: CommunitySchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetCommunitiesByIdResponse = z.infer<typeof GetCommunitiesByIdResponseSchema>

export const GetComplianceJobsByIdResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetComplianceJobsByIdResponse = z.infer<typeof GetComplianceJobsByIdResponseSchema>

export const GetComplianceJobsResponseSchema = z.object({
  data: z.array(ComplianceJobSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetComplianceJobsResponse = z.infer<typeof GetComplianceJobsResponseSchema>

export const GetConnectionHistoryResponseSchema = z.object({
  data: z.array(ConnectionSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetConnectionHistoryResponse = z.infer<typeof GetConnectionHistoryResponseSchema>

export const GetDeveloperAccountResponseDataSchema = z.object({
  account_id: z.string().meta({ description: 'Unique identifier of the developer account.' }),
  created_at: z.string().meta({ description: 'Creation time of the account (ISO 8601).' }),
  name: z.string().meta({ description: 'Display name of the developer account.' }),
})

export type GetDeveloperAccountResponseData = z.infer<typeof GetDeveloperAccountResponseDataSchema>

export const GetDeveloperAccountResponseSchema = z.object({
  data: GetDeveloperAccountResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetDeveloperAccountResponse = z.infer<typeof GetDeveloperAccountResponseSchema>

export const GetDirectMessagesEventsByConversationIdResponseSchema = z.object({
  data: z.array(DmEventSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetDirectMessagesEventsByConversationIdResponse = z.infer<
  typeof GetDirectMessagesEventsByConversationIdResponseSchema
>

export const GetDirectMessagesEventsByIdResponseSchema = z.object({
  data: DmEventSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetDirectMessagesEventsByIdResponse = z.infer<
  typeof GetDirectMessagesEventsByIdResponseSchema
>

export const GetDirectMessagesEventsByParticipantIdResponseSchema = z.object({
  data: z.array(DmEventSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetDirectMessagesEventsByParticipantIdResponse = z.infer<
  typeof GetDirectMessagesEventsByParticipantIdResponseSchema
>

export const GetDirectMessagesEventsResponseSchema = z.object({
  data: z.array(DmEventSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetDirectMessagesEventsResponse = z.infer<typeof GetDirectMessagesEventsResponseSchema>

export const ListFollowerCountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'The number of users who follow this List.' })

export type ListFollowerCount = z.infer<typeof ListFollowerCountSchema>

export const ListMemberCountSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'The number of members in this List.' })

export type ListMemberCount = z.infer<typeof ListMemberCountSchema>

export const ListSchema = z.object({
  created_at: z.string().exactOptional(),
  description: z.string().exactOptional(),
  follower_count: ListFollowerCountSchema.exactOptional(),
  id: z.string().exactOptional(),
  member_count: ListMemberCountSchema.exactOptional(),
  name: z.string().exactOptional(),
  owner_id: z.string().exactOptional(),
  private: z.boolean().exactOptional(),
})

export type List = z.infer<typeof ListSchema>

export const GetListsByIdResponseSchema = z.object({
  data: ListSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetListsByIdResponse = z.infer<typeof GetListsByIdResponseSchema>

export const GetListsFollowersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetListsFollowersResponse = z.infer<typeof GetListsFollowersResponseSchema>

export const GetListsMembersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetListsMembersResponse = z.infer<typeof GetListsMembersResponseSchema>

export const GetListsPostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetListsPostsResponse = z.infer<typeof GetListsPostsResponseSchema>

export const MediaAnalyticsTimestampedMetricsSchema = z
  .array(
    z.object({
      metrics: z
        .object({
          cta_url_clicks: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          cta_watch_clicks: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          play_from_tap: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          playback25: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          playback50: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          playback75: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          playback_complete: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          playback_start: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          video_views: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
          watch_time_ms: z
            .xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              z.string(),
            ])
            .nullable()
            .meta({
              description:
                'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
        })
        .exactOptional(),
      timestamp: z
        .string()
        .nullable()
        .meta({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Time-bucketed video metrics for the media, one entry per granularity bucket.',
  })

export type MediaAnalyticsTimestampedMetrics = z.infer<
  typeof MediaAnalyticsTimestampedMetricsSchema
>

export const MediaAnalyticsSchema = z.object({
  cta_url_clicks: z.int().exactOptional(),
  cta_watch_clicks: z.int().exactOptional(),
  media_key: z.string().exactOptional(),
  play_from_tap: z.int().exactOptional(),
  playback25: z.int().exactOptional(),
  playback50: z.int().exactOptional(),
  playback75: z.int().exactOptional(),
  playback_complete: z.int().exactOptional(),
  playback_start: z.int().exactOptional(),
  timestamp: z.string().exactOptional(),
  timestamped_metrics: MediaAnalyticsTimestampedMetricsSchema.exactOptional(),
  video_views: z.int().exactOptional(),
  watch_time_ms: z.int().exactOptional(),
})

export type MediaAnalytics = z.infer<typeof MediaAnalyticsSchema>

export const GetMediaAnalyticsResponseSchema = z.object({
  data: z.array(MediaAnalyticsSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetMediaAnalyticsResponse = z.infer<typeof GetMediaAnalyticsResponseSchema>

export const GetMediaByMediaKeyResponseSchema = z.object({
  data: MediaSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetMediaByMediaKeyResponse = z.infer<typeof GetMediaByMediaKeyResponseSchema>

export const GetMediaByMediaKeysResponseSchema = z.object({
  data: z.array(MediaSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetMediaByMediaKeysResponse = z.infer<typeof GetMediaByMediaKeysResponseSchema>

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Human readable name, localized to `lang` when a translation exists.' }),
  id: z
    .int()
    .meta({
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
})

export type GetMediaLibraryCategoriesResponseDataAdvertiserCategories = z.infer<
  typeof GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Human readable name, localized to `lang` when a translation exists.' }),
  id: z
    .int()
    .meta({
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
})

export type GetMediaLibraryCategoriesResponseDataVideoCategories = z.infer<
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataSchema = z.object({
  advertiser_categories: z
    .array(GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema)
    .meta({ description: 'Advertiser categories that can be blocked.' }),
  video_categories: z
    .array(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema)
    .meta({ description: 'Video categories a library item can be assigned.' }),
})

export type GetMediaLibraryCategoriesResponseData = z.infer<
  typeof GetMediaLibraryCategoriesResponseDataSchema
>

export const GetMediaLibraryCategoriesResponseSchema = z.object({
  data: GetMediaLibraryCategoriesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetMediaLibraryCategoriesResponse = z.infer<
  typeof GetMediaLibraryCategoriesResponseSchema
>

export const GetMediaUploadStatusResponseDataImageSchema = z.strictObject({
  h: z.int().meta({ description: 'Height in pixels.' }).exactOptional(),
  image_type: z.string().meta({ description: 'MIME type of the uploaded image.' }).exactOptional(),
  w: z.int().meta({ description: 'Width in pixels.' }).exactOptional(),
})

export type GetMediaUploadStatusResponseDataImage = z.infer<
  typeof GetMediaUploadStatusResponseDataImageSchema
>

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = z.strictObject({
  check_after_secs: z
    .int()
    .meta({ description: 'Seconds to wait before polling status again.' })
    .exactOptional(),
  progress_percent: z
    .int()
    .meta({ description: 'Processing completion percentage.' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'Processing state (pending, in_progress, failed, succeeded).' })
    .exactOptional(),
})

export type GetMediaUploadStatusResponseDataProcessingInfo = z.infer<
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema
>

export const GetMediaUploadStatusResponseDataVideoSchema = z.strictObject({
  video_type: z.string().meta({ description: 'MIME type of the processed video.' }).exactOptional(),
})

export type GetMediaUploadStatusResponseDataVideo = z.infer<
  typeof GetMediaUploadStatusResponseDataVideoSchema
>

export const GetMediaUploadStatusResponseDataSchema = z.object({
  expires_after_secs: z
    .int()
    .meta({ description: 'Seconds until the upload session expires.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the media.' }),
  image: GetMediaUploadStatusResponseDataImageSchema.exactOptional(),
  media_key: z
    .string()
    .meta({ description: 'The media key for the uploaded media.' })
    .exactOptional(),
  processing_info: GetMediaUploadStatusResponseDataProcessingInfoSchema.exactOptional(),
  size: z.int().meta({ description: 'Total size of the media in bytes.' }).exactOptional(),
  video: GetMediaUploadStatusResponseDataVideoSchema.exactOptional(),
})

export type GetMediaUploadStatusResponseData = z.infer<
  typeof GetMediaUploadStatusResponseDataSchema
>

export const GetMediaUploadStatusResponseSchema = z.object({
  data: GetMediaUploadStatusResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetMediaUploadStatusResponse = z.infer<typeof GetMediaUploadStatusResponseSchema>

export const NewsClusterPostsResultsSchema = z.array(
  z
    .object({ post_id: z.string().meta({ description: 'Unique identifier of the Post.' }) })
    .meta({ description: "A Post belonging to this news story's cluster." }),
)

export type NewsClusterPostsResults = z.infer<typeof NewsClusterPostsResultsSchema>

export const NewsSchema = z.object({
  category: z.string().exactOptional(),
  cluster_posts_results: NewsClusterPostsResultsSchema.exactOptional(),
  contexts: z.object({}).exactOptional(),
  disclaimer: z.string().exactOptional(),
  hook: z.string().exactOptional(),
  id: z.string().exactOptional(),
  keywords: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
})

export type News = z.infer<typeof NewsSchema>

export const GetNewsResponseSchema = z.object({
  data: NewsSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetNewsResponse = z.infer<typeof GetNewsResponseSchema>

export const GetPostDraftsResponseDataMediaSchema = z.strictObject({
  media_ids: z.array(z.string()).meta({ description: 'Media IDs attached to the Post, in order.' }),
  tagged_user_ids: z
    .array(z.string())
    .meta({ description: 'IDs of the users tagged in any of the media.' })
    .exactOptional(),
})

export type GetPostDraftsResponseDataMedia = z.infer<typeof GetPostDraftsResponseDataMediaSchema>

export const GetPostDraftsResponseDataReplySchema = z.strictObject({
  exclude_reply_user_ids: z
    .array(z.string())
    .meta({ description: 'IDs of the users the reply does not mention.' })
    .exactOptional(),
  in_reply_to_tweet_id: z
    .string()
    .meta({ description: 'The ID of the Post the draft replies to.' }),
})

export type GetPostDraftsResponseDataReply = z.infer<typeof GetPostDraftsResponseDataReplySchema>

export const GetPostDraftsResponseDataThreadMediaSchema = z.strictObject({
  media_ids: z.array(z.string()).meta({ description: 'Media IDs attached to the Post, in order.' }),
  tagged_user_ids: z
    .array(z.string())
    .meta({ description: 'IDs of the users tagged in any of the media.' })
    .exactOptional(),
})

export type GetPostDraftsResponseDataThreadMedia = z.infer<
  typeof GetPostDraftsResponseDataThreadMediaSchema
>

export const GetPostDraftsResponseDataThreadSchema = z.strictObject({
  media: GetPostDraftsResponseDataThreadMediaSchema.meta({
    description: 'Media attached to the Post.',
  }).exactOptional(),
  quote_tweet_id: z
    .string()
    .meta({ description: 'The ID of the Post this Post quotes.' })
    .exactOptional(),
  text: z.string().meta({ description: 'The text of the Post. Empty when it only has media.' }),
})

export type GetPostDraftsResponseDataThread = z.infer<typeof GetPostDraftsResponseDataThreadSchema>

export const GetPostDraftsResponseDataSchema = z.object({
  created_at: z
    .string()
    .meta({ description: 'When the draft was saved (RFC 3339).' })
    .exactOptional(),
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Unique identifier of the draft.' }),
  made_with_ai: z
    .boolean()
    .meta({ description: 'Whether the draft discloses AI-generated media.' })
    .exactOptional(),
  media: GetPostDraftsResponseDataMediaSchema.meta({
    description: 'Media attached to the Post.',
  }).exactOptional(),
  paid_partnership: z
    .boolean()
    .meta({ description: 'Whether the draft discloses a paid partnership.' })
    .exactOptional(),
  quote_tweet_id: z
    .string()
    .meta({ description: 'The ID of the Post this Post quotes.' })
    .exactOptional(),
  reply: GetPostDraftsResponseDataReplySchema.meta({
    description: 'Present when the draft is a reply.',
  }).exactOptional(),
  text: z
    .string()
    .meta({ description: 'The text of the draft. Empty for a draft that only has media.' }),
  thread: z
    .array(GetPostDraftsResponseDataThreadSchema)
    .meta({
      description:
        'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
    })
    .exactOptional(),
  unsupported_content: z
    .array(
      z.enum([
        'text_formatting',
        'inline_media',
        'media_tags',
        'possibly_sensitive',
        'attachment',
        'cashtag_attachment',
      ]),
    )
    .meta({
      description:
        'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
    })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'When the draft last changed (RFC 3339).' })
    .exactOptional(),
})

export type GetPostDraftsResponseData = z.infer<typeof GetPostDraftsResponseDataSchema>

export const GetPostDraftsResponseSchema = z.object({
  data: z.array(GetPostDraftsResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostDraftsResponse = z.infer<typeof GetPostDraftsResponseSchema>

export const GetPostsAnalyticsResponseSchema = z.object({
  data: z.array(AnalyticsSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetPostsAnalyticsResponse = z.infer<typeof GetPostsAnalyticsResponseSchema>

export const GetPostsByIdResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetPostsByIdResponse = z.infer<typeof GetPostsByIdResponseSchema>

export const GetPostsByIdsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsByIdsResponse = z.infer<typeof GetPostsByIdsResponseSchema>

export const GetPostsCountsAllResponseDataSchema = z.object({
  end: z.string().meta({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: z.int().meta({ description: 'Number of Posts in the bucket.' }),
  start: z.string().meta({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
})

export type GetPostsCountsAllResponseData = z.infer<typeof GetPostsCountsAllResponseDataSchema>

export const GetPostsCountsAllResponseSchema = z.object({
  data: z.array(GetPostsCountsAllResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      total_post_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsCountsAllResponse = z.infer<typeof GetPostsCountsAllResponseSchema>

export const GetPostsCountsRecentResponseDataSchema = z.object({
  end: z.string().meta({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
  post_count: z.int().meta({ description: 'Number of Posts in the bucket.' }),
  start: z.string().meta({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
})

export type GetPostsCountsRecentResponseData = z.infer<
  typeof GetPostsCountsRecentResponseDataSchema
>

export const GetPostsCountsRecentResponseSchema = z.object({
  data: z.array(GetPostsCountsRecentResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      total_post_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsCountsRecentResponse = z.infer<typeof GetPostsCountsRecentResponseSchema>

export const GetPostsLikingUsersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsLikingUsersResponse = z.infer<typeof GetPostsLikingUsersResponseSchema>

export const GetPostsQuotedPostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsQuotedPostsResponse = z.infer<typeof GetPostsQuotedPostsResponseSchema>

export const GetPostsRepostedByResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsRepostedByResponse = z.infer<typeof GetPostsRepostedByResponseSchema>

export const GetPostsRepostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetPostsRepostsResponse = z.infer<typeof GetPostsRepostsResponseSchema>

export const GetRegionResponseSchema = z.object({
  region: z
    .enum(['us-east-1', 'us-west-2'])
    .meta({ description: 'Ingest region. Pass it as `region` when creating a stream source.' }),
})

export type GetRegionResponse = z.infer<typeof GetRegionResponseSchema>

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = z.strictObject({
  client_app_id: z
    .string()
    .meta({ description: 'Unique identifier of the client application.' })
    .exactOptional(),
  rule_count: z
    .int()
    .meta({ description: 'Number of rules configured for the client application.' }),
})

export type GetRuleCountsResponseDataAllProjectClientApps = z.infer<
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema
>

export const GetRuleCountsResponseDataClientAppRulesCountSchema = z.strictObject({
  client_app_id: z
    .string()
    .meta({ description: 'Unique identifier of the client application.' })
    .exactOptional(),
  rule_count: z
    .int()
    .meta({ description: 'Number of rules configured for the client application.' }),
})

export type GetRuleCountsResponseDataClientAppRulesCount = z.infer<
  typeof GetRuleCountsResponseDataClientAppRulesCountSchema
>

export const GetRuleCountsResponseDataSchema = z.object({
  all_project_client_apps: z
    .array(GetRuleCountsResponseDataAllProjectClientAppsSchema)
    .meta({ description: 'Per-client-app rule counts across the project.' })
    .exactOptional(),
  cap_per_client_app: z
    .string()
    .meta({ description: 'Maximum number of rules allowed per client application.' }),
  cap_per_project: z
    .string()
    .meta({ description: 'Maximum number of rules allowed across the project.' }),
  client_app_rules_count: GetRuleCountsResponseDataClientAppRulesCountSchema.meta({
    description: "The calling client application's own rule count.",
  }),
  project_rules_count: z
    .string()
    .meta({ description: 'Number of rules across every client application in the project.' }),
})

export type GetRuleCountsResponseData = z.infer<typeof GetRuleCountsResponseDataSchema>

export const GetRuleCountsResponseSchema = z.object({
  data: GetRuleCountsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetRuleCountsResponse = z.infer<typeof GetRuleCountsResponseSchema>

export const GetRulesResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the rule.' }).exactOptional(),
  tag: z
    .string()
    .meta({ description: 'Optional caller-defined label for the rule.' })
    .exactOptional(),
  value: z.string().meta({ description: "The rule's filter expression." }).exactOptional(),
})

export type GetRulesResponseData = z.infer<typeof GetRulesResponseDataSchema>

export const GetRulesResponseSchema = z.object({
  data: z.array(GetRulesResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetRulesResponse = z.infer<typeof GetRulesResponseSchema>

export const GetScheduledBroadcastResponseDataSchema = z.object({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether replay is enabled.' })
    .exactOptional(),
  broadcast_id: z
    .string()
    .meta({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' })
    .exactOptional(),
  chat_option: z
    .string()
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Optional description.' }).exactOptional(),
  locale: z.string().meta({ description: 'Optional locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    })
    .exactOptional(),
  recurring_schedule_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .meta({ description: 'Numeric scheduler id. Required in the update request body.' })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    })
    .exactOptional(),
  telecast_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .meta({ description: 'Optional pre-live slate media id.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Broadcast title / status text.' }).exactOptional(),
})

export type GetScheduledBroadcastResponseData = z.infer<
  typeof GetScheduledBroadcastResponseDataSchema
>

export const GetScheduledBroadcastResponseSchema = z.object({
  data: GetScheduledBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetScheduledBroadcastResponse = z.infer<typeof GetScheduledBroadcastResponseSchema>

export const ScheduledCallInviteesSchema = z
  .array(
    z
      .object({
        id: z.string().meta({ description: 'X user id of the invitee.' }),
        response: z
          .string()
          .meta({ description: 'accepted, declined, tentative, or none for no answer yet.' }),
      })
      .meta({ description: 'Someone invited to a scheduled call, other than the organizer.' }),
  )
  .meta({ description: 'Everyone invited, except the organizer. Not set for linked calendars.' })

export type ScheduledCallInvitees = z.infer<typeof ScheduledCallInviteesSchema>

export const ScheduledCallSchema = z.object({
  calendar: z
    .string()
    .meta({
      description:
        'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
    })
    .exactOptional(),
  call_id: z
    .string()
    .meta({ description: 'The X call people join; also its join secret.' })
    .exactOptional(),
  description: z.string().meta({ description: 'What the call is about.' }).exactOptional(),
  end_time: z.string().meta({ description: 'End of this occurrence (RFC 3339).' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
    })
    .exactOptional(),
  invitees: ScheduledCallInviteesSchema.exactOptional(),
  join_url: z
    .string()
    .meta({ description: 'Link people open to join the call on X.' })
    .exactOptional(),
  occurrence_start_time: z
    .string()
    .meta({
      description:
        "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
    })
    .exactOptional(),
  organizer_id: z
    .string()
    .meta({ description: "X user id of the call's organizer." })
    .exactOptional(),
  recurrence: z
    .string()
    .meta({ description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.' })
    .exactOptional(),
  start_time: z
    .string()
    .meta({ description: 'Start of this occurrence (RFC 3339).' })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'scheduled, or cancelled for a cancelled occurrence.' })
    .exactOptional(),
  time_zone: z
    .string()
    .meta({ description: 'IANA time zone the recurrence follows.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the call.' }).exactOptional(),
})

export type ScheduledCall = z.infer<typeof ScheduledCallSchema>

export const GetScheduledCallResponseSchema = z.object({
  data: ScheduledCallSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetScheduledCallResponse = z.infer<typeof GetScheduledCallResponseSchema>

export const GetSourceResponseDataSchema = z.object({
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    })
    .exactOptional(),
  rtmp_url: z.string().meta({ description: 'Ingest URL.' }).exactOptional(),
  rtmps_url: z
    .string()
    .meta({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    })
    .exactOptional(),
})

export type GetSourceResponseData = z.infer<typeof GetSourceResponseDataSchema>

export const GetSourceResponseSchema = z.object({
  data: GetSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetSourceResponse = z.infer<typeof GetSourceResponseSchema>

export const GetSourceStreamKeyResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Source id.' }),
  stream_key: z
    .string()
    .meta({ description: 'Stream key. A credential: anyone with it can stream to the source.' }),
})

export type GetSourceStreamKeyResponseData = z.infer<typeof GetSourceStreamKeyResponseDataSchema>

export const GetSourceStreamKeyResponseSchema = z.object({
  data: GetSourceStreamKeyResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetSourceStreamKeyResponse = z.infer<typeof GetSourceStreamKeyResponseSchema>

export const GetSpacesBuyersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetSpacesBuyersResponse = z.infer<typeof GetSpacesBuyersResponseSchema>

export const SpaceHostIdsSchema = z
  .array(z.string())
  .meta({ description: 'A list of unique identifiers of the Users who host this Space.' })

export type SpaceHostIds = z.infer<typeof SpaceHostIdsSchema>

export const SpaceInvitedUserIdsSchema = z
  .array(z.string())
  .meta({ description: 'A list of unique identifiers of the Users invited to this Space.' })

export type SpaceInvitedUserIds = z.infer<typeof SpaceInvitedUserIdsSchema>

export const SpaceSpeakerIdsSchema = z
  .array(z.string())
  .meta({
    description: 'A list of unique identifiers of the Users who are speakers in this Space.',
  })

export type SpaceSpeakerIds = z.infer<typeof SpaceSpeakerIdsSchema>

export const SpaceTopicIdsSchema = z
  .array(z.string())
  .meta({ description: 'A list of unique identifiers of the Topics associated with this Space.' })

export type SpaceTopicIds = z.infer<typeof SpaceTopicIdsSchema>

export const SpaceSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  creator_id: z.string().exactOptional(),
  ended_at: z.iso.datetime({ offset: true }).exactOptional(),
  host_ids: SpaceHostIdsSchema.exactOptional(),
  id: z.string().exactOptional(),
  invited_user_ids: SpaceInvitedUserIdsSchema.exactOptional(),
  is_ticketed: z.boolean().exactOptional(),
  lang: z.string().exactOptional(),
  participant_count: z.int().exactOptional(),
  scheduled_start: z.iso.datetime({ offset: true }).exactOptional(),
  speaker_ids: SpaceSpeakerIdsSchema.exactOptional(),
  started_at: z.iso.datetime({ offset: true }).exactOptional(),
  state: z.string().exactOptional(),
  subscriber_count: z.int().exactOptional(),
  title: z.string().exactOptional(),
  topic_ids: SpaceTopicIdsSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Space = z.infer<typeof SpaceSchema>

export const GetSpacesByCreatorIdsResponseSchema = z.object({
  data: z.array(SpaceSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetSpacesByCreatorIdsResponse = z.infer<typeof GetSpacesByCreatorIdsResponseSchema>

export const GetSpacesByIdResponseSchema = z.object({
  data: SpaceSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetSpacesByIdResponse = z.infer<typeof GetSpacesByIdResponseSchema>

export const GetSpacesByIdsResponseSchema = z.object({
  data: z.array(SpaceSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetSpacesByIdsResponse = z.infer<typeof GetSpacesByIdsResponseSchema>

export const GetSpacesPostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetSpacesPostsResponse = z.infer<typeof GetSpacesPostsResponseSchema>

export const TrendSchema = z.object({
  trend_name: z.string().exactOptional(),
  tweet_count: z.int().exactOptional(),
})

export type Trend = z.infer<typeof TrendSchema>

export const GetTrendsByWoeidResponseSchema = z.object({
  data: z.array(TrendSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z.object({ location: z.object({}).exactOptional() }).exactOptional(),
})

export type GetTrendsByWoeidResponse = z.infer<typeof GetTrendsByWoeidResponseSchema>

export const TrendLocationSchema = z.object({
  country: z
    .string()
    .meta({
      description:
        'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
    })
    .exactOptional(),
  country_code: z
    .string()
    .meta({
      description:
        "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
    })
    .exactOptional(),
  name: z.string().meta({ description: "The location's name." }).exactOptional(),
  parent_id: z
    .int()
    .meta({
      description:
        "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
    })
    .exactOptional(),
  place_type: z
    .string()
    .meta({
      description:
        'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
    })
    .exactOptional(),
  woeid: z
    .int()
    .meta({ description: "The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`." })
    .exactOptional(),
})

export type TrendLocation = z.infer<typeof TrendLocationSchema>

export const GetTrendsLocationsResponseSchema = z.object({
  data: z.array(TrendLocationSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetTrendsLocationsResponse = z.infer<typeof GetTrendsLocationsResponseSchema>

export const PersonalizedTrendSchema = z.object({
  category: z.string().exactOptional(),
  post_count: z.string().exactOptional(),
  trend_name: z.string().exactOptional(),
  trending_since: z.string().exactOptional(),
})

export type PersonalizedTrend = z.infer<typeof PersonalizedTrendSchema>

export const GetTrendsPersonalizedTrendsResponseSchema = z.object({
  data: z.array(PersonalizedTrendSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetTrendsPersonalizedTrendsResponse = z.infer<
  typeof GetTrendsPersonalizedTrendsResponseSchema
>

export const GetUsageCreditsResponseDataFreeGrantsSchema = z.strictObject({
  amount: z.number().meta({ description: 'USD remaining in this free grant.' }),
  expires_at: z
    .string()
    .meta({
      description:
        'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
    })
    .exactOptional(),
})

export type GetUsageCreditsResponseDataFreeGrants = z.infer<
  typeof GetUsageCreditsResponseDataFreeGrantsSchema
>

export const GetUsageCreditsResponseDataSchema = z.object({
  free_balance: z.number().meta({ description: 'USD remaining across unexpired free grants.' }),
  free_grants: z
    .array(GetUsageCreditsResponseDataFreeGrantsSchema)
    .meta({ description: 'Unexpired free grants, soonest expiry first.' }),
  prepaid_balance: z
    .number()
    .meta({
      description:
        'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
    }),
  total_balance: z
    .number()
    .meta({
      description:
        'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
    }),
})

export type GetUsageCreditsResponseData = z.infer<typeof GetUsageCreditsResponseDataSchema>

export const GetUsageCreditsResponseSchema = z.object({
  data: GetUsageCreditsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsageCreditsResponse = z.infer<typeof GetUsageCreditsResponseSchema>

export const UsageDailyClientAppUsageSchema = z
  .array(
    z
      .object({
        client_app_id: z
          .string()
          .nullable()
          .meta({ description: 'Unique identifier of the client app.' })
          .exactOptional(),
        usage: z
          .array(
            z
              .object({
                date: z
                  .string()
                  .meta({ description: 'The day of the usage entry, as an ISO 8601 date-time.' }),
                usage: z
                  .string()
                  .nullable()
                  .meta({ description: 'Number of Posts used on this day.' })
                  .exactOptional(),
              })
              .meta({ description: "A single day's usage entry." }),
          )
          .meta({ description: 'Daily usage entries for this client app.' })
          .exactOptional(),
        usage_result_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of daily usage entries returned for this client app.' }),
      })
      .meta({ description: 'Per-client-app daily Post usage entry.' }),
  )
  .meta({ description: "Per-client-app daily Post usage for the caller's project." })

export type UsageDailyClientAppUsage = z.infer<typeof UsageDailyClientAppUsageSchema>

export const UsageDailyProjectUsageSchema = z
  .object({
    project_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier of the project.' })
      .exactOptional(),
    usage: z
      .array(
        z
          .object({
            date: z
              .string()
              .meta({ description: 'The day of the usage entry, as an ISO 8601 date-time.' }),
            usage: z
              .string()
              .nullable()
              .meta({ description: 'Number of Posts used on this day.' })
              .exactOptional(),
          })
          .meta({ description: "A single day's usage entry." }),
      )
      .nullable()
      .meta({ description: 'Daily usage entries for the project.' })
      .exactOptional(),
  })
  .meta({ description: "Project-level daily Post usage for the caller's project." })

export type UsageDailyProjectUsage = z.infer<typeof UsageDailyProjectUsageSchema>

export const UsageSchema = z.object({
  cap_reset_day: z.int().exactOptional(),
  daily_client_app_usage: UsageDailyClientAppUsageSchema.exactOptional(),
  daily_project_usage: UsageDailyProjectUsageSchema.exactOptional(),
  project_cap: z.string().exactOptional(),
  project_id: z.string().exactOptional(),
  project_usage: z.string().exactOptional(),
})

export type Usage = z.infer<typeof UsageSchema>

export const GetUsageResponseSchema = z.object({
  data: UsageSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsageResponse = z.infer<typeof GetUsageResponseSchema>

export const GetUserBroadcastResponseDataBroadcastSchema = z.strictObject({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether a replay is available.' })
    .exactOptional(),
  broadcast_id: z.string().meta({ description: 'Broadcast id.' }).exactOptional(),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  end_ms: z
    .string()
    .meta({ description: 'End time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  height: z.int().meta({ description: 'Video height in pixels.' }).exactOptional(),
  id: z.string().meta({ description: 'Broadcast id; equal to `broadcast_id`.' }),
  image_url: z.string().meta({ description: 'Thumbnail URL.' }).exactOptional(),
  image_url_medium: z.string().meta({ description: 'Medium thumbnail URL.' }).exactOptional(),
  image_url_small: z.string().meta({ description: 'Small thumbnail URL.' }).exactOptional(),
  is_high_latency: z
    .boolean()
    .meta({ description: 'Whether the broadcast is high latency.' })
    .exactOptional(),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  media_id: z.string().meta({ description: 'Numeric media id from `media_key`.' }).exactOptional(),
  media_key: z
    .string()
    .meta({ description: "Media key of the broadcast's video." })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  total_watched: z
    .string()
    .meta({ description: 'Total viewers (decimal string).' })
    .exactOptional(),
  total_watching: z
    .string()
    .meta({ description: 'Current viewers (decimal string).' })
    .exactOptional(),
  tweet_id: z
    .string()
    .meta({ description: 'Id of the Post announcing the broadcast.' })
    .exactOptional(),
  twitter_user_id: z.string().meta({ description: "Owner's user id." }).exactOptional(),
  updated_at_ms: z
    .string()
    .meta({ description: 'Last update time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  width: z.int().meta({ description: 'Video width in pixels.' }).exactOptional(),
})

export type GetUserBroadcastResponseDataBroadcast = z.infer<
  typeof GetUserBroadcastResponseDataBroadcastSchema
>

export const GetUserBroadcastResponseDataSchema = z.object({
  broadcast: GetUserBroadcastResponseDataBroadcastSchema,
})

export type GetUserBroadcastResponseData = z.infer<typeof GetUserBroadcastResponseDataSchema>

export const GetUserBroadcastResponseSchema = z.object({
  data: GetUserBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUserBroadcastResponse = z.infer<typeof GetUserBroadcastResponseSchema>

export const GetUserSourceResponseDataSourceCreationOriginSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type GetUserSourceResponseDataSourceCreationOrigin = z.infer<
  typeof GetUserSourceResponseDataSourceCreationOriginSchema
>

export const GetUserSourceResponseDataSourceVideoServiceSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type GetUserSourceResponseDataSourceVideoService = z.infer<
  typeof GetUserSourceResponseDataSourceVideoServiceSchema
>

export const GetUserSourceResponseDataSourceSchema = z.strictObject({
  creation_origin: GetUserSourceResponseDataSourceCreationOriginSchema.meta({
    description:
      'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  }).exactOptional(),
  creation_time: z
    .int()
    .meta({ description: 'Creation time, ms since Unix epoch.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Source id; also the RTMP stream key.' }),
  is360: z
    .boolean()
    .meta({ description: 'Whether the source streams 360° video.' })
    .exactOptional(),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  owner_id: z
    .int()
    .meta({
      description: "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
    })
    .exactOptional(),
  rtmp_region: z
    .string()
    .meta({
      description:
        'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
    })
    .exactOptional(),
  rtmp_stream_key: z.string().meta({ description: 'Stream key; equal to `id`.' }).exactOptional(),
  rtmp_url: z.string().meta({ description: 'RTMP ingest URL.' }).exactOptional(),
  rtmps_url: z.string().meta({ description: 'RTMPS ingest URL (port 443).' }).exactOptional(),
  video_service: GetUserSourceResponseDataSourceVideoServiceSchema.meta({
    description:
      'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  }).exactOptional(),
})

export type GetUserSourceResponseDataSource = z.infer<typeof GetUserSourceResponseDataSourceSchema>

export const GetUserSourceResponseDataSchema = z.object({
  source: GetUserSourceResponseDataSourceSchema,
})

export type GetUserSourceResponseData = z.infer<typeof GetUserSourceResponseDataSchema>

export const GetUserSourceResponseSchema = z.object({
  data: GetUserSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUserSourceResponse = z.infer<typeof GetUserSourceResponseSchema>

export const GetUsersAffiliatesResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersAffiliatesResponse = z.infer<typeof GetUsersAffiliatesResponseSchema>

export const GetUsersBlockingResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersBlockingResponse = z.infer<typeof GetUsersBlockingResponseSchema>

export const GetUsersBookmarkFoldersResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the bookmark folder.' }),
  name: z.string().meta({ description: 'Display name of the bookmark folder.' }),
})

export type GetUsersBookmarkFoldersResponseData = z.infer<
  typeof GetUsersBookmarkFoldersResponseDataSchema
>

export const GetUsersBookmarkFoldersResponseSchema = z.object({
  data: z.array(GetUsersBookmarkFoldersResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsersBookmarkFoldersResponse = z.infer<typeof GetUsersBookmarkFoldersResponseSchema>

export const GetUsersBookmarksByFolderIdResponseSchema = z.object({
  data: z
    .array(z.object({ id: PostIdSchema }))
    .meta({ description: 'The Posts in this bookmark folder, by ID.' })
    .exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsersBookmarksByFolderIdResponse = z.infer<
  typeof GetUsersBookmarksByFolderIdResponseSchema
>

export const GetUsersBookmarksResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersBookmarksResponse = z.infer<typeof GetUsersBookmarksResponseSchema>

export const GetUsersByIdResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetUsersByIdResponse = z.infer<typeof GetUsersByIdResponseSchema>

export const GetUsersByIdsResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetUsersByIdsResponse = z.infer<typeof GetUsersByIdsResponseSchema>

export const GetUsersByUsernameResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetUsersByUsernameResponse = z.infer<typeof GetUsersByUsernameResponseSchema>

export const GetUsersByUsernamesResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetUsersByUsernamesResponse = z.infer<typeof GetUsersByUsernamesResponseSchema>

export const GetUsersFollowedListsResponseSchema = z.object({
  data: z.array(ListSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersFollowedListsResponse = z.infer<typeof GetUsersFollowedListsResponseSchema>

export const GetUsersFollowersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersFollowersResponse = z.infer<typeof GetUsersFollowersResponseSchema>

export const GetUsersFollowingResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersFollowingResponse = z.infer<typeof GetUsersFollowingResponseSchema>

export const GetUsersLikedPostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersLikedPostsResponse = z.infer<typeof GetUsersLikedPostsResponseSchema>

export const GetUsersListMembershipsResponseSchema = z.object({
  data: z.array(ListSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersListMembershipsResponse = z.infer<typeof GetUsersListMembershipsResponseSchema>

export const GetUsersMeFollowersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersMeFollowersResponse = z.infer<typeof GetUsersMeFollowersResponseSchema>

export const GetUsersMeFollowingResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersMeFollowingResponse = z.infer<typeof GetUsersMeFollowingResponseSchema>

export const GetUsersMeResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type GetUsersMeResponse = z.infer<typeof GetUsersMeResponseSchema>

export const GetUsersMentionsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: z
        .string()
        .meta({ description: 'Most recent ID in the data array.' })
        .exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      oldest_id: z.string().meta({ description: 'Oldest ID in the data array.' }).exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersMentionsResponse = z.infer<typeof GetUsersMentionsResponseSchema>

export const GetUsersMutingResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersMutingResponse = z.infer<typeof GetUsersMutingResponseSchema>

export const GetUsersOwnedListsResponseSchema = z.object({
  data: z.array(ListSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersOwnedListsResponse = z.infer<typeof GetUsersOwnedListsResponseSchema>

export const GetUsersPinnedListsResponseSchema = z.object({
  data: z.array(ListSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersPinnedListsResponse = z.infer<typeof GetUsersPinnedListsResponseSchema>

export const GetUsersPostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: z
        .string()
        .meta({ description: 'Most recent ID in the data array.' })
        .exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      oldest_id: z.string().meta({ description: 'Oldest ID in the data array.' }).exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersPostsResponse = z.infer<typeof GetUsersPostsResponseSchema>

export const PublicKeySchema = z.object({
  identity_public_key_signature: z.string().exactOptional(),
  juicebox_config: z.object({}).exactOptional(),
  public_key: z.string().exactOptional(),
  public_key_version: z.string().exactOptional(),
  signing_public_key: z.string().exactOptional(),
  user_id: z
    .string()
    .meta({
      description:
        'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
    })
    .exactOptional(),
})

export type PublicKey = z.infer<typeof PublicKeySchema>

export const GetUsersPublicKeyResponseSchema = z.object({
  data: z.array(PublicKeySchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsersPublicKeyResponse = z.infer<typeof GetUsersPublicKeyResponseSchema>

export const GetUsersPublicKeysResponseSchema = z.object({
  data: z.array(PublicKeySchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetUsersPublicKeysResponse = z.infer<typeof GetUsersPublicKeysResponseSchema>

export const GetUsersRepostsOfMeResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersRepostsOfMeResponse = z.infer<typeof GetUsersRepostsOfMeResponseSchema>

export const GetUsersTimelineResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: z
        .string()
        .meta({ description: 'Most recent ID in the data array.' })
        .exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      oldest_id: z.string().meta({ description: 'Oldest ID in the data array.' }).exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetUsersTimelineResponse = z.infer<typeof GetUsersTimelineResponseSchema>

export const WebhookConfigSchema = z.object({
  created_at: z.string().exactOptional(),
  id: z.string().exactOptional(),
  url: z.string().exactOptional(),
  valid: z.boolean().exactOptional(),
})

export type WebhookConfig = z.infer<typeof WebhookConfigSchema>

export const GetWebhooksResponseSchema = z.object({
  data: z.array(WebhookConfigSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type GetWebhooksResponse = z.infer<typeof GetWebhooksResponseSchema>

export const GetWebhooksStreamLinksResponseDataSchema = z.object({
  application_id: z.string().meta({ description: 'The application ID' }).exactOptional(),
  business_user_id: z.string().meta({ description: 'The user ID' }).exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The datetime the webhook was linked to the stream' })
    .exactOptional(),
  fields: z
    .array(z.string())
    .meta({ description: 'Requested fields to be rendered' })
    .exactOptional(),
  instance_id: z
    .string()
    .meta({ description: 'The stream ID associated with the FilteredStream instance' })
    .exactOptional(),
  webhook_id: z
    .string()
    .meta({ description: 'The unique identifier for the webhook' })
    .exactOptional(),
})

export type GetWebhooksStreamLinksResponseData = z.infer<
  typeof GetWebhooksStreamLinksResponseDataSchema
>

export const GetWebhooksStreamLinksResponseSchema = z.object({
  data: z.array(GetWebhooksStreamLinksResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GetWebhooksStreamLinksResponse = z.infer<typeof GetWebhooksStreamLinksResponseSchema>

export const GoLiveScheduledBroadcastResponseDataSchema = z.object({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether replay is enabled.' })
    .exactOptional(),
  broadcast_id: z
    .string()
    .meta({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' })
    .exactOptional(),
  chat_option: z
    .string()
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Optional description.' }).exactOptional(),
  locale: z.string().meta({ description: 'Optional locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    })
    .exactOptional(),
  recurring_schedule_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .meta({ description: 'Numeric scheduler id. Required in the update request body.' })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    })
    .exactOptional(),
  telecast_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .meta({ description: 'Optional pre-live slate media id.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Broadcast title / status text.' }).exactOptional(),
})

export type GoLiveScheduledBroadcastResponseData = z.infer<
  typeof GoLiveScheduledBroadcastResponseDataSchema
>

export const GoLiveScheduledBroadcastResponseSchema = z.object({
  data: GoLiveScheduledBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type GoLiveScheduledBroadcastResponse = z.infer<
  typeof GoLiveScheduledBroadcastResponseSchema
>

export const HidePostsReplyRequestSchema = z.strictObject({
  hidden: z.boolean().meta({ description: 'Whether the reply should be hidden.' }),
})

export type HidePostsReplyRequest = z.infer<typeof HidePostsReplyRequestSchema>

export const HidePostsReplyResponseDataSchema = z.object({
  hidden: z.boolean().meta({ description: 'Whether the reply is hidden.' }).exactOptional(),
})

export type HidePostsReplyResponseData = z.infer<typeof HidePostsReplyResponseDataSchema>

export const HidePostsReplyResponseSchema = z.object({
  data: HidePostsReplyResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type HidePostsReplyResponse = z.infer<typeof HidePostsReplyResponseSchema>

export const InitializeChatGroupResponseDataSchema = z.object({
  conversation_id: z.string().meta({ description: 'Unique ID for the new group conversation.' }),
})

export type InitializeChatGroupResponseData = z.infer<typeof InitializeChatGroupResponseDataSchema>

export const InitializeChatGroupResponseSchema = z.object({
  data: InitializeChatGroupResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type InitializeChatGroupResponse = z.infer<typeof InitializeChatGroupResponseSchema>

export const InitializeMediaUploadRequestSchema = z.strictObject({
  additional_owners: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .meta({ description: 'User ids granted access to the uploaded media.' })
    .exactOptional(),
  media_category: z
    .enum([
      'amplify_video',
      'tweet_gif',
      'tweet_image',
      'tweet_video',
      'dm_gif',
      'dm_image',
      'dm_video',
      'subtitles',
    ])
    .meta({ description: 'The media category of the upload.' })
    .exactOptional(),
  media_type: z
    .enum([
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
    ])
    .meta({ description: 'The type of media.' })
    .exactOptional(),
  shared: z.boolean().meta({ description: 'Whether this media is shared or not.' }).exactOptional(),
  total_bytes: z
    .int()
    .min(0)
    .max(17179869184)
    .meta({ description: 'The total size of the media upload in bytes.' })
    .exactOptional(),
})

export type InitializeMediaUploadRequest = z.infer<typeof InitializeMediaUploadRequestSchema>

export const InitializeMediaUploadResponseDataSchema = z.object({
  expires_after_secs: z
    .int()
    .meta({ description: 'Seconds until the upload session expires.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the upload session.' }),
  media_key: z
    .string()
    .meta({ description: 'The media key for the uploaded media.' })
    .exactOptional(),
})

export type InitializeMediaUploadResponseData = z.infer<
  typeof InitializeMediaUploadResponseDataSchema
>

export const InitializeMediaUploadResponseSchema = z.object({
  data: InitializeMediaUploadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type InitializeMediaUploadResponse = z.infer<typeof InitializeMediaUploadResponseSchema>

export const JoinCallMediaAudioSchema = z.strictObject({
  encoding: z
    .literal('pcm16')
    .meta({ description: 'Audio encoding on the media WebSocket (PCM16 little-endian mono).' })
    .exactOptional(),
  sample_rate: z
    .int()
    .meta({ description: '8000, 16000, 24000 (default) or 48000.' })
    .exactOptional(),
})

export type JoinCallMediaAudio = z.infer<typeof JoinCallMediaAudioSchema>

export const JoinCallMediaSchema = z.strictObject({
  audio: JoinCallMediaAudioSchema.meta({
    description: 'The audio format your agent sends and receives.',
  }).exactOptional(),
  type: z
    .literal('websocket')
    .meta({ description: 'websocket (default): your agent over the media WebSocket.' })
    .exactOptional(),
})

export type JoinCallMedia = z.infer<typeof JoinCallMediaSchema>

export const JoinCallRequestSchema = z.strictObject({
  media: JoinCallMediaSchema.meta({ description: 'The media session to start.' }).exactOptional(),
})

export type JoinCallRequest = z.infer<typeof JoinCallRequestSchema>

export const JoinCallResponseDataCallSchema = z.strictObject({
  conversation_id: z
    .string()
    .meta({ description: 'XChat conversation the call belongs to, if any.' })
    .exactOptional(),
  created_at: z.string().meta({ description: 'Creation time (RFC 3339).' }).exactOptional(),
  host_id: z.string().meta({ description: "X user id of the call's host." }).exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the call; also its join secret.' }),
  join_policy: z
    .string()
    .meta({
      description:
        "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
    })
    .exactOptional(),
  join_url: z
    .string()
    .meta({ description: 'Link people open to join the call on X.' })
    .exactOptional(),
  participant_count: z.int().meta({ description: 'People in the call right now.' }).exactOptional(),
  title: z.string().meta({ description: 'Title of the call.' }).exactOptional(),
  viewer_may_join: z
    .boolean()
    .meta({ description: 'Whether the authenticated user may join without asking the host.' })
    .exactOptional(),
})

export type JoinCallResponseDataCall = z.infer<typeof JoinCallResponseDataCallSchema>

export const JoinCallResponseDataSchema = z.strictObject({
  admission: z
    .string()
    .meta({ description: 'immediate, or requires_approval when the host must admit the session.' })
    .exactOptional(),
  call: JoinCallResponseDataCallSchema.meta({ description: 'The call.' }).exactOptional(),
  expires_at: z
    .string()
    .meta({ description: 'When media_token expires (RFC 3339).' })
    .exactOptional(),
  media_token: z
    .string()
    .meta({ description: 'Bearer token for media_url; single use, short-lived.' })
    .exactOptional(),
  media_type: z.string().meta({ description: 'websocket.' }).exactOptional(),
  media_url: z.string().meta({ description: 'Where to open the media WebSocket.' }).exactOptional(),
  session_id: z.string().meta({ description: 'Media session id.' }),
})

export type JoinCallResponseData = z.infer<typeof JoinCallResponseDataSchema>

export const JoinCallResponseSchema = z.object({
  data: JoinCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type JoinCallResponse = z.infer<typeof JoinCallResponseSchema>

export const LeaveCallResponseDataSchema = z.strictObject({
  left: z.boolean().meta({ description: 'Whether the user left the call.' }).exactOptional(),
})

export type LeaveCallResponseData = z.infer<typeof LeaveCallResponseDataSchema>

export const LeaveCallResponseSchema = z.object({
  data: LeaveCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type LeaveCallResponse = z.infer<typeof LeaveCallResponseSchema>

export const UnlikeComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  favorite: z.object({ id: PostIdSchema, user_id: UserIdSchema }),
})

export type UnlikeComplianceSchema = z.infer<typeof UnlikeComplianceSchemaSchema>

export const LikeComplianceSchemaSchema = z.object({ delete: UnlikeComplianceSchemaSchema })

export type LikeComplianceSchema = z.infer<typeof LikeComplianceSchemaSchema>

export const LikePostRequestSchema = z.strictObject({ tweet_id: z.string().regex(/^[0-9]{1,19}$/) })

export type LikePostRequest = z.infer<typeof LikePostRequestSchema>

export const LikePostResponseDataSchema = z.object({
  liked: z.boolean().meta({ description: 'Whether the User likes the Post.' }),
})

export type LikePostResponseData = z.infer<typeof LikePostResponseDataSchema>

export const LikePostResponseSchema = z.object({
  data: LikePostResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type LikePostResponse = z.infer<typeof LikePostResponseSchema>

export const ListBroadcastsResponseSchema = z.object({
  data: z.array(BroadcastSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ListBroadcastsResponse = z.infer<typeof ListBroadcastsResponseSchema>

export const ListIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a List', examples: ['1146654567674912769'] })

export type ListId = z.infer<typeof ListIdSchema>

export const ListLiveCategoriesResponseDataSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
    }),
  name: z.string().meta({ description: 'Display name, e.g. `Gaming`. Can change.' }),
})

export type ListLiveCategoriesResponseData = z.infer<typeof ListLiveCategoriesResponseDataSchema>

export const ListLiveCategoriesResponseSchema = z.object({
  data: z.array(ListLiveCategoriesResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ListLiveCategoriesResponse = z.infer<typeof ListLiveCategoriesResponseSchema>

export const ListScheduledBroadcastsResponseDataSchema = z.object({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether replay is enabled.' })
    .exactOptional(),
  broadcast_id: z
    .string()
    .meta({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' })
    .exactOptional(),
  chat_option: z
    .string()
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Optional description.' }).exactOptional(),
  locale: z.string().meta({ description: 'Optional locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    })
    .exactOptional(),
  recurring_schedule_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .meta({ description: 'Numeric scheduler id. Required in the update request body.' })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    })
    .exactOptional(),
  telecast_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .meta({ description: 'Optional pre-live slate media id.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Broadcast title / status text.' }).exactOptional(),
})

export type ListScheduledBroadcastsResponseData = z.infer<
  typeof ListScheduledBroadcastsResponseDataSchema
>

export const ListScheduledBroadcastsResponseSchema = z.object({
  data: z.array(ListScheduledBroadcastsResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ListScheduledBroadcastsResponse = z.infer<typeof ListScheduledBroadcastsResponseSchema>

export const ListScheduledCallsResponseSchema = z.object({
  data: z.array(ScheduledCallSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ListScheduledCallsResponse = z.infer<typeof ListScheduledCallsResponseSchema>

export const ListSourcesResponseDataSchema = z.object({
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    })
    .exactOptional(),
  rtmp_url: z.string().meta({ description: 'Ingest URL.' }).exactOptional(),
  rtmps_url: z
    .string()
    .meta({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    })
    .exactOptional(),
})

export type ListSourcesResponseData = z.infer<typeof ListSourcesResponseDataSchema>

export const ListSourcesResponseSchema = z.object({
  data: z.array(ListSourcesResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ListSourcesResponse = z.infer<typeof ListSourcesResponseSchema>

export const ListUserBroadcastsResponseDataBroadcastsSchema = z.strictObject({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether a replay is available.' })
    .exactOptional(),
  broadcast_id: z.string().meta({ description: 'Broadcast id.' }).exactOptional(),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  end_ms: z
    .string()
    .meta({ description: 'End time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  height: z.int().meta({ description: 'Video height in pixels.' }).exactOptional(),
  id: z.string().meta({ description: 'Broadcast id; equal to `broadcast_id`.' }),
  image_url: z.string().meta({ description: 'Thumbnail URL.' }).exactOptional(),
  image_url_medium: z.string().meta({ description: 'Medium thumbnail URL.' }).exactOptional(),
  image_url_small: z.string().meta({ description: 'Small thumbnail URL.' }).exactOptional(),
  is_high_latency: z
    .boolean()
    .meta({ description: 'Whether the broadcast is high latency.' })
    .exactOptional(),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  media_id: z.string().meta({ description: 'Numeric media id from `media_key`.' }).exactOptional(),
  media_key: z
    .string()
    .meta({ description: "Media key of the broadcast's video." })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  total_watched: z
    .string()
    .meta({ description: 'Total viewers (decimal string).' })
    .exactOptional(),
  total_watching: z
    .string()
    .meta({ description: 'Current viewers (decimal string).' })
    .exactOptional(),
  tweet_id: z
    .string()
    .meta({ description: 'Id of the Post announcing the broadcast.' })
    .exactOptional(),
  twitter_user_id: z.string().meta({ description: "Owner's user id." }).exactOptional(),
  updated_at_ms: z
    .string()
    .meta({ description: 'Last update time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  width: z.int().meta({ description: 'Video width in pixels.' }).exactOptional(),
})

export type ListUserBroadcastsResponseDataBroadcasts = z.infer<
  typeof ListUserBroadcastsResponseDataBroadcastsSchema
>

export const ListUserBroadcastsResponseDataNextTokenSchema = z.strictObject({
  offset: z.string().meta({ description: 'Pass as `pagination_token` to read the next page.' }),
})

export type ListUserBroadcastsResponseDataNextToken = z.infer<
  typeof ListUserBroadcastsResponseDataNextTokenSchema
>

export const ListUserBroadcastsResponseDataSchema = z.object({
  broadcasts: z.array(ListUserBroadcastsResponseDataBroadcastsSchema),
  next_token: ListUserBroadcastsResponseDataNextTokenSchema.exactOptional(),
})

export type ListUserBroadcastsResponseData = z.infer<typeof ListUserBroadcastsResponseDataSchema>

export const ListUserBroadcastsResponseSchema = z.object({
  data: ListUserBroadcastsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ListUserBroadcastsResponse = z.infer<typeof ListUserBroadcastsResponseSchema>

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type ListUserSourcesResponseDataSourcesCreationOrigin = z.infer<
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema
>

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type ListUserSourcesResponseDataSourcesVideoService = z.infer<
  typeof ListUserSourcesResponseDataSourcesVideoServiceSchema
>

export const ListUserSourcesResponseDataSourcesSchema = z.strictObject({
  creation_origin: ListUserSourcesResponseDataSourcesCreationOriginSchema.meta({
    description:
      'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  }).exactOptional(),
  creation_time: z
    .int()
    .meta({ description: 'Creation time, ms since Unix epoch.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Source id; also the RTMP stream key.' }),
  is360: z
    .boolean()
    .meta({ description: 'Whether the source streams 360° video.' })
    .exactOptional(),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  owner_id: z
    .int()
    .meta({
      description: "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
    })
    .exactOptional(),
  rtmp_region: z
    .string()
    .meta({
      description:
        'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
    })
    .exactOptional(),
  rtmp_stream_key: z.string().meta({ description: 'Stream key; equal to `id`.' }).exactOptional(),
  rtmp_url: z.string().meta({ description: 'RTMP ingest URL.' }).exactOptional(),
  rtmps_url: z.string().meta({ description: 'RTMPS ingest URL (port 443).' }).exactOptional(),
  video_service: ListUserSourcesResponseDataSourcesVideoServiceSchema.meta({
    description:
      'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  }).exactOptional(),
})

export type ListUserSourcesResponseDataSources = z.infer<
  typeof ListUserSourcesResponseDataSourcesSchema
>

export const ListUserSourcesResponseDataSchema = z.object({
  sources: z.array(ListUserSourcesResponseDataSourcesSchema),
})

export type ListUserSourcesResponseData = z.infer<typeof ListUserSourcesResponseDataSchema>

export const ListUserSourcesResponseSchema = z.object({
  data: ListUserSourcesResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ListUserSourcesResponse = z.infer<typeof ListUserSourcesResponseSchema>

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type MarkChatConversationReadActionSignaturesMessageEventSignature = z.infer<
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureSchema
>

export const MarkChatConversationReadActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: MarkChatConversationReadActionSignaturesMessageEventSignatureSchema.meta(
    { description: 'Message event signature supplied with an action signature.' },
  ),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type MarkChatConversationReadActionSignatures = z.infer<
  typeof MarkChatConversationReadActionSignaturesSchema
>

export const MarkChatConversationReadRequestSchema = z.object({
  action_signatures: z
    .array(MarkChatConversationReadActionSignaturesSchema)
    .meta({
      description:
        'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
    })
    .exactOptional(),
})

export type MarkChatConversationReadRequest = z.infer<typeof MarkChatConversationReadRequestSchema>

export const MarkChatConversationReadResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Whether the conversation was marked read.' }),
})

export type MarkChatConversationReadResponseData = z.infer<
  typeof MarkChatConversationReadResponseDataSchema
>

export const MarkChatConversationReadResponseSchema = z.object({
  data: MarkChatConversationReadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MarkChatConversationReadResponse = z.infer<
  typeof MarkChatConversationReadResponseSchema
>

export const MarkChatConversationUnreadResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Whether the conversation was marked unread.' }),
})

export type MarkChatConversationUnreadResponseData = z.infer<
  typeof MarkChatConversationUnreadResponseDataSchema
>

export const MarkChatConversationUnreadResponseSchema = z.object({
  data: MarkChatConversationUnreadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MarkChatConversationUnreadResponse = z.infer<
  typeof MarkChatConversationUnreadResponseSchema
>

export const MediaIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a Media' })

export type MediaId = z.infer<typeof MediaIdSchema>

export const MediaUploadRequestSchema = z.strictObject({
  additional_owners: z
    .string()
    .meta({ description: 'Comma-separated list of user IDs who can use this media.' })
    .exactOptional(),
  media: z
    .union([z.file(), z.string()])
    .meta({
      description:
        'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
  media_category: z
    .enum([
      'tweet_image',
      'tweet_video',
      'tweet_gif',
      'dm_image',
      'dm_video',
      'dm_gif',
      'subtitles',
    ])
    .meta({ description: 'The category of the media being uploaded.' }),
})

export type MediaUploadRequest = z.infer<typeof MediaUploadRequestSchema>

export const MediaUploadResponseDataImageSchema = z.strictObject({
  h: z.int().meta({ description: 'Height in pixels.' }).exactOptional(),
  image_type: z.string().meta({ description: 'MIME type of the uploaded image.' }).exactOptional(),
  w: z.int().meta({ description: 'Width in pixels.' }).exactOptional(),
})

export type MediaUploadResponseDataImage = z.infer<typeof MediaUploadResponseDataImageSchema>

export const MediaUploadResponseDataProcessingInfoSchema = z.strictObject({
  check_after_secs: z
    .int()
    .meta({ description: 'Seconds to wait before polling status again.' })
    .exactOptional(),
  progress_percent: z
    .int()
    .meta({ description: 'Processing completion percentage.' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'Processing state (pending, in_progress, failed, succeeded).' })
    .exactOptional(),
})

export type MediaUploadResponseDataProcessingInfo = z.infer<
  typeof MediaUploadResponseDataProcessingInfoSchema
>

export const MediaUploadResponseDataVideoSchema = z.strictObject({
  video_type: z.string().meta({ description: 'MIME type of the processed video.' }).exactOptional(),
})

export type MediaUploadResponseDataVideo = z.infer<typeof MediaUploadResponseDataVideoSchema>

export const MediaUploadResponseDataSchema = z.object({
  expires_after_secs: z
    .int()
    .meta({ description: 'Seconds until the upload session expires.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier of the media.' }),
  image: MediaUploadResponseDataImageSchema.exactOptional(),
  media_key: z
    .string()
    .meta({ description: 'The media key for the uploaded media.' })
    .exactOptional(),
  processing_info: MediaUploadResponseDataProcessingInfoSchema.exactOptional(),
  size: z.int().meta({ description: 'Total size of the media in bytes.' }).exactOptional(),
  video: MediaUploadResponseDataVideoSchema.exactOptional(),
})

export type MediaUploadResponseData = z.infer<typeof MediaUploadResponseDataSchema>

export const MediaUploadResponseSchema = z.object({
  data: MediaUploadResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MediaUploadResponse = z.infer<typeof MediaUploadResponseSchema>

export const MuteBroadcastChatUserRequestSchema = z.strictObject({
  end_at_ms: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({
      description:
        'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
    })
    .exactOptional(),
  message_id: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({ description: 'A chat message to remove while muting the user.' })
    .exactOptional(),
  user_id: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({ description: 'The user to mute.' }),
})

export type MuteBroadcastChatUserRequest = z.infer<typeof MuteBroadcastChatUserRequestSchema>

export const MuteBroadcastChatUserResponseDataSchema = z.object({
  muted: z.boolean().meta({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export type MuteBroadcastChatUserResponseData = z.infer<
  typeof MuteBroadcastChatUserResponseDataSchema
>

export const MuteBroadcastChatUserResponseSchema = z.object({
  data: MuteBroadcastChatUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MuteBroadcastChatUserResponse = z.infer<typeof MuteBroadcastChatUserResponseSchema>

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type MuteChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof MuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const MuteChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: MuteChatConversationActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type MuteChatConversationActionSignatures = z.infer<
  typeof MuteChatConversationActionSignaturesSchema
>

export const MuteChatConversationRequestSchema = z.strictObject({
  action_signatures: z
    .array(MuteChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type MuteChatConversationRequest = z.infer<typeof MuteChatConversationRequestSchema>

export const MuteChatConversationResponseDataSchema = z.object({
  muted: z
    .boolean()
    .meta({ description: 'Whether the conversation is muted for the authenticated user.' }),
})

export type MuteChatConversationResponseData = z.infer<
  typeof MuteChatConversationResponseDataSchema
>

export const MuteChatConversationResponseSchema = z.object({
  data: MuteChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MuteChatConversationResponse = z.infer<typeof MuteChatConversationResponseSchema>

export const MuteChatUserRequestSchema = z.strictObject({
  broadcast_id: z
    .string()
    .regex(/^[a-zA-Z0-9]{1,24}$/)
    .meta({
      description:
        "A broadcast whose host's chats the user is muted in. Required with `message_id`.",
    })
    .exactOptional(),
  end_at_ms: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({
      description:
        'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
    })
    .exactOptional(),
  message_id: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({ description: 'A chat message in `broadcast_id` to remove while muting the user.' })
    .exactOptional(),
  user_id: z
    .string()
    .regex(/^[1-9][0-9]{0,18}$/)
    .meta({ description: 'The user to mute.' }),
})

export type MuteChatUserRequest = z.infer<typeof MuteChatUserRequestSchema>

export const MuteChatUserResponseDataSchema = z.object({
  muted: z.boolean().meta({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export type MuteChatUserResponseData = z.infer<typeof MuteChatUserResponseDataSchema>

export const MuteChatUserResponseSchema = z.object({
  data: MuteChatUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MuteChatUserResponse = z.infer<typeof MuteChatUserResponseSchema>

export const MuteUserRequestSchema = z.strictObject({
  target_user_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type MuteUserRequest = z.infer<typeof MuteUserRequestSchema>

export const MuteUserResponseDataSchema = z.object({
  muting: z.boolean().meta({ description: 'Whether the source User is muting the target User.' }),
})

export type MuteUserResponseData = z.infer<typeof MuteUserResponseDataSchema>

export const MuteUserResponseSchema = z.object({
  data: MuteUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type MuteUserResponse = z.infer<typeof MuteUserResponseSchema>

export const NoteInfoSchema = z
  .object({
    classification: z
      .string()
      .nullable()
      .meta({ description: 'How the noted Post was classified (snake_case).' })
      .exactOptional(),
    misleading_tags: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Reasons the noted Post may be misleading (snake_case).' })
      .exactOptional(),
    post_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier of the Post this note is about.' })
      .exactOptional(),
    rating_status: z
      .string()
      .nullable()
      .meta({ description: 'Current rating status of the note.' })
      .exactOptional(),
    text: z
      .string()
      .nullable()
      .meta({ description: 'The text of the Community Note.' })
      .exactOptional(),
    trustworthy_sources: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the note cites trustworthy sources.' })
      .exactOptional(),
  })
  .meta({ description: "Details about the Community Note's content, classification and source." })

export type NoteInfo = z.infer<typeof NoteInfoSchema>

export const NoteScoringStatusSchema = z
  .object({
    has_access: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the caller has access to the scoring details.' })
      .exactOptional(),
    rating_counts_per_model: z
      .array(
        z
          .object({
            model_name: z
              .string()
              .nullable()
              .meta({ description: 'Name of the scoring model.' })
              .exactOptional(),
            value: z
              .object({
                negative_factor_bucket_counts: z
                  .object({
                    helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    not_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    not_helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    somewhat_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({ description: 'Helpfulness counts for one rating factor bucket.' })
                  .exactOptional(),
                neutral_factor_bucket_counts: z
                  .object({
                    helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    not_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    not_helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    somewhat_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({ description: 'Helpfulness counts for one rating factor bucket.' })
                  .exactOptional(),
                positive_factor_bucket_counts: z
                  .object({
                    helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    not_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                    not_helpful_tag_counts: z
                      .array(
                        z
                          .object({
                            tag_count: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64())
                              .nullable()
                              .exactOptional(),
                            tag_name: z.string().nullable().exactOptional(),
                          })
                          .meta({ description: 'A tag and its count.' }),
                      )
                      .nullable()
                      .exactOptional(),
                    somewhat_helpful_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .exactOptional(),
                  })
                  .nullable()
                  .meta({ description: 'Helpfulness counts for one rating factor bucket.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Per-factor bucket counts for a scoring model.' })
              .exactOptional(),
          })
          .meta({ description: 'Rating counts for one scoring model.' }),
      )
      .nullable()
      .meta({ description: 'Rating counts broken down per scoring model.' })
      .exactOptional(),
  })
  .meta({ description: 'Per-model scoring breakdown for the Community Note.' })

export type NoteScoringStatus = z.infer<typeof NoteScoringStatusSchema>

export const NoteTestResultSchema = z
  .object({
    evaluation_outcome: z
      .array(
        z
          .object({
            evaluator_score_bucket: z
              .string()
              .meta({ description: 'The score bucket the evaluator assigned.' }),
            evaluator_type: z
              .string()
              .meta({ description: 'The type of evaluator that produced this outcome.' }),
          })
          .meta({ description: "A single evaluator's outcome for a Community Note." }),
      )
      .nullable()
      .meta({ description: 'Per-evaluator outcomes for the note.' })
      .exactOptional(),
  })
  .meta({ description: 'AI evaluation results for the Community Note (returned in test mode).' })

export type NoteTestResult = z.infer<typeof NoteTestResultSchema>

export const NoteSchema = z.object({
  id: z.string().exactOptional(),
  info: NoteInfoSchema.exactOptional(),
  scoring_status: NoteScoringStatusSchema.exactOptional(),
  status: z.string().exactOptional(),
  test_result: NoteTestResultSchema.exactOptional(),
})

export type Note = z.infer<typeof NoteSchema>

export const NoteIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a Note' })

export type NoteId = z.infer<typeof NoteIdSchema>

export const PinListRequestSchema = z.strictObject({ list_id: z.string().regex(/^[0-9]{1,19}$/) })

export type PinListRequest = z.infer<typeof PinListRequestSchema>

export const PinListResponseDataSchema = z.object({
  pinned: z
    .boolean()
    .meta({ description: 'Indicates whether the List is pinned by the authenticated user.' }),
})

export type PinListResponseData = z.infer<typeof PinListResponseDataSchema>

export const PinListResponseSchema = z.object({
  data: PinListResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type PinListResponse = z.infer<typeof PinListResponseSchema>

export const PostComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: PostIdSchema.exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export type PostComplianceSchema = z.infer<typeof PostComplianceSchemaSchema>

export const PostDeleteComplianceSchemaSchema = z.object({ delete: PostComplianceSchemaSchema })

export type PostDeleteComplianceSchema = z.infer<typeof PostDeleteComplianceSchemaSchema>

export const PostTakedownComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: PostIdSchema.exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: PostIdSchema }),
  withheld_in_countries: z.array(CountryCodeSchema).min(1),
})

export type PostTakedownComplianceSchema = z.infer<typeof PostTakedownComplianceSchemaSchema>

export const PostWithheldComplianceSchemaSchema = z.object({
  withheld: PostTakedownComplianceSchemaSchema,
})

export type PostWithheldComplianceSchema = z.infer<typeof PostWithheldComplianceSchemaSchema>

export const PostDropComplianceSchemaSchema = z.object({ drop: PostComplianceSchemaSchema })

export type PostDropComplianceSchema = z.infer<typeof PostDropComplianceSchemaSchema>

export const PostUndropComplianceSchemaSchema = z.object({ undrop: PostComplianceSchemaSchema })

export type PostUndropComplianceSchema = z.infer<typeof PostUndropComplianceSchemaSchema>

export const PostEditComplianceObjectSchemaSchema = z.object({
  edit_tweet_ids: z.array(PostIdSchema).min(1),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  initial_tweet_id: PostIdSchema,
  tweet: z.object({ id: PostIdSchema }),
})

export type PostEditComplianceObjectSchema = z.infer<typeof PostEditComplianceObjectSchemaSchema>

export const PostEditComplianceSchemaSchema = z.object({
  tweet_edit: PostEditComplianceObjectSchemaSchema,
})

export type PostEditComplianceSchema = z.infer<typeof PostEditComplianceSchemaSchema>

export const PostComplianceDataSchema = z
  .xor([
    PostDeleteComplianceSchemaSchema,
    PostWithheldComplianceSchemaSchema,
    PostDropComplianceSchemaSchema,
    PostUndropComplianceSchemaSchema,
    PostEditComplianceSchemaSchema,
  ])
  .meta({ description: 'Tweet compliance data.' })

export type PostComplianceData = z.infer<typeof PostComplianceDataSchema>

export const PostNoticeSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
  details: z.string().meta({ description: 'Information shown on the Tweet label' }).exactOptional(),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  event_type: z
    .string()
    .meta({ description: 'The type of label on the Tweet', examples: ['misleading'] }),
  extended_details_url: z
    .string()
    .meta({ description: 'Link to more information about this kind of label' })
    .exactOptional(),
  label_title: z.string().meta({ description: 'Title/header of the Tweet label' }).exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export type PostNotice = z.infer<typeof PostNoticeSchema>

export const PostNoticeSchemaSchema = z.object({ public_tweet_notice: PostNoticeSchema })

export type PostNoticeSchema = z.infer<typeof PostNoticeSchemaSchema>

export const PostUnviewableSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  tweet: z.object({ author_id: UserIdSchema, id: PostIdSchema }),
})

export type PostUnviewable = z.infer<typeof PostUnviewableSchema>

export const PostUnviewableSchemaSchema = z.object({
  public_tweet_unviewable: PostUnviewableSchema,
})

export type PostUnviewableSchema = z.infer<typeof PostUnviewableSchemaSchema>

export const PostLabelDataSchema = z
  .xor([PostNoticeSchemaSchema, PostUnviewableSchemaSchema])
  .meta({ description: 'Tweet label data.' })

export type PostLabelData = z.infer<typeof PostLabelDataSchema>

export const PublicKeyIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a PublicKey' })

export type PublicKeyId = z.infer<typeof PublicKeyIdSchema>

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignature = z.infer<
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupAdminRequestActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type RejectChatGroupAdminRequestActionSignatures = z.infer<
  typeof RejectChatGroupAdminRequestActionSignaturesSchema
>

export const RejectChatGroupAdminRequestRequestSchema = z.strictObject({
  action_signatures: z
    .array(RejectChatGroupAdminRequestActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type RejectChatGroupAdminRequestRequest = z.infer<
  typeof RejectChatGroupAdminRequestRequestSchema
>

export const RejectChatGroupAdminRequestResponseDataSchema = z.object({
  rejected: z.boolean().meta({ description: 'Whether the admin request was rejected.' }),
})

export type RejectChatGroupAdminRequestResponseData = z.infer<
  typeof RejectChatGroupAdminRequestResponseDataSchema
>

export const RejectChatGroupAdminRequestResponseSchema = z.object({
  data: RejectChatGroupAdminRequestResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RejectChatGroupAdminRequestResponse = z.infer<
  typeof RejectChatGroupAdminRequestResponseSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature = z.infer<
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type RejectChatGroupJoinRequestsActionSignatures = z.infer<
  typeof RejectChatGroupJoinRequestsActionSignaturesSchema
>

export const RejectChatGroupJoinRequestsRequestSchema = z.strictObject({
  action_signatures: z
    .array(RejectChatGroupJoinRequestsActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  user_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(1)
    .meta({ description: 'List of user IDs whose join requests to reject.' }),
})

export type RejectChatGroupJoinRequestsRequest = z.infer<
  typeof RejectChatGroupJoinRequestsRequestSchema
>

export const RejectChatGroupJoinRequestsResponseDataSchema = z.object({
  rejected: z.boolean().meta({ description: 'Whether the join requests were rejected.' }),
})

export type RejectChatGroupJoinRequestsResponseData = z.infer<
  typeof RejectChatGroupJoinRequestsResponseDataSchema
>

export const RejectChatGroupJoinRequestsResponseSchema = z.object({
  data: RejectChatGroupJoinRequestsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RejectChatGroupJoinRequestsResponse = z.infer<
  typeof RejectChatGroupJoinRequestsResponseSchema
>

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignature = z.infer<
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupAdminsActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type RemoveChatGroupAdminsActionSignatures = z.infer<
  typeof RemoveChatGroupAdminsActionSignaturesSchema
>

export const RemoveChatGroupAdminsRequestSchema = z.strictObject({
  action_signatures: z
    .array(RemoveChatGroupAdminsActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  user_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .min(1)
    .meta({ description: 'List of admin user IDs to revoke admin rights from.' }),
})

export type RemoveChatGroupAdminsRequest = z.infer<typeof RemoveChatGroupAdminsRequestSchema>

export const RemoveChatGroupAdminsResponseDataSchema = z.object({
  removed: z.boolean().meta({ description: 'Whether the admins were removed.' }),
})

export type RemoveChatGroupAdminsResponseData = z.infer<
  typeof RemoveChatGroupAdminsResponseDataSchema
>

export const RemoveChatGroupAdminsResponseSchema = z.object({
  data: RemoveChatGroupAdminsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RemoveChatGroupAdminsResponse = z.infer<typeof RemoveChatGroupAdminsResponseSchema>

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type RemoveChatGroupMembersActionSignaturesMessageEventSignature = z.infer<
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupMembersActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type RemoveChatGroupMembersActionSignatures = z.infer<
  typeof RemoveChatGroupMembersActionSignaturesSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema = z.object(
  {
    encrypted_conversation_key: z
      .string()
      .meta({ description: "Conversation key encrypted with this participant's public key." }),
    public_key_version: z
      .string()
      .meta({ description: "Version of the participant's public key used for encryption." }),
    user_id: z.string().meta({ description: 'Participant user ID.' }),
  },
)

export type RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys = z.infer<
  typeof RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = z.object({
  base64_encoded_encrypted_edit_message_key: z
    .string()
    .meta({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    })
    .exactOptional(),
  base64_encoded_encrypted_message_key: z
    .string()
    .meta({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    })
    .exactOptional(),
  base64_encoded_encrypted_pmk: z
    .string()
    .meta({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    })
    .exactOptional(),
  message_sequence_id: z
    .string()
    .meta({ description: 'Sequence ID of the message the key belongs to.' }),
  pme_sequence_id: z
    .string()
    .meta({ description: "Sequence ID of the key's origin event." })
    .exactOptional(),
})

export type RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle = z.infer<
  typeof RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = z.object({
  base64_encoded_key_rotation: z
    .string()
    .meta({ description: 'Base64-encoded key rotation payload.' })
    .exactOptional(),
  conversation_key_version: z
    .string()
    .meta({ description: 'Version of the new rotated conversation key.' })
    .exactOptional(),
  conversation_participant_keys: z
    .array(RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema)
    .meta({ description: 'Encrypted conversation keys for each participant.' })
    .exactOptional(),
  encrypted_avatar: z
    .string()
    .meta({ description: 'Re-encrypted group avatar with new conversation key.' })
    .exactOptional(),
  encrypted_description: z
    .string()
    .meta({ description: 'Re-encrypted group description with new conversation key.' })
    .exactOptional(),
  encrypted_title: z
    .string()
    .meta({ description: 'Re-encrypted group title with new conversation key.' })
    .exactOptional(),
  rotated_pmk_bundle: z
    .array(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema)
    .meta({ description: 'Pin keys re-wrapped with the rotated conversation key.' })
    .exactOptional(),
})

export type RemoveChatGroupMembersGroupKeyRotationData = z.infer<
  typeof RemoveChatGroupMembersGroupKeyRotationDataSchema
>

export const RemoveChatGroupMembersRequestSchema = z.object({
  action_signatures: z
    .array(RemoveChatGroupMembersActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  group_key_rotation_data: RemoveChatGroupMembersGroupKeyRotationDataSchema.meta({
    description:
      'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
  }).exactOptional(),
  user_ids: z
    .array(z.string())
    .min(1)
    .meta({ description: 'List of user IDs to remove from the group conversation.' }),
})

export type RemoveChatGroupMembersRequest = z.infer<typeof RemoveChatGroupMembersRequestSchema>

export const RemoveChatGroupMembersResponseDataSchema = z.object({
  removed: z.boolean().meta({ description: 'Whether the members were removed.' }),
})

export type RemoveChatGroupMembersResponseData = z.infer<
  typeof RemoveChatGroupMembersResponseDataSchema
>

export const RemoveChatGroupMembersResponseSchema = z.object({
  data: RemoveChatGroupMembersResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RemoveChatGroupMembersResponse = z.infer<typeof RemoveChatGroupMembersResponseSchema>

export const RemoveChatModeratorResponseDataSchema = z.object({
  moderator_user_ids: z
    .array(z.string())
    .meta({ description: 'The user IDs currently appointed as chat moderators.' }),
})

export type RemoveChatModeratorResponseData = z.infer<typeof RemoveChatModeratorResponseDataSchema>

export const RemoveChatModeratorResponseSchema = z.object({
  data: RemoveChatModeratorResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RemoveChatModeratorResponse = z.infer<typeof RemoveChatModeratorResponseSchema>

export const RemoveListsMemberByUserIdResponseDataSchema = z.object({
  is_member: z
    .boolean()
    .meta({ description: 'Indicates whether the user is a member of the List.' }),
})

export type RemoveListsMemberByUserIdResponseData = z.infer<
  typeof RemoveListsMemberByUserIdResponseDataSchema
>

export const RemoveListsMemberByUserIdResponseSchema = z.object({
  data: RemoveListsMemberByUserIdResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RemoveListsMemberByUserIdResponse = z.infer<
  typeof RemoveListsMemberByUserIdResponseSchema
>

export const RemoveMediaFromLibraryRequestSchema = z.object({})

export type RemoveMediaFromLibraryRequest = z.infer<typeof RemoveMediaFromLibraryRequestSchema>

export const RemoveMediaFromLibraryResponseDataSchema = z.object({
  deleted: z.boolean().meta({ description: 'Whether the library item was removed.' }),
})

export type RemoveMediaFromLibraryResponseData = z.infer<
  typeof RemoveMediaFromLibraryResponseDataSchema
>

export const RemoveMediaFromLibraryResponseSchema = z.object({
  data: RemoveMediaFromLibraryResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RemoveMediaFromLibraryResponse = z.infer<typeof RemoveMediaFromLibraryResponseSchema>

export const RepostPostRequestSchema = z.strictObject({
  tweet_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type RepostPostRequest = z.infer<typeof RepostPostRequestSchema>

export const RepostPostResponseDataSchema = z.object({
  rest_id: z.string().meta({ description: 'The ID of the reposted Post.' }),
  retweeted: z.boolean().meta({ description: 'Indicates whether the user reposted the Post.' }),
})

export type RepostPostResponseData = z.infer<typeof RepostPostResponseDataSchema>

export const RepostPostResponseSchema = z.object({
  data: RepostPostResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RepostPostResponse = z.infer<typeof RepostPostResponseSchema>

export const RespondToScheduledCallRequestSchema = z.strictObject({
  occurrence_start_time: z
    .string()
    .regex(
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
    )
    .meta({
      description:
        'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
    })
    .exactOptional(),
  response: z
    .enum(['accepted', 'declined', 'tentative'])
    .meta({ description: 'The answer to the invitation.' }),
  scope: z
    .enum(['all', 'this', 'this_and_following'])
    .meta({
      description:
        'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
    })
    .exactOptional(),
})

export type RespondToScheduledCallRequest = z.infer<typeof RespondToScheduledCallRequestSchema>

export const RespondToScheduledCallResponseDataSchema = z.strictObject({
  response: z.string().meta({ description: 'The answer now on the invitation.' }).exactOptional(),
})

export type RespondToScheduledCallResponseData = z.infer<
  typeof RespondToScheduledCallResponseDataSchema
>

export const RespondToScheduledCallResponseSchema = z.object({
  data: RespondToScheduledCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RespondToScheduledCallResponse = z.infer<typeof RespondToScheduledCallResponseSchema>

export const RevokeBotTokenResponseDataSchema = z.object({
  revoked: z.boolean().meta({ description: "Whether the bot's token was revoked." }),
})

export type RevokeBotTokenResponseData = z.infer<typeof RevokeBotTokenResponseDataSchema>

export const RevokeBotTokenResponseSchema = z.object({
  data: RevokeBotTokenResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RevokeBotTokenResponse = z.infer<typeof RevokeBotTokenResponseSchema>

export const RotateBotTokenRequestSchema = z.strictObject({
  scopes: z
    .array(z.string())
    .meta({
      description:
        'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
    })
    .exactOptional(),
})

export type RotateBotTokenRequest = z.infer<typeof RotateBotTokenRequestSchema>

export const RotateBotTokenResponseDataSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: "Unique identifier of the bot's User account." }),
  name: z
    .string()
    .meta({ description: "The bot's display name. May be absent for an org-only bot." })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'Scopes granted to the new bearer token.' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
    }),
  token_expires_at_ms: z
    .int()
    .meta({ description: 'Expiry of the new bearer token, in epoch milliseconds.' })
    .exactOptional(),
  username: z
    .string()
    .meta({ description: "The bot's X handle (screen name). May be absent for an org-only bot." })
    .exactOptional(),
})

export type RotateBotTokenResponseData = z.infer<typeof RotateBotTokenResponseDataSchema>

export const RotateBotTokenResponseSchema = z.object({
  data: RotateBotTokenResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type RotateBotTokenResponse = z.infer<typeof RotateBotTokenResponseSchema>

export const RuleIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of this rule.', examples: ['120897978112909812'] })

export type RuleId = z.infer<typeof RuleIdSchema>

export const RuleTagSchema = z
  .string()
  .meta({
    description: 'A tag meant for the labeling of user provided rules.',
    examples: ['Non-retweeted coffee Posts'],
  })

export type RuleTag = z.infer<typeof RuleTagSchema>

export const RulesCountAllProjectClientAppsSchema = z.array(
  z
    .object({
      client_app_id: z
        .string()
        .nullable()
        .meta({ description: 'Unique identifier of the client application.' })
        .exactOptional(),
      rule_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of rules configured for the client application.' }),
    })
    .meta({ description: 'A count of filtered-stream rules for a single client application.' }),
)

export type RulesCountAllProjectClientApps = z.infer<typeof RulesCountAllProjectClientAppsSchema>

export const RulesCountClientAppRulesCountSchema = z
  .object({
    client_app_id: z
      .string()
      .nullable()
      .meta({ description: 'Unique identifier of the client application.' })
      .exactOptional(),
    rule_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of rules configured for the client application.' }),
  })
  .meta({ description: 'A count of filtered-stream rules for a single client application.' })

export type RulesCountClientAppRulesCount = z.infer<typeof RulesCountClientAppRulesCountSchema>

export const RulesCountSchema = z.object({
  all_project_client_apps: RulesCountAllProjectClientAppsSchema.exactOptional(),
  cap_per_client_app: z.string().exactOptional(),
  cap_per_project: z.string().exactOptional(),
  client_app_rules_count: RulesCountClientAppRulesCountSchema.exactOptional(),
  project_rules_count: z.string().exactOptional(),
})

export type RulesCount = z.infer<typeof RulesCountSchema>

export const ScheduleCallRequestSchema = z.strictObject({
  description: z
    .string()
    .max(1000)
    .meta({ description: 'What the call is about.' })
    .exactOptional(),
  duration_minutes: z
    .int()
    .min(1)
    .max(44640)
    .meta({ description: 'How long the call lasts, in minutes. Defaults to 30; at most 31 days.' })
    .exactOptional(),
  invitee_ids: z
    .array(z.string().regex(/^[0-9]{1,19}$/))
    .max(25)
    .meta({ description: 'X user ids of the people to invite.' })
    .exactOptional(),
  notify_invitees: z
    .boolean()
    .meta({ description: 'Whether invitees get an email about the call. Defaults to true.' })
    .exactOptional(),
  recurrence: z
    .string()
    .max(500)
    .meta({
      description:
        'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
    })
    .exactOptional(),
  start_time: z
    .string()
    .regex(
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
    )
    .meta({ description: 'When the call starts (RFC 3339); not in the past.' }),
  time_zone: z
    .string()
    .max(64)
    .meta({ description: 'IANA time zone the recurrence follows, such as America/Los_Angeles.' })
    .exactOptional(),
  title: z.string().max(100).meta({ description: 'Title invitees see.' }).exactOptional(),
})

export type ScheduleCallRequest = z.infer<typeof ScheduleCallRequestSchema>

export const ScheduleCallResponseDataInviteesSchema = z.strictObject({
  id: z.string().meta({ description: 'X user id of the invitee.' }).exactOptional(),
  response: z
    .string()
    .meta({ description: 'accepted, declined, tentative, or none for no answer yet.' })
    .exactOptional(),
})

export type ScheduleCallResponseDataInvitees = z.infer<
  typeof ScheduleCallResponseDataInviteesSchema
>

export const ScheduleCallResponseDataSchema = z.strictObject({
  calendar: z
    .string()
    .meta({
      description:
        'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
    })
    .exactOptional(),
  call_id: z
    .string()
    .meta({ description: 'The X call people join; also its join secret.' })
    .exactOptional(),
  description: z.string().meta({ description: 'What the call is about.' }).exactOptional(),
  end_time: z.string().meta({ description: 'End of this occurrence (RFC 3339).' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
    })
    .exactOptional(),
  invitees: z
    .array(ScheduleCallResponseDataInviteesSchema)
    .meta({ description: 'Everyone invited, except the organizer. Not set for linked calendars.' })
    .exactOptional(),
  join_url: z
    .string()
    .meta({ description: 'Link people open to join the call on X.' })
    .exactOptional(),
  occurrence_start_time: z
    .string()
    .meta({
      description:
        "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
    })
    .exactOptional(),
  organizer_id: z
    .string()
    .meta({ description: "X user id of the call's organizer." })
    .exactOptional(),
  recurrence: z
    .string()
    .meta({ description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.' })
    .exactOptional(),
  start_time: z
    .string()
    .meta({ description: 'Start of this occurrence (RFC 3339).' })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'scheduled, or cancelled for a cancelled occurrence.' })
    .exactOptional(),
  time_zone: z
    .string()
    .meta({ description: 'IANA time zone the recurrence follows.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the call.' }).exactOptional(),
})

export type ScheduleCallResponseData = z.infer<typeof ScheduleCallResponseDataSchema>

export const ScheduleCallResponseSchema = z.object({
  data: ScheduleCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ScheduleCallResponse = z.infer<typeof ScheduleCallResponseSchema>

export const SearchCommunitiesResponseSchema = z.object({
  data: z.array(CommunitySchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchCommunitiesResponse = z.infer<typeof SearchCommunitiesResponseSchema>

export const SearchCommunityNotesWrittenResponseSchema = z.object({
  data: z.array(NoteSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchCommunityNotesWrittenResponse = z.infer<
  typeof SearchCommunityNotesWrittenResponseSchema
>

export const SearchEligiblePostsResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchEligiblePostsResponse = z.infer<typeof SearchEligiblePostsResponseSchema>

export const SearchNewsResponseSchema = z.object({
  data: z.array(NewsSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchNewsResponse = z.infer<typeof SearchNewsResponseSchema>

export const SearchPostsAllResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: z
        .string()
        .meta({ description: 'Most recent ID in the data array.' })
        .exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      oldest_id: z.string().meta({ description: 'Oldest ID in the data array.' }).exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchPostsAllResponse = z.infer<typeof SearchPostsAllResponseSchema>

export const SearchPostsRecentResponseSchema = z.object({
  data: z.array(PostSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: z
        .string()
        .meta({ description: 'Most recent ID in the data array.' })
        .exactOptional(),
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      oldest_id: z.string().meta({ description: 'Oldest ID in the data array.' }).exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchPostsRecentResponse = z.infer<typeof SearchPostsRecentResponseSchema>

export const SearchSpacesResponseSchema = z.object({
  data: z.array(SpaceSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      result_count: z
        .int32()
        .meta({ description: 'Number of items in the data array.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchSpacesResponse = z.infer<typeof SearchSpacesResponseSchema>

export const SearchUsersResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: z
        .string()
        .meta({ description: 'Pagination token for the next page of results.' })
        .exactOptional(),
      previous_token: z
        .string()
        .meta({ description: 'Pagination token for the previous page of results.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchUsersResponse = z.infer<typeof SearchUsersResponseSchema>

export const SendBroadcastChatRequestSchema = z.strictObject({
  relay_source: z
    .string()
    .max(32)
    .meta({
      description:
        "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
    })
    .exactOptional(),
  relay_user: z
    .string()
    .max(64)
    .meta({
      description:
        "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
    })
    .exactOptional(),
  reply_to: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Message id to reply to, returned as timestamp when sent.' })
    .exactOptional(),
  text: z.string().min(1).max(140).meta({ description: 'The chat message text.' }),
})

export type SendBroadcastChatRequest = z.infer<typeof SendBroadcastChatRequestSchema>

export const SendBroadcastChatResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Whether the chat message was sent.' }),
  timestamp: z.string().meta({ description: 'Server timestamp of the message, in nanoseconds.' }),
})

export type SendBroadcastChatResponseData = z.infer<typeof SendBroadcastChatResponseDataSchema>

export const SendBroadcastChatResponseSchema = z.object({
  data: SendBroadcastChatResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type SendBroadcastChatResponse = z.infer<typeof SendBroadcastChatResponseSchema>

export const SendChatMessageContentMessageSchema = z.strictObject({
  text: z.string().min(1).meta({ description: 'Text of the message.' }),
})

export type SendChatMessageContentMessage = z.infer<typeof SendChatMessageContentMessageSchema>

export const SendChatMessageContentReactionAddSchema = z.strictObject({
  emoji: z.string().min(1).meta({ description: 'Emoji of the reaction.' }),
  event_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'ID of the message event the reaction is on.' }),
})

export type SendChatMessageContentReactionAdd = z.infer<
  typeof SendChatMessageContentReactionAddSchema
>

export const SendChatMessageContentReactionRemoveSchema = z.strictObject({
  emoji: z.string().min(1).meta({ description: 'Emoji of the reaction.' }),
  event_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'ID of the message event the reaction is on.' }),
})

export type SendChatMessageContentReactionRemove = z.infer<
  typeof SendChatMessageContentReactionRemoveSchema
>

export const SendChatMessageContentSchema = z.strictObject({
  message: SendChatMessageContentMessageSchema.meta({
    description: 'A text message.',
  }).exactOptional(),
  reaction_add: SendChatMessageContentReactionAddSchema.meta({
    description: 'Adds a reaction to a message.',
  }).exactOptional(),
  reaction_remove: SendChatMessageContentReactionRemoveSchema.meta({
    description: 'Removes a reaction from a message.',
  }).exactOptional(),
})

export type SendChatMessageContent = z.infer<typeof SendChatMessageContentSchema>

export const SendChatMessageRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `encoded_message_create_event`, `content` is required.' })

export type SendChatMessageRequest = z.infer<typeof SendChatMessageRequestSchema>

export const SendChatMessageResponseDataSchema = z.object({
  encoded_message_event: z
    .string()
    .meta({ description: 'Base64-encoded Thrift message event for the sent message.' }),
})

export type SendChatMessageResponseData = z.infer<typeof SendChatMessageResponseDataSchema>

export const SendChatMessageResponseSchema = z.object({
  data: SendChatMessageResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type SendChatMessageResponse = z.infer<typeof SendChatMessageResponseSchema>

export const SendChatTypingIndicatorResponseDataSchema = z.object({
  success: z.boolean().meta({ description: 'Whether the typing indicator was sent.' }),
})

export type SendChatTypingIndicatorResponseData = z.infer<
  typeof SendChatTypingIndicatorResponseDataSchema
>

export const SendChatTypingIndicatorResponseSchema = z.object({
  data: SendChatTypingIndicatorResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type SendChatTypingIndicatorResponse = z.infer<typeof SendChatTypingIndicatorResponseSchema>

export const StreamLabelsComplianceResponseSchema = z
  .xor([
    z.object({ data: PostLabelDataSchema }).meta({ description: 'Tweet Label event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'Tweet label stream events.' })

export type StreamLabelsComplianceResponse = z.infer<typeof StreamLabelsComplianceResponseSchema>

export const StreamLikesComplianceResponseSchema = z
  .xor([
    z.object({ data: LikeComplianceSchemaSchema }).meta({ description: 'Compliance event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'Likes compliance stream events.' })

export type StreamLikesComplianceResponse = z.infer<typeof StreamLikesComplianceResponseSchema>

export const StreamLikesFirehoseResponseSchema = z.object({
  data: LikeWithPostAuthorSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamLikesFirehoseResponse = z.infer<typeof StreamLikesFirehoseResponseSchema>

export const StreamLikesSample10ResponseSchema = z.object({
  data: LikeWithPostAuthorSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamLikesSample10Response = z.infer<typeof StreamLikesSample10ResponseSchema>

export const StreamPostsComplianceResponseSchema = z
  .xor([
    z.object({ data: PostComplianceDataSchema }).meta({ description: 'Compliance event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'Tweet compliance stream events.' })

export type StreamPostsComplianceResponse = z.infer<typeof StreamPostsComplianceResponseSchema>

export const StreamPostsFirehoseEnResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsFirehoseEnResponse = z.infer<typeof StreamPostsFirehoseEnResponseSchema>

export const StreamPostsFirehoseJaResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsFirehoseJaResponse = z.infer<typeof StreamPostsFirehoseJaResponseSchema>

export const StreamPostsFirehoseKoResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsFirehoseKoResponse = z.infer<typeof StreamPostsFirehoseKoResponseSchema>

export const StreamPostsFirehosePtResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsFirehosePtResponse = z.infer<typeof StreamPostsFirehosePtResponseSchema>

export const StreamPostsFirehoseResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsFirehoseResponse = z.infer<typeof StreamPostsFirehoseResponseSchema>

export const StreamPostsResponseSchema = z
  .object({
    data: PostSchema.exactOptional(),
    errors: z.array(ProblemSchema).min(1).exactOptional(),
    includes: ExpansionsSchema.exactOptional(),
    matching_rules: z
      .array(z.object({ id: RuleIdSchema, tag: RuleTagSchema.exactOptional() }))
      .meta({ description: 'The list of rules which matched the Tweet' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  })

export type StreamPostsResponse = z.infer<typeof StreamPostsResponseSchema>

export const StreamPostsSample10ResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsSample10Response = z.infer<typeof StreamPostsSample10ResponseSchema>

export const StreamPostsSampleResponseSchema = z.object({
  data: PostSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamPostsSampleResponse = z.infer<typeof StreamPostsSampleResponseSchema>

export const UserComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  user: z.object({ id: UserIdSchema }),
})

export type UserComplianceSchema = z.infer<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = z.object({
  user_protect: UserComplianceSchemaSchema,
})

export type UserProtectComplianceSchema = z.infer<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = z.object({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchema = z.infer<typeof UserUnprotectComplianceSchemaSchema>

export const UserDeleteComplianceSchemaSchema = z.object({
  user_delete: UserComplianceSchemaSchema,
})

export type UserDeleteComplianceSchema = z.infer<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = z.object({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchema = z.infer<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = z.object({
  user_suspend: UserComplianceSchemaSchema,
})

export type UserSuspendComplianceSchema = z.infer<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = z.object({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchema = z.infer<typeof UserUnsuspendComplianceSchemaSchema>

export const UserTakedownComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  user: z.object({ id: UserIdSchema }),
  withheld_in_countries: z.array(CountryCodeSchema).min(1),
})

export type UserTakedownComplianceSchema = z.infer<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = z.object({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchema = z.infer<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  up_to_tweet_id: PostIdSchema,
  user: z.object({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchema = z.infer<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = z.object({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchema = z.infer<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  new_value: z.string(),
  profile_field: z.string(),
  user: z.object({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchema = z.infer<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = z.object({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export type UserProfileModificationComplianceSchema = z.infer<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = z
  .xor([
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
  .meta({ description: 'User compliance data.' })

export type UserComplianceData = z.infer<typeof UserComplianceDataSchema>

export const StreamUsersComplianceResponseSchema = z
  .xor([
    z.object({ data: UserComplianceDataSchema }).meta({ description: 'User compliance event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'User compliance stream events.' })

export type StreamUsersComplianceResponse = z.infer<typeof StreamUsersComplianceResponseSchema>

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type UnarchiveChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UnarchiveChatConversationActionSignatures = z.infer<
  typeof UnarchiveChatConversationActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature = z.infer<
  typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UnarchiveChatConversationLegacyActionSignatures = z.infer<
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyRequestSchema = z.strictObject({
  action_signatures: z
    .array(UnarchiveChatConversationLegacyActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type UnarchiveChatConversationLegacyRequest = z.infer<
  typeof UnarchiveChatConversationLegacyRequestSchema
>

export const UnarchiveChatConversationLegacyResponseDataSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: 'Whether the conversation is archived for the authenticated user.' }),
})

export type UnarchiveChatConversationLegacyResponseData = z.infer<
  typeof UnarchiveChatConversationLegacyResponseDataSchema
>

export const UnarchiveChatConversationLegacyResponseSchema = z.object({
  data: UnarchiveChatConversationLegacyResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnarchiveChatConversationLegacyResponse = z.infer<
  typeof UnarchiveChatConversationLegacyResponseSchema
>

export const UnarchiveChatConversationRequestSchema = z.strictObject({
  action_signatures: z
    .array(UnarchiveChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type UnarchiveChatConversationRequest = z.infer<
  typeof UnarchiveChatConversationRequestSchema
>

export const UnarchiveChatConversationResponseDataSchema = z.object({
  archived: z
    .boolean()
    .meta({ description: 'Whether the conversation is archived for the authenticated user.' }),
})

export type UnarchiveChatConversationResponseData = z.infer<
  typeof UnarchiveChatConversationResponseDataSchema
>

export const UnarchiveChatConversationResponseSchema = z.object({
  data: UnarchiveChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnarchiveChatConversationResponse = z.infer<
  typeof UnarchiveChatConversationResponseSchema
>

export const UnblockUsersDmsResponseDataSchema = z.object({
  blocked: z.boolean().meta({ description: 'Indicates whether the target user is DM-blocked.' }),
})

export type UnblockUsersDmsResponseData = z.infer<typeof UnblockUsersDmsResponseDataSchema>

export const UnblockUsersDmsResponseSchema = z.object({
  data: UnblockUsersDmsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnblockUsersDmsResponse = z.infer<typeof UnblockUsersDmsResponseSchema>

export const UnfollowListResponseDataSchema = z.object({
  following: z.boolean().meta({ description: 'Indicates whether the user is following the List.' }),
})

export type UnfollowListResponseData = z.infer<typeof UnfollowListResponseDataSchema>

export const UnfollowListResponseSchema = z.object({
  data: UnfollowListResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnfollowListResponse = z.infer<typeof UnfollowListResponseSchema>

export const UnfollowUserResponseDataSchema = z.object({
  following: z.boolean().meta({ description: 'Whether the user is followed.' }),
})

export type UnfollowUserResponseData = z.infer<typeof UnfollowUserResponseDataSchema>

export const UnfollowUserResponseSchema = z.object({
  data: UnfollowUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnfollowUserResponse = z.infer<typeof UnfollowUserResponseSchema>

export const UnlikePostResponseDataSchema = z.object({
  liked: z.boolean().meta({ description: 'Whether the Post is liked.' }),
})

export type UnlikePostResponseData = z.infer<typeof UnlikePostResponseDataSchema>

export const UnlikePostResponseSchema = z.object({
  data: UnlikePostResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnlikePostResponse = z.infer<typeof UnlikePostResponseSchema>

export const UnmuteBroadcastChatUserResponseDataSchema = z.object({
  muted: z.boolean().meta({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export type UnmuteBroadcastChatUserResponseData = z.infer<
  typeof UnmuteBroadcastChatUserResponseDataSchema
>

export const UnmuteBroadcastChatUserResponseSchema = z.object({
  data: UnmuteBroadcastChatUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnmuteBroadcastChatUserResponse = z.infer<typeof UnmuteBroadcastChatUserResponseSchema>

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type UnmuteChatConversationActionSignaturesMessageEventSignature = z.infer<
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnmuteChatConversationActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: UnmuteChatConversationActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UnmuteChatConversationActionSignatures = z.infer<
  typeof UnmuteChatConversationActionSignaturesSchema
>

export const UnmuteChatConversationRequestSchema = z.strictObject({
  action_signatures: z
    .array(UnmuteChatConversationActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
})

export type UnmuteChatConversationRequest = z.infer<typeof UnmuteChatConversationRequestSchema>

export const UnmuteChatConversationResponseDataSchema = z.object({
  muted: z
    .boolean()
    .meta({ description: 'Whether the conversation is muted for the authenticated user.' }),
})

export type UnmuteChatConversationResponseData = z.infer<
  typeof UnmuteChatConversationResponseDataSchema
>

export const UnmuteChatConversationResponseSchema = z.object({
  data: UnmuteChatConversationResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnmuteChatConversationResponse = z.infer<typeof UnmuteChatConversationResponseSchema>

export const UnmuteChatUserResponseDataSchema = z.object({
  muted: z.boolean().meta({ description: 'Whether the user is muted in this broadcast chat.' }),
})

export type UnmuteChatUserResponseData = z.infer<typeof UnmuteChatUserResponseDataSchema>

export const UnmuteChatUserResponseSchema = z.object({
  data: UnmuteChatUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnmuteChatUserResponse = z.infer<typeof UnmuteChatUserResponseSchema>

export const UnmuteUserResponseDataSchema = z.object({
  muting: z.boolean().meta({ description: 'Whether the user is muted.' }),
})

export type UnmuteUserResponseData = z.infer<typeof UnmuteUserResponseDataSchema>

export const UnmuteUserResponseSchema = z.object({
  data: UnmuteUserResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnmuteUserResponse = z.infer<typeof UnmuteUserResponseSchema>

export const UnpinListResponseDataSchema = z.object({
  pinned: z
    .boolean()
    .meta({ description: 'Indicates whether the List is pinned by the authenticated user.' }),
})

export type UnpinListResponseData = z.infer<typeof UnpinListResponseDataSchema>

export const UnpinListResponseSchema = z.object({
  data: UnpinListResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnpinListResponse = z.infer<typeof UnpinListResponseSchema>

export const UnrepostPostResponseDataSchema = z.object({
  retweeted: z.boolean().meta({ description: 'Whether the Post is reposted.' }),
})

export type UnrepostPostResponseData = z.infer<typeof UnrepostPostResponseDataSchema>

export const UnrepostPostResponseSchema = z.object({
  data: UnrepostPostResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UnrepostPostResponse = z.infer<typeof UnrepostPostResponseSchema>

export const UpdateActivitySubscriptionRequestSchema = z.strictObject({
  tag: z
    .string()
    .min(1)
    .max(200)
    .meta({ description: 'Optional caller-defined tag.' })
    .exactOptional(),
  webhook_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Webhook to deliver the subscription events to.' })
    .exactOptional(),
})

export type UpdateActivitySubscriptionRequest = z.infer<
  typeof UpdateActivitySubscriptionRequestSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = z.strictObject({
  direction: z
    .string()
    .meta({
      description:
        'Optional direction filter for directional events. Not present for mute.* or block.* events.',
    })
    .exactOptional(),
  keyword: z.string().meta({ description: 'Optional keyword filter.' }).exactOptional(),
  qualifiers: z
    .object({})
    .meta({ description: 'Event-specific string predicates applied to the subscription.' })
    .exactOptional(),
  user_id: z.string().meta({ description: 'User the subscription is scoped to.' }).exactOptional(),
})

export type UpdateActivitySubscriptionResponseDataSubscriptionFilter = z.infer<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = z.strictObject({
  created_at: z.string().meta({ description: 'Subscription creation time.' }).exactOptional(),
  event_type: z
    .string()
    .meta({ description: 'Activity event type in dot notation.' })
    .exactOptional(),
  expires_at: z.string().meta({ description: 'Subscription expiration time.' }).exactOptional(),
  filter: UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema.meta({
    description: 'Subscription filter.',
  }).exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'Unique identifier of the subscription.' })
    .exactOptional(),
  tag: z.string().meta({ description: 'Optional caller-defined tag.' }).exactOptional(),
  updated_at: z.string().meta({ description: 'Subscription last-update time.' }).exactOptional(),
  webhook_id: z
    .string()
    .meta({ description: 'Webhook receiving the subscription events.' })
    .exactOptional(),
})

export type UpdateActivitySubscriptionResponseDataSubscription = z.infer<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema
>

export const UpdateActivitySubscriptionResponseDataSchema = z.object({
  subscription: UpdateActivitySubscriptionResponseDataSubscriptionSchema.exactOptional(),
  total_subscriptions: z
    .int()
    .meta({ description: 'Total active subscriptions for the instance.' })
    .exactOptional(),
})

export type UpdateActivitySubscriptionResponseData = z.infer<
  typeof UpdateActivitySubscriptionResponseDataSchema
>

export const UpdateActivitySubscriptionResponseSchema = z.object({
  data: UpdateActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateActivitySubscriptionResponse = z.infer<
  typeof UpdateActivitySubscriptionResponseSchema
>

export const UpdateBotRequestSchema = z.strictObject({
  display_name: z
    .string()
    .min(1)
    .max(50)
    .meta({ description: 'New display name.' })
    .exactOptional(),
  dm_permission: z
    .enum(['everyone', 'premium', 'no_one'])
    .meta({
      description:
        "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
    })
    .exactOptional(),
  handle: z
    .string()
    .regex(/^[A-Za-z0-9_]{5,15}$/)
    .min(5)
    .max(15)
    .meta({
      description: 'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
    })
    .exactOptional(),
})

export type UpdateBotRequest = z.infer<typeof UpdateBotRequestSchema>

export const UpdateBotResponseDataSchema = z.object({
  updated: z.boolean().meta({ description: 'Whether the bot was updated.' }),
})

export type UpdateBotResponseData = z.infer<typeof UpdateBotResponseDataSchema>

export const UpdateBotResponseSchema = z.object({
  data: UpdateBotResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateBotResponse = z.infer<typeof UpdateBotResponseSchema>

export const UpdateBroadcastRequestSchema = z.strictObject({
  chat_option: z
    .int()
    .min(0)
    .max(6)
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  live_category_id: z
    .string()
    .max(64)
    .meta({
      description:
        "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
    })
    .exactOptional(),
  title: z.string().min(1).meta({ description: 'New broadcast title.' }).exactOptional(),
})

export type UpdateBroadcastRequest = z.infer<typeof UpdateBroadcastRequestSchema>

export const UpdateBroadcastResponseDataSchema = z.object({
  broadcast_id: z.string().meta({ description: 'Broadcast id; the same as `id`.' }),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Broadcast id.' }),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  live_category_id: z
    .string()
    .meta({ description: "The broadcast's live category. Missing when it has none." })
    .exactOptional(),
  media_key: z.string().meta({ description: 'Media key of the broadcast.' }).exactOptional(),
  share_url: z.string().meta({ description: "The broadcast's watch page." }),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z.string().meta({ description: 'Broadcast state, `RUNNING` once live.' }),
  title: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  tweet_id: z
    .string()
    .meta({
      description:
        "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
    })
    .exactOptional(),
})

export type UpdateBroadcastResponseData = z.infer<typeof UpdateBroadcastResponseDataSchema>

export const UpdateBroadcastResponseSchema = z.object({
  data: UpdateBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateBroadcastResponse = z.infer<typeof UpdateBroadcastResponseSchema>

export const UpdateBroadcastStateRequestSchema = z.object({
  chat_option: z.int().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
  locale: z.string().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
  should_not_tweet: z.boolean().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
  state: z.string().meta({ description: '`END`. `PUBLISH` is not supported.' }),
  title: z.string().meta({ description: 'Not allowed with `END`.' }).exactOptional(),
})

export type UpdateBroadcastStateRequest = z.infer<typeof UpdateBroadcastStateRequestSchema>

export const UpdateBroadcastStateResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Broadcast id.' }),
  state: z.string().meta({ description: 'Always `ENDED`.' }),
})

export type UpdateBroadcastStateResponseData = z.infer<
  typeof UpdateBroadcastStateResponseDataSchema
>

export const UpdateBroadcastStateResponseSchema = z.object({
  data: UpdateBroadcastStateResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateBroadcastStateResponse = z.infer<typeof UpdateBroadcastStateResponseSchema>

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = z.object(
  {
    message_signing_key_info_list: z
      .array(
        UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      )
      .meta({ description: 'List of signing key information for message verification.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the public key used for signing.' }),
    signature: z
      .string()
      .regex(/^[A-Za-z0-9+\/=_-]+$/)
      .min(1)
      .meta({ description: 'The signature of the message event.' }),
    signature_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the signature algorithm.' }),
    signing_public_key: z
      .string()
      .meta({ description: 'The public key used for signing.' })
      .exactOptional(),
  },
)

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature = z.infer<
  typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatConversationMessageTtlActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UpdateChatConversationMessageTtlActionSignatures = z.infer<
  typeof UpdateChatConversationMessageTtlActionSignaturesSchema
>

export const UpdateChatConversationMessageTtlRequestSchema = z.strictObject({
  action_signatures: z
    .array(UpdateChatConversationMessageTtlActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  message_ttl_ms: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'How long new messages last, in milliseconds.' }),
})

export type UpdateChatConversationMessageTtlRequest = z.infer<
  typeof UpdateChatConversationMessageTtlRequestSchema
>

export const UpdateChatConversationMessageTtlResponseDataSchema = z.object({
  updated: z.boolean().meta({ description: 'Whether the message lifetime was set.' }),
})

export type UpdateChatConversationMessageTtlResponseData = z.infer<
  typeof UpdateChatConversationMessageTtlResponseDataSchema
>

export const UpdateChatConversationMessageTtlResponseSchema = z.object({
  data: UpdateChatConversationMessageTtlResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateChatConversationMessageTtlResponse = z.infer<
  typeof UpdateChatConversationMessageTtlResponseSchema
>

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  z.object({
    message_signing_key_info_list: z
      .array(
        UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      )
      .meta({ description: 'List of signing key information for message verification.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the public key used for signing.' }),
    signature: z
      .string()
      .regex(/^[A-Za-z0-9+\/=_-]+$/)
      .min(1)
      .meta({ description: 'The signature of the message event.' }),
    signature_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the signature algorithm.' }),
    signing_public_key: z
      .string()
      .meta({ description: 'The public key used for signing.' })
      .exactOptional(),
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature =
  z.infer<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UpdateChatConversationScreenCaptureBlockingActionSignatures = z.infer<
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  z.object({
    message_signing_key_info_list: z
      .array(
        UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
      )
      .meta({ description: 'List of signing key information for message verification.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the public key used for signing.' }),
    signature: z
      .string()
      .regex(/^[A-Za-z0-9+\/=_-]+$/)
      .min(1)
      .meta({ description: 'The signature of the message event.' }),
    signature_version: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The version of the signature algorithm.' }),
    signing_public_key: z
      .string()
      .meta({ description: 'The public key used for signing.' })
      .exactOptional(),
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature =
  z.infer<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UpdateChatConversationScreenCaptureDetectionActionSignatures = z.infer<
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureRequestSchema = z
  .union([z.any(), z.any()])
  .meta({ description: 'At least one of `blocking`, `detection` is required.' })

export type UpdateChatConversationScreenCaptureRequest = z.infer<
  typeof UpdateChatConversationScreenCaptureRequestSchema
>

export const UpdateChatConversationScreenCaptureResponseDataSchema = z.object({
  blocking: z
    .boolean()
    .meta({ description: 'The screenshot blocking setting, when changed.' })
    .exactOptional(),
  detection: z
    .boolean()
    .meta({ description: 'The screenshot detection setting, when changed.' })
    .exactOptional(),
})

export type UpdateChatConversationScreenCaptureResponseData = z.infer<
  typeof UpdateChatConversationScreenCaptureResponseDataSchema
>

export const UpdateChatConversationScreenCaptureResponseSchema = z.object({
  data: UpdateChatConversationScreenCaptureResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateChatConversationScreenCaptureResponse = z.infer<
  typeof UpdateChatConversationScreenCaptureResponseSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList = z.infer<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema)
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type UpdateChatGroupActionSignaturesMessageEventSignature = z.infer<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature: UpdateChatGroupActionSignaturesMessageEventSignatureSchema.meta({
    description: 'Message event signature supplied with an action signature.',
  }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UpdateChatGroupActionSignatures = z.infer<typeof UpdateChatGroupActionSignaturesSchema>

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  z.object({
    member_id: z
      .string()
      .meta({ description: 'The member ID associated with this signing key.' })
      .exactOptional(),
    public_key_version: z
      .string()
      .meta({ description: 'The version of the public key.' })
      .exactOptional(),
    signing_public_key: z.string().meta({ description: 'The signing public key.' }).exactOptional(),
  })

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  z.infer<
    typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema = z.object({
  message_signing_key_info_list: z
    .array(
      UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
    .meta({ description: 'List of signing key information for message verification.' })
    .exactOptional(),
  public_key_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the public key used for signing.' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'The signature of the message event.' }),
  signature_version: z
    .string()
    .regex(/^[0-9]+$/)
    .meta({ description: 'The version of the signature algorithm.' }),
  signing_public_key: z
    .string()
    .meta({ description: 'The public key used for signing.' })
    .exactOptional(),
})

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature = z.infer<
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = z.object({
  encoded_message_event_detail: z
    .string()
    .regex(/^[A-Za-z0-9+\/=_-]+$/)
    .min(1)
    .meta({ description: 'Base64-encoded Thrift MessageEventDetail for the signed action.' }),
  message_event_signature:
    UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema.meta({
      description: 'Message event signature supplied with an action signature.',
    }),
  message_id: z
    .string()
    .min(1)
    .meta({ description: 'Client-generated ID of the message being signed.' }),
  signature_payload: z
    .string()
    .meta({
      description: 'Payload string the client signed; used only in server-side failure logs.',
    })
    .exactOptional(),
})

export type UpdateChatGroupAdminSettingsActionSignatures = z.infer<
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsRequestSchema = z
  .union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any()])
  .meta({
    description:
      'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
  })

export type UpdateChatGroupAdminSettingsRequest = z.infer<
  typeof UpdateChatGroupAdminSettingsRequestSchema
>

export const UpdateChatGroupAdminSettingsResponseDataSchema = z.object({
  updated: z.boolean().meta({ description: 'Whether the admin settings were updated.' }),
})

export type UpdateChatGroupAdminSettingsResponseData = z.infer<
  typeof UpdateChatGroupAdminSettingsResponseDataSchema
>

export const UpdateChatGroupAdminSettingsResponseSchema = z.object({
  data: UpdateChatGroupAdminSettingsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateChatGroupAdminSettingsResponse = z.infer<
  typeof UpdateChatGroupAdminSettingsResponseSchema
>

export const UpdateChatGroupConversationParticipantKeysSchema = z.object({
  encrypted_conversation_key: z
    .string()
    .meta({ description: "Conversation key encrypted with this participant's public key." }),
  public_key_version: z
    .string()
    .meta({ description: "Version of the participant's public key used for encryption." }),
  user_id: z.string().meta({ description: 'Participant user ID.' }),
})

export type UpdateChatGroupConversationParticipantKeys = z.infer<
  typeof UpdateChatGroupConversationParticipantKeysSchema
>

export const UpdateChatGroupRotatedPmkBundleSchema = z.object({
  base64_encoded_encrypted_edit_message_key: z
    .string()
    .meta({
      description:
        "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
    })
    .exactOptional(),
  base64_encoded_encrypted_message_key: z
    .string()
    .meta({
      description:
        'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
    })
    .exactOptional(),
  base64_encoded_encrypted_pmk: z
    .string()
    .meta({
      description:
        'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
    })
    .exactOptional(),
  message_sequence_id: z
    .string()
    .meta({ description: 'Sequence ID of the message the key belongs to.' }),
  pme_sequence_id: z
    .string()
    .meta({ description: "Sequence ID of the key's origin event." })
    .exactOptional(),
})

export type UpdateChatGroupRotatedPmkBundle = z.infer<typeof UpdateChatGroupRotatedPmkBundleSchema>

export const UpdateChatGroupRequestSchema = z.strictObject({
  action_signatures: z
    .array(UpdateChatGroupActionSignaturesSchema)
    .meta({ description: 'Signatures for this action, forwarded in the order they are sent.' })
    .exactOptional(),
  base64_encoded_key_rotation: z
    .string()
    .meta({ description: 'Base64-encoded key rotation payload.' })
    .exactOptional(),
  conversation_key_version: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Version of the conversation key the values are encrypted with.' }),
  conversation_participant_keys: z
    .array(UpdateChatGroupConversationParticipantKeysSchema)
    .meta({ description: 'Encrypted conversation keys for each participant.' })
    .exactOptional(),
  group_avatar_url: z.string().meta({ description: 'Encrypted group avatar URL.' }).exactOptional(),
  group_description: z
    .string()
    .meta({ description: 'Encrypted group description.' })
    .exactOptional(),
  group_name: z.string().meta({ description: 'Encrypted group name.' }).exactOptional(),
  modified_fields: z
    .array(z.enum(['group_name', 'group_avatar_url', 'group_description']))
    .min(1)
    .meta({ description: 'The group values this request changes.' }),
  rotated_pmk_bundle: z
    .array(UpdateChatGroupRotatedPmkBundleSchema)
    .meta({ description: 'Pin keys re-wrapped with the rotated conversation key.' })
    .exactOptional(),
})

export type UpdateChatGroupRequest = z.infer<typeof UpdateChatGroupRequestSchema>

export const UpdateChatGroupResponseDataSchema = z.object({
  conversation_key_change_sequence_id: z
    .string()
    .meta({ description: 'Sequence ID of the key change, when the edit rotated the key.' })
    .exactOptional(),
  updated: z.boolean().meta({ description: 'Whether the group was updated.' }),
})

export type UpdateChatGroupResponseData = z.infer<typeof UpdateChatGroupResponseDataSchema>

export const UpdateChatGroupResponseSchema = z.object({
  data: UpdateChatGroupResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateChatGroupResponse = z.infer<typeof UpdateChatGroupResponseSchema>

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = z.strictObject({
  accept_calls_from_addressbook: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from address-book contacts.' })
    .exactOptional(),
  accept_calls_from_everyone: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from anyone.' })
    .exactOptional(),
  accept_calls_from_following: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from accounts they follow.' })
    .exactOptional(),
  accept_calls_from_verified: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from verified accounts.' })
    .exactOptional(),
})

export type UpdateChatSettingsAvSettingsAvCallPermissions = z.infer<
  typeof UpdateChatSettingsAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsAvSettingsSchema = z.strictObject({
  av_call_permissions: UpdateChatSettingsAvSettingsAvCallPermissionsSchema.meta({
    description: 'Who may place audio or video calls to the user.',
  }).exactOptional(),
  has_av_calls_enabled: z
    .boolean()
    .meta({ description: 'Whether audio and video calls are enabled.' })
    .exactOptional(),
  has_enhanced_call_privacy_enabled: z
    .boolean()
    .meta({ description: 'Whether enhanced call privacy is enabled.' })
    .exactOptional(),
})

export type UpdateChatSettingsAvSettings = z.infer<typeof UpdateChatSettingsAvSettingsSchema>

export const UpdateChatSettingsRequestSchema = z
  .union([z.any(), z.any(), z.any(), z.any(), z.any()])
  .meta({
    description:
      'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
  })

export type UpdateChatSettingsRequest = z.infer<typeof UpdateChatSettingsRequestSchema>

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema = z.strictObject({
  accept_calls_from_addressbook: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from address-book contacts.' })
    .exactOptional(),
  accept_calls_from_everyone: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from anyone.' })
    .exactOptional(),
  accept_calls_from_following: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from accounts they follow.' })
    .exactOptional(),
  accept_calls_from_verified: z
    .boolean()
    .meta({ description: 'Whether the user accepts calls from verified accounts.' })
    .exactOptional(),
})

export type UpdateChatSettingsResponseDataAvSettingsAvCallPermissions = z.infer<
  typeof UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsResponseDataAvSettingsSchema = z.strictObject({
  av_call_permissions: UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema.meta({
    description: 'Who may place audio or video calls to the user.',
  }).exactOptional(),
  has_av_calls_enabled: z
    .boolean()
    .meta({ description: 'Whether audio and video calls are enabled.' })
    .exactOptional(),
  has_enhanced_call_privacy_enabled: z
    .boolean()
    .meta({ description: 'Whether enhanced call privacy is enabled.' })
    .exactOptional(),
})

export type UpdateChatSettingsResponseDataAvSettings = z.infer<
  typeof UpdateChatSettingsResponseDataAvSettingsSchema
>

export const UpdateChatSettingsResponseDataSchema = z.object({
  allow_dms_from: z
    .enum(['all', 'verified', 'following'])
    .meta({
      description:
        "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
    })
    .exactOptional(),
  always_allow_dms_from_subscribers: z
    .boolean()
    .meta({
      description:
        "Whether the user's subscribers can always message them regardless of allow_dms_from.",
    })
    .exactOptional(),
  av_settings: UpdateChatSettingsResponseDataAvSettingsSchema.meta({
    description: 'Audio and video call settings.',
  }).exactOptional(),
  dm_quality_filter: z
    .enum(['enabled', 'disabled'])
    .meta({
      description:
        'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
    })
    .exactOptional(),
  dm_receipt_settings: z
    .enum(['all_enabled', 'all_disabled'])
    .meta({
      description:
        'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
    })
    .exactOptional(),
})

export type UpdateChatSettingsResponseData = z.infer<typeof UpdateChatSettingsResponseDataSchema>

export const UpdateChatSettingsResponseSchema = z.object({
  data: UpdateChatSettingsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateChatSettingsResponse = z.infer<typeof UpdateChatSettingsResponseSchema>

export const UpdateListsRequestSchema = z.strictObject({
  description: z
    .string()
    .max(100)
    .meta({ description: 'New description for the List (up to 100 characters).' })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .max(25)
    .meta({ description: 'New name for the List (1-25 characters).' })
    .exactOptional(),
  private: z.boolean().meta({ description: 'Whether the List is private.' }).exactOptional(),
})

export type UpdateListsRequest = z.infer<typeof UpdateListsRequestSchema>

export const UpdateListsResponseDataSchema = z.object({
  updated: z.boolean().meta({ description: 'Indicates whether the List was updated.' }),
})

export type UpdateListsResponseData = z.infer<typeof UpdateListsResponseDataSchema>

export const UpdateListsResponseSchema = z.object({
  data: UpdateListsResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateListsResponse = z.infer<typeof UpdateListsResponseSchema>

export const UpdateMediaInLibraryMonetizationSchema = z.strictObject({
  allowed_countries: z
    .array(z.string().regex(/^[A-Za-z]{2}$/))
    .meta({
      description:
        'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
    })
    .exactOptional(),
  blocked_advertiser_category_ids: z
    .array(z.int())
    .meta({
      description:
        'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
    })
    .exactOptional(),
  blocked_advertiser_ids: z
    .array(z.string())
    .meta({ description: 'Advertiser account ids whose ads may not run against the video.' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
    })
    .exactOptional(),
  program_id: z
    .string()
    .meta({
      description:
        'Amplify program to monetize the video through, instead of `video_category_ids`.',
    })
    .exactOptional(),
  video_category_ids: z
    .array(z.int())
    .max(2)
    .meta({
      description:
        'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
    })
    .exactOptional(),
})

export type UpdateMediaInLibraryMonetization = z.infer<
  typeof UpdateMediaInLibraryMonetizationSchema
>

export const UpdateMediaInLibraryRequestSchema = z.object({
  description: z
    .string()
    .max(200)
    .meta({ description: 'Description shown with the video in the player card.' })
    .exactOptional(),
  label: z.string().meta({ description: 'Label of the item in the library.' }).exactOptional(),
  monetization: UpdateMediaInLibraryMonetizationSchema.meta({
    description: 'Monetization settings. Videos only.',
  }).exactOptional(),
  name: z.string().meta({ description: 'Name of the item in the library.' }).exactOptional(),
  title: z
    .string()
    .max(70)
    .meta({ description: 'Title shown with the video in the player card.' })
    .exactOptional(),
})

export type UpdateMediaInLibraryRequest = z.infer<typeof UpdateMediaInLibraryRequestSchema>

export const UpdateMediaInLibraryResponseDataSchema = z.object({
  updated: z.boolean().meta({ description: 'Whether the library item was updated.' }),
})

export type UpdateMediaInLibraryResponseData = z.infer<
  typeof UpdateMediaInLibraryResponseDataSchema
>

export const UpdateMediaInLibraryResponseSchema = z.object({
  data: UpdateMediaInLibraryResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateMediaInLibraryResponse = z.infer<typeof UpdateMediaInLibraryResponseSchema>

export const UpdateRulesAddSchema = z.strictObject({
  tag: z
    .string()
    .meta({ description: 'Optional caller-defined label for the rule.' })
    .exactOptional(),
  value: z.string().meta({ description: 'Rule filter expression.' }),
})

export type UpdateRulesAdd = z.infer<typeof UpdateRulesAddSchema>

export const UpdateRulesDeleteSchema = z.strictObject({
  ids: z
    .array(z.union([z.string(), z.int()]))
    .meta({ description: 'Rule ids (Snowflake external ids) to delete.' })
    .exactOptional(),
  values: z.array(z.string()).meta({ description: 'Rule values to delete.' }).exactOptional(),
})

export type UpdateRulesDelete = z.infer<typeof UpdateRulesDeleteSchema>

export const UpdateRulesRequestSchema = z.strictObject({
  add: z.array(UpdateRulesAddSchema).meta({ description: 'Rules to add.' }).exactOptional(),
  delete: UpdateRulesDeleteSchema.meta({
    description: 'Rules to delete by id or by value.',
  }).exactOptional(),
})

export type UpdateRulesRequest = z.infer<typeof UpdateRulesRequestSchema>

export const UpdateRulesResponseDataSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier of the rule.' }).exactOptional(),
  tag: z
    .string()
    .meta({ description: 'Optional caller-defined label for the rule.' })
    .exactOptional(),
  value: z.string().meta({ description: "The rule's filter expression." }).exactOptional(),
})

export type UpdateRulesResponseData = z.infer<typeof UpdateRulesResponseDataSchema>

export const UpdateRulesResponseSchema = z.object({
  data: z.array(UpdateRulesResponseDataSchema).exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
  meta: z
    .object({ sent: z.string().exactOptional(), summary: z.object({}).exactOptional() })
    .exactOptional(),
})

export type UpdateRulesResponse = z.infer<typeof UpdateRulesResponseSchema>

export const UpdateScheduledBroadcastRequestSchema = z.strictObject({
  available_for_replay: z.boolean().meta({ description: 'Enable replay.' }).exactOptional(),
  chat_option: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description.' }).exactOptional(),
  is_locked: z.boolean().meta({ description: 'Lock the broadcast.' }).exactOptional(),
  locale: z.string().meta({ description: 'Locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({ description: 'If true, do not auto-publish at start; call POST .../live when ready.' })
    .exactOptional(),
  roll_forward: z
    .boolean()
    .meta({
      description: 'Deprecated: recurring schedules are being retired and `true` will be rejected.',
    })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Numeric scheduler id from create/list/get.' }),
  scheduled_end_ms: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'End time, ms since Unix epoch (decimal string).' }),
  scheduled_start_ms: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Start time, ms since Unix epoch (decimal string).' }),
  source_id: z
    .string()
    .meta({
      description:
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .regex(/^[0-9]{1,19}$/)
    .meta({ description: 'Pre-live slate media id (numeric string).' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title / status text.' }).exactOptional(),
})

export type UpdateScheduledBroadcastRequest = z.infer<typeof UpdateScheduledBroadcastRequestSchema>

export const UpdateScheduledBroadcastResponseDataSchema = z.object({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether replay is enabled.' })
    .exactOptional(),
  broadcast_id: z
    .string()
    .meta({ description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).' })
    .exactOptional(),
  chat_option: z
    .string()
    .meta({
      description:
        "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Optional description.' }).exactOptional(),
  locale: z.string().meta({ description: 'Optional locale.' }).exactOptional(),
  manual_publish: z
    .boolean()
    .meta({
      description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
    })
    .exactOptional(),
  recurring_schedule_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  scheduled_broadcast_id: z
    .string()
    .meta({ description: 'Numeric scheduler id. Required in the update request body.' })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
    })
    .exactOptional(),
  telecast_id: z
    .string()
    .meta({ description: 'Deprecated: always null for new schedules.' })
    .exactOptional(),
  thumbnail_media_id: z
    .string()
    .meta({ description: 'Optional pre-live slate media id.' })
    .exactOptional(),
  title: z.string().meta({ description: 'Broadcast title / status text.' }).exactOptional(),
})

export type UpdateScheduledBroadcastResponseData = z.infer<
  typeof UpdateScheduledBroadcastResponseDataSchema
>

export const UpdateScheduledBroadcastResponseSchema = z.object({
  data: UpdateScheduledBroadcastResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateScheduledBroadcastResponse = z.infer<
  typeof UpdateScheduledBroadcastResponseSchema
>

export const UpdateScheduledCallRequestSchema = z
  .union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any(), z.any()])
  .meta({
    description:
      'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
  })

export type UpdateScheduledCallRequest = z.infer<typeof UpdateScheduledCallRequestSchema>

export const UpdateScheduledCallResponseDataSchema = z.strictObject({
  updated: z
    .boolean()
    .meta({ description: 'Whether the scheduled call was changed.' })
    .exactOptional(),
})

export type UpdateScheduledCallResponseData = z.infer<typeof UpdateScheduledCallResponseDataSchema>

export const UpdateScheduledCallResponseSchema = z.object({
  data: UpdateScheduledCallResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateScheduledCallResponse = z.infer<typeof UpdateScheduledCallResponseSchema>

export const UpdateSourceRequestSchema = z.strictObject({
  name: z.string().min(1).meta({ description: 'New label for the source.' }),
})

export type UpdateSourceRequest = z.infer<typeof UpdateSourceRequestSchema>

export const UpdateSourceResponseDataSchema = z.object({
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  region: z
    .string()
    .meta({
      description:
        'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
    })
    .exactOptional(),
  rtmp_url: z.string().meta({ description: 'Ingest URL.' }).exactOptional(),
  rtmps_url: z
    .string()
    .meta({
      description:
        "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
    })
    .exactOptional(),
})

export type UpdateSourceResponseData = z.infer<typeof UpdateSourceResponseDataSchema>

export const UpdateSourceResponseSchema = z.object({
  data: UpdateSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateSourceResponse = z.infer<typeof UpdateSourceResponseSchema>

export const UpdateUserBroadcastStateRequestSchema = z.object({
  chat_option: z
    .union([z.int(), z.string()])
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
    })
    .exactOptional(),
  locale: z.string().meta({ description: 'Broadcast language. `PUBLISH` only.' }).exactOptional(),
  should_not_tweet: z
    .union([z.boolean(), z.string(), z.int()])
    .meta({
      description:
        'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
    })
    .exactOptional(),
  state: z.string().meta({ description: '`PUBLISH` or `END`.' }),
  title: z.string().meta({ description: 'Broadcast title. `PUBLISH` only.' }).exactOptional(),
})

export type UpdateUserBroadcastStateRequest = z.infer<typeof UpdateUserBroadcastStateRequestSchema>

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = z.strictObject({
  available_for_replay: z
    .boolean()
    .meta({ description: 'Whether a replay is available.' })
    .exactOptional(),
  broadcast_id: z.string().meta({ description: 'Broadcast id.' }).exactOptional(),
  chat_option: z
    .int()
    .meta({
      description:
        "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
    })
    .exactOptional(),
  created_at_ms: z
    .string()
    .meta({ description: 'Creation time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  end_ms: z
    .string()
    .meta({ description: 'End time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  height: z.int().meta({ description: 'Video height in pixels.' }).exactOptional(),
  id: z.string().meta({ description: 'Broadcast id; equal to `broadcast_id`.' }),
  image_url: z.string().meta({ description: 'Thumbnail URL.' }).exactOptional(),
  image_url_medium: z.string().meta({ description: 'Medium thumbnail URL.' }).exactOptional(),
  image_url_small: z.string().meta({ description: 'Small thumbnail URL.' }).exactOptional(),
  is_high_latency: z
    .boolean()
    .meta({ description: 'Whether the broadcast is high latency.' })
    .exactOptional(),
  language: z.string().meta({ description: 'Broadcast language.' }).exactOptional(),
  media_id: z.string().meta({ description: 'Numeric media id from `media_key`.' }).exactOptional(),
  media_key: z
    .string()
    .meta({ description: "Media key of the broadcast's video." })
    .exactOptional(),
  scheduled_end_ms: z
    .string()
    .meta({ description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  scheduled_start_ms: z
    .string()
    .meta({ description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  start_ms: z
    .string()
    .meta({ description: 'Start time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description: '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Broadcast title.' }).exactOptional(),
  total_watched: z
    .string()
    .meta({ description: 'Total viewers (decimal string).' })
    .exactOptional(),
  total_watching: z
    .string()
    .meta({ description: 'Current viewers (decimal string).' })
    .exactOptional(),
  tweet_id: z
    .string()
    .meta({ description: 'Id of the Post announcing the broadcast.' })
    .exactOptional(),
  twitter_user_id: z.string().meta({ description: "Owner's user id." }).exactOptional(),
  updated_at_ms: z
    .string()
    .meta({ description: 'Last update time, milliseconds since Unix epoch (decimal string).' })
    .exactOptional(),
  width: z.int().meta({ description: 'Video width in pixels.' }).exactOptional(),
})

export type UpdateUserBroadcastStateResponseDataBroadcast = z.infer<
  typeof UpdateUserBroadcastStateResponseDataBroadcastSchema
>

export const UpdateUserBroadcastStateResponseDataSchema = z.object({
  broadcast: UpdateUserBroadcastStateResponseDataBroadcastSchema.meta({
    description: 'The published broadcast, on `PUBLISH`.',
  }).exactOptional(),
  success: z.boolean().meta({ description: '`true` once `END` succeeds.' }).exactOptional(),
  tweet_error: z
    .string()
    .meta({
      description:
        'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
    })
    .exactOptional(),
})

export type UpdateUserBroadcastStateResponseData = z.infer<
  typeof UpdateUserBroadcastStateResponseDataSchema
>

export const UpdateUserBroadcastStateResponseSchema = z.object({
  data: UpdateUserBroadcastStateResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateUserBroadcastStateResponse = z.infer<
  typeof UpdateUserBroadcastStateResponseSchema
>

export const UpdateUserSourceRequestSchema = z.strictObject({
  name: z.string().min(1).meta({ description: 'New label for the source.' }),
})

export type UpdateUserSourceRequest = z.infer<typeof UpdateUserSourceRequestSchema>

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type UpdateUserSourceResponseDataSourceCreationOrigin = z.infer<
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema
>

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = z.strictObject({
  name: z.string().meta({ description: 'Name, e.g. `PublicApi`.' }).exactOptional(),
  original_name: z
    .string()
    .meta({ description: 'Upper-case name, e.g. `PUBLIC_API`.' })
    .exactOptional(),
  value: z.int().meta({ description: 'Numeric value.' }).exactOptional(),
})

export type UpdateUserSourceResponseDataSourceVideoService = z.infer<
  typeof UpdateUserSourceResponseDataSourceVideoServiceSchema
>

export const UpdateUserSourceResponseDataSourceSchema = z.strictObject({
  creation_origin: UpdateUserSourceResponseDataSourceCreationOriginSchema.meta({
    description:
      'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  }).exactOptional(),
  creation_time: z
    .int()
    .meta({ description: 'Creation time, ms since Unix epoch.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Source id; also the RTMP stream key.' }),
  is360: z
    .boolean()
    .meta({ description: 'Whether the source streams 360° video.' })
    .exactOptional(),
  is_stream_active: z
    .boolean()
    .meta({ description: 'Whether an encoder is currently sending video to the source.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Label for the source.' }).exactOptional(),
  owner_id: z
    .int()
    .meta({
      description: "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
    })
    .exactOptional(),
  rtmp_region: z
    .string()
    .meta({
      description:
        'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
    })
    .exactOptional(),
  rtmp_stream_key: z.string().meta({ description: 'Stream key; equal to `id`.' }).exactOptional(),
  rtmp_url: z.string().meta({ description: 'RTMP ingest URL.' }).exactOptional(),
  rtmps_url: z.string().meta({ description: 'RTMPS ingest URL (port 443).' }).exactOptional(),
  video_service: UpdateUserSourceResponseDataSourceVideoServiceSchema.meta({
    description:
      'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  }).exactOptional(),
})

export type UpdateUserSourceResponseDataSource = z.infer<
  typeof UpdateUserSourceResponseDataSourceSchema
>

export const UpdateUserSourceResponseDataSchema = z.object({
  source: UpdateUserSourceResponseDataSourceSchema,
})

export type UpdateUserSourceResponseData = z.infer<typeof UpdateUserSourceResponseDataSchema>

export const UpdateUserSourceResponseSchema = z.object({
  data: UpdateUserSourceResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UpdateUserSourceResponse = z.infer<typeof UpdateUserSourceResponseSchema>

export const UploadComplianceJobSubmissionRequestSchema = z.strictObject({
  submission: z.file().meta({ description: 'The newline-delimited ID file, forwarded verbatim.' }),
})

export type UploadComplianceJobSubmissionRequest = z.infer<
  typeof UploadComplianceJobSubmissionRequestSchema
>

export const UploadComplianceJobSubmissionResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UploadComplianceJobSubmissionResponse = z.infer<
  typeof UploadComplianceJobSubmissionResponseSchema
>

export const UsersIdBlockRequestSchema = z.strictObject({
  target_user_id: z.string().regex(/^[0-9]{1,19}$/),
})

export type UsersIdBlockRequest = z.infer<typeof UsersIdBlockRequestSchema>

export const UsersIdBlockResponseDataSchema = z.object({
  blocking: z
    .boolean()
    .meta({ description: 'Indicates whether the user is blocked by the source user.' }),
})

export type UsersIdBlockResponseData = z.infer<typeof UsersIdBlockResponseDataSchema>

export const UsersIdBlockResponseSchema = z.object({
  data: UsersIdBlockResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UsersIdBlockResponse = z.infer<typeof UsersIdBlockResponseSchema>

export const UsersIdUnblockResponseDataSchema = z.object({
  blocking: z
    .boolean()
    .meta({ description: 'Indicates whether the source User is blocking the target User.' }),
})

export type UsersIdUnblockResponseData = z.infer<typeof UsersIdUnblockResponseDataSchema>

export const UsersIdUnblockResponseSchema = z.object({
  data: UsersIdUnblockResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type UsersIdUnblockResponse = z.infer<typeof UsersIdUnblockResponseSchema>

export const ValidateAccountActivitySubscriptionResponseDataSchema = z.object({
  subscribed: z.boolean().meta({ description: 'Whether the user has an active subscription.' }),
})

export type ValidateAccountActivitySubscriptionResponseData = z.infer<
  typeof ValidateAccountActivitySubscriptionResponseDataSchema
>

export const ValidateAccountActivitySubscriptionResponseSchema = z.object({
  data: ValidateAccountActivitySubscriptionResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ValidateAccountActivitySubscriptionResponse = z.infer<
  typeof ValidateAccountActivitySubscriptionResponseSchema
>

export const ValidateWebhooksResponseDataSchema = z.object({
  valid: z
    .boolean()
    .meta({ description: 'Indicates whether the CRC validation check was triggered.' }),
})

export type ValidateWebhooksResponseData = z.infer<typeof ValidateWebhooksResponseDataSchema>

export const ValidateWebhooksResponseSchema = z.object({
  data: ValidateWebhooksResponseDataSchema.exactOptional(),
  errors: z.array(ProblemSchema).exactOptional(),
})

export type ValidateWebhooksResponse = z.infer<typeof ValidateWebhooksResponseSchema>

export const WebhookConfigIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a WebhookConfig' })

export type WebhookConfigId = z.infer<typeof WebhookConfigIdSchema>

export const AnalyticsFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Analytics object.' }),
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.literal('author_id'))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const BroadcastChatMessageFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a BroadcastChatMessage object.' }),
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.literal('user_id'))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const BroadcastChatMuteFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.literal('end_at_ms'))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a BroadcastChatMute object.' }),
)
export const BroadcastFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Broadcast object.' }),
)
export const CallExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.literal('host_id'))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const CallFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'conversation_id',
            'created_at',
            'id',
            'join_policy',
            'join_url',
            'participant_count',
            'title',
            'viewer_may_join',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Call object.' }),
)
export const ChatConversationExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const ChatConversationFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatConversation object.' }),
)
export const ChatGroupInviteFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatGroupInvite object.' }),
)
export const ChatMessageEventFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatMessageEvent object.' }),
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'conversation_id',
            'conversation_key_events',
            'has_more_events',
            'message_events',
            'message_request_state',
            'participant_id',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatMessageRequestDetail object.' }),
)
export const ChatMessageRequestFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'conversation_id',
            'conversation_key_events',
            'encoded_message_create_event',
            'has_more_events',
            'message_events',
            'sender_id',
            'sender_recently_modified_profile',
            'social_proof_user_ids',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatMessageRequest object.' }),
)
export const ChatPinnedMessageFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.literal('encoded_event'))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatPinnedMessage object.' }),
)
export const ChatSettingsFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'allow_dms_from',
            'always_allow_dms_from_subscribers',
            'av_settings',
            'dm_quality_filter',
            'dm_receipt_settings',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ChatSettings object.' }),
)
export const CommunityFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'access',
            'created_at',
            'description',
            'id',
            'join_policy',
            'member_count',
            'name',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Community object.' }),
)
export const ComplianceJobFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ComplianceJob object.' }),
)
export const ConnectionFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'client_ip',
            'connected_at',
            'disconnect_reason',
            'disconnected_at',
            'endpoint_name',
            'id',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Connection object.' }),
)
export const DmEventExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(
        z.enum([
          'attachments.media_keys',
          'attachments.media_keys',
          'participant_ids',
          'referenced_posts',
          'sender_id',
        ]),
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const DmEventFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'attachments',
            'created_at',
            'dm_conversation_id',
            'entities',
            'event_type',
            'id',
            'text',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a DmEvent object.' }),
)
export const ListExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.literal('owner_id'))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const ListFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'created_at',
            'description',
            'follower_count',
            'id',
            'member_count',
            'name',
            'private',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a List object.' }),
)
export const MediaAnalyticsFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a MediaAnalytics object.' }),
)
export const MediaFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Media object.' }),
)
export const NewsFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a News object.' }),
)
export const NoteFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['id', 'info', 'scoring_status', 'status', 'test_result']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Note object.' }),
)
export const PersonalizedTrendFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['category', 'post_count', 'trend_name', 'trending_since']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a PersonalizedTrend object.' }),
)
export const PlaceFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'contained_within',
            'country',
            'country_code',
            'full_name',
            'geo',
            'id',
            'name',
            'place_type',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Place object.' }),
)
export const PollFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Poll object.' }),
)
export const PostExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(
        z.enum([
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
      )
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const PostFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Post object.' }),
)
export const PublicKeyFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'identity_public_key_signature',
            'juicebox_config',
            'public_key',
            'public_key_version',
            'signing_public_key',
            'user_id',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a PublicKey object.' }),
)
export const RulesCountFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'all_project_client_apps',
            'cap_per_client_app',
            'cap_per_project',
            'client_app_rules_count',
            'project_rules_count',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a RulesCount object.' }),
)
export const ScheduledCallExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.enum(['call_id', 'invitees', 'organizer_id']))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const ScheduledCallFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a ScheduledCall object.' }),
)
export const SpaceExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const SpaceFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Space object.' }),
)
export const TopicFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['description', 'id', 'name']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Topic object.' }),
)
export const TrendFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['trend_name', 'tweet_count']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Trend object.' }),
)
export const TrendLocationFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a TrendLocation object.' }),
)
export const UsageFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'cap_reset_day',
            'daily_client_app_usage',
            'daily_project_usage',
            'project_cap',
            'project_id',
            'project_usage',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a Usage object.' }),
)
export const UserExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z
      .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
      .min(1)
      .refine((val) => new Set(val).size === val.length),
  ),
)
export const UserFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a User object.' }),
)
export const WebhookConfigFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['created_at', 'id', 'url', 'valid']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a WebhookConfig object.' }),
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

export const get2AccountHandler = defineHandler({ response: GetDeveloperAccountResponseSchema })

export const post2AccountHandler = defineHandler({
  json: EnsureAccountRequestSchema,
  response: EnsureAccountResponseSchema,
})

export const get2AccountActivitySubscriptionsCountHandler = defineHandler({
  response: GetAccountActivitySubscriptionCountResponseSchema,
})

export const get2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler = defineHandler({
  param: z.object({ webhook_id: WebhookConfigIdSchema }),
  response: ValidateAccountActivitySubscriptionResponseSchema,
})

export const post2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler = defineHandler({
  param: z.object({ webhook_id: WebhookConfigIdSchema }),
  json: CreateAccountActivitySubscriptionRequestSchema,
  response: CreateAccountActivitySubscriptionResponseSchema,
})

export const get2AccountActivityWebhooksWebhookIdSubscriptionsAllListHandler = defineHandler({
  param: z.object({ webhook_id: WebhookConfigIdSchema }),
  response: GetAccountActivitySubscriptionsResponseSchema,
})

export const delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllHandler = defineHandler({
  param: z.object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }),
  response: DeleteAccountActivitySubscriptionResponseSchema,
})

export const get2ActivityStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ActivityStreamResponseSchema,
})

export const get2ActivitySubscriptionsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(1000)
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  }),
  response: GetActivitySubscriptionsResponseSchema,
})

export const post2ActivitySubscriptionsHandler = defineHandler({
  json: CreateActivitySubscriptionRequestSchema,
  response: CreateActivitySubscriptionResponseSchema,
})

export const delete2ActivitySubscriptionsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^[0-9]{1,19}$/))
        .min(1)
        .max(100),
    ),
  }),
  response: DeleteActivitySubscriptionsByIdsResponseSchema,
})

export const put2ActivitySubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscription_id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: UpdateActivitySubscriptionRequestSchema,
  response: UpdateActivitySubscriptionResponseSchema,
})

export const delete2ActivitySubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscription_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeleteActivitySubscriptionResponseSchema,
})

export const post2ArticlesDraftHandler = defineHandler({
  json: ArticleCreateDraftRequestSchema,
  response: ArticleCreateDraftResponseSchema,
})

export const post2ArticlesArticleIdPublishHandler = defineHandler({
  param: z.object({ article_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: ArticlePublishResponseSchema,
})

export const get2BotsHandler = defineHandler({
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetBotsResponseSchema,
})

export const post2BotsHandler = defineHandler({
  json: CreateBotRequestSchema,
  response: CreateBotResponseSchema,
})

export const put2BotsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: UpdateBotRequestSchema,
  response: UpdateBotResponseSchema,
})

export const delete2BotsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeleteBotResponseSchema,
})

export const post2BotsIdTokenHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: RotateBotTokenRequestSchema,
  response: RotateBotTokenResponseSchema,
})

export const delete2BotsIdTokenHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: RevokeBotTokenResponseSchema,
})

export const get2BroadcastsHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
          .min(1)
          .max(100),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'broadcast.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Broadcast object.' })
      .exactOptional(),
  }),
  response: ListBroadcastsResponseSchema,
})

export const post2BroadcastsHandler = defineHandler({
  json: CreateBroadcastRequestSchema,
  response: CreateBroadcastResponseSchema,
})

export const get2BroadcastsCategoriesHandler = defineHandler({
  response: ListLiveCategoriesResponseSchema,
})

export const get2BroadcastsChatModeratorsHandler = defineHandler({
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetChatModeratorsResponseSchema,
})

export const post2BroadcastsChatModeratorsHandler = defineHandler({
  json: AddChatModeratorRequestSchema,
  response: AddChatModeratorResponseSchema,
})

export const delete2BroadcastsChatModeratorsUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string().regex(/^[1-9][0-9]{0,18}$/) }),
  response: RemoveChatModeratorResponseSchema,
})

export const get2BroadcastsChatMutesHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'broadcast_chat_mute.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('end_at_ms'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a BroadcastChatMute object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('user_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetChatMutedUsersResponseSchema,
})

export const post2BroadcastsChatMutesHandler = defineHandler({
  json: MuteChatUserRequestSchema,
  response: MuteChatUserResponseSchema,
})

export const delete2BroadcastsChatMutesUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string().regex(/^[1-9][0-9]{0,18}$/) }),
  query: z.object({
    broadcast_id: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,24}$/)
      .exactOptional(),
  }),
  response: UnmuteChatUserResponseSchema,
})

export const get2BroadcastsScheduledHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    oldest_start_time: z.string().exactOptional(),
    newest_start_time: z.string().exactOptional(),
    pagination_token: z.string().exactOptional(),
  }),
  response: ListScheduledBroadcastsResponseSchema,
})

export const post2BroadcastsScheduledHandler = defineHandler({
  json: CreateScheduledBroadcastRequestSchema,
  response: CreateScheduledBroadcastResponseSchema,
})

export const get2BroadcastsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  response: GetScheduledBroadcastResponseSchema,
})

export const put2BroadcastsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: UpdateScheduledBroadcastRequestSchema,
  response: UpdateScheduledBroadcastResponseSchema,
})

export const delete2BroadcastsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({ roll_forward: z.stringbool().exactOptional() }),
  response: DeleteScheduledBroadcastResponseSchema,
})

export const post2BroadcastsScheduledIdLiveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  response: GoLiveScheduledBroadcastResponseSchema,
})

export const get2BroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({
    'broadcast.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Broadcast object.' })
      .exactOptional(),
  }),
  response: GetBroadcastResponseSchema,
})

export const put2BroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: UpdateBroadcastRequestSchema,
  response: UpdateBroadcastResponseSchema,
})

export const delete2BroadcastsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  response: DeleteBroadcastResponseSchema,
})

export const get2BroadcastsIdChatHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'broadcast_chat_message.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a BroadcastChatMessage object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('author_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetBroadcastChatResponseSchema,
})

export const post2BroadcastsIdChatHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: SendBroadcastChatRequestSchema,
  response: SendBroadcastChatResponseSchema,
})

export const post2BroadcastsIdChatMutesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: MuteBroadcastChatUserRequestSchema,
  response: MuteBroadcastChatUserResponseSchema,
})

export const delete2BroadcastsIdChatMutesUserIdHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
    user_id: z.string().regex(/^[1-9][0-9]{0,18}$/),
  }),
  response: UnmuteBroadcastChatUserResponseSchema,
})

export const delete2BroadcastsIdChatMessageIdHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
    message_id: z.string().regex(/^[0-9]{1,19}$/),
  }),
  response: DeleteBroadcastChatMessageResponseSchema,
})

export const put2BroadcastsIdStateHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: UpdateBroadcastStateRequestSchema,
  response: UpdateBroadcastStateResponseSchema,
})

export const post2CallsHandler = defineHandler({
  json: CreateCallRequestSchema,
  response: CreateCallResponseSchema,
})

export const get2CallsScheduledHandler = defineHandler({
  query: z.object({
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    'scheduled_call.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ScheduledCall object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['call_id', 'invitees', 'organizer_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'call.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Call object.' })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: ListScheduledCallsResponseSchema,
})

export const post2CallsScheduledHandler = defineHandler({
  json: ScheduleCallRequestSchema,
  response: ScheduleCallResponseSchema,
})

export const get2CallsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    'scheduled_call.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ScheduledCall object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['call_id', 'invitees', 'organizer_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'call.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Call object.' })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetScheduledCallResponseSchema,
})

export const put2CallsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: UpdateScheduledCallRequestSchema,
  response: UpdateScheduledCallResponseSchema,
})

export const delete2CallsScheduledIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    scope: z.enum(['all', 'this', 'this_and_following']).exactOptional(),
    occurrence_start_time: z.iso.datetime({ offset: true }).exactOptional(),
    notify_invitees: z.stringbool().exactOptional(),
  }),
  response: CancelScheduledCallResponseSchema,
})

export const post2CallsScheduledIdRsvpHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: RespondToScheduledCallRequestSchema,
  response: RespondToScheduledCallResponseSchema,
})

export const get2CallsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }),
  query: z.object({
    'call.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'conversation_id',
              'created_at',
              'id',
              'join_policy',
              'join_url',
              'participant_count',
              'title',
              'viewer_may_join',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Call object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('host_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetCallResponseSchema,
})

export const post2CallsIdJoinHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }),
  json: JoinCallRequestSchema,
  response: JoinCallResponseSchema,
})

export const post2CallsIdLeaveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }),
  response: LeaveCallResponseSchema,
})

export const get2ChatConversationsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(200)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    unread_only: z.stringbool().default(false).exactOptional(),
    type: z.enum(['direct', 'group']).exactOptional(),
    is_archived: z.stringbool().exactOptional(),
    is_muted: z.stringbool().exactOptional(),
    participant_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().regex(/^[0-9]{1,19}$/))
          .min(1)
          .max(10)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    participant_query: z.string().min(1).max(50).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'chat_conversation.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatConversation object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetChatConversationsResponseSchema,
})

export const post2ChatConversationsGroupHandler = defineHandler({
  json: CreateChatConversationRequestSchema,
  response: CreateChatConversationResponseSchema,
})

export const post2ChatConversationsGroupInitializeHandler = defineHandler({
  response: InitializeChatGroupResponseSchema,
})

export const get2ChatConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  query: z.object({
    'chat_conversation.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatConversation object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetChatConversationResponseSchema,
})

export const put2ChatConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: UpdateChatGroupRequestSchema,
  response: UpdateChatGroupResponseSchema,
})

export const delete2ChatConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: DeleteChatConversationLegacyRequestSchema,
  response: DeleteChatConversationLegacyResponseSchema,
})

export const get2ChatConversationsIdAdminRequestsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  query: z.object({
    pagination_token: z.string().exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetChatGroupAdminRequestsResponseSchema,
})

export const post2ChatConversationsIdAdminRequestsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: CreateChatGroupAdminRequestRequestSchema,
  response: CreateChatGroupAdminRequestResponseSchema,
})

export const post2ChatConversationsIdAdminRequestsUserIdApproveHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^g[0-9]{1,19}$/),
    user_id: z.string().regex(/^[0-9]{1,19}$/),
  }),
  json: ApproveChatGroupAdminRequestRequestSchema,
  response: ApproveChatGroupAdminRequestResponseSchema,
})

export const post2ChatConversationsIdAdminRequestsUserIdRejectHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^g[0-9]{1,19}$/),
    user_id: z.string().regex(/^[0-9]{1,19}$/),
  }),
  json: RejectChatGroupAdminRequestRequestSchema,
  response: RejectChatGroupAdminRequestResponseSchema,
})

export const put2ChatConversationsIdAdminSettingsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: UpdateChatGroupAdminSettingsRequestSchema,
  response: UpdateChatGroupAdminSettingsResponseSchema,
})

export const post2ChatConversationsIdAdminsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: AddChatGroupAdminsRequestSchema,
  response: AddChatGroupAdminsResponseSchema,
})

export const post2ChatConversationsIdAdminsRemoveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: RemoveChatGroupAdminsRequestSchema,
  response: RemoveChatGroupAdminsResponseSchema,
})

export const post2ChatConversationsIdArchiveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: ArchiveChatConversationRequestSchema,
  response: ArchiveChatConversationResponseSchema,
})

export const delete2ChatConversationsIdArchiveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: UnarchiveChatConversationLegacyRequestSchema,
  response: UnarchiveChatConversationLegacyResponseSchema,
})

export const post2ChatConversationsIdDeleteHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: DeleteChatConversationRequestSchema,
  response: DeleteChatConversationResponseSchema,
})

export const get2ChatConversationsIdEventsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'chat_message_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatMessageEvent object.' })
      .exactOptional(),
  }),
  response: GetChatConversationEventsResponseSchema,
})

export const post2ChatConversationsIdInviteHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: EnableChatGroupInviteRequestSchema,
  response: EnableChatGroupInviteResponseSchema,
})

export const post2ChatConversationsIdInviteDisableHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: DisableChatGroupInviteRequestSchema,
  response: DisableChatGroupInviteResponseSchema,
})

export const get2ChatConversationsIdInvitesTokenHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^g[0-9]{1,19}$/),
    token: z.string().regex(/^[A-Za-z0-9_-]{10}$/),
  }),
  query: z.object({
    'chat_group_invite.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatGroupInvite object.' })
      .exactOptional(),
  }),
  response: GetChatGroupInviteResponseSchema,
})

export const post2ChatConversationsIdJoinRequestsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: CreateChatGroupJoinRequestRequestSchema,
  response: CreateChatGroupJoinRequestResponseSchema,
})

export const post2ChatConversationsIdJoinRequestsRejectHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) }),
  json: RejectChatGroupJoinRequestsRequestSchema,
  response: RejectChatGroupJoinRequestsResponseSchema,
})

export const post2ChatConversationsIdKeysHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: AddConversationKeysRequestSchema,
  response: AddConversationKeysResponseSchema,
})

export const post2ChatConversationsIdMembersHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: AddChatGroupMembersRequestSchema,
  response: AddChatGroupMembersResponseSchema,
})

export const post2ChatConversationsIdMembersRemoveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: RemoveChatGroupMembersRequestSchema,
  response: RemoveChatGroupMembersResponseSchema,
})

export const put2ChatConversationsIdMessageTtlHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: UpdateChatConversationMessageTtlRequestSchema,
  response: UpdateChatConversationMessageTtlResponseSchema,
})

export const post2ChatConversationsIdMessageTtlRemoveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: DeleteChatConversationMessageTtlRequestSchema,
  response: DeleteChatConversationMessageTtlResponseSchema,
})

export const post2ChatConversationsIdMessagesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: SendChatMessageRequestSchema,
  response: SendChatMessageResponseSchema,
})

export const post2ChatConversationsIdMessagesDeleteHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: DeleteChatMessagesRequestSchema,
  response: DeleteChatMessagesResponseSchema,
})

export const post2ChatConversationsIdMuteHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: MuteChatConversationRequestSchema,
  response: MuteChatConversationResponseSchema,
})

export const get2ChatConversationsIdPinnedMessagesHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  query: z.object({
    pagination_token: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    'chat_pinned_message.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('encoded_event'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatPinnedMessage object.' })
      .exactOptional(),
  }),
  response: GetChatConversationPinnedMessagesResponseSchema,
})

export const post2ChatConversationsIdReadHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: MarkChatConversationReadRequestSchema,
  response: MarkChatConversationReadResponseSchema,
})

export const put2ChatConversationsIdScreenCaptureHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: UpdateChatConversationScreenCaptureRequestSchema,
  response: UpdateChatConversationScreenCaptureResponseSchema,
})

export const post2ChatConversationsIdTypingHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  response: SendChatTypingIndicatorResponseSchema,
})

export const post2ChatConversationsIdUnarchiveHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: UnarchiveChatConversationRequestSchema,
  response: UnarchiveChatConversationResponseSchema,
})

export const post2ChatConversationsIdUnmuteHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  json: UnmuteChatConversationRequestSchema,
  response: UnmuteChatConversationResponseSchema,
})

export const post2ChatConversationsIdUnreadHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
  response: MarkChatConversationUnreadResponseSchema,
})

export const post2ChatMediaUploadInitializeHandler = defineHandler({
  json: ChatMediaUploadInitializeRequestSchema,
  response: ChatMediaUploadInitializeResponseSchema,
})

export const post2ChatMediaUploadIdAppendHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.strictObject({
    conversation_id: z
      .string()
      .meta({ description: 'The XChat conversation the upload belongs to.' }),
    media: z
      .union([z.file(), z.string()])
      .meta({
        description:
          'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      }),
    media_hash_key: z
      .string()
      .meta({ description: 'The media hash key returned by the initialize step.' }),
    segment_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(999),
      )
      .meta({ description: 'The index of this segment in the upload sequence.' }),
  }),
  json: ChatMediaUploadAppendRequestSchema,
  response: ChatMediaUploadAppendResponseSchema,
})

export const post2ChatMediaUploadIdFinalizeHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: ChatMediaUploadFinalizeRequestSchema,
  response: ChatMediaUploadFinalizeResponseSchema,
})

export const get2ChatMediaIdMediaHashKeyHandler = defineHandler({
  param: z.object({
    id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    media_hash_key: z.string().regex(/^[a-zA-Z0-9]{1,50}$/),
  }),
})

export const get2ChatMessageRequestsHandler = defineHandler({
  query: z.object({
    inbox_type: z.enum(['you_may_know', 'low_quality']).default('you_may_know').exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z
      .string()
      .regex(/^[0-9]{1,10}$/)
      .exactOptional(),
    'chat_message_request.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'conversation_id',
              'conversation_key_events',
              'encoded_message_create_event',
              'has_more_events',
              'message_events',
              'sender_id',
              'sender_recently_modified_profile',
              'social_proof_user_ids',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatMessageRequest object.' })
      .exactOptional(),
  }),
  response: GetChatMessageRequestsResponseSchema,
})

export const get2ChatMessageRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
  query: z.object({
    'chat_message_request_detail.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'conversation_id',
              'conversation_key_events',
              'has_more_events',
              'message_events',
              'message_request_state',
              'participant_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatMessageRequestDetail object.' })
      .exactOptional(),
  }),
  response: GetChatMessageRequestResponseSchema,
})

export const post2ChatMessageRequestsIdAcceptHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
  response: AcceptChatMessageRequestResponseSchema,
})

export const get2ChatSettingsHandler = defineHandler({
  query: z.object({
    'chat_settings.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'allow_dms_from',
              'always_allow_dms_from_subscribers',
              'av_settings',
              'dm_quality_filter',
              'dm_receipt_settings',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ChatSettings object.' })
      .exactOptional(),
  }),
  response: GetChatSettingsResponseSchema,
})

export const put2ChatSettingsHandler = defineHandler({
  json: UpdateChatSettingsRequestSchema,
  response: UpdateChatSettingsResponseSchema,
})

export const get2CommunitiesSearchHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(4096),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(100),
      )
      .default(10)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'community.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'access',
              'created_at',
              'description',
              'id',
              'join_policy',
              'member_count',
              'name',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Community object.' })
      .exactOptional(),
  }),
  response: SearchCommunitiesResponseSchema,
})

export const get2CommunitiesIdHandler = defineHandler({
  param: z.object({ id: CommunityIdSchema }),
  query: z.object({
    'community.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'access',
              'created_at',
              'description',
              'id',
              'join_policy',
              'member_count',
              'name',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Community object.' })
      .exactOptional(),
  }),
  response: GetCommunitiesByIdResponseSchema,
})

export const get2ComplianceJobsHandler = defineHandler({
  query: z.object({
    type: z.enum(['tweets', 'users']),
    status: z.enum(['created', 'in_progress', 'failed', 'complete']).exactOptional(),
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
  response: GetComplianceJobsResponseSchema,
})

export const post2ComplianceJobsHandler = defineHandler({
  query: z.object({
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
  json: CreateComplianceJobsRequestSchema,
  response: CreateComplianceJobsResponseSchema,
})

export const get2ComplianceJobsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
  response: GetComplianceJobsByIdResponseSchema,
})

export const delete2ComplianceJobsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
  response: DeleteComplianceJobsByIdResponseSchema,
})

export const get2ComplianceJobsIdDownloadHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    token: z.string(),
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
})

export const put2ComplianceJobsIdUploadHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    token: z.string(),
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a ComplianceJob object.' })
      .exactOptional(),
  }),
  response: UploadComplianceJobSubmissionResponseSchema,
})

export const get2ConnectionsHandler = defineHandler({
  query: z.object({
    status: z.enum(['active', 'inactive', 'all']).default('active').exactOptional(),
    endpoints: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'filtered_stream',
              'sample_stream',
              'sample10_stream',
              'firehose_stream',
              'tweets_compliance_stream',
              'users_compliance_stream',
              'tweet_label_stream',
              'firehose_stream_lang_en',
              'firehose_stream_lang_ja',
              'firehose_stream_lang_ko',
              'firehose_stream_lang_pt',
              'likes_firehose_stream',
              'likes_sample10_stream',
              'likes_compliance_stream',
            ]),
          )
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'connection.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'client_ip',
              'connected_at',
              'disconnect_reason',
              'disconnected_at',
              'endpoint_name',
              'id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Connection object.' })
      .exactOptional(),
  }),
  response: GetConnectionHistoryResponseSchema,
})

export const delete2ConnectionsHandler = defineHandler({
  json: DeleteConnectionsByUuidsRequestSchema,
  response: DeleteConnectionsByUuidsResponseSchema,
})

export const delete2ConnectionsAllHandler = defineHandler({
  response: DeleteAllConnectionsResponseSchema,
})

export const delete2ConnectionsEndpointIdHandler = defineHandler({
  param: z.object({
    endpoint_id: z.enum([
      'filtered_stream',
      'sample_stream',
      'sample10_stream',
      'firehose_stream',
      'tweets_compliance_stream',
      'users_compliance_stream',
      'tweet_label_stream',
      'firehose_stream_lang_en',
      'firehose_stream_lang_ja',
      'firehose_stream_lang_ko',
      'firehose_stream_lang_pt',
      'likes_firehose_stream',
      'likes_sample10_stream',
      'likes_compliance_stream',
    ]),
  }),
  response: DeleteConnectionsByEndpointResponseSchema,
})

export const post2DmConversationsHandler = defineHandler({
  json: CreateDirectMessagesConversationRequestSchema,
  response: CreateDirectMessagesConversationResponseSchema,
})

export const get2DmConversationsMediaDmIdMediaIdResourceIdHandler = defineHandler({
  param: z.object({ dm_id: z.string(), media_id: z.string(), resource_id: z.string() }),
})

export const get2DmConversationsWithParticipantIdDmEventsHandler = defineHandler({
  param: z.object({ participant_id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a DmEvent object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetDirectMessagesEventsByParticipantIdResponseSchema,
})

export const post2DmConversationsWithParticipantIdMessagesHandler = defineHandler({
  param: z.object({ participant_id: z.string().regex(/^[0-9]{1,19}$/) }),
  json: CreateDirectMessagesByParticipantIdRequestSchema,
  response: CreateDirectMessagesByParticipantIdResponseSchema,
})

export const post2DmConversationsDmConversationIdMessagesHandler = defineHandler({
  param: z.object({ dm_conversation_id: z.string() }),
  json: CreateDirectMessagesByConversationIdRequestSchema,
  response: CreateDirectMessagesByConversationIdResponseSchema,
})

export const get2DmConversationsIdDmEventsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a DmEvent object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetDirectMessagesEventsByConversationIdResponseSchema,
})

export const get2DmEventsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a DmEvent object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetDirectMessagesEventsResponseSchema,
})

export const get2DmEventsEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'entities',
              'event_type',
              'id',
              'text',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a DmEvent object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'attachments.media_keys',
              'participant_ids',
              'referenced_posts',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetDirectMessagesEventsByIdResponseSchema,
})

export const delete2DmEventsEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeleteDirectMessagesEventsResponseSchema,
})

export const get2LikesComplianceStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamLikesComplianceResponseSchema,
})

export const get2LikesFirehoseStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(20),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'like_with_tweet_author.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments_media_keys',
              'created_at',
              'id',
              'liked_tweet_author_id',
              'liked_tweet_id',
              'timestamp_ms',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: StreamLikesFirehoseResponseSchema,
})

export const get2LikesSample10StreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'like_with_tweet_author.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments_media_keys',
              'created_at',
              'id',
              'liked_tweet_author_id',
              'liked_tweet_id',
              'timestamp_ms',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: StreamLikesSample10ResponseSchema,
})

export const post2ListsHandler = defineHandler({
  json: CreateListsRequestSchema,
  response: CreateListsResponseSchema,
})

export const get2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a List object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetListsByIdResponseSchema,
})

export const put2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  json: UpdateListsRequestSchema,
  response: UpdateListsResponseSchema,
})

export const delete2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  response: DeleteListsResponseSchema,
})

export const get2ListsIdFollowersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetListsFollowersResponseSchema,
})

export const get2ListsIdMembersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetListsMembersResponseSchema,
})

export const post2ListsIdMembersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  json: AddListsMemberRequestSchema,
  response: AddListsMemberResponseSchema,
})

export const delete2ListsIdMembersUserIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema, user_id: UserIdSchema }),
  response: RemoveListsMemberByUserIdResponseSchema,
})

export const get2ListsIdTweetsHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetListsPostsResponseSchema,
})

export const get2MediaHandler = defineHandler({
  query: z.object({
    media_keys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
        .min(1)
        .max(100),
    ),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetMediaByMediaKeysResponseSchema,
})

export const post2MediaAmplifyPostsHandler = defineHandler({
  json: AddPostToAmplifyProgramsRequestSchema,
  response: AddPostToAmplifyProgramsResponseSchema,
})

export const get2MediaAmplifyProgramsHandler = defineHandler({
  response: GetAmplifyProgramsResponseSchema,
})

export const get2MediaAmplifyProgramsProgramIdHandler = defineHandler({
  param: z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }),
  response: GetAmplifyProgramResponseSchema,
})

export const get2MediaAmplifyProgramsProgramIdPostsHandler = defineHandler({
  param: z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) }),
  response: GetAmplifyProgramPostsResponseSchema,
})

export const get2MediaAnalyticsHandler = defineHandler({
  query: z.object({
    media_keys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
        .min(1)
        .max(100),
    ),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    granularity: z.enum(['hourly', 'daily', 'total']).default('daily').exactOptional(),
    'media_analytics.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a MediaAnalytics object.' })
      .exactOptional(),
  }),
  response: GetMediaAnalyticsResponseSchema,
})

export const post2MediaLibraryHandler = defineHandler({
  json: AddMediaToLibraryRequestSchema,
  response: AddMediaToLibraryResponseSchema,
})

export const get2MediaLibraryCategoriesHandler = defineHandler({
  query: z.object({
    lang: z
      .string()
      .regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)
      .exactOptional(),
  }),
  response: GetMediaLibraryCategoriesResponseSchema,
})

export const put2MediaLibraryMediaKeyHandler = defineHandler({
  param: z.object({ media_key: z.string().regex(/^[0-9]+_[0-9]+$/) }),
  json: UpdateMediaInLibraryRequestSchema,
  response: UpdateMediaInLibraryResponseSchema,
})

export const delete2MediaLibraryMediaKeyHandler = defineHandler({
  param: z.object({ media_key: z.string().regex(/^[0-9]+_[0-9]+$/) }),
  json: RemoveMediaFromLibraryRequestSchema,
  response: RemoveMediaFromLibraryResponseSchema,
})

export const post2MediaMetadataHandler = defineHandler({
  json: CreateMediaMetadataRequestSchema,
  response: CreateMediaMetadataResponseSchema,
})

export const post2MediaSubtitlesHandler = defineHandler({
  json: CreateMediaSubtitlesRequestSchema,
  response: CreateMediaSubtitlesResponseSchema,
})

export const delete2MediaSubtitlesHandler = defineHandler({
  json: DeleteMediaSubtitlesRequestSchema,
  response: DeleteMediaSubtitlesResponseSchema,
})

export const get2MediaUploadHandler = defineHandler({
  query: z.object({ media_id: MediaIdSchema, command: z.literal('STATUS').exactOptional() }),
  response: GetMediaUploadStatusResponseSchema,
})

export const post2MediaUploadHandler = defineHandler({
  form: MediaUploadRequestSchema,
  json: MediaUploadRequestSchema,
  response: MediaUploadResponseSchema,
})

export const post2MediaUploadInitializeHandler = defineHandler({
  json: InitializeMediaUploadRequestSchema,
  response: InitializeMediaUploadResponseSchema,
})

export const post2MediaUploadIdAppendHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  form: z.strictObject({
    media: z
      .union([z.file(), z.string()])
      .meta({
        description:
          'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      }),
    segment_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(9999),
      )
      .meta({ description: "The segment's position in the file, counting from 0." }),
  }),
  json: AppendMediaUploadRequestSchema,
  response: AppendMediaUploadResponseSchema,
})

export const post2MediaUploadIdFinalizeHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: FinalizeMediaUploadResponseSchema,
})

export const get2MediaMediaKeyHandler = defineHandler({
  param: z.object({ media_key: z.string().regex(/^([0-9]+)_([0-9]+)$/) }),
  query: z.object({
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
  }),
  response: GetMediaByMediaKeyResponseSchema,
})

export const get2NewsSearchHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(2048),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    max_age_hours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(720),
      )
      .default(168)
      .exactOptional(),
    'news.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a News object.' })
      .exactOptional(),
  }),
  response: SearchNewsResponseSchema,
})

export const get2NewsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    'news.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a News object.' })
      .exactOptional(),
  }),
  response: GetNewsResponseSchema,
})

export const post2NotesHandler = defineHandler({
  json: CreateCommunityNotesRequestSchema,
  response: CreateCommunityNotesResponseSchema,
})

export const post2NotesEvaluateHandler = defineHandler({
  json: EvaluateCommunityNotesRequestSchema,
  response: EvaluateCommunityNotesResponseSchema,
})

export const get2NotesSearchNotesWrittenHandler = defineHandler({
  query: z.object({
    test_mode: z.stringbool(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'note.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['id', 'info', 'scoring_status', 'status', 'test_result']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Note object.' })
      .exactOptional(),
  }),
  response: SearchCommunityNotesWrittenResponseSchema,
})

export const get2NotesSearchPostsEligibleForNotesHandler = defineHandler({
  query: z.object({
    test_mode: z.stringbool(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    post_selection: z.string().exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: SearchEligiblePostsResponseSchema,
})

export const delete2NotesIdHandler = defineHandler({
  param: z.object({ id: NoteIdSchema }),
  response: DeleteCommunityNotesResponseSchema,
})

export const get2OpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const get2PostsDraftsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    pagination_token: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
  }),
  response: GetPostDraftsResponseSchema,
})

export const post2PostsDraftsHandler = defineHandler({
  json: CreatePostDraftRequestSchema,
  response: CreatePostDraftResponseSchema,
})

export const delete2PostsDraftsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeletePostDraftResponseSchema,
})

export const get2RegionHandler = defineHandler({ response: GetRegionResponseSchema })

export const get2SourcesHandler = defineHandler({ response: ListSourcesResponseSchema })

export const post2SourcesHandler = defineHandler({
  json: CreateSourceRequestSchema,
  response: CreateSourceResponseSchema,
})

export const get2SourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetSourceResponseSchema,
})

export const put2SourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateSourceRequestSchema,
  response: UpdateSourceResponseSchema,
})

export const delete2SourcesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DeleteSourceResponseSchema,
})

export const get2SourcesIdStreamKeyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetSourceStreamKeyResponseSchema,
})

export const get2SpacesHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
        .min(1)
        .max(100),
    ),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Space object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Topic object.' })
      .exactOptional(),
  }),
  response: GetSpacesByIdsResponseSchema,
})

export const get2SpacesByCreatorIdsHandler = defineHandler({
  query: z.object({
    user_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^[0-9]{1,19}$/))
        .min(1)
        .max(100),
    ),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Space object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Topic object.' })
      .exactOptional(),
  }),
  response: GetSpacesByCreatorIdsResponseSchema,
})

export const get2SpacesSearchHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(2048),
    state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Space object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Topic object.' })
      .exactOptional(),
  }),
  response: SearchSpacesResponseSchema,
})

export const get2SpacesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Space object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Topic object.' })
      .exactOptional(),
  }),
  response: GetSpacesByIdResponseSchema,
})

export const get2SpacesIdBuyersHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetSpacesBuyersResponseSchema,
})

export const get2SpacesIdTweetsHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetSpacesPostsResponseSchema,
})

export const get2TrendsByWoeidWoeidHandler = defineHandler({
  param: z.object({
    woeid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    max_trends: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    'trend.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['trend_name', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Trend object.' })
      .exactOptional(),
  }),
  response: GetTrendsByWoeidResponseSchema,
})

export const get2TrendsLocationsHandler = defineHandler({
  query: z.object({
    'trend_location.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a TrendLocation object.' })
      .exactOptional(),
  }),
  response: GetTrendsLocationsResponseSchema,
})

export const get2TweetsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PostIdSchema).min(1).max(100),
    ),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetPostsByIdsResponseSchema,
})

export const post2TweetsHandler = defineHandler({
  json: CreatePostsRequestSchema,
  response: CreatePostsResponseSchema,
})

export const get2TweetsAnalyticsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AnalyticsIdSchema).min(1).max(100),
    ),
    start_time: z.iso.datetime({ offset: true }),
    end_time: z.iso.datetime({ offset: true }),
    granularity: z.enum(['hourly', 'weekly', 'daily', 'total']).default('total').exactOptional(),
    'analytics.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Analytics object.' })
      .exactOptional(),
  }),
  response: GetPostsAnalyticsResponseSchema,
})

export const get2TweetsComplianceStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(4),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsComplianceResponseSchema,
})

export const get2TweetsCountsAllHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(4096),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
    'search_count.fields': z.string().exactOptional(),
  }),
  response: GetPostsCountsAllResponseSchema,
})

export const get2TweetsCountsRecentHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(4096),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
    'search_count.fields': z.string().exactOptional(),
  }),
  response: GetPostsCountsRecentResponseSchema,
})

export const get2TweetsFirehoseStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(20),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsFirehoseResponseSchema,
})

export const get2TweetsFirehoseStreamLangEnHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(8),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsFirehoseEnResponseSchema,
})

export const get2TweetsFirehoseStreamLangJaHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsFirehoseJaResponseSchema,
})

export const get2TweetsFirehoseStreamLangKoHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsFirehoseKoResponseSchema,
})

export const get2TweetsFirehoseStreamLangPtHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsFirehosePtResponseSchema,
})

export const get2TweetsLabelStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamLabelsComplianceResponseSchema,
})

export const get2TweetsSampleStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: StreamPostsSampleResponseSchema,
})

export const get2TweetsSample10StreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamPostsSample10ResponseSchema,
})

export const get2TweetsSearchAllHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(4096),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(500),
      )
      .default(10)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: SearchPostsAllResponseSchema,
})

export const get2TweetsSearchRecentHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(4096),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(100),
      )
      .default(10)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: SearchPostsRecentResponseSchema,
})

export const get2TweetsSearchStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article',
              'attachments',
              'author_id',
              'card_uri',
              'community_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'display_text_range',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'matched_media_notes',
              'media_metadata',
              'non_public_metrics',
              'note_request_suggestions',
              'note_tweet',
              'organic_metrics',
              'paid_partnership',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'scopes',
              'source',
              'suggested_source_links',
              'suggested_source_links_with_counts',
              'text',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'article.cover_media',
              'article.media_entities',
              'attachments.media_keys',
              'attachments.media_source_tweet',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'entities.note.mentions.username',
              'referenced_tweets.id',
              'referenced_tweets.id.attachments.media_keys',
              'referenced_tweets.id.author_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'affiliation',
              'confirmed_email',
              'connection_status',
              'created_at',
              'description',
              'entities',
              'id',
              'is_identity_verified',
              'location',
              'most_recent_tweet_id',
              'name',
              'parody',
              'pinned_tweet_id',
              'profile_banner_url',
              'profile_image_url',
              'protected',
              'public_metrics',
              'receives_your_dm',
              'subscription',
              'subscription_type',
              'url',
              'username',
              'verified',
              'verified_followers_count',
              'verified_type',
              'withheld',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: StreamPostsResponseSchema,
})

export const get2TweetsSearchStreamRulesHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[0-9]{1,19}$/)).max(1000),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(1000)
      .exactOptional(),
    pagination_token: z.string().length(16).exactOptional(),
  }),
  response: GetRulesResponseSchema,
})

export const post2TweetsSearchStreamRulesHandler = defineHandler({
  query: z.object({
    dry_run: z.stringbool().exactOptional(),
    delete_all: z.stringbool().exactOptional(),
  }),
  json: UpdateRulesRequestSchema,
  response: UpdateRulesResponseSchema,
})

export const get2TweetsSearchStreamRulesCountsHandler = defineHandler({
  query: z.object({ 'rules_count.fields': z.string().exactOptional() }),
  response: GetRuleCountsResponseSchema,
})

export const get2TweetsSearchWebhooksHandler = defineHandler({
  response: GetWebhooksStreamLinksResponseSchema,
})

export const post2TweetsSearchWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: CreateWebhooksStreamLinkResponseSchema,
})

export const delete2TweetsSearchWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeleteWebhooksStreamLinkResponseSchema,
})

export const get2TweetsIdHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  query: z.object({
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetPostsByIdResponseSchema,
})

export const delete2TweetsIdHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  response: DeletePostsResponseSchema,
})

export const get2TweetsIdLikingUsersHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetPostsLikingUsersResponseSchema,
})

export const get2TweetsIdQuoteTweetsHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetPostsQuotedPostsResponseSchema,
})

export const get2TweetsIdRetweetedByHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetPostsRepostedByResponseSchema,
})

export const get2TweetsIdRetweetsHandler = defineHandler({
  param: z.object({ id: PostIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetPostsRepostsResponseSchema,
})

export const put2TweetsTweetIdHiddenHandler = defineHandler({
  param: z.object({ tweet_id: PostIdSchema }),
  json: HidePostsReplyRequestSchema,
  response: HidePostsReplyResponseSchema,
})

export const get2UsageCreditsHandler = defineHandler({ response: GetUsageCreditsResponseSchema })

export const get2UsageTweetsHandler = defineHandler({
  query: z.object({
    days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(90),
      )
      .default(7)
      .exactOptional(),
    'usage.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'cap_reset_day',
              'daily_client_app_usage',
              'daily_project_usage',
              'project_cap',
              'project_id',
              'project_usage',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Usage object.' })
      .exactOptional(),
  }),
  response: GetUsageResponseSchema,
})

export const get2UsersHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(UserIdSchema).min(1).max(100),
    ),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersByIdsResponseSchema,
})

export const get2UsersByHandler = defineHandler({
  query: z.object({
    usernames: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^[A-Za-z0-9_]{1,15}$/))
        .min(1)
        .max(100),
    ),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersByUsernamesResponseSchema,
})

export const get2UsersByUsernameUsernameHandler = defineHandler({
  param: z.object({ username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/) }),
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersByUsernameResponseSchema,
})

export const get2UsersComplianceStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(4),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: StreamUsersComplianceResponseSchema,
})

export const get2UsersMeHandler = defineHandler({
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersMeResponseSchema,
})

export const get2UsersMeFollowersHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersMeFollowersResponseSchema,
})

export const get2UsersMeFollowingHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersMeFollowingResponseSchema,
})

export const get2UsersPersonalizedTrendsHandler = defineHandler({
  query: z.object({
    'personalized_trend.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['category', 'post_count', 'trend_name', 'trending_since']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a PersonalizedTrend object.' })
      .exactOptional(),
  }),
  response: GetTrendsPersonalizedTrendsResponseSchema,
})

export const get2UsersPublicKeysHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PublicKeyIdSchema).min(1).max(100),
    ),
    'public_key.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'identity_public_key_signature',
              'juicebox_config',
              'public_key',
              'public_key_version',
              'signing_public_key',
              'user_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a PublicKey object.' })
      .exactOptional(),
  }),
  response: GetUsersPublicKeysResponseSchema,
})

export const get2UsersRepostsOfMeHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersRepostsOfMeResponseSchema,
})

export const get2UsersSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .regex(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
      .max(50),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    next_token: z.string().min(1).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: SearchUsersResponseSchema,
})

export const get2UsersIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersByIdResponseSchema,
})

export const get2UsersIdAffiliatesHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersAffiliatesResponseSchema,
})

export const get2UsersIdBlockingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersBlockingResponseSchema,
})

export const post2UsersIdBlockingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: UsersIdBlockRequestSchema,
  response: UsersIdBlockResponseSchema,
})

export const get2UsersIdBookmarksHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersBookmarksResponseSchema,
})

export const post2UsersIdBookmarksHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: CreateUsersBookmarkRequestSchema,
  response: CreateUsersBookmarkResponseSchema,
})

export const get2UsersIdBookmarksFoldersHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
  }),
  response: GetUsersBookmarkFoldersResponseSchema,
})

export const post2UsersIdBookmarksFoldersHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: CreateUsersBookmarkFolderRequestSchema,
  response: CreateUsersBookmarkFolderResponseSchema,
})

export const get2UsersIdBookmarksFoldersFolderIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, folder_id: z.string().regex(/^[0-9]{1,19}$/) }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
  }),
  response: GetUsersBookmarksByFolderIdResponseSchema,
})

export const delete2UsersIdBookmarksTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, tweet_id: PostIdSchema }),
  response: DeleteUsersBookmarkResponseSchema,
})

export const get2UsersIdBroadcastsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({ pagination_token: z.string().exactOptional() }),
  response: ListUserBroadcastsResponseSchema,
})

export const post2UsersIdBroadcastsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: CreateUserBroadcastRequestSchema,
  response: CreateUserBroadcastResponseSchema,
})

export const get2UsersIdBroadcastsBroadcastIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  response: GetUserBroadcastResponseSchema,
})

export const delete2UsersIdBroadcastsBroadcastIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  response: DeleteUserBroadcastResponseSchema,
})

export const put2UsersIdBroadcastsBroadcastIdStateHandler = defineHandler({
  param: z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
  json: UpdateUserBroadcastStateRequestSchema,
  response: UpdateUserBroadcastStateResponseSchema,
})

export const post2UsersIdDmBlockHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  response: BlockUsersDmsResponseSchema,
})

export const post2UsersIdDmUnblockHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  response: UnblockUsersDmsResponseSchema,
})

export const get2UsersIdFollowedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a List object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetUsersFollowedListsResponseSchema,
})

export const post2UsersIdFollowedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: FollowListRequestSchema,
  response: FollowListResponseSchema,
})

export const delete2UsersIdFollowedListsListIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, list_id: ListIdSchema }),
  response: UnfollowListResponseSchema,
})

export const get2UsersIdFollowersHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersFollowersResponseSchema,
})

export const get2UsersIdFollowingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: z.string().min(16).exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersFollowingResponseSchema,
})

export const post2UsersIdFollowingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: FollowUserRequestSchema,
  response: FollowUserResponseSchema,
})

export const get2UsersIdLikedTweetsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersLikedPostsResponseSchema,
})

export const post2UsersIdLikesHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: LikePostRequestSchema,
  response: LikePostResponseSchema,
})

export const delete2UsersIdLikesTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, tweet_id: PostIdSchema }),
  response: UnlikePostResponseSchema,
})

export const get2UsersIdListMembershipsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a List object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetUsersListMembershipsResponseSchema,
})

export const get2UsersIdMentionsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersMentionsResponseSchema,
})

export const get2UsersIdMutingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
  }),
  response: GetUsersMutingResponseSchema,
})

export const post2UsersIdMutingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: MuteUserRequestSchema,
  response: MuteUserResponseSchema,
})

export const get2UsersIdOwnedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: z.string().exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a List object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetUsersOwnedListsResponseSchema,
})

export const get2UsersIdPinnedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a List object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
  }),
  response: GetUsersPinnedListsResponseSchema,
})

export const post2UsersIdPinnedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: PinListRequestSchema,
  response: PinListResponseSchema,
})

export const delete2UsersIdPinnedListsListIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, list_id: ListIdSchema }),
  response: UnpinListResponseSchema,
})

export const get2UsersIdPublicKeysHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    'public_key.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'identity_public_key_signature',
              'juicebox_config',
              'public_key',
              'public_key_version',
              'signing_public_key',
              'user_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a PublicKey object.' })
      .exactOptional(),
  }),
  response: GetUsersPublicKeyResponseSchema,
})

export const post2UsersIdPublicKeysHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: AddUserPublicKeyRequestSchema,
  response: AddUserPublicKeyResponseSchema,
})

export const post2UsersIdRetweetsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: RepostPostRequestSchema,
  response: RepostPostResponseSchema,
})

export const delete2UsersIdRetweetsSourceTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, source_tweet_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: UnrepostPostResponseSchema,
})

export const get2UsersIdSourcesHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  response: ListUserSourcesResponseSchema,
})

export const post2UsersIdSourcesHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  json: CreateUserSourceRequestSchema,
  response: CreateUserSourceResponseSchema,
})

export const get2UsersIdSourcesSourceIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
  response: GetUserSourceResponseSchema,
})

export const put2UsersIdSourcesSourceIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
  json: UpdateUserSourceRequestSchema,
  response: UpdateUserSourceResponseSchema,
})

export const delete2UsersIdSourcesSourceIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
  response: DeleteUserSourceResponseSchema,
})

export const get2UsersIdTimelinesReverseChronologicalHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['replies', 'retweets'])).refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersTimelineResponseSchema,
})

export const get2UsersIdTweetsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: z.string().min(1).exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    until_id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'post.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Post object.' })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a User object.' })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Media object.' })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Poll object.' })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a Place object.' })
      .exactOptional(),
  }),
  response: GetUsersPostsResponseSchema,
})

export const delete2UsersSourceUserIdBlockingTargetUserIdHandler = defineHandler({
  param: z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
  response: UsersIdUnblockResponseSchema,
})

export const delete2UsersSourceUserIdFollowingTargetUserIdHandler = defineHandler({
  param: z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
  response: UnfollowUserResponseSchema,
})

export const delete2UsersSourceUserIdMutingTargetUserIdHandler = defineHandler({
  param: z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
  response: UnmuteUserResponseSchema,
})

export const get2WebhooksHandler = defineHandler({
  query: z.object({
    'webhook_config.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['created_at', 'id', 'url', 'valid']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ description: 'The fields available for a WebhookConfig object.' })
      .exactOptional(),
  }),
  response: GetWebhooksResponseSchema,
})

export const post2WebhooksHandler = defineHandler({
  json: CreateWebhooksRequestSchema,
  response: CreateWebhooksResponseSchema,
})

export const post2WebhooksReplayHandler = defineHandler({
  json: CreateWebhookReplayJobRequestSchema,
  response: CreateWebhookReplayJobResponseSchema,
})

export const put2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: ValidateWebhooksResponseSchema,
})

export const delete2WebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) }),
  response: DeleteWebhooksResponseSchema,
})
