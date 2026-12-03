import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptChatMessageRequestResponseDataSchema = v.pipe(
  v.object({
    accepted: v.pipe(v.boolean(), v.description('Whether the message request was accepted.')),
  }),
  v.metadata({ ref: 'AcceptChatMessageRequestResponseData' }),
)

export type AcceptChatMessageRequestResponseData = v.InferOutput<
  typeof AcceptChatMessageRequestResponseDataSchema
>

export const ResourceNotFoundProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    parameter: v.optional(v.string()),
    resource_id: v.optional(v.string()),
    resource_type: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/resource-not-found'),
    value: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ResourceNotFoundProblem' }),
)

export type ResourceNotFoundProblem = v.InferOutput<typeof ResourceNotFoundProblemSchema>

export const InvalidRequestProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    parameter: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/invalid-request'),
    value: v.optional(v.string()),
  }),
  v.metadata({ ref: 'InvalidRequestProblem' }),
)

export type InvalidRequestProblem = v.InferOutput<typeof InvalidRequestProblemSchema>

export const NotAuthorizedForResourceProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    parameter: v.optional(v.string()),
    resource_id: v.optional(v.string()),
    resource_type: v.string(),
    section: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/not-authorized-for-resource'),
    value: v.optional(v.string()),
  }),
  v.metadata({ ref: 'NotAuthorizedForResourceProblem' }),
)

export type NotAuthorizedForResourceProblem = v.InferOutput<
  typeof NotAuthorizedForResourceProblemSchema
>

export const NotAuthorizedForFieldProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    field: v.string(),
    parameter: v.optional(v.string()),
    resource_id: v.optional(v.string()),
    resource_type: v.optional(v.string()),
    section: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/not-authorized-for-field'),
    value: v.optional(v.string()),
  }),
  v.metadata({ ref: 'NotAuthorizedForFieldProblem' }),
)

export type NotAuthorizedForFieldProblem = v.InferOutput<typeof NotAuthorizedForFieldProblemSchema>

export const FieldUnauthorizedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    field: v.string(),
    resource_type: v.optional(v.string()),
    section: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/field-unauthorized'),
  }),
  v.metadata({ ref: 'FieldUnauthorizedProblem' }),
)

export type FieldUnauthorizedProblem = v.InferOutput<typeof FieldUnauthorizedProblemSchema>

export const FieldHydrationFailureProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    field: v.string(),
    resource_type: v.optional(v.string()),
    section: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/field-hydration-failure'),
  }),
  v.metadata({ ref: 'FieldHydrationFailureProblem' }),
)

export type FieldHydrationFailureProblem = v.InferOutput<typeof FieldHydrationFailureProblemSchema>

export const ResourceUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    resource_id: v.optional(v.string()),
    resource_type: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/resource-unavailable'),
  }),
  v.metadata({ ref: 'ResourceUnavailableProblem' }),
)

export type ResourceUnavailableProblem = v.InferOutput<typeof ResourceUnavailableProblemSchema>

export const DisallowedResourceProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    resource_id: v.optional(v.string()),
    resource_type: v.optional(v.string()),
    section: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/disallowed-resource'),
  }),
  v.metadata({ ref: 'DisallowedResourceProblem' }),
)

export type DisallowedResourceProblem = v.InferOutput<typeof DisallowedResourceProblemSchema>

export const RecipientNotMessageableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/recipient-not-messageable'),
  }),
  v.metadata({ ref: 'RecipientNotMessageableProblem' }),
)

export type RecipientNotMessageableProblem = v.InferOutput<
  typeof RecipientNotMessageableProblemSchema
>

export const InternalErrorProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/internal-error'),
  }),
  v.metadata({ ref: 'InternalErrorProblem' }),
)

export type InternalErrorProblem = v.InferOutput<typeof InternalErrorProblemSchema>

export const ChatPermissionsUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
  }),
  v.metadata({ ref: 'ChatPermissionsUnavailableProblem' }),
)

export type ChatPermissionsUnavailableProblem = v.InferOutput<
  typeof ChatPermissionsUnavailableProblemSchema
>

export const EncryptionRequiredProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/encryption-required'),
  }),
  v.metadata({ ref: 'EncryptionRequiredProblem' }),
)

export type EncryptionRequiredProblem = v.InferOutput<typeof EncryptionRequiredProblemSchema>

export const MessageRequestNotSupportedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/message-request-not-supported'),
  }),
  v.metadata({ ref: 'MessageRequestNotSupportedProblem' }),
)

export type MessageRequestNotSupportedProblem = v.InferOutput<
  typeof MessageRequestNotSupportedProblemSchema
>

export const RecipientXchatSetupRequiredProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
  }),
  v.metadata({ ref: 'RecipientXchatSetupRequiredProblem' }),
)

export type RecipientXchatSetupRequiredProblem = v.InferOutput<
  typeof RecipientXchatSetupRequiredProblemSchema
>

export const UnencryptedSendNotAllowedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
  }),
  v.metadata({ ref: 'UnencryptedSendNotAllowedProblem' }),
)

export type UnencryptedSendNotAllowedProblem = v.InferOutput<
  typeof UnencryptedSendNotAllowedProblemSchema
>

export const XchatSetupRequiredProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/xchat-setup-required'),
  }),
  v.metadata({ ref: 'XchatSetupRequiredProblem' }),
)

export type XchatSetupRequiredProblem = v.InferOutput<typeof XchatSetupRequiredProblemSchema>

export const DmBadAttachmentProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-attachment'),
  }),
  v.metadata({ ref: 'DmBadAttachmentProblem' }),
)

export type DmBadAttachmentProblem = v.InferOutput<typeof DmBadAttachmentProblemSchema>

export const DmBadCtaProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-cta'),
  }),
  v.metadata({ ref: 'DmBadCtaProblem' }),
)

export type DmBadCtaProblem = v.InferOutput<typeof DmBadCtaProblemSchema>

export const DmBadCustomProfileProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
  }),
  v.metadata({ ref: 'DmBadCustomProfileProblem' }),
)

export type DmBadCustomProfileProblem = v.InferOutput<typeof DmBadCustomProfileProblemSchema>

export const DmBadMediaProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-media'),
  }),
  v.metadata({ ref: 'DmBadMediaProblem' }),
)

export type DmBadMediaProblem = v.InferOutput<typeof DmBadMediaProblemSchema>

export const DmBadQuickReplyProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
  }),
  v.metadata({ ref: 'DmBadQuickReplyProblem' }),
)

export type DmBadQuickReplyProblem = v.InferOutput<typeof DmBadQuickReplyProblemSchema>

export const DmBadUrlProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-bad-url'),
  }),
  v.metadata({ ref: 'DmBadUrlProblem' }),
)

export type DmBadUrlProblem = v.InferOutput<typeof DmBadUrlProblemSchema>

export const DmConversationNameTooLongProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
  }),
  v.metadata({ ref: 'DmConversationNameTooLongProblem' }),
)

export type DmConversationNameTooLongProblem = v.InferOutput<
  typeof DmConversationNameTooLongProblemSchema
>

export const DmConversationNotFoundProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-conversation-not-found'),
  }),
  v.metadata({ ref: 'DmConversationNotFoundProblem' }),
)

export type DmConversationNotFoundProblem = v.InferOutput<
  typeof DmConversationNotFoundProblemSchema
>

export const DmDuplicateProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-duplicate'),
  }),
  v.metadata({ ref: 'DmDuplicateProblem' }),
)

export type DmDuplicateProblem = v.InferOutput<typeof DmDuplicateProblemSchema>

export const DmInactiveDeviceProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-inactive-device'),
  }),
  v.metadata({ ref: 'DmInactiveDeviceProblem' }),
)

export type DmInactiveDeviceProblem = v.InferOutput<typeof DmInactiveDeviceProblemSchema>

export const DmNotDeliveredProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-not-delivered'),
  }),
  v.metadata({ ref: 'DmNotDeliveredProblem' }),
)

export type DmNotDeliveredProblem = v.InferOutput<typeof DmNotDeliveredProblemSchema>

export const DmNotFoundProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-not-found'),
  }),
  v.metadata({ ref: 'DmNotFoundProblem' }),
)

export type DmNotFoundProblem = v.InferOutput<typeof DmNotFoundProblemSchema>

export const DmNotOwnerProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-not-owner'),
  }),
  v.metadata({ ref: 'DmNotOwnerProblem' }),
)

export type DmNotOwnerProblem = v.InferOutput<typeof DmNotOwnerProblemSchema>

export const DmParticipantNotAddedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-participant-not-added'),
  }),
  v.metadata({ ref: 'DmParticipantNotAddedProblem' }),
)

export type DmParticipantNotAddedProblem = v.InferOutput<typeof DmParticipantNotAddedProblemSchema>

export const DmParticipantNotFoundProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-participant-not-found'),
  }),
  v.metadata({ ref: 'DmParticipantNotFoundProblem' }),
)

export type DmParticipantNotFoundProblem = v.InferOutput<typeof DmParticipantNotFoundProblemSchema>

export const DmParticipantRestrictedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-participant-restricted'),
  }),
  v.metadata({ ref: 'DmParticipantRestrictedProblem' }),
)

export type DmParticipantRestrictedProblem = v.InferOutput<
  typeof DmParticipantRestrictedProblemSchema
>

export const DmParticipantUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-participant-unavailable'),
  }),
  v.metadata({ ref: 'DmParticipantUnavailableProblem' }),
)

export type DmParticipantUnavailableProblem = v.InferOutput<
  typeof DmParticipantUnavailableProblemSchema
>

export const DmRateLimitedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-rate-limited'),
  }),
  v.metadata({ ref: 'DmRateLimitedProblem' }),
)

export type DmRateLimitedProblem = v.InferOutput<typeof DmRateLimitedProblemSchema>

export const DmRecipientBlocksSenderProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
  }),
  v.metadata({ ref: 'DmRecipientBlocksSenderProblem' }),
)

export type DmRecipientBlocksSenderProblem = v.InferOutput<
  typeof DmRecipientBlocksSenderProblemSchema
>

export const DmRecipientCannotReceiveProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
  }),
  v.metadata({ ref: 'DmRecipientCannotReceiveProblem' }),
)

export type DmRecipientCannotReceiveProblem = v.InferOutput<
  typeof DmRecipientCannotReceiveProblemSchema
>

export const DmRecipientEncryptedUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
  }),
  v.metadata({ ref: 'DmRecipientEncryptedUnavailableProblem' }),
)

export type DmRecipientEncryptedUnavailableProblem = v.InferOutput<
  typeof DmRecipientEncryptedUnavailableProblemSchema
>

export const DmRecipientNotAcceptingProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
  }),
  v.metadata({ ref: 'DmRecipientNotAcceptingProblem' }),
)

export type DmRecipientNotAcceptingProblem = v.InferOutput<
  typeof DmRecipientNotAcceptingProblemSchema
>

export const DmRecipientNotFoundProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-not-found'),
  }),
  v.metadata({ ref: 'DmRecipientNotFoundProblem' }),
)

export type DmRecipientNotFoundProblem = v.InferOutput<typeof DmRecipientNotFoundProblemSchema>

export const DmRecipientRestrictsGroupsProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
  }),
  v.metadata({ ref: 'DmRecipientRestrictsGroupsProblem' }),
)

export type DmRecipientRestrictsGroupsProblem = v.InferOutput<
  typeof DmRecipientRestrictsGroupsProblemSchema
>

export const DmRecipientUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
  }),
  v.metadata({ ref: 'DmRecipientUnavailableProblem' }),
)

export type DmRecipientUnavailableProblem = v.InferOutput<
  typeof DmRecipientUnavailableProblemSchema
>

export const DmRequestInProgressProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-request-in-progress'),
  }),
  v.metadata({ ref: 'DmRequestInProgressProblem' }),
)

export type DmRequestInProgressProblem = v.InferOutput<typeof DmRequestInProgressProblemSchema>

export const DmSafetyLimitedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-safety-limited'),
  }),
  v.metadata({ ref: 'DmSafetyLimitedProblem' }),
)

export type DmSafetyLimitedProblem = v.InferOutput<typeof DmSafetyLimitedProblemSchema>

export const DmSafetyRejectedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-safety-rejected'),
  }),
  v.metadata({ ref: 'DmSafetyRejectedProblem' }),
)

export type DmSafetyRejectedProblem = v.InferOutput<typeof DmSafetyRejectedProblemSchema>

export const DmSenderBlocksRecipientProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
  }),
  v.metadata({ ref: 'DmSenderBlocksRecipientProblem' }),
)

export type DmSenderBlocksRecipientProblem = v.InferOutput<
  typeof DmSenderBlocksRecipientProblemSchema
>

export const DmSenderDeclinedDmsProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
  }),
  v.metadata({ ref: 'DmSenderDeclinedDmsProblem' }),
)

export type DmSenderDeclinedDmsProblem = v.InferOutput<typeof DmSenderDeclinedDmsProblemSchema>

export const DmSenderDmsClosedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
  }),
  v.metadata({ ref: 'DmSenderDmsClosedProblem' }),
)

export type DmSenderDmsClosedProblem = v.InferOutput<typeof DmSenderDmsClosedProblemSchema>

export const DmSenderEncryptedUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
  }),
  v.metadata({ ref: 'DmSenderEncryptedUnavailableProblem' }),
)

export type DmSenderEncryptedUnavailableProblem = v.InferOutput<
  typeof DmSenderEncryptedUnavailableProblemSchema
>

export const DmSenderNotInConversationProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
  }),
  v.metadata({ ref: 'DmSenderNotInConversationProblem' }),
)

export type DmSenderNotInConversationProblem = v.InferOutput<
  typeof DmSenderNotInConversationProblemSchema
>

export const DmSenderNotPermittedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
  }),
  v.metadata({ ref: 'DmSenderNotPermittedProblem' }),
)

export type DmSenderNotPermittedProblem = v.InferOutput<typeof DmSenderNotPermittedProblemSchema>

export const DmSenderNotVerifiedProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-not-verified'),
  }),
  v.metadata({ ref: 'DmSenderNotVerifiedProblem' }),
)

export type DmSenderNotVerifiedProblem = v.InferOutput<typeof DmSenderNotVerifiedProblemSchema>

export const DmSenderPhoneRequiredProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-phone-required'),
  }),
  v.metadata({ ref: 'DmSenderPhoneRequiredProblem' }),
)

export type DmSenderPhoneRequiredProblem = v.InferOutput<typeof DmSenderPhoneRequiredProblemSchema>

export const DmSenderReadOnlyProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-read-only'),
  }),
  v.metadata({ ref: 'DmSenderReadOnlyProblem' }),
)

export type DmSenderReadOnlyProblem = v.InferOutput<typeof DmSenderReadOnlyProblemSchema>

export const DmSenderUnavailableProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-sender-unavailable'),
  }),
  v.metadata({ ref: 'DmSenderUnavailableProblem' }),
)

export type DmSenderUnavailableProblem = v.InferOutput<typeof DmSenderUnavailableProblemSchema>

export const DmTextEmptyProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-text-empty'),
  }),
  v.metadata({ ref: 'DmTextEmptyProblem' }),
)

export type DmTextEmptyProblem = v.InferOutput<typeof DmTextEmptyProblemSchema>

export const DmTextTooLongProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-text-too-long'),
  }),
  v.metadata({ ref: 'DmTextTooLongProblem' }),
)

export type DmTextTooLongProblem = v.InferOutput<typeof DmTextTooLongProblemSchema>

export const DmTooFewParticipantsProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-too-few-participants'),
  }),
  v.metadata({ ref: 'DmTooFewParticipantsProblem' }),
)

export type DmTooFewParticipantsProblem = v.InferOutput<typeof DmTooFewParticipantsProblemSchema>

export const DmTooManyParticipantsProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-too-many-participants'),
  }),
  v.metadata({ ref: 'DmTooManyParticipantsProblem' }),
)

export type DmTooManyParticipantsProblem = v.InferOutput<typeof DmTooManyParticipantsProblemSchema>

export const DmUnsupportedMessageProblemSchema = v.pipe(
  v.object({
    detail: v.string(),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.literal('https://api.x.com/2/problems/dm-unsupported-message'),
  }),
  v.metadata({ ref: 'DmUnsupportedMessageProblem' }),
)

export type DmUnsupportedMessageProblem = v.InferOutput<typeof DmUnsupportedMessageProblemSchema>

export const DuplicateRuleProblemSchema = v.pipe(
  v.object({
    detail: v.optional(v.string()),
    id: v.optional(v.string()),
    title: v.string(),
    type: v.literal('https://api.twitter.com/2/problems/duplicate-rules'),
    value: v.string(),
  }),
  v.metadata({ ref: 'DuplicateRuleProblem' }),
)

export type DuplicateRuleProblem = v.InferOutput<typeof DuplicateRuleProblemSchema>

export const InvalidRuleProblemSchema = v.pipe(
  v.object({
    detail: v.optional(v.string()),
    details: v.array(v.string()),
    title: v.string(),
    type: v.literal('https://api.twitter.com/2/problems/invalid-rules'),
    value: v.optional(v.string()),
  }),
  v.metadata({ ref: 'InvalidRuleProblem' }),
)

export type InvalidRuleProblem = v.InferOutput<typeof InvalidRuleProblemSchema>

export const ProblemSchema = v.pipe(
  v.union([
    v.intersect([
      ResourceNotFoundProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/resource-not-found') }),
    ]),
    v.intersect([
      InvalidRequestProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/invalid-request') }),
    ]),
    v.intersect([
      NotAuthorizedForResourceProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/not-authorized-for-resource') }),
    ]),
    v.intersect([
      NotAuthorizedForFieldProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/not-authorized-for-field') }),
    ]),
    v.intersect([
      FieldUnauthorizedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/field-unauthorized') }),
    ]),
    v.intersect([
      FieldHydrationFailureProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/field-hydration-failure') }),
    ]),
    v.intersect([
      ResourceUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/resource-unavailable') }),
    ]),
    v.intersect([
      DisallowedResourceProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/disallowed-resource') }),
    ]),
    v.intersect([
      RecipientNotMessageableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/recipient-not-messageable') }),
    ]),
    v.intersect([
      InternalErrorProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/internal-error') }),
    ]),
    v.intersect([
      ChatPermissionsUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/chat-permissions-unavailable') }),
    ]),
    v.intersect([
      EncryptionRequiredProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/encryption-required') }),
    ]),
    v.intersect([
      MessageRequestNotSupportedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/message-request-not-supported') }),
    ]),
    v.intersect([
      RecipientXchatSetupRequiredProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/recipient-xchat-setup-required') }),
    ]),
    v.intersect([
      UnencryptedSendNotAllowedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/unencrypted-send-not-allowed') }),
    ]),
    v.intersect([
      XchatSetupRequiredProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/xchat-setup-required') }),
    ]),
    v.intersect([
      DmBadAttachmentProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-attachment') }),
    ]),
    v.intersect([
      DmBadCtaProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-cta') }),
    ]),
    v.intersect([
      DmBadCustomProfileProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-custom-profile') }),
    ]),
    v.intersect([
      DmBadMediaProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-media') }),
    ]),
    v.intersect([
      DmBadQuickReplyProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-quick-reply') }),
    ]),
    v.intersect([
      DmBadUrlProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-bad-url') }),
    ]),
    v.intersect([
      DmConversationNameTooLongProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-conversation-name-too-long') }),
    ]),
    v.intersect([
      DmConversationNotFoundProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-conversation-not-found') }),
    ]),
    v.intersect([
      DmDuplicateProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-duplicate') }),
    ]),
    v.intersect([
      DmInactiveDeviceProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-inactive-device') }),
    ]),
    v.intersect([
      DmNotDeliveredProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-not-delivered') }),
    ]),
    v.intersect([
      DmNotFoundProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-not-found') }),
    ]),
    v.intersect([
      DmNotOwnerProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-not-owner') }),
    ]),
    v.intersect([
      DmParticipantNotAddedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-participant-not-added') }),
    ]),
    v.intersect([
      DmParticipantNotFoundProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-participant-not-found') }),
    ]),
    v.intersect([
      DmParticipantRestrictedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-participant-restricted') }),
    ]),
    v.intersect([
      DmParticipantUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-participant-unavailable') }),
    ]),
    v.intersect([
      DmRateLimitedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-rate-limited') }),
    ]),
    v.intersect([
      DmRecipientBlocksSenderProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-blocks-sender') }),
    ]),
    v.intersect([
      DmRecipientCannotReceiveProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-cannot-receive') }),
    ]),
    v.intersect([
      DmRecipientEncryptedUnavailableProblemSchema,
      v.object({
        type: v.literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
      }),
    ]),
    v.intersect([
      DmRecipientNotAcceptingProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-not-accepting') }),
    ]),
    v.intersect([
      DmRecipientNotFoundProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-not-found') }),
    ]),
    v.intersect([
      DmRecipientRestrictsGroupsProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-restricts-groups') }),
    ]),
    v.intersect([
      DmRecipientUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-recipient-unavailable') }),
    ]),
    v.intersect([
      DmRequestInProgressProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-request-in-progress') }),
    ]),
    v.intersect([
      DmSafetyLimitedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-safety-limited') }),
    ]),
    v.intersect([
      DmSafetyRejectedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-safety-rejected') }),
    ]),
    v.intersect([
      DmSenderBlocksRecipientProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-blocks-recipient') }),
    ]),
    v.intersect([
      DmSenderDeclinedDmsProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-declined-dms') }),
    ]),
    v.intersect([
      DmSenderDmsClosedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-dms-closed') }),
    ]),
    v.intersect([
      DmSenderEncryptedUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable') }),
    ]),
    v.intersect([
      DmSenderNotInConversationProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-not-in-conversation') }),
    ]),
    v.intersect([
      DmSenderNotPermittedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-not-permitted') }),
    ]),
    v.intersect([
      DmSenderNotVerifiedProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-not-verified') }),
    ]),
    v.intersect([
      DmSenderPhoneRequiredProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-phone-required') }),
    ]),
    v.intersect([
      DmSenderReadOnlyProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-read-only') }),
    ]),
    v.intersect([
      DmSenderUnavailableProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-sender-unavailable') }),
    ]),
    v.intersect([
      DmTextEmptyProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-text-empty') }),
    ]),
    v.intersect([
      DmTextTooLongProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-text-too-long') }),
    ]),
    v.intersect([
      DmTooFewParticipantsProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-too-few-participants') }),
    ]),
    v.intersect([
      DmTooManyParticipantsProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-too-many-participants') }),
    ]),
    v.intersect([
      DmUnsupportedMessageProblemSchema,
      v.object({ type: v.literal('https://api.x.com/2/problems/dm-unsupported-message') }),
    ]),
    v.intersect([
      DuplicateRuleProblemSchema,
      v.object({ type: v.literal('https://api.twitter.com/2/problems/duplicate-rules') }),
    ]),
    v.intersect([
      InvalidRuleProblemSchema,
      v.object({ type: v.literal('https://api.twitter.com/2/problems/invalid-rules') }),
    ]),
  ]),
  v.metadata({ ref: 'Problem' }),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const AcceptChatMessageRequestResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AcceptChatMessageRequestResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AcceptChatMessageRequestResponse' }),
)

export type AcceptChatMessageRequestResponse = v.InferOutput<
  typeof AcceptChatMessageRequestResponseSchema
>

export const ActivityEventIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('The unique identifier of an Activity event.'),
    v.metadata({ examples: ['1146654567674912769'] }),
  ),
  v.metadata({ ref: 'ActivityEventId' }),
)

export type ActivityEventId = v.InferOutput<typeof ActivityEventIdSchema>

export const KeywordSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('A keyword to filter on.'),
    v.metadata({ examples: ['The President'] }),
  ),
  v.metadata({ ref: 'Keyword' }),
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a User'),
    v.metadata({ examples: ['2244994945'] }),
  ),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const ActivitySubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        direction: v.pipe(
          v.picklist(['inbound', 'outbound']),
          v.description('Optional direction filter for directional events.'),
        ),
        keyword: KeywordSchema,
        qualifiers: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Event-specific string predicates applied to the subscription.'),
        ),
        user_id: UserIdSchema,
      }),
    ),
    v.description('An XAA subscription filter.'),
  ),
  v.metadata({ ref: 'ActivitySubscriptionFilter' }),
)

export type ActivitySubscriptionFilter = v.InferOutput<typeof ActivitySubscriptionFilterSchema>

export const CallSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('XChat conversation the call belongs to, if any.'),
      ),
      created_at: v.pipe(v.string(), v.description('Creation time (RFC 3339).')),
      host_id: v.pipe(v.string(), v.description("X user id of the call's host.")),
      id: v.pipe(v.string(), v.description('Unique identifier of the call; also its join secret.')),
      join_policy: v.pipe(
        v.string(),
        v.description(
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
        ),
      ),
      join_url: v.pipe(v.string(), v.description('Link people open to join the call on X.')),
      participant_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('People in the call right now.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the call.')),
      viewer_may_join: v.pipe(
        v.boolean(),
        v.description('Whether the authenticated user may join without asking the host.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Call' }),
)

export type Call = v.InferOutput<typeof CallSchema>

export const MediaNonPublicMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        playback_0_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who started playback (0% quartile) of this video.'),
        ),
        playback_100_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who completed playback (100% quartile) of this video.'),
        ),
        playback_25_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 25% of this video.'),
        ),
        playback_50_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 50% of this video.'),
        ),
        playback_75_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 75% of this video.'),
        ),
      }),
    ),
    v.description('Nonpublic engagement metrics for the media at the time of the request.'),
  ),
  v.metadata({ ref: 'MediaNonPublicMetrics' }),
)

export type MediaNonPublicMetrics = v.InferOutput<typeof MediaNonPublicMetricsSchema>

export const MediaOrganicMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cta_url_click_count: v.pipe(
          v.nullable(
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
          ),
          v.description("Number of clicks on the video's call-to-action URL."),
        ),
        cta_watch_click_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of clicks on the video\'s "watch" call to action.'),
        ),
        playback_0_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who started playback (0% quartile) of this video.'),
        ),
        playback_100_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who completed playback (100% quartile) of this video.'),
        ),
        playback_25_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 25% of this video.'),
        ),
        playback_50_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 50% of this video.'),
        ),
        playback_75_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 75% of this video.'),
        ),
        view_count: v.pipe(
          v.nullable(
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
          ),
          v.description('The number of organic views of this video.'),
        ),
        watch_time_ms: v.pipe(
          v.nullable(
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
          ),
          v.description('Total time this video has been watched, in milliseconds.'),
        ),
      }),
    ),
    v.description(
      'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
    ),
  ),
  v.metadata({ ref: 'MediaOrganicMetrics' }),
)

export type MediaOrganicMetrics = v.InferOutput<typeof MediaOrganicMetricsSchema>

export const MediaPromotedMetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        playback_0_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who started playback (0% quartile) of this video.'),
        ),
        playback_100_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who completed playback (100% quartile) of this video.'),
        ),
        playback_25_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 25% of this video.'),
        ),
        playback_50_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 50% of this video.'),
        ),
        playback_75_count: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of users who watched at least 75% of this video.'),
        ),
        view_count: v.pipe(
          v.nullable(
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
          ),
          v.description(
            'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
          ),
        ),
      }),
    ),
    v.description(
      'Promoted nonpublic engagement metrics for the media at the time of the request.',
    ),
  ),
  v.metadata({ ref: 'MediaPromotedMetrics' }),
)

export type MediaPromotedMetrics = v.InferOutput<typeof MediaPromotedMetricsSchema>

export const MediaPublicMetricsSchema = v.pipe(
  v.pipe(
    v.object({
      view_count: v.pipe(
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
        v.description('The number of times this video has been viewed.'),
      ),
    }),
    v.description('Public engagement metrics for the media at the time of the request.'),
  ),
  v.metadata({ ref: 'MediaPublicMetrics' }),
)

export type MediaPublicMetrics = v.InferOutput<typeof MediaPublicMetricsSchema>

export const MediaRevenueSchema = v.pipe(
  v.pipe(
    v.object({
      amount_micros: v.pipe(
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
          'Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.',
        ),
      ),
      currency_code: v.pipe(
        v.string(),
        v.description('ISO 4217 code of the currency `amount_micros` is denominated in.'),
      ),
    }),
    v.description(
      'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
    ),
  ),
  v.metadata({ ref: 'MediaRevenue' }),
)

export type MediaRevenue = v.InferOutput<typeof MediaRevenueSchema>

export const MediaVariantsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            bit_rate: v.pipe(
              v.nullable(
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
              ),
              v.description(
                'The bit rate of this variant, in bits per second. Absent for playlist variants.',
              ),
            ),
            content_type: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
              ),
            ),
            url: v.pipe(v.nullable(v.string()), v.description('The URL to this media variant.')),
          }),
        ),
        v.description('A single playback or display variant of a media object.'),
      ),
    ),
    v.description(
      'Each media object may have multiple display or playback variants, with different resolutions or formats.',
    ),
  ),
  v.metadata({ ref: 'MediaVariants' }),
)

export type MediaVariants = v.InferOutput<typeof MediaVariantsSchema>

export const MediaSchema = v.pipe(
  v.partial(
    v.object({
      alt_text: v.string(),
      duration_ms: v.pipe(v.number(), v.integer()),
      height: v.pipe(v.number(), v.integer()),
      media_key: v.string(),
      non_public_metrics: MediaNonPublicMetricsSchema,
      organic_metrics: MediaOrganicMetricsSchema,
      preview_image_url: v.string(),
      promoted_metrics: MediaPromotedMetricsSchema,
      public_metrics: MediaPublicMetricsSchema,
      revenue: MediaRevenueSchema,
      type: v.string(),
      url: v.string(),
      variants: MediaVariantsSchema,
      width: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Media' }),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const PlaceContainedWithinSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('A list of unique identifiers of the Places that contain this place.'),
  ),
  v.metadata({ ref: 'PlaceContainedWithin' }),
)

export type PlaceContainedWithin = v.InferOutput<typeof PlaceContainedWithinSchema>

export const PlaceGeoSchema = v.pipe(
  v.pipe(
    v.object({
      bbox: v.pipe(
        v.pipe(v.array(v.number()), v.length(4)),
        v.description(
          'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
        ),
      ),
      properties: v.pipe(v.object({}), v.description('Additional GeoJSON feature properties.')),
      type: v.pipe(v.union([v.literal('Feature')]), v.description('The GeoJSON feature type.')),
    }),
    v.description('The geographic location of this place, expressed as a GeoJSON Feature.'),
  ),
  v.metadata({ ref: 'PlaceGeo' }),
)

export type PlaceGeo = v.InferOutput<typeof PlaceGeoSchema>

export const PlaceSchema = v.pipe(
  v.partial(
    v.object({
      contained_within: PlaceContainedWithinSchema,
      country: v.string(),
      country_code: v.string(),
      full_name: v.string(),
      geo: PlaceGeoSchema,
      id: v.string(),
      name: v.string(),
      place_type: v.string(),
    }),
  ),
  v.metadata({ ref: 'Place' }),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const PollOptionsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          label: v.pipe(v.string(), v.description('The text label of this poll option.')),
          position: v.pipe(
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
            v.description('The 1-based position of this option within the poll.'),
          ),
          votes: v.pipe(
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
            v.description('The number of votes this option has received.'),
          ),
        }),
        v.description('A single option (choice) available in a poll.'),
      ),
    ),
    v.description('The list of options (choices) available in this poll.'),
  ),
  v.metadata({ ref: 'PollOptions' }),
)

export type PollOptions = v.InferOutput<typeof PollOptionsSchema>

export const PollSchema = v.pipe(
  v.partial(
    v.object({
      duration_minutes: v.pipe(v.number(), v.integer()),
      end_datetime: v.string(),
      id: v.string(),
      options: PollOptionsSchema,
      voting_status: v.string(),
    }),
  ),
  v.metadata({ ref: 'Poll' }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const PostAttachmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        media_keys: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Media keys of media attached to this Post.'),
        ),
        media_source_tweet_id: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('IDs of the source Posts the attached media originated from.'),
        ),
        poll_ids: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('IDs of polls attached to this Post.'),
        ),
      }),
    ),
    v.description('Specifies the type of attachments (if any) present in this Post.'),
  ),
  v.metadata({ ref: 'PostAttachments' }),
)

export type PostAttachments = v.InferOutput<typeof PostAttachmentsSchema>

export const PostContextAnnotationsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          domain: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    description: v.nullable(v.string()),
                    id: v.nullable(v.string()),
                    name: v.nullable(v.string()),
                  }),
                ),
                v.description('A domain or entity referenced by a context annotation.'),
              ),
            ]),
            v.description('The domain (broad category) this annotation belongs to.'),
          ),
          entity: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    description: v.nullable(v.string()),
                    id: v.nullable(v.string()),
                    name: v.nullable(v.string()),
                  }),
                ),
                v.description('A domain or entity referenced by a context annotation.'),
              ),
            ]),
            v.description('The specific entity recognized within the domain.'),
          ),
        }),
        v.description('A single inferred annotation about the Post (domain and entity context).'),
      ),
    ),
    v.description('Annotations inferred about the Post (domain and entity context).'),
  ),
  v.metadata({ ref: 'PostContextAnnotations' }),
)

export type PostContextAnnotations = v.InferOutput<typeof PostContextAnnotationsSchema>

export const PostDisplayTextRangeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.array(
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
      ),
      v.length(2),
    ),
    v.description(
      'The inclusive start and exclusive end indices of the displayable content of the Post.',
    ),
  ),
  v.metadata({ ref: 'PostDisplayTextRange' }),
)

export type PostDisplayTextRange = v.InferOutput<typeof PostDisplayTextRangeSchema>

export const PostEditControlsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        editable_until: v.pipe(
          v.nullable(v.string()),
          v.description('The time until which this Post can be edited.'),
        ),
        edits_remaining: v.pipe(
          v.nullable(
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
          ),
          v.description('Number of edits still allowed for this Post.'),
        ),
        is_edit_eligible: v.pipe(
          v.nullable(v.boolean()),
          v.description('Indicates whether this Post is eligible to be edited.'),
        ),
      }),
    ),
    v.description('Indicates how much longer (if at all) this Post can be edited.'),
  ),
  v.metadata({ ref: 'PostEditControls' }),
)

export type PostEditControls = v.InferOutput<typeof PostEditControlsSchema>

export const PostEntitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cashtags: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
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
                  v.description('End index in the text (exclusive).'),
                ),
                start: v.pipe(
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
                  v.description('Start index in the text (inclusive).'),
                ),
                tag: v.string(),
              }),
              v.description('A hashtag or cashtag entity.'),
            ),
          ),
        ),
        hashtags: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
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
                  v.description('End index in the text (exclusive).'),
                ),
                start: v.pipe(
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
                  v.description('Start index in the text (inclusive).'),
                ),
                tag: v.string(),
              }),
              v.description('A hashtag or cashtag entity.'),
            ),
          ),
        ),
        mentions: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                id: v.optional(v.nullable(v.string())),
                start: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                username: v.optional(v.nullable(v.string())),
              }),
              v.description('A user mention entity.'),
            ),
          ),
        ),
        urls: v.nullable(
          v.array(
            v.pipe(
              v.object({
                description: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('Description of the linked page, when available.'),
                  ),
                ),
                display_url: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The URL as displayed in the Post text.'),
                  ),
                ),
                end: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                expanded_url: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('The fully resolved URL.')),
                ),
                images: v.optional(
                  v.nullable(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            height: v.nullable(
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
                            ),
                            url: v.nullable(v.string()),
                            width: v.nullable(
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
                            ),
                          }),
                        ),
                        v.description('A preview image for a linked page.'),
                      ),
                    ),
                  ),
                ),
                media_key: v.optional(v.nullable(v.string())),
                start: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                status: v.optional(
                  v.pipe(
                    v.nullable(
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
                    ),
                    v.description('HTTP status from resolving the URL.'),
                  ),
                ),
                title: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('Title of the linked page, when available.'),
                  ),
                ),
                unwound_url: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The final destination after following redirects.'),
                  ),
                ),
                url: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('The t.co shortened URL.')),
                ),
              }),
              v.description('A URL entity found in the Post text, enriched with link metadata.'),
            ),
          ),
        ),
      }),
    ),
    v.description('A list of metadata entities (hashtags, mentions, URLs) found in the Post text.'),
  ),
  v.metadata({ ref: 'PostEntities' }),
)

export type PostEntities = v.InferOutput<typeof PostEntitiesSchema>

export const PostGeoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coordinates: v.pipe(
          v.nullable(
            v.object({
              coordinates: v.pipe(
                v.pipe(v.array(v.number()), v.length(2)),
                v.description('[longitude, latitude].'),
              ),
              type: v.pipe(v.literal('Point'), v.description('The GeoJSON geometry type.')),
            }),
          ),
          v.description('A GeoJSON Point geometry.'),
        ),
        place_id: v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the tagged place.'),
        ),
      }),
    ),
    v.description('The location tagged on the Post, if the user provided one.'),
  ),
  v.metadata({ ref: 'PostGeo' }),
)

export type PostGeo = v.InferOutput<typeof PostGeoSchema>

export const PostMatchedMediaNotesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            match_status: v.pipe(
              v.nullable(v.string()),
              v.description('The status of the media note match.'),
            ),
            note_id: v.pipe(
              v.nullable(v.string()),
              v.description("The matched note's unique identifier."),
            ),
          }),
        ),
        v.description('A Community-Notes media match for this Post.'),
      ),
    ),
    v.description('Community-Notes media matches for this Post.'),
  ),
  v.metadata({ ref: 'PostMatchedMediaNotes' }),
)

export type PostMatchedMediaNotes = v.InferOutput<typeof PostMatchedMediaNotesSchema>

export const PostMediaMetadataSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            alt_text: v.pipe(
              v.nullable(v.string()),
              v.description('Alternative text describing the media for accessibility.'),
            ),
            description: v.pipe(v.nullable(v.string()), v.description('Description of the media.')),
            media_key: v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the media.'),
            ),
            title: v.pipe(v.nullable(v.string()), v.description('Title of the media.')),
          }),
        ),
        v.description('Metadata for one media item attached to this Post.'),
      ),
    ),
    v.description('Metadata for media attached to this Post.'),
  ),
  v.metadata({ ref: 'PostMediaMetadata' }),
)

export type PostMediaMetadata = v.InferOutput<typeof PostMediaMetadataSchema>

export const PostNotePostSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.object({
                cashtags: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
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
                          v.description('End index in the text (exclusive).'),
                        ),
                        start: v.pipe(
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
                          v.description('Start index in the text (inclusive).'),
                        ),
                        tag: v.string(),
                      }),
                      v.description('A hashtag or cashtag entity.'),
                    ),
                  ),
                ),
                hashtags: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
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
                          v.description('End index in the text (exclusive).'),
                        ),
                        start: v.pipe(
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
                          v.description('Start index in the text (inclusive).'),
                        ),
                        tag: v.string(),
                      }),
                      v.description('A hashtag or cashtag entity.'),
                    ),
                  ),
                ),
                mentions: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        id: v.optional(v.nullable(v.string())),
                        start: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        username: v.optional(v.nullable(v.string())),
                      }),
                      v.description('A user mention entity.'),
                    ),
                  ),
                ),
                urls: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        display_url: v.optional(v.nullable(v.string())),
                        end: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        expanded_url: v.optional(v.nullable(v.string())),
                        start: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        url: v.optional(v.nullable(v.string())),
                      }),
                      v.description('A URL entity found in note Post text.'),
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
          ),
        ),
      ),
      text: v.pipe(v.string(), v.description('The full note text of the Post.')),
    }),
    v.description('The full content of the Post, including text beyond 280 characters.'),
  ),
  v.metadata({ ref: 'PostNotePost' }),
)

export type PostNotePost = v.InferOutput<typeof PostNotePostSchema>

export const PostNoteRequestSuggestionsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            source_link: v.pipe(
              v.nullable(v.string()),
              v.description('A suggested source link supporting the note request.'),
            ),
            suggestion: v.pipe(
              v.nullable(v.string()),
              v.description('The text of the note request suggestion.'),
            ),
            suggestion_id: v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the note request suggestion.'),
            ),
          }),
        ),
        v.description('A Community-Notes request suggestion for this Post.'),
      ),
    ),
    v.description('Community-Notes request suggestions for this Post.'),
  ),
  v.metadata({ ref: 'PostNoteRequestSuggestions' }),
)

export type PostNoteRequestSuggestions = v.InferOutput<typeof PostNoteRequestSuggestionsSchema>

export const PostPublicMetricsSchema = v.pipe(
  v.pipe(
    v.object({
      bookmark_count: v.pipe(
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
        v.description('Number of times this Post has been bookmarked.'),
      ),
      impression_count: v.pipe(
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
        v.description('Number of times this Post has been viewed.'),
      ),
      like_count: v.pipe(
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
        v.description('Number of likes on this Post.'),
      ),
      quote_count: v.pipe(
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
        v.description('Number of quote Posts of this Post.'),
      ),
      reply_count: v.pipe(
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
        v.description('Number of replies to this Post.'),
      ),
      repost_count: v.pipe(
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
        v.description('Number of times this Post has been reposted.'),
      ),
    }),
    v.description('Engagement metrics for the Post at the time of the request.'),
  ),
  v.metadata({ ref: 'PostPublicMetrics' }),
)

export type PostPublicMetrics = v.InferOutput<typeof PostPublicMetricsSchema>

export const PostReferencedPostsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('Unique identifier of the referenced Post.')),
          type: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['retweeted', 'quoted', 'replied_to']),
                v.description('The kind of Post-to-Post reference.'),
              ),
            ]),
            v.description('How this Post references the other Post.'),
          ),
        }),
        v.description('A reference from this Post to another Post (repost, quote, or reply).'),
      ),
    ),
    v.description(
      "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
    ),
  ),
  v.metadata({ ref: 'PostReferencedPosts' }),
)

export type PostReferencedPosts = v.InferOutput<typeof PostReferencedPostsSchema>

export const PostScopesSchema = v.pipe(
  v.pipe(
    v.object({
      followers: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether visibility of this Post is limited to the author's followers.",
        ),
      ),
    }),
    v.description('The scopes for this Post.'),
  ),
  v.metadata({ ref: 'PostScopes' }),
)

export type PostScopes = v.InferOutput<typeof PostScopesSchema>

export const PostSuggestedSourceLinksSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('URLs suggested as sources for this Post.')),
  v.metadata({ ref: 'PostSuggestedSourceLinks' }),
)

export type PostSuggestedSourceLinks = v.InferOutput<typeof PostSuggestedSourceLinksSchema>

export const PostSuggestedSourceLinksWithCountsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            count: v.pipe(
              v.nullable(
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
              ),
              v.description('Number of times this source link was suggested.'),
            ),
            url: v.pipe(v.nullable(v.string()), v.description('The suggested source URL.')),
          }),
        ),
        v.description(
          'A suggested source URL for this Post with the number of times it was suggested.',
        ),
      ),
    ),
    v.description(
      'Suggested source URLs for this Post, each with the number of times it was suggested.',
    ),
  ),
  v.metadata({ ref: 'PostSuggestedSourceLinksWithCounts' }),
)

export type PostSuggestedSourceLinksWithCounts = v.InferOutput<
  typeof PostSuggestedSourceLinksWithCountsSchema
>

export const PostWithheldSchema = v.pipe(
  v.pipe(
    v.object({
      copyright: v.pipe(
        v.boolean(),
        v.description('Indicates whether this content is withheld due to a copyright claim.'),
      ),
      country_codes: v.pipe(
        v.array(v.string()),
        v.description('Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.'),
      ),
      scope: v.optional(
        v.pipe(
          v.nullable(v.picklist(['post', 'user'])),
          v.description('Whether the withholding applies to a Post or a User.'),
        ),
      ),
    }),
    v.description('Withholding details for withheld content.'),
  ),
  v.metadata({ ref: 'PostWithheld' }),
)

export type PostWithheld = v.InferOutput<typeof PostWithheldSchema>

export const PostSchema = v.pipe(
  v.partial(
    v.object({
      article: v.object({}),
      article_title: v.pipe(
        v.object({}),
        v.description('Metadata about the long-form Article attached to this Post, if any.'),
      ),
      attachments: PostAttachmentsSchema,
      author_id: v.pipe(v.string(), v.description('Unique identifier of the author of this Post.')),
      card_uri: v.string(),
      community_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the Community this Post belongs to, if any.'),
      ),
      context_annotations: PostContextAnnotationsSchema,
      conversation_id: v.pipe(
        v.string(),
        v.description(
          "The ID of the conversation this Post belongs to (matches the root Post's ID).",
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time of the Post.'),
      ),
      display_text_range: PostDisplayTextRangeSchema,
      edit_controls: PostEditControlsSchema,
      edit_history_post_ids: v.pipe(
        v.array(v.string()),
        v.description("A list of Post IDs in this Post's edit history chain."),
      ),
      entities: PostEntitiesSchema,
      geo: PostGeoSchema,
      id: v.pipe(v.string(), v.description('Unique identifier of this Post.')),
      in_reply_to_user_id: v.pipe(
        v.string(),
        v.description('Unique identifier of the User this Post is replying to.'),
      ),
      lang: v.pipe(
        v.string(),
        v.description('Language of the Post, if detected by X. Returned as a BCP47 language tag.'),
      ),
      matched_media_notes: PostMatchedMediaNotesSchema,
      media_metadata: PostMediaMetadataSchema,
      non_public_metrics: v.pipe(
        v.object({}),
        v.description('Nonpublic engagement metrics for the Post at the time of the request.'),
      ),
      note_post: PostNotePostSchema,
      note_request_suggestions: PostNoteRequestSuggestionsSchema,
      organic_metrics: v.pipe(
        v.object({}),
        v.description(
          'Organic nonpublic engagement metrics for the Post at the time of the request.',
        ),
      ),
      paid_partnership: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
        ),
      ),
      possibly_sensitive: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
        ),
      ),
      promoted_metrics: v.pipe(
        v.object({}),
        v.description(
          'Promoted nonpublic engagement metrics for the Post at the time of the request.',
        ),
      ),
      public_metrics: PostPublicMetricsSchema,
      referenced_posts: PostReferencedPostsSchema,
      reply_settings: v.pipe(v.string(), v.description('Shows who can reply to this Post.')),
      scopes: PostScopesSchema,
      source: v.pipe(
        v.string(),
        v.description('The name of the app the user posted from. This is deprecated.'),
      ),
      suggested_source_links: PostSuggestedSourceLinksSchema,
      suggested_source_links_with_counts: PostSuggestedSourceLinksWithCountsSchema,
      text: v.pipe(v.string(), v.description('The content of the Post.')),
      username: v.string(),
      withheld: PostWithheldSchema,
    }),
  ),
  v.metadata({ ref: 'Post' }),
)

export type Post = v.InferOutput<typeof PostSchema>

export const TopicSchema = v.pipe(
  v.partial(v.object({ description: v.string(), id: v.string(), name: v.string() })),
  v.metadata({ ref: 'Topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const UserAffiliationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        badge_url: v.pipe(
          v.nullable(v.string()),
          v.description("URL of the affiliation badge image shown on the User's profile."),
        ),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('Description of the affiliation.'),
        ),
        url: v.pipe(v.nullable(v.string()), v.description('URL associated with the affiliation.')),
        user_id: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'A list of unique identifiers of the accounts this User is affiliated with.',
          ),
        ),
      }),
    ),
    v.description("Metadata about a user's affiliation."),
  ),
  v.metadata({ ref: 'UserAffiliation' }),
)

export type UserAffiliation = v.InferOutput<typeof UserAffiliationSchema>

export const UserConnectionStatusSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.picklist([
          'blocking',
          'follow_request_received',
          'follow_request_sent',
          'followed_by',
          'following',
          'muting',
        ]),
        v.description('A connection between the authenticated User and this User.'),
      ),
    ),
    v.description('Returns detailed information about the relationship between two users.'),
  ),
  v.metadata({ ref: 'UserConnectionStatus' }),
)

export type UserConnectionStatus = v.InferOutput<typeof UserConnectionStatusSchema>

export const UserEntitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                cashtags: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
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
                          v.description('End index in the text (exclusive).'),
                        ),
                        start: v.pipe(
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
                          v.description('Start index in the text (inclusive).'),
                        ),
                        tag: v.string(),
                      }),
                      v.description('A hashtag or cashtag entity.'),
                    ),
                  ),
                ),
                hashtags: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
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
                          v.description('End index in the text (exclusive).'),
                        ),
                        start: v.pipe(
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
                          v.description('Start index in the text (inclusive).'),
                        ),
                        tag: v.string(),
                      }),
                      v.description('A hashtag or cashtag entity.'),
                    ),
                  ),
                ),
                mentions: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        end: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        id: v.optional(v.nullable(v.string())),
                        start: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        username: v.string(),
                      }),
                      v.description('A user mention entity.'),
                    ),
                  ),
                ),
                urls: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        description: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Description of the linked page, when available.'),
                          ),
                        ),
                        display_url: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('The URL as displayed in the Post text.'),
                          ),
                        ),
                        end: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        expanded_url: v.optional(
                          v.pipe(v.nullable(v.string()), v.description('The fully resolved URL.')),
                        ),
                        images: v.optional(
                          v.nullable(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    height: v.nullable(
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
                                    ),
                                    url: v.nullable(v.string()),
                                    width: v.nullable(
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
                                    ),
                                  }),
                                ),
                                v.description('A preview image for a linked page.'),
                              ),
                            ),
                          ),
                        ),
                        media_key: v.optional(v.nullable(v.string())),
                        start: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        status: v.optional(
                          v.pipe(
                            v.nullable(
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
                            ),
                            v.description('HTTP status from resolving the URL.'),
                          ),
                        ),
                        title: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Title of the linked page, when available.'),
                          ),
                        ),
                        unwound_url: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('The final destination after following redirects.'),
                          ),
                        ),
                        url: v.pipe(v.string(), v.description('The t.co shortened URL.')),
                      }),
                      v.description('A URL entity found in profile text.'),
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description("Entities found in the User's bio."),
        ),
        url: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                urls: v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        description: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Description of the linked page, when available.'),
                          ),
                        ),
                        display_url: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('The URL as displayed in the Post text.'),
                          ),
                        ),
                        end: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        expanded_url: v.optional(
                          v.pipe(v.nullable(v.string()), v.description('The fully resolved URL.')),
                        ),
                        images: v.optional(
                          v.nullable(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    height: v.nullable(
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
                                    ),
                                    url: v.nullable(v.string()),
                                    width: v.nullable(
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
                                    ),
                                  }),
                                ),
                                v.description('A preview image for a linked page.'),
                              ),
                            ),
                          ),
                        ),
                        media_key: v.optional(v.nullable(v.string())),
                        start: v.pipe(
                          v.union([
                            v.bigint(),
                            v.pipe(v.number(), v.integer()),
                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                          ]),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        status: v.optional(
                          v.pipe(
                            v.nullable(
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
                            ),
                            v.description('HTTP status from resolving the URL.'),
                          ),
                        ),
                        title: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Title of the linked page, when available.'),
                          ),
                        ),
                        unwound_url: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('The final destination after following redirects.'),
                          ),
                        ),
                        url: v.pipe(v.string(), v.description('The t.co shortened URL.')),
                      }),
                      v.description('A URL entity found in profile text.'),
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description("Entities for the User's profile website URL."),
        ),
      }),
    ),
    v.description("A list of metadata found in the User's profile description."),
  ),
  v.metadata({ ref: 'UserEntities' }),
)

export type UserEntities = v.InferOutput<typeof UserEntitiesSchema>

export const UserPublicMetricsSchema = v.pipe(
  v.pipe(
    v.object({
      followers_count: v.pipe(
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
        v.description('Number of Users who follow this User.'),
      ),
      following_count: v.pipe(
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
        v.description('Number of Users this User follows.'),
      ),
      like_count: v.optional(
        v.pipe(
          v.nullable(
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
          ),
          v.description('Number of Posts this User has liked.'),
        ),
      ),
      listed_count: v.pipe(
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
        v.description('Number of Lists that include this User.'),
      ),
      media_count: v.optional(
        v.pipe(
          v.nullable(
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
          ),
          v.description('Number of media items posted by this User.'),
        ),
      ),
      post_count: v.pipe(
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
        v.description('Number of Posts (including Reposts) created by this User.'),
      ),
    }),
    v.description('A list of metrics for this User.'),
  ),
  v.metadata({ ref: 'UserPublicMetrics' }),
)

export type UserPublicMetrics = v.InferOutput<typeof UserPublicMetricsSchema>

export const UserSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      subscribes_to_you: v.pipe(
        v.boolean(),
        v.description('Indicates if this User subscribes to you.'),
      ),
    }),
    v.description('The subscription relationship between this User and you.'),
  ),
  v.metadata({ ref: 'UserSubscription' }),
)

export type UserSubscription = v.InferOutput<typeof UserSubscriptionSchema>

export const UserWithheldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country_codes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
          ),
        ),
        scope: v.pipe(
          v.nullable(v.literal('user')),
          v.description(
            'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
          ),
        ),
      }),
    ),
    v.description('Withholding details for withheld content.'),
  ),
  v.metadata({ ref: 'UserWithheld' }),
)

export type UserWithheld = v.InferOutput<typeof UserWithheldSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      active_follower_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
        ),
      ),
      affiliation: UserAffiliationSchema,
      confirmed_email: v.string(),
      connection_status: UserConnectionStatusSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time of this User.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The text of this User's profile description (also known as bio), if the User provided one.",
        ),
      ),
      entities: UserEntitiesSchema,
      id: v.pipe(v.string(), v.description('Unique identifier of this User.')),
      is_identity_verified: v.pipe(
        v.boolean(),
        v.description('Indicates if this User has completed identity verification.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
        ),
      ),
      most_recent_post_id: v.pipe(
        v.string(),
        v.description("Unique identifier of this User's most recent Post."),
      ),
      name: v.pipe(
        v.string(),
        v.description('The friendly name of this User, as shown on their profile.'),
      ),
      org_only: v.pipe(
        v.boolean(),
        v.description(
          "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
        ),
      ),
      parody: v.pipe(v.boolean(), v.description('Indicates if this User is a parody account.')),
      pinned_post_id: v.pipe(
        v.string(),
        v.description("Unique identifier of this User's pinned Post."),
      ),
      profile_banner_url: v.pipe(
        v.string(),
        v.description('The URL to the profile banner for this User.'),
      ),
      profile_image_url: v.pipe(
        v.string(),
        v.description('The URL to the profile image for this User.'),
      ),
      protected: v.pipe(
        v.boolean(),
        v.description(
          "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
        ),
      ),
      public_metrics: UserPublicMetricsSchema,
      receives_your_chat: v.pipe(
        v.string(),
        v.description(
          "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
        ),
      ),
      receives_your_dm: v.pipe(
        v.boolean(),
        v.description(
          "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
        ),
      ),
      subscriber_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of Premium subscribers of this User.'),
      ),
      subscribes_to_you: v.pipe(
        v.boolean(),
        v.description('Indicates if this User subscribes to you.'),
      ),
      subscription: UserSubscriptionSchema,
      subscription_type: v.pipe(
        v.string(),
        v.description(
          'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
        ),
      ),
      url: v.pipe(v.string(), v.description("The URL specified in the User's profile.")),
      username: v.pipe(v.string(), v.description('The X handle (screen name) of this User.')),
      verified: v.pipe(v.boolean(), v.description('Indicates if this User is a verified X User.')),
      verified_followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of verified followers of this User.'),
      ),
      verified_type: v.pipe(
        v.string(),
        v.description(
          'The X Blue verified type of the user, e.g.: blue, government, business or none.',
        ),
      ),
      withheld: UserWithheldSchema,
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ExpansionsSchema = v.pipe(
  v.partial(
    v.object({
      calls: v.array(CallSchema),
      media: v.array(MediaSchema),
      places: v.array(PlaceSchema),
      polls: v.array(PollSchema),
      posts: v.array(PostSchema),
      topics: v.array(TopicSchema),
      users: v.array(UserSchema),
    }),
  ),
  v.metadata({ ref: 'Expansions' }),
)

export type Expansions = v.InferOutput<typeof ExpansionsSchema>

export const ProfileUpdateActivityResponsePayloadSchema = v.pipe(
  v.partial(v.strictObject({ after: v.string(), before: v.string() })),
  v.metadata({ ref: 'ProfileUpdateActivityResponsePayload' }),
)

export type ProfileUpdateActivityResponsePayload = v.InferOutput<
  typeof ProfileUpdateActivityResponsePayloadSchema
>

export const NewsActivityResponsePayloadSchema = v.pipe(
  v.partial(
    v.strictObject({
      category: v.string(),
      headline: v.string(),
      hook: v.string(),
      summary: v.string(),
    }),
  ),
  v.metadata({ ref: 'NewsActivityResponsePayload' }),
)

export type NewsActivityResponsePayload = v.InferOutput<typeof NewsActivityResponsePayloadSchema>

export const TrendActivityLocationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      country: v.optional(v.string()),
      country_code: v.optional(v.string()),
      name: v.string(),
      parent_id: v.optional(v.pipe(v.number(), v.integer())),
      place_type: v.optional(v.picklist(['town', 'country', 'supername'])),
      woeid: v.pipe(v.number(), v.integer()),
    }),
    v.description('The location where the trend surfaced.'),
  ),
  v.metadata({ ref: 'TrendActivityLocation' }),
)

export type TrendActivityLocation = v.InferOutput<typeof TrendActivityLocationSchema>

export const TrendActivityResponsePayloadSchema = v.pipe(
  v.pipe(
    v.strictObject({
      location: TrendActivityLocationSchema,
      trend_name: v.string(),
      tweet_count: v.optional(v.pipe(v.number(), v.integer())),
    }),
    v.description('A newly surfaced trend in a WOEID location.'),
  ),
  v.metadata({ ref: 'TrendActivityResponsePayload' }),
)

export type TrendActivityResponsePayload = v.InferOutput<typeof TrendActivityResponsePayloadSchema>

export const FollowActivityResponsePayloadSchema = v.pipe(
  v.partial(v.strictObject({ source: UserSchema, target: UserSchema })),
  v.metadata({ ref: 'FollowActivityResponsePayload' }),
)

export type FollowActivityResponsePayload = v.InferOutput<
  typeof FollowActivityResponsePayloadSchema
>

export const PostIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a Post'),
    v.metadata({ examples: ['1346889436626259968'] }),
  ),
  v.metadata({ ref: 'PostId' }),
)

export type PostId = v.InferOutput<typeof PostIdSchema>

export const PostDeleteActivityResponsePayloadSchema = v.pipe(
  v.pipe(
    v.strictObject({ author_id: UserIdSchema, id: PostIdSchema }),
    v.description('The identity of a deleted Post.'),
  ),
  v.metadata({ ref: 'PostDeleteActivityResponsePayload' }),
)

export type PostDeleteActivityResponsePayload = v.InferOutput<
  typeof PostDeleteActivityResponsePayloadSchema
>

export const LikeIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,40}$/)),
    v.description('The unique identifier of this Like.'),
    v.metadata({ examples: ['8ba4f34e6235d905a46bac021d98e923'] }),
  ),
  v.metadata({ ref: 'LikeId' }),
)

export type LikeId = v.InferOutput<typeof LikeIdSchema>

export const LikeWithPostAuthorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Creation time of the Tweet.'),
          v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
        ),
        id: LikeIdSchema,
        liked_tweet_id: PostIdSchema,
        timestamp_ms: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Timestamp in milliseconds of creation.'),
        ),
        tweet_author_id: UserIdSchema,
      }),
    ),
    v.description('A Like event, with the tweet author user and the tweet being liked'),
  ),
  v.metadata({ ref: 'LikeWithPostAuthor' }),
)

export type LikeWithPostAuthor = v.InferOutput<typeof LikeWithPostAuthorSchema>

export const ActivityStreamingResponsePayloadSchema = v.pipe(
  v.union([
    v.intersect([
      ProfileUpdateActivityResponsePayloadSchema,
      v.object({
        '../event_type': v.picklist([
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
    ]),
    v.intersect([
      NewsActivityResponsePayloadSchema,
      v.object({ '../event_type': v.literal('news.new') }),
    ]),
    v.intersect([
      TrendActivityResponsePayloadSchema,
      v.object({ '../event_type': v.literal('trends.new') }),
    ]),
    v.intersect([
      FollowActivityResponsePayloadSchema,
      v.object({
        '../event_type': v.picklist([
          'follow.follow',
          'follow.unfollow',
          'subscriptions.subscribe',
          'subscriptions.unsubscribe',
        ]),
      }),
    ]),
    v.intersect([
      PostSchema,
      v.object({
        '../event_type': v.picklist([
          'post.create',
          'post.mention.create',
          'post.quote.create',
          'post.reply.create',
          'post.repost.create',
        ]),
      }),
    ]),
    v.intersect([
      PostDeleteActivityResponsePayloadSchema,
      v.object({ '../event_type': v.literal('post.delete') }),
    ]),
    v.intersect([
      LikeWithPostAuthorSchema,
      v.object({ '../event_type': v.literal('like.create') }),
    ]),
  ]),
  v.metadata({ ref: 'ActivityStreamingResponsePayload' }),
)

export type ActivityStreamingResponsePayload = v.InferOutput<
  typeof ActivityStreamingResponsePayloadSchema
>

export const ActivityStreamResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time the activity occurred, not when it was delivered.'),
              v.metadata({ examples: ['2026-10-06T22:20:14.123Z'] }),
            ),
            event_type: v.string(),
            event_uuid: ActivityEventIdSchema,
            filter: ActivitySubscriptionFilterSchema,
            includes: ExpansionsSchema,
            payload: ActivityStreamingResponsePayloadSchema,
            tag: v.string(),
          }),
        ),
        errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      }),
    ),
    v.description(
      'An activity event or error that can be returned by the x activity streaming API.',
    ),
  ),
  v.metadata({ ref: 'ActivityStreamResponse' }),
)

export type ActivityStreamResponse = v.InferOutput<typeof ActivityStreamResponseSchema>

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignature' }),
)

export type AddChatGroupAdminsActionSignaturesMessageEventSignature = v.InferOutput<
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupAdminsActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupAdminsActionSignatures' }),
)

export type AddChatGroupAdminsActionSignatures = v.InferOutput<
  typeof AddChatGroupAdminsActionSignaturesSchema
>

export const AddChatGroupAdminsRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(AddChatGroupAdminsActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    user_ids: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
      v.description('List of member user IDs to make admins.'),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupAdminsRequest' }),
)

export type AddChatGroupAdminsRequest = v.InferOutput<typeof AddChatGroupAdminsRequestSchema>

export const AddChatGroupAdminsResponseDataSchema = v.pipe(
  v.object({ added: v.pipe(v.boolean(), v.description('Whether the admins were added.')) }),
  v.metadata({ ref: 'AddChatGroupAdminsResponseData' }),
)

export type AddChatGroupAdminsResponseData = v.InferOutput<
  typeof AddChatGroupAdminsResponseDataSchema
>

export const AddChatGroupAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AddChatGroupAdminsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AddChatGroupAdminsResponse' }),
)

export type AddChatGroupAdminsResponse = v.InferOutput<typeof AddChatGroupAdminsResponseSchema>

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupMembersActionSignaturesMessageEventSignature' }),
)

export type AddChatGroupMembersActionSignaturesMessageEventSignature = v.InferOutput<
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupMembersActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      AddChatGroupMembersActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupMembersActionSignatures' }),
)

export type AddChatGroupMembersActionSignatures = v.InferOutput<
  typeof AddChatGroupMembersActionSignaturesSchema
>

export const AddChatGroupMembersConversationParticipantKeysSchema = v.pipe(
  v.object({
    encrypted_conversation_key: v.pipe(
      v.string(),
      v.description("Conversation key encrypted with this participant's public key."),
    ),
    public_key_version: v.pipe(
      v.string(),
      v.description("Version of the participant's public key used for encryption."),
    ),
    user_id: v.pipe(v.string(), v.description('Participant user ID.')),
  }),
  v.metadata({ ref: 'AddChatGroupMembersConversationParticipantKeys' }),
)

export type AddChatGroupMembersConversationParticipantKeys = v.InferOutput<
  typeof AddChatGroupMembersConversationParticipantKeysSchema
>

export const AddChatGroupMembersRequestSchema = v.pipe(
  v.object({
    action_signatures: v.optional(
      v.pipe(
        v.array(AddChatGroupMembersActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    conversation_key_version: v.optional(
      v.pipe(v.string(), v.description('Version of the new rotated conversation key.')),
    ),
    conversation_participant_keys: v.optional(
      v.pipe(
        v.array(AddChatGroupMembersConversationParticipantKeysSchema),
        v.description('Encrypted conversation keys for each participant.'),
      ),
    ),
    encrypted_avatar_url: v.optional(
      v.pipe(v.string(), v.description('Re-encrypted group avatar URL with new conversation key.')),
    ),
    encrypted_title: v.optional(
      v.pipe(v.string(), v.description('Re-encrypted group title with new conversation key.')),
    ),
    user_ids: v.pipe(
      v.array(v.string()),
      v.description('List of user IDs to add to the group conversation.'),
    ),
  }),
  v.metadata({ ref: 'AddChatGroupMembersRequest' }),
)

export type AddChatGroupMembersRequest = v.InferOutput<typeof AddChatGroupMembersRequestSchema>

export const AddChatGroupMembersResponseSchema = v.pipe(
  v.partial(v.object({ data: PostSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'AddChatGroupMembersResponse' }),
)

export type AddChatGroupMembersResponse = v.InferOutput<typeof AddChatGroupMembersResponseSchema>

export const AddChatModeratorRequestSchema = v.pipe(
  v.strictObject({
    user_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
      v.description('The user to appoint as a moderator.'),
    ),
  }),
  v.metadata({ ref: 'AddChatModeratorRequest' }),
)

export type AddChatModeratorRequest = v.InferOutput<typeof AddChatModeratorRequestSchema>

export const AddChatModeratorResponseDataSchema = v.pipe(
  v.object({
    moderator_user_ids: v.pipe(
      v.array(v.string()),
      v.description('The user IDs currently appointed as chat moderators.'),
    ),
  }),
  v.metadata({ ref: 'AddChatModeratorResponseData' }),
)

export type AddChatModeratorResponseData = v.InferOutput<typeof AddChatModeratorResponseDataSchema>

export const AddChatModeratorResponseSchema = v.pipe(
  v.partial(v.object({ data: AddChatModeratorResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'AddChatModeratorResponse' }),
)

export type AddChatModeratorResponse = v.InferOutput<typeof AddChatModeratorResponseSchema>

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'AddConversationKeysActionSignaturesMessageEventSignature' }),
)

export type AddConversationKeysActionSignaturesMessageEventSignature = v.InferOutput<
  typeof AddConversationKeysActionSignaturesMessageEventSignatureSchema
>

export const AddConversationKeysActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      AddConversationKeysActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AddConversationKeysActionSignatures' }),
)

export type AddConversationKeysActionSignatures = v.InferOutput<
  typeof AddConversationKeysActionSignaturesSchema
>

export const AddConversationKeysConversationParticipantKeysSchema = v.pipe(
  v.object({
    encrypted_conversation_key: v.pipe(
      v.string(),
      v.description("Conversation key encrypted with this participant's public key."),
    ),
    public_key_version: v.pipe(
      v.string(),
      v.description("Version of the participant's public key used for encryption."),
    ),
    user_id: v.pipe(v.string(), v.description('Participant user ID.')),
  }),
  v.metadata({ ref: 'AddConversationKeysConversationParticipantKeys' }),
)

export type AddConversationKeysConversationParticipantKeys = v.InferOutput<
  typeof AddConversationKeysConversationParticipantKeysSchema
>

export const AddConversationKeysRequestSchema = v.pipe(
  v.object({
    action_signatures: v.optional(
      v.pipe(
        v.array(AddConversationKeysActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    base64_encoded_key_rotation: v.optional(
      v.pipe(
        v.string(),
        v.description('Base64-encoded key rotation payload for ratchet tree key management.'),
      ),
    ),
    conversation_key_version: v.pipe(
      v.string(),
      v.description(
        'Version of the conversation encryption key (typically a timestamp in milliseconds).',
      ),
    ),
    conversation_participant_keys: v.pipe(
      v.array(AddConversationKeysConversationParticipantKeysSchema),
      v.description('Encrypted conversation keys for each participant.'),
    ),
  }),
  v.metadata({ ref: 'AddConversationKeysRequest' }),
)

export type AddConversationKeysRequest = v.InferOutput<typeof AddConversationKeysRequestSchema>

export const AddConversationKeysResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(v.string(), v.description('Canonical ID of the conversation.')),
      sequence_id: v.pipe(v.string(), v.description('Sequence ID of the key change.')),
    }),
  ),
  v.metadata({ ref: 'AddConversationKeysResponseData' }),
)

export type AddConversationKeysResponseData = v.InferOutput<
  typeof AddConversationKeysResponseDataSchema
>

export const AddConversationKeysResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AddConversationKeysResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AddConversationKeysResponse' }),
)

export type AddConversationKeysResponse = v.InferOutput<typeof AddConversationKeysResponseSchema>

export const AddListsMemberRequestSchema = v.pipe(
  v.strictObject({ user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'AddListsMemberRequest' }),
)

export type AddListsMemberRequest = v.InferOutput<typeof AddListsMemberRequestSchema>

export const AddListsMemberResponseDataSchema = v.pipe(
  v.object({
    is_member: v.pipe(
      v.boolean(),
      v.description('Indicates whether the user is a member of the List.'),
    ),
  }),
  v.metadata({ ref: 'AddListsMemberResponseData' }),
)

export type AddListsMemberResponseData = v.InferOutput<typeof AddListsMemberResponseDataSchema>

export const AddListsMemberResponseSchema = v.pipe(
  v.partial(v.object({ data: AddListsMemberResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'AddListsMemberResponse' }),
)

export type AddListsMemberResponse = v.InferOutput<typeof AddListsMemberResponseSchema>

export const AddMediaToLibraryMonetizationSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_countries: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z]{2}$/))),
        v.description(
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
        ),
      ),
      blocked_advertiser_category_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
        ),
      ),
      blocked_advertiser_ids: v.pipe(
        v.array(v.string()),
        v.description('Advertiser account ids whose ads may not run against the video.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
        ),
      ),
      program_id: v.pipe(
        v.string(),
        v.description(
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
        ),
      ),
      video_category_ids: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(2)),
        v.description(
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AddMediaToLibraryMonetization' }),
)

export type AddMediaToLibraryMonetization = v.InferOutput<
  typeof AddMediaToLibraryMonetizationSchema
>

export const AddMediaToLibraryRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('Description shown with the video in the player card.'),
      ),
    ),
    label: v.optional(v.pipe(v.string(), v.description('Label of the item in the library.'))),
    media_key: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+_[0-9]+$/)),
      v.description('The media key of the uploaded image, GIF or video to add.'),
    ),
    monetization: v.optional(
      v.pipe(
        AddMediaToLibraryMonetizationSchema,
        v.description('Monetization settings. Videos only.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the item in the library.'))),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description('Title shown with the video in the player card.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AddMediaToLibraryRequest' }),
)

export type AddMediaToLibraryRequest = v.InferOutput<typeof AddMediaToLibraryRequestSchema>

export const AddMediaToLibraryResponseDataSchema = v.pipe(
  v.object({ media_key: v.pipe(v.string(), v.description('The media key of the library item.')) }),
  v.metadata({ ref: 'AddMediaToLibraryResponseData' }),
)

export type AddMediaToLibraryResponseData = v.InferOutput<
  typeof AddMediaToLibraryResponseDataSchema
>

export const AddMediaToLibraryResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AddMediaToLibraryResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AddMediaToLibraryResponse' }),
)

export type AddMediaToLibraryResponse = v.InferOutput<typeof AddMediaToLibraryResponseSchema>

export const AddPostToAmplifyProgramsRequestSchema = v.pipe(
  v.object({
    blocked_advertiser_ids: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        v.description('Advertiser account ids whose pre-rolls may not run on this post.'),
      ),
    ),
    post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The post to publish. It must belong to the user.'),
    ),
    program_ids: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))), v.minLength(1)),
      v.description('The programs to publish the post into.'),
    ),
    promotion_ends_at: v.optional(
      v.pipe(v.string(), v.description('When promotion of the post ends (ISO 8601).')),
    ),
  }),
  v.metadata({ ref: 'AddPostToAmplifyProgramsRequest' }),
)

export type AddPostToAmplifyProgramsRequest = v.InferOutput<
  typeof AddPostToAmplifyProgramsRequestSchema
>

export const AddPostToAmplifyProgramsResponseDataSchema = v.pipe(
  v.object({
    added: v.pipe(v.boolean(), v.description('Whether the post was published into the programs.')),
  }),
  v.metadata({ ref: 'AddPostToAmplifyProgramsResponseData' }),
)

export type AddPostToAmplifyProgramsResponseData = v.InferOutput<
  typeof AddPostToAmplifyProgramsResponseDataSchema
>

export const AddPostToAmplifyProgramsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AddPostToAmplifyProgramsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AddPostToAmplifyProgramsResponse' }),
)

export type AddPostToAmplifyProgramsResponse = v.InferOutput<
  typeof AddPostToAmplifyProgramsResponseSchema
>

export const AddUserPublicKeyPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      identity_public_key_signature: v.pipe(
        v.string(),
        v.description('Signature over the identity public key.'),
      ),
      public_key: v.pipe(v.string(), v.description('Identity public key (base64 encoded).')),
      public_key_fingerprint: v.pipe(
        v.string(),
        v.description('Fingerprint of the identity public key.'),
      ),
      registration_method: v.pipe(
        v.string(),
        v.description('Registration method for the public key.'),
      ),
      signing_public_key: v.pipe(v.string(), v.description('Signing public key (base64 encoded).')),
      signing_public_key_signature: v.pipe(
        v.string(),
        v.description('Signature over the signing public key.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AddUserPublicKeyPublicKey' }),
)

export type AddUserPublicKeyPublicKey = v.InferOutput<typeof AddUserPublicKeyPublicKeySchema>

export const AddUserPublicKeyRequestSchema = v.pipe(
  v.object({
    public_key: v.pipe(
      AddUserPublicKeyPublicKeySchema,
      v.description('Public key registration payload.'),
    ),
  }),
  v.metadata({ ref: 'AddUserPublicKeyRequest' }),
)

export type AddUserPublicKeyRequest = v.InferOutput<typeof AddUserPublicKeyRequestSchema>

export const AddUserPublicKeyResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      juicebox_config: v.pipe(
        v.object({}),
        v.description('Juicebox recovery-service configuration for this key.'),
      ),
      public_key_version: v.pipe(
        v.string(),
        v.description('Version assigned to the registered public key.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AddUserPublicKeyResponseData' }),
)

export type AddUserPublicKeyResponseData = v.InferOutput<typeof AddUserPublicKeyResponseDataSchema>

export const AddUserPublicKeyResponseSchema = v.pipe(
  v.partial(v.object({ data: AddUserPublicKeyResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'AddUserPublicKeyResponse' }),
)

export type AddUserPublicKeyResponse = v.InferOutput<typeof AddUserPublicKeyResponseSchema>

export const AnalyticsTimestampedMetricsSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          metrics: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  app_install_attempts: v.nullable(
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
                  ),
                  app_opens: v.nullable(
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
                  ),
                  bookmarks: v.nullable(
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
                  ),
                  detail_expands: v.nullable(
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
                  ),
                  email_tweet: v.nullable(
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
                  ),
                  engagements: v.nullable(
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
                  ),
                  follows: v.nullable(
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
                  ),
                  hashtag_clicks: v.nullable(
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
                  ),
                  impressions: v.nullable(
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
                  ),
                  likes: v.nullable(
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
                  ),
                  media_views: v.nullable(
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
                  ),
                  permalink_clicks: v.nullable(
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
                  ),
                  quote_tweets: v.nullable(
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
                  ),
                  replies: v.nullable(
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
                  ),
                  retweets: v.nullable(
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
                  ),
                  shares: v.nullable(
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
                  ),
                  unfollows: v.nullable(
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
                  ),
                  unlikes: v.nullable(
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
                  ),
                  url_clicks: v.nullable(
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
                  ),
                  user_profile_clicks: v.nullable(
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
                  ),
                }),
              ),
            ),
            v.description('Engagement metric counts for this bucket.'),
          ),
          timestamp: v.pipe(
            v.nullable(v.string()),
            v.description('Start of the metrics bucket, as an ISO 8601 date-time.'),
          ),
        }),
      ),
    ),
    v.description(
      'Time-bucketed engagement metrics for the Post, one entry per granularity bucket.',
    ),
  ),
  v.metadata({ ref: 'AnalyticsTimestampedMetrics' }),
)

export type AnalyticsTimestampedMetrics = v.InferOutput<typeof AnalyticsTimestampedMetricsSchema>

export const AnalyticsSchema = v.pipe(
  v.partial(
    v.object({
      app_install_attempts: v.pipe(v.number(), v.integer()),
      app_opens: v.pipe(v.number(), v.integer()),
      bookmarks: v.pipe(v.number(), v.integer()),
      detail_expands: v.pipe(v.number(), v.integer()),
      email_tweet: v.pipe(v.number(), v.integer()),
      engagements: v.pipe(v.number(), v.integer()),
      follows: v.pipe(v.number(), v.integer()),
      hashtag_clicks: v.pipe(v.number(), v.integer()),
      id: v.string(),
      impressions: v.pipe(v.number(), v.integer()),
      likes: v.pipe(v.number(), v.integer()),
      media_views: v.pipe(v.number(), v.integer()),
      permalink_clicks: v.pipe(v.number(), v.integer()),
      quote_tweets: v.pipe(v.number(), v.integer()),
      replies: v.pipe(v.number(), v.integer()),
      retweets: v.pipe(v.number(), v.integer()),
      shares: v.pipe(v.number(), v.integer()),
      timestamp: v.string(),
      timestamped_metrics: AnalyticsTimestampedMetricsSchema,
      unfollows: v.pipe(v.number(), v.integer()),
      unlikes: v.pipe(v.number(), v.integer()),
      url_clicks: v.pipe(v.number(), v.integer()),
      user_profile_clicks: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Analytics' }),
)

export type Analytics = v.InferOutput<typeof AnalyticsSchema>

export const AnalyticsIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a Analytics'),
  ),
  v.metadata({ ref: 'AnalyticsId' }),
)

export type AnalyticsId = v.InferOutput<typeof AnalyticsIdSchema>

export const AppendMediaUploadRequestSchema = v.pipe(
  v.strictObject({
    media: v.pipe(
      v.union([v.file(), v.string()]),
      v.description(
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      ),
    ),
    segment_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999)),
      v.description("The segment's position in the file, counting from 0."),
    ),
  }),
  v.metadata({ ref: 'AppendMediaUploadRequest' }),
)

export type AppendMediaUploadRequest = v.InferOutput<typeof AppendMediaUploadRequestSchema>

export const AppendMediaUploadResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch seconds when the upload session expires.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AppendMediaUploadResponseData' }),
)

export type AppendMediaUploadResponseData = v.InferOutput<
  typeof AppendMediaUploadResponseDataSchema
>

export const AppendMediaUploadResponseSchema = v.pipe(
  v.partial(
    v.object({ data: AppendMediaUploadResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'AppendMediaUploadResponse' }),
)

export type AppendMediaUploadResponse = v.InferOutput<typeof AppendMediaUploadResponseSchema>

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature' }),
)

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature = v.InferOutput<
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const ApproveChatGroupAdminRequestActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ApproveChatGroupAdminRequestActionSignatures' }),
)

export type ApproveChatGroupAdminRequestActionSignatures = v.InferOutput<
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema
>

export const ApproveChatGroupAdminRequestRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(ApproveChatGroupAdminRequestActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ApproveChatGroupAdminRequestRequest' }),
)

export type ApproveChatGroupAdminRequestRequest = v.InferOutput<
  typeof ApproveChatGroupAdminRequestRequestSchema
>

export const ApproveChatGroupAdminRequestResponseDataSchema = v.pipe(
  v.object({
    approved: v.pipe(v.boolean(), v.description('Whether the admin request was approved.')),
  }),
  v.metadata({ ref: 'ApproveChatGroupAdminRequestResponseData' }),
)

export type ApproveChatGroupAdminRequestResponseData = v.InferOutput<
  typeof ApproveChatGroupAdminRequestResponseDataSchema
>

export const ApproveChatGroupAdminRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: ApproveChatGroupAdminRequestResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'ApproveChatGroupAdminRequestResponse' }),
)

export type ApproveChatGroupAdminRequestResponse = v.InferOutput<
  typeof ApproveChatGroupAdminRequestResponseSchema
>

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'ArchiveChatConversationActionSignaturesMessageEventSignature' }),
)

export type ArchiveChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const ArchiveChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      ArchiveChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ArchiveChatConversationActionSignatures' }),
)

export type ArchiveChatConversationActionSignatures = v.InferOutput<
  typeof ArchiveChatConversationActionSignaturesSchema
>

export const ArchiveChatConversationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(ArchiveChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ArchiveChatConversationRequest' }),
)

export type ArchiveChatConversationRequest = v.InferOutput<
  typeof ArchiveChatConversationRequestSchema
>

export const ArchiveChatConversationResponseDataSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the conversation is archived for the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'ArchiveChatConversationResponseData' }),
)

export type ArchiveChatConversationResponseData = v.InferOutput<
  typeof ArchiveChatConversationResponseDataSchema
>

export const ArchiveChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ArchiveChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ArchiveChatConversationResponse' }),
)

export type ArchiveChatConversationResponse = v.InferOutput<
  typeof ArchiveChatConversationResponseSchema
>

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = v.pipe(
  v.strictObject({
    from_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start index of the tagged span.'),
    ),
    text: v.pipe(v.string(), v.description('The tagged text.')),
    to_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('End index of the tagged span.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksDataCashtags' }),
)

export type ArticleCreateDraftContentStateBlocksDataCashtags = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = v.pipe(
  v.strictObject({
    from_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start index of the tagged span.'),
    ),
    text: v.pipe(v.string(), v.description('The tagged text.')),
    to_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('End index of the tagged span.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksDataHashtags' }),
)

export type ArticleCreateDraftContentStateBlocksDataHashtags = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = v.pipe(
  v.strictObject({
    from_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start index of the tagged span.'),
    ),
    text: v.pipe(v.string(), v.description('The tagged text.')),
    to_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('End index of the tagged span.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksDataMentions' }),
)

export type ArticleCreateDraftContentStateBlocksDataMentions = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema
>

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = v.pipe(
  v.strictObject({
    from_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start index of the tagged span.'),
    ),
    text: v.pipe(v.string(), v.description('The tagged text.')),
    to_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('End index of the tagged span.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksDataUrls' }),
)

export type ArticleCreateDraftContentStateBlocksDataUrls = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksDataUrlsSchema
>

export const ArticleCreateDraftContentStateBlocksDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      cashtags: v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksDataCashtagsSchema),
        v.description('Cashtag spans in this block.'),
      ),
      hashtags: v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksDataHashtagsSchema),
        v.description('Hashtag spans in this block.'),
      ),
      mentions: v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksDataMentionsSchema),
        v.description('Mention spans in this block.'),
      ),
      urls: v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksDataUrlsSchema),
        v.description('URL spans in this block.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksData' }),
)

export type ArticleCreateDraftContentStateBlocksData = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksDataSchema
>

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('The key of the referenced entity, as an integer.'),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Length of the entity range.'),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start offset in the text.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksEntityRanges' }),
)

export type ArticleCreateDraftContentStateBlocksEntityRanges = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema
>

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = v.pipe(
  v.strictObject({
    length: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Length of the styled range.'),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start offset in the text.'),
    ),
    style: v.pipe(
      v.picklist(['bold', 'italic', 'strikethrough']),
      v.description('The inline style.'),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocksInlineStyleRanges' }),
)

export type ArticleCreateDraftContentStateBlocksInlineStyleRanges = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema
>

export const ArticleCreateDraftContentStateBlocksSchema = v.pipe(
  v.strictObject({
    data: v.optional(
      v.pipe(
        ArticleCreateDraftContentStateBlocksDataSchema,
        v.description('Block-level metadata for mentions, hashtags, cashtags, and URLs.'),
      ),
    ),
    entity_ranges: v.optional(
      v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksEntityRangesSchema),
        v.description(
          'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
        ),
      ),
    ),
    inline_style_ranges: v.optional(
      v.pipe(
        v.array(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema),
        v.description(
          'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
        ),
      ),
    ),
    key: v.optional(v.pipe(v.string(), v.description('Optional block key.'))),
    text: v.pipe(
      v.string(),
      v.description(
        'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
      ),
    ),
    type: v.pipe(
      v.picklist([
        'unstyled',
        'header-one',
        'header-two',
        'unordered-list-item',
        'ordered-list-item',
        'blockquote',
        'atomic',
      ]),
      v.description(
        'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
      ),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateBlocks' }),
)

export type ArticleCreateDraftContentStateBlocks = v.InferOutput<
  typeof ArticleCreateDraftContentStateBlocksSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = v.pipe(
  v.strictObject({ media_category: v.string(), media_id: v.string() }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateEntitiesValueDataMediaItems' }),
)

export type ArticleCreateDraftContentStateEntitiesValueDataMediaItems = v.InferOutput<
  typeof ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      caption: v.pipe(v.string(), v.description('Caption text.')),
      entity_key: v.pipe(
        v.string(),
        v.description(
          'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
        ),
      ),
      markdown: v.pipe(
        v.string(),
        v.description(
          'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
        ),
      ),
      media_items: v.pipe(
        v.array(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema),
        v.description('Media keys. Used with type image.'),
      ),
      post_id: v.pipe(
        v.string(),
        v.description('The ID of the post to embed. Used with type post.'),
      ),
      url: v.pipe(v.string(), v.description('The URL. Used with type link.')),
    }),
  ),
  v.metadata({ ref: 'ArticleCreateDraftContentStateEntitiesValueData' }),
)

export type ArticleCreateDraftContentStateEntitiesValueData = v.InferOutput<
  typeof ArticleCreateDraftContentStateEntitiesValueDataSchema
>

export const ArticleCreateDraftContentStateEntitiesValueSchema = v.pipe(
  v.strictObject({
    data: v.pipe(
      ArticleCreateDraftContentStateEntitiesValueDataSchema,
      v.description(
        'Fields: post_id (post), url (link), media_items (image), markdown (markdown), entity_key (emoji). divider and latex use an empty data object; latex source is the block text, and emoji uses the block text for the character(s). Tables are markdown; article storage has no table entity type.',
      ),
    ),
    mutability: v.pipe(
      v.picklist(['immutable', 'mutable', 'segmented']),
      v.description(
        'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
      ),
    ),
    type: v.pipe(
      v.picklist(['post', 'link', 'image', 'emoji', 'markdown', 'divider', 'latex']),
      v.description(
        'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
      ),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateEntitiesValue' }),
)

export type ArticleCreateDraftContentStateEntitiesValue = v.InferOutput<
  typeof ArticleCreateDraftContentStateEntitiesValueSchema
>

export const ArticleCreateDraftContentStateEntitiesSchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description(
        'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
      ),
    ),
    value: ArticleCreateDraftContentStateEntitiesValueSchema,
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentStateEntities' }),
)

export type ArticleCreateDraftContentStateEntities = v.InferOutput<
  typeof ArticleCreateDraftContentStateEntitiesSchema
>

export const ArticleCreateDraftContentStateSchema = v.pipe(
  v.strictObject({
    blocks: v.pipe(
      v.array(ArticleCreateDraftContentStateBlocksSchema),
      v.description('The text blocks that make up the article body.'),
    ),
    entities: v.pipe(
      v.array(ArticleCreateDraftContentStateEntitiesSchema),
      v.description(
        'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
      ),
    ),
  }),
  v.metadata({ ref: 'ArticleCreateDraftContentState' }),
)

export type ArticleCreateDraftContentState = v.InferOutput<
  typeof ArticleCreateDraftContentStateSchema
>

export const ArticleCreateDraftCoverMediaSchema = v.pipe(
  v.strictObject({
    media_category: v.pipe(v.string(), v.description('The media category (e.g. tweet_image).')),
    media_id: v.pipe(v.string(), v.description('The media ID from the media upload endpoint.')),
  }),
  v.metadata({ ref: 'ArticleCreateDraftCoverMedia' }),
)

export type ArticleCreateDraftCoverMedia = v.InferOutput<typeof ArticleCreateDraftCoverMediaSchema>

export const ArticleCreateDraftRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      content_state: v.pipe(
        ArticleCreateDraftContentStateSchema,
        v.description(
          'DraftJS content state representing the article body. Special formatting (markdown/code/tables, dividers, LaTeX, emoji, images, embedded posts) uses atomic blocks with entity_ranges pointing into entities.',
        ),
      ),
      cover_media: v.optional(
        v.pipe(
          ArticleCreateDraftCoverMediaSchema,
          v.description('Optional cover media for the Article.'),
        ),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The title of the Article.'),
      ),
    }),
    v.description('Create a draft Article.'),
  ),
  v.metadata({ ref: 'ArticleCreateDraftRequest' }),
)

export type ArticleCreateDraftRequest = v.InferOutput<typeof ArticleCreateDraftRequestSchema>

export const ArticleCreateDraftResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Unique identifier of the created draft Article.'),
    ),
    title: v.pipe(v.string(), v.description('The title of the draft Article.')),
  }),
  v.metadata({ ref: 'ArticleCreateDraftResponseData' }),
)

export type ArticleCreateDraftResponseData = v.InferOutput<
  typeof ArticleCreateDraftResponseDataSchema
>

export const ArticleCreateDraftResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ArticleCreateDraftResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ArticleCreateDraftResponse' }),
)

export type ArticleCreateDraftResponse = v.InferOutput<typeof ArticleCreateDraftResponseSchema>

export const ArticlePublishResponseDataSchema = v.pipe(
  v.object({
    post_id: v.pipe(
      v.string(),
      v.description('The ID of the post created for the published Article.'),
    ),
  }),
  v.metadata({ ref: 'ArticlePublishResponseData' }),
)

export type ArticlePublishResponseData = v.InferOutput<typeof ArticlePublishResponseDataSchema>

export const ArticlePublishResponseSchema = v.pipe(
  v.partial(v.object({ data: ArticlePublishResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'ArticlePublishResponse' }),
)

export type ArticlePublishResponse = v.InferOutput<typeof ArticlePublishResponseSchema>

export const BlockUsersDmsResponseDataSchema = v.pipe(
  v.object({
    blocked: v.pipe(v.boolean(), v.description('Indicates whether the target user is DM-blocked.')),
  }),
  v.metadata({ ref: 'BlockUsersDmsResponseData' }),
)

export type BlockUsersDmsResponseData = v.InferOutput<typeof BlockUsersDmsResponseDataSchema>

export const BlockUsersDmsResponseSchema = v.pipe(
  v.partial(v.object({ data: BlockUsersDmsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'BlockUsersDmsResponse' }),
)

export type BlockUsersDmsResponse = v.InferOutput<typeof BlockUsersDmsResponseSchema>

export const BroadcastSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.boolean(),
      broadcast_id: v.string(),
      chat_option: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
      created_at_ms: v.string(),
      end_ms: v.string(),
      height: v.pipe(v.number(), v.integer()),
      id: v.string(),
      image_url: v.string(),
      image_url_medium: v.string(),
      image_url_small: v.string(),
      is_high_latency: v.boolean(),
      language: v.string(),
      live_category_id: v.pipe(
        v.string(),
        v.description(
          'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
        ),
      ),
      media_key: v.string(),
      scheduled_end_ms: v.string(),
      scheduled_start_ms: v.string(),
      share_url: v.string(),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the source the broadcast streams from, as returned by GET /2/sources.',
        ),
      ),
      start_ms: v.string(),
      state: v.string(),
      title: v.string(),
      total_watched: v.string(),
      total_watching: v.string(),
      tweet_id: v.string(),
      twitter_user_id: v.string(),
      updated_at_ms: v.string(),
      width: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Broadcast' }),
)

export type Broadcast = v.InferOutput<typeof BroadcastSchema>

export const BroadcastChatMessageSchema = v.pipe(
  v.partial(
    v.object({
      author_id: v.string(),
      author_name: v.string(),
      author_username: v.string(),
      broadcast_id: v.string(),
      created_at_ms: v.string(),
      id: v.string(),
      relay_source: v.string(),
      relay_user: v.string(),
      reply_to: v.string(),
      text: v.string(),
    }),
  ),
  v.metadata({ ref: 'BroadcastChatMessage' }),
)

export type BroadcastChatMessage = v.InferOutput<typeof BroadcastChatMessageSchema>

export const BroadcastChatMuteSchema = v.pipe(
  v.partial(
    v.object({
      end_at_ms: v.pipe(
        v.string(),
        v.description(
          'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
        ),
      ),
      user_id: v.pipe(v.string(), v.description("The muted user's ID.")),
    }),
  ),
  v.metadata({ ref: 'BroadcastChatMute' }),
)

export type BroadcastChatMute = v.InferOutput<typeof BroadcastChatMuteSchema>

export const CancelScheduledCallResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      cancelled: v.pipe(v.boolean(), v.description('Whether the occurrences are cancelled.')),
    }),
  ),
  v.metadata({ ref: 'CancelScheduledCallResponseData' }),
)

export type CancelScheduledCallResponseData = v.InferOutput<
  typeof CancelScheduledCallResponseDataSchema
>

export const CancelScheduledCallResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CancelScheduledCallResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CancelScheduledCallResponse' }),
)

export type CancelScheduledCallResponse = v.InferOutput<typeof CancelScheduledCallResponseSchema>

export const ChatConversationAdminSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        add_member: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether only admins may add members.'),
        ),
        block_screen_capture: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
          ),
        ),
        edit_group_info: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether only admins may edit group info.'),
        ),
        edit_message_ttl: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether only admins may edit the message TTL.'),
        ),
        send_message: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether only admins may send messages.'),
        ),
        start_call: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether only admins may start a call.'),
        ),
      }),
    ),
    v.description(
      'Group actions restricted to admins. true means only admins can perform the action.',
    ),
  ),
  v.metadata({ ref: 'ChatConversationAdminSettings' }),
)

export type ChatConversationAdminSettings = v.InferOutput<
  typeof ChatConversationAdminSettingsSchema
>

export const ChatConversationInviteSchema = v.pipe(
  v.pipe(
    v.object({
      admin_user_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Unique identifier of the admin who turned on the invite link.'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(v.nullable(v.string()), v.description('When the invite link stops working.')),
      ),
      invite_url: v.pipe(v.string(), v.description('The shareable invite link.')),
      token: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Token identifying this invite link.')),
      ),
      welcome_message: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Message shown to Users who join through the invite link.'),
        ),
      ),
    }),
    v.description('An active invite link for a group Chat conversation.'),
  ),
  v.metadata({ ref: 'ChatConversationInvite' }),
)

export type ChatConversationInvite = v.InferOutput<typeof ChatConversationInviteSchema>

export const ChatConversationPendingMemberIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
    ),
  ),
  v.metadata({ ref: 'ChatConversationPendingMemberIds' }),
)

export type ChatConversationPendingMemberIds = v.InferOutput<
  typeof ChatConversationPendingMemberIdsSchema
>

export const ChatConversationSchema = v.pipe(
  v.partial(
    v.object({
      admin_ids: v.array(v.string()),
      admin_settings: ChatConversationAdminSettingsSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      group_avatar_url: v.string(),
      group_description: v.pipe(
        v.string(),
        v.description(
          'The group description, encrypted with the conversation key like group_name.',
        ),
      ),
      group_description_key_version: v.pipe(
        v.string(),
        v.description('The conversation key version that group_description is encrypted with.'),
      ),
      group_name: v.string(),
      id: v.string(),
      invite: ChatConversationInviteSchema,
      is_archived: v.pipe(
        v.boolean(),
        v.description('Whether the authenticated user archived this conversation.'),
      ),
      is_muted: v.boolean(),
      last_read_event_id: v.pipe(
        v.string(),
        v.description(
          'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
        ),
      ),
      member_ids: v.array(v.string()),
      message_ttl_ms: v.pipe(v.number(), v.integer()),
      newest_event_id: v.pipe(
        v.string(),
        v.description('The ID of the latest notifying message in the conversation.'),
      ),
      participant_ids: v.array(v.string()),
      pending_member_ids: ChatConversationPendingMemberIdsSchema,
      screen_capture_blocking_enabled: v.boolean(),
      screen_capture_detection_enabled: v.boolean(),
      type: v.string(),
      unread: v.pipe(
        v.boolean(),
        v.description(
          'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatConversation' }),
)

export type ChatConversation = v.InferOutput<typeof ChatConversationSchema>

export const ChatGroupInviteSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('ID of the group conversation the link joins.'),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description('When the link expires (ISO 8601). Absent when the link does not expire.'),
      ),
      group_avatar_url: v.pipe(
        v.string(),
        v.description(
          'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
        ),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('Group name shown on the invite preview, stored unencrypted.'),
      ),
      invite_url: v.pipe(v.string(), v.description('Shareable invite link.')),
      join_state: v.pipe(
        v.string(),
        v.description(
          "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
        ),
      ),
      member_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of members in the group.'),
      ),
      token: v.pipe(
        v.string(),
        v.description('Invite token. Together with the conversation ID it identifies the link.'),
      ),
      welcome_message: v.pipe(
        v.string(),
        v.description('Message shown to people who open the link.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatGroupInvite' }),
)

export type ChatGroupInvite = v.InferOutput<typeof ChatGroupInviteSchema>

export const ChatMediaUploadAppendRequestSchema = v.pipe(
  v.strictObject({
    conversation_id: v.pipe(
      v.string(),
      v.description('The XChat conversation the upload belongs to.'),
    ),
    media: v.pipe(
      v.union([v.file(), v.string()]),
      v.description(
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      ),
    ),
    media_hash_key: v.pipe(
      v.string(),
      v.description('The media hash key returned by the initialize step.'),
    ),
    segment_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)),
      v.description('The index of this segment in the upload sequence.'),
    ),
  }),
  v.metadata({ ref: 'ChatMediaUploadAppendRequest' }),
)

export type ChatMediaUploadAppendRequest = v.InferOutput<typeof ChatMediaUploadAppendRequestSchema>

export const ChatMediaUploadAppendResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch seconds when the upload session expires.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatMediaUploadAppendResponseData' }),
)

export type ChatMediaUploadAppendResponseData = v.InferOutput<
  typeof ChatMediaUploadAppendResponseDataSchema
>

export const ChatMediaUploadAppendResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ChatMediaUploadAppendResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ChatMediaUploadAppendResponse' }),
)

export type ChatMediaUploadAppendResponse = v.InferOutput<
  typeof ChatMediaUploadAppendResponseSchema
>

export const ChatMediaUploadFinalizeRequestSchema = v.pipe(
  v.strictObject({
    conversation_id: v.pipe(
      v.string(),
      v.description('The XChat conversation the upload belongs to.'),
    ),
    media_hash_key: v.pipe(
      v.string(),
      v.description('The media hash key returned by the initialize step.'),
    ),
    message_id: v.optional(
      v.pipe(v.string(), v.description('Optional message identifier associated with the upload.')),
    ),
    num_parts: v.pipe(
      v.string(),
      v.description('Total number of uploaded parts, as a numeric string.'),
    ),
    ttl_msec: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional TTL for the media in milliseconds, as a numeric string.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ChatMediaUploadFinalizeRequest' }),
)

export type ChatMediaUploadFinalizeRequest = v.InferOutput<
  typeof ChatMediaUploadFinalizeRequestSchema
>

export const ChatMediaUploadFinalizeResponseDataSchema = v.pipe(
  v.object({ success: v.pipe(v.boolean(), v.description('Whether the upload was finalized.')) }),
  v.metadata({ ref: 'ChatMediaUploadFinalizeResponseData' }),
)

export type ChatMediaUploadFinalizeResponseData = v.InferOutput<
  typeof ChatMediaUploadFinalizeResponseDataSchema
>

export const ChatMediaUploadFinalizeResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ChatMediaUploadFinalizeResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ChatMediaUploadFinalizeResponse' }),
)

export type ChatMediaUploadFinalizeResponse = v.InferOutput<
  typeof ChatMediaUploadFinalizeResponseSchema
>

export const ChatMediaUploadInitializeRequestSchema = v.pipe(
  v.strictObject({
    conversation_id: v.pipe(
      v.string(),
      v.description('The XChat conversation the upload belongs to.'),
    ),
    total_bytes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total size of the media upload in bytes.'),
    ),
  }),
  v.metadata({ ref: 'ChatMediaUploadInitializeRequest' }),
)

export type ChatMediaUploadInitializeRequest = v.InferOutput<
  typeof ChatMediaUploadInitializeRequestSchema
>

export const ChatMediaUploadInitializeResponseDataSchema = v.pipe(
  v.object({
    conversation_id: v.pipe(v.string(), v.description('Canonical ID of the conversation.')),
    media_hash_key: v.pipe(v.string(), v.description('Hash key addressing the uploaded media.')),
    session_id: v.pipe(v.string(), v.description('Upload session ID.')),
  }),
  v.metadata({ ref: 'ChatMediaUploadInitializeResponseData' }),
)

export type ChatMediaUploadInitializeResponseData = v.InferOutput<
  typeof ChatMediaUploadInitializeResponseDataSchema
>

export const ChatMediaUploadInitializeResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ChatMediaUploadInitializeResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ChatMediaUploadInitializeResponse' }),
)

export type ChatMediaUploadInitializeResponse = v.InferOutput<
  typeof ChatMediaUploadInitializeResponseSchema
>

export const ChatMessageEventSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.string(),
      conversation_key_version: v.pipe(
        v.string(),
        v.description(
          "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
        ),
      ),
      conversation_token: v.pipe(
        v.string(),
        v.description('Usually present on encrypted events; unencrypted events have none.'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      encoded_event: v.string(),
      id: v.string(),
      is_trusted: v.boolean(),
      message_event_signature: v.pipe(
        v.object({}),
        v.description(
          'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
        ),
      ),
      previous_id: v.string(),
      sender_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'ChatMessageEvent' }),
)

export type ChatMessageEvent = v.InferOutput<typeof ChatMessageEventSchema>

export const ChatMessageRequestConversationKeyEventsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('The conversation key change events needed to decrypt `message_events`.'),
  ),
  v.metadata({ ref: 'ChatMessageRequestConversationKeyEvents' }),
)

export type ChatMessageRequestConversationKeyEvents = v.InferOutput<
  typeof ChatMessageRequestConversationKeyEventsSchema
>

export const ChatMessageRequestMessageEventsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
    ),
  ),
  v.metadata({ ref: 'ChatMessageRequestMessageEvents' }),
)

export type ChatMessageRequestMessageEvents = v.InferOutput<
  typeof ChatMessageRequestMessageEventsSchema
>

export const ChatMessageRequestSocialProofUserIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('IDs of users the authenticated user follows who also follow the sender.'),
  ),
  v.metadata({ ref: 'ChatMessageRequestSocialProofUserIds' }),
)

export type ChatMessageRequestSocialProofUserIds = v.InferOutput<
  typeof ChatMessageRequestSocialProofUserIdsSchema
>

export const ChatMessageRequestSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The 1:1 conversation ID: both user IDs joined by a hyphen.'),
      ),
      conversation_key_events: ChatMessageRequestConversationKeyEventsSchema,
      encoded_message_create_event: v.pipe(
        v.string(),
        v.description(
          'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
        ),
      ),
      has_more_events: v.pipe(
        v.boolean(),
        v.description('Whether the conversation has older message events than `message_events`.'),
      ),
      message_events: ChatMessageRequestMessageEventsSchema,
      sender_id: v.pipe(v.string(), v.description('The user ID of the user who sent the request.')),
      sender_recently_modified_profile: v.pipe(
        v.boolean(),
        v.description(
          'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
        ),
      ),
      social_proof_user_ids: ChatMessageRequestSocialProofUserIdsSchema,
    }),
  ),
  v.metadata({ ref: 'ChatMessageRequest' }),
)

export type ChatMessageRequest = v.InferOutput<typeof ChatMessageRequestSchema>

export const ChatMessageRequestDetailConversationKeyEventsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('The conversation key change events needed to decrypt `message_events`.'),
  ),
  v.metadata({ ref: 'ChatMessageRequestDetailConversationKeyEvents' }),
)

export type ChatMessageRequestDetailConversationKeyEvents = v.InferOutput<
  typeof ChatMessageRequestDetailConversationKeyEventsSchema
>

export const ChatMessageRequestDetailMessageEventsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
    ),
  ),
  v.metadata({ ref: 'ChatMessageRequestDetailMessageEvents' }),
)

export type ChatMessageRequestDetailMessageEvents = v.InferOutput<
  typeof ChatMessageRequestDetailMessageEventsSchema
>

export const ChatMessageRequestDetailSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The 1:1 conversation ID: both user IDs joined by a hyphen.'),
      ),
      conversation_key_events: ChatMessageRequestDetailConversationKeyEventsSchema,
      has_more_events: v.pipe(
        v.boolean(),
        v.description(
          "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
        ),
      ),
      message_events: ChatMessageRequestDetailMessageEventsSchema,
      message_request_state: v.pipe(
        v.string(),
        v.description(
          "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
        ),
      ),
      participant_id: v.pipe(
        v.string(),
        v.description(
          'The other user in the conversation: the sender when `message_request_state` is `received`.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatMessageRequestDetail' }),
)

export type ChatMessageRequestDetail = v.InferOutput<typeof ChatMessageRequestDetailSchema>

export const ChatPinnedMessageSchema = v.pipe(
  v.partial(
    v.object({
      encoded_event: v.pipe(
        v.string(),
        v.description('Base64-encoded Thrift pin event with end-to-end encrypted contents.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatPinnedMessage' }),
)

export type ChatPinnedMessage = v.InferOutput<typeof ChatPinnedMessageSchema>

export const ChatSettingsAvSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        av_call_permissions: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                accept_calls_from_addressbook: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether the user accepts calls from address-book contacts.'),
                ),
                accept_calls_from_everyone: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether the user accepts calls from anyone.'),
                ),
                accept_calls_from_following: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether the user accepts calls from accounts they follow.'),
                ),
                accept_calls_from_verified: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Whether the user accepts calls from verified accounts.'),
                ),
              }),
            ),
          ),
          v.description('Who may place audio or video calls to the user.'),
        ),
        has_av_calls_enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether audio and video calls are enabled.'),
        ),
        has_enhanced_call_privacy_enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether enhanced call privacy is enabled.'),
        ),
      }),
    ),
    v.description('Audio and video call settings.'),
  ),
  v.metadata({ ref: 'ChatSettingsAvSettings' }),
)

export type ChatSettingsAvSettings = v.InferOutput<typeof ChatSettingsAvSettingsSchema>

export const ChatSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allow_dms_from: v.pipe(
        v.string(),
        v.description(
          'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
        ),
      ),
      always_allow_dms_from_subscribers: v.pipe(
        v.boolean(),
        v.description(
          "Whether the user's subscribers can always message them regardless of allow_dms_from.",
        ),
      ),
      av_settings: ChatSettingsAvSettingsSchema,
      dm_quality_filter: v.pipe(
        v.string(),
        v.description(
          'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
        ),
      ),
      dm_receipt_settings: v.pipe(
        v.string(),
        v.description(
          'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChatSettings' }),
)

export type ChatSettings = v.InferOutput<typeof ChatSettingsSchema>

export const CommunitySchema = v.pipe(
  v.partial(
    v.object({
      access: v.string(),
      created_at: v.string(),
      description: v.string(),
      id: v.string(),
      join_policy: v.string(),
      member_count: v.pipe(v.number(), v.integer()),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Community' }),
)

export type Community = v.InferOutput<typeof CommunitySchema>

export const CommunityIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a Community'),
  ),
  v.metadata({ ref: 'CommunityId' }),
)

export type CommunityId = v.InferOutput<typeof CommunityIdSchema>

export const ComplianceJobSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.string(),
      download_expires_at: v.string(),
      download_url: v.string(),
      id: v.string(),
      name: v.string(),
      resumable: v.boolean(),
      status: v.string(),
      type: v.string(),
      upload_expires_at: v.string(),
      upload_url: v.string(),
    }),
  ),
  v.metadata({ ref: 'ComplianceJob' }),
)

export type ComplianceJob = v.InferOutput<typeof ComplianceJobSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      client_ip: v.string(),
      connected_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      disconnect_reason: v.string(),
      disconnected_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endpoint_name: v.string(),
      id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
    v.description('A two-letter ISO 3166-1 alpha-2 country code.'),
    v.metadata({ examples: ['US'] }),
  ),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CreateAccountActivitySubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateAccountActivitySubscriptionRequest' }),
)

export type CreateAccountActivitySubscriptionRequest = v.InferOutput<
  typeof CreateAccountActivitySubscriptionRequestSchema
>

export const CreateAccountActivitySubscriptionResponseDataSchema = v.pipe(
  v.object({
    subscribed: v.pipe(v.boolean(), v.description('Whether the subscription is active.')),
  }),
  v.metadata({ ref: 'CreateAccountActivitySubscriptionResponseData' }),
)

export type CreateAccountActivitySubscriptionResponseData = v.InferOutput<
  typeof CreateAccountActivitySubscriptionResponseDataSchema
>

export const CreateAccountActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateAccountActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateAccountActivitySubscriptionResponse' }),
)

export type CreateAccountActivitySubscriptionResponse = v.InferOutput<
  typeof CreateAccountActivitySubscriptionResponseSchema
>

export const CreateActivitySubscriptionFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      direction: v.pipe(
        v.picklist(['inbound', 'outbound']),
        v.description(
          'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
        ),
      ),
      keyword: v.pipe(v.string(), v.description('Optional keyword filter.')),
      qualifiers: v.pipe(v.object({}), v.description('Optional event-specific string predicates.')),
      user_id: v.pipe(
        v.string(),
        v.description(
          'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateActivitySubscriptionFilter' }),
)

export type CreateActivitySubscriptionFilter = v.InferOutput<
  typeof CreateActivitySubscriptionFilterSchema
>

export const CreateActivitySubscriptionRequestSchema = v.pipe(
  v.strictObject({
    event_type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
        ),
      ),
    ),
    filter: v.pipe(CreateActivitySubscriptionFilterSchema, v.description('Subscription filter.')),
    tag: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Optional caller-defined tag.'),
      ),
    ),
    webhook_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Webhook to deliver the subscription events to.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateActivitySubscriptionRequest' }),
)

export type CreateActivitySubscriptionRequest = v.InferOutput<
  typeof CreateActivitySubscriptionRequestSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      direction: v.pipe(
        v.string(),
        v.description(
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
        ),
      ),
      keyword: v.pipe(v.string(), v.description('Optional keyword filter.')),
      qualifiers: v.pipe(
        v.object({}),
        v.description('Event-specific string predicates applied to the subscription.'),
      ),
      user_id: v.pipe(v.string(), v.description('User the subscription is scoped to.')),
    }),
  ),
  v.metadata({ ref: 'CreateActivitySubscriptionResponseDataSubscriptionFilter' }),
)

export type CreateActivitySubscriptionResponseDataSubscriptionFilter = v.InferOutput<
  typeof CreateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      created_at: v.pipe(v.string(), v.description('Subscription creation time.')),
      event_type: v.pipe(v.string(), v.description('Activity event type in dot notation.')),
      expires_at: v.pipe(v.string(), v.description('Subscription expiration time.')),
      filter: v.pipe(
        CreateActivitySubscriptionResponseDataSubscriptionFilterSchema,
        v.description('Subscription filter.'),
      ),
      subscription_id: v.pipe(v.string(), v.description('Unique identifier of the subscription.')),
      tag: v.pipe(v.string(), v.description('Optional caller-defined tag.')),
      updated_at: v.pipe(v.string(), v.description('Subscription last-update time.')),
      webhook_id: v.pipe(v.string(), v.description('Webhook receiving the subscription events.')),
    }),
  ),
  v.metadata({ ref: 'CreateActivitySubscriptionResponseDataSubscription' }),
)

export type CreateActivitySubscriptionResponseDataSubscription = v.InferOutput<
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema
>

export const CreateActivitySubscriptionResponseDataSchema = v.pipe(
  v.partial(v.object({ subscription: CreateActivitySubscriptionResponseDataSubscriptionSchema })),
  v.metadata({ ref: 'CreateActivitySubscriptionResponseData' }),
)

export type CreateActivitySubscriptionResponseData = v.InferOutput<
  typeof CreateActivitySubscriptionResponseDataSchema
>

export const CreateActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateActivitySubscriptionResponse' }),
)

export type CreateActivitySubscriptionResponse = v.InferOutput<
  typeof CreateActivitySubscriptionResponseSchema
>

export const CreateBotRequestSchema = v.pipe(
  v.strictObject({
    display_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description("The bot's display name; defaults to the handle."),
      ),
    ),
    handle: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{5,15}$/), v.minCodePoints(5), v.maxCodePoints(15)),
      v.description(
        "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
      ),
    ),
    org_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateBotRequest' }),
)

export type CreateBotRequest = v.InferOutput<typeof CreateBotRequestSchema>

export const CreateBotResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description("Unique identifier of the bot's User account."),
    ),
    name: v.optional(v.pipe(v.string(), v.description("The bot's display name."))),
    org_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
        ),
      ),
    ),
    scopes: v.optional(
      v.pipe(v.array(v.string()), v.description("Scopes granted to the bot's bearer token.")),
    ),
    token: v.pipe(
      v.string(),
      v.description("The bot's bearer token. Returned exactly once; store it securely."),
    ),
    token_expires_at_ms: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("Expiry of the bot's bearer token, in epoch milliseconds."),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description("The bot's X handle (screen name)."))),
  }),
  v.metadata({ ref: 'CreateBotResponseData' }),
)

export type CreateBotResponseData = v.InferOutput<typeof CreateBotResponseDataSchema>

export const CreateBotResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateBotResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateBotResponse' }),
)

export type CreateBotResponse = v.InferOutput<typeof CreateBotResponseSchema>

export const CreateBroadcastRequestSchema = v.pipe(
  v.strictObject({
    additional_source_ids: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(2)),
        v.description(
          "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
        ),
      ),
    ),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    live_category_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
        ),
      ),
    ),
    locale: v.optional(v.pipe(v.string(), v.description('Broadcast language, e.g. `en`.'))),
    should_not_tweet: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Skip the Post announcing the broadcast. Defaults to false.'),
      ),
    ),
    source_id: v.pipe(
      v.string(),
      v.description(
        "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
      ),
    ),
    title: v.optional(
      v.pipe(v.string(), v.description("Broadcast title. Defaults to the user's display name.")),
    ),
  }),
  v.metadata({ ref: 'CreateBroadcastRequest' }),
)

export type CreateBroadcastRequest = v.InferOutput<typeof CreateBroadcastRequestSchema>

export const CreateBroadcastResponseDataSchema = v.pipe(
  v.object({
    broadcast_id: v.pipe(v.string(), v.description('Broadcast id; the same as `id`.')),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id.')),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    live_category_id: v.optional(
      v.pipe(v.string(), v.description("The broadcast's live category. Missing when it has none.")),
    ),
    media_key: v.optional(v.pipe(v.string(), v.description('Media key of the broadcast.'))),
    share_url: v.pipe(v.string(), v.description("The broadcast's watch page.")),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.pipe(v.string(), v.description('Broadcast state, `RUNNING` once live.')),
    title: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    tweet_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateBroadcastResponseData' }),
)

export type CreateBroadcastResponseData = v.InferOutput<typeof CreateBroadcastResponseDataSchema>

export const CreateBroadcastResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateBroadcastResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateBroadcastResponse' }),
)

export type CreateBroadcastResponse = v.InferOutput<typeof CreateBroadcastResponseSchema>

export const CreateCallRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      audio_only: v.pipe(v.boolean(), v.description('Start the call without video.')),
      conversation_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9:_-]+$/), v.maxCodePoints(128)),
        v.description('XChat conversation to start the call in.'),
      ),
      join_policy: v.pipe(
        v.picklist(['open', 'closed', 'trusted']),
        v.description(
          "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
        ),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Title shown to participants.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateCallRequest' }),
)

export type CreateCallRequest = v.InferOutput<typeof CreateCallRequestSchema>

export const CreateCallResponseDataSchema = v.pipe(
  v.strictObject({
    conversation_id: v.optional(
      v.pipe(v.string(), v.description('XChat conversation the call belongs to, if any.')),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Creation time (RFC 3339).'))),
    host_id: v.optional(v.pipe(v.string(), v.description("X user id of the call's host."))),
    id: v.pipe(v.string(), v.description('Unique identifier of the call; also its join secret.')),
    join_policy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
        ),
      ),
    ),
    join_url: v.optional(
      v.pipe(v.string(), v.description('Link people open to join the call on X.')),
    ),
    participant_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('People in the call right now.')),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title of the call.'))),
    viewer_may_join: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the authenticated user may join without asking the host.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateCallResponseData' }),
)

export type CreateCallResponseData = v.InferOutput<typeof CreateCallResponseDataSchema>

export const CreateCallResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateCallResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateCallResponse' }),
)

export type CreateCallResponse = v.InferOutput<typeof CreateCallResponseSchema>

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'CreateChatConversationActionSignaturesMessageEventSignature' }),
)

export type CreateChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof CreateChatConversationActionSignaturesMessageEventSignatureSchema
>

export const CreateChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      CreateChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateChatConversationActionSignatures' }),
)

export type CreateChatConversationActionSignatures = v.InferOutput<
  typeof CreateChatConversationActionSignaturesSchema
>

export const CreateChatConversationConversationParticipantKeysSchema = v.pipe(
  v.object({
    encrypted_conversation_key: v.pipe(
      v.string(),
      v.description("Conversation key encrypted with this participant's public key."),
    ),
    public_key_version: v.pipe(
      v.string(),
      v.description("Version of the participant's public key used for encryption."),
    ),
    user_id: v.pipe(v.string(), v.description('Participant user ID.')),
  }),
  v.metadata({ ref: 'CreateChatConversationConversationParticipantKeys' }),
)

export type CreateChatConversationConversationParticipantKeys = v.InferOutput<
  typeof CreateChatConversationConversationParticipantKeysSchema
>

export const CreateChatConversationRequestSchema = v.pipe(
  v.object({
    action_signatures: v.optional(
      v.pipe(
        v.array(CreateChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    base64_encoded_key_rotation: v.optional(
      v.pipe(v.string(), v.description('Base64-encoded key rotation payload.')),
    ),
    conversation_id: v.pipe(v.string(), v.description('Client-generated conversation ID.')),
    conversation_key_version: v.pipe(
      v.string(),
      v.description('Version of the conversation encryption key.'),
    ),
    conversation_participant_keys: v.pipe(
      v.array(CreateChatConversationConversationParticipantKeysSchema),
      v.description('Encrypted conversation keys for each participant.'),
    ),
    group_admins: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('User IDs of group admins. Defaults to the creator if omitted.'),
      ),
    ),
    group_avatar_url: v.optional(
      v.pipe(v.string(), v.description('URL of the avatar image for the group conversation.')),
    ),
    group_description: v.optional(
      v.pipe(v.string(), v.description('Description for the group conversation.')),
    ),
    group_members: v.pipe(
      v.array(v.string()),
      v.description('User IDs of group members to include in the conversation.'),
    ),
    group_name: v.optional(
      v.pipe(v.string(), v.description('Display name for the group conversation.')),
    ),
    ttl_msec: v.optional(
      v.pipe(
        v.string(),
        v.description('Message time-to-live in milliseconds. Messages expire after this duration.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateChatConversationRequest' }),
)

export type CreateChatConversationRequest = v.InferOutput<
  typeof CreateChatConversationRequestSchema
>

export const CreateChatConversationResponseDataSchema = v.pipe(
  v.object({
    conversation_id: v.pipe(v.string(), v.description('Canonical ID of the created conversation.')),
    conversation_key_change_sequence_id: v.optional(
      v.pipe(v.string(), v.description('Sequence ID of the conversation key change.')),
    ),
  }),
  v.metadata({ ref: 'CreateChatConversationResponseData' }),
)

export type CreateChatConversationResponseData = v.InferOutput<
  typeof CreateChatConversationResponseDataSchema
>

export const CreateChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateChatConversationResponse' }),
)

export type CreateChatConversationResponse = v.InferOutput<
  typeof CreateChatConversationResponseSchema
>

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignature' }),
)

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignature = v.InferOutput<
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupAdminRequestActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateChatGroupAdminRequestActionSignatures' }),
)

export type CreateChatGroupAdminRequestActionSignatures = v.InferOutput<
  typeof CreateChatGroupAdminRequestActionSignaturesSchema
>

export const CreateChatGroupAdminRequestRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(CreateChatGroupAdminRequestActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateChatGroupAdminRequestRequest' }),
)

export type CreateChatGroupAdminRequestRequest = v.InferOutput<
  typeof CreateChatGroupAdminRequestRequestSchema
>

export const CreateChatGroupAdminRequestResponseDataSchema = v.pipe(
  v.object({
    requested: v.pipe(v.boolean(), v.description('Whether the admin request was created.')),
  }),
  v.metadata({ ref: 'CreateChatGroupAdminRequestResponseData' }),
)

export type CreateChatGroupAdminRequestResponseData = v.InferOutput<
  typeof CreateChatGroupAdminRequestResponseDataSchema
>

export const CreateChatGroupAdminRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateChatGroupAdminRequestResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateChatGroupAdminRequestResponse' }),
)

export type CreateChatGroupAdminRequestResponse = v.InferOutput<
  typeof CreateChatGroupAdminRequestResponseSchema
>

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignature' }),
)

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignature = v.InferOutput<
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupJoinRequestActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateChatGroupJoinRequestActionSignatures' }),
)

export type CreateChatGroupJoinRequestActionSignatures = v.InferOutput<
  typeof CreateChatGroupJoinRequestActionSignaturesSchema
>

export const CreateChatGroupJoinRequestRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(CreateChatGroupJoinRequestActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    token: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{10}$/)),
      v.description("The 10-character invite token from the group's invite link."),
    ),
  }),
  v.metadata({ ref: 'CreateChatGroupJoinRequestRequest' }),
)

export type CreateChatGroupJoinRequestRequest = v.InferOutput<
  typeof CreateChatGroupJoinRequestRequestSchema
>

export const CreateChatGroupJoinRequestResponseDataSchema = v.pipe(
  v.object({
    requested: v.pipe(v.boolean(), v.description('Whether the join request was created.')),
  }),
  v.metadata({ ref: 'CreateChatGroupJoinRequestResponseData' }),
)

export type CreateChatGroupJoinRequestResponseData = v.InferOutput<
  typeof CreateChatGroupJoinRequestResponseDataSchema
>

export const CreateChatGroupJoinRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateChatGroupJoinRequestResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateChatGroupJoinRequestResponse' }),
)

export type CreateChatGroupJoinRequestResponse = v.InferOutput<
  typeof CreateChatGroupJoinRequestResponseSchema
>

export const CreateCommunityNotesInfoSchema = v.pipe(
  v.strictObject({
    classification: v.pipe(
      v.picklist(['misinformed_or_potentially_misleading', 'not_misleading']),
      v.description('Community Note classification.'),
    ),
    is_media_note: v.optional(
      v.pipe(v.boolean(), v.description('Whether the note is a media note.')),
    ),
    misleading_tags: v.pipe(
      v.array(
        v.picklist([
          'disputed_claim_as_fact',
          'factual_error',
          'manipulated_media',
          'misinterpreted_satire',
          'missing_important_context',
          'other',
          'outdated_information',
        ]),
      ),
      v.description('Tags describing why the Post is misleading.'),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.regex(/^(?=[\s\S]*https?:\/\/\S+)[\s\S]+$/)),
      v.description('The text summary of the Community Note (must contain a URL).'),
    ),
    trustworthy_sources: v.pipe(
      v.boolean(),
      v.description('Whether the note cites trustworthy sources.'),
    ),
  }),
  v.metadata({ ref: 'CreateCommunityNotesInfo' }),
)

export type CreateCommunityNotesInfo = v.InferOutput<typeof CreateCommunityNotesInfoSchema>

export const CreateCommunityNotesRequestSchema = v.pipe(
  v.strictObject({
    info: v.pipe(CreateCommunityNotesInfoSchema, v.description('The Community Note contents.')),
    post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('ID of the Post the note is about.'),
    ),
    test_mode: v.pipe(
      v.boolean(),
      v.description('If true, the note is only for testing and is not publicly visible.'),
    ),
  }),
  v.metadata({ ref: 'CreateCommunityNotesRequest' }),
)

export type CreateCommunityNotesRequest = v.InferOutput<typeof CreateCommunityNotesRequestSchema>

export const CreateCommunityNotesResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the created Community Note.')),
  }),
  v.metadata({ ref: 'CreateCommunityNotesResponseData' }),
)

export type CreateCommunityNotesResponseData = v.InferOutput<
  typeof CreateCommunityNotesResponseDataSchema
>

export const CreateCommunityNotesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateCommunityNotesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateCommunityNotesResponse' }),
)

export type CreateCommunityNotesResponse = v.InferOutput<typeof CreateCommunityNotesResponseSchema>

export const CreateComplianceJobsRequestSchema = v.pipe(
  v.strictObject({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('A user-provided name for this job.'),
      ),
    ),
    resumable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to enable the upload URL with support for resumable uploads.'),
      ),
    ),
    type: v.pipe(v.picklist(['tweets', 'users']), v.description('Type of compliance job to list.')),
  }),
  v.metadata({ ref: 'CreateComplianceJobsRequest' }),
)

export type CreateComplianceJobsRequest = v.InferOutput<typeof CreateComplianceJobsRequestSchema>

export const CreateComplianceJobsResponseSchema = v.pipe(
  v.partial(v.object({ data: ComplianceJobSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateComplianceJobsResponse' }),
)

export type CreateComplianceJobsResponse = v.InferOutput<typeof CreateComplianceJobsResponseSchema>

export const CreateDirectMessagesByConversationIdAttachmentsSchema = v.pipe(
  v.strictObject({
    media_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('A media id to attach to the message.'),
    ),
  }),
  v.metadata({ ref: 'CreateDirectMessagesByConversationIdAttachments' }),
)

export type CreateDirectMessagesByConversationIdAttachments = v.InferOutput<
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema
>

export const CreateDirectMessagesByConversationIdRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `text`, `attachments` is required.'),
  ),
  v.metadata({ ref: 'CreateDirectMessagesByConversationIdRequest' }),
)

export type CreateDirectMessagesByConversationIdRequest = v.InferOutput<
  typeof CreateDirectMessagesByConversationIdRequestSchema
>

export const CreateDirectMessagesByConversationIdResponseDataSchema = v.pipe(
  v.object({
    dm_conversation_id: v.pipe(
      v.string(),
      v.description('The conversation the message was sent to.'),
    ),
    dm_event_id: v.pipe(v.string(), v.description('The id of the created DM event.')),
  }),
  v.metadata({ ref: 'CreateDirectMessagesByConversationIdResponseData' }),
)

export type CreateDirectMessagesByConversationIdResponseData = v.InferOutput<
  typeof CreateDirectMessagesByConversationIdResponseDataSchema
>

export const CreateDirectMessagesByConversationIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateDirectMessagesByConversationIdResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateDirectMessagesByConversationIdResponse' }),
)

export type CreateDirectMessagesByConversationIdResponse = v.InferOutput<
  typeof CreateDirectMessagesByConversationIdResponseSchema
>

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = v.pipe(
  v.strictObject({
    media_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('A media id to attach to the message.'),
    ),
  }),
  v.metadata({ ref: 'CreateDirectMessagesByParticipantIdAttachments' }),
)

export type CreateDirectMessagesByParticipantIdAttachments = v.InferOutput<
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema
>

export const CreateDirectMessagesByParticipantIdRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `text`, `attachments` is required.'),
  ),
  v.metadata({ ref: 'CreateDirectMessagesByParticipantIdRequest' }),
)

export type CreateDirectMessagesByParticipantIdRequest = v.InferOutput<
  typeof CreateDirectMessagesByParticipantIdRequestSchema
>

export const CreateDirectMessagesByParticipantIdResponseDataSchema = v.pipe(
  v.object({
    dm_conversation_id: v.pipe(
      v.string(),
      v.description('The conversation the message was sent to.'),
    ),
    dm_event_id: v.pipe(v.string(), v.description('The id of the created DM event.')),
  }),
  v.metadata({ ref: 'CreateDirectMessagesByParticipantIdResponseData' }),
)

export type CreateDirectMessagesByParticipantIdResponseData = v.InferOutput<
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema
>

export const CreateDirectMessagesByParticipantIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateDirectMessagesByParticipantIdResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateDirectMessagesByParticipantIdResponse' }),
)

export type CreateDirectMessagesByParticipantIdResponse = v.InferOutput<
  typeof CreateDirectMessagesByParticipantIdResponseSchema
>

export const CreateDirectMessagesConversationMessageAttachmentsSchema = v.pipe(
  v.strictObject({
    media_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('A media id to attach to the message.'),
    ),
  }),
  v.metadata({ ref: 'CreateDirectMessagesConversationMessageAttachments' }),
)

export type CreateDirectMessagesConversationMessageAttachments = v.InferOutput<
  typeof CreateDirectMessagesConversationMessageAttachmentsSchema
>

export const CreateDirectMessagesConversationMessageSchema = v.pipe(
  v.partial(
    v.strictObject({
      attachments: v.pipe(
        v.array(CreateDirectMessagesConversationMessageAttachmentsSchema),
        v.description('Attachments to include with the message.'),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Text of the Direct Message.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateDirectMessagesConversationMessage' }),
)

export type CreateDirectMessagesConversationMessage = v.InferOutput<
  typeof CreateDirectMessagesConversationMessageSchema
>

export const CreateDirectMessagesConversationRequestSchema = v.pipe(
  v.strictObject({
    conversation_type: v.pipe(
      v.literal('Group'),
      v.description('The conversation type to create. Supports `Group` only.'),
    ),
    message: v.pipe(
      CreateDirectMessagesConversationMessageSchema,
      v.description('The initial Direct Message to send to the conversation.'),
    ),
    participant_ids: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        v.minLength(2),
        v.maxLength(49),
      ),
      v.description('Participants for the conversation.'),
    ),
  }),
  v.metadata({ ref: 'CreateDirectMessagesConversationRequest' }),
)

export type CreateDirectMessagesConversationRequest = v.InferOutput<
  typeof CreateDirectMessagesConversationRequestSchema
>

export const CreateDirectMessagesConversationResponseDataSchema = v.pipe(
  v.object({
    dm_conversation_id: v.pipe(v.string(), v.description('The id of the created conversation.')),
    dm_event_id: v.pipe(v.string(), v.description('The id of the created DM event.')),
  }),
  v.metadata({ ref: 'CreateDirectMessagesConversationResponseData' }),
)

export type CreateDirectMessagesConversationResponseData = v.InferOutput<
  typeof CreateDirectMessagesConversationResponseDataSchema
>

export const CreateDirectMessagesConversationResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: CreateDirectMessagesConversationResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'CreateDirectMessagesConversationResponse' }),
)

export type CreateDirectMessagesConversationResponse = v.InferOutput<
  typeof CreateDirectMessagesConversationResponseSchema
>

export const CreateListsRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Description of the List (up to 100 characters).'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
      v.description('Name of the List (1-25 characters).'),
    ),
    private: v.optional(v.pipe(v.boolean(), v.description('Whether the List is private.'))),
  }),
  v.metadata({ ref: 'CreateListsRequest' }),
)

export type CreateListsRequest = v.InferOutput<typeof CreateListsRequestSchema>

export const CreateListsResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the created List.')),
    name: v.pipe(v.string(), v.description('The name of the created List.')),
  }),
  v.metadata({ ref: 'CreateListsResponseData' }),
)

export type CreateListsResponseData = v.InferOutput<typeof CreateListsResponseDataSchema>

export const CreateListsResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateListsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateListsResponse' }),
)

export type CreateListsResponse = v.InferOutput<typeof CreateListsResponseSchema>

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = v.pipe(
  v.partial(v.object({ allow_download: v.boolean() })),
  v.metadata({ ref: 'CreateMediaMetadataMetadataAllowDownloadStatus' }),
)

export type CreateMediaMetadataMetadataAllowDownloadStatus = v.InferOutput<
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema
>

export const CreateMediaMetadataMetadataAltTextSchema = v.pipe(
  v.object({ text: v.pipe(v.string(), v.maxCodePoints(1000)) }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataAltText' }),
)

export type CreateMediaMetadataMetadataAltText = v.InferOutput<
  typeof CreateMediaMetadataMetadataAltTextSchema
>

export const CreateMediaMetadataMetadataContentExpirationSchema = v.pipe(
  v.object({ timestamp_sec: v.number() }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataContentExpiration' }),
)

export type CreateMediaMetadataMetadataContentExpiration = v.InferOutput<
  typeof CreateMediaMetadataMetadataContentExpirationSchema
>

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = v.pipe(
  v.object({ whitelist: v.array(v.string()) }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataDomainRestrictions' }),
)

export type CreateMediaMetadataMetadataDomainRestrictions = v.InferOutput<
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema
>

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = v.pipe(
  v.object({ id: v.string(), provider: v.string() }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataFoundMediaOrigin' }),
)

export type CreateMediaMetadataMetadataFoundMediaOrigin = v.InferOutput<
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema
>

export const CreateMediaMetadataMetadataManagementInfoSchema = v.pipe(
  v.object({ managed: v.boolean() }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataManagementInfo' }),
)

export type CreateMediaMetadataMetadataManagementInfo = v.InferOutput<
  typeof CreateMediaMetadataMetadataManagementInfoSchema
>

export const CreateMediaMetadataMetadataPreviewImageSchema = v.pipe(
  v.object({ media_key: v.object({}) }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataPreviewImage' }),
)

export type CreateMediaMetadataMetadataPreviewImage = v.InferOutput<
  typeof CreateMediaMetadataMetadataPreviewImageSchema
>

export const CreateMediaMetadataMetadataSharedInfoSchema = v.pipe(
  v.object({ shared: v.boolean() }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataSharedInfo' }),
)

export type CreateMediaMetadataMetadataSharedInfo = v.InferOutput<
  typeof CreateMediaMetadataMetadataSharedInfoSchema
>

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateMediaMetadataMetadataStickerInfoStickers' }),
)

export type CreateMediaMetadataMetadataStickerInfoStickers = v.InferOutput<
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema
>

export const CreateMediaMetadataMetadataStickerInfoSchema = v.pipe(
  v.object({ stickers: v.array(CreateMediaMetadataMetadataStickerInfoStickersSchema) }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataStickerInfo' }),
)

export type CreateMediaMetadataMetadataStickerInfo = v.InferOutput<
  typeof CreateMediaMetadataMetadataStickerInfoSchema
>

export const CreateMediaMetadataMetadataUploadSourceSchema = v.pipe(
  v.object({ upload_source: v.string() }),
  v.metadata({ ref: 'CreateMediaMetadataMetadataUploadSource' }),
)

export type CreateMediaMetadataMetadataUploadSource = v.InferOutput<
  typeof CreateMediaMetadataMetadataUploadSourceSchema
>

export const CreateMediaMetadataMetadataSchema = v.pipe(
  v.partial(
    v.object({
      allow_download_status: CreateMediaMetadataMetadataAllowDownloadStatusSchema,
      alt_text: CreateMediaMetadataMetadataAltTextSchema,
      audience_policy: v.object({}),
      content_expiration: CreateMediaMetadataMetadataContentExpirationSchema,
      domain_restrictions: CreateMediaMetadataMetadataDomainRestrictionsSchema,
      found_media_origin: CreateMediaMetadataMetadataFoundMediaOriginSchema,
      geo_restrictions: v.object({}),
      management_info: CreateMediaMetadataMetadataManagementInfoSchema,
      preview_image: CreateMediaMetadataMetadataPreviewImageSchema,
      sensitive_media_warning: v.object({}),
      shared_info: CreateMediaMetadataMetadataSharedInfoSchema,
      sticker_info: CreateMediaMetadataMetadataStickerInfoSchema,
      upload_source: CreateMediaMetadataMetadataUploadSourceSchema,
    }),
  ),
  v.metadata({ ref: 'CreateMediaMetadataMetadata' }),
)

export type CreateMediaMetadataMetadata = v.InferOutput<typeof CreateMediaMetadataMetadataSchema>

export const CreateMediaMetadataRequestSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The media id the metadata is attached to.'),
    ),
    metadata: v.pipe(
      CreateMediaMetadataMetadataSchema,
      v.description('User-defined metadata to associate with the media.'),
    ),
  }),
  v.metadata({ ref: 'CreateMediaMetadataRequest' }),
)

export type CreateMediaMetadataRequest = v.InferOutput<typeof CreateMediaMetadataRequestSchema>

export const CreateMediaMetadataResponseDataSchema = v.pipe(
  v.object({
    associated_metadata: v.optional(
      v.pipe(v.object({}), v.description('The metadata now associated with the media.')),
    ),
    id: v.pipe(v.string(), v.description('The media id the metadata was attached to.')),
  }),
  v.metadata({ ref: 'CreateMediaMetadataResponseData' }),
)

export type CreateMediaMetadataResponseData = v.InferOutput<
  typeof CreateMediaMetadataResponseDataSchema
>

export const CreateMediaMetadataResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateMediaMetadataResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateMediaMetadataResponse' }),
)

export type CreateMediaMetadataResponse = v.InferOutput<typeof CreateMediaMetadataResponseSchema>

export const CreateMediaSubtitlesSubtitlesSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.pipe(v.string(), v.description('Language name in a human readable form.')),
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('The media id of the subtitle track.'),
      ),
      language_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description('BCP47 language code of the subtitle track.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreateMediaSubtitlesSubtitles' }),
)

export type CreateMediaSubtitlesSubtitles = v.InferOutput<
  typeof CreateMediaSubtitlesSubtitlesSchema
>

export const CreateMediaSubtitlesRequestSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The media id of the video the subtitles belong to.'),
    ),
    media_category: v.pipe(
      v.picklist(['AmplifyVideo', 'TweetVideo']),
      v.description('The media category of the target media.'),
    ),
    subtitles: v.pipe(
      CreateMediaSubtitlesSubtitlesSchema,
      v.description('The subtitle tracks to associate with the media.'),
    ),
  }),
  v.metadata({ ref: 'CreateMediaSubtitlesRequest' }),
)

export type CreateMediaSubtitlesRequest = v.InferOutput<typeof CreateMediaSubtitlesRequestSchema>

export const CreateMediaSubtitlesResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      associated_subtitles: v.pipe(
        v.object({}),
        v.description('The subtitles now associated with the media.'),
      ),
      id: v.pipe(v.string(), v.description('The media id.')),
      media_category: v.pipe(v.string(), v.description('The media category.')),
    }),
  ),
  v.metadata({ ref: 'CreateMediaSubtitlesResponseData' }),
)

export type CreateMediaSubtitlesResponseData = v.InferOutput<
  typeof CreateMediaSubtitlesResponseDataSchema
>

export const CreateMediaSubtitlesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateMediaSubtitlesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateMediaSubtitlesResponse' }),
)

export type CreateMediaSubtitlesResponse = v.InferOutput<typeof CreateMediaSubtitlesResponseSchema>

export const CreatePostDraftClipSchema = v.pipe(
  v.strictObject({
    end_seconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
      ),
    ),
    post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description(
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
      ),
    ),
    start_seconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Second of the video at which the clip starts.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftClip' }),
)

export type CreatePostDraftClip = v.InferOutput<typeof CreatePostDraftClipSchema>

export const CreatePostDraftEditOptionsSchema = v.pipe(
  v.strictObject({
    previous_post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The ID of the Post being edited.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftEditOptions' }),
)

export type CreatePostDraftEditOptions = v.InferOutput<typeof CreatePostDraftEditOptionsSchema>

export const CreatePostDraftGeoSchema = v.pipe(
  v.strictObject({ place_id: v.pipe(v.string(), v.description('Place ID for geo tagging.')) }),
  v.metadata({ ref: 'CreatePostDraftGeo' }),
)

export type CreatePostDraftGeo = v.InferOutput<typeof CreatePostDraftGeoSchema>

export const CreatePostDraftMediaCallToActionsAppInstallSchema = v.pipe(
  v.partial(
    v.strictObject({
      app_store_id: v.pipe(v.string(), v.description('Apple App Store iPhone app id.')),
      ipad_app_store_id: v.pipe(v.string(), v.description('Apple App Store iPad app id.')),
      play_store_id: v.pipe(v.string(), v.description('Google Play Store app id.')),
    }),
  ),
  v.metadata({ ref: 'CreatePostDraftMediaCallToActionsAppInstall' }),
)

export type CreatePostDraftMediaCallToActionsAppInstall = v.InferOutput<
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema
>

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = v.pipe(
  v.strictObject({ url: v.pipe(v.string(), v.description('HTTPS URL the CTA links to.')) }),
  v.metadata({ ref: 'CreatePostDraftMediaCallToActionsVisitSite' }),
)

export type CreatePostDraftMediaCallToActionsVisitSite = v.InferOutput<
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema
>

export const CreatePostDraftMediaCallToActionsWatchNowSchema = v.pipe(
  v.strictObject({ url: v.pipe(v.string(), v.description('HTTPS URL the CTA links to.')) }),
  v.metadata({ ref: 'CreatePostDraftMediaCallToActionsWatchNow' }),
)

export type CreatePostDraftMediaCallToActionsWatchNow = v.InferOutput<
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema
>

export const CreatePostDraftMediaCallToActionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      app_install: v.pipe(
        CreatePostDraftMediaCallToActionsAppInstallSchema,
        v.description('App Install CTA. At least one store id should be provided.'),
      ),
      visit_site: v.pipe(
        CreatePostDraftMediaCallToActionsVisitSiteSchema,
        v.description('Visit Site CTA.'),
      ),
      watch_now: v.pipe(
        CreatePostDraftMediaCallToActionsWatchNowSchema,
        v.description('Watch Now CTA.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreatePostDraftMediaCallToActions' }),
)

export type CreatePostDraftMediaCallToActions = v.InferOutput<
  typeof CreatePostDraftMediaCallToActionsSchema
>

export const CreatePostDraftMediaSchema = v.pipe(
  v.strictObject({
    call_to_actions: v.optional(
      v.pipe(
        CreatePostDraftMediaCallToActionsSchema,
        v.description('Call-to-action button rendered on the media entity.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Description for the media, rendered on the Post card for video and Amplify content.',
        ),
      ),
    ),
    embeddable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
        ),
      ),
    ),
    media_ids: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        v.minLength(1),
        v.maxLength(20),
      ),
      v.description('Media IDs to attach to the Post, in the order given.'),
    ),
    preview_media_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Media id whose asset is used as the preview image.'),
      ),
    ),
    tagged_user_ids: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.maxLength(10)),
        v.description('User IDs tagged in the media.'),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Title for the media, rendered on the Post card for video and Amplify content.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftMedia' }),
)

export type CreatePostDraftMedia = v.InferOutput<typeof CreatePostDraftMediaSchema>

export const CreatePostDraftPollSchema = v.pipe(
  v.strictObject({
    duration_minutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(10080)),
      v.description('Duration of the poll in minutes.'),
    ),
    options: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25))),
        v.minLength(2),
        v.maxLength(4),
      ),
      v.description('Poll options (2-4 choices, 1-25 characters each).'),
    ),
    reply_settings: v.optional(
      v.pipe(
        v.picklist(['following', 'mentionedUsers', 'subscribers', 'verified']),
        v.description(
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftPoll' }),
)

export type CreatePostDraftPoll = v.InferOutput<typeof CreatePostDraftPollSchema>

export const CreatePostDraftReplySchema = v.pipe(
  v.strictObject({
    auto_populate_reply_metadata: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        ),
      ),
    ),
    exclude_reply_user_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('User IDs to exclude from the reply thread.')),
    ),
    in_reply_to_tweet_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The ID of the tweet being replied to.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftReply' }),
)

export type CreatePostDraftReply = v.InferOutput<typeof CreatePostDraftReplySchema>

export const CreatePostDraftRequestSchema = v.pipe(
  v.strictObject({
    card_uri: v.optional(v.pipe(v.string(), v.description('Card URI parameter.'))),
    clip: v.optional(
      v.pipe(
        CreatePostDraftClipSchema,
        v.description(
          "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
        ),
      ),
    ),
    community_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Community to post the tweet to.'),
      ),
    ),
    direct_message_deep_link: v.optional(
      v.pipe(v.string(), v.description('Direct message deep link.')),
    ),
    edit_options: v.optional(
      v.pipe(
        CreatePostDraftEditOptionsSchema,
        v.description('Edit an existing tweet rather than creating a new one.'),
      ),
    ),
    for_super_followers_only: v.optional(
      v.pipe(v.boolean(), v.description('Restrict tweet to super followers.')),
    ),
    geo: v.optional(v.pipe(CreatePostDraftGeoSchema, v.description('Geo location for the tweet.'))),
    made_with_ai: v.optional(
      v.pipe(v.boolean(), v.description('Disclose that the tweet contains AI-generated media.')),
    ),
    media: v.optional(v.pipe(CreatePostDraftMediaSchema, v.description('Media attachments.'))),
    nullcast: v.optional(
      v.pipe(v.boolean(), v.description('If true, the tweet is not shown in the public timeline.')),
    ),
    paid_partnership: v.optional(
      v.pipe(v.boolean(), v.description('Disclose that the tweet is a paid partnership.')),
    ),
    poll: v.optional(v.pipe(CreatePostDraftPollSchema, v.description('Poll configuration.'))),
    quote_tweet_id: v.optional(
      v.pipe(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)), v.description('Tweet ID to quote.')),
    ),
    reply: v.optional(
      v.pipe(CreatePostDraftReplySchema, v.description('Tweet reply configuration.')),
    ),
    reply_settings: v.optional(
      v.pipe(
        v.picklist(['following', 'mentionedUsers', 'subscribers', 'verified']),
        v.description('Who can reply to this tweet.'),
      ),
    ),
    share_with_followers: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Share an exclusive (super-follower) tweet with all followers.'),
      ),
    ),
    text: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostDraftRequest' }),
)

export type CreatePostDraftRequest = v.InferOutput<typeof CreatePostDraftRequestSchema>

export const CreatePostDraftResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Unique identifier of the saved draft.'),
    ),
    text: v.pipe(v.string(), v.description('The text of the saved draft.')),
  }),
  v.metadata({ ref: 'CreatePostDraftResponseData' }),
)

export type CreatePostDraftResponseData = v.InferOutput<typeof CreatePostDraftResponseDataSchema>

export const CreatePostDraftResponseSchema = v.pipe(
  v.partial(v.object({ data: CreatePostDraftResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreatePostDraftResponse' }),
)

export type CreatePostDraftResponse = v.InferOutput<typeof CreatePostDraftResponseSchema>

export const CreatePostsClipSchema = v.pipe(
  v.strictObject({
    end_seconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
      ),
    ),
    post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description(
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
      ),
    ),
    start_seconds: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Second of the video at which the clip starts.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostsClip' }),
)

export type CreatePostsClip = v.InferOutput<typeof CreatePostsClipSchema>

export const CreatePostsEditOptionsSchema = v.pipe(
  v.strictObject({
    previous_post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The ID of the Post being edited.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostsEditOptions' }),
)

export type CreatePostsEditOptions = v.InferOutput<typeof CreatePostsEditOptionsSchema>

export const CreatePostsGeoSchema = v.pipe(
  v.strictObject({ place_id: v.pipe(v.string(), v.description('Place ID for geo tagging.')) }),
  v.metadata({ ref: 'CreatePostsGeo' }),
)

export type CreatePostsGeo = v.InferOutput<typeof CreatePostsGeoSchema>

export const CreatePostsMediaCallToActionsAppInstallSchema = v.pipe(
  v.partial(
    v.strictObject({
      app_store_id: v.pipe(v.string(), v.description('Apple App Store iPhone app id.')),
      ipad_app_store_id: v.pipe(v.string(), v.description('Apple App Store iPad app id.')),
      play_store_id: v.pipe(v.string(), v.description('Google Play Store app id.')),
    }),
  ),
  v.metadata({ ref: 'CreatePostsMediaCallToActionsAppInstall' }),
)

export type CreatePostsMediaCallToActionsAppInstall = v.InferOutput<
  typeof CreatePostsMediaCallToActionsAppInstallSchema
>

export const CreatePostsMediaCallToActionsVisitSiteSchema = v.pipe(
  v.strictObject({ url: v.pipe(v.string(), v.description('HTTPS URL the CTA links to.')) }),
  v.metadata({ ref: 'CreatePostsMediaCallToActionsVisitSite' }),
)

export type CreatePostsMediaCallToActionsVisitSite = v.InferOutput<
  typeof CreatePostsMediaCallToActionsVisitSiteSchema
>

export const CreatePostsMediaCallToActionsWatchNowSchema = v.pipe(
  v.strictObject({ url: v.pipe(v.string(), v.description('HTTPS URL the CTA links to.')) }),
  v.metadata({ ref: 'CreatePostsMediaCallToActionsWatchNow' }),
)

export type CreatePostsMediaCallToActionsWatchNow = v.InferOutput<
  typeof CreatePostsMediaCallToActionsWatchNowSchema
>

export const CreatePostsMediaCallToActionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      app_install: v.pipe(
        CreatePostsMediaCallToActionsAppInstallSchema,
        v.description('App Install CTA. At least one store id should be provided.'),
      ),
      visit_site: v.pipe(
        CreatePostsMediaCallToActionsVisitSiteSchema,
        v.description('Visit Site CTA.'),
      ),
      watch_now: v.pipe(
        CreatePostsMediaCallToActionsWatchNowSchema,
        v.description('Watch Now CTA.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CreatePostsMediaCallToActions' }),
)

export type CreatePostsMediaCallToActions = v.InferOutput<
  typeof CreatePostsMediaCallToActionsSchema
>

export const CreatePostsMediaSchema = v.pipe(
  v.strictObject({
    call_to_actions: v.optional(
      v.pipe(
        CreatePostsMediaCallToActionsSchema,
        v.description('Call-to-action button rendered on the media entity.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Description for the media, rendered on the Post card for video and Amplify content.',
        ),
      ),
    ),
    embeddable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
        ),
      ),
    ),
    media_ids: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        v.minLength(1),
        v.maxLength(20),
      ),
      v.description('Media IDs to attach to the Post, in the order given.'),
    ),
    preview_media_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Media id whose asset is used as the preview image.'),
      ),
    ),
    tagged_user_ids: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.maxLength(10)),
        v.description('User IDs tagged in the media.'),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Title for the media, rendered on the Post card for video and Amplify content.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostsMedia' }),
)

export type CreatePostsMedia = v.InferOutput<typeof CreatePostsMediaSchema>

export const CreatePostsPollSchema = v.pipe(
  v.strictObject({
    duration_minutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(10080)),
      v.description('Duration of the poll in minutes.'),
    ),
    options: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25))),
        v.minLength(2),
        v.maxLength(4),
      ),
      v.description('Poll options (2-4 choices, 1-25 characters each).'),
    ),
    reply_settings: v.optional(
      v.pipe(
        v.picklist(['following', 'mentionedUsers', 'subscribers', 'verified']),
        v.description(
          'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostsPoll' }),
)

export type CreatePostsPoll = v.InferOutput<typeof CreatePostsPollSchema>

export const CreatePostsReplySchema = v.pipe(
  v.strictObject({
    auto_populate_reply_metadata: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        ),
      ),
    ),
    exclude_reply_user_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('User IDs to exclude from the reply thread.')),
    ),
    in_reply_to_tweet_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The ID of the tweet being replied to.'),
    ),
  }),
  v.metadata({ ref: 'CreatePostsReply' }),
)

export type CreatePostsReply = v.InferOutput<typeof CreatePostsReplySchema>

export const CreatePostsRequestSchema = v.pipe(
  v.strictObject({
    card_uri: v.optional(v.pipe(v.string(), v.description('Card URI parameter.'))),
    clip: v.optional(
      v.pipe(
        CreatePostsClipSchema,
        v.description(
          "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
        ),
      ),
    ),
    community_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Community to post the tweet to.'),
      ),
    ),
    direct_message_deep_link: v.optional(
      v.pipe(v.string(), v.description('Direct message deep link.')),
    ),
    edit_options: v.optional(
      v.pipe(
        CreatePostsEditOptionsSchema,
        v.description('Edit an existing tweet rather than creating a new one.'),
      ),
    ),
    for_super_followers_only: v.optional(
      v.pipe(v.boolean(), v.description('Restrict tweet to super followers.')),
    ),
    geo: v.optional(v.pipe(CreatePostsGeoSchema, v.description('Geo location for the tweet.'))),
    made_with_ai: v.optional(
      v.pipe(v.boolean(), v.description('Disclose that the tweet contains AI-generated media.')),
    ),
    media: v.optional(v.pipe(CreatePostsMediaSchema, v.description('Media attachments.'))),
    nullcast: v.optional(
      v.pipe(v.boolean(), v.description('If true, the tweet is not shown in the public timeline.')),
    ),
    paid_partnership: v.optional(
      v.pipe(v.boolean(), v.description('Disclose that the tweet is a paid partnership.')),
    ),
    poll: v.optional(v.pipe(CreatePostsPollSchema, v.description('Poll configuration.'))),
    quote_tweet_id: v.optional(
      v.pipe(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)), v.description('Tweet ID to quote.')),
    ),
    reply: v.optional(v.pipe(CreatePostsReplySchema, v.description('Tweet reply configuration.'))),
    reply_settings: v.optional(
      v.pipe(
        v.picklist(['following', 'mentionedUsers', 'subscribers', 'verified']),
        v.description('Who can reply to this tweet.'),
      ),
    ),
    share_with_followers: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Share an exclusive (super-follower) tweet with all followers.'),
      ),
    ),
    text: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreatePostsRequest' }),
)

export type CreatePostsRequest = v.InferOutput<typeof CreatePostsRequestSchema>

export const CreatePostsResponseDataSchema = v.pipe(
  v.object({
    edit_history_post_ids: v.optional(
      v.pipe(v.array(v.string()), v.description("Post IDs in this Post's edit history chain.")),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Unique identifier of the created Post.'),
    ),
    text: v.pipe(v.string(), v.description('The content of the created Post.')),
  }),
  v.metadata({ ref: 'CreatePostsResponseData' }),
)

export type CreatePostsResponseData = v.InferOutput<typeof CreatePostsResponseDataSchema>

export const CreatePostsResponseSchema = v.pipe(
  v.partial(v.object({ data: CreatePostsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreatePostsResponse' }),
)

export type CreatePostsResponse = v.InferOutput<typeof CreatePostsResponseSchema>

export const CreateScheduledBroadcastRecurrenceSchema = v.pipe(
  v.strictObject({
    frequency: v.pipe(v.picklist(['Daily', 'Weekly']), v.description('Recurrence frequency.')),
    repeats: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Number of repeats (numeric string).'),
    ),
  }),
  v.metadata({ ref: 'CreateScheduledBroadcastRecurrence' }),
)

export type CreateScheduledBroadcastRecurrence = v.InferOutput<
  typeof CreateScheduledBroadcastRecurrenceSchema
>

export const CreateScheduledBroadcastRequestSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(v.pipe(v.boolean(), v.description('Enable replay.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description.'))),
    is_locked: v.optional(v.pipe(v.boolean(), v.description('Lock the broadcast.'))),
    locale: v.optional(v.pipe(v.string(), v.description('Locale.'))),
    manual_publish: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, do not auto-publish at start; call POST .../live when ready.'),
      ),
    ),
    recurrence: v.optional(
      v.pipe(
        CreateScheduledBroadcastRecurrenceSchema,
        v.description(
          'Deprecated: recurring schedules are being retired and requests that include `recurrence` will be rejected. Create each occurrence as its own scheduled broadcast.',
        ),
      ),
    ),
    scheduled_end_ms: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
        ),
      ),
    ),
    scheduled_start_ms: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Start time, ms since Unix epoch (decimal string).'),
    ),
    source_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
      ),
    ),
    telecast_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          'Deprecated: telecast associations are being retired and this field will be ignored.',
        ),
      ),
    ),
    thumbnail_media_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Pre-live slate media id (numeric string).'),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title / status text.'))),
  }),
  v.metadata({ ref: 'CreateScheduledBroadcastRequest' }),
)

export type CreateScheduledBroadcastRequest = v.InferOutput<
  typeof CreateScheduledBroadcastRequestSchema
>

export const CreateScheduledBroadcastResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.pipe(v.boolean(), v.description('Whether replay is enabled.')),
      broadcast_id: v.pipe(
        v.string(),
        v.description('Alphanumeric broadcast id (path `:id` for get/update/delete/live).'),
      ),
      chat_option: v.pipe(
        v.string(),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional description.')),
      locale: v.pipe(v.string(), v.description('Optional locale.')),
      manual_publish: v.pipe(
        v.boolean(),
        v.description(
          'When true, coordinator will not auto-publish; call POST .../live when ready.',
        ),
      ),
      recurring_schedule_id: v.pipe(
        v.string(),
        v.description('Deprecated: always null for new schedules.'),
      ),
      scheduled_broadcast_id: v.pipe(
        v.string(),
        v.description('Numeric scheduler id. Required in the update request body.'),
      ),
      scheduled_end_ms: v.pipe(
        v.string(),
        v.description('Scheduled end, milliseconds since Unix epoch (decimal string).'),
      ),
      scheduled_start_ms: v.pipe(
        v.string(),
        v.description('Scheduled start, milliseconds since Unix epoch (decimal string).'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
        ),
      ),
      telecast_id: v.pipe(v.string(), v.description('Deprecated: always null for new schedules.')),
      thumbnail_media_id: v.pipe(v.string(), v.description('Optional pre-live slate media id.')),
      title: v.pipe(v.string(), v.description('Broadcast title / status text.')),
    }),
  ),
  v.metadata({ ref: 'CreateScheduledBroadcastResponseData' }),
)

export type CreateScheduledBroadcastResponseData = v.InferOutput<
  typeof CreateScheduledBroadcastResponseDataSchema
>

export const CreateScheduledBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateScheduledBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateScheduledBroadcastResponse' }),
)

export type CreateScheduledBroadcastResponse = v.InferOutput<
  typeof CreateScheduledBroadcastResponseSchema
>

export const CreateSourceRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Label for the source.')),
    region: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
      ),
    ),
  }),
  v.metadata({ ref: 'CreateSourceRequest' }),
)

export type CreateSourceRequest = v.InferOutput<typeof CreateSourceRequestSchema>

export const CreateSourceResponseDataSchema = v.pipe(
  v.object({
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
      ),
    ),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
        ),
      ),
    ),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('Ingest URL.'))),
    rtmps_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
        ),
      ),
    ),
    stream_key: v.pipe(
      v.string(),
      v.description('Stream key. A credential: anyone with it can stream to the source.'),
    ),
  }),
  v.metadata({ ref: 'CreateSourceResponseData' }),
)

export type CreateSourceResponseData = v.InferOutput<typeof CreateSourceResponseDataSchema>

export const CreateSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateSourceResponse' }),
)

export type CreateSourceResponse = v.InferOutput<typeof CreateSourceResponseSchema>

export const CreateUserBroadcastRequestSchema = v.pipe(
  v.object({
    is_low_latency: v.optional(
      v.pipe(
        v.union([v.boolean(), v.string(), v.pipe(v.number(), v.integer())]),
        v.description('Ignored.'),
      ),
    ),
    region: v.optional(v.pipe(v.string(), v.description('Ignored: the source sets the region.'))),
    source_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/)),
      v.description("The source's `rtmp_stream_key`."),
    ),
  }),
  v.metadata({ ref: 'CreateUserBroadcastRequest' }),
)

export type CreateUserBroadcastRequest = v.InferOutput<typeof CreateUserBroadcastRequestSchema>

export const CreateUserBroadcastResponseDataBroadcastSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(
      v.pipe(v.boolean(), v.description('Whether a replay is available.')),
    ),
    broadcast_id: v.optional(v.pipe(v.string(), v.description('Broadcast id.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('End time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    height: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video height in pixels.')),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id; equal to `broadcast_id`.')),
    image_url: v.optional(v.pipe(v.string(), v.description('Thumbnail URL.'))),
    image_url_medium: v.optional(v.pipe(v.string(), v.description('Medium thumbnail URL.'))),
    image_url_small: v.optional(v.pipe(v.string(), v.description('Small thumbnail URL.'))),
    is_high_latency: v.optional(
      v.pipe(v.boolean(), v.description('Whether the broadcast is high latency.')),
    ),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    media_id: v.optional(v.pipe(v.string(), v.description('Numeric media id from `media_key`.'))),
    media_key: v.optional(v.pipe(v.string(), v.description("Media key of the broadcast's video."))),
    scheduled_end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled end time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    scheduled_start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    total_watched: v.optional(v.pipe(v.string(), v.description('Total viewers (decimal string).'))),
    total_watching: v.optional(
      v.pipe(v.string(), v.description('Current viewers (decimal string).')),
    ),
    tweet_id: v.optional(
      v.pipe(v.string(), v.description('Id of the Post announcing the broadcast.')),
    ),
    twitter_user_id: v.optional(v.pipe(v.string(), v.description("Owner's user id."))),
    updated_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Last update time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    width: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video width in pixels.')),
    ),
  }),
  v.metadata({ ref: 'CreateUserBroadcastResponseDataBroadcast' }),
)

export type CreateUserBroadcastResponseDataBroadcast = v.InferOutput<
  typeof CreateUserBroadcastResponseDataBroadcastSchema
>

export const CreateUserBroadcastResponseDataVideoAccessSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'CreateUserBroadcastResponseDataVideoAccess' }),
)

export type CreateUserBroadcastResponseDataVideoAccess = v.InferOutput<
  typeof CreateUserBroadcastResponseDataVideoAccessSchema
>

export const CreateUserBroadcastResponseDataSchema = v.pipe(
  v.object({
    broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
    share_url: v.pipe(v.string(), v.description("The broadcast's watch page.")),
    video_access: v.pipe(
      CreateUserBroadcastResponseDataVideoAccessSchema,
      v.description('Always empty.'),
    ),
  }),
  v.metadata({ ref: 'CreateUserBroadcastResponseData' }),
)

export type CreateUserBroadcastResponseData = v.InferOutput<
  typeof CreateUserBroadcastResponseDataSchema
>

export const CreateUserBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateUserBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateUserBroadcastResponse' }),
)

export type CreateUserBroadcastResponse = v.InferOutput<typeof CreateUserBroadcastResponseSchema>

export const CreateUserSourceRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Label for the source.')),
    region: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateUserSourceRequest' }),
)

export type CreateUserSourceRequest = v.InferOutput<typeof CreateUserSourceRequestSchema>

export const CreateUserSourceResponseDataSourceCreationOriginSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'CreateUserSourceResponseDataSourceCreationOrigin' }),
)

export type CreateUserSourceResponseDataSourceCreationOrigin = v.InferOutput<
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema
>

export const CreateUserSourceResponseDataSourceVideoServiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'CreateUserSourceResponseDataSourceVideoService' }),
)

export type CreateUserSourceResponseDataSourceVideoService = v.InferOutput<
  typeof CreateUserSourceResponseDataSourceVideoServiceSchema
>

export const CreateUserSourceResponseDataSourceSchema = v.pipe(
  v.strictObject({
    creation_origin: v.optional(
      v.pipe(
        CreateUserSourceResponseDataSourceCreationOriginSchema,
        v.description(
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
        ),
      ),
    ),
    creation_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Creation time, ms since Unix epoch.')),
    ),
    id: v.pipe(v.string(), v.description('Source id; also the RTMP stream key.')),
    is360: v.optional(v.pipe(v.boolean(), v.description('Whether the source streams 360° video.'))),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    owner_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
        ),
      ),
    ),
    rtmp_region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
        ),
      ),
    ),
    rtmp_stream_key: v.optional(v.pipe(v.string(), v.description('Stream key; equal to `id`.'))),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('RTMP ingest URL.'))),
    rtmps_url: v.optional(v.pipe(v.string(), v.description('RTMPS ingest URL (port 443).'))),
    video_service: v.optional(
      v.pipe(
        CreateUserSourceResponseDataSourceVideoServiceSchema,
        v.description(
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateUserSourceResponseDataSource' }),
)

export type CreateUserSourceResponseDataSource = v.InferOutput<
  typeof CreateUserSourceResponseDataSourceSchema
>

export const CreateUserSourceResponseDataSchema = v.pipe(
  v.object({ source: CreateUserSourceResponseDataSourceSchema }),
  v.metadata({ ref: 'CreateUserSourceResponseData' }),
)

export type CreateUserSourceResponseData = v.InferOutput<typeof CreateUserSourceResponseDataSchema>

export const CreateUserSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateUserSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateUserSourceResponse' }),
)

export type CreateUserSourceResponse = v.InferOutput<typeof CreateUserSourceResponseSchema>

export const CreateUsersBookmarkFolderRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
      v.description('Name of the Bookmark folder (1-25 characters).'),
    ),
  }),
  v.metadata({ ref: 'CreateUsersBookmarkFolderRequest' }),
)

export type CreateUsersBookmarkFolderRequest = v.InferOutput<
  typeof CreateUsersBookmarkFolderRequestSchema
>

export const CreateUsersBookmarkFolderResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the created Bookmark folder.')),
    name: v.pipe(v.string(), v.description('The name of the created Bookmark folder.')),
  }),
  v.metadata({ ref: 'CreateUsersBookmarkFolderResponseData' }),
)

export type CreateUsersBookmarkFolderResponseData = v.InferOutput<
  typeof CreateUsersBookmarkFolderResponseDataSchema
>

export const CreateUsersBookmarkFolderResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateUsersBookmarkFolderResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateUsersBookmarkFolderResponse' }),
)

export type CreateUsersBookmarkFolderResponse = v.InferOutput<
  typeof CreateUsersBookmarkFolderResponseSchema
>

export const CreateUsersBookmarkRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `tweet_id`, `tweet_ids` is required.'),
  ),
  v.metadata({ ref: 'CreateUsersBookmarkRequest' }),
)

export type CreateUsersBookmarkRequest = v.InferOutput<typeof CreateUsersBookmarkRequestSchema>

export const CreateUsersBookmarkResponseSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        data: v.object({
          bookmarked: v.pipe(
            v.boolean(),
            v.description('Indicates whether the Post is bookmarked by the user.'),
          ),
        }),
      }),
    ),
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              bookmarked: v.pipe(
                v.boolean(),
                v.description('Indicates whether the Post is bookmarked by the user.'),
              ),
              tweet_id: v.pipe(v.string(), v.description('The Post ID that was bookmarked.')),
            }),
          ),
          v.description('Successfully bookmarked Posts, in request order.'),
        ),
        errors: v.pipe(
          v.array(
            v.partial(
              v.object({
                detail: v.string(),
                title: v.string(),
                tweet_id: v.pipe(v.string(), v.description('Post ID the failure applies to.')),
              }),
            ),
          ),
          v.description('Per-id failures; remaining IDs are still bookmarked.'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'CreateUsersBookmarkResponse' }),
)

export type CreateUsersBookmarkResponse = v.InferOutput<typeof CreateUsersBookmarkResponseSchema>

export const CreateWebhookReplayJobRequestSchema = v.pipe(
  v.object({
    from_date: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
      v.description(
        'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
      ),
    ),
    to_date: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
      v.description(
        'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
      ),
    ),
    webhook_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The ID of the webhook to replay events to.'),
    ),
  }),
  v.metadata({ ref: 'CreateWebhookReplayJobRequest' }),
)

export type CreateWebhookReplayJobRequest = v.InferOutput<
  typeof CreateWebhookReplayJobRequestSchema
>

export const CreateWebhookReplayJobResponseDataSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.description('The UTC timestamp when the replay job was created.'),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the initiated replay job.'),
    ),
  }),
  v.metadata({ ref: 'CreateWebhookReplayJobResponseData' }),
)

export type CreateWebhookReplayJobResponseData = v.InferOutput<
  typeof CreateWebhookReplayJobResponseDataSchema
>

export const CreateWebhookReplayJobResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateWebhookReplayJobResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateWebhookReplayJobResponse' }),
)

export type CreateWebhookReplayJobResponse = v.InferOutput<
  typeof CreateWebhookReplayJobResponseSchema
>

export const CreateWebhooksRequestSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The URL the webhook delivers events to.'),
    ),
  }),
  v.metadata({ ref: 'CreateWebhooksRequest' }),
)

export type CreateWebhooksRequest = v.InferOutput<typeof CreateWebhooksRequestSchema>

export const CreateWebhooksResponseDataSchema = v.pipe(
  v.object({
    created_at: v.pipe(v.string(), v.description('Creation time of the webhook configuration.')),
    id: v.pipe(v.string(), v.description('Unique identifier of the webhook configuration.')),
    url: v.pipe(v.string(), v.description('The URL the webhook delivers events to.')),
    valid: v.pipe(
      v.boolean(),
      v.description('Indicates whether the webhook URL passed validation.'),
    ),
  }),
  v.metadata({ ref: 'CreateWebhooksResponseData' }),
)

export type CreateWebhooksResponseData = v.InferOutput<typeof CreateWebhooksResponseDataSchema>

export const CreateWebhooksResponseSchema = v.pipe(
  v.partial(v.object({ data: CreateWebhooksResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'CreateWebhooksResponse' }),
)

export type CreateWebhooksResponse = v.InferOutput<typeof CreateWebhooksResponseSchema>

export const CreateWebhooksStreamLinkResponseDataSchema = v.pipe(
  v.object({
    provisioned: v.pipe(
      v.boolean(),
      v.description('Indicates whether the stream link was provisioned.'),
    ),
  }),
  v.metadata({ ref: 'CreateWebhooksStreamLinkResponseData' }),
)

export type CreateWebhooksStreamLinkResponseData = v.InferOutput<
  typeof CreateWebhooksStreamLinkResponseDataSchema
>

export const CreateWebhooksStreamLinkResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CreateWebhooksStreamLinkResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'CreateWebhooksStreamLinkResponse' }),
)

export type CreateWebhooksStreamLinkResponse = v.InferOutput<
  typeof CreateWebhooksStreamLinkResponseSchema
>

export const DeleteAccountActivitySubscriptionResponseDataSchema = v.pipe(
  v.object({
    subscribed: v.pipe(v.boolean(), v.description('Whether the user has an active subscription.')),
  }),
  v.metadata({ ref: 'DeleteAccountActivitySubscriptionResponseData' }),
)

export type DeleteAccountActivitySubscriptionResponseData = v.InferOutput<
  typeof DeleteAccountActivitySubscriptionResponseDataSchema
>

export const DeleteAccountActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteAccountActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteAccountActivitySubscriptionResponse' }),
)

export type DeleteAccountActivitySubscriptionResponse = v.InferOutput<
  typeof DeleteAccountActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the subscription was deleted.')),
  }),
  v.metadata({ ref: 'DeleteActivitySubscriptionResponseData' }),
)

export type DeleteActivitySubscriptionResponseData = v.InferOutput<
  typeof DeleteActivitySubscriptionResponseDataSchema
>

export const DeleteActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteActivitySubscriptionResponse' }),
)

export type DeleteActivitySubscriptionResponse = v.InferOutput<
  typeof DeleteActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionsByIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            deleted: v.pipe(v.boolean(), v.description('Whether the subscription was deleted.')),
            subscription_id: v.pipe(v.string(), v.description('Id of the deleted subscription.')),
          }),
        ),
      ),
      errors: v.pipe(
        v.array(
          v.partial(
            v.object({
              message: v.pipe(v.string(), v.description('Human-readable failure detail.')),
              reason: v.pipe(v.string(), v.description('Machine-readable failure reason.')),
              subscription_id: v.pipe(v.string(), v.description('Id the failure applies to.')),
            }),
          ),
        ),
        v.description('Per-id failures; deletion continues for the remaining ids.'),
      ),
      meta: v.partial(
        v.object({
          total_subscriptions: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Subscriptions remaining after deletion.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteActivitySubscriptionsByIdsResponse' }),
)

export type DeleteActivitySubscriptionsByIdsResponse = v.InferOutput<
  typeof DeleteActivitySubscriptionsByIdsResponseSchema
>

export const DeleteAllConnectionsResponseDataResultsSchema = v.pipe(
  v.strictObject({ error_message: v.optional(v.string()), success: v.boolean(), uuid: v.string() }),
  v.metadata({ ref: 'DeleteAllConnectionsResponseDataResults' }),
)

export type DeleteAllConnectionsResponseDataResults = v.InferOutput<
  typeof DeleteAllConnectionsResponseDataResultsSchema
>

export const DeleteAllConnectionsResponseDataSchema = v.pipe(
  v.object({
    failed_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections that could not be terminated.'),
    ),
    results: v.optional(v.array(DeleteAllConnectionsResponseDataResultsSchema)),
    successful_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections successfully terminated.'),
    ),
  }),
  v.metadata({ ref: 'DeleteAllConnectionsResponseData' }),
)

export type DeleteAllConnectionsResponseData = v.InferOutput<
  typeof DeleteAllConnectionsResponseDataSchema
>

export const DeleteAllConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteAllConnectionsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteAllConnectionsResponse' }),
)

export type DeleteAllConnectionsResponse = v.InferOutput<typeof DeleteAllConnectionsResponseSchema>

export const DeleteBotResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the bot was deleted.')) }),
  v.metadata({ ref: 'DeleteBotResponseData' }),
)

export type DeleteBotResponseData = v.InferOutput<typeof DeleteBotResponseDataSchema>

export const DeleteBotResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteBotResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteBotResponse' }),
)

export type DeleteBotResponse = v.InferOutput<typeof DeleteBotResponseSchema>

export const DeleteBroadcastChatMessageResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the chat message was removed.')),
  }),
  v.metadata({ ref: 'DeleteBroadcastChatMessageResponseData' }),
)

export type DeleteBroadcastChatMessageResponseData = v.InferOutput<
  typeof DeleteBroadcastChatMessageResponseDataSchema
>

export const DeleteBroadcastChatMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteBroadcastChatMessageResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteBroadcastChatMessageResponse' }),
)

export type DeleteBroadcastChatMessageResponse = v.InferOutput<
  typeof DeleteBroadcastChatMessageResponseSchema
>

export const DeleteBroadcastResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the broadcast was deleted.')) }),
  v.metadata({ ref: 'DeleteBroadcastResponseData' }),
)

export type DeleteBroadcastResponseData = v.InferOutput<typeof DeleteBroadcastResponseDataSchema>

export const DeleteBroadcastResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteBroadcastResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteBroadcastResponse' }),
)

export type DeleteBroadcastResponse = v.InferOutput<typeof DeleteBroadcastResponseSchema>

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationActionSignaturesMessageEventSignature' }),
)

export type DeleteChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      DeleteChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationActionSignatures' }),
)

export type DeleteChatConversationActionSignatures = v.InferOutput<
  typeof DeleteChatConversationActionSignaturesSchema
>

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignature' }),
)

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignature = v.InferOutput<
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationLegacyActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationLegacyActionSignatures' }),
)

export type DeleteChatConversationLegacyActionSignatures = v.InferOutput<
  typeof DeleteChatConversationLegacyActionSignaturesSchema
>

export const DeleteChatConversationLegacyRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(DeleteChatConversationLegacyActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteChatConversationLegacyRequest' }),
)

export type DeleteChatConversationLegacyRequest = v.InferOutput<
  typeof DeleteChatConversationLegacyRequestSchema
>

export const DeleteChatConversationLegacyResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the conversation was deleted.')),
  }),
  v.metadata({ ref: 'DeleteChatConversationLegacyResponseData' }),
)

export type DeleteChatConversationLegacyResponseData = v.InferOutput<
  typeof DeleteChatConversationLegacyResponseDataSchema
>

export const DeleteChatConversationLegacyResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteChatConversationLegacyResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteChatConversationLegacyResponse' }),
)

export type DeleteChatConversationLegacyResponse = v.InferOutput<
  typeof DeleteChatConversationLegacyResponseSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature' }),
)

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature = v.InferOutput<
  typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'DeleteChatConversationMessageTtlActionSignatures' }),
)

export type DeleteChatConversationMessageTtlActionSignatures = v.InferOutput<
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema
>

export const DeleteChatConversationMessageTtlRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(DeleteChatConversationMessageTtlActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteChatConversationMessageTtlRequest' }),
)

export type DeleteChatConversationMessageTtlRequest = v.InferOutput<
  typeof DeleteChatConversationMessageTtlRequestSchema
>

export const DeleteChatConversationMessageTtlResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the message lifetime was removed.')),
  }),
  v.metadata({ ref: 'DeleteChatConversationMessageTtlResponseData' }),
)

export type DeleteChatConversationMessageTtlResponseData = v.InferOutput<
  typeof DeleteChatConversationMessageTtlResponseDataSchema
>

export const DeleteChatConversationMessageTtlResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteChatConversationMessageTtlResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteChatConversationMessageTtlResponse' }),
)

export type DeleteChatConversationMessageTtlResponse = v.InferOutput<
  typeof DeleteChatConversationMessageTtlResponseSchema
>

export const DeleteChatConversationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(DeleteChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DeleteChatConversationRequest' }),
)

export type DeleteChatConversationRequest = v.InferOutput<
  typeof DeleteChatConversationRequestSchema
>

export const DeleteChatConversationResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the conversation was deleted.')),
  }),
  v.metadata({ ref: 'DeleteChatConversationResponseData' }),
)

export type DeleteChatConversationResponseData = v.InferOutput<
  typeof DeleteChatConversationResponseDataSchema
>

export const DeleteChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteChatConversationResponse' }),
)

export type DeleteChatConversationResponse = v.InferOutput<
  typeof DeleteChatConversationResponseSchema
>

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'DeleteChatMessagesActionSignaturesMessageEventSignature' }),
)

export type DeleteChatMessagesActionSignaturesMessageEventSignature = v.InferOutput<
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatMessagesActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      DeleteChatMessagesActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'DeleteChatMessagesActionSignatures' }),
)

export type DeleteChatMessagesActionSignatures = v.InferOutput<
  typeof DeleteChatMessagesActionSignaturesSchema
>

export const DeleteChatMessagesRequestSchema = v.pipe(
  v.object({
    action_signatures: v.pipe(
      v.array(DeleteChatMessagesActionSignaturesSchema),
      v.description('Signatures for this action, forwarded in the order they are sent.'),
    ),
    delete_message_action: v.pipe(
      v.picklist(['delete_for_all', 'delete_for_self']),
      v.description(
        "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
      ),
    ),
    media_hash_keys: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
        ),
      ),
    ),
    sequence_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Sequence IDs of the messages to delete.'),
    ),
  }),
  v.metadata({ ref: 'DeleteChatMessagesRequest' }),
)

export type DeleteChatMessagesRequest = v.InferOutput<typeof DeleteChatMessagesRequestSchema>

export const DeleteChatMessagesResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the messages were deleted.')) }),
  v.metadata({ ref: 'DeleteChatMessagesResponseData' }),
)

export type DeleteChatMessagesResponseData = v.InferOutput<
  typeof DeleteChatMessagesResponseDataSchema
>

export const DeleteChatMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteChatMessagesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteChatMessagesResponse' }),
)

export type DeleteChatMessagesResponse = v.InferOutput<typeof DeleteChatMessagesResponseSchema>

export const DeleteCommunityNotesResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the Community Note was deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteCommunityNotesResponseData' }),
)

export type DeleteCommunityNotesResponseData = v.InferOutput<
  typeof DeleteCommunityNotesResponseDataSchema
>

export const DeleteCommunityNotesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteCommunityNotesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteCommunityNotesResponse' }),
)

export type DeleteCommunityNotesResponse = v.InferOutput<typeof DeleteCommunityNotesResponseSchema>

export const DeleteComplianceJobsByIdResponseSchema = v.pipe(
  v.partial(v.object({ data: ComplianceJobSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteComplianceJobsByIdResponse' }),
)

export type DeleteComplianceJobsByIdResponse = v.InferOutput<
  typeof DeleteComplianceJobsByIdResponseSchema
>

export const DeleteConnectionsByEndpointResponseDataResultsSchema = v.pipe(
  v.strictObject({ error_message: v.optional(v.string()), success: v.boolean(), uuid: v.string() }),
  v.metadata({ ref: 'DeleteConnectionsByEndpointResponseDataResults' }),
)

export type DeleteConnectionsByEndpointResponseDataResults = v.InferOutput<
  typeof DeleteConnectionsByEndpointResponseDataResultsSchema
>

export const DeleteConnectionsByEndpointResponseDataSchema = v.pipe(
  v.object({
    failed_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections that could not be terminated.'),
    ),
    results: v.optional(v.array(DeleteConnectionsByEndpointResponseDataResultsSchema)),
    successful_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections successfully terminated.'),
    ),
  }),
  v.metadata({ ref: 'DeleteConnectionsByEndpointResponseData' }),
)

export type DeleteConnectionsByEndpointResponseData = v.InferOutput<
  typeof DeleteConnectionsByEndpointResponseDataSchema
>

export const DeleteConnectionsByEndpointResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteConnectionsByEndpointResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteConnectionsByEndpointResponse' }),
)

export type DeleteConnectionsByEndpointResponse = v.InferOutput<
  typeof DeleteConnectionsByEndpointResponseSchema
>

export const DeleteConnectionsByUuidsRequestSchema = v.pipe(
  v.strictObject({
    uuids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
      v.description('Connection UUIDs to terminate (1-100).'),
    ),
  }),
  v.metadata({ ref: 'DeleteConnectionsByUuidsRequest' }),
)

export type DeleteConnectionsByUuidsRequest = v.InferOutput<
  typeof DeleteConnectionsByUuidsRequestSchema
>

export const DeleteConnectionsByUuidsResponseDataResultsSchema = v.pipe(
  v.strictObject({ error_message: v.optional(v.string()), success: v.boolean(), uuid: v.string() }),
  v.metadata({ ref: 'DeleteConnectionsByUuidsResponseDataResults' }),
)

export type DeleteConnectionsByUuidsResponseDataResults = v.InferOutput<
  typeof DeleteConnectionsByUuidsResponseDataResultsSchema
>

export const DeleteConnectionsByUuidsResponseDataSchema = v.pipe(
  v.object({
    failed_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections that could not be terminated.'),
    ),
    results: v.optional(v.array(DeleteConnectionsByUuidsResponseDataResultsSchema)),
    successful_kills: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections successfully terminated.'),
    ),
  }),
  v.metadata({ ref: 'DeleteConnectionsByUuidsResponseData' }),
)

export type DeleteConnectionsByUuidsResponseData = v.InferOutput<
  typeof DeleteConnectionsByUuidsResponseDataSchema
>

export const DeleteConnectionsByUuidsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteConnectionsByUuidsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteConnectionsByUuidsResponse' }),
)

export type DeleteConnectionsByUuidsResponse = v.InferOutput<
  typeof DeleteConnectionsByUuidsResponseSchema
>

export const DeleteDirectMessagesEventsResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the event was deleted.')) }),
  v.metadata({ ref: 'DeleteDirectMessagesEventsResponseData' }),
)

export type DeleteDirectMessagesEventsResponseData = v.InferOutput<
  typeof DeleteDirectMessagesEventsResponseDataSchema
>

export const DeleteDirectMessagesEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: DeleteDirectMessagesEventsResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'DeleteDirectMessagesEventsResponse' }),
)

export type DeleteDirectMessagesEventsResponse = v.InferOutput<
  typeof DeleteDirectMessagesEventsResponseSchema
>

export const DeleteListsResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Indicates whether the List was deleted.')),
  }),
  v.metadata({ ref: 'DeleteListsResponseData' }),
)

export type DeleteListsResponseData = v.InferOutput<typeof DeleteListsResponseDataSchema>

export const DeleteListsResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteListsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteListsResponse' }),
)

export type DeleteListsResponse = v.InferOutput<typeof DeleteListsResponseSchema>

export const DeleteMediaSubtitlesRequestSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The media id of the video the subtitles belong to.')),
    language_code: v.pipe(
      v.string(),
      v.description('The language code of the subtitles to delete.'),
    ),
    media_category: v.pipe(v.string(), v.description('The media category of the target media.')),
  }),
  v.metadata({ ref: 'DeleteMediaSubtitlesRequest' }),
)

export type DeleteMediaSubtitlesRequest = v.InferOutput<typeof DeleteMediaSubtitlesRequestSchema>

export const DeleteMediaSubtitlesResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Indicates whether the subtitles were deleted.')),
  }),
  v.metadata({ ref: 'DeleteMediaSubtitlesResponseData' }),
)

export type DeleteMediaSubtitlesResponseData = v.InferOutput<
  typeof DeleteMediaSubtitlesResponseDataSchema
>

export const DeleteMediaSubtitlesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteMediaSubtitlesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteMediaSubtitlesResponse' }),
)

export type DeleteMediaSubtitlesResponse = v.InferOutput<typeof DeleteMediaSubtitlesResponseSchema>

export const DeletePostDraftResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description("Whether the draft is gone from the user's drafts."),
    ),
  }),
  v.metadata({ ref: 'DeletePostDraftResponseData' }),
)

export type DeletePostDraftResponseData = v.InferOutput<typeof DeletePostDraftResponseDataSchema>

export const DeletePostDraftResponseSchema = v.pipe(
  v.partial(v.object({ data: DeletePostDraftResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeletePostDraftResponse' }),
)

export type DeletePostDraftResponse = v.InferOutput<typeof DeletePostDraftResponseSchema>

export const DeletePostsResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the Post was deleted.')) }),
  v.metadata({ ref: 'DeletePostsResponseData' }),
)

export type DeletePostsResponseData = v.InferOutput<typeof DeletePostsResponseDataSchema>

export const DeletePostsResponseSchema = v.pipe(
  v.partial(v.object({ data: DeletePostsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeletePostsResponse' }),
)

export type DeletePostsResponse = v.InferOutput<typeof DeletePostsResponseSchema>

export const DeleteScheduledBroadcastResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the scheduled broadcast was deleted.')),
  }),
  v.metadata({ ref: 'DeleteScheduledBroadcastResponseData' }),
)

export type DeleteScheduledBroadcastResponseData = v.InferOutput<
  typeof DeleteScheduledBroadcastResponseDataSchema
>

export const DeleteScheduledBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteScheduledBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteScheduledBroadcastResponse' }),
)

export type DeleteScheduledBroadcastResponse = v.InferOutput<
  typeof DeleteScheduledBroadcastResponseSchema
>

export const DeleteSourceResponseDataSchema = v.pipe(
  v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the source was deleted.')) }),
  v.metadata({ ref: 'DeleteSourceResponseData' }),
)

export type DeleteSourceResponseData = v.InferOutput<typeof DeleteSourceResponseDataSchema>

export const DeleteSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteSourceResponse' }),
)

export type DeleteSourceResponse = v.InferOutput<typeof DeleteSourceResponseSchema>

export const DeleteUserBroadcastResponseDataSchema = v.pipe(
  v.object({ success: v.pipe(v.boolean(), v.description('Always `true` on success.')) }),
  v.metadata({ ref: 'DeleteUserBroadcastResponseData' }),
)

export type DeleteUserBroadcastResponseData = v.InferOutput<
  typeof DeleteUserBroadcastResponseDataSchema
>

export const DeleteUserBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteUserBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteUserBroadcastResponse' }),
)

export type DeleteUserBroadcastResponse = v.InferOutput<typeof DeleteUserBroadcastResponseSchema>

export const DeleteUserSourceResponseDataSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserSourceResponseData' }),
)

export type DeleteUserSourceResponseData = v.InferOutput<typeof DeleteUserSourceResponseDataSchema>

export const DeleteUserSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteUserSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteUserSourceResponse' }),
)

export type DeleteUserSourceResponse = v.InferOutput<typeof DeleteUserSourceResponseSchema>

export const DeleteUsersBookmarkResponseDataSchema = v.pipe(
  v.object({ bookmarked: v.pipe(v.boolean(), v.description('Whether the Post is bookmarked.')) }),
  v.metadata({ ref: 'DeleteUsersBookmarkResponseData' }),
)

export type DeleteUsersBookmarkResponseData = v.InferOutput<
  typeof DeleteUsersBookmarkResponseDataSchema
>

export const DeleteUsersBookmarkResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteUsersBookmarkResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteUsersBookmarkResponse' }),
)

export type DeleteUsersBookmarkResponse = v.InferOutput<typeof DeleteUsersBookmarkResponseSchema>

export const DeleteWebhooksResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the webhook configuration was deleted.'),
    ),
  }),
  v.metadata({ ref: 'DeleteWebhooksResponseData' }),
)

export type DeleteWebhooksResponseData = v.InferOutput<typeof DeleteWebhooksResponseDataSchema>

export const DeleteWebhooksResponseSchema = v.pipe(
  v.partial(v.object({ data: DeleteWebhooksResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'DeleteWebhooksResponse' }),
)

export type DeleteWebhooksResponse = v.InferOutput<typeof DeleteWebhooksResponseSchema>

export const DeleteWebhooksStreamLinkResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Indicates whether the stream link was deleted.')),
  }),
  v.metadata({ ref: 'DeleteWebhooksStreamLinkResponseData' }),
)

export type DeleteWebhooksStreamLinkResponseData = v.InferOutput<
  typeof DeleteWebhooksStreamLinkResponseDataSchema
>

export const DeleteWebhooksStreamLinkResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DeleteWebhooksStreamLinkResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DeleteWebhooksStreamLinkResponse' }),
)

export type DeleteWebhooksStreamLinkResponse = v.InferOutput<
  typeof DeleteWebhooksStreamLinkResponseSchema
>

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignature' }),
)

export type DisableChatGroupInviteActionSignaturesMessageEventSignature = v.InferOutput<
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const DisableChatGroupInviteActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'DisableChatGroupInviteActionSignatures' }),
)

export type DisableChatGroupInviteActionSignatures = v.InferOutput<
  typeof DisableChatGroupInviteActionSignaturesSchema
>

export const DisableChatGroupInviteRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(DisableChatGroupInviteActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DisableChatGroupInviteRequest' }),
)

export type DisableChatGroupInviteRequest = v.InferOutput<
  typeof DisableChatGroupInviteRequestSchema
>

export const DisableChatGroupInviteResponseDataSchema = v.pipe(
  v.object({
    disabled: v.pipe(v.boolean(), v.description('Whether the invite link was turned off.')),
  }),
  v.metadata({ ref: 'DisableChatGroupInviteResponseData' }),
)

export type DisableChatGroupInviteResponseData = v.InferOutput<
  typeof DisableChatGroupInviteResponseDataSchema
>

export const DisableChatGroupInviteResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DisableChatGroupInviteResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'DisableChatGroupInviteResponse' }),
)

export type DisableChatGroupInviteResponse = v.InferOutput<
  typeof DisableChatGroupInviteResponseSchema
>

export const DmEventAttachmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card_ids: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('IDs of cards attached to this Direct Message.'),
        ),
        media_keys: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Media keys of media (including audio) attached to this Direct Message.'),
        ),
      }),
    ),
    v.description('Media and card attachments present in this Direct Message event.'),
  ),
  v.metadata({ ref: 'DmEventAttachments' }),
)

export type DmEventAttachments = v.InferOutput<typeof DmEventAttachmentsSchema>

export const DmEventEntitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cashtags: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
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
                  v.description('End index in the text (exclusive).'),
                ),
                start: v.pipe(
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
                  v.description('Start index in the text (inclusive).'),
                ),
                tag: v.string(),
              }),
              v.description('A hashtag or cashtag entity.'),
            ),
          ),
        ),
        hashtags: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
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
                  v.description('End index in the text (exclusive).'),
                ),
                start: v.pipe(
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
                  v.description('Start index in the text (inclusive).'),
                ),
                tag: v.string(),
              }),
              v.description('A hashtag or cashtag entity.'),
            ),
          ),
        ),
        mentions: v.nullable(
          v.array(
            v.pipe(
              v.object({
                end: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                id: v.optional(v.nullable(v.string())),
                start: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                username: v.string(),
              }),
              v.description('A user mention entity.'),
            ),
          ),
        ),
        urls: v.nullable(
          v.array(
            v.pipe(
              v.object({
                display_url: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The URL as displayed in the Direct Message text.'),
                  ),
                ),
                end: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                expanded_url: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('The fully resolved URL.')),
                ),
                start: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                url: v.pipe(v.string(), v.description('The t.co shortened URL.')),
              }),
              v.description('A URL entity.'),
            ),
          ),
        ),
      }),
    ),
    v.description(
      'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
    ),
  ),
  v.metadata({ ref: 'DmEventEntities' }),
)

export type DmEventEntities = v.InferOutput<typeof DmEventEntitiesSchema>

export const DmEventReferencedPostsSchema = v.pipe(
  v.array(
    v.pipe(
      v.object({
        id: v.pipe(v.string(), v.description('Unique identifier of the referenced Post.')),
      }),
      v.description('A reference from this event to a Post.'),
    ),
  ),
  v.metadata({ ref: 'DmEventReferencedPosts' }),
)

export type DmEventReferencedPosts = v.InferOutput<typeof DmEventReferencedPostsSchema>

export const DmEventSchema = v.pipe(
  v.partial(
    v.object({
      attachments: DmEventAttachmentsSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dm_conversation_id: v.string(),
      entities: DmEventEntitiesSchema,
      event_type: v.string(),
      id: v.string(),
      participant_ids: v.array(v.string()),
      referenced_posts: DmEventReferencedPostsSchema,
      sender_id: v.string(),
      text: v.string(),
    }),
  ),
  v.metadata({ ref: 'DmEvent' }),
)

export type DmEvent = v.InferOutput<typeof DmEventSchema>

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignature' }),
)

export type EnableChatGroupInviteActionSignaturesMessageEventSignature = v.InferOutput<
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const EnableChatGroupInviteActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'EnableChatGroupInviteActionSignatures' }),
)

export type EnableChatGroupInviteActionSignatures = v.InferOutput<
  typeof EnableChatGroupInviteActionSignaturesSchema
>

export const EnableChatGroupInviteRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(EnableChatGroupInviteActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
      affiliate_user_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('ID of the affiliate account to associate with the link.'),
      ),
      decrypted_avatar_url: v.pipe(
        v.pipe(v.string(), v.regex(/^https:\/\//), v.maxCodePoints(2048)),
        v.description('Group avatar URL (https) to show on the invite preview.'),
      ),
      decrypted_title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Group name to show on the invite preview.'),
      ),
      invite_url: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/),
        ),
        v.description(
          "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
        ),
      ),
      validity_duration_msec: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
        ),
      ),
      validity_expiry_timestamp_msec: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
        ),
      ),
      welcome_message: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Message shown to people who open the link.'),
      ),
    }),
  ),
  v.metadata({ ref: 'EnableChatGroupInviteRequest' }),
)

export type EnableChatGroupInviteRequest = v.InferOutput<typeof EnableChatGroupInviteRequestSchema>

export const EnableChatGroupInviteResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('ID of the group conversation the link joins.'),
      ),
      expires_at: v.pipe(
        v.string(),
        v.description('When the link expires (ISO 8601). Absent when the link does not expire.'),
      ),
      group_avatar_url: v.pipe(
        v.string(),
        v.description(
          'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
        ),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('Group name shown on the invite preview, stored unencrypted.'),
      ),
      invite_url: v.pipe(v.string(), v.description('Shareable invite link.')),
      token: v.pipe(
        v.string(),
        v.description('Invite token. Together with the conversation ID it identifies the link.'),
      ),
      welcome_message: v.pipe(
        v.string(),
        v.description('Message shown to people who open the link.'),
      ),
    }),
  ),
  v.metadata({ ref: 'EnableChatGroupInviteResponseData' }),
)

export type EnableChatGroupInviteResponseData = v.InferOutput<
  typeof EnableChatGroupInviteResponseDataSchema
>

export const EnableChatGroupInviteResponseSchema = v.pipe(
  v.partial(
    v.object({ data: EnableChatGroupInviteResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'EnableChatGroupInviteResponse' }),
)

export type EnableChatGroupInviteResponse = v.InferOutput<
  typeof EnableChatGroupInviteResponseSchema
>

export const EnsureAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(
        v.pipe(v.string(), v.regex(/^[\x00-\uFFFF]*$/), v.maxCodePoints(64)),
        v.description(
          'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EnsureAccountRequest' }),
)

export type EnsureAccountRequest = v.InferOutput<typeof EnsureAccountRequestSchema>

export const EnsureAccountResponseDataSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('Unique identifier of the developer account.')),
    created: v.pipe(v.boolean(), v.description('Whether this request created the account.')),
  }),
  v.metadata({ ref: 'EnsureAccountResponseData' }),
)

export type EnsureAccountResponseData = v.InferOutput<typeof EnsureAccountResponseDataSchema>

export const EnsureAccountResponseSchema = v.pipe(
  v.partial(v.object({ data: EnsureAccountResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'EnsureAccountResponse' }),
)

export type EnsureAccountResponse = v.InferOutput<typeof EnsureAccountResponseSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EvaluateCommunityNotesRequestSchema = v.pipe(
  v.strictObject({
    note_text: v.pipe(v.string(), v.description('Text of the community note to evaluate.')),
    post_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('ID of the Post the note evaluates.'),
    ),
  }),
  v.metadata({ ref: 'EvaluateCommunityNotesRequest' }),
)

export type EvaluateCommunityNotesRequest = v.InferOutput<
  typeof EvaluateCommunityNotesRequestSchema
>

export const EvaluateCommunityNotesResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      claim_opinion_score: v.pipe(
        v.number(),
        v.description('The evaluated claim-opinion score for the note.'),
      ),
    }),
  ),
  v.metadata({ ref: 'EvaluateCommunityNotesResponseData' }),
)

export type EvaluateCommunityNotesResponseData = v.InferOutput<
  typeof EvaluateCommunityNotesResponseDataSchema
>

export const EvaluateCommunityNotesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: EvaluateCommunityNotesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'EvaluateCommunityNotesResponse' }),
)

export type EvaluateCommunityNotesResponse = v.InferOutput<
  typeof EvaluateCommunityNotesResponseSchema
>

export const FinalizeMediaUploadResponseDataImageSchema = v.pipe(
  v.partial(
    v.strictObject({
      h: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height in pixels.')),
      image_type: v.pipe(v.string(), v.description('MIME type of the uploaded image.')),
      w: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width in pixels.')),
    }),
  ),
  v.metadata({ ref: 'FinalizeMediaUploadResponseDataImage' }),
)

export type FinalizeMediaUploadResponseDataImage = v.InferOutput<
  typeof FinalizeMediaUploadResponseDataImageSchema
>

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      check_after_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds to wait before polling status again.'),
      ),
      progress_percent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Processing completion percentage.'),
      ),
      state: v.pipe(
        v.string(),
        v.description('Processing state (pending, in_progress, failed, succeeded).'),
      ),
    }),
  ),
  v.metadata({ ref: 'FinalizeMediaUploadResponseDataProcessingInfo' }),
)

export type FinalizeMediaUploadResponseDataProcessingInfo = v.InferOutput<
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema
>

export const FinalizeMediaUploadResponseDataVideoSchema = v.pipe(
  v.partial(
    v.strictObject({
      video_type: v.pipe(v.string(), v.description('MIME type of the processed video.')),
    }),
  ),
  v.metadata({ ref: 'FinalizeMediaUploadResponseDataVideo' }),
)

export type FinalizeMediaUploadResponseDataVideo = v.InferOutput<
  typeof FinalizeMediaUploadResponseDataVideoSchema
>

export const FinalizeMediaUploadResponseDataSchema = v.pipe(
  v.object({
    expires_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds until the upload session expires.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier of the media.')),
    image: v.optional(FinalizeMediaUploadResponseDataImageSchema),
    media_key: v.optional(
      v.pipe(v.string(), v.description('The media key for the uploaded media.')),
    ),
    processing_info: v.optional(FinalizeMediaUploadResponseDataProcessingInfoSchema),
    size: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Total size of the media in bytes.')),
    ),
    video: v.optional(FinalizeMediaUploadResponseDataVideoSchema),
  }),
  v.metadata({ ref: 'FinalizeMediaUploadResponseData' }),
)

export type FinalizeMediaUploadResponseData = v.InferOutput<
  typeof FinalizeMediaUploadResponseDataSchema
>

export const FinalizeMediaUploadResponseSchema = v.pipe(
  v.partial(
    v.object({ data: FinalizeMediaUploadResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'FinalizeMediaUploadResponse' }),
)

export type FinalizeMediaUploadResponse = v.InferOutput<typeof FinalizeMediaUploadResponseSchema>

export const FollowListRequestSchema = v.pipe(
  v.strictObject({ list_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'FollowListRequest' }),
)

export type FollowListRequest = v.InferOutput<typeof FollowListRequestSchema>

export const FollowListResponseDataSchema = v.pipe(
  v.object({
    following: v.pipe(v.boolean(), v.description('Whether the user is following the List.')),
  }),
  v.metadata({ ref: 'FollowListResponseData' }),
)

export type FollowListResponseData = v.InferOutput<typeof FollowListResponseDataSchema>

export const FollowListResponseSchema = v.pipe(
  v.partial(v.object({ data: FollowListResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'FollowListResponse' }),
)

export type FollowListResponse = v.InferOutput<typeof FollowListResponseSchema>

export const FollowUserRequestSchema = v.pipe(
  v.strictObject({ target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'FollowUserRequest' }),
)

export type FollowUserRequest = v.InferOutput<typeof FollowUserRequestSchema>

export const FollowUserResponseDataSchema = v.pipe(
  v.object({
    following: v.pipe(
      v.boolean(),
      v.description('Whether the source User is following the target User.'),
    ),
    pending_follow: v.pipe(
      v.boolean(),
      v.description("Whether the follow request is pending the target User's approval."),
    ),
  }),
  v.metadata({ ref: 'FollowUserResponseData' }),
)

export type FollowUserResponseData = v.InferOutput<typeof FollowUserResponseDataSchema>

export const FollowUserResponseSchema = v.pipe(
  v.partial(v.object({ data: FollowUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'FollowUserResponse' }),
)

export type FollowUserResponse = v.InferOutput<typeof FollowUserResponseSchema>

export const GetAccountActivitySubscriptionCountResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      account_name: v.pipe(v.string(), v.description('Name of the subscribing account.')),
      provisioned_count: v.pipe(
        v.string(),
        v.description('Number of subscriptions provisioned for the app.'),
      ),
      subscriptions_count_all: v.pipe(
        v.string(),
        v.description('Number of active subscriptions across all event types.'),
      ),
      subscriptions_count_direct_messages: v.pipe(
        v.string(),
        v.description('Number of active Direct Message subscriptions.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetAccountActivitySubscriptionCountResponseData' }),
)

export type GetAccountActivitySubscriptionCountResponseData = v.InferOutput<
  typeof GetAccountActivitySubscriptionCountResponseDataSchema
>

export const GetAccountActivitySubscriptionCountResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: GetAccountActivitySubscriptionCountResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetAccountActivitySubscriptionCountResponse' }),
)

export type GetAccountActivitySubscriptionCountResponse = v.InferOutput<
  typeof GetAccountActivitySubscriptionCountResponseSchema
>

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = v.pipe(
  v.partial(v.strictObject({ user_id: v.pipe(v.string(), v.description('Subscribed user.')) })),
  v.metadata({ ref: 'GetAccountActivitySubscriptionsResponseDataSubscriptions' }),
)

export type GetAccountActivitySubscriptionsResponseDataSubscriptions = v.InferOutput<
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema
>

export const GetAccountActivitySubscriptionsResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      application_id: v.pipe(v.string(), v.description('App the subscriptions belong to.')),
      subscriptions: v.array(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema),
      webhook_id: v.pipe(v.string(), v.description('Webhook receiving the subscription events.')),
      webhook_url: v.pipe(v.string(), v.description('URL the webhook delivers events to.')),
    }),
  ),
  v.metadata({ ref: 'GetAccountActivitySubscriptionsResponseData' }),
)

export type GetAccountActivitySubscriptionsResponseData = v.InferOutput<
  typeof GetAccountActivitySubscriptionsResponseDataSchema
>

export const GetAccountActivitySubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: GetAccountActivitySubscriptionsResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetAccountActivitySubscriptionsResponse' }),
)

export type GetAccountActivitySubscriptionsResponse = v.InferOutput<
  typeof GetAccountActivitySubscriptionsResponseSchema
>

export const GetActivitySubscriptionsResponseDataFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      direction: v.pipe(
        v.string(),
        v.description(
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
        ),
      ),
      keyword: v.pipe(v.string(), v.description('Optional keyword filter.')),
      qualifiers: v.pipe(
        v.object({}),
        v.description('Event-specific string predicates applied to the subscription.'),
      ),
      user_id: v.pipe(v.string(), v.description('User the subscription is scoped to.')),
    }),
  ),
  v.metadata({ ref: 'GetActivitySubscriptionsResponseDataFilter' }),
)

export type GetActivitySubscriptionsResponseDataFilter = v.InferOutput<
  typeof GetActivitySubscriptionsResponseDataFilterSchema
>

export const GetActivitySubscriptionsResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(v.string(), v.description('Subscription creation time.')),
      event_type: v.pipe(v.string(), v.description('Activity event type in dot notation.')),
      expires_at: v.pipe(v.string(), v.description('Subscription expiration time.')),
      filter: GetActivitySubscriptionsResponseDataFilterSchema,
      subscription_id: v.pipe(v.string(), v.description('Unique identifier of the subscription.')),
      tag: v.pipe(v.string(), v.description('Optional caller-defined tag.')),
      updated_at: v.pipe(v.string(), v.description('Subscription last-update time.')),
      webhook_id: v.pipe(v.string(), v.description('Webhook receiving the subscription events.')),
    }),
  ),
  v.metadata({ ref: 'GetActivitySubscriptionsResponseData' }),
)

export type GetActivitySubscriptionsResponseData = v.InferOutput<
  typeof GetActivitySubscriptionsResponseDataSchema
>

export const GetActivitySubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetActivitySubscriptionsResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetActivitySubscriptionsResponse' }),
)

export type GetActivitySubscriptionsResponse = v.InferOutput<
  typeof GetActivitySubscriptionsResponseSchema
>

export const GetAmplifyProgramPostsResponseDataSchema = v.pipe(
  v.object({
    added_at: v.pipe(
      v.string(),
      v.description('When the post was published into the program (ISO 8601).'),
    ),
    post_id: v.pipe(v.string(), v.description('Identifier of the post.')),
    promotion_ends_at: v.optional(
      v.pipe(
        v.string(),
        v.description('When promotion of the post ends (ISO 8601), when one was set.'),
      ),
    ),
  }),
  v.metadata({ ref: 'GetAmplifyProgramPostsResponseData' }),
)

export type GetAmplifyProgramPostsResponseData = v.InferOutput<
  typeof GetAmplifyProgramPostsResponseDataSchema
>

export const GetAmplifyProgramPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetAmplifyProgramPostsResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetAmplifyProgramPostsResponse' }),
)

export type GetAmplifyProgramPostsResponse = v.InferOutput<
  typeof GetAmplifyProgramPostsResponseSchema
>

export const GetAmplifyProgramResponseDataSchema = v.pipe(
  v.object({
    advertiser_ids: v.pipe(
      v.array(v.string()),
      v.description('Advertiser account ids sponsoring the program.'),
    ),
    id: v.pipe(v.string(), v.description('Identifier of the program.')),
    name: v.pipe(v.string(), v.description('Display name of the program.')),
    publisher_ids: v.pipe(
      v.array(v.string()),
      v.description('User ids of the publishers enrolled in the program.'),
    ),
    state: v.pipe(
      v.picklist(['active', 'inactive', 'deleted']),
      v.description('Lifecycle state of the program. Only `active` programs accept posts.'),
    ),
  }),
  v.metadata({ ref: 'GetAmplifyProgramResponseData' }),
)

export type GetAmplifyProgramResponseData = v.InferOutput<
  typeof GetAmplifyProgramResponseDataSchema
>

export const GetAmplifyProgramResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetAmplifyProgramResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetAmplifyProgramResponse' }),
)

export type GetAmplifyProgramResponse = v.InferOutput<typeof GetAmplifyProgramResponseSchema>

export const GetAmplifyProgramsResponseDataSchema = v.pipe(
  v.object({
    advertiser_ids: v.pipe(
      v.array(v.string()),
      v.description('Advertiser account ids sponsoring the program.'),
    ),
    id: v.pipe(v.string(), v.description('Identifier of the program.')),
    name: v.pipe(v.string(), v.description('Display name of the program.')),
    publisher_ids: v.pipe(
      v.array(v.string()),
      v.description('User ids of the publishers enrolled in the program.'),
    ),
    state: v.pipe(
      v.picklist(['active', 'inactive', 'deleted']),
      v.description('Lifecycle state of the program. Only `active` programs accept posts.'),
    ),
  }),
  v.metadata({ ref: 'GetAmplifyProgramsResponseData' }),
)

export type GetAmplifyProgramsResponseData = v.InferOutput<
  typeof GetAmplifyProgramsResponseDataSchema
>

export const GetAmplifyProgramsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetAmplifyProgramsResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetAmplifyProgramsResponse' }),
)

export type GetAmplifyProgramsResponse = v.InferOutput<typeof GetAmplifyProgramsResponseSchema>

export const GetBotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          max_bots: v.pipe(v.number(), v.integer()),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetBotsResponse' }),
)

export type GetBotsResponse = v.InferOutput<typeof GetBotsResponseSchema>

export const GetBroadcastChatResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(BroadcastChatMessageSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetBroadcastChatResponse' }),
)

export type GetBroadcastChatResponse = v.InferOutput<typeof GetBroadcastChatResponseSchema>

export const GetBroadcastResponseSchema = v.pipe(
  v.partial(v.object({ data: BroadcastSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetBroadcastResponse' }),
)

export type GetBroadcastResponse = v.InferOutput<typeof GetBroadcastResponseSchema>

export const GetCallResponseSchema = v.pipe(
  v.partial(
    v.object({ data: CallSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetCallResponse' }),
)

export type GetCallResponse = v.InferOutput<typeof GetCallResponseSchema>

export const GetChatConversationEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ChatMessageEventSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          conversation_key_events: v.array(v.string()),
          has_more: v.boolean(),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatConversationEventsResponse' }),
)

export type GetChatConversationEventsResponse = v.InferOutput<
  typeof GetChatConversationEventsResponseSchema
>

export const GetChatConversationPinnedMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ChatPinnedMessageSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatConversationPinnedMessagesResponse' }),
)

export type GetChatConversationPinnedMessagesResponse = v.InferOutput<
  typeof GetChatConversationPinnedMessagesResponseSchema
>

export const GetChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: ChatConversationSchema,
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'GetChatConversationResponse' }),
)

export type GetChatConversationResponse = v.InferOutput<typeof GetChatConversationResponseSchema>

export const GetChatConversationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ChatConversationSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          has_message_requests: v.boolean(),
          has_more: v.boolean(),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatConversationsResponse' }),
)

export type GetChatConversationsResponse = v.InferOutput<typeof GetChatConversationsResponseSchema>

export const GetChatGroupAdminRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
          total_count: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatGroupAdminRequestsResponse' }),
)

export type GetChatGroupAdminRequestsResponse = v.InferOutput<
  typeof GetChatGroupAdminRequestsResponseSchema
>

export const GetChatGroupInviteResponseSchema = v.pipe(
  v.partial(v.object({ data: ChatGroupInviteSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetChatGroupInviteResponse' }),
)

export type GetChatGroupInviteResponse = v.InferOutput<typeof GetChatGroupInviteResponseSchema>

export const GetChatMessageRequestResponseSchema = v.pipe(
  v.partial(v.object({ data: ChatMessageRequestDetailSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetChatMessageRequestResponse' }),
)

export type GetChatMessageRequestResponse = v.InferOutput<
  typeof GetChatMessageRequestResponseSchema
>

export const GetChatMessageRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ChatMessageRequestSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
          total_count: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatMessageRequestsResponse' }),
)

export type GetChatMessageRequestsResponse = v.InferOutput<
  typeof GetChatMessageRequestsResponseSchema
>

export const GetChatModeratorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatModeratorsResponse' }),
)

export type GetChatModeratorsResponse = v.InferOutput<typeof GetChatModeratorsResponseSchema>

export const GetChatMutedUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(BroadcastChatMuteSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetChatMutedUsersResponse' }),
)

export type GetChatMutedUsersResponse = v.InferOutput<typeof GetChatMutedUsersResponseSchema>

export const GetChatSettingsResponseSchema = v.pipe(
  v.partial(v.object({ data: ChatSettingsSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetChatSettingsResponse' }),
)

export type GetChatSettingsResponse = v.InferOutput<typeof GetChatSettingsResponseSchema>

export const GetCommunitiesByIdResponseSchema = v.pipe(
  v.partial(v.object({ data: CommunitySchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetCommunitiesByIdResponse' }),
)

export type GetCommunitiesByIdResponse = v.InferOutput<typeof GetCommunitiesByIdResponseSchema>

export const GetComplianceJobsByIdResponseSchema = v.pipe(
  v.partial(v.object({ data: ComplianceJobSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetComplianceJobsByIdResponse' }),
)

export type GetComplianceJobsByIdResponse = v.InferOutput<
  typeof GetComplianceJobsByIdResponseSchema
>

export const GetComplianceJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ComplianceJobSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetComplianceJobsResponse' }),
)

export type GetComplianceJobsResponse = v.InferOutput<typeof GetComplianceJobsResponseSchema>

export const GetConnectionHistoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ConnectionSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetConnectionHistoryResponse' }),
)

export type GetConnectionHistoryResponse = v.InferOutput<typeof GetConnectionHistoryResponseSchema>

export const GetDeveloperAccountResponseDataSchema = v.pipe(
  v.object({
    account_id: v.pipe(v.string(), v.description('Unique identifier of the developer account.')),
    created_at: v.pipe(v.string(), v.description('Creation time of the account (ISO 8601).')),
    name: v.pipe(v.string(), v.description('Display name of the developer account.')),
  }),
  v.metadata({ ref: 'GetDeveloperAccountResponseData' }),
)

export type GetDeveloperAccountResponseData = v.InferOutput<
  typeof GetDeveloperAccountResponseDataSchema
>

export const GetDeveloperAccountResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetDeveloperAccountResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetDeveloperAccountResponse' }),
)

export type GetDeveloperAccountResponse = v.InferOutput<typeof GetDeveloperAccountResponseSchema>

export const GetDirectMessagesEventsByConversationIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(DmEventSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetDirectMessagesEventsByConversationIdResponse' }),
)

export type GetDirectMessagesEventsByConversationIdResponse = v.InferOutput<
  typeof GetDirectMessagesEventsByConversationIdResponseSchema
>

export const GetDirectMessagesEventsByIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: DmEventSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetDirectMessagesEventsByIdResponse' }),
)

export type GetDirectMessagesEventsByIdResponse = v.InferOutput<
  typeof GetDirectMessagesEventsByIdResponseSchema
>

export const GetDirectMessagesEventsByParticipantIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(DmEventSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetDirectMessagesEventsByParticipantIdResponse' }),
)

export type GetDirectMessagesEventsByParticipantIdResponse = v.InferOutput<
  typeof GetDirectMessagesEventsByParticipantIdResponseSchema
>

export const GetDirectMessagesEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(DmEventSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetDirectMessagesEventsResponse' }),
)

export type GetDirectMessagesEventsResponse = v.InferOutput<
  typeof GetDirectMessagesEventsResponseSchema
>

export const ListFollowerCountSchema = v.pipe(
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
    v.description('The number of users who follow this List.'),
  ),
  v.metadata({ ref: 'ListFollowerCount' }),
)

export type ListFollowerCount = v.InferOutput<typeof ListFollowerCountSchema>

export const ListMemberCountSchema = v.pipe(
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
    v.description('The number of members in this List.'),
  ),
  v.metadata({ ref: 'ListMemberCount' }),
)

export type ListMemberCount = v.InferOutput<typeof ListMemberCountSchema>

export const ListSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.string(),
      description: v.string(),
      follower_count: ListFollowerCountSchema,
      id: v.string(),
      member_count: ListMemberCountSchema,
      name: v.string(),
      owner_id: v.string(),
      private: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'List' }),
)

export type List = v.InferOutput<typeof ListSchema>

export const GetListsByIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ListSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetListsByIdResponse' }),
)

export type GetListsByIdResponse = v.InferOutput<typeof GetListsByIdResponseSchema>

export const GetListsFollowersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetListsFollowersResponse' }),
)

export type GetListsFollowersResponse = v.InferOutput<typeof GetListsFollowersResponseSchema>

export const GetListsMembersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetListsMembersResponse' }),
)

export type GetListsMembersResponse = v.InferOutput<typeof GetListsMembersResponseSchema>

export const GetListsPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetListsPostsResponse' }),
)

export type GetListsPostsResponse = v.InferOutput<typeof GetListsPostsResponseSchema>

export const MediaAnalyticsTimestampedMetricsSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          metrics: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  cta_url_clicks: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  cta_watch_clicks: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  play_from_tap: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  playback25: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  playback50: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  playback75: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  playback_complete: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  playback_start: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  video_views: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                  watch_time_ms: v.pipe(
                    v.nullable(
                      v.union([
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
                        v.string(),
                      ]),
                    ),
                    v.description(
                      'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
            ),
          ),
          timestamp: v.pipe(
            v.nullable(v.string()),
            v.description('Start of the metrics bucket, as an ISO 8601 date-time.'),
          ),
        }),
      ),
    ),
    v.description('Time-bucketed video metrics for the media, one entry per granularity bucket.'),
  ),
  v.metadata({ ref: 'MediaAnalyticsTimestampedMetrics' }),
)

export type MediaAnalyticsTimestampedMetrics = v.InferOutput<
  typeof MediaAnalyticsTimestampedMetricsSchema
>

export const MediaAnalyticsSchema = v.pipe(
  v.partial(
    v.object({
      cta_url_clicks: v.pipe(v.number(), v.integer()),
      cta_watch_clicks: v.pipe(v.number(), v.integer()),
      media_key: v.string(),
      play_from_tap: v.pipe(v.number(), v.integer()),
      playback25: v.pipe(v.number(), v.integer()),
      playback50: v.pipe(v.number(), v.integer()),
      playback75: v.pipe(v.number(), v.integer()),
      playback_complete: v.pipe(v.number(), v.integer()),
      playback_start: v.pipe(v.number(), v.integer()),
      timestamp: v.string(),
      timestamped_metrics: MediaAnalyticsTimestampedMetricsSchema,
      video_views: v.pipe(v.number(), v.integer()),
      watch_time_ms: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'MediaAnalytics' }),
)

export type MediaAnalytics = v.InferOutput<typeof MediaAnalyticsSchema>

export const GetMediaAnalyticsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(MediaAnalyticsSchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetMediaAnalyticsResponse' }),
)

export type GetMediaAnalyticsResponse = v.InferOutput<typeof GetMediaAnalyticsResponseSchema>

export const GetMediaByMediaKeyResponseSchema = v.pipe(
  v.partial(v.object({ data: MediaSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetMediaByMediaKeyResponse' }),
)

export type GetMediaByMediaKeyResponse = v.InferOutput<typeof GetMediaByMediaKeyResponseSchema>

export const GetMediaByMediaKeysResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(MediaSchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetMediaByMediaKeysResponse' }),
)

export type GetMediaByMediaKeysResponse = v.InferOutput<typeof GetMediaByMediaKeysResponseSchema>

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = v.pipe(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Human readable name, localized to `lang` when a translation exists.'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
      ),
    ),
  }),
  v.metadata({ ref: 'GetMediaLibraryCategoriesResponseDataAdvertiserCategories' }),
)

export type GetMediaLibraryCategoriesResponseDataAdvertiserCategories = v.InferOutput<
  typeof GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = v.pipe(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Human readable name, localized to `lang` when a translation exists.'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
      ),
    ),
  }),
  v.metadata({ ref: 'GetMediaLibraryCategoriesResponseDataVideoCategories' }),
)

export type GetMediaLibraryCategoriesResponseDataVideoCategories = v.InferOutput<
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataSchema = v.pipe(
  v.object({
    advertiser_categories: v.pipe(
      v.array(GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema),
      v.description('Advertiser categories that can be blocked.'),
    ),
    video_categories: v.pipe(
      v.array(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema),
      v.description('Video categories a library item can be assigned.'),
    ),
  }),
  v.metadata({ ref: 'GetMediaLibraryCategoriesResponseData' }),
)

export type GetMediaLibraryCategoriesResponseData = v.InferOutput<
  typeof GetMediaLibraryCategoriesResponseDataSchema
>

export const GetMediaLibraryCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetMediaLibraryCategoriesResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetMediaLibraryCategoriesResponse' }),
)

export type GetMediaLibraryCategoriesResponse = v.InferOutput<
  typeof GetMediaLibraryCategoriesResponseSchema
>

export const GetMediaUploadStatusResponseDataImageSchema = v.pipe(
  v.partial(
    v.strictObject({
      h: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height in pixels.')),
      image_type: v.pipe(v.string(), v.description('MIME type of the uploaded image.')),
      w: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width in pixels.')),
    }),
  ),
  v.metadata({ ref: 'GetMediaUploadStatusResponseDataImage' }),
)

export type GetMediaUploadStatusResponseDataImage = v.InferOutput<
  typeof GetMediaUploadStatusResponseDataImageSchema
>

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      check_after_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds to wait before polling status again.'),
      ),
      progress_percent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Processing completion percentage.'),
      ),
      state: v.pipe(
        v.string(),
        v.description('Processing state (pending, in_progress, failed, succeeded).'),
      ),
    }),
  ),
  v.metadata({ ref: 'GetMediaUploadStatusResponseDataProcessingInfo' }),
)

export type GetMediaUploadStatusResponseDataProcessingInfo = v.InferOutput<
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema
>

export const GetMediaUploadStatusResponseDataVideoSchema = v.pipe(
  v.partial(
    v.strictObject({
      video_type: v.pipe(v.string(), v.description('MIME type of the processed video.')),
    }),
  ),
  v.metadata({ ref: 'GetMediaUploadStatusResponseDataVideo' }),
)

export type GetMediaUploadStatusResponseDataVideo = v.InferOutput<
  typeof GetMediaUploadStatusResponseDataVideoSchema
>

export const GetMediaUploadStatusResponseDataSchema = v.pipe(
  v.object({
    expires_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds until the upload session expires.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier of the media.')),
    image: v.optional(GetMediaUploadStatusResponseDataImageSchema),
    media_key: v.optional(
      v.pipe(v.string(), v.description('The media key for the uploaded media.')),
    ),
    processing_info: v.optional(GetMediaUploadStatusResponseDataProcessingInfoSchema),
    size: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Total size of the media in bytes.')),
    ),
    video: v.optional(GetMediaUploadStatusResponseDataVideoSchema),
  }),
  v.metadata({ ref: 'GetMediaUploadStatusResponseData' }),
)

export type GetMediaUploadStatusResponseData = v.InferOutput<
  typeof GetMediaUploadStatusResponseDataSchema
>

export const GetMediaUploadStatusResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetMediaUploadStatusResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetMediaUploadStatusResponse' }),
)

export type GetMediaUploadStatusResponse = v.InferOutput<typeof GetMediaUploadStatusResponseSchema>

export const NewsClusterPostsResultsSchema = v.pipe(
  v.array(
    v.pipe(
      v.object({ post_id: v.pipe(v.string(), v.description('Unique identifier of the Post.')) }),
      v.description("A Post belonging to this news story's cluster."),
    ),
  ),
  v.metadata({ ref: 'NewsClusterPostsResults' }),
)

export type NewsClusterPostsResults = v.InferOutput<typeof NewsClusterPostsResultsSchema>

export const NewsSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      cluster_posts_results: NewsClusterPostsResultsSchema,
      contexts: v.object({}),
      disclaimer: v.string(),
      hook: v.string(),
      id: v.string(),
      keywords: v.object({}),
      name: v.string(),
      summary: v.string(),
      updated_at: v.string(),
    }),
  ),
  v.metadata({ ref: 'News' }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const GetNewsResponseSchema = v.pipe(
  v.partial(v.object({ data: NewsSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetNewsResponse' }),
)

export type GetNewsResponse = v.InferOutput<typeof GetNewsResponseSchema>

export const GetPostDraftsResponseDataMediaSchema = v.pipe(
  v.strictObject({
    media_ids: v.pipe(
      v.array(v.string()),
      v.description('Media IDs attached to the Post, in order.'),
    ),
    tagged_user_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('IDs of the users tagged in any of the media.')),
    ),
  }),
  v.metadata({ ref: 'GetPostDraftsResponseDataMedia' }),
)

export type GetPostDraftsResponseDataMedia = v.InferOutput<
  typeof GetPostDraftsResponseDataMediaSchema
>

export const GetPostDraftsResponseDataReplySchema = v.pipe(
  v.strictObject({
    exclude_reply_user_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('IDs of the users the reply does not mention.')),
    ),
    in_reply_to_tweet_id: v.pipe(
      v.string(),
      v.description('The ID of the Post the draft replies to.'),
    ),
  }),
  v.metadata({ ref: 'GetPostDraftsResponseDataReply' }),
)

export type GetPostDraftsResponseDataReply = v.InferOutput<
  typeof GetPostDraftsResponseDataReplySchema
>

export const GetPostDraftsResponseDataThreadMediaSchema = v.pipe(
  v.strictObject({
    media_ids: v.pipe(
      v.array(v.string()),
      v.description('Media IDs attached to the Post, in order.'),
    ),
    tagged_user_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('IDs of the users tagged in any of the media.')),
    ),
  }),
  v.metadata({ ref: 'GetPostDraftsResponseDataThreadMedia' }),
)

export type GetPostDraftsResponseDataThreadMedia = v.InferOutput<
  typeof GetPostDraftsResponseDataThreadMediaSchema
>

export const GetPostDraftsResponseDataThreadSchema = v.pipe(
  v.strictObject({
    media: v.optional(
      v.pipe(
        GetPostDraftsResponseDataThreadMediaSchema,
        v.description('Media attached to the Post.'),
      ),
    ),
    quote_tweet_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the Post this Post quotes.')),
    ),
    text: v.pipe(v.string(), v.description('The text of the Post. Empty when it only has media.')),
  }),
  v.metadata({ ref: 'GetPostDraftsResponseDataThread' }),
)

export type GetPostDraftsResponseDataThread = v.InferOutput<
  typeof GetPostDraftsResponseDataThreadSchema
>

export const GetPostDraftsResponseDataSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(v.string(), v.description('When the draft was saved (RFC 3339).')),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Unique identifier of the draft.'),
    ),
    made_with_ai: v.optional(
      v.pipe(v.boolean(), v.description('Whether the draft discloses AI-generated media.')),
    ),
    media: v.optional(
      v.pipe(GetPostDraftsResponseDataMediaSchema, v.description('Media attached to the Post.')),
    ),
    paid_partnership: v.optional(
      v.pipe(v.boolean(), v.description('Whether the draft discloses a paid partnership.')),
    ),
    quote_tweet_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the Post this Post quotes.')),
    ),
    reply: v.optional(
      v.pipe(
        GetPostDraftsResponseDataReplySchema,
        v.description('Present when the draft is a reply.'),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('The text of the draft. Empty for a draft that only has media.'),
    ),
    thread: v.optional(
      v.pipe(
        v.array(GetPostDraftsResponseDataThreadSchema),
        v.description(
          'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
        ),
      ),
    ),
    unsupported_content: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'text_formatting',
            'inline_media',
            'media_tags',
            'possibly_sensitive',
            'attachment',
            'cashtag_attachment',
          ]),
        ),
        v.description(
          'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(v.string(), v.description('When the draft last changed (RFC 3339).')),
    ),
  }),
  v.metadata({ ref: 'GetPostDraftsResponseData' }),
)

export type GetPostDraftsResponseData = v.InferOutput<typeof GetPostDraftsResponseDataSchema>

export const GetPostDraftsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetPostDraftsResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostDraftsResponse' }),
)

export type GetPostDraftsResponse = v.InferOutput<typeof GetPostDraftsResponseSchema>

export const GetPostsAnalyticsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(AnalyticsSchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetPostsAnalyticsResponse' }),
)

export type GetPostsAnalyticsResponse = v.InferOutput<typeof GetPostsAnalyticsResponseSchema>

export const GetPostsByIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: PostSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetPostsByIdResponse' }),
)

export type GetPostsByIdResponse = v.InferOutput<typeof GetPostsByIdResponseSchema>

export const GetPostsByIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostsByIdsResponse' }),
)

export type GetPostsByIdsResponse = v.InferOutput<typeof GetPostsByIdsResponseSchema>

export const GetPostsCountsAllResponseDataSchema = v.pipe(
  v.object({
    end: v.pipe(v.string(), v.description('End of the count bucket (exclusive), RFC 3339.')),
    post_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of Posts in the bucket.'),
    ),
    start: v.pipe(v.string(), v.description('Start of the count bucket (inclusive), RFC 3339.')),
  }),
  v.metadata({ ref: 'GetPostsCountsAllResponseData' }),
)

export type GetPostsCountsAllResponseData = v.InferOutput<
  typeof GetPostsCountsAllResponseDataSchema
>

export const GetPostsCountsAllResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetPostsCountsAllResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          total_post_count: v.pipe(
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
    }),
  ),
  v.metadata({ ref: 'GetPostsCountsAllResponse' }),
)

export type GetPostsCountsAllResponse = v.InferOutput<typeof GetPostsCountsAllResponseSchema>

export const GetPostsCountsRecentResponseDataSchema = v.pipe(
  v.object({
    end: v.pipe(v.string(), v.description('End of the count bucket (exclusive), RFC 3339.')),
    post_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of Posts in the bucket.'),
    ),
    start: v.pipe(v.string(), v.description('Start of the count bucket (inclusive), RFC 3339.')),
  }),
  v.metadata({ ref: 'GetPostsCountsRecentResponseData' }),
)

export type GetPostsCountsRecentResponseData = v.InferOutput<
  typeof GetPostsCountsRecentResponseDataSchema
>

export const GetPostsCountsRecentResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetPostsCountsRecentResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          total_post_count: v.pipe(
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
    }),
  ),
  v.metadata({ ref: 'GetPostsCountsRecentResponse' }),
)

export type GetPostsCountsRecentResponse = v.InferOutput<typeof GetPostsCountsRecentResponseSchema>

export const GetPostsLikingUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostsLikingUsersResponse' }),
)

export type GetPostsLikingUsersResponse = v.InferOutput<typeof GetPostsLikingUsersResponseSchema>

export const GetPostsQuotedPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostsQuotedPostsResponse' }),
)

export type GetPostsQuotedPostsResponse = v.InferOutput<typeof GetPostsQuotedPostsResponseSchema>

export const GetPostsRepostedByResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostsRepostedByResponse' }),
)

export type GetPostsRepostedByResponse = v.InferOutput<typeof GetPostsRepostedByResponseSchema>

export const GetPostsRepostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetPostsRepostsResponse' }),
)

export type GetPostsRepostsResponse = v.InferOutput<typeof GetPostsRepostsResponseSchema>

export const GetRegionResponseSchema = v.pipe(
  v.object({
    region: v.pipe(
      v.picklist(['us-east-1', 'us-west-2']),
      v.description('Ingest region. Pass it as `region` when creating a stream source.'),
    ),
  }),
  v.metadata({ ref: 'GetRegionResponse' }),
)

export type GetRegionResponse = v.InferOutput<typeof GetRegionResponseSchema>

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = v.pipe(
  v.strictObject({
    client_app_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier of the client application.')),
    ),
    rule_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of rules configured for the client application.'),
    ),
  }),
  v.metadata({ ref: 'GetRuleCountsResponseDataAllProjectClientApps' }),
)

export type GetRuleCountsResponseDataAllProjectClientApps = v.InferOutput<
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema
>

export const GetRuleCountsResponseDataClientAppRulesCountSchema = v.pipe(
  v.strictObject({
    client_app_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier of the client application.')),
    ),
    rule_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of rules configured for the client application.'),
    ),
  }),
  v.metadata({ ref: 'GetRuleCountsResponseDataClientAppRulesCount' }),
)

export type GetRuleCountsResponseDataClientAppRulesCount = v.InferOutput<
  typeof GetRuleCountsResponseDataClientAppRulesCountSchema
>

export const GetRuleCountsResponseDataSchema = v.pipe(
  v.object({
    all_project_client_apps: v.optional(
      v.pipe(
        v.array(GetRuleCountsResponseDataAllProjectClientAppsSchema),
        v.description('Per-client-app rule counts across the project.'),
      ),
    ),
    cap_per_client_app: v.pipe(
      v.string(),
      v.description('Maximum number of rules allowed per client application.'),
    ),
    cap_per_project: v.pipe(
      v.string(),
      v.description('Maximum number of rules allowed across the project.'),
    ),
    client_app_rules_count: v.pipe(
      GetRuleCountsResponseDataClientAppRulesCountSchema,
      v.description("The calling client application's own rule count."),
    ),
    project_rules_count: v.pipe(
      v.string(),
      v.description('Number of rules across every client application in the project.'),
    ),
  }),
  v.metadata({ ref: 'GetRuleCountsResponseData' }),
)

export type GetRuleCountsResponseData = v.InferOutput<typeof GetRuleCountsResponseDataSchema>

export const GetRuleCountsResponseSchema = v.pipe(
  v.partial(v.object({ data: GetRuleCountsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetRuleCountsResponse' }),
)

export type GetRuleCountsResponse = v.InferOutput<typeof GetRuleCountsResponseSchema>

export const GetRulesResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Unique identifier of the rule.')),
      tag: v.pipe(v.string(), v.description('Optional caller-defined label for the rule.')),
      value: v.pipe(v.string(), v.description("The rule's filter expression.")),
    }),
  ),
  v.metadata({ ref: 'GetRulesResponseData' }),
)

export type GetRulesResponseData = v.InferOutput<typeof GetRulesResponseDataSchema>

export const GetRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetRulesResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetRulesResponse' }),
)

export type GetRulesResponse = v.InferOutput<typeof GetRulesResponseSchema>

export const GetScheduledBroadcastResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.pipe(v.boolean(), v.description('Whether replay is enabled.')),
      broadcast_id: v.pipe(
        v.string(),
        v.description('Alphanumeric broadcast id (path `:id` for get/update/delete/live).'),
      ),
      chat_option: v.pipe(
        v.string(),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional description.')),
      locale: v.pipe(v.string(), v.description('Optional locale.')),
      manual_publish: v.pipe(
        v.boolean(),
        v.description(
          'When true, coordinator will not auto-publish; call POST .../live when ready.',
        ),
      ),
      recurring_schedule_id: v.pipe(
        v.string(),
        v.description('Deprecated: always null for new schedules.'),
      ),
      scheduled_broadcast_id: v.pipe(
        v.string(),
        v.description('Numeric scheduler id. Required in the update request body.'),
      ),
      scheduled_end_ms: v.pipe(
        v.string(),
        v.description('Scheduled end, milliseconds since Unix epoch (decimal string).'),
      ),
      scheduled_start_ms: v.pipe(
        v.string(),
        v.description('Scheduled start, milliseconds since Unix epoch (decimal string).'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
        ),
      ),
      telecast_id: v.pipe(v.string(), v.description('Deprecated: always null for new schedules.')),
      thumbnail_media_id: v.pipe(v.string(), v.description('Optional pre-live slate media id.')),
      title: v.pipe(v.string(), v.description('Broadcast title / status text.')),
    }),
  ),
  v.metadata({ ref: 'GetScheduledBroadcastResponseData' }),
)

export type GetScheduledBroadcastResponseData = v.InferOutput<
  typeof GetScheduledBroadcastResponseDataSchema
>

export const GetScheduledBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetScheduledBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetScheduledBroadcastResponse' }),
)

export type GetScheduledBroadcastResponse = v.InferOutput<
  typeof GetScheduledBroadcastResponseSchema
>

export const ScheduledCallInviteesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('X user id of the invitee.')),
          response: v.pipe(
            v.string(),
            v.description('accepted, declined, tentative, or none for no answer yet.'),
          ),
        }),
        v.description('Someone invited to a scheduled call, other than the organizer.'),
      ),
    ),
    v.description('Everyone invited, except the organizer. Not set for linked calendars.'),
  ),
  v.metadata({ ref: 'ScheduledCallInvitees' }),
)

export type ScheduledCallInvitees = v.InferOutput<typeof ScheduledCallInviteesSchema>

export const ScheduledCallSchema = v.pipe(
  v.partial(
    v.object({
      calendar: v.pipe(
        v.string(),
        v.description(
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
        ),
      ),
      call_id: v.pipe(v.string(), v.description('The X call people join; also its join secret.')),
      description: v.pipe(v.string(), v.description('What the call is about.')),
      end_time: v.pipe(v.string(), v.description('End of this occurrence (RFC 3339).')),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
        ),
      ),
      invitees: ScheduledCallInviteesSchema,
      join_url: v.pipe(v.string(), v.description('Link people open to join the call on X.')),
      occurrence_start_time: v.pipe(
        v.string(),
        v.description(
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
        ),
      ),
      organizer_id: v.pipe(v.string(), v.description("X user id of the call's organizer.")),
      recurrence: v.pipe(
        v.string(),
        v.description('RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.'),
      ),
      start_time: v.pipe(v.string(), v.description('Start of this occurrence (RFC 3339).')),
      status: v.pipe(
        v.string(),
        v.description('scheduled, or cancelled for a cancelled occurrence.'),
      ),
      time_zone: v.pipe(v.string(), v.description('IANA time zone the recurrence follows.')),
      title: v.pipe(v.string(), v.description('Title of the call.')),
    }),
  ),
  v.metadata({ ref: 'ScheduledCall' }),
)

export type ScheduledCall = v.InferOutput<typeof ScheduledCallSchema>

export const GetScheduledCallResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: ScheduledCallSchema,
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'GetScheduledCallResponse' }),
)

export type GetScheduledCallResponse = v.InferOutput<typeof GetScheduledCallResponseSchema>

export const GetSourceResponseDataSchema = v.pipe(
  v.object({
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
      ),
    ),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
        ),
      ),
    ),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('Ingest URL.'))),
    rtmps_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GetSourceResponseData' }),
)

export type GetSourceResponseData = v.InferOutput<typeof GetSourceResponseDataSchema>

export const GetSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: GetSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetSourceResponse' }),
)

export type GetSourceResponse = v.InferOutput<typeof GetSourceResponseSchema>

export const GetSourceStreamKeyResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Source id.')),
    stream_key: v.pipe(
      v.string(),
      v.description('Stream key. A credential: anyone with it can stream to the source.'),
    ),
  }),
  v.metadata({ ref: 'GetSourceStreamKeyResponseData' }),
)

export type GetSourceStreamKeyResponseData = v.InferOutput<
  typeof GetSourceStreamKeyResponseDataSchema
>

export const GetSourceStreamKeyResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GetSourceStreamKeyResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GetSourceStreamKeyResponse' }),
)

export type GetSourceStreamKeyResponse = v.InferOutput<typeof GetSourceStreamKeyResponseSchema>

export const GetSpacesBuyersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSpacesBuyersResponse' }),
)

export type GetSpacesBuyersResponse = v.InferOutput<typeof GetSpacesBuyersResponseSchema>

export const SpaceHostIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('A list of unique identifiers of the Users who host this Space.'),
  ),
  v.metadata({ ref: 'SpaceHostIds' }),
)

export type SpaceHostIds = v.InferOutput<typeof SpaceHostIdsSchema>

export const SpaceInvitedUserIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('A list of unique identifiers of the Users invited to this Space.'),
  ),
  v.metadata({ ref: 'SpaceInvitedUserIds' }),
)

export type SpaceInvitedUserIds = v.InferOutput<typeof SpaceInvitedUserIdsSchema>

export const SpaceSpeakerIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('A list of unique identifiers of the Users who are speakers in this Space.'),
  ),
  v.metadata({ ref: 'SpaceSpeakerIds' }),
)

export type SpaceSpeakerIds = v.InferOutput<typeof SpaceSpeakerIdsSchema>

export const SpaceTopicIdsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('A list of unique identifiers of the Topics associated with this Space.'),
  ),
  v.metadata({ ref: 'SpaceTopicIds' }),
)

export type SpaceTopicIds = v.InferOutput<typeof SpaceTopicIdsSchema>

export const SpaceSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      creator_id: v.string(),
      ended_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      host_ids: SpaceHostIdsSchema,
      id: v.string(),
      invited_user_ids: SpaceInvitedUserIdsSchema,
      is_ticketed: v.boolean(),
      lang: v.string(),
      participant_count: v.pipe(v.number(), v.integer()),
      scheduled_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      speaker_ids: SpaceSpeakerIdsSchema,
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      state: v.string(),
      subscriber_count: v.pipe(v.number(), v.integer()),
      title: v.string(),
      topic_ids: SpaceTopicIdsSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Space' }),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const GetSpacesByCreatorIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(SpaceSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSpacesByCreatorIdsResponse' }),
)

export type GetSpacesByCreatorIdsResponse = v.InferOutput<
  typeof GetSpacesByCreatorIdsResponseSchema
>

export const GetSpacesByIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: SpaceSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetSpacesByIdResponse' }),
)

export type GetSpacesByIdResponse = v.InferOutput<typeof GetSpacesByIdResponseSchema>

export const GetSpacesByIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(SpaceSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'GetSpacesByIdsResponse' }),
)

export type GetSpacesByIdsResponse = v.InferOutput<typeof GetSpacesByIdsResponseSchema>

export const GetSpacesPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSpacesPostsResponse' }),
)

export type GetSpacesPostsResponse = v.InferOutput<typeof GetSpacesPostsResponseSchema>

export const TrendSchema = v.pipe(
  v.partial(v.object({ trend_name: v.string(), tweet_count: v.pipe(v.number(), v.integer()) })),
  v.metadata({ ref: 'Trend' }),
)

export type Trend = v.InferOutput<typeof TrendSchema>

export const GetTrendsByWoeidResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(TrendSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(v.object({ location: v.object({}) })),
    }),
  ),
  v.metadata({ ref: 'GetTrendsByWoeidResponse' }),
)

export type GetTrendsByWoeidResponse = v.InferOutput<typeof GetTrendsByWoeidResponseSchema>

export const TrendLocationSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description(
          'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
        ),
      ),
      country_code: v.pipe(
        v.string(),
        v.description(
          "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
        ),
      ),
      name: v.pipe(v.string(), v.description("The location's name.")),
      parent_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
        ),
      ),
      place_type: v.pipe(
        v.string(),
        v.description(
          'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
        ),
      ),
      woeid: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`."),
      ),
    }),
  ),
  v.metadata({ ref: 'TrendLocation' }),
)

export type TrendLocation = v.InferOutput<typeof TrendLocationSchema>

export const GetTrendsLocationsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(TrendLocationSchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetTrendsLocationsResponse' }),
)

export type GetTrendsLocationsResponse = v.InferOutput<typeof GetTrendsLocationsResponseSchema>

export const PersonalizedTrendSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      post_count: v.string(),
      trend_name: v.string(),
      trending_since: v.string(),
    }),
  ),
  v.metadata({ ref: 'PersonalizedTrend' }),
)

export type PersonalizedTrend = v.InferOutput<typeof PersonalizedTrendSchema>

export const GetTrendsPersonalizedTrendsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(PersonalizedTrendSchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetTrendsPersonalizedTrendsResponse' }),
)

export type GetTrendsPersonalizedTrendsResponse = v.InferOutput<
  typeof GetTrendsPersonalizedTrendsResponseSchema
>

export const GetUsageCreditsResponseDataFreeGrantsSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(v.number(), v.description('USD remaining in this free grant.')),
    expires_at: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GetUsageCreditsResponseDataFreeGrants' }),
)

export type GetUsageCreditsResponseDataFreeGrants = v.InferOutput<
  typeof GetUsageCreditsResponseDataFreeGrantsSchema
>

export const GetUsageCreditsResponseDataSchema = v.pipe(
  v.object({
    free_balance: v.pipe(v.number(), v.description('USD remaining across unexpired free grants.')),
    free_grants: v.pipe(
      v.array(GetUsageCreditsResponseDataFreeGrantsSchema),
      v.description('Unexpired free grants, soonest expiry first.'),
    ),
    prepaid_balance: v.pipe(
      v.number(),
      v.description(
        'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
      ),
    ),
    total_balance: v.pipe(
      v.number(),
      v.description(
        'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
      ),
    ),
  }),
  v.metadata({ ref: 'GetUsageCreditsResponseData' }),
)

export type GetUsageCreditsResponseData = v.InferOutput<typeof GetUsageCreditsResponseDataSchema>

export const GetUsageCreditsResponseSchema = v.pipe(
  v.partial(v.object({ data: GetUsageCreditsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUsageCreditsResponse' }),
)

export type GetUsageCreditsResponse = v.InferOutput<typeof GetUsageCreditsResponseSchema>

export const UsageDailyClientAppUsageSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          client_app_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Unique identifier of the client app.')),
          ),
          usage: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    date: v.pipe(
                      v.string(),
                      v.description('The day of the usage entry, as an ISO 8601 date-time.'),
                    ),
                    usage: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Number of Posts used on this day.'),
                      ),
                    ),
                  }),
                  v.description("A single day's usage entry."),
                ),
              ),
              v.description('Daily usage entries for this client app.'),
            ),
          ),
          usage_result_count: v.pipe(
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
            v.description('Number of daily usage entries returned for this client app.'),
          ),
        }),
        v.description('Per-client-app daily Post usage entry.'),
      ),
    ),
    v.description("Per-client-app daily Post usage for the caller's project."),
  ),
  v.metadata({ ref: 'UsageDailyClientAppUsage' }),
)

export type UsageDailyClientAppUsage = v.InferOutput<typeof UsageDailyClientAppUsageSchema>

export const UsageDailyProjectUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_id: v.pipe(
          v.nullable(v.string()),
          v.description('Unique identifier of the project.'),
        ),
        usage: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.object({
                  date: v.pipe(
                    v.string(),
                    v.description('The day of the usage entry, as an ISO 8601 date-time.'),
                  ),
                  usage: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Number of Posts used on this day.'),
                    ),
                  ),
                }),
                v.description("A single day's usage entry."),
              ),
            ),
          ),
          v.description('Daily usage entries for the project.'),
        ),
      }),
    ),
    v.description("Project-level daily Post usage for the caller's project."),
  ),
  v.metadata({ ref: 'UsageDailyProjectUsage' }),
)

export type UsageDailyProjectUsage = v.InferOutput<typeof UsageDailyProjectUsageSchema>

export const UsageSchema = v.pipe(
  v.partial(
    v.object({
      cap_reset_day: v.pipe(v.number(), v.integer()),
      daily_client_app_usage: UsageDailyClientAppUsageSchema,
      daily_project_usage: UsageDailyProjectUsageSchema,
      project_cap: v.string(),
      project_id: v.string(),
      project_usage: v.string(),
    }),
  ),
  v.metadata({ ref: 'Usage' }),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const GetUsageResponseSchema = v.pipe(
  v.partial(v.object({ data: UsageSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUsageResponse' }),
)

export type GetUsageResponse = v.InferOutput<typeof GetUsageResponseSchema>

export const GetUserBroadcastResponseDataBroadcastSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(
      v.pipe(v.boolean(), v.description('Whether a replay is available.')),
    ),
    broadcast_id: v.optional(v.pipe(v.string(), v.description('Broadcast id.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('End time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    height: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video height in pixels.')),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id; equal to `broadcast_id`.')),
    image_url: v.optional(v.pipe(v.string(), v.description('Thumbnail URL.'))),
    image_url_medium: v.optional(v.pipe(v.string(), v.description('Medium thumbnail URL.'))),
    image_url_small: v.optional(v.pipe(v.string(), v.description('Small thumbnail URL.'))),
    is_high_latency: v.optional(
      v.pipe(v.boolean(), v.description('Whether the broadcast is high latency.')),
    ),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    media_id: v.optional(v.pipe(v.string(), v.description('Numeric media id from `media_key`.'))),
    media_key: v.optional(v.pipe(v.string(), v.description("Media key of the broadcast's video."))),
    scheduled_end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled end time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    scheduled_start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    total_watched: v.optional(v.pipe(v.string(), v.description('Total viewers (decimal string).'))),
    total_watching: v.optional(
      v.pipe(v.string(), v.description('Current viewers (decimal string).')),
    ),
    tweet_id: v.optional(
      v.pipe(v.string(), v.description('Id of the Post announcing the broadcast.')),
    ),
    twitter_user_id: v.optional(v.pipe(v.string(), v.description("Owner's user id."))),
    updated_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Last update time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    width: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video width in pixels.')),
    ),
  }),
  v.metadata({ ref: 'GetUserBroadcastResponseDataBroadcast' }),
)

export type GetUserBroadcastResponseDataBroadcast = v.InferOutput<
  typeof GetUserBroadcastResponseDataBroadcastSchema
>

export const GetUserBroadcastResponseDataSchema = v.pipe(
  v.object({ broadcast: GetUserBroadcastResponseDataBroadcastSchema }),
  v.metadata({ ref: 'GetUserBroadcastResponseData' }),
)

export type GetUserBroadcastResponseData = v.InferOutput<typeof GetUserBroadcastResponseDataSchema>

export const GetUserBroadcastResponseSchema = v.pipe(
  v.partial(v.object({ data: GetUserBroadcastResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUserBroadcastResponse' }),
)

export type GetUserBroadcastResponse = v.InferOutput<typeof GetUserBroadcastResponseSchema>

export const GetUserSourceResponseDataSourceCreationOriginSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'GetUserSourceResponseDataSourceCreationOrigin' }),
)

export type GetUserSourceResponseDataSourceCreationOrigin = v.InferOutput<
  typeof GetUserSourceResponseDataSourceCreationOriginSchema
>

export const GetUserSourceResponseDataSourceVideoServiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'GetUserSourceResponseDataSourceVideoService' }),
)

export type GetUserSourceResponseDataSourceVideoService = v.InferOutput<
  typeof GetUserSourceResponseDataSourceVideoServiceSchema
>

export const GetUserSourceResponseDataSourceSchema = v.pipe(
  v.strictObject({
    creation_origin: v.optional(
      v.pipe(
        GetUserSourceResponseDataSourceCreationOriginSchema,
        v.description(
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
        ),
      ),
    ),
    creation_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Creation time, ms since Unix epoch.')),
    ),
    id: v.pipe(v.string(), v.description('Source id; also the RTMP stream key.')),
    is360: v.optional(v.pipe(v.boolean(), v.description('Whether the source streams 360° video.'))),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    owner_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
        ),
      ),
    ),
    rtmp_region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
        ),
      ),
    ),
    rtmp_stream_key: v.optional(v.pipe(v.string(), v.description('Stream key; equal to `id`.'))),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('RTMP ingest URL.'))),
    rtmps_url: v.optional(v.pipe(v.string(), v.description('RTMPS ingest URL (port 443).'))),
    video_service: v.optional(
      v.pipe(
        GetUserSourceResponseDataSourceVideoServiceSchema,
        v.description(
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'GetUserSourceResponseDataSource' }),
)

export type GetUserSourceResponseDataSource = v.InferOutput<
  typeof GetUserSourceResponseDataSourceSchema
>

export const GetUserSourceResponseDataSchema = v.pipe(
  v.object({ source: GetUserSourceResponseDataSourceSchema }),
  v.metadata({ ref: 'GetUserSourceResponseData' }),
)

export type GetUserSourceResponseData = v.InferOutput<typeof GetUserSourceResponseDataSchema>

export const GetUserSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: GetUserSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUserSourceResponse' }),
)

export type GetUserSourceResponse = v.InferOutput<typeof GetUserSourceResponseSchema>

export const GetUsersAffiliatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersAffiliatesResponse' }),
)

export type GetUsersAffiliatesResponse = v.InferOutput<typeof GetUsersAffiliatesResponseSchema>

export const GetUsersBlockingResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersBlockingResponse' }),
)

export type GetUsersBlockingResponse = v.InferOutput<typeof GetUsersBlockingResponseSchema>

export const GetUsersBookmarkFoldersResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier of the bookmark folder.')),
    name: v.pipe(v.string(), v.description('Display name of the bookmark folder.')),
  }),
  v.metadata({ ref: 'GetUsersBookmarkFoldersResponseData' }),
)

export type GetUsersBookmarkFoldersResponseData = v.InferOutput<
  typeof GetUsersBookmarkFoldersResponseDataSchema
>

export const GetUsersBookmarkFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetUsersBookmarkFoldersResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetUsersBookmarkFoldersResponse' }),
)

export type GetUsersBookmarkFoldersResponse = v.InferOutput<
  typeof GetUsersBookmarkFoldersResponseSchema
>

export const GetUsersBookmarksByFolderIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(v.object({ id: PostIdSchema })),
        v.description('The Posts in this bookmark folder, by ID.'),
      ),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetUsersBookmarksByFolderIdResponse' }),
)

export type GetUsersBookmarksByFolderIdResponse = v.InferOutput<
  typeof GetUsersBookmarksByFolderIdResponseSchema
>

export const GetUsersBookmarksResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersBookmarksResponse' }),
)

export type GetUsersBookmarksResponse = v.InferOutput<typeof GetUsersBookmarksResponseSchema>

export const GetUsersByIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UserSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetUsersByIdResponse' }),
)

export type GetUsersByIdResponse = v.InferOutput<typeof GetUsersByIdResponseSchema>

export const GetUsersByIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'GetUsersByIdsResponse' }),
)

export type GetUsersByIdsResponse = v.InferOutput<typeof GetUsersByIdsResponseSchema>

export const GetUsersByUsernameResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UserSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetUsersByUsernameResponse' }),
)

export type GetUsersByUsernameResponse = v.InferOutput<typeof GetUsersByUsernameResponseSchema>

export const GetUsersByUsernamesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'GetUsersByUsernamesResponse' }),
)

export type GetUsersByUsernamesResponse = v.InferOutput<typeof GetUsersByUsernamesResponseSchema>

export const GetUsersFollowedListsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersFollowedListsResponse' }),
)

export type GetUsersFollowedListsResponse = v.InferOutput<
  typeof GetUsersFollowedListsResponseSchema
>

export const GetUsersFollowersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersFollowersResponse' }),
)

export type GetUsersFollowersResponse = v.InferOutput<typeof GetUsersFollowersResponseSchema>

export const GetUsersFollowingResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersFollowingResponse' }),
)

export type GetUsersFollowingResponse = v.InferOutput<typeof GetUsersFollowingResponseSchema>

export const GetUsersLikedPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersLikedPostsResponse' }),
)

export type GetUsersLikedPostsResponse = v.InferOutput<typeof GetUsersLikedPostsResponseSchema>

export const GetUsersListMembershipsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersListMembershipsResponse' }),
)

export type GetUsersListMembershipsResponse = v.InferOutput<
  typeof GetUsersListMembershipsResponseSchema
>

export const GetUsersMeFollowersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersMeFollowersResponse' }),
)

export type GetUsersMeFollowersResponse = v.InferOutput<typeof GetUsersMeFollowersResponseSchema>

export const GetUsersMeFollowingResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersMeFollowingResponse' }),
)

export type GetUsersMeFollowingResponse = v.InferOutput<typeof GetUsersMeFollowingResponseSchema>

export const GetUsersMeResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UserSchema, errors: v.array(ProblemSchema), includes: ExpansionsSchema }),
  ),
  v.metadata({ ref: 'GetUsersMeResponse' }),
)

export type GetUsersMeResponse = v.InferOutput<typeof GetUsersMeResponseSchema>

export const GetUsersMentionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          newest_id: v.pipe(v.string(), v.description('Most recent ID in the data array.')),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          oldest_id: v.pipe(v.string(), v.description('Oldest ID in the data array.')),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersMentionsResponse' }),
)

export type GetUsersMentionsResponse = v.InferOutput<typeof GetUsersMentionsResponseSchema>

export const GetUsersMutingResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersMutingResponse' }),
)

export type GetUsersMutingResponse = v.InferOutput<typeof GetUsersMutingResponseSchema>

export const GetUsersOwnedListsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersOwnedListsResponse' }),
)

export type GetUsersOwnedListsResponse = v.InferOutput<typeof GetUsersOwnedListsResponseSchema>

export const GetUsersPinnedListsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersPinnedListsResponse' }),
)

export type GetUsersPinnedListsResponse = v.InferOutput<typeof GetUsersPinnedListsResponseSchema>

export const GetUsersPostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          newest_id: v.pipe(v.string(), v.description('Most recent ID in the data array.')),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          oldest_id: v.pipe(v.string(), v.description('Oldest ID in the data array.')),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersPostsResponse' }),
)

export type GetUsersPostsResponse = v.InferOutput<typeof GetUsersPostsResponseSchema>

export const PublicKeySchema = v.pipe(
  v.partial(
    v.object({
      identity_public_key_signature: v.string(),
      juicebox_config: v.object({}),
      public_key: v.string(),
      public_key_version: v.string(),
      signing_public_key: v.string(),
      user_id: v.pipe(
        v.string(),
        v.description(
          'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PublicKey' }),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const GetUsersPublicKeyResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(PublicKeySchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUsersPublicKeyResponse' }),
)

export type GetUsersPublicKeyResponse = v.InferOutput<typeof GetUsersPublicKeyResponseSchema>

export const GetUsersPublicKeysResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(PublicKeySchema), errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'GetUsersPublicKeysResponse' }),
)

export type GetUsersPublicKeysResponse = v.InferOutput<typeof GetUsersPublicKeysResponseSchema>

export const GetUsersRepostsOfMeResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersRepostsOfMeResponse' }),
)

export type GetUsersRepostsOfMeResponse = v.InferOutput<typeof GetUsersRepostsOfMeResponseSchema>

export const GetUsersTimelineResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          newest_id: v.pipe(v.string(), v.description('Most recent ID in the data array.')),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          oldest_id: v.pipe(v.string(), v.description('Oldest ID in the data array.')),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetUsersTimelineResponse' }),
)

export type GetUsersTimelineResponse = v.InferOutput<typeof GetUsersTimelineResponseSchema>

export const WebhookConfigSchema = v.pipe(
  v.partial(
    v.object({ created_at: v.string(), id: v.string(), url: v.string(), valid: v.boolean() }),
  ),
  v.metadata({ ref: 'WebhookConfig' }),
)

export type WebhookConfig = v.InferOutput<typeof WebhookConfigSchema>

export const GetWebhooksResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(WebhookConfigSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'GetWebhooksResponse' }),
)

export type GetWebhooksResponse = v.InferOutput<typeof GetWebhooksResponseSchema>

export const GetWebhooksStreamLinksResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      application_id: v.pipe(v.string(), v.description('The application ID')),
      business_user_id: v.pipe(v.string(), v.description('The user ID')),
      created_at: v.pipe(
        v.string(),
        v.description('The datetime the webhook was linked to the stream'),
      ),
      fields: v.pipe(v.array(v.string()), v.description('Requested fields to be rendered')),
      instance_id: v.pipe(
        v.string(),
        v.description('The stream ID associated with the FilteredStream instance'),
      ),
      webhook_id: v.pipe(v.string(), v.description('The unique identifier for the webhook')),
    }),
  ),
  v.metadata({ ref: 'GetWebhooksStreamLinksResponseData' }),
)

export type GetWebhooksStreamLinksResponseData = v.InferOutput<
  typeof GetWebhooksStreamLinksResponseDataSchema
>

export const GetWebhooksStreamLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(GetWebhooksStreamLinksResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'GetWebhooksStreamLinksResponse' }),
)

export type GetWebhooksStreamLinksResponse = v.InferOutput<
  typeof GetWebhooksStreamLinksResponseSchema
>

export const GoLiveScheduledBroadcastResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.pipe(v.boolean(), v.description('Whether replay is enabled.')),
      broadcast_id: v.pipe(
        v.string(),
        v.description('Alphanumeric broadcast id (path `:id` for get/update/delete/live).'),
      ),
      chat_option: v.pipe(
        v.string(),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional description.')),
      locale: v.pipe(v.string(), v.description('Optional locale.')),
      manual_publish: v.pipe(
        v.boolean(),
        v.description(
          'When true, coordinator will not auto-publish; call POST .../live when ready.',
        ),
      ),
      recurring_schedule_id: v.pipe(
        v.string(),
        v.description('Deprecated: always null for new schedules.'),
      ),
      scheduled_broadcast_id: v.pipe(
        v.string(),
        v.description('Numeric scheduler id. Required in the update request body.'),
      ),
      scheduled_end_ms: v.pipe(
        v.string(),
        v.description('Scheduled end, milliseconds since Unix epoch (decimal string).'),
      ),
      scheduled_start_ms: v.pipe(
        v.string(),
        v.description('Scheduled start, milliseconds since Unix epoch (decimal string).'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
        ),
      ),
      telecast_id: v.pipe(v.string(), v.description('Deprecated: always null for new schedules.')),
      thumbnail_media_id: v.pipe(v.string(), v.description('Optional pre-live slate media id.')),
      title: v.pipe(v.string(), v.description('Broadcast title / status text.')),
    }),
  ),
  v.metadata({ ref: 'GoLiveScheduledBroadcastResponseData' }),
)

export type GoLiveScheduledBroadcastResponseData = v.InferOutput<
  typeof GoLiveScheduledBroadcastResponseDataSchema
>

export const GoLiveScheduledBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: GoLiveScheduledBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'GoLiveScheduledBroadcastResponse' }),
)

export type GoLiveScheduledBroadcastResponse = v.InferOutput<
  typeof GoLiveScheduledBroadcastResponseSchema
>

export const HidePostsReplyRequestSchema = v.pipe(
  v.strictObject({
    hidden: v.pipe(v.boolean(), v.description('Whether the reply should be hidden.')),
  }),
  v.metadata({ ref: 'HidePostsReplyRequest' }),
)

export type HidePostsReplyRequest = v.InferOutput<typeof HidePostsReplyRequestSchema>

export const HidePostsReplyResponseDataSchema = v.pipe(
  v.partial(
    v.object({ hidden: v.pipe(v.boolean(), v.description('Whether the reply is hidden.')) }),
  ),
  v.metadata({ ref: 'HidePostsReplyResponseData' }),
)

export type HidePostsReplyResponseData = v.InferOutput<typeof HidePostsReplyResponseDataSchema>

export const HidePostsReplyResponseSchema = v.pipe(
  v.partial(v.object({ data: HidePostsReplyResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'HidePostsReplyResponse' }),
)

export type HidePostsReplyResponse = v.InferOutput<typeof HidePostsReplyResponseSchema>

export const InitializeChatGroupResponseDataSchema = v.pipe(
  v.object({
    conversation_id: v.pipe(v.string(), v.description('Unique ID for the new group conversation.')),
  }),
  v.metadata({ ref: 'InitializeChatGroupResponseData' }),
)

export type InitializeChatGroupResponseData = v.InferOutput<
  typeof InitializeChatGroupResponseDataSchema
>

export const InitializeChatGroupResponseSchema = v.pipe(
  v.partial(
    v.object({ data: InitializeChatGroupResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'InitializeChatGroupResponse' }),
)

export type InitializeChatGroupResponse = v.InferOutput<typeof InitializeChatGroupResponseSchema>

export const InitializeMediaUploadRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      additional_owners: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))),
        v.description('User ids granted access to the uploaded media.'),
      ),
      media_category: v.pipe(
        v.picklist([
          'amplify_video',
          'tweet_gif',
          'tweet_image',
          'tweet_video',
          'dm_gif',
          'dm_image',
          'dm_video',
          'subtitles',
        ]),
        v.description('The media category of the upload.'),
      ),
      media_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of media.'),
      ),
      shared: v.pipe(v.boolean(), v.description('Whether this media is shared or not.')),
      total_bytes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(17179869184)),
        v.description('The total size of the media upload in bytes.'),
      ),
    }),
  ),
  v.metadata({ ref: 'InitializeMediaUploadRequest' }),
)

export type InitializeMediaUploadRequest = v.InferOutput<typeof InitializeMediaUploadRequestSchema>

export const InitializeMediaUploadResponseDataSchema = v.pipe(
  v.object({
    expires_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds until the upload session expires.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier of the upload session.')),
    media_key: v.optional(
      v.pipe(v.string(), v.description('The media key for the uploaded media.')),
    ),
  }),
  v.metadata({ ref: 'InitializeMediaUploadResponseData' }),
)

export type InitializeMediaUploadResponseData = v.InferOutput<
  typeof InitializeMediaUploadResponseDataSchema
>

export const InitializeMediaUploadResponseSchema = v.pipe(
  v.partial(
    v.object({ data: InitializeMediaUploadResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'InitializeMediaUploadResponse' }),
)

export type InitializeMediaUploadResponse = v.InferOutput<
  typeof InitializeMediaUploadResponseSchema
>

export const JoinCallMediaAudioSchema = v.pipe(
  v.partial(
    v.strictObject({
      encoding: v.pipe(
        v.literal('pcm16'),
        v.description('Audio encoding on the media WebSocket (PCM16 little-endian mono).'),
      ),
      sample_rate: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('8000, 16000, 24000 (default) or 48000.'),
      ),
    }),
  ),
  v.metadata({ ref: 'JoinCallMediaAudio' }),
)

export type JoinCallMediaAudio = v.InferOutput<typeof JoinCallMediaAudioSchema>

export const JoinCallMediaSchema = v.pipe(
  v.partial(
    v.strictObject({
      audio: v.pipe(
        JoinCallMediaAudioSchema,
        v.description('The audio format your agent sends and receives.'),
      ),
      type: v.pipe(
        v.literal('websocket'),
        v.description('websocket (default): your agent over the media WebSocket.'),
      ),
    }),
  ),
  v.metadata({ ref: 'JoinCallMedia' }),
)

export type JoinCallMedia = v.InferOutput<typeof JoinCallMediaSchema>

export const JoinCallRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      media: v.pipe(JoinCallMediaSchema, v.description('The media session to start.')),
    }),
  ),
  v.metadata({ ref: 'JoinCallRequest' }),
)

export type JoinCallRequest = v.InferOutput<typeof JoinCallRequestSchema>

export const JoinCallResponseDataCallSchema = v.pipe(
  v.strictObject({
    conversation_id: v.optional(
      v.pipe(v.string(), v.description('XChat conversation the call belongs to, if any.')),
    ),
    created_at: v.optional(v.pipe(v.string(), v.description('Creation time (RFC 3339).'))),
    host_id: v.optional(v.pipe(v.string(), v.description("X user id of the call's host."))),
    id: v.pipe(v.string(), v.description('Unique identifier of the call; also its join secret.')),
    join_policy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
        ),
      ),
    ),
    join_url: v.optional(
      v.pipe(v.string(), v.description('Link people open to join the call on X.')),
    ),
    participant_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('People in the call right now.')),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title of the call.'))),
    viewer_may_join: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the authenticated user may join without asking the host.'),
      ),
    ),
  }),
  v.metadata({ ref: 'JoinCallResponseDataCall' }),
)

export type JoinCallResponseDataCall = v.InferOutput<typeof JoinCallResponseDataCallSchema>

export const JoinCallResponseDataSchema = v.pipe(
  v.strictObject({
    admission: v.optional(
      v.pipe(
        v.string(),
        v.description('immediate, or requires_approval when the host must admit the session.'),
      ),
    ),
    call: v.optional(v.pipe(JoinCallResponseDataCallSchema, v.description('The call.'))),
    expires_at: v.optional(
      v.pipe(v.string(), v.description('When media_token expires (RFC 3339).')),
    ),
    media_token: v.optional(
      v.pipe(v.string(), v.description('Bearer token for media_url; single use, short-lived.')),
    ),
    media_type: v.optional(v.pipe(v.string(), v.description('websocket.'))),
    media_url: v.optional(v.pipe(v.string(), v.description('Where to open the media WebSocket.'))),
    session_id: v.pipe(v.string(), v.description('Media session id.')),
  }),
  v.metadata({ ref: 'JoinCallResponseData' }),
)

export type JoinCallResponseData = v.InferOutput<typeof JoinCallResponseDataSchema>

export const JoinCallResponseSchema = v.pipe(
  v.partial(v.object({ data: JoinCallResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'JoinCallResponse' }),
)

export type JoinCallResponse = v.InferOutput<typeof JoinCallResponseSchema>

export const LeaveCallResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({ left: v.pipe(v.boolean(), v.description('Whether the user left the call.')) }),
  ),
  v.metadata({ ref: 'LeaveCallResponseData' }),
)

export type LeaveCallResponseData = v.InferOutput<typeof LeaveCallResponseDataSchema>

export const LeaveCallResponseSchema = v.pipe(
  v.partial(v.object({ data: LeaveCallResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'LeaveCallResponse' }),
)

export type LeaveCallResponse = v.InferOutput<typeof LeaveCallResponseSchema>

export const UnlikeComplianceSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    favorite: v.object({ id: PostIdSchema, user_id: UserIdSchema }),
  }),
  v.metadata({ ref: 'UnlikeComplianceSchema' }),
)

export type UnlikeComplianceSchema = v.InferOutput<typeof UnlikeComplianceSchemaSchema>

export const LikeComplianceSchemaSchema = v.pipe(
  v.object({ delete: UnlikeComplianceSchemaSchema }),
  v.metadata({ ref: 'LikeComplianceSchema' }),
)

export type LikeComplianceSchema = v.InferOutput<typeof LikeComplianceSchemaSchema>

export const LikePostRequestSchema = v.pipe(
  v.strictObject({ tweet_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'LikePostRequest' }),
)

export type LikePostRequest = v.InferOutput<typeof LikePostRequestSchema>

export const LikePostResponseDataSchema = v.pipe(
  v.object({ liked: v.pipe(v.boolean(), v.description('Whether the User likes the Post.')) }),
  v.metadata({ ref: 'LikePostResponseData' }),
)

export type LikePostResponseData = v.InferOutput<typeof LikePostResponseDataSchema>

export const LikePostResponseSchema = v.pipe(
  v.partial(v.object({ data: LikePostResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'LikePostResponse' }),
)

export type LikePostResponse = v.InferOutput<typeof LikePostResponseSchema>

export const ListBroadcastsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(BroadcastSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ListBroadcastsResponse' }),
)

export type ListBroadcastsResponse = v.InferOutput<typeof ListBroadcastsResponseSchema>

export const ListIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a List'),
    v.metadata({ examples: ['1146654567674912769'] }),
  ),
  v.metadata({ ref: 'ListId' }),
)

export type ListId = v.InferOutput<typeof ListIdSchema>

export const ListLiveCategoriesResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Display name, e.g. `Gaming`. Can change.')),
  }),
  v.metadata({ ref: 'ListLiveCategoriesResponseData' }),
)

export type ListLiveCategoriesResponseData = v.InferOutput<
  typeof ListLiveCategoriesResponseDataSchema
>

export const ListLiveCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListLiveCategoriesResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ListLiveCategoriesResponse' }),
)

export type ListLiveCategoriesResponse = v.InferOutput<typeof ListLiveCategoriesResponseSchema>

export const ListScheduledBroadcastsResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.pipe(v.boolean(), v.description('Whether replay is enabled.')),
      broadcast_id: v.pipe(
        v.string(),
        v.description('Alphanumeric broadcast id (path `:id` for get/update/delete/live).'),
      ),
      chat_option: v.pipe(
        v.string(),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional description.')),
      locale: v.pipe(v.string(), v.description('Optional locale.')),
      manual_publish: v.pipe(
        v.boolean(),
        v.description(
          'When true, coordinator will not auto-publish; call POST .../live when ready.',
        ),
      ),
      recurring_schedule_id: v.pipe(
        v.string(),
        v.description('Deprecated: always null for new schedules.'),
      ),
      scheduled_broadcast_id: v.pipe(
        v.string(),
        v.description('Numeric scheduler id. Required in the update request body.'),
      ),
      scheduled_end_ms: v.pipe(
        v.string(),
        v.description('Scheduled end, milliseconds since Unix epoch (decimal string).'),
      ),
      scheduled_start_ms: v.pipe(
        v.string(),
        v.description('Scheduled start, milliseconds since Unix epoch (decimal string).'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
        ),
      ),
      telecast_id: v.pipe(v.string(), v.description('Deprecated: always null for new schedules.')),
      thumbnail_media_id: v.pipe(v.string(), v.description('Optional pre-live slate media id.')),
      title: v.pipe(v.string(), v.description('Broadcast title / status text.')),
    }),
  ),
  v.metadata({ ref: 'ListScheduledBroadcastsResponseData' }),
)

export type ListScheduledBroadcastsResponseData = v.InferOutput<
  typeof ListScheduledBroadcastsResponseDataSchema
>

export const ListScheduledBroadcastsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListScheduledBroadcastsResponseDataSchema),
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'ListScheduledBroadcastsResponse' }),
)

export type ListScheduledBroadcastsResponse = v.InferOutput<
  typeof ListScheduledBroadcastsResponseSchema
>

export const ListScheduledCallsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ScheduledCallSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ListScheduledCallsResponse' }),
)

export type ListScheduledCallsResponse = v.InferOutput<typeof ListScheduledCallsResponseSchema>

export const ListSourcesResponseDataSchema = v.pipe(
  v.object({
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
      ),
    ),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
        ),
      ),
    ),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('Ingest URL.'))),
    rtmps_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ListSourcesResponseData' }),
)

export type ListSourcesResponseData = v.InferOutput<typeof ListSourcesResponseDataSchema>

export const ListSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ListSourcesResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ListSourcesResponse' }),
)

export type ListSourcesResponse = v.InferOutput<typeof ListSourcesResponseSchema>

export const ListUserBroadcastsResponseDataBroadcastsSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(
      v.pipe(v.boolean(), v.description('Whether a replay is available.')),
    ),
    broadcast_id: v.optional(v.pipe(v.string(), v.description('Broadcast id.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('End time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    height: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video height in pixels.')),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id; equal to `broadcast_id`.')),
    image_url: v.optional(v.pipe(v.string(), v.description('Thumbnail URL.'))),
    image_url_medium: v.optional(v.pipe(v.string(), v.description('Medium thumbnail URL.'))),
    image_url_small: v.optional(v.pipe(v.string(), v.description('Small thumbnail URL.'))),
    is_high_latency: v.optional(
      v.pipe(v.boolean(), v.description('Whether the broadcast is high latency.')),
    ),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    media_id: v.optional(v.pipe(v.string(), v.description('Numeric media id from `media_key`.'))),
    media_key: v.optional(v.pipe(v.string(), v.description("Media key of the broadcast's video."))),
    scheduled_end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled end time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    scheduled_start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    total_watched: v.optional(v.pipe(v.string(), v.description('Total viewers (decimal string).'))),
    total_watching: v.optional(
      v.pipe(v.string(), v.description('Current viewers (decimal string).')),
    ),
    tweet_id: v.optional(
      v.pipe(v.string(), v.description('Id of the Post announcing the broadcast.')),
    ),
    twitter_user_id: v.optional(v.pipe(v.string(), v.description("Owner's user id."))),
    updated_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Last update time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    width: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video width in pixels.')),
    ),
  }),
  v.metadata({ ref: 'ListUserBroadcastsResponseDataBroadcasts' }),
)

export type ListUserBroadcastsResponseDataBroadcasts = v.InferOutput<
  typeof ListUserBroadcastsResponseDataBroadcastsSchema
>

export const ListUserBroadcastsResponseDataNextTokenSchema = v.pipe(
  v.strictObject({
    offset: v.pipe(v.string(), v.description('Pass as `pagination_token` to read the next page.')),
  }),
  v.metadata({ ref: 'ListUserBroadcastsResponseDataNextToken' }),
)

export type ListUserBroadcastsResponseDataNextToken = v.InferOutput<
  typeof ListUserBroadcastsResponseDataNextTokenSchema
>

export const ListUserBroadcastsResponseDataSchema = v.pipe(
  v.object({
    broadcasts: v.array(ListUserBroadcastsResponseDataBroadcastsSchema),
    next_token: v.optional(ListUserBroadcastsResponseDataNextTokenSchema),
  }),
  v.metadata({ ref: 'ListUserBroadcastsResponseData' }),
)

export type ListUserBroadcastsResponseData = v.InferOutput<
  typeof ListUserBroadcastsResponseDataSchema
>

export const ListUserBroadcastsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: ListUserBroadcastsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'ListUserBroadcastsResponse' }),
)

export type ListUserBroadcastsResponse = v.InferOutput<typeof ListUserBroadcastsResponseSchema>

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'ListUserSourcesResponseDataSourcesCreationOrigin' }),
)

export type ListUserSourcesResponseDataSourcesCreationOrigin = v.InferOutput<
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema
>

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'ListUserSourcesResponseDataSourcesVideoService' }),
)

export type ListUserSourcesResponseDataSourcesVideoService = v.InferOutput<
  typeof ListUserSourcesResponseDataSourcesVideoServiceSchema
>

export const ListUserSourcesResponseDataSourcesSchema = v.pipe(
  v.strictObject({
    creation_origin: v.optional(
      v.pipe(
        ListUserSourcesResponseDataSourcesCreationOriginSchema,
        v.description(
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
        ),
      ),
    ),
    creation_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Creation time, ms since Unix epoch.')),
    ),
    id: v.pipe(v.string(), v.description('Source id; also the RTMP stream key.')),
    is360: v.optional(v.pipe(v.boolean(), v.description('Whether the source streams 360° video.'))),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    owner_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
        ),
      ),
    ),
    rtmp_region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
        ),
      ),
    ),
    rtmp_stream_key: v.optional(v.pipe(v.string(), v.description('Stream key; equal to `id`.'))),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('RTMP ingest URL.'))),
    rtmps_url: v.optional(v.pipe(v.string(), v.description('RTMPS ingest URL (port 443).'))),
    video_service: v.optional(
      v.pipe(
        ListUserSourcesResponseDataSourcesVideoServiceSchema,
        v.description(
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ListUserSourcesResponseDataSources' }),
)

export type ListUserSourcesResponseDataSources = v.InferOutput<
  typeof ListUserSourcesResponseDataSourcesSchema
>

export const ListUserSourcesResponseDataSchema = v.pipe(
  v.object({ sources: v.array(ListUserSourcesResponseDataSourcesSchema) }),
  v.metadata({ ref: 'ListUserSourcesResponseData' }),
)

export type ListUserSourcesResponseData = v.InferOutput<typeof ListUserSourcesResponseDataSchema>

export const ListUserSourcesResponseSchema = v.pipe(
  v.partial(v.object({ data: ListUserSourcesResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'ListUserSourcesResponse' }),
)

export type ListUserSourcesResponse = v.InferOutput<typeof ListUserSourcesResponseSchema>

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'MarkChatConversationReadActionSignaturesMessageEventSignature' }),
)

export type MarkChatConversationReadActionSignaturesMessageEventSignature = v.InferOutput<
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureSchema
>

export const MarkChatConversationReadActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      MarkChatConversationReadActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'MarkChatConversationReadActionSignatures' }),
)

export type MarkChatConversationReadActionSignatures = v.InferOutput<
  typeof MarkChatConversationReadActionSignaturesSchema
>

export const MarkChatConversationReadRequestSchema = v.pipe(
  v.partial(
    v.object({
      action_signatures: v.pipe(
        v.array(MarkChatConversationReadActionSignaturesSchema),
        v.description(
          'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MarkChatConversationReadRequest' }),
)

export type MarkChatConversationReadRequest = v.InferOutput<
  typeof MarkChatConversationReadRequestSchema
>

export const MarkChatConversationReadResponseDataSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the conversation was marked read.')),
  }),
  v.metadata({ ref: 'MarkChatConversationReadResponseData' }),
)

export type MarkChatConversationReadResponseData = v.InferOutput<
  typeof MarkChatConversationReadResponseDataSchema
>

export const MarkChatConversationReadResponseSchema = v.pipe(
  v.partial(
    v.object({ data: MarkChatConversationReadResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'MarkChatConversationReadResponse' }),
)

export type MarkChatConversationReadResponse = v.InferOutput<
  typeof MarkChatConversationReadResponseSchema
>

export const MarkChatConversationUnreadResponseDataSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the conversation was marked unread.')),
  }),
  v.metadata({ ref: 'MarkChatConversationUnreadResponseData' }),
)

export type MarkChatConversationUnreadResponseData = v.InferOutput<
  typeof MarkChatConversationUnreadResponseDataSchema
>

export const MarkChatConversationUnreadResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: MarkChatConversationUnreadResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'MarkChatConversationUnreadResponse' }),
)

export type MarkChatConversationUnreadResponse = v.InferOutput<
  typeof MarkChatConversationUnreadResponseSchema
>

export const MediaIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a Media'),
  ),
  v.metadata({ ref: 'MediaId' }),
)

export type MediaId = v.InferOutput<typeof MediaIdSchema>

export const MediaUploadRequestSchema = v.pipe(
  v.strictObject({
    additional_owners: v.optional(
      v.pipe(v.string(), v.description('Comma-separated list of user IDs who can use this media.')),
    ),
    media: v.pipe(
      v.union([v.file(), v.string()]),
      v.description(
        'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      ),
    ),
    media_category: v.pipe(
      v.picklist([
        'tweet_image',
        'tweet_video',
        'tweet_gif',
        'dm_image',
        'dm_video',
        'dm_gif',
        'subtitles',
      ]),
      v.description('The category of the media being uploaded.'),
    ),
  }),
  v.metadata({ ref: 'MediaUploadRequest' }),
)

export type MediaUploadRequest = v.InferOutput<typeof MediaUploadRequestSchema>

export const MediaUploadResponseDataImageSchema = v.pipe(
  v.partial(
    v.strictObject({
      h: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height in pixels.')),
      image_type: v.pipe(v.string(), v.description('MIME type of the uploaded image.')),
      w: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width in pixels.')),
    }),
  ),
  v.metadata({ ref: 'MediaUploadResponseDataImage' }),
)

export type MediaUploadResponseDataImage = v.InferOutput<typeof MediaUploadResponseDataImageSchema>

export const MediaUploadResponseDataProcessingInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      check_after_secs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds to wait before polling status again.'),
      ),
      progress_percent: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Processing completion percentage.'),
      ),
      state: v.pipe(
        v.string(),
        v.description('Processing state (pending, in_progress, failed, succeeded).'),
      ),
    }),
  ),
  v.metadata({ ref: 'MediaUploadResponseDataProcessingInfo' }),
)

export type MediaUploadResponseDataProcessingInfo = v.InferOutput<
  typeof MediaUploadResponseDataProcessingInfoSchema
>

export const MediaUploadResponseDataVideoSchema = v.pipe(
  v.partial(
    v.strictObject({
      video_type: v.pipe(v.string(), v.description('MIME type of the processed video.')),
    }),
  ),
  v.metadata({ ref: 'MediaUploadResponseDataVideo' }),
)

export type MediaUploadResponseDataVideo = v.InferOutput<typeof MediaUploadResponseDataVideoSchema>

export const MediaUploadResponseDataSchema = v.pipe(
  v.object({
    expires_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Seconds until the upload session expires.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier of the media.')),
    image: v.optional(MediaUploadResponseDataImageSchema),
    media_key: v.optional(
      v.pipe(v.string(), v.description('The media key for the uploaded media.')),
    ),
    processing_info: v.optional(MediaUploadResponseDataProcessingInfoSchema),
    size: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Total size of the media in bytes.')),
    ),
    video: v.optional(MediaUploadResponseDataVideoSchema),
  }),
  v.metadata({ ref: 'MediaUploadResponseData' }),
)

export type MediaUploadResponseData = v.InferOutput<typeof MediaUploadResponseDataSchema>

export const MediaUploadResponseSchema = v.pipe(
  v.partial(v.object({ data: MediaUploadResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'MediaUploadResponse' }),
)

export type MediaUploadResponse = v.InferOutput<typeof MediaUploadResponseSchema>

export const MuteBroadcastChatUserRequestSchema = v.pipe(
  v.strictObject({
    end_at_ms: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
        v.description(
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
        ),
      ),
    ),
    message_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
        v.description('A chat message to remove while muting the user.'),
      ),
    ),
    user_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
      v.description('The user to mute.'),
    ),
  }),
  v.metadata({ ref: 'MuteBroadcastChatUserRequest' }),
)

export type MuteBroadcastChatUserRequest = v.InferOutput<typeof MuteBroadcastChatUserRequestSchema>

export const MuteBroadcastChatUserResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(v.boolean(), v.description('Whether the user is muted in this broadcast chat.')),
  }),
  v.metadata({ ref: 'MuteBroadcastChatUserResponseData' }),
)

export type MuteBroadcastChatUserResponseData = v.InferOutput<
  typeof MuteBroadcastChatUserResponseDataSchema
>

export const MuteBroadcastChatUserResponseSchema = v.pipe(
  v.partial(
    v.object({ data: MuteBroadcastChatUserResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'MuteBroadcastChatUserResponse' }),
)

export type MuteBroadcastChatUserResponse = v.InferOutput<
  typeof MuteBroadcastChatUserResponseSchema
>

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'MuteChatConversationActionSignaturesMessageEventSignature' }),
)

export type MuteChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof MuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const MuteChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      MuteChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'MuteChatConversationActionSignatures' }),
)

export type MuteChatConversationActionSignatures = v.InferOutput<
  typeof MuteChatConversationActionSignaturesSchema
>

export const MuteChatConversationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(MuteChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'MuteChatConversationRequest' }),
)

export type MuteChatConversationRequest = v.InferOutput<typeof MuteChatConversationRequestSchema>

export const MuteChatConversationResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(
      v.boolean(),
      v.description('Whether the conversation is muted for the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'MuteChatConversationResponseData' }),
)

export type MuteChatConversationResponseData = v.InferOutput<
  typeof MuteChatConversationResponseDataSchema
>

export const MuteChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: MuteChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'MuteChatConversationResponse' }),
)

export type MuteChatConversationResponse = v.InferOutput<typeof MuteChatConversationResponseSchema>

export const MuteChatUserRequestSchema = v.pipe(
  v.strictObject({
    broadcast_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,24}$/)),
        v.description(
          "A broadcast whose host's chats the user is muted in. Required with `message_id`.",
        ),
      ),
    ),
    end_at_ms: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
        v.description(
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
        ),
      ),
    ),
    message_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
        v.description('A chat message in `broadcast_id` to remove while muting the user.'),
      ),
    ),
    user_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,18}$/)),
      v.description('The user to mute.'),
    ),
  }),
  v.metadata({ ref: 'MuteChatUserRequest' }),
)

export type MuteChatUserRequest = v.InferOutput<typeof MuteChatUserRequestSchema>

export const MuteChatUserResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(v.boolean(), v.description('Whether the user is muted in this broadcast chat.')),
  }),
  v.metadata({ ref: 'MuteChatUserResponseData' }),
)

export type MuteChatUserResponseData = v.InferOutput<typeof MuteChatUserResponseDataSchema>

export const MuteChatUserResponseSchema = v.pipe(
  v.partial(v.object({ data: MuteChatUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'MuteChatUserResponse' }),
)

export type MuteChatUserResponse = v.InferOutput<typeof MuteChatUserResponseSchema>

export const MuteUserRequestSchema = v.pipe(
  v.strictObject({ target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'MuteUserRequest' }),
)

export type MuteUserRequest = v.InferOutput<typeof MuteUserRequestSchema>

export const MuteUserResponseDataSchema = v.pipe(
  v.object({
    muting: v.pipe(
      v.boolean(),
      v.description('Whether the source User is muting the target User.'),
    ),
  }),
  v.metadata({ ref: 'MuteUserResponseData' }),
)

export type MuteUserResponseData = v.InferOutput<typeof MuteUserResponseDataSchema>

export const MuteUserResponseSchema = v.pipe(
  v.partial(v.object({ data: MuteUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'MuteUserResponse' }),
)

export type MuteUserResponse = v.InferOutput<typeof MuteUserResponseSchema>

export const NoteInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classification: v.pipe(
          v.nullable(v.string()),
          v.description('How the noted Post was classified (snake_case).'),
        ),
        misleading_tags: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Reasons the noted Post may be misleading (snake_case).'),
        ),
        post_id: v.pipe(
          v.nullable(v.string()),
          v.description('Unique identifier of the Post this note is about.'),
        ),
        rating_status: v.pipe(
          v.nullable(v.string()),
          v.description('Current rating status of the note.'),
        ),
        text: v.pipe(v.nullable(v.string()), v.description('The text of the Community Note.')),
        trustworthy_sources: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the note cites trustworthy sources.'),
        ),
      }),
    ),
    v.description("Details about the Community Note's content, classification and source."),
  ),
  v.metadata({ ref: 'NoteInfo' }),
)

export type NoteInfo = v.InferOutput<typeof NoteInfoSchema>

export const NoteScoringStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        has_access: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the caller has access to the scoring details.'),
        ),
        rating_counts_per_model: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    model_name: v.pipe(
                      v.nullable(v.string()),
                      v.description('Name of the scoring model.'),
                    ),
                    value: v.pipe(
                      v.nullable(
                        v.partial(
                          v.object({
                            negative_factor_bucket_counts: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    helpful_count: v.nullable(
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
                                    ),
                                    helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    not_helpful_count: v.nullable(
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
                                    ),
                                    not_helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    somewhat_helpful_count: v.nullable(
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
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Helpfulness counts for one rating factor bucket.'),
                            ),
                            neutral_factor_bucket_counts: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    helpful_count: v.nullable(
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
                                    ),
                                    helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    not_helpful_count: v.nullable(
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
                                    ),
                                    not_helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    somewhat_helpful_count: v.nullable(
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
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Helpfulness counts for one rating factor bucket.'),
                            ),
                            positive_factor_bucket_counts: v.pipe(
                              v.nullable(
                                v.partial(
                                  v.object({
                                    helpful_count: v.nullable(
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
                                    ),
                                    helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    not_helpful_count: v.nullable(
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
                                    ),
                                    not_helpful_tag_counts: v.nullable(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              tag_count: v.nullable(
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
                                              ),
                                              tag_name: v.nullable(v.string()),
                                            }),
                                          ),
                                          v.description('A tag and its count.'),
                                        ),
                                      ),
                                    ),
                                    somewhat_helpful_count: v.nullable(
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
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Helpfulness counts for one rating factor bucket.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Per-factor bucket counts for a scoring model.'),
                    ),
                  }),
                ),
                v.description('Rating counts for one scoring model.'),
              ),
            ),
          ),
          v.description('Rating counts broken down per scoring model.'),
        ),
      }),
    ),
    v.description('Per-model scoring breakdown for the Community Note.'),
  ),
  v.metadata({ ref: 'NoteScoringStatus' }),
)

export type NoteScoringStatus = v.InferOutput<typeof NoteScoringStatusSchema>

export const NoteTestResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluation_outcome: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.object({
                  evaluator_score_bucket: v.pipe(
                    v.string(),
                    v.description('The score bucket the evaluator assigned.'),
                  ),
                  evaluator_type: v.pipe(
                    v.string(),
                    v.description('The type of evaluator that produced this outcome.'),
                  ),
                }),
                v.description("A single evaluator's outcome for a Community Note."),
              ),
            ),
          ),
          v.description('Per-evaluator outcomes for the note.'),
        ),
      }),
    ),
    v.description('AI evaluation results for the Community Note (returned in test mode).'),
  ),
  v.metadata({ ref: 'NoteTestResult' }),
)

export type NoteTestResult = v.InferOutput<typeof NoteTestResultSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      info: NoteInfoSchema,
      scoring_status: NoteScoringStatusSchema,
      status: v.string(),
      test_result: NoteTestResultSchema,
    }),
  ),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const NoteIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a Note'),
  ),
  v.metadata({ ref: 'NoteId' }),
)

export type NoteId = v.InferOutput<typeof NoteIdSchema>

export const PinListRequestSchema = v.pipe(
  v.strictObject({ list_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'PinListRequest' }),
)

export type PinListRequest = v.InferOutput<typeof PinListRequestSchema>

export const PinListResponseDataSchema = v.pipe(
  v.object({
    pinned: v.pipe(
      v.boolean(),
      v.description('Indicates whether the List is pinned by the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'PinListResponseData' }),
)

export type PinListResponseData = v.InferOutput<typeof PinListResponseDataSchema>

export const PinListResponseSchema = v.pipe(
  v.partial(v.object({ data: PinListResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'PinListResponse' }),
)

export type PinListResponse = v.InferOutput<typeof PinListResponseSchema>

export const PostComplianceSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    quote_tweet_id: v.optional(PostIdSchema),
    tweet: v.object({ author_id: UserIdSchema, id: PostIdSchema }),
  }),
  v.metadata({ ref: 'PostComplianceSchema' }),
)

export type PostComplianceSchema = v.InferOutput<typeof PostComplianceSchemaSchema>

export const PostDeleteComplianceSchemaSchema = v.pipe(
  v.object({ delete: PostComplianceSchemaSchema }),
  v.metadata({ ref: 'PostDeleteComplianceSchema' }),
)

export type PostDeleteComplianceSchema = v.InferOutput<typeof PostDeleteComplianceSchemaSchema>

export const PostTakedownComplianceSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    quote_tweet_id: v.optional(PostIdSchema),
    tweet: v.object({ author_id: UserIdSchema, id: PostIdSchema }),
    withheld_in_countries: v.pipe(v.array(CountryCodeSchema), v.minLength(1)),
  }),
  v.metadata({ ref: 'PostTakedownComplianceSchema' }),
)

export type PostTakedownComplianceSchema = v.InferOutput<typeof PostTakedownComplianceSchemaSchema>

export const PostWithheldComplianceSchemaSchema = v.pipe(
  v.object({ withheld: PostTakedownComplianceSchemaSchema }),
  v.metadata({ ref: 'PostWithheldComplianceSchema' }),
)

export type PostWithheldComplianceSchema = v.InferOutput<typeof PostWithheldComplianceSchemaSchema>

export const PostDropComplianceSchemaSchema = v.pipe(
  v.object({ drop: PostComplianceSchemaSchema }),
  v.metadata({ ref: 'PostDropComplianceSchema' }),
)

export type PostDropComplianceSchema = v.InferOutput<typeof PostDropComplianceSchemaSchema>

export const PostUndropComplianceSchemaSchema = v.pipe(
  v.object({ undrop: PostComplianceSchemaSchema }),
  v.metadata({ ref: 'PostUndropComplianceSchema' }),
)

export type PostUndropComplianceSchema = v.InferOutput<typeof PostUndropComplianceSchemaSchema>

export const PostEditComplianceObjectSchemaSchema = v.pipe(
  v.object({
    edit_tweet_ids: v.pipe(v.array(PostIdSchema), v.minLength(1)),
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    initial_tweet_id: PostIdSchema,
    tweet: v.object({ id: PostIdSchema }),
  }),
  v.metadata({ ref: 'PostEditComplianceObjectSchema' }),
)

export type PostEditComplianceObjectSchema = v.InferOutput<
  typeof PostEditComplianceObjectSchemaSchema
>

export const PostEditComplianceSchemaSchema = v.pipe(
  v.object({ tweet_edit: PostEditComplianceObjectSchemaSchema }),
  v.metadata({ ref: 'PostEditComplianceSchema' }),
)

export type PostEditComplianceSchema = v.InferOutput<typeof PostEditComplianceSchemaSchema>

export const PostComplianceDataSchema = v.pipe(
  v.pipe(
    v.union([
      PostDeleteComplianceSchemaSchema,
      PostWithheldComplianceSchemaSchema,
      PostDropComplianceSchemaSchema,
      PostUndropComplianceSchemaSchema,
      PostEditComplianceSchemaSchema,
    ]),
    v.description('Tweet compliance data.'),
  ),
  v.metadata({ ref: 'PostComplianceData' }),
)

export type PostComplianceData = v.InferOutput<typeof PostComplianceDataSchema>

export const PostNoticeSchema = v.pipe(
  v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      ),
      v.metadata({ examples: ['apply'] }),
    ),
    details: v.optional(v.pipe(v.string(), v.description('Information shown on the Tweet label'))),
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    event_type: v.pipe(
      v.string(),
      v.description('The type of label on the Tweet'),
      v.metadata({ examples: ['misleading'] }),
    ),
    extended_details_url: v.optional(
      v.pipe(v.string(), v.description('Link to more information about this kind of label')),
    ),
    label_title: v.optional(v.pipe(v.string(), v.description('Title/header of the Tweet label'))),
    tweet: v.object({ author_id: UserIdSchema, id: PostIdSchema }),
  }),
  v.metadata({ ref: 'PostNotice' }),
)

export type PostNotice = v.InferOutput<typeof PostNoticeSchema>

export const PostNoticeSchemaSchema = v.pipe(
  v.object({ public_tweet_notice: PostNoticeSchema }),
  v.metadata({ ref: 'PostNoticeSchema' }),
)

export type PostNoticeSchema = v.InferOutput<typeof PostNoticeSchemaSchema>

export const PostUnviewableSchema = v.pipe(
  v.object({
    application: v.pipe(
      v.string(),
      v.description(
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      ),
      v.metadata({ examples: ['apply'] }),
    ),
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    tweet: v.object({ author_id: UserIdSchema, id: PostIdSchema }),
  }),
  v.metadata({ ref: 'PostUnviewable' }),
)

export type PostUnviewable = v.InferOutput<typeof PostUnviewableSchema>

export const PostUnviewableSchemaSchema = v.pipe(
  v.object({ public_tweet_unviewable: PostUnviewableSchema }),
  v.metadata({ ref: 'PostUnviewableSchema' }),
)

export type PostUnviewableSchema = v.InferOutput<typeof PostUnviewableSchemaSchema>

export const PostLabelDataSchema = v.pipe(
  v.pipe(
    v.union([PostNoticeSchemaSchema, PostUnviewableSchemaSchema]),
    v.description('Tweet label data.'),
  ),
  v.metadata({ ref: 'PostLabelData' }),
)

export type PostLabelData = v.InferOutput<typeof PostLabelDataSchema>

export const PublicKeyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a PublicKey'),
  ),
  v.metadata({ ref: 'PublicKeyId' }),
)

export type PublicKeyId = v.InferOutput<typeof PublicKeyIdSchema>

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignature' }),
)

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignature = v.InferOutput<
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupAdminRequestActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RejectChatGroupAdminRequestActionSignatures' }),
)

export type RejectChatGroupAdminRequestActionSignatures = v.InferOutput<
  typeof RejectChatGroupAdminRequestActionSignaturesSchema
>

export const RejectChatGroupAdminRequestRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(RejectChatGroupAdminRequestActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RejectChatGroupAdminRequestRequest' }),
)

export type RejectChatGroupAdminRequestRequest = v.InferOutput<
  typeof RejectChatGroupAdminRequestRequestSchema
>

export const RejectChatGroupAdminRequestResponseDataSchema = v.pipe(
  v.object({
    rejected: v.pipe(v.boolean(), v.description('Whether the admin request was rejected.')),
  }),
  v.metadata({ ref: 'RejectChatGroupAdminRequestResponseData' }),
)

export type RejectChatGroupAdminRequestResponseData = v.InferOutput<
  typeof RejectChatGroupAdminRequestResponseDataSchema
>

export const RejectChatGroupAdminRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: RejectChatGroupAdminRequestResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'RejectChatGroupAdminRequestResponse' }),
)

export type RejectChatGroupAdminRequestResponse = v.InferOutput<
  typeof RejectChatGroupAdminRequestResponseSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature' }),
)

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature = v.InferOutput<
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RejectChatGroupJoinRequestsActionSignatures' }),
)

export type RejectChatGroupJoinRequestsActionSignatures = v.InferOutput<
  typeof RejectChatGroupJoinRequestsActionSignaturesSchema
>

export const RejectChatGroupJoinRequestsRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(RejectChatGroupJoinRequestsActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    user_ids: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
      v.description('List of user IDs whose join requests to reject.'),
    ),
  }),
  v.metadata({ ref: 'RejectChatGroupJoinRequestsRequest' }),
)

export type RejectChatGroupJoinRequestsRequest = v.InferOutput<
  typeof RejectChatGroupJoinRequestsRequestSchema
>

export const RejectChatGroupJoinRequestsResponseDataSchema = v.pipe(
  v.object({
    rejected: v.pipe(v.boolean(), v.description('Whether the join requests were rejected.')),
  }),
  v.metadata({ ref: 'RejectChatGroupJoinRequestsResponseData' }),
)

export type RejectChatGroupJoinRequestsResponseData = v.InferOutput<
  typeof RejectChatGroupJoinRequestsResponseDataSchema
>

export const RejectChatGroupJoinRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: RejectChatGroupJoinRequestsResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'RejectChatGroupJoinRequestsResponse' }),
)

export type RejectChatGroupJoinRequestsResponse = v.InferOutput<
  typeof RejectChatGroupJoinRequestsResponseSchema
>

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignature' }),
)

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignature = v.InferOutput<
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupAdminsActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupAdminsActionSignatures' }),
)

export type RemoveChatGroupAdminsActionSignatures = v.InferOutput<
  typeof RemoveChatGroupAdminsActionSignaturesSchema
>

export const RemoveChatGroupAdminsRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(RemoveChatGroupAdminsActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    user_ids: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.minLength(1)),
      v.description('List of admin user IDs to revoke admin rights from.'),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupAdminsRequest' }),
)

export type RemoveChatGroupAdminsRequest = v.InferOutput<typeof RemoveChatGroupAdminsRequestSchema>

export const RemoveChatGroupAdminsResponseDataSchema = v.pipe(
  v.object({ removed: v.pipe(v.boolean(), v.description('Whether the admins were removed.')) }),
  v.metadata({ ref: 'RemoveChatGroupAdminsResponseData' }),
)

export type RemoveChatGroupAdminsResponseData = v.InferOutput<
  typeof RemoveChatGroupAdminsResponseDataSchema
>

export const RemoveChatGroupAdminsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RemoveChatGroupAdminsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RemoveChatGroupAdminsResponse' }),
)

export type RemoveChatGroupAdminsResponse = v.InferOutput<
  typeof RemoveChatGroupAdminsResponseSchema
>

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignature' }),
)

export type RemoveChatGroupMembersActionSignaturesMessageEventSignature = v.InferOutput<
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupMembersActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupMembersActionSignatures' }),
)

export type RemoveChatGroupMembersActionSignatures = v.InferOutput<
  typeof RemoveChatGroupMembersActionSignaturesSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema = v.pipe(
  v.object({
    encrypted_conversation_key: v.pipe(
      v.string(),
      v.description("Conversation key encrypted with this participant's public key."),
    ),
    public_key_version: v.pipe(
      v.string(),
      v.description("Version of the participant's public key used for encryption."),
    ),
    user_id: v.pipe(v.string(), v.description('Participant user ID.')),
  }),
  v.metadata({ ref: 'RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys' }),
)

export type RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys = v.InferOutput<
  typeof RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = v.pipe(
  v.object({
    base64_encoded_encrypted_edit_message_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
        ),
      ),
    ),
    base64_encoded_encrypted_message_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
        ),
      ),
    ),
    base64_encoded_encrypted_pmk: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
        ),
      ),
    ),
    message_sequence_id: v.pipe(
      v.string(),
      v.description('Sequence ID of the message the key belongs to.'),
    ),
    pme_sequence_id: v.optional(
      v.pipe(v.string(), v.description("Sequence ID of the key's origin event.")),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle' }),
)

export type RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle = v.InferOutput<
  typeof RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = v.pipe(
  v.partial(
    v.object({
      base64_encoded_key_rotation: v.pipe(
        v.string(),
        v.description('Base64-encoded key rotation payload.'),
      ),
      conversation_key_version: v.pipe(
        v.string(),
        v.description('Version of the new rotated conversation key.'),
      ),
      conversation_participant_keys: v.pipe(
        v.array(RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema),
        v.description('Encrypted conversation keys for each participant.'),
      ),
      encrypted_avatar: v.pipe(
        v.string(),
        v.description('Re-encrypted group avatar with new conversation key.'),
      ),
      encrypted_description: v.pipe(
        v.string(),
        v.description('Re-encrypted group description with new conversation key.'),
      ),
      encrypted_title: v.pipe(
        v.string(),
        v.description('Re-encrypted group title with new conversation key.'),
      ),
      rotated_pmk_bundle: v.pipe(
        v.array(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema),
        v.description('Pin keys re-wrapped with the rotated conversation key.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RemoveChatGroupMembersGroupKeyRotationData' }),
)

export type RemoveChatGroupMembersGroupKeyRotationData = v.InferOutput<
  typeof RemoveChatGroupMembersGroupKeyRotationDataSchema
>

export const RemoveChatGroupMembersRequestSchema = v.pipe(
  v.object({
    action_signatures: v.optional(
      v.pipe(
        v.array(RemoveChatGroupMembersActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    group_key_rotation_data: v.optional(
      v.pipe(
        RemoveChatGroupMembersGroupKeyRotationDataSchema,
        v.description(
          'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
        ),
      ),
    ),
    user_ids: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('List of user IDs to remove from the group conversation.'),
    ),
  }),
  v.metadata({ ref: 'RemoveChatGroupMembersRequest' }),
)

export type RemoveChatGroupMembersRequest = v.InferOutput<
  typeof RemoveChatGroupMembersRequestSchema
>

export const RemoveChatGroupMembersResponseDataSchema = v.pipe(
  v.object({ removed: v.pipe(v.boolean(), v.description('Whether the members were removed.')) }),
  v.metadata({ ref: 'RemoveChatGroupMembersResponseData' }),
)

export type RemoveChatGroupMembersResponseData = v.InferOutput<
  typeof RemoveChatGroupMembersResponseDataSchema
>

export const RemoveChatGroupMembersResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RemoveChatGroupMembersResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RemoveChatGroupMembersResponse' }),
)

export type RemoveChatGroupMembersResponse = v.InferOutput<
  typeof RemoveChatGroupMembersResponseSchema
>

export const RemoveChatModeratorResponseDataSchema = v.pipe(
  v.object({
    moderator_user_ids: v.pipe(
      v.array(v.string()),
      v.description('The user IDs currently appointed as chat moderators.'),
    ),
  }),
  v.metadata({ ref: 'RemoveChatModeratorResponseData' }),
)

export type RemoveChatModeratorResponseData = v.InferOutput<
  typeof RemoveChatModeratorResponseDataSchema
>

export const RemoveChatModeratorResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RemoveChatModeratorResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RemoveChatModeratorResponse' }),
)

export type RemoveChatModeratorResponse = v.InferOutput<typeof RemoveChatModeratorResponseSchema>

export const RemoveListsMemberByUserIdResponseDataSchema = v.pipe(
  v.object({
    is_member: v.pipe(
      v.boolean(),
      v.description('Indicates whether the user is a member of the List.'),
    ),
  }),
  v.metadata({ ref: 'RemoveListsMemberByUserIdResponseData' }),
)

export type RemoveListsMemberByUserIdResponseData = v.InferOutput<
  typeof RemoveListsMemberByUserIdResponseDataSchema
>

export const RemoveListsMemberByUserIdResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RemoveListsMemberByUserIdResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RemoveListsMemberByUserIdResponse' }),
)

export type RemoveListsMemberByUserIdResponse = v.InferOutput<
  typeof RemoveListsMemberByUserIdResponseSchema
>

export const RemoveMediaFromLibraryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveMediaFromLibraryRequest' }),
)

export type RemoveMediaFromLibraryRequest = v.InferOutput<
  typeof RemoveMediaFromLibraryRequestSchema
>

export const RemoveMediaFromLibraryResponseDataSchema = v.pipe(
  v.object({
    deleted: v.pipe(v.boolean(), v.description('Whether the library item was removed.')),
  }),
  v.metadata({ ref: 'RemoveMediaFromLibraryResponseData' }),
)

export type RemoveMediaFromLibraryResponseData = v.InferOutput<
  typeof RemoveMediaFromLibraryResponseDataSchema
>

export const RemoveMediaFromLibraryResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RemoveMediaFromLibraryResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RemoveMediaFromLibraryResponse' }),
)

export type RemoveMediaFromLibraryResponse = v.InferOutput<
  typeof RemoveMediaFromLibraryResponseSchema
>

export const RepostPostRequestSchema = v.pipe(
  v.strictObject({ tweet_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'RepostPostRequest' }),
)

export type RepostPostRequest = v.InferOutput<typeof RepostPostRequestSchema>

export const RepostPostResponseDataSchema = v.pipe(
  v.object({
    rest_id: v.pipe(v.string(), v.description('The ID of the reposted Post.')),
    retweeted: v.pipe(v.boolean(), v.description('Indicates whether the user reposted the Post.')),
  }),
  v.metadata({ ref: 'RepostPostResponseData' }),
)

export type RepostPostResponseData = v.InferOutput<typeof RepostPostResponseDataSchema>

export const RepostPostResponseSchema = v.pipe(
  v.partial(v.object({ data: RepostPostResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'RepostPostResponse' }),
)

export type RepostPostResponse = v.InferOutput<typeof RepostPostResponseSchema>

export const RespondToScheduledCallRequestSchema = v.pipe(
  v.strictObject({
    occurrence_start_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          ),
        ),
        v.description(
          'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
        ),
      ),
    ),
    response: v.pipe(
      v.picklist(['accepted', 'declined', 'tentative']),
      v.description('The answer to the invitation.'),
    ),
    scope: v.optional(
      v.pipe(
        v.picklist(['all', 'this', 'this_and_following']),
        v.description(
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'RespondToScheduledCallRequest' }),
)

export type RespondToScheduledCallRequest = v.InferOutput<
  typeof RespondToScheduledCallRequestSchema
>

export const RespondToScheduledCallResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      response: v.pipe(v.string(), v.description('The answer now on the invitation.')),
    }),
  ),
  v.metadata({ ref: 'RespondToScheduledCallResponseData' }),
)

export type RespondToScheduledCallResponseData = v.InferOutput<
  typeof RespondToScheduledCallResponseDataSchema
>

export const RespondToScheduledCallResponseSchema = v.pipe(
  v.partial(
    v.object({ data: RespondToScheduledCallResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'RespondToScheduledCallResponse' }),
)

export type RespondToScheduledCallResponse = v.InferOutput<
  typeof RespondToScheduledCallResponseSchema
>

export const RevokeBotTokenResponseDataSchema = v.pipe(
  v.object({ revoked: v.pipe(v.boolean(), v.description("Whether the bot's token was revoked.")) }),
  v.metadata({ ref: 'RevokeBotTokenResponseData' }),
)

export type RevokeBotTokenResponseData = v.InferOutput<typeof RevokeBotTokenResponseDataSchema>

export const RevokeBotTokenResponseSchema = v.pipe(
  v.partial(v.object({ data: RevokeBotTokenResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'RevokeBotTokenResponse' }),
)

export type RevokeBotTokenResponse = v.InferOutput<typeof RevokeBotTokenResponseSchema>

export const RotateBotTokenRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'RotateBotTokenRequest' }),
)

export type RotateBotTokenRequest = v.InferOutput<typeof RotateBotTokenRequestSchema>

export const RotateBotTokenResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description("Unique identifier of the bot's User account."),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description("The bot's display name. May be absent for an org-only bot."),
      ),
    ),
    scopes: v.optional(
      v.pipe(v.array(v.string()), v.description('Scopes granted to the new bearer token.')),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
      ),
    ),
    token_expires_at_ms: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Expiry of the new bearer token, in epoch milliseconds.'),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.string(),
        v.description("The bot's X handle (screen name). May be absent for an org-only bot."),
      ),
    ),
  }),
  v.metadata({ ref: 'RotateBotTokenResponseData' }),
)

export type RotateBotTokenResponseData = v.InferOutput<typeof RotateBotTokenResponseDataSchema>

export const RotateBotTokenResponseSchema = v.pipe(
  v.partial(v.object({ data: RotateBotTokenResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'RotateBotTokenResponse' }),
)

export type RotateBotTokenResponse = v.InferOutput<typeof RotateBotTokenResponseSchema>

export const RuleIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of this rule.'),
    v.metadata({ examples: ['120897978112909812'] }),
  ),
  v.metadata({ ref: 'RuleId' }),
)

export type RuleId = v.InferOutput<typeof RuleIdSchema>

export const RuleTagSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A tag meant for the labeling of user provided rules.'),
    v.metadata({ examples: ['Non-retweeted coffee Posts'] }),
  ),
  v.metadata({ ref: 'RuleTag' }),
)

export type RuleTag = v.InferOutput<typeof RuleTagSchema>

export const RulesCountAllProjectClientAppsSchema = v.pipe(
  v.array(
    v.pipe(
      v.object({
        client_app_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier of the client application.'),
          ),
        ),
        rule_count: v.pipe(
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
          v.description('Number of rules configured for the client application.'),
        ),
      }),
      v.description('A count of filtered-stream rules for a single client application.'),
    ),
  ),
  v.metadata({ ref: 'RulesCountAllProjectClientApps' }),
)

export type RulesCountAllProjectClientApps = v.InferOutput<
  typeof RulesCountAllProjectClientAppsSchema
>

export const RulesCountClientAppRulesCountSchema = v.pipe(
  v.pipe(
    v.object({
      client_app_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Unique identifier of the client application.'),
        ),
      ),
      rule_count: v.pipe(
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
        v.description('Number of rules configured for the client application.'),
      ),
    }),
    v.description('A count of filtered-stream rules for a single client application.'),
  ),
  v.metadata({ ref: 'RulesCountClientAppRulesCount' }),
)

export type RulesCountClientAppRulesCount = v.InferOutput<
  typeof RulesCountClientAppRulesCountSchema
>

export const RulesCountSchema = v.pipe(
  v.partial(
    v.object({
      all_project_client_apps: RulesCountAllProjectClientAppsSchema,
      cap_per_client_app: v.string(),
      cap_per_project: v.string(),
      client_app_rules_count: RulesCountClientAppRulesCountSchema,
      project_rules_count: v.string(),
    }),
  ),
  v.metadata({ ref: 'RulesCount' }),
)

export type RulesCount = v.InferOutput<typeof RulesCountSchema>

export const ScheduleCallRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('What the call is about.')),
    ),
    duration_minutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(44640)),
        v.description('How long the call lasts, in minutes. Defaults to 30; at most 31 days.'),
      ),
    ),
    invitee_ids: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/))), v.maxLength(25)),
        v.description('X user ids of the people to invite.'),
      ),
    ),
    notify_invitees: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether invitees get an email about the call. Defaults to true.'),
      ),
    ),
    recurrence: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
        ),
      ),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
        ),
      ),
      v.description('When the call starts (RFC 3339); not in the past.'),
    ),
    time_zone: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('IANA time zone the recurrence follows, such as America/Los_Angeles.'),
      ),
    ),
    title: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Title invitees see.')),
    ),
  }),
  v.metadata({ ref: 'ScheduleCallRequest' }),
)

export type ScheduleCallRequest = v.InferOutput<typeof ScheduleCallRequestSchema>

export const ScheduleCallResponseDataInviteesSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description('X user id of the invitee.')),
      response: v.pipe(
        v.string(),
        v.description('accepted, declined, tentative, or none for no answer yet.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleCallResponseDataInvitees' }),
)

export type ScheduleCallResponseDataInvitees = v.InferOutput<
  typeof ScheduleCallResponseDataInviteesSchema
>

export const ScheduleCallResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      calendar: v.pipe(
        v.string(),
        v.description(
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
        ),
      ),
      call_id: v.pipe(v.string(), v.description('The X call people join; also its join secret.')),
      description: v.pipe(v.string(), v.description('What the call is about.')),
      end_time: v.pipe(v.string(), v.description('End of this occurrence (RFC 3339).')),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
        ),
      ),
      invitees: v.pipe(
        v.array(ScheduleCallResponseDataInviteesSchema),
        v.description('Everyone invited, except the organizer. Not set for linked calendars.'),
      ),
      join_url: v.pipe(v.string(), v.description('Link people open to join the call on X.')),
      occurrence_start_time: v.pipe(
        v.string(),
        v.description(
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
        ),
      ),
      organizer_id: v.pipe(v.string(), v.description("X user id of the call's organizer.")),
      recurrence: v.pipe(
        v.string(),
        v.description('RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.'),
      ),
      start_time: v.pipe(v.string(), v.description('Start of this occurrence (RFC 3339).')),
      status: v.pipe(
        v.string(),
        v.description('scheduled, or cancelled for a cancelled occurrence.'),
      ),
      time_zone: v.pipe(v.string(), v.description('IANA time zone the recurrence follows.')),
      title: v.pipe(v.string(), v.description('Title of the call.')),
    }),
  ),
  v.metadata({ ref: 'ScheduleCallResponseData' }),
)

export type ScheduleCallResponseData = v.InferOutput<typeof ScheduleCallResponseDataSchema>

export const ScheduleCallResponseSchema = v.pipe(
  v.partial(v.object({ data: ScheduleCallResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'ScheduleCallResponse' }),
)

export type ScheduleCallResponse = v.InferOutput<typeof ScheduleCallResponseSchema>

export const SearchCommunitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(CommunitySchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchCommunitiesResponse' }),
)

export type SearchCommunitiesResponse = v.InferOutput<typeof SearchCommunitiesResponseSchema>

export const SearchCommunityNotesWrittenResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(NoteSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchCommunityNotesWrittenResponse' }),
)

export type SearchCommunityNotesWrittenResponse = v.InferOutput<
  typeof SearchCommunityNotesWrittenResponseSchema
>

export const SearchEligiblePostsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchEligiblePostsResponse' }),
)

export type SearchEligiblePostsResponse = v.InferOutput<typeof SearchEligiblePostsResponseSchema>

export const SearchNewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(NewsSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchNewsResponse' }),
)

export type SearchNewsResponse = v.InferOutput<typeof SearchNewsResponseSchema>

export const SearchPostsAllResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          newest_id: v.pipe(v.string(), v.description('Most recent ID in the data array.')),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          oldest_id: v.pipe(v.string(), v.description('Oldest ID in the data array.')),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchPostsAllResponse' }),
)

export type SearchPostsAllResponse = v.InferOutput<typeof SearchPostsAllResponseSchema>

export const SearchPostsRecentResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(PostSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          newest_id: v.pipe(v.string(), v.description('Most recent ID in the data array.')),
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          oldest_id: v.pipe(v.string(), v.description('Oldest ID in the data array.')),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchPostsRecentResponse' }),
)

export type SearchPostsRecentResponse = v.InferOutput<typeof SearchPostsRecentResponseSchema>

export const SearchSpacesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(SpaceSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          result_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of items in the data array.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchSpacesResponse' }),
)

export type SearchSpacesResponse = v.InferOutput<typeof SearchSpacesResponseSchema>

export const SearchUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      errors: v.array(ProblemSchema),
      includes: ExpansionsSchema,
      meta: v.partial(
        v.object({
          next_token: v.pipe(
            v.string(),
            v.description('Pagination token for the next page of results.'),
          ),
          previous_token: v.pipe(
            v.string(),
            v.description('Pagination token for the previous page of results.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchUsersResponse' }),
)

export type SearchUsersResponse = v.InferOutput<typeof SearchUsersResponseSchema>

export const SendBroadcastChatRequestSchema = v.pipe(
  v.strictObject({
    relay_source: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(32)),
        v.description(
          "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
        ),
      ),
    ),
    relay_user: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
        ),
      ),
    ),
    reply_to: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Message id to reply to, returned as timestamp when sent.'),
      ),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.description('The chat message text.'),
    ),
  }),
  v.metadata({ ref: 'SendBroadcastChatRequest' }),
)

export type SendBroadcastChatRequest = v.InferOutput<typeof SendBroadcastChatRequestSchema>

export const SendBroadcastChatResponseDataSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the chat message was sent.')),
    timestamp: v.pipe(
      v.string(),
      v.description('Server timestamp of the message, in nanoseconds.'),
    ),
  }),
  v.metadata({ ref: 'SendBroadcastChatResponseData' }),
)

export type SendBroadcastChatResponseData = v.InferOutput<
  typeof SendBroadcastChatResponseDataSchema
>

export const SendBroadcastChatResponseSchema = v.pipe(
  v.partial(
    v.object({ data: SendBroadcastChatResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'SendBroadcastChatResponse' }),
)

export type SendBroadcastChatResponse = v.InferOutput<typeof SendBroadcastChatResponseSchema>

export const SendChatMessageContentMessageSchema = v.pipe(
  v.strictObject({
    text: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Text of the message.')),
  }),
  v.metadata({ ref: 'SendChatMessageContentMessage' }),
)

export type SendChatMessageContentMessage = v.InferOutput<
  typeof SendChatMessageContentMessageSchema
>

export const SendChatMessageContentReactionAddSchema = v.pipe(
  v.strictObject({
    emoji: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Emoji of the reaction.')),
    event_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('ID of the message event the reaction is on.'),
    ),
  }),
  v.metadata({ ref: 'SendChatMessageContentReactionAdd' }),
)

export type SendChatMessageContentReactionAdd = v.InferOutput<
  typeof SendChatMessageContentReactionAddSchema
>

export const SendChatMessageContentReactionRemoveSchema = v.pipe(
  v.strictObject({
    emoji: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Emoji of the reaction.')),
    event_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('ID of the message event the reaction is on.'),
    ),
  }),
  v.metadata({ ref: 'SendChatMessageContentReactionRemove' }),
)

export type SendChatMessageContentReactionRemove = v.InferOutput<
  typeof SendChatMessageContentReactionRemoveSchema
>

export const SendChatMessageContentSchema = v.pipe(
  v.partial(
    v.strictObject({
      message: v.pipe(SendChatMessageContentMessageSchema, v.description('A text message.')),
      reaction_add: v.pipe(
        SendChatMessageContentReactionAddSchema,
        v.description('Adds a reaction to a message.'),
      ),
      reaction_remove: v.pipe(
        SendChatMessageContentReactionRemoveSchema,
        v.description('Removes a reaction from a message.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SendChatMessageContent' }),
)

export type SendChatMessageContent = v.InferOutput<typeof SendChatMessageContentSchema>

export const SendChatMessageRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `encoded_message_create_event`, `content` is required.'),
  ),
  v.metadata({ ref: 'SendChatMessageRequest' }),
)

export type SendChatMessageRequest = v.InferOutput<typeof SendChatMessageRequestSchema>

export const SendChatMessageResponseDataSchema = v.pipe(
  v.object({
    encoded_message_event: v.pipe(
      v.string(),
      v.description('Base64-encoded Thrift message event for the sent message.'),
    ),
  }),
  v.metadata({ ref: 'SendChatMessageResponseData' }),
)

export type SendChatMessageResponseData = v.InferOutput<typeof SendChatMessageResponseDataSchema>

export const SendChatMessageResponseSchema = v.pipe(
  v.partial(v.object({ data: SendChatMessageResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'SendChatMessageResponse' }),
)

export type SendChatMessageResponse = v.InferOutput<typeof SendChatMessageResponseSchema>

export const SendChatTypingIndicatorResponseDataSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('Whether the typing indicator was sent.')),
  }),
  v.metadata({ ref: 'SendChatTypingIndicatorResponseData' }),
)

export type SendChatTypingIndicatorResponseData = v.InferOutput<
  typeof SendChatTypingIndicatorResponseDataSchema
>

export const SendChatTypingIndicatorResponseSchema = v.pipe(
  v.partial(
    v.object({ data: SendChatTypingIndicatorResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'SendChatTypingIndicatorResponse' }),
)

export type SendChatTypingIndicatorResponse = v.InferOutput<
  typeof SendChatTypingIndicatorResponseSchema
>

export const StreamLabelsComplianceResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.object({ data: PostLabelDataSchema }), v.description('Tweet Label event.')),
      v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
    ]),
    v.description('Tweet label stream events.'),
  ),
  v.metadata({ ref: 'StreamLabelsComplianceResponse' }),
)

export type StreamLabelsComplianceResponse = v.InferOutput<
  typeof StreamLabelsComplianceResponseSchema
>

export const StreamLikesComplianceResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.object({ data: LikeComplianceSchemaSchema }), v.description('Compliance event.')),
      v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
    ]),
    v.description('Likes compliance stream events.'),
  ),
  v.metadata({ ref: 'StreamLikesComplianceResponse' }),
)

export type StreamLikesComplianceResponse = v.InferOutput<
  typeof StreamLikesComplianceResponseSchema
>

export const StreamLikesFirehoseResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: LikeWithPostAuthorSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamLikesFirehoseResponse' }),
)

export type StreamLikesFirehoseResponse = v.InferOutput<typeof StreamLikesFirehoseResponseSchema>

export const StreamLikesSample10ResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: LikeWithPostAuthorSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamLikesSample10Response' }),
)

export type StreamLikesSample10Response = v.InferOutput<typeof StreamLikesSample10ResponseSchema>

export const StreamPostsComplianceResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.object({ data: PostComplianceDataSchema }), v.description('Compliance event.')),
      v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
    ]),
    v.description('Tweet compliance stream events.'),
  ),
  v.metadata({ ref: 'StreamPostsComplianceResponse' }),
)

export type StreamPostsComplianceResponse = v.InferOutput<
  typeof StreamPostsComplianceResponseSchema
>

export const StreamPostsFirehoseEnResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsFirehoseEnResponse' }),
)

export type StreamPostsFirehoseEnResponse = v.InferOutput<
  typeof StreamPostsFirehoseEnResponseSchema
>

export const StreamPostsFirehoseJaResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsFirehoseJaResponse' }),
)

export type StreamPostsFirehoseJaResponse = v.InferOutput<
  typeof StreamPostsFirehoseJaResponseSchema
>

export const StreamPostsFirehoseKoResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsFirehoseKoResponse' }),
)

export type StreamPostsFirehoseKoResponse = v.InferOutput<
  typeof StreamPostsFirehoseKoResponseSchema
>

export const StreamPostsFirehosePtResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsFirehosePtResponse' }),
)

export type StreamPostsFirehosePtResponse = v.InferOutput<
  typeof StreamPostsFirehosePtResponseSchema
>

export const StreamPostsFirehoseResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsFirehoseResponse' }),
)

export type StreamPostsFirehoseResponse = v.InferOutput<typeof StreamPostsFirehoseResponseSchema>

export const StreamPostsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: PostSchema,
        errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
        includes: ExpansionsSchema,
        matching_rules: v.pipe(
          v.array(v.object({ id: RuleIdSchema, tag: v.optional(RuleTagSchema) })),
          v.description('The list of rules which matched the Tweet'),
        ),
      }),
    ),
    v.description(
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
    ),
  ),
  v.metadata({ ref: 'StreamPostsResponse' }),
)

export type StreamPostsResponse = v.InferOutput<typeof StreamPostsResponseSchema>

export const StreamPostsSample10ResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsSample10Response' }),
)

export type StreamPostsSample10Response = v.InferOutput<typeof StreamPostsSample10ResponseSchema>

export const StreamPostsSampleResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: PostSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
    }),
  ),
  v.metadata({ ref: 'StreamPostsSampleResponse' }),
)

export type StreamPostsSampleResponse = v.InferOutput<typeof StreamPostsSampleResponseSchema>

export const UserComplianceSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    user: v.object({ id: UserIdSchema }),
  }),
  v.metadata({ ref: 'UserComplianceSchema' }),
)

export type UserComplianceSchema = v.InferOutput<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = v.pipe(
  v.object({ user_protect: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserProtectComplianceSchema' }),
)

export type UserProtectComplianceSchema = v.InferOutput<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = v.pipe(
  v.object({ user_unprotect: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserUnprotectComplianceSchema' }),
)

export type UserUnprotectComplianceSchema = v.InferOutput<
  typeof UserUnprotectComplianceSchemaSchema
>

export const UserDeleteComplianceSchemaSchema = v.pipe(
  v.object({ user_delete: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserDeleteComplianceSchema' }),
)

export type UserDeleteComplianceSchema = v.InferOutput<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = v.pipe(
  v.object({ user_undelete: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserUndeleteComplianceSchema' }),
)

export type UserUndeleteComplianceSchema = v.InferOutput<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = v.pipe(
  v.object({ user_suspend: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserSuspendComplianceSchema' }),
)

export type UserSuspendComplianceSchema = v.InferOutput<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = v.pipe(
  v.object({ user_unsuspend: UserComplianceSchemaSchema }),
  v.metadata({ ref: 'UserUnsuspendComplianceSchema' }),
)

export type UserUnsuspendComplianceSchema = v.InferOutput<
  typeof UserUnsuspendComplianceSchemaSchema
>

export const UserTakedownComplianceSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    user: v.object({ id: UserIdSchema }),
    withheld_in_countries: v.pipe(v.array(CountryCodeSchema), v.minLength(1)),
  }),
  v.metadata({ ref: 'UserTakedownComplianceSchema' }),
)

export type UserTakedownComplianceSchema = v.InferOutput<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = v.pipe(
  v.object({ user_withheld: UserTakedownComplianceSchemaSchema }),
  v.metadata({ ref: 'UserWithheldComplianceSchema' }),
)

export type UserWithheldComplianceSchema = v.InferOutput<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    up_to_tweet_id: PostIdSchema,
    user: v.object({ id: UserIdSchema }),
  }),
  v.metadata({ ref: 'UserScrubGeoObjectSchema' }),
)

export type UserScrubGeoObjectSchema = v.InferOutput<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = v.pipe(
  v.object({ scrub_geo: UserScrubGeoObjectSchemaSchema }),
  v.metadata({ ref: 'UserScrubGeoSchema' }),
)

export type UserScrubGeoSchema = v.InferOutput<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = v.pipe(
  v.object({
    event_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Event time.'),
      v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
    ),
    new_value: v.string(),
    profile_field: v.string(),
    user: v.object({ id: UserIdSchema }),
  }),
  v.metadata({ ref: 'UserProfileModificationObjectSchema' }),
)

export type UserProfileModificationObjectSchema = v.InferOutput<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = v.pipe(
  v.object({ user_profile_modification: UserProfileModificationObjectSchemaSchema }),
  v.metadata({ ref: 'UserProfileModificationComplianceSchema' }),
)

export type UserProfileModificationComplianceSchema = v.InferOutput<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = v.pipe(
  v.pipe(
    v.union([
      UserProtectComplianceSchemaSchema,
      UserUnprotectComplianceSchemaSchema,
      UserDeleteComplianceSchemaSchema,
      UserUndeleteComplianceSchemaSchema,
      UserSuspendComplianceSchemaSchema,
      UserUnsuspendComplianceSchemaSchema,
      UserWithheldComplianceSchemaSchema,
      UserScrubGeoSchemaSchema,
      UserProfileModificationComplianceSchemaSchema,
    ]),
    v.description('User compliance data.'),
  ),
  v.metadata({ ref: 'UserComplianceData' }),
)

export type UserComplianceData = v.InferOutput<typeof UserComplianceDataSchema>

export const StreamUsersComplianceResponseSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(v.object({ data: UserComplianceDataSchema }), v.description('User compliance event.')),
      v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
    ]),
    v.description('User compliance stream events.'),
  ),
  v.metadata({ ref: 'StreamUsersComplianceResponse' }),
)

export type StreamUsersComplianceResponse = v.InferOutput<
  typeof StreamUsersComplianceResponseSchema
>

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignature' }),
)

export type UnarchiveChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationActionSignatures' }),
)

export type UnarchiveChatConversationActionSignatures = v.InferOutput<
  typeof UnarchiveChatConversationActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature' }),
)

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationLegacyActionSignatures' }),
)

export type UnarchiveChatConversationLegacyActionSignatures = v.InferOutput<
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(UnarchiveChatConversationLegacyActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UnarchiveChatConversationLegacyRequest' }),
)

export type UnarchiveChatConversationLegacyRequest = v.InferOutput<
  typeof UnarchiveChatConversationLegacyRequestSchema
>

export const UnarchiveChatConversationLegacyResponseDataSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the conversation is archived for the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationLegacyResponseData' }),
)

export type UnarchiveChatConversationLegacyResponseData = v.InferOutput<
  typeof UnarchiveChatConversationLegacyResponseDataSchema
>

export const UnarchiveChatConversationLegacyResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: UnarchiveChatConversationLegacyResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'UnarchiveChatConversationLegacyResponse' }),
)

export type UnarchiveChatConversationLegacyResponse = v.InferOutput<
  typeof UnarchiveChatConversationLegacyResponseSchema
>

export const UnarchiveChatConversationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(UnarchiveChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UnarchiveChatConversationRequest' }),
)

export type UnarchiveChatConversationRequest = v.InferOutput<
  typeof UnarchiveChatConversationRequestSchema
>

export const UnarchiveChatConversationResponseDataSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('Whether the conversation is archived for the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'UnarchiveChatConversationResponseData' }),
)

export type UnarchiveChatConversationResponseData = v.InferOutput<
  typeof UnarchiveChatConversationResponseDataSchema
>

export const UnarchiveChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UnarchiveChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UnarchiveChatConversationResponse' }),
)

export type UnarchiveChatConversationResponse = v.InferOutput<
  typeof UnarchiveChatConversationResponseSchema
>

export const UnblockUsersDmsResponseDataSchema = v.pipe(
  v.object({
    blocked: v.pipe(v.boolean(), v.description('Indicates whether the target user is DM-blocked.')),
  }),
  v.metadata({ ref: 'UnblockUsersDmsResponseData' }),
)

export type UnblockUsersDmsResponseData = v.InferOutput<typeof UnblockUsersDmsResponseDataSchema>

export const UnblockUsersDmsResponseSchema = v.pipe(
  v.partial(v.object({ data: UnblockUsersDmsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnblockUsersDmsResponse' }),
)

export type UnblockUsersDmsResponse = v.InferOutput<typeof UnblockUsersDmsResponseSchema>

export const UnfollowListResponseDataSchema = v.pipe(
  v.object({
    following: v.pipe(
      v.boolean(),
      v.description('Indicates whether the user is following the List.'),
    ),
  }),
  v.metadata({ ref: 'UnfollowListResponseData' }),
)

export type UnfollowListResponseData = v.InferOutput<typeof UnfollowListResponseDataSchema>

export const UnfollowListResponseSchema = v.pipe(
  v.partial(v.object({ data: UnfollowListResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnfollowListResponse' }),
)

export type UnfollowListResponse = v.InferOutput<typeof UnfollowListResponseSchema>

export const UnfollowUserResponseDataSchema = v.pipe(
  v.object({ following: v.pipe(v.boolean(), v.description('Whether the user is followed.')) }),
  v.metadata({ ref: 'UnfollowUserResponseData' }),
)

export type UnfollowUserResponseData = v.InferOutput<typeof UnfollowUserResponseDataSchema>

export const UnfollowUserResponseSchema = v.pipe(
  v.partial(v.object({ data: UnfollowUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnfollowUserResponse' }),
)

export type UnfollowUserResponse = v.InferOutput<typeof UnfollowUserResponseSchema>

export const UnlikePostResponseDataSchema = v.pipe(
  v.object({ liked: v.pipe(v.boolean(), v.description('Whether the Post is liked.')) }),
  v.metadata({ ref: 'UnlikePostResponseData' }),
)

export type UnlikePostResponseData = v.InferOutput<typeof UnlikePostResponseDataSchema>

export const UnlikePostResponseSchema = v.pipe(
  v.partial(v.object({ data: UnlikePostResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnlikePostResponse' }),
)

export type UnlikePostResponse = v.InferOutput<typeof UnlikePostResponseSchema>

export const UnmuteBroadcastChatUserResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(v.boolean(), v.description('Whether the user is muted in this broadcast chat.')),
  }),
  v.metadata({ ref: 'UnmuteBroadcastChatUserResponseData' }),
)

export type UnmuteBroadcastChatUserResponseData = v.InferOutput<
  typeof UnmuteBroadcastChatUserResponseDataSchema
>

export const UnmuteBroadcastChatUserResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UnmuteBroadcastChatUserResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UnmuteBroadcastChatUserResponse' }),
)

export type UnmuteBroadcastChatUserResponse = v.InferOutput<
  typeof UnmuteBroadcastChatUserResponseSchema
>

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UnmuteChatConversationActionSignaturesMessageEventSignature' }),
)

export type UnmuteChatConversationActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnmuteChatConversationActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UnmuteChatConversationActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UnmuteChatConversationActionSignatures' }),
)

export type UnmuteChatConversationActionSignatures = v.InferOutput<
  typeof UnmuteChatConversationActionSignaturesSchema
>

export const UnmuteChatConversationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      action_signatures: v.pipe(
        v.array(UnmuteChatConversationActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UnmuteChatConversationRequest' }),
)

export type UnmuteChatConversationRequest = v.InferOutput<
  typeof UnmuteChatConversationRequestSchema
>

export const UnmuteChatConversationResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(
      v.boolean(),
      v.description('Whether the conversation is muted for the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'UnmuteChatConversationResponseData' }),
)

export type UnmuteChatConversationResponseData = v.InferOutput<
  typeof UnmuteChatConversationResponseDataSchema
>

export const UnmuteChatConversationResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UnmuteChatConversationResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UnmuteChatConversationResponse' }),
)

export type UnmuteChatConversationResponse = v.InferOutput<
  typeof UnmuteChatConversationResponseSchema
>

export const UnmuteChatUserResponseDataSchema = v.pipe(
  v.object({
    muted: v.pipe(v.boolean(), v.description('Whether the user is muted in this broadcast chat.')),
  }),
  v.metadata({ ref: 'UnmuteChatUserResponseData' }),
)

export type UnmuteChatUserResponseData = v.InferOutput<typeof UnmuteChatUserResponseDataSchema>

export const UnmuteChatUserResponseSchema = v.pipe(
  v.partial(v.object({ data: UnmuteChatUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnmuteChatUserResponse' }),
)

export type UnmuteChatUserResponse = v.InferOutput<typeof UnmuteChatUserResponseSchema>

export const UnmuteUserResponseDataSchema = v.pipe(
  v.object({ muting: v.pipe(v.boolean(), v.description('Whether the user is muted.')) }),
  v.metadata({ ref: 'UnmuteUserResponseData' }),
)

export type UnmuteUserResponseData = v.InferOutput<typeof UnmuteUserResponseDataSchema>

export const UnmuteUserResponseSchema = v.pipe(
  v.partial(v.object({ data: UnmuteUserResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnmuteUserResponse' }),
)

export type UnmuteUserResponse = v.InferOutput<typeof UnmuteUserResponseSchema>

export const UnpinListResponseDataSchema = v.pipe(
  v.object({
    pinned: v.pipe(
      v.boolean(),
      v.description('Indicates whether the List is pinned by the authenticated user.'),
    ),
  }),
  v.metadata({ ref: 'UnpinListResponseData' }),
)

export type UnpinListResponseData = v.InferOutput<typeof UnpinListResponseDataSchema>

export const UnpinListResponseSchema = v.pipe(
  v.partial(v.object({ data: UnpinListResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnpinListResponse' }),
)

export type UnpinListResponse = v.InferOutput<typeof UnpinListResponseSchema>

export const UnrepostPostResponseDataSchema = v.pipe(
  v.object({ retweeted: v.pipe(v.boolean(), v.description('Whether the Post is reposted.')) }),
  v.metadata({ ref: 'UnrepostPostResponseData' }),
)

export type UnrepostPostResponseData = v.InferOutput<typeof UnrepostPostResponseDataSchema>

export const UnrepostPostResponseSchema = v.pipe(
  v.partial(v.object({ data: UnrepostPostResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UnrepostPostResponse' }),
)

export type UnrepostPostResponse = v.InferOutput<typeof UnrepostPostResponseSchema>

export const UpdateActivitySubscriptionRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      tag: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Optional caller-defined tag.'),
      ),
      webhook_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Webhook to deliver the subscription events to.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateActivitySubscriptionRequest' }),
)

export type UpdateActivitySubscriptionRequest = v.InferOutput<
  typeof UpdateActivitySubscriptionRequestSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      direction: v.pipe(
        v.string(),
        v.description(
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
        ),
      ),
      keyword: v.pipe(v.string(), v.description('Optional keyword filter.')),
      qualifiers: v.pipe(
        v.object({}),
        v.description('Event-specific string predicates applied to the subscription.'),
      ),
      user_id: v.pipe(v.string(), v.description('User the subscription is scoped to.')),
    }),
  ),
  v.metadata({ ref: 'UpdateActivitySubscriptionResponseDataSubscriptionFilter' }),
)

export type UpdateActivitySubscriptionResponseDataSubscriptionFilter = v.InferOutput<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      created_at: v.pipe(v.string(), v.description('Subscription creation time.')),
      event_type: v.pipe(v.string(), v.description('Activity event type in dot notation.')),
      expires_at: v.pipe(v.string(), v.description('Subscription expiration time.')),
      filter: v.pipe(
        UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema,
        v.description('Subscription filter.'),
      ),
      subscription_id: v.pipe(v.string(), v.description('Unique identifier of the subscription.')),
      tag: v.pipe(v.string(), v.description('Optional caller-defined tag.')),
      updated_at: v.pipe(v.string(), v.description('Subscription last-update time.')),
      webhook_id: v.pipe(v.string(), v.description('Webhook receiving the subscription events.')),
    }),
  ),
  v.metadata({ ref: 'UpdateActivitySubscriptionResponseDataSubscription' }),
)

export type UpdateActivitySubscriptionResponseDataSubscription = v.InferOutput<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema
>

export const UpdateActivitySubscriptionResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      subscription: UpdateActivitySubscriptionResponseDataSubscriptionSchema,
      total_subscriptions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total active subscriptions for the instance.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateActivitySubscriptionResponseData' }),
)

export type UpdateActivitySubscriptionResponseData = v.InferOutput<
  typeof UpdateActivitySubscriptionResponseDataSchema
>

export const UpdateActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: UpdateActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateActivitySubscriptionResponse' }),
)

export type UpdateActivitySubscriptionResponse = v.InferOutput<
  typeof UpdateActivitySubscriptionResponseSchema
>

export const UpdateBotRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      display_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('New display name.'),
      ),
      dm_permission: v.pipe(
        v.picklist(['everyone', 'premium', 'no_one']),
        v.description(
          "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
        ),
      ),
      handle: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9_]{5,15}$/),
          v.minCodePoints(5),
          v.maxCodePoints(15),
        ),
        v.description(
          'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateBotRequest' }),
)

export type UpdateBotRequest = v.InferOutput<typeof UpdateBotRequestSchema>

export const UpdateBotResponseDataSchema = v.pipe(
  v.object({ updated: v.pipe(v.boolean(), v.description('Whether the bot was updated.')) }),
  v.metadata({ ref: 'UpdateBotResponseData' }),
)

export type UpdateBotResponseData = v.InferOutput<typeof UpdateBotResponseDataSchema>

export const UpdateBotResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateBotResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateBotResponse' }),
)

export type UpdateBotResponse = v.InferOutput<typeof UpdateBotResponseSchema>

export const UpdateBroadcastRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      chat_option: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
      live_category_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
        ),
      ),
      title: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('New broadcast title.')),
    }),
  ),
  v.metadata({ ref: 'UpdateBroadcastRequest' }),
)

export type UpdateBroadcastRequest = v.InferOutput<typeof UpdateBroadcastRequestSchema>

export const UpdateBroadcastResponseDataSchema = v.pipe(
  v.object({
    broadcast_id: v.pipe(v.string(), v.description('Broadcast id; the same as `id`.')),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id.')),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    live_category_id: v.optional(
      v.pipe(v.string(), v.description("The broadcast's live category. Missing when it has none.")),
    ),
    media_key: v.optional(v.pipe(v.string(), v.description('Media key of the broadcast.'))),
    share_url: v.pipe(v.string(), v.description("The broadcast's watch page.")),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.pipe(v.string(), v.description('Broadcast state, `RUNNING` once live.')),
    title: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    tweet_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateBroadcastResponseData' }),
)

export type UpdateBroadcastResponseData = v.InferOutput<typeof UpdateBroadcastResponseDataSchema>

export const UpdateBroadcastResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateBroadcastResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateBroadcastResponse' }),
)

export type UpdateBroadcastResponse = v.InferOutput<typeof UpdateBroadcastResponseSchema>

export const UpdateBroadcastStateRequestSchema = v.pipe(
  v.object({
    chat_option: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Not allowed with `END`.')),
    ),
    locale: v.optional(v.pipe(v.string(), v.description('Not allowed with `END`.'))),
    should_not_tweet: v.optional(v.pipe(v.boolean(), v.description('Not allowed with `END`.'))),
    state: v.pipe(v.string(), v.description('`END`. `PUBLISH` is not supported.')),
    title: v.optional(v.pipe(v.string(), v.description('Not allowed with `END`.'))),
  }),
  v.metadata({ ref: 'UpdateBroadcastStateRequest' }),
)

export type UpdateBroadcastStateRequest = v.InferOutput<typeof UpdateBroadcastStateRequestSchema>

export const UpdateBroadcastStateResponseDataSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Broadcast id.')),
    state: v.pipe(v.string(), v.description('Always `ENDED`.')),
  }),
  v.metadata({ ref: 'UpdateBroadcastStateResponseData' }),
)

export type UpdateBroadcastStateResponseData = v.InferOutput<
  typeof UpdateBroadcastStateResponseDataSchema
>

export const UpdateBroadcastStateResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateBroadcastStateResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateBroadcastStateResponse' }),
)

export type UpdateBroadcastStateResponse = v.InferOutput<typeof UpdateBroadcastStateResponseSchema>

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature' }),
)

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatConversationMessageTtlActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatConversationMessageTtlActionSignatures' }),
)

export type UpdateChatConversationMessageTtlActionSignatures = v.InferOutput<
  typeof UpdateChatConversationMessageTtlActionSignaturesSchema
>

export const UpdateChatConversationMessageTtlRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(UpdateChatConversationMessageTtlActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    message_ttl_ms: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('How long new messages last, in milliseconds.'),
    ),
  }),
  v.metadata({ ref: 'UpdateChatConversationMessageTtlRequest' }),
)

export type UpdateChatConversationMessageTtlRequest = v.InferOutput<
  typeof UpdateChatConversationMessageTtlRequestSchema
>

export const UpdateChatConversationMessageTtlResponseDataSchema = v.pipe(
  v.object({
    updated: v.pipe(v.boolean(), v.description('Whether the message lifetime was set.')),
  }),
  v.metadata({ ref: 'UpdateChatConversationMessageTtlResponseData' }),
)

export type UpdateChatConversationMessageTtlResponseData = v.InferOutput<
  typeof UpdateChatConversationMessageTtlResponseDataSchema
>

export const UpdateChatConversationMessageTtlResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: UpdateChatConversationMessageTtlResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateChatConversationMessageTtlResponse' }),
)

export type UpdateChatConversationMessageTtlResponse = v.InferOutput<
  typeof UpdateChatConversationMessageTtlResponseSchema
>

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  v.pipe(
    v.object({
      message_signing_key_info_list: v.optional(
        v.pipe(
          v.array(
            UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          ),
          v.description('List of signing key information for message verification.'),
        ),
      ),
      public_key_version: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('The version of the public key used for signing.'),
      ),
      signature: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
        v.description('The signature of the message event.'),
      ),
      signature_version: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('The version of the signature algorithm.'),
      ),
      signing_public_key: v.optional(
        v.pipe(v.string(), v.description('The public key used for signing.')),
      ),
    }),
    v.metadata({
      ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature',
    }),
  )

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature =
  v.InferOutput<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatConversationScreenCaptureBlockingActionSignatures' }),
)

export type UpdateChatConversationScreenCaptureBlockingActionSignatures = v.InferOutput<
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  v.pipe(
    v.object({
      message_signing_key_info_list: v.optional(
        v.pipe(
          v.array(
            UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          ),
          v.description('List of signing key information for message verification.'),
        ),
      ),
      public_key_version: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('The version of the public key used for signing.'),
      ),
      signature: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
        v.description('The signature of the message event.'),
      ),
      signature_version: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('The version of the signature algorithm.'),
      ),
      signing_public_key: v.optional(
        v.pipe(v.string(), v.description('The public key used for signing.')),
      ),
    }),
    v.metadata({
      ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature',
    }),
  )

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature =
  v.InferOutput<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatConversationScreenCaptureDetectionActionSignatures' }),
)

export type UpdateChatConversationScreenCaptureDetectionActionSignatures = v.InferOutput<
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('At least one of `blocking`, `detection` is required.'),
  ),
  v.metadata({ ref: 'UpdateChatConversationScreenCaptureRequest' }),
)

export type UpdateChatConversationScreenCaptureRequest = v.InferOutput<
  typeof UpdateChatConversationScreenCaptureRequestSchema
>

export const UpdateChatConversationScreenCaptureResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      blocking: v.pipe(
        v.boolean(),
        v.description('The screenshot blocking setting, when changed.'),
      ),
      detection: v.pipe(
        v.boolean(),
        v.description('The screenshot detection setting, when changed.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatConversationScreenCaptureResponseData' }),
)

export type UpdateChatConversationScreenCaptureResponseData = v.InferOutput<
  typeof UpdateChatConversationScreenCaptureResponseDataSchema
>

export const UpdateChatConversationScreenCaptureResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: UpdateChatConversationScreenCaptureResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateChatConversationScreenCaptureResponse' }),
)

export type UpdateChatConversationScreenCaptureResponse = v.InferOutput<
  typeof UpdateChatConversationScreenCaptureResponseSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupActionSignaturesMessageEventSignature' }),
)

export type UpdateChatGroupActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UpdateChatGroupActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupActionSignatures' }),
)

export type UpdateChatGroupActionSignatures = v.InferOutput<
  typeof UpdateChatGroupActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  v.pipe(
    v.partial(
      v.object({
        member_id: v.pipe(
          v.string(),
          v.description('The member ID associated with this signing key.'),
        ),
        public_key_version: v.pipe(v.string(), v.description('The version of the public key.')),
        signing_public_key: v.pipe(v.string(), v.description('The signing public key.')),
      }),
    ),
    v.metadata({
      ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    }),
  )

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  v.InferOutput<
    typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema = v.pipe(
  v.object({
    message_signing_key_info_list: v.optional(
      v.pipe(
        v.array(
          UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        ),
        v.description('List of signing key information for message verification.'),
      ),
    ),
    public_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the public key used for signing.'),
    ),
    signature: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('The signature of the message event.'),
    ),
    signature_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The version of the signature algorithm.'),
    ),
    signing_public_key: v.optional(
      v.pipe(v.string(), v.description('The public key used for signing.')),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature' }),
)

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature = v.InferOutput<
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = v.pipe(
  v.object({
    encoded_message_event_detail: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9+\/=_-]+$/), v.minCodePoints(1)),
      v.description('Base64-encoded Thrift MessageEventDetail for the signed action.'),
    ),
    message_event_signature: v.pipe(
      UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema,
      v.description('Message event signature supplied with an action signature.'),
    ),
    message_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Client-generated ID of the message being signed.'),
    ),
    signature_payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Payload string the client signed; used only in server-side failure logs.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupAdminSettingsActionSignatures' }),
)

export type UpdateChatGroupAdminSettingsActionSignatures = v.InferOutput<
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]),
    v.description(
      'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
    ),
  ),
  v.metadata({ ref: 'UpdateChatGroupAdminSettingsRequest' }),
)

export type UpdateChatGroupAdminSettingsRequest = v.InferOutput<
  typeof UpdateChatGroupAdminSettingsRequestSchema
>

export const UpdateChatGroupAdminSettingsResponseDataSchema = v.pipe(
  v.object({
    updated: v.pipe(v.boolean(), v.description('Whether the admin settings were updated.')),
  }),
  v.metadata({ ref: 'UpdateChatGroupAdminSettingsResponseData' }),
)

export type UpdateChatGroupAdminSettingsResponseData = v.InferOutput<
  typeof UpdateChatGroupAdminSettingsResponseDataSchema
>

export const UpdateChatGroupAdminSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: UpdateChatGroupAdminSettingsResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'UpdateChatGroupAdminSettingsResponse' }),
)

export type UpdateChatGroupAdminSettingsResponse = v.InferOutput<
  typeof UpdateChatGroupAdminSettingsResponseSchema
>

export const UpdateChatGroupConversationParticipantKeysSchema = v.pipe(
  v.object({
    encrypted_conversation_key: v.pipe(
      v.string(),
      v.description("Conversation key encrypted with this participant's public key."),
    ),
    public_key_version: v.pipe(
      v.string(),
      v.description("Version of the participant's public key used for encryption."),
    ),
    user_id: v.pipe(v.string(), v.description('Participant user ID.')),
  }),
  v.metadata({ ref: 'UpdateChatGroupConversationParticipantKeys' }),
)

export type UpdateChatGroupConversationParticipantKeys = v.InferOutput<
  typeof UpdateChatGroupConversationParticipantKeysSchema
>

export const UpdateChatGroupRotatedPmkBundleSchema = v.pipe(
  v.object({
    base64_encoded_encrypted_edit_message_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
        ),
      ),
    ),
    base64_encoded_encrypted_message_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
        ),
      ),
    ),
    base64_encoded_encrypted_pmk: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
        ),
      ),
    ),
    message_sequence_id: v.pipe(
      v.string(),
      v.description('Sequence ID of the message the key belongs to.'),
    ),
    pme_sequence_id: v.optional(
      v.pipe(v.string(), v.description("Sequence ID of the key's origin event.")),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupRotatedPmkBundle' }),
)

export type UpdateChatGroupRotatedPmkBundle = v.InferOutput<
  typeof UpdateChatGroupRotatedPmkBundleSchema
>

export const UpdateChatGroupRequestSchema = v.pipe(
  v.strictObject({
    action_signatures: v.optional(
      v.pipe(
        v.array(UpdateChatGroupActionSignaturesSchema),
        v.description('Signatures for this action, forwarded in the order they are sent.'),
      ),
    ),
    base64_encoded_key_rotation: v.optional(
      v.pipe(v.string(), v.description('Base64-encoded key rotation payload.')),
    ),
    conversation_key_version: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Version of the conversation key the values are encrypted with.'),
    ),
    conversation_participant_keys: v.optional(
      v.pipe(
        v.array(UpdateChatGroupConversationParticipantKeysSchema),
        v.description('Encrypted conversation keys for each participant.'),
      ),
    ),
    group_avatar_url: v.optional(v.pipe(v.string(), v.description('Encrypted group avatar URL.'))),
    group_description: v.optional(
      v.pipe(v.string(), v.description('Encrypted group description.')),
    ),
    group_name: v.optional(v.pipe(v.string(), v.description('Encrypted group name.'))),
    modified_fields: v.pipe(
      v.pipe(
        v.array(v.picklist(['group_name', 'group_avatar_url', 'group_description'])),
        v.minLength(1),
      ),
      v.description('The group values this request changes.'),
    ),
    rotated_pmk_bundle: v.optional(
      v.pipe(
        v.array(UpdateChatGroupRotatedPmkBundleSchema),
        v.description('Pin keys re-wrapped with the rotated conversation key.'),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateChatGroupRequest' }),
)

export type UpdateChatGroupRequest = v.InferOutput<typeof UpdateChatGroupRequestSchema>

export const UpdateChatGroupResponseDataSchema = v.pipe(
  v.object({
    conversation_key_change_sequence_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Sequence ID of the key change, when the edit rotated the key.'),
      ),
    ),
    updated: v.pipe(v.boolean(), v.description('Whether the group was updated.')),
  }),
  v.metadata({ ref: 'UpdateChatGroupResponseData' }),
)

export type UpdateChatGroupResponseData = v.InferOutput<typeof UpdateChatGroupResponseDataSchema>

export const UpdateChatGroupResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateChatGroupResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateChatGroupResponse' }),
)

export type UpdateChatGroupResponse = v.InferOutput<typeof UpdateChatGroupResponseSchema>

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      accept_calls_from_addressbook: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from address-book contacts.'),
      ),
      accept_calls_from_everyone: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from anyone.'),
      ),
      accept_calls_from_following: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from accounts they follow.'),
      ),
      accept_calls_from_verified: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from verified accounts.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsAvSettingsAvCallPermissions' }),
)

export type UpdateChatSettingsAvSettingsAvCallPermissions = v.InferOutput<
  typeof UpdateChatSettingsAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsAvSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      av_call_permissions: v.pipe(
        UpdateChatSettingsAvSettingsAvCallPermissionsSchema,
        v.description('Who may place audio or video calls to the user.'),
      ),
      has_av_calls_enabled: v.pipe(
        v.boolean(),
        v.description('Whether audio and video calls are enabled.'),
      ),
      has_enhanced_call_privacy_enabled: v.pipe(
        v.boolean(),
        v.description('Whether enhanced call privacy is enabled.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsAvSettings' }),
)

export type UpdateChatSettingsAvSettings = v.InferOutput<typeof UpdateChatSettingsAvSettingsSchema>

export const UpdateChatSettingsRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any(), v.any(), v.any(), v.any()]),
    v.description(
      'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
    ),
  ),
  v.metadata({ ref: 'UpdateChatSettingsRequest' }),
)

export type UpdateChatSettingsRequest = v.InferOutput<typeof UpdateChatSettingsRequestSchema>

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      accept_calls_from_addressbook: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from address-book contacts.'),
      ),
      accept_calls_from_everyone: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from anyone.'),
      ),
      accept_calls_from_following: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from accounts they follow.'),
      ),
      accept_calls_from_verified: v.pipe(
        v.boolean(),
        v.description('Whether the user accepts calls from verified accounts.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsResponseDataAvSettingsAvCallPermissions' }),
)

export type UpdateChatSettingsResponseDataAvSettingsAvCallPermissions = v.InferOutput<
  typeof UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsResponseDataAvSettingsSchema = v.pipe(
  v.partial(
    v.strictObject({
      av_call_permissions: v.pipe(
        UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema,
        v.description('Who may place audio or video calls to the user.'),
      ),
      has_av_calls_enabled: v.pipe(
        v.boolean(),
        v.description('Whether audio and video calls are enabled.'),
      ),
      has_enhanced_call_privacy_enabled: v.pipe(
        v.boolean(),
        v.description('Whether enhanced call privacy is enabled.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsResponseDataAvSettings' }),
)

export type UpdateChatSettingsResponseDataAvSettings = v.InferOutput<
  typeof UpdateChatSettingsResponseDataAvSettingsSchema
>

export const UpdateChatSettingsResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      allow_dms_from: v.pipe(
        v.picklist(['all', 'verified', 'following']),
        v.description(
          "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
        ),
      ),
      always_allow_dms_from_subscribers: v.pipe(
        v.boolean(),
        v.description(
          "Whether the user's subscribers can always message them regardless of allow_dms_from.",
        ),
      ),
      av_settings: v.pipe(
        UpdateChatSettingsResponseDataAvSettingsSchema,
        v.description('Audio and video call settings.'),
      ),
      dm_quality_filter: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description(
          'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
        ),
      ),
      dm_receipt_settings: v.pipe(
        v.picklist(['all_enabled', 'all_disabled']),
        v.description(
          'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsResponseData' }),
)

export type UpdateChatSettingsResponseData = v.InferOutput<
  typeof UpdateChatSettingsResponseDataSchema
>

export const UpdateChatSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateChatSettingsResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateChatSettingsResponse' }),
)

export type UpdateChatSettingsResponse = v.InferOutput<typeof UpdateChatSettingsResponseSchema>

export const UpdateListsRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('New description for the List (up to 100 characters).'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
        v.description('New name for the List (1-25 characters).'),
      ),
      private: v.pipe(v.boolean(), v.description('Whether the List is private.')),
    }),
  ),
  v.metadata({ ref: 'UpdateListsRequest' }),
)

export type UpdateListsRequest = v.InferOutput<typeof UpdateListsRequestSchema>

export const UpdateListsResponseDataSchema = v.pipe(
  v.object({
    updated: v.pipe(v.boolean(), v.description('Indicates whether the List was updated.')),
  }),
  v.metadata({ ref: 'UpdateListsResponseData' }),
)

export type UpdateListsResponseData = v.InferOutput<typeof UpdateListsResponseDataSchema>

export const UpdateListsResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateListsResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateListsResponse' }),
)

export type UpdateListsResponse = v.InferOutput<typeof UpdateListsResponseSchema>

export const UpdateMediaInLibraryMonetizationSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_countries: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[A-Za-z]{2}$/))),
        v.description(
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
        ),
      ),
      blocked_advertiser_category_ids: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
        ),
      ),
      blocked_advertiser_ids: v.pipe(
        v.array(v.string()),
        v.description('Advertiser account ids whose ads may not run against the video.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
        ),
      ),
      program_id: v.pipe(
        v.string(),
        v.description(
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
        ),
      ),
      video_category_ids: v.pipe(
        v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(2)),
        v.description(
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateMediaInLibraryMonetization' }),
)

export type UpdateMediaInLibraryMonetization = v.InferOutput<
  typeof UpdateMediaInLibraryMonetizationSchema
>

export const UpdateMediaInLibraryRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('Description shown with the video in the player card.'),
      ),
      label: v.pipe(v.string(), v.description('Label of the item in the library.')),
      monetization: v.pipe(
        UpdateMediaInLibraryMonetizationSchema,
        v.description('Monetization settings. Videos only.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the item in the library.')),
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description('Title shown with the video in the player card.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateMediaInLibraryRequest' }),
)

export type UpdateMediaInLibraryRequest = v.InferOutput<typeof UpdateMediaInLibraryRequestSchema>

export const UpdateMediaInLibraryResponseDataSchema = v.pipe(
  v.object({
    updated: v.pipe(v.boolean(), v.description('Whether the library item was updated.')),
  }),
  v.metadata({ ref: 'UpdateMediaInLibraryResponseData' }),
)

export type UpdateMediaInLibraryResponseData = v.InferOutput<
  typeof UpdateMediaInLibraryResponseDataSchema
>

export const UpdateMediaInLibraryResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateMediaInLibraryResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateMediaInLibraryResponse' }),
)

export type UpdateMediaInLibraryResponse = v.InferOutput<typeof UpdateMediaInLibraryResponseSchema>

export const UpdateRulesAddSchema = v.pipe(
  v.strictObject({
    tag: v.optional(
      v.pipe(v.string(), v.description('Optional caller-defined label for the rule.')),
    ),
    value: v.pipe(v.string(), v.description('Rule filter expression.')),
  }),
  v.metadata({ ref: 'UpdateRulesAdd' }),
)

export type UpdateRulesAdd = v.InferOutput<typeof UpdateRulesAddSchema>

export const UpdateRulesDeleteSchema = v.pipe(
  v.partial(
    v.strictObject({
      ids: v.pipe(
        v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
        v.description('Rule ids (Snowflake external ids) to delete.'),
      ),
      values: v.pipe(v.array(v.string()), v.description('Rule values to delete.')),
    }),
  ),
  v.metadata({ ref: 'UpdateRulesDelete' }),
)

export type UpdateRulesDelete = v.InferOutput<typeof UpdateRulesDeleteSchema>

export const UpdateRulesRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      add: v.pipe(v.array(UpdateRulesAddSchema), v.description('Rules to add.')),
      delete: v.pipe(UpdateRulesDeleteSchema, v.description('Rules to delete by id or by value.')),
    }),
  ),
  v.metadata({ ref: 'UpdateRulesRequest' }),
)

export type UpdateRulesRequest = v.InferOutput<typeof UpdateRulesRequestSchema>

export const UpdateRulesResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Unique identifier of the rule.')),
      tag: v.pipe(v.string(), v.description('Optional caller-defined label for the rule.')),
      value: v.pipe(v.string(), v.description("The rule's filter expression.")),
    }),
  ),
  v.metadata({ ref: 'UpdateRulesResponseData' }),
)

export type UpdateRulesResponseData = v.InferOutput<typeof UpdateRulesResponseDataSchema>

export const UpdateRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UpdateRulesResponseDataSchema),
      errors: v.array(ProblemSchema),
      meta: v.partial(v.object({ sent: v.string(), summary: v.object({}) })),
    }),
  ),
  v.metadata({ ref: 'UpdateRulesResponse' }),
)

export type UpdateRulesResponse = v.InferOutput<typeof UpdateRulesResponseSchema>

export const UpdateScheduledBroadcastRequestSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(v.pipe(v.boolean(), v.description('Enable replay.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description.'))),
    is_locked: v.optional(v.pipe(v.boolean(), v.description('Lock the broadcast.'))),
    locale: v.optional(v.pipe(v.string(), v.description('Locale.'))),
    manual_publish: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, do not auto-publish at start; call POST .../live when ready.'),
      ),
    ),
    roll_forward: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Deprecated: recurring schedules are being retired and `true` will be rejected.',
        ),
      ),
    ),
    scheduled_broadcast_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Numeric scheduler id from create/list/get.'),
    ),
    scheduled_end_ms: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('End time, ms since Unix epoch (decimal string).'),
    ),
    scheduled_start_ms: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('Start time, ms since Unix epoch (decimal string).'),
    ),
    source_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
        ),
      ),
    ),
    thumbnail_media_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
        v.description('Pre-live slate media id (numeric string).'),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title / status text.'))),
  }),
  v.metadata({ ref: 'UpdateScheduledBroadcastRequest' }),
)

export type UpdateScheduledBroadcastRequest = v.InferOutput<
  typeof UpdateScheduledBroadcastRequestSchema
>

export const UpdateScheduledBroadcastResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      available_for_replay: v.pipe(v.boolean(), v.description('Whether replay is enabled.')),
      broadcast_id: v.pipe(
        v.string(),
        v.description('Alphanumeric broadcast id (path `:id` for get/update/delete/live).'),
      ),
      chat_option: v.pipe(
        v.string(),
        v.description(
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
        ),
      ),
      description: v.pipe(v.string(), v.description('Optional description.')),
      locale: v.pipe(v.string(), v.description('Optional locale.')),
      manual_publish: v.pipe(
        v.boolean(),
        v.description(
          'When true, coordinator will not auto-publish; call POST .../live when ready.',
        ),
      ),
      recurring_schedule_id: v.pipe(
        v.string(),
        v.description('Deprecated: always null for new schedules.'),
      ),
      scheduled_broadcast_id: v.pipe(
        v.string(),
        v.description('Numeric scheduler id. Required in the update request body.'),
      ),
      scheduled_end_ms: v.pipe(
        v.string(),
        v.description('Scheduled end, milliseconds since Unix epoch (decimal string).'),
      ),
      scheduled_start_ms: v.pipe(
        v.string(),
        v.description('Scheduled start, milliseconds since Unix epoch (decimal string).'),
      ),
      source_id: v.pipe(
        v.string(),
        v.description(
          'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
        ),
      ),
      telecast_id: v.pipe(v.string(), v.description('Deprecated: always null for new schedules.')),
      thumbnail_media_id: v.pipe(v.string(), v.description('Optional pre-live slate media id.')),
      title: v.pipe(v.string(), v.description('Broadcast title / status text.')),
    }),
  ),
  v.metadata({ ref: 'UpdateScheduledBroadcastResponseData' }),
)

export type UpdateScheduledBroadcastResponseData = v.InferOutput<
  typeof UpdateScheduledBroadcastResponseDataSchema
>

export const UpdateScheduledBroadcastResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateScheduledBroadcastResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateScheduledBroadcastResponse' }),
)

export type UpdateScheduledBroadcastResponse = v.InferOutput<
  typeof UpdateScheduledBroadcastResponseSchema
>

export const UpdateScheduledCallRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]),
    v.description(
      'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
    ),
  ),
  v.metadata({ ref: 'UpdateScheduledCallRequest' }),
)

export type UpdateScheduledCallRequest = v.InferOutput<typeof UpdateScheduledCallRequestSchema>

export const UpdateScheduledCallResponseDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      updated: v.pipe(v.boolean(), v.description('Whether the scheduled call was changed.')),
    }),
  ),
  v.metadata({ ref: 'UpdateScheduledCallResponseData' }),
)

export type UpdateScheduledCallResponseData = v.InferOutput<
  typeof UpdateScheduledCallResponseDataSchema
>

export const UpdateScheduledCallResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateScheduledCallResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateScheduledCallResponse' }),
)

export type UpdateScheduledCallResponse = v.InferOutput<typeof UpdateScheduledCallResponseSchema>

export const UpdateSourceRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('New label for the source.'),
    ),
  }),
  v.metadata({ ref: 'UpdateSourceRequest' }),
)

export type UpdateSourceRequest = v.InferOutput<typeof UpdateSourceRequestSchema>

export const UpdateSourceResponseDataSchema = v.pipe(
  v.object({
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
      ),
    ),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
        ),
      ),
    ),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('Ingest URL.'))),
    rtmps_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateSourceResponseData' }),
)

export type UpdateSourceResponseData = v.InferOutput<typeof UpdateSourceResponseDataSchema>

export const UpdateSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateSourceResponse' }),
)

export type UpdateSourceResponse = v.InferOutput<typeof UpdateSourceResponseSchema>

export const UpdateUserBroadcastStateRequestSchema = v.pipe(
  v.object({
    chat_option: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
        ),
      ),
    ),
    locale: v.optional(v.pipe(v.string(), v.description('Broadcast language. `PUBLISH` only.'))),
    should_not_tweet: v.optional(
      v.pipe(
        v.union([v.boolean(), v.string(), v.pipe(v.number(), v.integer())]),
        v.description(
          'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
        ),
      ),
    ),
    state: v.pipe(v.string(), v.description('`PUBLISH` or `END`.')),
    title: v.optional(v.pipe(v.string(), v.description('Broadcast title. `PUBLISH` only.'))),
  }),
  v.metadata({ ref: 'UpdateUserBroadcastStateRequest' }),
)

export type UpdateUserBroadcastStateRequest = v.InferOutput<
  typeof UpdateUserBroadcastStateRequestSchema
>

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = v.pipe(
  v.strictObject({
    available_for_replay: v.optional(
      v.pipe(v.boolean(), v.description('Whether a replay is available.')),
    ),
    broadcast_id: v.optional(v.pipe(v.string(), v.description('Broadcast id.'))),
    chat_option: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
      ),
    ),
    created_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Creation time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('End time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    height: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video height in pixels.')),
    ),
    id: v.pipe(v.string(), v.description('Broadcast id; equal to `broadcast_id`.')),
    image_url: v.optional(v.pipe(v.string(), v.description('Thumbnail URL.'))),
    image_url_medium: v.optional(v.pipe(v.string(), v.description('Medium thumbnail URL.'))),
    image_url_small: v.optional(v.pipe(v.string(), v.description('Small thumbnail URL.'))),
    is_high_latency: v.optional(
      v.pipe(v.boolean(), v.description('Whether the broadcast is high latency.')),
    ),
    language: v.optional(v.pipe(v.string(), v.description('Broadcast language.'))),
    media_id: v.optional(v.pipe(v.string(), v.description('Numeric media id from `media_key`.'))),
    media_key: v.optional(v.pipe(v.string(), v.description("Media key of the broadcast's video."))),
    scheduled_end_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled end time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    scheduled_start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Scheduled start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    start_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Start time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
        ),
      ),
    ),
    status: v.optional(v.pipe(v.string(), v.description('Broadcast title.'))),
    total_watched: v.optional(v.pipe(v.string(), v.description('Total viewers (decimal string).'))),
    total_watching: v.optional(
      v.pipe(v.string(), v.description('Current viewers (decimal string).')),
    ),
    tweet_id: v.optional(
      v.pipe(v.string(), v.description('Id of the Post announcing the broadcast.')),
    ),
    twitter_user_id: v.optional(v.pipe(v.string(), v.description("Owner's user id."))),
    updated_at_ms: v.optional(
      v.pipe(
        v.string(),
        v.description('Last update time, milliseconds since Unix epoch (decimal string).'),
      ),
    ),
    width: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Video width in pixels.')),
    ),
  }),
  v.metadata({ ref: 'UpdateUserBroadcastStateResponseDataBroadcast' }),
)

export type UpdateUserBroadcastStateResponseDataBroadcast = v.InferOutput<
  typeof UpdateUserBroadcastStateResponseDataBroadcastSchema
>

export const UpdateUserBroadcastStateResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      broadcast: v.pipe(
        UpdateUserBroadcastStateResponseDataBroadcastSchema,
        v.description('The published broadcast, on `PUBLISH`.'),
      ),
      success: v.pipe(v.boolean(), v.description('`true` once `END` succeeds.')),
      tweet_error: v.pipe(
        v.string(),
        v.description(
          'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateUserBroadcastStateResponseData' }),
)

export type UpdateUserBroadcastStateResponseData = v.InferOutput<
  typeof UpdateUserBroadcastStateResponseDataSchema
>

export const UpdateUserBroadcastStateResponseSchema = v.pipe(
  v.partial(
    v.object({ data: UpdateUserBroadcastStateResponseDataSchema, errors: v.array(ProblemSchema) }),
  ),
  v.metadata({ ref: 'UpdateUserBroadcastStateResponse' }),
)

export type UpdateUserBroadcastStateResponse = v.InferOutput<
  typeof UpdateUserBroadcastStateResponseSchema
>

export const UpdateUserSourceRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('New label for the source.'),
    ),
  }),
  v.metadata({ ref: 'UpdateUserSourceRequest' }),
)

export type UpdateUserSourceRequest = v.InferOutput<typeof UpdateUserSourceRequestSchema>

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'UpdateUserSourceResponseDataSourceCreationOrigin' }),
)

export type UpdateUserSourceResponseDataSourceCreationOrigin = v.InferOutput<
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema
>

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name, e.g. `PublicApi`.')),
      original_name: v.pipe(v.string(), v.description('Upper-case name, e.g. `PUBLIC_API`.')),
      value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric value.')),
    }),
  ),
  v.metadata({ ref: 'UpdateUserSourceResponseDataSourceVideoService' }),
)

export type UpdateUserSourceResponseDataSourceVideoService = v.InferOutput<
  typeof UpdateUserSourceResponseDataSourceVideoServiceSchema
>

export const UpdateUserSourceResponseDataSourceSchema = v.pipe(
  v.strictObject({
    creation_origin: v.optional(
      v.pipe(
        UpdateUserSourceResponseDataSourceCreationOriginSchema,
        v.description(
          'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
        ),
      ),
    ),
    creation_time: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Creation time, ms since Unix epoch.')),
    ),
    id: v.pipe(v.string(), v.description('Source id; also the RTMP stream key.')),
    is360: v.optional(v.pipe(v.boolean(), v.description('Whether the source streams 360° video.'))),
    is_stream_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether an encoder is currently sending video to the source.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Label for the source.'))),
    owner_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
        ),
      ),
    ),
    rtmp_region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
        ),
      ),
    ),
    rtmp_stream_key: v.optional(v.pipe(v.string(), v.description('Stream key; equal to `id`.'))),
    rtmp_url: v.optional(v.pipe(v.string(), v.description('RTMP ingest URL.'))),
    rtmps_url: v.optional(v.pipe(v.string(), v.description('RTMPS ingest URL (port 443).'))),
    video_service: v.optional(
      v.pipe(
        UpdateUserSourceResponseDataSourceVideoServiceSchema,
        v.description(
          'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'UpdateUserSourceResponseDataSource' }),
)

export type UpdateUserSourceResponseDataSource = v.InferOutput<
  typeof UpdateUserSourceResponseDataSourceSchema
>

export const UpdateUserSourceResponseDataSchema = v.pipe(
  v.object({ source: UpdateUserSourceResponseDataSourceSchema }),
  v.metadata({ ref: 'UpdateUserSourceResponseData' }),
)

export type UpdateUserSourceResponseData = v.InferOutput<typeof UpdateUserSourceResponseDataSchema>

export const UpdateUserSourceResponseSchema = v.pipe(
  v.partial(v.object({ data: UpdateUserSourceResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UpdateUserSourceResponse' }),
)

export type UpdateUserSourceResponse = v.InferOutput<typeof UpdateUserSourceResponseSchema>

export const UploadComplianceJobSubmissionRequestSchema = v.pipe(
  v.strictObject({
    submission: v.pipe(
      v.file(),
      v.description('The newline-delimited ID file, forwarded verbatim.'),
    ),
  }),
  v.metadata({ ref: 'UploadComplianceJobSubmissionRequest' }),
)

export type UploadComplianceJobSubmissionRequest = v.InferOutput<
  typeof UploadComplianceJobSubmissionRequestSchema
>

export const UploadComplianceJobSubmissionResponseSchema = v.pipe(
  v.partial(v.object({ data: ComplianceJobSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UploadComplianceJobSubmissionResponse' }),
)

export type UploadComplianceJobSubmissionResponse = v.InferOutput<
  typeof UploadComplianceJobSubmissionResponseSchema
>

export const UsersIdBlockRequestSchema = v.pipe(
  v.strictObject({ target_user_id: v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)) }),
  v.metadata({ ref: 'UsersIdBlockRequest' }),
)

export type UsersIdBlockRequest = v.InferOutput<typeof UsersIdBlockRequestSchema>

export const UsersIdBlockResponseDataSchema = v.pipe(
  v.object({
    blocking: v.pipe(
      v.boolean(),
      v.description('Indicates whether the user is blocked by the source user.'),
    ),
  }),
  v.metadata({ ref: 'UsersIdBlockResponseData' }),
)

export type UsersIdBlockResponseData = v.InferOutput<typeof UsersIdBlockResponseDataSchema>

export const UsersIdBlockResponseSchema = v.pipe(
  v.partial(v.object({ data: UsersIdBlockResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UsersIdBlockResponse' }),
)

export type UsersIdBlockResponse = v.InferOutput<typeof UsersIdBlockResponseSchema>

export const UsersIdUnblockResponseDataSchema = v.pipe(
  v.object({
    blocking: v.pipe(
      v.boolean(),
      v.description('Indicates whether the source User is blocking the target User.'),
    ),
  }),
  v.metadata({ ref: 'UsersIdUnblockResponseData' }),
)

export type UsersIdUnblockResponseData = v.InferOutput<typeof UsersIdUnblockResponseDataSchema>

export const UsersIdUnblockResponseSchema = v.pipe(
  v.partial(v.object({ data: UsersIdUnblockResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'UsersIdUnblockResponse' }),
)

export type UsersIdUnblockResponse = v.InferOutput<typeof UsersIdUnblockResponseSchema>

export const ValidateAccountActivitySubscriptionResponseDataSchema = v.pipe(
  v.object({
    subscribed: v.pipe(v.boolean(), v.description('Whether the user has an active subscription.')),
  }),
  v.metadata({ ref: 'ValidateAccountActivitySubscriptionResponseData' }),
)

export type ValidateAccountActivitySubscriptionResponseData = v.InferOutput<
  typeof ValidateAccountActivitySubscriptionResponseDataSchema
>

export const ValidateAccountActivitySubscriptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: ValidateAccountActivitySubscriptionResponseDataSchema,
      errors: v.array(ProblemSchema),
    }),
  ),
  v.metadata({ ref: 'ValidateAccountActivitySubscriptionResponse' }),
)

export type ValidateAccountActivitySubscriptionResponse = v.InferOutput<
  typeof ValidateAccountActivitySubscriptionResponseSchema
>

export const ValidateWebhooksResponseDataSchema = v.pipe(
  v.object({
    valid: v.pipe(
      v.boolean(),
      v.description('Indicates whether the CRC validation check was triggered.'),
    ),
  }),
  v.metadata({ ref: 'ValidateWebhooksResponseData' }),
)

export type ValidateWebhooksResponseData = v.InferOutput<typeof ValidateWebhooksResponseDataSchema>

export const ValidateWebhooksResponseSchema = v.pipe(
  v.partial(v.object({ data: ValidateWebhooksResponseDataSchema, errors: v.array(ProblemSchema) })),
  v.metadata({ ref: 'ValidateWebhooksResponse' }),
)

export type ValidateWebhooksResponse = v.InferOutput<typeof ValidateWebhooksResponseSchema>

export const WebhookConfigIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
    v.description('Unique identifier of a WebhookConfig'),
  ),
  v.metadata({ ref: 'WebhookConfigId' }),
)

export type WebhookConfigId = v.InferOutput<typeof WebhookConfigIdSchema>

export const AnalyticsFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Analytics object.'),
  ),
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('author_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const BroadcastChatMessageFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a BroadcastChatMessage object.'),
  ),
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('user_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const BroadcastChatMuteFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.literal('end_at_ms')),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a BroadcastChatMute object.'),
  ),
)
export const BroadcastFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Broadcast object.'),
  ),
)
export const CallExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('host_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const CallFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'conversation_id',
          'created_at',
          'id',
          'join_policy',
          'join_url',
          'participant_count',
          'title',
          'viewer_may_join',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Call object.'),
  ),
)
export const ChatConversationExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['admin_ids', 'member_ids', 'participant_ids'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const ChatConversationFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatConversation object.'),
  ),
)
export const ChatGroupInviteFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatGroupInvite object.'),
  ),
)
export const ChatMessageEventFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatMessageEvent object.'),
  ),
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'conversation_id',
          'conversation_key_events',
          'has_more_events',
          'message_events',
          'message_request_state',
          'participant_id',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatMessageRequestDetail object.'),
  ),
)
export const ChatMessageRequestFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'conversation_id',
          'conversation_key_events',
          'encoded_message_create_event',
          'has_more_events',
          'message_events',
          'sender_id',
          'sender_recently_modified_profile',
          'social_proof_user_ids',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatMessageRequest object.'),
  ),
)
export const ChatPinnedMessageFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.literal('encoded_event')),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatPinnedMessage object.'),
  ),
)
export const ChatSettingsFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'allow_dms_from',
          'always_allow_dms_from_subscribers',
          'av_settings',
          'dm_quality_filter',
          'dm_receipt_settings',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ChatSettings object.'),
  ),
)
export const CommunityFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'access',
          'created_at',
          'description',
          'id',
          'join_policy',
          'member_count',
          'name',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Community object.'),
  ),
)
export const ComplianceJobFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ComplianceJob object.'),
  ),
)
export const ConnectionFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'client_ip',
          'connected_at',
          'disconnect_reason',
          'disconnected_at',
          'endpoint_name',
          'id',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Connection object.'),
  ),
)
export const DmEventExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'attachments.media_keys',
        'attachments.media_keys',
        'participant_ids',
        'referenced_posts',
        'sender_id',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const DmEventFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'attachments',
          'created_at',
          'dm_conversation_id',
          'entities',
          'event_type',
          'id',
          'text',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a DmEvent object.'),
  ),
)
export const ListExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('owner_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const ListFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'created_at',
          'description',
          'follower_count',
          'id',
          'member_count',
          'name',
          'private',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a List object.'),
  ),
)
export const MediaAnalyticsFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a MediaAnalytics object.'),
  ),
)
export const MediaFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Media object.'),
  ),
)
export const NewsFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a News object.'),
  ),
)
export const NoteFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['id', 'info', 'scoring_status', 'status', 'test_result'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Note object.'),
  ),
)
export const PersonalizedTrendFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['category', 'post_count', 'trend_name', 'trending_since'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a PersonalizedTrend object.'),
  ),
)
export const PlaceFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'contained_within',
          'country',
          'country_code',
          'full_name',
          'geo',
          'id',
          'name',
          'place_type',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Place object.'),
  ),
)
export const PollFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Poll object.'),
  ),
)
export const PostExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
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
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const PostFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Post object.'),
  ),
)
export const PublicKeyFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'identity_public_key_signature',
          'juicebox_config',
          'public_key',
          'public_key_version',
          'signing_public_key',
          'user_id',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a PublicKey object.'),
  ),
)
export const RulesCountFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'all_project_client_apps',
          'cap_per_client_app',
          'cap_per_project',
          'client_app_rules_count',
          'project_rules_count',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a RulesCount object.'),
  ),
)
export const ScheduledCallExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['call_id', 'invitees', 'organizer_id'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const ScheduledCallFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a ScheduledCall object.'),
  ),
)
export const SpaceExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const SpaceFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Space object.'),
  ),
)
export const TopicFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['description', 'id', 'name'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Topic object.'),
  ),
)
export const TrendFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['trend_name', 'tweet_count'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Trend object.'),
  ),
)
export const TrendLocationFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a TrendLocation object.'),
  ),
)
export const UsageFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'cap_reset_day',
          'daily_client_app_usage',
          'daily_project_usage',
          'project_cap',
          'project_id',
          'project_usage',
        ]),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a Usage object.'),
  ),
)
export const UserExpansionsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['affiliation', 'most_recent_post_id', 'pinned_post_id'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
)
export const UserFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a User object.'),
  ),
)
export const WebhookConfigFieldsParameterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['created_at', 'id', 'url', 'valid'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('The fields available for a WebhookConfig object.'),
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
