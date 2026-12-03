import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcceptChatMessageRequestResponseDataSchema = type({
  accepted: type('boolean').describe('Whether the message request was accepted.'),
}).configure({ ref: 'AcceptChatMessageRequestResponseData' })

export type AcceptChatMessageRequestResponseData =
  typeof AcceptChatMessageRequestResponseDataSchema.infer

export const ResourceNotFoundProblemSchema = type({
  detail: 'string',
  'parameter?': 'string',
  'resource_id?': 'string',
  resource_type: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/resource-not-found'",
  'value?': 'string',
}).configure({ ref: 'ResourceNotFoundProblem' })

export type ResourceNotFoundProblem = typeof ResourceNotFoundProblemSchema.infer

export const InvalidRequestProblemSchema = type({
  detail: 'string',
  'parameter?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/invalid-request'",
  'value?': 'string',
}).configure({ ref: 'InvalidRequestProblem' })

export type InvalidRequestProblem = typeof InvalidRequestProblemSchema.infer

export const NotAuthorizedForResourceProblemSchema = type({
  detail: 'string',
  'parameter?': 'string',
  'resource_id?': 'string',
  resource_type: 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/not-authorized-for-resource'",
  'value?': 'string',
}).configure({ ref: 'NotAuthorizedForResourceProblem' })

export type NotAuthorizedForResourceProblem = typeof NotAuthorizedForResourceProblemSchema.infer

export const NotAuthorizedForFieldProblemSchema = type({
  detail: 'string',
  field: 'string',
  'parameter?': 'string',
  'resource_id?': 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/not-authorized-for-field'",
  'value?': 'string',
}).configure({ ref: 'NotAuthorizedForFieldProblem' })

export type NotAuthorizedForFieldProblem = typeof NotAuthorizedForFieldProblemSchema.infer

export const FieldUnauthorizedProblemSchema = type({
  detail: 'string',
  field: 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/field-unauthorized'",
}).configure({ ref: 'FieldUnauthorizedProblem' })

export type FieldUnauthorizedProblem = typeof FieldUnauthorizedProblemSchema.infer

export const FieldHydrationFailureProblemSchema = type({
  detail: 'string',
  field: 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/field-hydration-failure'",
}).configure({ ref: 'FieldHydrationFailureProblem' })

export type FieldHydrationFailureProblem = typeof FieldHydrationFailureProblemSchema.infer

export const ResourceUnavailableProblemSchema = type({
  detail: 'string',
  'resource_id?': 'string',
  resource_type: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/resource-unavailable'",
}).configure({ ref: 'ResourceUnavailableProblem' })

export type ResourceUnavailableProblem = typeof ResourceUnavailableProblemSchema.infer

export const DisallowedResourceProblemSchema = type({
  detail: 'string',
  'resource_id?': 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/disallowed-resource'",
}).configure({ ref: 'DisallowedResourceProblem' })

export type DisallowedResourceProblem = typeof DisallowedResourceProblemSchema.infer

export const RecipientNotMessageableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/recipient-not-messageable'",
}).configure({ ref: 'RecipientNotMessageableProblem' })

export type RecipientNotMessageableProblem = typeof RecipientNotMessageableProblemSchema.infer

export const InternalErrorProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/internal-error'",
}).configure({ ref: 'InternalErrorProblem' })

export type InternalErrorProblem = typeof InternalErrorProblemSchema.infer

export const ChatPermissionsUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/chat-permissions-unavailable'",
}).configure({ ref: 'ChatPermissionsUnavailableProblem' })

export type ChatPermissionsUnavailableProblem = typeof ChatPermissionsUnavailableProblemSchema.infer

export const EncryptionRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/encryption-required'",
}).configure({ ref: 'EncryptionRequiredProblem' })

export type EncryptionRequiredProblem = typeof EncryptionRequiredProblemSchema.infer

export const MessageRequestNotSupportedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/message-request-not-supported'",
}).configure({ ref: 'MessageRequestNotSupportedProblem' })

export type MessageRequestNotSupportedProblem = typeof MessageRequestNotSupportedProblemSchema.infer

export const RecipientXchatSetupRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/recipient-xchat-setup-required'",
}).configure({ ref: 'RecipientXchatSetupRequiredProblem' })

export type RecipientXchatSetupRequiredProblem =
  typeof RecipientXchatSetupRequiredProblemSchema.infer

export const UnencryptedSendNotAllowedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/unencrypted-send-not-allowed'",
}).configure({ ref: 'UnencryptedSendNotAllowedProblem' })

export type UnencryptedSendNotAllowedProblem = typeof UnencryptedSendNotAllowedProblemSchema.infer

export const XchatSetupRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/xchat-setup-required'",
}).configure({ ref: 'XchatSetupRequiredProblem' })

export type XchatSetupRequiredProblem = typeof XchatSetupRequiredProblemSchema.infer

export const DmBadAttachmentProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-attachment'",
}).configure({ ref: 'DmBadAttachmentProblem' })

export type DmBadAttachmentProblem = typeof DmBadAttachmentProblemSchema.infer

export const DmBadCtaProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-cta'",
}).configure({ ref: 'DmBadCtaProblem' })

export type DmBadCtaProblem = typeof DmBadCtaProblemSchema.infer

export const DmBadCustomProfileProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-custom-profile'",
}).configure({ ref: 'DmBadCustomProfileProblem' })

export type DmBadCustomProfileProblem = typeof DmBadCustomProfileProblemSchema.infer

export const DmBadMediaProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-media'",
}).configure({ ref: 'DmBadMediaProblem' })

export type DmBadMediaProblem = typeof DmBadMediaProblemSchema.infer

export const DmBadQuickReplyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-quick-reply'",
}).configure({ ref: 'DmBadQuickReplyProblem' })

export type DmBadQuickReplyProblem = typeof DmBadQuickReplyProblemSchema.infer

export const DmBadUrlProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-url'",
}).configure({ ref: 'DmBadUrlProblem' })

export type DmBadUrlProblem = typeof DmBadUrlProblemSchema.infer

export const DmConversationNameTooLongProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-conversation-name-too-long'",
}).configure({ ref: 'DmConversationNameTooLongProblem' })

export type DmConversationNameTooLongProblem = typeof DmConversationNameTooLongProblemSchema.infer

export const DmConversationNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-conversation-not-found'",
}).configure({ ref: 'DmConversationNotFoundProblem' })

export type DmConversationNotFoundProblem = typeof DmConversationNotFoundProblemSchema.infer

export const DmDuplicateProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-duplicate'",
}).configure({ ref: 'DmDuplicateProblem' })

export type DmDuplicateProblem = typeof DmDuplicateProblemSchema.infer

export const DmInactiveDeviceProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-inactive-device'",
}).configure({ ref: 'DmInactiveDeviceProblem' })

export type DmInactiveDeviceProblem = typeof DmInactiveDeviceProblemSchema.infer

export const DmNotDeliveredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-delivered'",
}).configure({ ref: 'DmNotDeliveredProblem' })

export type DmNotDeliveredProblem = typeof DmNotDeliveredProblemSchema.infer

export const DmNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-found'",
}).configure({ ref: 'DmNotFoundProblem' })

export type DmNotFoundProblem = typeof DmNotFoundProblemSchema.infer

export const DmNotOwnerProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-owner'",
}).configure({ ref: 'DmNotOwnerProblem' })

export type DmNotOwnerProblem = typeof DmNotOwnerProblemSchema.infer

export const DmParticipantNotAddedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-not-added'",
}).configure({ ref: 'DmParticipantNotAddedProblem' })

export type DmParticipantNotAddedProblem = typeof DmParticipantNotAddedProblemSchema.infer

export const DmParticipantNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-not-found'",
}).configure({ ref: 'DmParticipantNotFoundProblem' })

export type DmParticipantNotFoundProblem = typeof DmParticipantNotFoundProblemSchema.infer

export const DmParticipantRestrictedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-restricted'",
}).configure({ ref: 'DmParticipantRestrictedProblem' })

export type DmParticipantRestrictedProblem = typeof DmParticipantRestrictedProblemSchema.infer

export const DmParticipantUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-unavailable'",
}).configure({ ref: 'DmParticipantUnavailableProblem' })

export type DmParticipantUnavailableProblem = typeof DmParticipantUnavailableProblemSchema.infer

export const DmRateLimitedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-rate-limited'",
}).configure({ ref: 'DmRateLimitedProblem' })

export type DmRateLimitedProblem = typeof DmRateLimitedProblemSchema.infer

export const DmRecipientBlocksSenderProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-blocks-sender'",
}).configure({ ref: 'DmRecipientBlocksSenderProblem' })

export type DmRecipientBlocksSenderProblem = typeof DmRecipientBlocksSenderProblemSchema.infer

export const DmRecipientCannotReceiveProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-cannot-receive'",
}).configure({ ref: 'DmRecipientCannotReceiveProblem' })

export type DmRecipientCannotReceiveProblem = typeof DmRecipientCannotReceiveProblemSchema.infer

export const DmRecipientEncryptedUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'",
}).configure({ ref: 'DmRecipientEncryptedUnavailableProblem' })

export type DmRecipientEncryptedUnavailableProblem =
  typeof DmRecipientEncryptedUnavailableProblemSchema.infer

export const DmRecipientNotAcceptingProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-not-accepting'",
}).configure({ ref: 'DmRecipientNotAcceptingProblem' })

export type DmRecipientNotAcceptingProblem = typeof DmRecipientNotAcceptingProblemSchema.infer

export const DmRecipientNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-not-found'",
}).configure({ ref: 'DmRecipientNotFoundProblem' })

export type DmRecipientNotFoundProblem = typeof DmRecipientNotFoundProblemSchema.infer

export const DmRecipientRestrictsGroupsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-restricts-groups'",
}).configure({ ref: 'DmRecipientRestrictsGroupsProblem' })

export type DmRecipientRestrictsGroupsProblem = typeof DmRecipientRestrictsGroupsProblemSchema.infer

export const DmRecipientUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-unavailable'",
}).configure({ ref: 'DmRecipientUnavailableProblem' })

export type DmRecipientUnavailableProblem = typeof DmRecipientUnavailableProblemSchema.infer

export const DmRequestInProgressProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-request-in-progress'",
}).configure({ ref: 'DmRequestInProgressProblem' })

export type DmRequestInProgressProblem = typeof DmRequestInProgressProblemSchema.infer

export const DmSafetyLimitedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-safety-limited'",
}).configure({ ref: 'DmSafetyLimitedProblem' })

export type DmSafetyLimitedProblem = typeof DmSafetyLimitedProblemSchema.infer

export const DmSafetyRejectedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-safety-rejected'",
}).configure({ ref: 'DmSafetyRejectedProblem' })

export type DmSafetyRejectedProblem = typeof DmSafetyRejectedProblemSchema.infer

export const DmSenderBlocksRecipientProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-blocks-recipient'",
}).configure({ ref: 'DmSenderBlocksRecipientProblem' })

export type DmSenderBlocksRecipientProblem = typeof DmSenderBlocksRecipientProblemSchema.infer

export const DmSenderDeclinedDmsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-declined-dms'",
}).configure({ ref: 'DmSenderDeclinedDmsProblem' })

export type DmSenderDeclinedDmsProblem = typeof DmSenderDeclinedDmsProblemSchema.infer

export const DmSenderDmsClosedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-dms-closed'",
}).configure({ ref: 'DmSenderDmsClosedProblem' })

export type DmSenderDmsClosedProblem = typeof DmSenderDmsClosedProblemSchema.infer

export const DmSenderEncryptedUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-encrypted-unavailable'",
}).configure({ ref: 'DmSenderEncryptedUnavailableProblem' })

export type DmSenderEncryptedUnavailableProblem =
  typeof DmSenderEncryptedUnavailableProblemSchema.infer

export const DmSenderNotInConversationProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-in-conversation'",
}).configure({ ref: 'DmSenderNotInConversationProblem' })

export type DmSenderNotInConversationProblem = typeof DmSenderNotInConversationProblemSchema.infer

export const DmSenderNotPermittedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-permitted'",
}).configure({ ref: 'DmSenderNotPermittedProblem' })

export type DmSenderNotPermittedProblem = typeof DmSenderNotPermittedProblemSchema.infer

export const DmSenderNotVerifiedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-verified'",
}).configure({ ref: 'DmSenderNotVerifiedProblem' })

export type DmSenderNotVerifiedProblem = typeof DmSenderNotVerifiedProblemSchema.infer

export const DmSenderPhoneRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-phone-required'",
}).configure({ ref: 'DmSenderPhoneRequiredProblem' })

export type DmSenderPhoneRequiredProblem = typeof DmSenderPhoneRequiredProblemSchema.infer

export const DmSenderReadOnlyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-read-only'",
}).configure({ ref: 'DmSenderReadOnlyProblem' })

export type DmSenderReadOnlyProblem = typeof DmSenderReadOnlyProblemSchema.infer

export const DmSenderUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-unavailable'",
}).configure({ ref: 'DmSenderUnavailableProblem' })

export type DmSenderUnavailableProblem = typeof DmSenderUnavailableProblemSchema.infer

export const DmTextEmptyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-text-empty'",
}).configure({ ref: 'DmTextEmptyProblem' })

export type DmTextEmptyProblem = typeof DmTextEmptyProblemSchema.infer

export const DmTextTooLongProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-text-too-long'",
}).configure({ ref: 'DmTextTooLongProblem' })

export type DmTextTooLongProblem = typeof DmTextTooLongProblemSchema.infer

export const DmTooFewParticipantsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-too-few-participants'",
}).configure({ ref: 'DmTooFewParticipantsProblem' })

export type DmTooFewParticipantsProblem = typeof DmTooFewParticipantsProblemSchema.infer

export const DmTooManyParticipantsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-too-many-participants'",
}).configure({ ref: 'DmTooManyParticipantsProblem' })

export type DmTooManyParticipantsProblem = typeof DmTooManyParticipantsProblemSchema.infer

export const DmUnsupportedMessageProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-unsupported-message'",
}).configure({ ref: 'DmUnsupportedMessageProblem' })

export type DmUnsupportedMessageProblem = typeof DmUnsupportedMessageProblemSchema.infer

export const DuplicateRuleProblemSchema = type({
  'detail?': 'string',
  'id?': 'string',
  title: 'string',
  type: "'https://api.twitter.com/2/problems/duplicate-rules'",
  value: 'string',
}).configure({ ref: 'DuplicateRuleProblem' })

export type DuplicateRuleProblem = typeof DuplicateRuleProblemSchema.infer

export const InvalidRuleProblemSchema = type({
  'detail?': 'string',
  details: 'string[]',
  title: 'string',
  type: "'https://api.twitter.com/2/problems/invalid-rules'",
  'value?': 'string',
}).configure({ ref: 'InvalidRuleProblem' })

export type InvalidRuleProblem = typeof InvalidRuleProblemSchema.infer

export const ProblemSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          ResourceNotFoundProblemSchema,
                                                                                                                        ).and(
                                                                                                                          {
                                                                                                                            type: "'https://api.x.com/2/problems/resource-not-found'",
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          InvalidRequestProblemSchema,
                                                                                                                        ).and(
                                                                                                                          {
                                                                                                                            type: "'https://api.x.com/2/problems/invalid-request'",
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        NotAuthorizedForResourceProblemSchema,
                                                                                                                      ).and(
                                                                                                                        {
                                                                                                                          type: "'https://api.x.com/2/problems/not-authorized-for-resource'",
                                                                                                                        },
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      NotAuthorizedForFieldProblemSchema,
                                                                                                                    ).and(
                                                                                                                      {
                                                                                                                        type: "'https://api.x.com/2/problems/not-authorized-for-field'",
                                                                                                                      },
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    FieldUnauthorizedProblemSchema,
                                                                                                                  ).and(
                                                                                                                    {
                                                                                                                      type: "'https://api.x.com/2/problems/field-unauthorized'",
                                                                                                                    },
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  FieldHydrationFailureProblemSchema,
                                                                                                                ).and(
                                                                                                                  {
                                                                                                                    type: "'https://api.x.com/2/problems/field-hydration-failure'",
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                ResourceUnavailableProblemSchema,
                                                                                                              ).and(
                                                                                                                {
                                                                                                                  type: "'https://api.x.com/2/problems/resource-unavailable'",
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              DisallowedResourceProblemSchema,
                                                                                                            ).and(
                                                                                                              {
                                                                                                                type: "'https://api.x.com/2/problems/disallowed-resource'",
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            RecipientNotMessageableProblemSchema,
                                                                                                          ).and(
                                                                                                            {
                                                                                                              type: "'https://api.x.com/2/problems/recipient-not-messageable'",
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          InternalErrorProblemSchema,
                                                                                                        ).and(
                                                                                                          {
                                                                                                            type: "'https://api.x.com/2/problems/internal-error'",
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        ChatPermissionsUnavailableProblemSchema,
                                                                                                      ).and(
                                                                                                        {
                                                                                                          type: "'https://api.x.com/2/problems/chat-permissions-unavailable'",
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      EncryptionRequiredProblemSchema,
                                                                                                    ).and(
                                                                                                      {
                                                                                                        type: "'https://api.x.com/2/problems/encryption-required'",
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    MessageRequestNotSupportedProblemSchema,
                                                                                                  ).and(
                                                                                                    {
                                                                                                      type: "'https://api.x.com/2/problems/message-request-not-supported'",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  RecipientXchatSetupRequiredProblemSchema,
                                                                                                ).and(
                                                                                                  {
                                                                                                    type: "'https://api.x.com/2/problems/recipient-xchat-setup-required'",
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type(
                                                                                                UnencryptedSendNotAllowedProblemSchema,
                                                                                              ).and(
                                                                                                {
                                                                                                  type: "'https://api.x.com/2/problems/unencrypted-send-not-allowed'",
                                                                                                },
                                                                                              ),
                                                                                            ),
                                                                                          ).or(
                                                                                            type(
                                                                                              XchatSetupRequiredProblemSchema,
                                                                                            ).and({
                                                                                              type: "'https://api.x.com/2/problems/xchat-setup-required'",
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type(
                                                                                            DmBadAttachmentProblemSchema,
                                                                                          ).and({
                                                                                            type: "'https://api.x.com/2/problems/dm-bad-attachment'",
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type(
                                                                                          DmBadCtaProblemSchema,
                                                                                        ).and({
                                                                                          type: "'https://api.x.com/2/problems/dm-bad-cta'",
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type(
                                                                                        DmBadCustomProfileProblemSchema,
                                                                                      ).and({
                                                                                        type: "'https://api.x.com/2/problems/dm-bad-custom-profile'",
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type(
                                                                                      DmBadMediaProblemSchema,
                                                                                    ).and({
                                                                                      type: "'https://api.x.com/2/problems/dm-bad-media'",
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type(
                                                                                    DmBadQuickReplyProblemSchema,
                                                                                  ).and({
                                                                                    type: "'https://api.x.com/2/problems/dm-bad-quick-reply'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type(
                                                                                  DmBadUrlProblemSchema,
                                                                                ).and({
                                                                                  type: "'https://api.x.com/2/problems/dm-bad-url'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type(
                                                                                DmConversationNameTooLongProblemSchema,
                                                                              ).and({
                                                                                type: "'https://api.x.com/2/problems/dm-conversation-name-too-long'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type(
                                                                              DmConversationNotFoundProblemSchema,
                                                                            ).and({
                                                                              type: "'https://api.x.com/2/problems/dm-conversation-not-found'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type(
                                                                            DmDuplicateProblemSchema,
                                                                          ).and({
                                                                            type: "'https://api.x.com/2/problems/dm-duplicate'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type(
                                                                          DmInactiveDeviceProblemSchema,
                                                                        ).and({
                                                                          type: "'https://api.x.com/2/problems/dm-inactive-device'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type(
                                                                        DmNotDeliveredProblemSchema,
                                                                      ).and({
                                                                        type: "'https://api.x.com/2/problems/dm-not-delivered'",
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type(
                                                                      DmNotFoundProblemSchema,
                                                                    ).and({
                                                                      type: "'https://api.x.com/2/problems/dm-not-found'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type(DmNotOwnerProblemSchema).and(
                                                                    {
                                                                      type: "'https://api.x.com/2/problems/dm-not-owner'",
                                                                    },
                                                                  ),
                                                                ),
                                                              ).or(
                                                                type(
                                                                  DmParticipantNotAddedProblemSchema,
                                                                ).and({
                                                                  type: "'https://api.x.com/2/problems/dm-participant-not-added'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type(
                                                                DmParticipantNotFoundProblemSchema,
                                                              ).and({
                                                                type: "'https://api.x.com/2/problems/dm-participant-not-found'",
                                                              }),
                                                            ),
                                                          ).or(
                                                            type(
                                                              DmParticipantRestrictedProblemSchema,
                                                            ).and({
                                                              type: "'https://api.x.com/2/problems/dm-participant-restricted'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type(
                                                            DmParticipantUnavailableProblemSchema,
                                                          ).and({
                                                            type: "'https://api.x.com/2/problems/dm-participant-unavailable'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type(DmRateLimitedProblemSchema).and({
                                                          type: "'https://api.x.com/2/problems/dm-rate-limited'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(
                                                        DmRecipientBlocksSenderProblemSchema,
                                                      ).and({
                                                        type: "'https://api.x.com/2/problems/dm-recipient-blocks-sender'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(DmRecipientCannotReceiveProblemSchema).and(
                                                      {
                                                        type: "'https://api.x.com/2/problems/dm-recipient-cannot-receive'",
                                                      },
                                                    ),
                                                  ),
                                                ).or(
                                                  type(
                                                    DmRecipientEncryptedUnavailableProblemSchema,
                                                  ).and({
                                                    type: "'https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'",
                                                  }),
                                                ),
                                              ).or(
                                                type(DmRecipientNotAcceptingProblemSchema).and({
                                                  type: "'https://api.x.com/2/problems/dm-recipient-not-accepting'",
                                                }),
                                              ),
                                            ).or(
                                              type(DmRecipientNotFoundProblemSchema).and({
                                                type: "'https://api.x.com/2/problems/dm-recipient-not-found'",
                                              }),
                                            ),
                                          ).or(
                                            type(DmRecipientRestrictsGroupsProblemSchema).and({
                                              type: "'https://api.x.com/2/problems/dm-recipient-restricts-groups'",
                                            }),
                                          ),
                                        ).or(
                                          type(DmRecipientUnavailableProblemSchema).and({
                                            type: "'https://api.x.com/2/problems/dm-recipient-unavailable'",
                                          }),
                                        ),
                                      ).or(
                                        type(DmRequestInProgressProblemSchema).and({
                                          type: "'https://api.x.com/2/problems/dm-request-in-progress'",
                                        }),
                                      ),
                                    ).or(
                                      type(DmSafetyLimitedProblemSchema).and({
                                        type: "'https://api.x.com/2/problems/dm-safety-limited'",
                                      }),
                                    ),
                                  ).or(
                                    type(DmSafetyRejectedProblemSchema).and({
                                      type: "'https://api.x.com/2/problems/dm-safety-rejected'",
                                    }),
                                  ),
                                ).or(
                                  type(DmSenderBlocksRecipientProblemSchema).and({
                                    type: "'https://api.x.com/2/problems/dm-sender-blocks-recipient'",
                                  }),
                                ),
                              ).or(
                                type(DmSenderDeclinedDmsProblemSchema).and({
                                  type: "'https://api.x.com/2/problems/dm-sender-declined-dms'",
                                }),
                              ),
                            ).or(
                              type(DmSenderDmsClosedProblemSchema).and({
                                type: "'https://api.x.com/2/problems/dm-sender-dms-closed'",
                              }),
                            ),
                          ).or(
                            type(DmSenderEncryptedUnavailableProblemSchema).and({
                              type: "'https://api.x.com/2/problems/dm-sender-encrypted-unavailable'",
                            }),
                          ),
                        ).or(
                          type(DmSenderNotInConversationProblemSchema).and({
                            type: "'https://api.x.com/2/problems/dm-sender-not-in-conversation'",
                          }),
                        ),
                      ).or(
                        type(DmSenderNotPermittedProblemSchema).and({
                          type: "'https://api.x.com/2/problems/dm-sender-not-permitted'",
                        }),
                      ),
                    ).or(
                      type(DmSenderNotVerifiedProblemSchema).and({
                        type: "'https://api.x.com/2/problems/dm-sender-not-verified'",
                      }),
                    ),
                  ).or(
                    type(DmSenderPhoneRequiredProblemSchema).and({
                      type: "'https://api.x.com/2/problems/dm-sender-phone-required'",
                    }),
                  ),
                ).or(
                  type(DmSenderReadOnlyProblemSchema).and({
                    type: "'https://api.x.com/2/problems/dm-sender-read-only'",
                  }),
                ),
              ).or(
                type(DmSenderUnavailableProblemSchema).and({
                  type: "'https://api.x.com/2/problems/dm-sender-unavailable'",
                }),
              ),
            ).or(
              type(DmTextEmptyProblemSchema).and({
                type: "'https://api.x.com/2/problems/dm-text-empty'",
              }),
            ),
          ).or(
            type(DmTextTooLongProblemSchema).and({
              type: "'https://api.x.com/2/problems/dm-text-too-long'",
            }),
          ),
        ).or(
          type(DmTooFewParticipantsProblemSchema).and({
            type: "'https://api.x.com/2/problems/dm-too-few-participants'",
          }),
        ),
      ).or(
        type(DmTooManyParticipantsProblemSchema).and({
          type: "'https://api.x.com/2/problems/dm-too-many-participants'",
        }),
      ),
    ).or(
      type(DmUnsupportedMessageProblemSchema).and({
        type: "'https://api.x.com/2/problems/dm-unsupported-message'",
      }),
    ),
  ).or(
    type(DuplicateRuleProblemSchema).and({
      type: "'https://api.twitter.com/2/problems/duplicate-rules'",
    }),
  ),
)
  .or(
    type(InvalidRuleProblemSchema).and({
      type: "'https://api.twitter.com/2/problems/invalid-rules'",
    }),
  )
  .configure({ ref: 'Problem' })

export type Problem = typeof ProblemSchema.infer

export const AcceptChatMessageRequestResponseSchema = type({
  'data?': AcceptChatMessageRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AcceptChatMessageRequestResponse' })

export type AcceptChatMessageRequestResponse = typeof AcceptChatMessageRequestResponseSchema.infer

export const ActivityEventIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('The unique identifier of an Activity event.')
  .configure({ ref: 'ActivityEventId' })

export type ActivityEventId = typeof ActivityEventIdSchema.infer

export const KeywordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .describe('A keyword to filter on.')
  .configure({ ref: 'Keyword' })

export type Keyword = typeof KeywordSchema.infer

export const UserIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a User')
  .configure({ ref: 'UserId' })

export type UserId = typeof UserIdSchema.infer

export const ActivitySubscriptionFilterSchema = type({
  'direction?': type("'inbound' | 'outbound'").describe(
    'Optional direction filter for directional events.',
  ),
  'keyword?': KeywordSchema,
  'qualifiers?': type({ '[string]': 'string' }).describe(
    'Event-specific string predicates applied to the subscription.',
  ),
  'user_id?': UserIdSchema,
  '+': 'reject',
})
  .describe('An XAA subscription filter.')
  .configure({ ref: 'ActivitySubscriptionFilter' })

export type ActivitySubscriptionFilter = typeof ActivitySubscriptionFilterSchema.infer

export const CallSchema = type({
  'conversation_id?': type('string').describe('XChat conversation the call belongs to, if any.'),
  'created_at?': type('string').describe('Creation time (RFC 3339).'),
  'host_id?': type('string').describe("X user id of the call's host."),
  'id?': type('string').describe('Unique identifier of the call; also its join secret.'),
  'join_policy?': type('string').describe(
    "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
  ),
  'join_url?': type('string').describe('Link people open to join the call on X.'),
  'participant_count?': type('number.integer').describe('People in the call right now.'),
  'title?': type('string').describe('Title of the call.'),
  'viewer_may_join?': type('boolean').describe(
    'Whether the authenticated user may join without asking the host.',
  ),
}).configure({ ref: 'Call' })

export type Call = typeof CallSchema.infer

export const MediaNonPublicMetricsSchema = type({
  'playback_0_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who started playback (0% quartile) of this video.'),
  'playback_100_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who completed playback (100% quartile) of this video.'),
  'playback_25_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 25% of this video.'),
  'playback_50_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 50% of this video.'),
  'playback_75_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 75% of this video.'),
})
  .describe('Nonpublic engagement metrics for the media at the time of the request.')
  .configure({ ref: 'MediaNonPublicMetrics' })

export type MediaNonPublicMetrics = typeof MediaNonPublicMetricsSchema.infer

export const MediaOrganicMetricsSchema = type({
  'cta_url_click_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("Number of clicks on the video's call-to-action URL."),
  'cta_watch_click_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of clicks on the video\'s "watch" call to action.'),
  'playback_0_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who started playback (0% quartile) of this video.'),
  'playback_100_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who completed playback (100% quartile) of this video.'),
  'playback_25_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 25% of this video.'),
  'playback_50_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 50% of this video.'),
  'playback_75_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 75% of this video.'),
  'view_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The number of organic views of this video.'),
  'watch_time_ms?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Total time this video has been watched, in milliseconds.'),
})
  .describe(
    'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
  )
  .configure({ ref: 'MediaOrganicMetrics' })

export type MediaOrganicMetrics = typeof MediaOrganicMetricsSchema.infer

export const MediaPromotedMetricsSchema = type({
  'playback_0_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who started playback (0% quartile) of this video.'),
  'playback_100_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who completed playback (100% quartile) of this video.'),
  'playback_25_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 25% of this video.'),
  'playback_50_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 50% of this video.'),
  'playback_75_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of users who watched at least 75% of this video.'),
  'view_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
    ),
})
  .describe('Promoted nonpublic engagement metrics for the media at the time of the request.')
  .configure({ ref: 'MediaPromotedMetrics' })

export type MediaPromotedMetrics = typeof MediaPromotedMetricsSchema.infer

export const MediaPublicMetricsSchema = type({
  view_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of times this video has been viewed.'),
})
  .describe('Public engagement metrics for the media at the time of the request.')
  .configure({ ref: 'MediaPublicMetrics' })

export type MediaPublicMetrics = typeof MediaPublicMetricsSchema.infer

export const MediaRevenueSchema = type({
  amount_micros: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.'),
  currency_code: type('string').describe(
    'ISO 4217 code of the currency `amount_micros` is denominated in.',
  ),
})
  .describe(
    'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
  )
  .configure({ ref: 'MediaRevenue' })

export type MediaRevenue = typeof MediaRevenueSchema.infer

export const MediaVariantsSchema = type(
  type({
    'bit_rate?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('The bit rate of this variant, in bits per second. Absent for playlist variants.'),
    'content_type?': type('string | null').describe(
      'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
    ),
    'url?': type('string | null').describe('The URL to this media variant.'),
  }).describe('A single playback or display variant of a media object.'),
)
  .array()
  .describe(
    'Each media object may have multiple display or playback variants, with different resolutions or formats.',
  )
  .configure({ ref: 'MediaVariants' })

export type MediaVariants = typeof MediaVariantsSchema.infer

export const MediaSchema = type({
  'alt_text?': 'string',
  'duration_ms?': 'number.integer',
  'height?': 'number.integer',
  'media_key?': 'string',
  'non_public_metrics?': MediaNonPublicMetricsSchema,
  'organic_metrics?': MediaOrganicMetricsSchema,
  'preview_image_url?': 'string',
  'promoted_metrics?': MediaPromotedMetricsSchema,
  'public_metrics?': MediaPublicMetricsSchema,
  'revenue?': MediaRevenueSchema,
  'type?': 'string',
  'url?': 'string',
  'variants?': MediaVariantsSchema,
  'width?': 'number.integer',
}).configure({ ref: 'Media' })

export type Media = typeof MediaSchema.infer

export const PlaceContainedWithinSchema = type('string[]')
  .describe('A list of unique identifiers of the Places that contain this place.')
  .configure({ ref: 'PlaceContainedWithin' })

export type PlaceContainedWithin = typeof PlaceContainedWithinSchema.infer

export const PlaceGeoSchema = type({
  bbox: type('number[]')
    .and(type('unknown[] == 4'))
    .describe(
      'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
    ),
  properties: type({}).describe('Additional GeoJSON feature properties.'),
  type: type("'Feature'").describe('The GeoJSON feature type.'),
})
  .describe('The geographic location of this place, expressed as a GeoJSON Feature.')
  .configure({ ref: 'PlaceGeo' })

export type PlaceGeo = typeof PlaceGeoSchema.infer

export const PlaceSchema = type({
  'contained_within?': PlaceContainedWithinSchema,
  'country?': 'string',
  'country_code?': 'string',
  'full_name?': 'string',
  'geo?': PlaceGeoSchema,
  'id?': 'string',
  'name?': 'string',
  'place_type?': 'string',
}).configure({ ref: 'Place' })

export type Place = typeof PlaceSchema.infer

export const PollOptionsSchema = type(
  type({
    label: type('string').describe('The text label of this poll option.'),
    position: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The 1-based position of this option within the poll.'),
    votes: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of votes this option has received.'),
  }).describe('A single option (choice) available in a poll.'),
)
  .array()
  .describe('The list of options (choices) available in this poll.')
  .configure({ ref: 'PollOptions' })

export type PollOptions = typeof PollOptionsSchema.infer

export const PollSchema = type({
  'duration_minutes?': 'number.integer',
  'end_datetime?': 'string',
  'id?': 'string',
  'options?': PollOptionsSchema,
  'voting_status?': 'string',
}).configure({ ref: 'Poll' })

export type Poll = typeof PollSchema.infer

export const PostAttachmentsSchema = type({
  'media_keys?': type('string[] | null').describe('Media keys of media attached to this Post.'),
  'media_source_tweet_id?': type('string[] | null').describe(
    'IDs of the source Posts the attached media originated from.',
  ),
  'poll_ids?': type('string[] | null').describe('IDs of polls attached to this Post.'),
})
  .describe('Specifies the type of attachments (if any) present in this Post.')
  .configure({ ref: 'PostAttachments' })

export type PostAttachments = typeof PostAttachmentsSchema.infer

export const PostContextAnnotationsSchema = type(
  type({
    domain: type({
      'description?': 'string | null',
      'id?': 'string | null',
      'name?': 'string | null',
    })
      .describe('A domain or entity referenced by a context annotation.')
      .describe('The domain (broad category) this annotation belongs to.'),
    entity: type({
      'description?': 'string | null',
      'id?': 'string | null',
      'name?': 'string | null',
    })
      .describe('A domain or entity referenced by a context annotation.')
      .describe('The specific entity recognized within the domain.'),
  }).describe('A single inferred annotation about the Post (domain and entity context).'),
)
  .array()
  .describe('Annotations inferred about the Post (domain and entity context).')
  .configure({ ref: 'PostContextAnnotations' })

export type PostContextAnnotations = typeof PostContextAnnotationsSchema.infer

export const PostDisplayTextRangeSchema = type(
  type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
)
  .and(type('unknown[] == 2'))
  .describe('The inclusive start and exclusive end indices of the displayable content of the Post.')
  .configure({ ref: 'PostDisplayTextRange' })

export type PostDisplayTextRange = typeof PostDisplayTextRangeSchema.infer

export const PostEditControlsSchema = type({
  'editable_until?': type('string | null').describe(
    'The time until which this Post can be edited.',
  ),
  'edits_remaining?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of edits still allowed for this Post.'),
  'is_edit_eligible?': type('boolean | null').describe(
    'Indicates whether this Post is eligible to be edited.',
  ),
})
  .describe('Indicates how much longer (if at all) this Post can be edited.')
  .configure({ ref: 'PostEditControls' })

export type PostEditControls = typeof PostEditControlsSchema.infer

export const PostEntitiesSchema = type({
  'cashtags?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('End index in the text (exclusive).'),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Start index in the text (inclusive).'),
        tag: 'string',
      }).describe('A hashtag or cashtag entity.'),
    ).array(),
  ).or('null'),
  'hashtags?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('End index in the text (exclusive).'),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Start index in the text (inclusive).'),
        tag: 'string',
      }).describe('A hashtag or cashtag entity.'),
    ).array(),
  ).or('null'),
  'mentions?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': 'string | null',
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'username?': 'string | null',
      }).describe('A user mention entity.'),
    ).array(),
  ).or('null'),
  'urls?': type(
    type(
      type({
        'description?': type('string | null').describe(
          'Description of the linked page, when available.',
        ),
        'display_url?': type('string | null').describe('The URL as displayed in the Post text.'),
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expanded_url?': type('string | null').describe('The fully resolved URL.'),
        'images?': type(
          type(
            type({
              'height?': type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).or('null'),
              'url?': 'string | null',
              'width?': type(
                type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              ).or('null'),
            }).describe('A preview image for a linked page.'),
          ).array(),
        ).or('null'),
        'media_key?': 'string | null',
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('HTTP status from resolving the URL.'),
        'title?': type('string | null').describe('Title of the linked page, when available.'),
        'unwound_url?': type('string | null').describe(
          'The final destination after following redirects.',
        ),
        'url?': type('string | null').describe('The t.co shortened URL.'),
      }).describe('A URL entity found in the Post text, enriched with link metadata.'),
    ).array(),
  ).or('null'),
})
  .describe('A list of metadata entities (hashtags, mentions, URLs) found in the Post text.')
  .configure({ ref: 'PostEntities' })

export type PostEntities = typeof PostEntitiesSchema.infer

export const PostGeoSchema = type({
  'coordinates?': type(
    type({
      coordinates: type('number[]').and(type('unknown[] == 2')).describe('[longitude, latitude].'),
      type: type("'Point'").describe('The GeoJSON geometry type.'),
    }),
  )
    .or('null')
    .describe('A GeoJSON Point geometry.'),
  'place_id?': type('string | null').describe('The unique identifier of the tagged place.'),
})
  .describe('The location tagged on the Post, if the user provided one.')
  .configure({ ref: 'PostGeo' })

export type PostGeo = typeof PostGeoSchema.infer

export const PostMatchedMediaNotesSchema = type(
  type({
    'match_status?': type('string | null').describe('The status of the media note match.'),
    'note_id?': type('string | null').describe("The matched note's unique identifier."),
  }).describe('A Community-Notes media match for this Post.'),
)
  .array()
  .describe('Community-Notes media matches for this Post.')
  .configure({ ref: 'PostMatchedMediaNotes' })

export type PostMatchedMediaNotes = typeof PostMatchedMediaNotesSchema.infer

export const PostMediaMetadataSchema = type(
  type({
    'alt_text?': type('string | null').describe(
      'Alternative text describing the media for accessibility.',
    ),
    'description?': type('string | null').describe('Description of the media.'),
    'media_key?': type('string | null').describe('The unique identifier of the media.'),
    'title?': type('string | null').describe('Title of the media.'),
  }).describe('Metadata for one media item attached to this Post.'),
)
  .array()
  .describe('Metadata for media attached to this Post.')
  .configure({ ref: 'PostMediaMetadata' })

export type PostMediaMetadata = typeof PostMediaMetadataSchema.infer

export const PostNotePostSchema = type({
  'entities?': type(
    type({
      'cashtags?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('End index in the text (exclusive).'),
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Start index in the text (inclusive).'),
            tag: 'string',
          }).describe('A hashtag or cashtag entity.'),
        ).array(),
      ).or('null'),
      'hashtags?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('End index in the text (exclusive).'),
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Start index in the text (inclusive).'),
            tag: 'string',
          }).describe('A hashtag or cashtag entity.'),
        ).array(),
      ).or('null'),
      'mentions?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'id?': 'string | null',
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'username?': 'string | null',
          }).describe('A user mention entity.'),
        ).array(),
      ).or('null'),
      'urls?': type(
        type(
          type({
            'display_url?': 'string | null',
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'expanded_url?': 'string | null',
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'url?': 'string | null',
          }).describe('A URL entity found in note Post text.'),
        ).array(),
      ).or('null'),
    }),
  )
    .or('null')
    .describe(
      'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
    ),
  text: type('string').describe('The full note text of the Post.'),
})
  .describe('The full content of the Post, including text beyond 280 characters.')
  .configure({ ref: 'PostNotePost' })

export type PostNotePost = typeof PostNotePostSchema.infer

export const PostNoteRequestSuggestionsSchema = type(
  type({
    'source_link?': type('string | null').describe(
      'A suggested source link supporting the note request.',
    ),
    'suggestion?': type('string | null').describe('The text of the note request suggestion.'),
    'suggestion_id?': type('string | null').describe(
      'The unique identifier of the note request suggestion.',
    ),
  }).describe('A Community-Notes request suggestion for this Post.'),
)
  .array()
  .describe('Community-Notes request suggestions for this Post.')
  .configure({ ref: 'PostNoteRequestSuggestions' })

export type PostNoteRequestSuggestions = typeof PostNoteRequestSuggestionsSchema.infer

export const PostPublicMetricsSchema = type({
  bookmark_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times this Post has been bookmarked.'),
  impression_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times this Post has been viewed.'),
  like_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of likes on this Post.'),
  quote_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of quote Posts of this Post.'),
  reply_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of replies to this Post.'),
  repost_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of times this Post has been reposted.'),
})
  .describe('Engagement metrics for the Post at the time of the request.')
  .configure({ ref: 'PostPublicMetrics' })

export type PostPublicMetrics = typeof PostPublicMetricsSchema.infer

export const PostReferencedPostsSchema = type(
  type({
    id: type('string').describe('Unique identifier of the referenced Post.'),
    type: type("'retweeted' | 'quoted' | 'replied_to'")
      .describe('The kind of Post-to-Post reference.')
      .describe('How this Post references the other Post.'),
  }).describe('A reference from this Post to another Post (repost, quote, or reply).'),
)
  .array()
  .describe(
    "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
  )
  .configure({ ref: 'PostReferencedPosts' })

export type PostReferencedPosts = typeof PostReferencedPostsSchema.infer

export const PostScopesSchema = type({
  followers: type('boolean').describe(
    "Indicates whether visibility of this Post is limited to the author's followers.",
  ),
})
  .describe('The scopes for this Post.')
  .configure({ ref: 'PostScopes' })

export type PostScopes = typeof PostScopesSchema.infer

export const PostSuggestedSourceLinksSchema = type('string[]')
  .describe('URLs suggested as sources for this Post.')
  .configure({ ref: 'PostSuggestedSourceLinks' })

export type PostSuggestedSourceLinks = typeof PostSuggestedSourceLinksSchema.infer

export const PostSuggestedSourceLinksWithCountsSchema = type(
  type({
    'count?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('Number of times this source link was suggested.'),
    'url?': type('string | null').describe('The suggested source URL.'),
  }).describe('A suggested source URL for this Post with the number of times it was suggested.'),
)
  .array()
  .describe('Suggested source URLs for this Post, each with the number of times it was suggested.')
  .configure({ ref: 'PostSuggestedSourceLinksWithCounts' })

export type PostSuggestedSourceLinksWithCounts =
  typeof PostSuggestedSourceLinksWithCountsSchema.infer

export const PostWithheldSchema = type({
  copyright: type('boolean').describe(
    'Indicates whether this content is withheld due to a copyright claim.',
  ),
  country_codes: type('string[]').describe(
    'Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.',
  ),
  'scope?': type("'post' | 'user' | null").describe(
    'Whether the withholding applies to a Post or a User.',
  ),
})
  .describe('Withholding details for withheld content.')
  .configure({ ref: 'PostWithheld' })

export type PostWithheld = typeof PostWithheldSchema.infer

export const PostSchema = type({
  'article?': type({}),
  'article_title?': type({}).describe(
    'Metadata about the long-form Article attached to this Post, if any.',
  ),
  'attachments?': PostAttachmentsSchema,
  'author_id?': type('string').describe('Unique identifier of the author of this Post.'),
  'card_uri?': 'string',
  'community_id?': type('string').describe(
    'The unique identifier of the Community this Post belongs to, if any.',
  ),
  'context_annotations?': PostContextAnnotationsSchema,
  'conversation_id?': type('string').describe(
    "The ID of the conversation this Post belongs to (matches the root Post's ID).",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of the Post.'),
  'display_text_range?': PostDisplayTextRangeSchema,
  'edit_controls?': PostEditControlsSchema,
  'edit_history_post_ids?': type('string[]').describe(
    "A list of Post IDs in this Post's edit history chain.",
  ),
  'entities?': PostEntitiesSchema,
  'geo?': PostGeoSchema,
  'id?': type('string').describe('Unique identifier of this Post.'),
  'in_reply_to_user_id?': type('string').describe(
    'Unique identifier of the User this Post is replying to.',
  ),
  'lang?': type('string').describe(
    'Language of the Post, if detected by X. Returned as a BCP47 language tag.',
  ),
  'matched_media_notes?': PostMatchedMediaNotesSchema,
  'media_metadata?': PostMediaMetadataSchema,
  'non_public_metrics?': type({}).describe(
    'Nonpublic engagement metrics for the Post at the time of the request.',
  ),
  'note_post?': PostNotePostSchema,
  'note_request_suggestions?': PostNoteRequestSuggestionsSchema,
  'organic_metrics?': type({}).describe(
    'Organic nonpublic engagement metrics for the Post at the time of the request.',
  ),
  'paid_partnership?': type('boolean').describe(
    'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
  ),
  'possibly_sensitive?': type('boolean').describe(
    'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
  ),
  'promoted_metrics?': type({}).describe(
    'Promoted nonpublic engagement metrics for the Post at the time of the request.',
  ),
  'public_metrics?': PostPublicMetricsSchema,
  'referenced_posts?': PostReferencedPostsSchema,
  'reply_settings?': type('string').describe('Shows who can reply to this Post.'),
  'scopes?': PostScopesSchema,
  'source?': type('string').describe(
    'The name of the app the user posted from. This is deprecated.',
  ),
  'suggested_source_links?': PostSuggestedSourceLinksSchema,
  'suggested_source_links_with_counts?': PostSuggestedSourceLinksWithCountsSchema,
  'text?': type('string').describe('The content of the Post.'),
  'username?': 'string',
  'withheld?': PostWithheldSchema,
}).configure({ ref: 'Post' })

export type Post = typeof PostSchema.infer

export const TopicSchema = type({
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'Topic' })

export type Topic = typeof TopicSchema.infer

export const UserAffiliationSchema = type({
  'badge_url?': type('string | null').describe(
    "URL of the affiliation badge image shown on the User's profile.",
  ),
  'description?': type('string | null').describe('Description of the affiliation.'),
  'url?': type('string | null').describe('URL associated with the affiliation.'),
  'user_id?': type('string[] | null').describe(
    'A list of unique identifiers of the accounts this User is affiliated with.',
  ),
})
  .describe("Metadata about a user's affiliation.")
  .configure({ ref: 'UserAffiliation' })

export type UserAffiliation = typeof UserAffiliationSchema.infer

export const UserConnectionStatusSchema = type(
  type(
    "'blocking' | 'follow_request_received' | 'follow_request_sent' | 'followed_by' | 'following' | 'muting'",
  ).describe('A connection between the authenticated User and this User.'),
)
  .array()
  .describe('Returns detailed information about the relationship between two users.')
  .configure({ ref: 'UserConnectionStatus' })

export type UserConnectionStatus = typeof UserConnectionStatusSchema.infer

export const UserEntitiesSchema = type({
  'description?': type(
    type({
      'cashtags?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('End index in the text (exclusive).'),
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Start index in the text (inclusive).'),
            tag: 'string',
          }).describe('A hashtag or cashtag entity.'),
        ).array(),
      ).or('null'),
      'hashtags?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('End index in the text (exclusive).'),
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Start index in the text (inclusive).'),
            tag: 'string',
          }).describe('A hashtag or cashtag entity.'),
        ).array(),
      ).or('null'),
      'mentions?': type(
        type(
          type({
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'id?': 'string | null',
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            username: 'string',
          }).describe('A user mention entity.'),
        ).array(),
      ).or('null'),
      'urls?': type(
        type(
          type({
            'description?': type('string | null').describe(
              'Description of the linked page, when available.',
            ),
            'display_url?': type('string | null').describe(
              'The URL as displayed in the Post text.',
            ),
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'expanded_url?': type('string | null').describe('The fully resolved URL.'),
            'images?': type(
              type(
                type({
                  'height?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ).or('null'),
                  'url?': 'string | null',
                  'width?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ).or('null'),
                }).describe('A preview image for a linked page.'),
              ).array(),
            ).or('null'),
            'media_key?': 'string | null',
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'status?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            )
              .or('null')
              .describe('HTTP status from resolving the URL.'),
            'title?': type('string | null').describe('Title of the linked page, when available.'),
            'unwound_url?': type('string | null').describe(
              'The final destination after following redirects.',
            ),
            url: type('string').describe('The t.co shortened URL.'),
          }).describe('A URL entity found in profile text.'),
        ).array(),
      ).or('null'),
    }),
  )
    .or('null')
    .describe("Entities found in the User's bio."),
  'url?': type(
    type({
      'urls?': type(
        type(
          type({
            'description?': type('string | null').describe(
              'Description of the linked page, when available.',
            ),
            'display_url?': type('string | null').describe(
              'The URL as displayed in the Post text.',
            ),
            end: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'expanded_url?': type('string | null').describe('The fully resolved URL.'),
            'images?': type(
              type(
                type({
                  'height?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ).or('null'),
                  'url?': 'string | null',
                  'width?': type(
                    type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  ).or('null'),
                }).describe('A preview image for a linked page.'),
              ).array(),
            ).or('null'),
            'media_key?': 'string | null',
            start: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'status?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            )
              .or('null')
              .describe('HTTP status from resolving the URL.'),
            'title?': type('string | null').describe('Title of the linked page, when available.'),
            'unwound_url?': type('string | null').describe(
              'The final destination after following redirects.',
            ),
            url: type('string').describe('The t.co shortened URL.'),
          }).describe('A URL entity found in profile text.'),
        ).array(),
      ).or('null'),
    }),
  )
    .or('null')
    .describe("Entities for the User's profile website URL."),
})
  .describe("A list of metadata found in the User's profile description.")
  .configure({ ref: 'UserEntities' })

export type UserEntities = typeof UserEntitiesSchema.infer

export const UserPublicMetricsSchema = type({
  followers_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of Users who follow this User.'),
  following_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of Users this User follows.'),
  'like_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of Posts this User has liked.'),
  listed_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of Lists that include this User.'),
  'media_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of media items posted by this User.'),
  post_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of Posts (including Reposts) created by this User.'),
})
  .describe('A list of metrics for this User.')
  .configure({ ref: 'UserPublicMetrics' })

export type UserPublicMetrics = typeof UserPublicMetricsSchema.infer

export const UserSubscriptionSchema = type({
  subscribes_to_you: type('boolean').describe('Indicates if this User subscribes to you.'),
})
  .describe('The subscription relationship between this User and you.')
  .configure({ ref: 'UserSubscription' })

export type UserSubscription = typeof UserSubscriptionSchema.infer

export const UserWithheldSchema = type({
  'country_codes?': type('string[] | null').describe(
    'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
  ),
  'scope?': type("'user' | null").describe(
    'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
  ),
})
  .describe('Withholding details for withheld content.')
  .configure({ ref: 'UserWithheld' })

export type UserWithheld = typeof UserWithheldSchema.infer

export const UserSchema = type({
  'active_follower_count?': type('number.integer').describe(
    'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
  ),
  'affiliation?': UserAffiliationSchema,
  'confirmed_email?': 'string',
  'connection_status?': UserConnectionStatusSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of this User.'),
  'description?': type('string').describe(
    "The text of this User's profile description (also known as bio), if the User provided one.",
  ),
  'entities?': UserEntitiesSchema,
  'id?': type('string').describe('Unique identifier of this User.'),
  'is_identity_verified?': type('boolean').describe(
    'Indicates if this User has completed identity verification.',
  ),
  'location?': type('string').describe(
    "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
  ),
  'most_recent_post_id?': type('string').describe(
    "Unique identifier of this User's most recent Post.",
  ),
  'name?': type('string').describe('The friendly name of this User, as shown on their profile.'),
  'org_only?': type('boolean').describe(
    "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
  ),
  'parody?': type('boolean').describe('Indicates if this User is a parody account.'),
  'pinned_post_id?': type('string').describe("Unique identifier of this User's pinned Post."),
  'profile_banner_url?': type('string').describe('The URL to the profile banner for this User.'),
  'profile_image_url?': type('string').describe('The URL to the profile image for this User.'),
  'protected?': type('boolean').describe(
    "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
  ),
  'public_metrics?': UserPublicMetricsSchema,
  'receives_your_chat?': type('string').describe(
    "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
  ),
  'receives_your_dm?': type('boolean').describe(
    "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
  ),
  'subscriber_count?': type('number.integer').describe(
    'The number of Premium subscribers of this User.',
  ),
  'subscribes_to_you?': type('boolean').describe('Indicates if this User subscribes to you.'),
  'subscription?': UserSubscriptionSchema,
  'subscription_type?': type('string').describe(
    'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
  ),
  'url?': type('string').describe("The URL specified in the User's profile."),
  'username?': type('string').describe('The X handle (screen name) of this User.'),
  'verified?': type('boolean').describe('Indicates if this User is a verified X User.'),
  'verified_followers_count?': type('number.integer').describe(
    'The number of verified followers of this User.',
  ),
  'verified_type?': type('string').describe(
    'The X Blue verified type of the user, e.g.: blue, government, business or none.',
  ),
  'withheld?': UserWithheldSchema,
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ExpansionsSchema = type({
  'calls?': type(CallSchema).array(),
  'media?': type(MediaSchema).array(),
  'places?': type(PlaceSchema).array(),
  'polls?': type(PollSchema).array(),
  'posts?': type(PostSchema).array(),
  'topics?': type(TopicSchema).array(),
  'users?': type(UserSchema).array(),
}).configure({ ref: 'Expansions' })

export type Expansions = typeof ExpansionsSchema.infer

export const ProfileUpdateActivityResponsePayloadSchema = type({
  'after?': 'string',
  'before?': 'string',
  '+': 'reject',
}).configure({ ref: 'ProfileUpdateActivityResponsePayload' })

export type ProfileUpdateActivityResponsePayload =
  typeof ProfileUpdateActivityResponsePayloadSchema.infer

export const NewsActivityResponsePayloadSchema = type({
  'category?': 'string',
  'headline?': 'string',
  'hook?': 'string',
  'summary?': 'string',
  '+': 'reject',
}).configure({ ref: 'NewsActivityResponsePayload' })

export type NewsActivityResponsePayload = typeof NewsActivityResponsePayloadSchema.infer

export const TrendActivityLocationSchema = type({
  'country?': 'string',
  'country_code?': 'string',
  name: 'string',
  'parent_id?': 'number.integer',
  'place_type?': "'town' | 'country' | 'supername'",
  woeid: 'number.integer',
  '+': 'reject',
})
  .describe('The location where the trend surfaced.')
  .configure({ ref: 'TrendActivityLocation' })

export type TrendActivityLocation = typeof TrendActivityLocationSchema.infer

export const TrendActivityResponsePayloadSchema = type({
  location: TrendActivityLocationSchema,
  trend_name: 'string',
  'tweet_count?': 'number.integer',
  '+': 'reject',
})
  .describe('A newly surfaced trend in a WOEID location.')
  .configure({ ref: 'TrendActivityResponsePayload' })

export type TrendActivityResponsePayload = typeof TrendActivityResponsePayloadSchema.infer

export const FollowActivityResponsePayloadSchema = type({
  'source?': UserSchema,
  'target?': UserSchema,
  '+': 'reject',
}).configure({ ref: 'FollowActivityResponsePayload' })

export type FollowActivityResponsePayload = typeof FollowActivityResponsePayloadSchema.infer

export const PostIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Post')
  .configure({ ref: 'PostId' })

export type PostId = typeof PostIdSchema.infer

export const PostDeleteActivityResponsePayloadSchema = type({
  author_id: UserIdSchema,
  id: PostIdSchema,
  '+': 'reject',
})
  .describe('The identity of a deleted Post.')
  .configure({ ref: 'PostDeleteActivityResponsePayload' })

export type PostDeleteActivityResponsePayload = typeof PostDeleteActivityResponsePayloadSchema.infer

export const LikeIdSchema = type('string')
  .and(/^[A-Za-z0-9_]{1,40}$/)
  .describe('The unique identifier of this Like.')
  .configure({ ref: 'LikeId' })

export type LikeId = typeof LikeIdSchema.infer

export const LikeWithPostAuthorSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of the Tweet.'),
  'id?': LikeIdSchema,
  'liked_tweet_id?': PostIdSchema,
  'timestamp_ms?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Timestamp in milliseconds of creation.',
  ),
  'tweet_author_id?': UserIdSchema,
})
  .describe('A Like event, with the tweet author user and the tweet being liked')
  .configure({ ref: 'LikeWithPostAuthor' })

export type LikeWithPostAuthor = typeof LikeWithPostAuthorSchema.infer

export const ActivityStreamingResponsePayloadSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(ProfileUpdateActivityResponsePayloadSchema).and({
              '../event_type':
                "'profile.update.affiliate_badge' | 'profile.update.banner_picture' | 'profile.update.bio' | 'profile.update.geo' | 'profile.update.handle' | 'profile.update.profile_picture' | 'profile.update.screenname' | 'profile.update.url' | 'profile.update.verified_badge'",
            }),
          ).or(type(NewsActivityResponsePayloadSchema).and({ '../event_type': "'news.new'" })),
        ).or(type(TrendActivityResponsePayloadSchema).and({ '../event_type': "'trends.new'" })),
      ).or(
        type(FollowActivityResponsePayloadSchema).and({
          '../event_type':
            "'follow.follow' | 'follow.unfollow' | 'subscriptions.subscribe' | 'subscriptions.unsubscribe'",
        }),
      ),
    ).or(
      type(PostSchema).and({
        '../event_type':
          "'post.create' | 'post.mention.create' | 'post.quote.create' | 'post.reply.create' | 'post.repost.create'",
      }),
    ),
  ).or(type(PostDeleteActivityResponsePayloadSchema).and({ '../event_type': "'post.delete'" })),
)
  .or(type(LikeWithPostAuthorSchema).and({ '../event_type': "'like.create'" }))
  .configure({ ref: 'ActivityStreamingResponsePayload' })

export type ActivityStreamingResponsePayload = typeof ActivityStreamingResponsePayloadSchema.infer

export const ActivityStreamResponseSchema = type({
  'data?': type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time the activity occurred, not when it was delivered.'),
    'event_type?': 'string',
    'event_uuid?': ActivityEventIdSchema,
    'filter?': ActivitySubscriptionFilterSchema,
    'includes?': ExpansionsSchema,
    'payload?': ActivityStreamingResponsePayloadSchema,
    'tag?': 'string',
  }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})
  .describe('An activity event or error that can be returned by the x activity streaming API.')
  .configure({ ref: 'ActivityStreamResponse' })

export type ActivityStreamResponse = typeof ActivityStreamResponseSchema.infer

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignature' })

export type AddChatGroupAdminsActionSignaturesMessageEventSignature =
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema.infer

export const AddChatGroupAdminsActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'AddChatGroupAdminsActionSignatures' })

export type AddChatGroupAdminsActionSignatures =
  typeof AddChatGroupAdminsActionSignaturesSchema.infer

export const AddChatGroupAdminsRequestSchema = type({
  'action_signatures?': type(AddChatGroupAdminsActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] >= 1'))
    .describe('List of member user IDs to make admins.'),
  '+': 'reject',
}).configure({ ref: 'AddChatGroupAdminsRequest' })

export type AddChatGroupAdminsRequest = typeof AddChatGroupAdminsRequestSchema.infer

export const AddChatGroupAdminsResponseDataSchema = type({
  added: type('boolean').describe('Whether the admins were added.'),
}).configure({ ref: 'AddChatGroupAdminsResponseData' })

export type AddChatGroupAdminsResponseData = typeof AddChatGroupAdminsResponseDataSchema.infer

export const AddChatGroupAdminsResponseSchema = type({
  'data?': AddChatGroupAdminsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddChatGroupAdminsResponse' })

export type AddChatGroupAdminsResponse = typeof AddChatGroupAdminsResponseSchema.infer

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'AddChatGroupMembersActionSignaturesMessageEventSignature' })

export type AddChatGroupMembersActionSignaturesMessageEventSignature =
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureSchema.infer

export const AddChatGroupMembersActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: AddChatGroupMembersActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'AddChatGroupMembersActionSignatures' })

export type AddChatGroupMembersActionSignatures =
  typeof AddChatGroupMembersActionSignaturesSchema.infer

export const AddChatGroupMembersConversationParticipantKeysSchema = type({
  encrypted_conversation_key: type('string').describe(
    "Conversation key encrypted with this participant's public key.",
  ),
  public_key_version: type('string').describe(
    "Version of the participant's public key used for encryption.",
  ),
  user_id: type('string').describe('Participant user ID.'),
}).configure({ ref: 'AddChatGroupMembersConversationParticipantKeys' })

export type AddChatGroupMembersConversationParticipantKeys =
  typeof AddChatGroupMembersConversationParticipantKeysSchema.infer

export const AddChatGroupMembersRequestSchema = type({
  'action_signatures?': type(AddChatGroupMembersActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'conversation_key_version?': type('string').describe(
    'Version of the new rotated conversation key.',
  ),
  'conversation_participant_keys?': type(AddChatGroupMembersConversationParticipantKeysSchema)
    .array()
    .describe('Encrypted conversation keys for each participant.'),
  'encrypted_avatar_url?': type('string').describe(
    'Re-encrypted group avatar URL with new conversation key.',
  ),
  'encrypted_title?': type('string').describe(
    'Re-encrypted group title with new conversation key.',
  ),
  user_ids: type('string[]').describe('List of user IDs to add to the group conversation.'),
}).configure({ ref: 'AddChatGroupMembersRequest' })

export type AddChatGroupMembersRequest = typeof AddChatGroupMembersRequestSchema.infer

export const AddChatGroupMembersResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddChatGroupMembersResponse' })

export type AddChatGroupMembersResponse = typeof AddChatGroupMembersResponseSchema.infer

export const AddChatModeratorRequestSchema = type({
  user_id: type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('The user to appoint as a moderator.'),
  '+': 'reject',
}).configure({ ref: 'AddChatModeratorRequest' })

export type AddChatModeratorRequest = typeof AddChatModeratorRequestSchema.infer

export const AddChatModeratorResponseDataSchema = type({
  moderator_user_ids: type('string[]').describe(
    'The user IDs currently appointed as chat moderators.',
  ),
}).configure({ ref: 'AddChatModeratorResponseData' })

export type AddChatModeratorResponseData = typeof AddChatModeratorResponseDataSchema.infer

export const AddChatModeratorResponseSchema = type({
  'data?': AddChatModeratorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddChatModeratorResponse' })

export type AddChatModeratorResponse = typeof AddChatModeratorResponseSchema.infer

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'AddConversationKeysActionSignaturesMessageEventSignature' })

export type AddConversationKeysActionSignaturesMessageEventSignature =
  typeof AddConversationKeysActionSignaturesMessageEventSignatureSchema.infer

export const AddConversationKeysActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: AddConversationKeysActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'AddConversationKeysActionSignatures' })

export type AddConversationKeysActionSignatures =
  typeof AddConversationKeysActionSignaturesSchema.infer

export const AddConversationKeysConversationParticipantKeysSchema = type({
  encrypted_conversation_key: type('string').describe(
    "Conversation key encrypted with this participant's public key.",
  ),
  public_key_version: type('string').describe(
    "Version of the participant's public key used for encryption.",
  ),
  user_id: type('string').describe('Participant user ID.'),
}).configure({ ref: 'AddConversationKeysConversationParticipantKeys' })

export type AddConversationKeysConversationParticipantKeys =
  typeof AddConversationKeysConversationParticipantKeysSchema.infer

export const AddConversationKeysRequestSchema = type({
  'action_signatures?': type(AddConversationKeysActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'base64_encoded_key_rotation?': type('string').describe(
    'Base64-encoded key rotation payload for ratchet tree key management.',
  ),
  conversation_key_version: type('string').describe(
    'Version of the conversation encryption key (typically a timestamp in milliseconds).',
  ),
  conversation_participant_keys: type(AddConversationKeysConversationParticipantKeysSchema)
    .array()
    .describe('Encrypted conversation keys for each participant.'),
}).configure({ ref: 'AddConversationKeysRequest' })

export type AddConversationKeysRequest = typeof AddConversationKeysRequestSchema.infer

export const AddConversationKeysResponseDataSchema = type({
  'conversation_id?': type('string').describe('Canonical ID of the conversation.'),
  'sequence_id?': type('string').describe('Sequence ID of the key change.'),
}).configure({ ref: 'AddConversationKeysResponseData' })

export type AddConversationKeysResponseData = typeof AddConversationKeysResponseDataSchema.infer

export const AddConversationKeysResponseSchema = type({
  'data?': AddConversationKeysResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddConversationKeysResponse' })

export type AddConversationKeysResponse = typeof AddConversationKeysResponseSchema.infer

export const AddListsMemberRequestSchema = type({
  user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'AddListsMemberRequest' })

export type AddListsMemberRequest = typeof AddListsMemberRequestSchema.infer

export const AddListsMemberResponseDataSchema = type({
  is_member: type('boolean').describe('Indicates whether the user is a member of the List.'),
}).configure({ ref: 'AddListsMemberResponseData' })

export type AddListsMemberResponseData = typeof AddListsMemberResponseDataSchema.infer

export const AddListsMemberResponseSchema = type({
  'data?': AddListsMemberResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddListsMemberResponse' })

export type AddListsMemberResponse = typeof AddListsMemberResponseSchema.infer

export const AddMediaToLibraryMonetizationSchema = type({
  'allowed_countries?': type(type('string').and(/^[A-Za-z]{2}$/))
    .array()
    .describe(
      'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
    ),
  'blocked_advertiser_category_ids?': type('number.integer[]').describe(
    'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
  ),
  'blocked_advertiser_ids?': type('string[]').describe(
    'Advertiser account ids whose ads may not run against the video.',
  ),
  'enabled?': type('boolean').describe(
    'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
  ),
  'program_id?': type('string').describe(
    'Amplify program to monetize the video through, instead of `video_category_ids`.',
  ),
  'video_category_ids?': type('number.integer[]')
    .and(type('unknown[] <= 2'))
    .describe(
      'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
    ),
  '+': 'reject',
}).configure({ ref: 'AddMediaToLibraryMonetization' })

export type AddMediaToLibraryMonetization = typeof AddMediaToLibraryMonetizationSchema.infer

export const AddMediaToLibraryRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Description shown with the video in the player card.'),
  'label?': type('string').describe('Label of the item in the library.'),
  media_key: type('string')
    .and(/^[0-9]+_[0-9]+$/)
    .describe('The media key of the uploaded image, GIF or video to add.'),
  'monetization?': AddMediaToLibraryMonetizationSchema.describe(
    'Monetization settings. Videos only.',
  ),
  'name?': type('string').describe('Name of the item in the library.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Title shown with the video in the player card.'),
}).configure({ ref: 'AddMediaToLibraryRequest' })

export type AddMediaToLibraryRequest = typeof AddMediaToLibraryRequestSchema.infer

export const AddMediaToLibraryResponseDataSchema = type({
  media_key: type('string').describe('The media key of the library item.'),
}).configure({ ref: 'AddMediaToLibraryResponseData' })

export type AddMediaToLibraryResponseData = typeof AddMediaToLibraryResponseDataSchema.infer

export const AddMediaToLibraryResponseSchema = type({
  'data?': AddMediaToLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddMediaToLibraryResponse' })

export type AddMediaToLibraryResponse = typeof AddMediaToLibraryResponseSchema.infer

export const AddPostToAmplifyProgramsRequestSchema = type({
  'blocked_advertiser_ids?': type(type('string').and(/^[0-9]{1,19}$/))
    .array()
    .describe('Advertiser account ids whose pre-rolls may not run on this post.'),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The post to publish. It must belong to the user.'),
  program_ids: type(type(type('string').and(/^[A-Za-z0-9_-]{1,64}$/)).array())
    .and(type('unknown[] >= 1'))
    .describe('The programs to publish the post into.'),
  'promotion_ends_at?': type('string').describe('When promotion of the post ends (ISO 8601).'),
}).configure({ ref: 'AddPostToAmplifyProgramsRequest' })

export type AddPostToAmplifyProgramsRequest = typeof AddPostToAmplifyProgramsRequestSchema.infer

export const AddPostToAmplifyProgramsResponseDataSchema = type({
  added: type('boolean').describe('Whether the post was published into the programs.'),
}).configure({ ref: 'AddPostToAmplifyProgramsResponseData' })

export type AddPostToAmplifyProgramsResponseData =
  typeof AddPostToAmplifyProgramsResponseDataSchema.infer

export const AddPostToAmplifyProgramsResponseSchema = type({
  'data?': AddPostToAmplifyProgramsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddPostToAmplifyProgramsResponse' })

export type AddPostToAmplifyProgramsResponse = typeof AddPostToAmplifyProgramsResponseSchema.infer

export const AddUserPublicKeyPublicKeySchema = type({
  'identity_public_key_signature?': type('string').describe(
    'Signature over the identity public key.',
  ),
  'public_key?': type('string').describe('Identity public key (base64 encoded).'),
  'public_key_fingerprint?': type('string').describe('Fingerprint of the identity public key.'),
  'registration_method?': type('string').describe('Registration method for the public key.'),
  'signing_public_key?': type('string').describe('Signing public key (base64 encoded).'),
  'signing_public_key_signature?': type('string').describe(
    'Signature over the signing public key.',
  ),
}).configure({ ref: 'AddUserPublicKeyPublicKey' })

export type AddUserPublicKeyPublicKey = typeof AddUserPublicKeyPublicKeySchema.infer

export const AddUserPublicKeyRequestSchema = type({
  public_key: AddUserPublicKeyPublicKeySchema.describe('Public key registration payload.'),
}).configure({ ref: 'AddUserPublicKeyRequest' })

export type AddUserPublicKeyRequest = typeof AddUserPublicKeyRequestSchema.infer

export const AddUserPublicKeyResponseDataSchema = type({
  'juicebox_config?': type({}).describe('Juicebox recovery-service configuration for this key.'),
  'public_key_version?': type('string').describe('Version assigned to the registered public key.'),
}).configure({ ref: 'AddUserPublicKeyResponseData' })

export type AddUserPublicKeyResponseData = typeof AddUserPublicKeyResponseDataSchema.infer

export const AddUserPublicKeyResponseSchema = type({
  'data?': AddUserPublicKeyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AddUserPublicKeyResponse' })

export type AddUserPublicKeyResponse = typeof AddUserPublicKeyResponseSchema.infer

export const AnalyticsTimestampedMetricsSchema = type(
  type({
    'metrics?': type(
      type({
        'app_install_attempts?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'app_opens?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'bookmarks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'detail_expands?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'email_tweet?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'engagements?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'follows?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'hashtag_clicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'impressions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'likes?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'media_views?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'permalink_clicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'quote_tweets?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'replies?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'retweets?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'shares?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'unfollows?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'unlikes?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'url_clicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'user_profile_clicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      }),
    )
      .or('null')
      .describe('Engagement metric counts for this bucket.'),
    'timestamp?': type('string | null').describe(
      'Start of the metrics bucket, as an ISO 8601 date-time.',
    ),
  }),
)
  .array()
  .describe('Time-bucketed engagement metrics for the Post, one entry per granularity bucket.')
  .configure({ ref: 'AnalyticsTimestampedMetrics' })

export type AnalyticsTimestampedMetrics = typeof AnalyticsTimestampedMetricsSchema.infer

export const AnalyticsSchema = type({
  'app_install_attempts?': 'number.integer',
  'app_opens?': 'number.integer',
  'bookmarks?': 'number.integer',
  'detail_expands?': 'number.integer',
  'email_tweet?': 'number.integer',
  'engagements?': 'number.integer',
  'follows?': 'number.integer',
  'hashtag_clicks?': 'number.integer',
  'id?': 'string',
  'impressions?': 'number.integer',
  'likes?': 'number.integer',
  'media_views?': 'number.integer',
  'permalink_clicks?': 'number.integer',
  'quote_tweets?': 'number.integer',
  'replies?': 'number.integer',
  'retweets?': 'number.integer',
  'shares?': 'number.integer',
  'timestamp?': 'string',
  'timestamped_metrics?': AnalyticsTimestampedMetricsSchema,
  'unfollows?': 'number.integer',
  'unlikes?': 'number.integer',
  'url_clicks?': 'number.integer',
  'user_profile_clicks?': 'number.integer',
}).configure({ ref: 'Analytics' })

export type Analytics = typeof AnalyticsSchema.infer

export const AnalyticsIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Analytics')
  .configure({ ref: 'AnalyticsId' })

export type AnalyticsId = typeof AnalyticsIdSchema.infer

export const AppendMediaUploadRequestSchema = type({
  media: type('File | string').describe(
    'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
  ),
  segment_index: type('number.integer >= 0 & number.integer <= 9999').describe(
    "The segment's position in the file, counting from 0.",
  ),
  '+': 'reject',
}).configure({ ref: 'AppendMediaUploadRequest' })

export type AppendMediaUploadRequest = typeof AppendMediaUploadRequestSchema.infer

export const AppendMediaUploadResponseDataSchema = type({
  'expires_at?': type('number.integer').describe('Epoch seconds when the upload session expires.'),
}).configure({ ref: 'AppendMediaUploadResponseData' })

export type AppendMediaUploadResponseData = typeof AppendMediaUploadResponseDataSchema.infer

export const AppendMediaUploadResponseSchema = type({
  'data?': AppendMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'AppendMediaUploadResponse' })

export type AppendMediaUploadResponse = typeof AppendMediaUploadResponseSchema.infer

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature =
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.infer

export const ApproveChatGroupAdminRequestActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'ApproveChatGroupAdminRequestActionSignatures' })

export type ApproveChatGroupAdminRequestActionSignatures =
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema.infer

export const ApproveChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(ApproveChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'ApproveChatGroupAdminRequestRequest' })

export type ApproveChatGroupAdminRequestRequest =
  typeof ApproveChatGroupAdminRequestRequestSchema.infer

export const ApproveChatGroupAdminRequestResponseDataSchema = type({
  approved: type('boolean').describe('Whether the admin request was approved.'),
}).configure({ ref: 'ApproveChatGroupAdminRequestResponseData' })

export type ApproveChatGroupAdminRequestResponseData =
  typeof ApproveChatGroupAdminRequestResponseDataSchema.infer

export const ApproveChatGroupAdminRequestResponseSchema = type({
  'data?': ApproveChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ApproveChatGroupAdminRequestResponse' })

export type ApproveChatGroupAdminRequestResponse =
  typeof ApproveChatGroupAdminRequestResponseSchema.infer

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'ArchiveChatConversationActionSignaturesMessageEventSignature' })

export type ArchiveChatConversationActionSignaturesMessageEventSignature =
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const ArchiveChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    ArchiveChatConversationActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'ArchiveChatConversationActionSignatures' })

export type ArchiveChatConversationActionSignatures =
  typeof ArchiveChatConversationActionSignaturesSchema.infer

export const ArchiveChatConversationRequestSchema = type({
  'action_signatures?': type(ArchiveChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'ArchiveChatConversationRequest' })

export type ArchiveChatConversationRequest = typeof ArchiveChatConversationRequestSchema.infer

export const ArchiveChatConversationResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
}).configure({ ref: 'ArchiveChatConversationResponseData' })

export type ArchiveChatConversationResponseData =
  typeof ArchiveChatConversationResponseDataSchema.infer

export const ArchiveChatConversationResponseSchema = type({
  'data?': ArchiveChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ArchiveChatConversationResponse' })

export type ArchiveChatConversationResponse = typeof ArchiveChatConversationResponseSchema.infer

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksDataCashtags' })

export type ArticleCreateDraftContentStateBlocksDataCashtags =
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksDataHashtags' })

export type ArticleCreateDraftContentStateBlocksDataHashtags =
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksDataMentions' })

export type ArticleCreateDraftContentStateBlocksDataMentions =
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksDataUrls' })

export type ArticleCreateDraftContentStateBlocksDataUrls =
  typeof ArticleCreateDraftContentStateBlocksDataUrlsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataSchema = type({
  'cashtags?': type(ArticleCreateDraftContentStateBlocksDataCashtagsSchema)
    .array()
    .describe('Cashtag spans in this block.'),
  'hashtags?': type(ArticleCreateDraftContentStateBlocksDataHashtagsSchema)
    .array()
    .describe('Hashtag spans in this block.'),
  'mentions?': type(ArticleCreateDraftContentStateBlocksDataMentionsSchema)
    .array()
    .describe('Mention spans in this block.'),
  'urls?': type(ArticleCreateDraftContentStateBlocksDataUrlsSchema)
    .array()
    .describe('URL spans in this block.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksData' })

export type ArticleCreateDraftContentStateBlocksData =
  typeof ArticleCreateDraftContentStateBlocksDataSchema.infer

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = type({
  key: type('number.integer >= 0').describe('The key of the referenced entity, as an integer.'),
  length: type('number.integer >= 0').describe('Length of the entity range.'),
  offset: type('number.integer >= 0').describe('Start offset in the text.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksEntityRanges' })

export type ArticleCreateDraftContentStateBlocksEntityRanges =
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema.infer

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = type({
  length: type('number.integer >= 0').describe('Length of the styled range.'),
  offset: type('number.integer >= 0').describe('Start offset in the text.'),
  style: type("'bold' | 'italic' | 'strikethrough'").describe('The inline style.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocksInlineStyleRanges' })

export type ArticleCreateDraftContentStateBlocksInlineStyleRanges =
  typeof ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema.infer

export const ArticleCreateDraftContentStateBlocksSchema = type({
  'data?': ArticleCreateDraftContentStateBlocksDataSchema.describe(
    'Block-level metadata for mentions, hashtags, cashtags, and URLs.',
  ),
  'entity_ranges?': type(ArticleCreateDraftContentStateBlocksEntityRangesSchema)
    .array()
    .describe(
      'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
    ),
  'inline_style_ranges?': type(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema)
    .array()
    .describe(
      'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
    ),
  'key?': type('string').describe('Optional block key.'),
  text: type('string').describe(
    'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
  ),
  type: type(
    "'unstyled' | 'header-one' | 'header-two' | 'unordered-list-item' | 'ordered-list-item' | 'blockquote' | 'atomic'",
  ).describe(
    'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
  ),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateBlocks' })

export type ArticleCreateDraftContentStateBlocks =
  typeof ArticleCreateDraftContentStateBlocksSchema.infer

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = type({
  media_category: 'string',
  media_id: 'string',
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateEntitiesValueDataMediaItems' })

export type ArticleCreateDraftContentStateEntitiesValueDataMediaItems =
  typeof ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema.infer

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = type({
  'caption?': type('string').describe('Caption text.'),
  'entity_key?': type('string').describe(
    'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
  ),
  'markdown?': type('string').describe(
    'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
  ),
  'media_items?': type(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema)
    .array()
    .describe('Media keys. Used with type image.'),
  'post_id?': type('string').describe('The ID of the post to embed. Used with type post.'),
  'url?': type('string').describe('The URL. Used with type link.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateEntitiesValueData' })

export type ArticleCreateDraftContentStateEntitiesValueData =
  typeof ArticleCreateDraftContentStateEntitiesValueDataSchema.infer

export const ArticleCreateDraftContentStateEntitiesValueSchema = type({
  data: ArticleCreateDraftContentStateEntitiesValueDataSchema.describe(
    'Fields: post_id (post), url (link), media_items (image), markdown (markdown), entity_key (emoji). divider and latex use an empty data object; latex source is the block text, and emoji uses the block text for the character(s). Tables are markdown; article storage has no table entity type.',
  ),
  mutability: type("'immutable' | 'mutable' | 'segmented'").describe(
    'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
  ),
  type: type("'post' | 'link' | 'image' | 'emoji' | 'markdown' | 'divider' | 'latex'").describe(
    'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
  ),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateEntitiesValue' })

export type ArticleCreateDraftContentStateEntitiesValue =
  typeof ArticleCreateDraftContentStateEntitiesValueSchema.infer

export const ArticleCreateDraftContentStateEntitiesSchema = type({
  key: type('string').describe(
    'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
  ),
  value: ArticleCreateDraftContentStateEntitiesValueSchema,
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentStateEntities' })

export type ArticleCreateDraftContentStateEntities =
  typeof ArticleCreateDraftContentStateEntitiesSchema.infer

export const ArticleCreateDraftContentStateSchema = type({
  blocks: type(ArticleCreateDraftContentStateBlocksSchema)
    .array()
    .describe('The text blocks that make up the article body.'),
  entities: type(ArticleCreateDraftContentStateEntitiesSchema)
    .array()
    .describe(
      'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
    ),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftContentState' })

export type ArticleCreateDraftContentState = typeof ArticleCreateDraftContentStateSchema.infer

export const ArticleCreateDraftCoverMediaSchema = type({
  media_category: type('string').describe('The media category (e.g. tweet_image).'),
  media_id: type('string').describe('The media ID from the media upload endpoint.'),
  '+': 'reject',
}).configure({ ref: 'ArticleCreateDraftCoverMedia' })

export type ArticleCreateDraftCoverMedia = typeof ArticleCreateDraftCoverMediaSchema.infer

export const ArticleCreateDraftRequestSchema = type({
  content_state: ArticleCreateDraftContentStateSchema.describe(
    'DraftJS content state representing the article body. Special formatting (markdown/code/tables, dividers, LaTeX, emoji, images, embedded posts) uses atomic blocks with entity_ranges pointing into entities.',
  ),
  'cover_media?': ArticleCreateDraftCoverMediaSchema.describe(
    'Optional cover media for the Article.',
  ),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The title of the Article.'),
  '+': 'reject',
})
  .describe('Create a draft Article.')
  .configure({ ref: 'ArticleCreateDraftRequest' })

export type ArticleCreateDraftRequest = typeof ArticleCreateDraftRequestSchema.infer

export const ArticleCreateDraftResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the created draft Article.'),
  title: type('string').describe('The title of the draft Article.'),
}).configure({ ref: 'ArticleCreateDraftResponseData' })

export type ArticleCreateDraftResponseData = typeof ArticleCreateDraftResponseDataSchema.infer

export const ArticleCreateDraftResponseSchema = type({
  'data?': ArticleCreateDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ArticleCreateDraftResponse' })

export type ArticleCreateDraftResponse = typeof ArticleCreateDraftResponseSchema.infer

export const ArticlePublishResponseDataSchema = type({
  post_id: type('string').describe('The ID of the post created for the published Article.'),
}).configure({ ref: 'ArticlePublishResponseData' })

export type ArticlePublishResponseData = typeof ArticlePublishResponseDataSchema.infer

export const ArticlePublishResponseSchema = type({
  'data?': ArticlePublishResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ArticlePublishResponse' })

export type ArticlePublishResponse = typeof ArticlePublishResponseSchema.infer

export const BlockUsersDmsResponseDataSchema = type({
  blocked: type('boolean').describe('Indicates whether the target user is DM-blocked.'),
}).configure({ ref: 'BlockUsersDmsResponseData' })

export type BlockUsersDmsResponseData = typeof BlockUsersDmsResponseDataSchema.infer

export const BlockUsersDmsResponseSchema = type({
  'data?': BlockUsersDmsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'BlockUsersDmsResponse' })

export type BlockUsersDmsResponse = typeof BlockUsersDmsResponseSchema.infer

export const BroadcastSchema = type({
  'available_for_replay?': 'boolean',
  'broadcast_id?': 'string',
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'created_at_ms?': 'string',
  'end_ms?': 'string',
  'height?': 'number.integer',
  'id?': 'string',
  'image_url?': 'string',
  'image_url_medium?': 'string',
  'image_url_small?': 'string',
  'is_high_latency?': 'boolean',
  'language?': 'string',
  'live_category_id?': type('string').describe(
    'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
  ),
  'media_key?': 'string',
  'scheduled_end_ms?': 'string',
  'scheduled_start_ms?': 'string',
  'share_url?': 'string',
  'source_id?': type('string').describe(
    'Id of the source the broadcast streams from, as returned by GET /2/sources.',
  ),
  'start_ms?': 'string',
  'state?': 'string',
  'title?': 'string',
  'total_watched?': 'string',
  'total_watching?': 'string',
  'tweet_id?': 'string',
  'twitter_user_id?': 'string',
  'updated_at_ms?': 'string',
  'width?': 'number.integer',
}).configure({ ref: 'Broadcast' })

export type Broadcast = typeof BroadcastSchema.infer

export const BroadcastChatMessageSchema = type({
  'author_id?': 'string',
  'author_name?': 'string',
  'author_username?': 'string',
  'broadcast_id?': 'string',
  'created_at_ms?': 'string',
  'id?': 'string',
  'relay_source?': 'string',
  'relay_user?': 'string',
  'reply_to?': 'string',
  'text?': 'string',
}).configure({ ref: 'BroadcastChatMessage' })

export type BroadcastChatMessage = typeof BroadcastChatMessageSchema.infer

export const BroadcastChatMuteSchema = type({
  'end_at_ms?': type('string').describe(
    'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
  ),
  'user_id?': type('string').describe("The muted user's ID."),
}).configure({ ref: 'BroadcastChatMute' })

export type BroadcastChatMute = typeof BroadcastChatMuteSchema.infer

export const CancelScheduledCallResponseDataSchema = type({
  'cancelled?': type('boolean').describe('Whether the occurrences are cancelled.'),
  '+': 'reject',
}).configure({ ref: 'CancelScheduledCallResponseData' })

export type CancelScheduledCallResponseData = typeof CancelScheduledCallResponseDataSchema.infer

export const CancelScheduledCallResponseSchema = type({
  'data?': CancelScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CancelScheduledCallResponse' })

export type CancelScheduledCallResponse = typeof CancelScheduledCallResponseSchema.infer

export const ChatConversationAdminSettingsSchema = type({
  'add_member?': type('boolean | null').describe('Whether only admins may add members.'),
  'block_screen_capture?': type('boolean | null').describe(
    'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
  ),
  'edit_group_info?': type('boolean | null').describe('Whether only admins may edit group info.'),
  'edit_message_ttl?': type('boolean | null').describe(
    'Whether only admins may edit the message TTL.',
  ),
  'send_message?': type('boolean | null').describe('Whether only admins may send messages.'),
  'start_call?': type('boolean | null').describe('Whether only admins may start a call.'),
})
  .describe('Group actions restricted to admins. true means only admins can perform the action.')
  .configure({ ref: 'ChatConversationAdminSettings' })

export type ChatConversationAdminSettings = typeof ChatConversationAdminSettingsSchema.infer

export const ChatConversationInviteSchema = type({
  'admin_user_id?': type('string | null').describe(
    'Unique identifier of the admin who turned on the invite link.',
  ),
  'expires_at?': type('string | null').describe('When the invite link stops working.'),
  invite_url: type('string').describe('The shareable invite link.'),
  'token?': type('string | null').describe('Token identifying this invite link.'),
  'welcome_message?': type('string | null').describe(
    'Message shown to Users who join through the invite link.',
  ),
})
  .describe('An active invite link for a group Chat conversation.')
  .configure({ ref: 'ChatConversationInvite' })

export type ChatConversationInvite = typeof ChatConversationInviteSchema.infer

export const ChatConversationPendingMemberIdsSchema = type('string[]')
  .describe(
    'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
  )
  .configure({ ref: 'ChatConversationPendingMemberIds' })

export type ChatConversationPendingMemberIds = typeof ChatConversationPendingMemberIdsSchema.infer

export const ChatConversationSchema = type({
  'admin_ids?': 'string[]',
  'admin_settings?': ChatConversationAdminSettingsSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'group_avatar_url?': 'string',
  'group_description?': type('string').describe(
    'The group description, encrypted with the conversation key like group_name.',
  ),
  'group_description_key_version?': type('string').describe(
    'The conversation key version that group_description is encrypted with.',
  ),
  'group_name?': 'string',
  'id?': 'string',
  'invite?': ChatConversationInviteSchema,
  'is_archived?': type('boolean').describe(
    'Whether the authenticated user archived this conversation.',
  ),
  'is_muted?': 'boolean',
  'last_read_event_id?': type('string').describe(
    'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
  ),
  'member_ids?': 'string[]',
  'message_ttl_ms?': 'number.integer',
  'newest_event_id?': type('string').describe(
    'The ID of the latest notifying message in the conversation.',
  ),
  'participant_ids?': 'string[]',
  'pending_member_ids?': ChatConversationPendingMemberIdsSchema,
  'screen_capture_blocking_enabled?': 'boolean',
  'screen_capture_detection_enabled?': 'boolean',
  'type?': 'string',
  'unread?': type('boolean').describe(
    'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ChatConversation' })

export type ChatConversation = typeof ChatConversationSchema.infer

export const ChatGroupInviteSchema = type({
  'conversation_id?': type('string').describe('ID of the group conversation the link joins.'),
  'expires_at?': type('string').describe(
    'When the link expires (ISO 8601). Absent when the link does not expire.',
  ),
  'group_avatar_url?': type('string').describe(
    'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
  ),
  'group_name?': type('string').describe(
    'Group name shown on the invite preview, stored unencrypted.',
  ),
  'invite_url?': type('string').describe('Shareable invite link.'),
  'join_state?': type('string').describe(
    "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
  ),
  'member_count?': type('number.integer').describe('Number of members in the group.'),
  'token?': type('string').describe(
    'Invite token. Together with the conversation ID it identifies the link.',
  ),
  'welcome_message?': type('string').describe('Message shown to people who open the link.'),
}).configure({ ref: 'ChatGroupInvite' })

export type ChatGroupInvite = typeof ChatGroupInviteSchema.infer

export const ChatMediaUploadAppendRequestSchema = type({
  conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
  media: type('File | string').describe(
    'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
  ),
  media_hash_key: type('string').describe('The media hash key returned by the initialize step.'),
  segment_index: type('number.integer >= 0 & number.integer <= 999').describe(
    'The index of this segment in the upload sequence.',
  ),
  '+': 'reject',
}).configure({ ref: 'ChatMediaUploadAppendRequest' })

export type ChatMediaUploadAppendRequest = typeof ChatMediaUploadAppendRequestSchema.infer

export const ChatMediaUploadAppendResponseDataSchema = type({
  'expires_at?': type('number.integer').describe('Epoch seconds when the upload session expires.'),
}).configure({ ref: 'ChatMediaUploadAppendResponseData' })

export type ChatMediaUploadAppendResponseData = typeof ChatMediaUploadAppendResponseDataSchema.infer

export const ChatMediaUploadAppendResponseSchema = type({
  'data?': ChatMediaUploadAppendResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ChatMediaUploadAppendResponse' })

export type ChatMediaUploadAppendResponse = typeof ChatMediaUploadAppendResponseSchema.infer

export const ChatMediaUploadFinalizeRequestSchema = type({
  conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
  media_hash_key: type('string').describe('The media hash key returned by the initialize step.'),
  'message_id?': type('string').describe('Optional message identifier associated with the upload.'),
  num_parts: type('string').describe('Total number of uploaded parts, as a numeric string.'),
  'ttl_msec?': type('string').describe(
    'Optional TTL for the media in milliseconds, as a numeric string.',
  ),
  '+': 'reject',
}).configure({ ref: 'ChatMediaUploadFinalizeRequest' })

export type ChatMediaUploadFinalizeRequest = typeof ChatMediaUploadFinalizeRequestSchema.infer

export const ChatMediaUploadFinalizeResponseDataSchema = type({
  success: type('boolean').describe('Whether the upload was finalized.'),
}).configure({ ref: 'ChatMediaUploadFinalizeResponseData' })

export type ChatMediaUploadFinalizeResponseData =
  typeof ChatMediaUploadFinalizeResponseDataSchema.infer

export const ChatMediaUploadFinalizeResponseSchema = type({
  'data?': ChatMediaUploadFinalizeResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ChatMediaUploadFinalizeResponse' })

export type ChatMediaUploadFinalizeResponse = typeof ChatMediaUploadFinalizeResponseSchema.infer

export const ChatMediaUploadInitializeRequestSchema = type({
  conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
  total_bytes: type('number.integer >= 0').describe('Total size of the media upload in bytes.'),
  '+': 'reject',
}).configure({ ref: 'ChatMediaUploadInitializeRequest' })

export type ChatMediaUploadInitializeRequest = typeof ChatMediaUploadInitializeRequestSchema.infer

export const ChatMediaUploadInitializeResponseDataSchema = type({
  conversation_id: type('string').describe('Canonical ID of the conversation.'),
  media_hash_key: type('string').describe('Hash key addressing the uploaded media.'),
  session_id: type('string').describe('Upload session ID.'),
}).configure({ ref: 'ChatMediaUploadInitializeResponseData' })

export type ChatMediaUploadInitializeResponseData =
  typeof ChatMediaUploadInitializeResponseDataSchema.infer

export const ChatMediaUploadInitializeResponseSchema = type({
  'data?': ChatMediaUploadInitializeResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ChatMediaUploadInitializeResponse' })

export type ChatMediaUploadInitializeResponse = typeof ChatMediaUploadInitializeResponseSchema.infer

export const ChatMessageEventSchema = type({
  'conversation_id?': 'string',
  'conversation_key_version?': type('string').describe(
    "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
  ),
  'conversation_token?': type('string').describe(
    'Usually present on encrypted events; unencrypted events have none.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'encoded_event?': 'string',
  'id?': 'string',
  'is_trusted?': 'boolean',
  'message_event_signature?': type({}).describe(
    'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
  ),
  'previous_id?': 'string',
  'sender_id?': 'string',
}).configure({ ref: 'ChatMessageEvent' })

export type ChatMessageEvent = typeof ChatMessageEventSchema.infer

export const ChatMessageRequestConversationKeyEventsSchema = type('string[]')
  .describe('The conversation key change events needed to decrypt `message_events`.')
  .configure({ ref: 'ChatMessageRequestConversationKeyEvents' })

export type ChatMessageRequestConversationKeyEvents =
  typeof ChatMessageRequestConversationKeyEventsSchema.infer

export const ChatMessageRequestMessageEventsSchema = type('string[]')
  .describe(
    "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
  )
  .configure({ ref: 'ChatMessageRequestMessageEvents' })

export type ChatMessageRequestMessageEvents = typeof ChatMessageRequestMessageEventsSchema.infer

export const ChatMessageRequestSocialProofUserIdsSchema = type('string[]')
  .describe('IDs of users the authenticated user follows who also follow the sender.')
  .configure({ ref: 'ChatMessageRequestSocialProofUserIds' })

export type ChatMessageRequestSocialProofUserIds =
  typeof ChatMessageRequestSocialProofUserIdsSchema.infer

export const ChatMessageRequestSchema = type({
  'conversation_id?': type('string').describe(
    'The 1:1 conversation ID: both user IDs joined by a hyphen.',
  ),
  'conversation_key_events?': ChatMessageRequestConversationKeyEventsSchema,
  'encoded_message_create_event?': type('string').describe(
    'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
  ),
  'has_more_events?': type('boolean').describe(
    'Whether the conversation has older message events than `message_events`.',
  ),
  'message_events?': ChatMessageRequestMessageEventsSchema,
  'sender_id?': type('string').describe('The user ID of the user who sent the request.'),
  'sender_recently_modified_profile?': type('boolean').describe(
    'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
  ),
  'social_proof_user_ids?': ChatMessageRequestSocialProofUserIdsSchema,
}).configure({ ref: 'ChatMessageRequest' })

export type ChatMessageRequest = typeof ChatMessageRequestSchema.infer

export const ChatMessageRequestDetailConversationKeyEventsSchema = type('string[]')
  .describe('The conversation key change events needed to decrypt `message_events`.')
  .configure({ ref: 'ChatMessageRequestDetailConversationKeyEvents' })

export type ChatMessageRequestDetailConversationKeyEvents =
  typeof ChatMessageRequestDetailConversationKeyEventsSchema.infer

export const ChatMessageRequestDetailMessageEventsSchema = type('string[]')
  .describe(
    'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
  )
  .configure({ ref: 'ChatMessageRequestDetailMessageEvents' })

export type ChatMessageRequestDetailMessageEvents =
  typeof ChatMessageRequestDetailMessageEventsSchema.infer

export const ChatMessageRequestDetailSchema = type({
  'conversation_id?': type('string').describe(
    'The 1:1 conversation ID: both user IDs joined by a hyphen.',
  ),
  'conversation_key_events?': ChatMessageRequestDetailConversationKeyEventsSchema,
  'has_more_events?': type('boolean').describe(
    "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
  ),
  'message_events?': ChatMessageRequestDetailMessageEventsSchema,
  'message_request_state?': type('string').describe(
    "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
  ),
  'participant_id?': type('string').describe(
    'The other user in the conversation: the sender when `message_request_state` is `received`.',
  ),
}).configure({ ref: 'ChatMessageRequestDetail' })

export type ChatMessageRequestDetail = typeof ChatMessageRequestDetailSchema.infer

export const ChatPinnedMessageSchema = type({
  'encoded_event?': type('string').describe(
    'Base64-encoded Thrift pin event with end-to-end encrypted contents.',
  ),
}).configure({ ref: 'ChatPinnedMessage' })

export type ChatPinnedMessage = typeof ChatPinnedMessageSchema.infer

export const ChatSettingsAvSettingsSchema = type({
  'av_call_permissions?': type(
    type({
      'accept_calls_from_addressbook?': type('boolean | null').describe(
        'Whether the user accepts calls from address-book contacts.',
      ),
      'accept_calls_from_everyone?': type('boolean | null').describe(
        'Whether the user accepts calls from anyone.',
      ),
      'accept_calls_from_following?': type('boolean | null').describe(
        'Whether the user accepts calls from accounts they follow.',
      ),
      'accept_calls_from_verified?': type('boolean | null').describe(
        'Whether the user accepts calls from verified accounts.',
      ),
    }),
  )
    .or('null')
    .describe('Who may place audio or video calls to the user.'),
  'has_av_calls_enabled?': type('boolean | null').describe(
    'Whether audio and video calls are enabled.',
  ),
  'has_enhanced_call_privacy_enabled?': type('boolean | null').describe(
    'Whether enhanced call privacy is enabled.',
  ),
})
  .describe('Audio and video call settings.')
  .configure({ ref: 'ChatSettingsAvSettings' })

export type ChatSettingsAvSettings = typeof ChatSettingsAvSettingsSchema.infer

export const ChatSettingsSchema = type({
  'allow_dms_from?': type('string').describe(
    'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
  ),
  'always_allow_dms_from_subscribers?': type('boolean').describe(
    "Whether the user's subscribers can always message them regardless of allow_dms_from.",
  ),
  'av_settings?': ChatSettingsAvSettingsSchema,
  'dm_quality_filter?': type('string').describe(
    'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
  ),
  'dm_receipt_settings?': type('string').describe(
    'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
  ),
}).configure({ ref: 'ChatSettings' })

export type ChatSettings = typeof ChatSettingsSchema.infer

export const CommunitySchema = type({
  'access?': 'string',
  'created_at?': 'string',
  'description?': 'string',
  'id?': 'string',
  'join_policy?': 'string',
  'member_count?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'Community' })

export type Community = typeof CommunitySchema.infer

export const CommunityIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Community')
  .configure({ ref: 'CommunityId' })

export type CommunityId = typeof CommunityIdSchema.infer

export const ComplianceJobSchema = type({
  'created_at?': 'string',
  'download_expires_at?': 'string',
  'download_url?': 'string',
  'id?': 'string',
  'name?': 'string',
  'resumable?': 'boolean',
  'status?': 'string',
  'type?': 'string',
  'upload_expires_at?': 'string',
  'upload_url?': 'string',
}).configure({ ref: 'ComplianceJob' })

export type ComplianceJob = typeof ComplianceJobSchema.infer

export const ConnectionSchema = type({
  'client_ip?': 'string',
  'connected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'disconnect_reason?': 'string',
  'disconnected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'endpoint_name?': 'string',
  'id?': 'string',
}).configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe('A two-letter ISO 3166-1 alpha-2 country code.')
  .configure({ ref: 'CountryCode' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CreateAccountActivitySubscriptionRequestSchema = type({}).configure({
  ref: 'CreateAccountActivitySubscriptionRequest',
})

export type CreateAccountActivitySubscriptionRequest =
  typeof CreateAccountActivitySubscriptionRequestSchema.infer

export const CreateAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the subscription is active.'),
}).configure({ ref: 'CreateAccountActivitySubscriptionResponseData' })

export type CreateAccountActivitySubscriptionResponseData =
  typeof CreateAccountActivitySubscriptionResponseDataSchema.infer

export const CreateAccountActivitySubscriptionResponseSchema = type({
  'data?': CreateAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateAccountActivitySubscriptionResponse' })

export type CreateAccountActivitySubscriptionResponse =
  typeof CreateAccountActivitySubscriptionResponseSchema.infer

export const CreateActivitySubscriptionFilterSchema = type({
  'direction?': type("'inbound' | 'outbound'").describe(
    'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Optional event-specific string predicates.'),
  'user_id?': type('string').describe(
    'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateActivitySubscriptionFilter' })

export type CreateActivitySubscriptionFilter = typeof CreateActivitySubscriptionFilterSchema.infer

export const CreateActivitySubscriptionRequestSchema = type({
  event_type: type
    .enumerated(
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
    )
    .describe(
      'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
    ),
  'expires_at?': type('string').describe(
    'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
  ),
  filter: CreateActivitySubscriptionFilterSchema.describe('Subscription filter.'),
  'tag?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Optional caller-defined tag.'),
  'webhook_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Webhook to deliver the subscription events to.'),
  '+': 'reject',
}).configure({ ref: 'CreateActivitySubscriptionRequest' })

export type CreateActivitySubscriptionRequest = typeof CreateActivitySubscriptionRequestSchema.infer

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = type({
  'direction?': type('string').describe(
    'Optional direction filter for directional events. Not present for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Event-specific string predicates applied to the subscription.'),
  'user_id?': type('string').describe('User the subscription is scoped to.'),
  '+': 'reject',
}).configure({ ref: 'CreateActivitySubscriptionResponseDataSubscriptionFilter' })

export type CreateActivitySubscriptionResponseDataSubscriptionFilter =
  typeof CreateActivitySubscriptionResponseDataSubscriptionFilterSchema.infer

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = type({
  'created_at?': type('string').describe('Subscription creation time.'),
  'event_type?': type('string').describe('Activity event type in dot notation.'),
  'expires_at?': type('string').describe('Subscription expiration time.'),
  'filter?':
    CreateActivitySubscriptionResponseDataSubscriptionFilterSchema.describe('Subscription filter.'),
  'subscription_id?': type('string').describe('Unique identifier of the subscription.'),
  'tag?': type('string').describe('Optional caller-defined tag.'),
  'updated_at?': type('string').describe('Subscription last-update time.'),
  'webhook_id?': type('string').describe('Webhook receiving the subscription events.'),
  '+': 'reject',
}).configure({ ref: 'CreateActivitySubscriptionResponseDataSubscription' })

export type CreateActivitySubscriptionResponseDataSubscription =
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema.infer

export const CreateActivitySubscriptionResponseDataSchema = type({
  'subscription?': CreateActivitySubscriptionResponseDataSubscriptionSchema,
}).configure({ ref: 'CreateActivitySubscriptionResponseData' })

export type CreateActivitySubscriptionResponseData =
  typeof CreateActivitySubscriptionResponseDataSchema.infer

export const CreateActivitySubscriptionResponseSchema = type({
  'data?': CreateActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateActivitySubscriptionResponse' })

export type CreateActivitySubscriptionResponse =
  typeof CreateActivitySubscriptionResponseSchema.infer

export const CreateBotRequestSchema = type({
  'display_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe("The bot's display name; defaults to the handle."),
  handle: type('string')
    .and(/^[A-Za-z0-9_]{5,15}$/)
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
    ),
  'org_only?': type('boolean').describe(
    "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
  ),
  'scopes?': type('string[]').describe(
    "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
  ),
  '+': 'reject',
}).configure({ ref: 'CreateBotRequest' })

export type CreateBotRequest = typeof CreateBotRequestSchema.infer

export const CreateBotResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe("Unique identifier of the bot's User account."),
  'name?': type('string').describe("The bot's display name."),
  'org_only?': type('boolean').describe(
    "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
  ),
  'scopes?': type('string[]').describe("Scopes granted to the bot's bearer token."),
  token: type('string').describe(
    "The bot's bearer token. Returned exactly once; store it securely.",
  ),
  'token_expires_at_ms?': type('number.integer').describe(
    "Expiry of the bot's bearer token, in epoch milliseconds.",
  ),
  'username?': type('string').describe("The bot's X handle (screen name)."),
}).configure({ ref: 'CreateBotResponseData' })

export type CreateBotResponseData = typeof CreateBotResponseDataSchema.infer

export const CreateBotResponseSchema = type({
  'data?': CreateBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateBotResponse' })

export type CreateBotResponse = typeof CreateBotResponseSchema.infer

export const CreateBroadcastRequestSchema = type({
  'additional_source_ids?': type('string[]')
    .and(type('1 <= unknown[] <= 2'))
    .describe(
      "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
    ),
  'chat_option?': type('number.integer >= 0 & number.integer <= 6').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'live_category_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
    ),
  'locale?': type('string').describe('Broadcast language, e.g. `en`.'),
  'should_not_tweet?': type('boolean').describe(
    'Skip the Post announcing the broadcast. Defaults to false.',
  ),
  source_id: type('string').describe(
    "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
  ),
  'title?': type('string').describe("Broadcast title. Defaults to the user's display name."),
  '+': 'reject',
}).configure({ ref: 'CreateBroadcastRequest' })

export type CreateBroadcastRequest = typeof CreateBroadcastRequestSchema.infer

export const CreateBroadcastResponseDataSchema = type({
  broadcast_id: type('string').describe('Broadcast id; the same as `id`.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  id: type('string').describe('Broadcast id.'),
  'language?': type('string').describe('Broadcast language.'),
  'live_category_id?': type('string').describe(
    "The broadcast's live category. Missing when it has none.",
  ),
  'media_key?': type('string').describe('Media key of the broadcast.'),
  share_url: type('string').describe("The broadcast's watch page."),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  state: type('string').describe('Broadcast state, `RUNNING` once live.'),
  'title?': type('string').describe('Broadcast title.'),
  'tweet_id?': type('string').describe(
    "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
  ),
}).configure({ ref: 'CreateBroadcastResponseData' })

export type CreateBroadcastResponseData = typeof CreateBroadcastResponseDataSchema.infer

export const CreateBroadcastResponseSchema = type({
  'data?': CreateBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateBroadcastResponse' })

export type CreateBroadcastResponse = typeof CreateBroadcastResponseSchema.infer

export const CreateCallRequestSchema = type({
  'audio_only?': type('boolean').describe('Start the call without video.'),
  'conversation_id?': type('string')
    .and(/^[A-Za-z0-9:_-]+$/)
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('XChat conversation to start the call in.'),
  'join_policy?': type("'open' | 'closed' | 'trusted'").describe(
    "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Title shown to participants.'),
  '+': 'reject',
}).configure({ ref: 'CreateCallRequest' })

export type CreateCallRequest = typeof CreateCallRequestSchema.infer

export const CreateCallResponseDataSchema = type({
  'conversation_id?': type('string').describe('XChat conversation the call belongs to, if any.'),
  'created_at?': type('string').describe('Creation time (RFC 3339).'),
  'host_id?': type('string').describe("X user id of the call's host."),
  id: type('string').describe('Unique identifier of the call; also its join secret.'),
  'join_policy?': type('string').describe(
    "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
  ),
  'join_url?': type('string').describe('Link people open to join the call on X.'),
  'participant_count?': type('number.integer').describe('People in the call right now.'),
  'title?': type('string').describe('Title of the call.'),
  'viewer_may_join?': type('boolean').describe(
    'Whether the authenticated user may join without asking the host.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateCallResponseData' })

export type CreateCallResponseData = typeof CreateCallResponseDataSchema.infer

export const CreateCallResponseSchema = type({
  'data?': CreateCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateCallResponse' })

export type CreateCallResponse = typeof CreateCallResponseSchema.infer

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'CreateChatConversationActionSignaturesMessageEventSignature' })

export type CreateChatConversationActionSignaturesMessageEventSignature =
  typeof CreateChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const CreateChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    CreateChatConversationActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'CreateChatConversationActionSignatures' })

export type CreateChatConversationActionSignatures =
  typeof CreateChatConversationActionSignaturesSchema.infer

export const CreateChatConversationConversationParticipantKeysSchema = type({
  encrypted_conversation_key: type('string').describe(
    "Conversation key encrypted with this participant's public key.",
  ),
  public_key_version: type('string').describe(
    "Version of the participant's public key used for encryption.",
  ),
  user_id: type('string').describe('Participant user ID.'),
}).configure({ ref: 'CreateChatConversationConversationParticipantKeys' })

export type CreateChatConversationConversationParticipantKeys =
  typeof CreateChatConversationConversationParticipantKeysSchema.infer

export const CreateChatConversationRequestSchema = type({
  'action_signatures?': type(CreateChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'base64_encoded_key_rotation?': type('string').describe('Base64-encoded key rotation payload.'),
  conversation_id: type('string').describe('Client-generated conversation ID.'),
  conversation_key_version: type('string').describe('Version of the conversation encryption key.'),
  conversation_participant_keys: type(CreateChatConversationConversationParticipantKeysSchema)
    .array()
    .describe('Encrypted conversation keys for each participant.'),
  'group_admins?': type('string[]').describe(
    'User IDs of group admins. Defaults to the creator if omitted.',
  ),
  'group_avatar_url?': type('string').describe(
    'URL of the avatar image for the group conversation.',
  ),
  'group_description?': type('string').describe('Description for the group conversation.'),
  group_members: type('string[]').describe(
    'User IDs of group members to include in the conversation.',
  ),
  'group_name?': type('string').describe('Display name for the group conversation.'),
  'ttl_msec?': type('string').describe(
    'Message time-to-live in milliseconds. Messages expire after this duration.',
  ),
}).configure({ ref: 'CreateChatConversationRequest' })

export type CreateChatConversationRequest = typeof CreateChatConversationRequestSchema.infer

export const CreateChatConversationResponseDataSchema = type({
  conversation_id: type('string').describe('Canonical ID of the created conversation.'),
  'conversation_key_change_sequence_id?': type('string').describe(
    'Sequence ID of the conversation key change.',
  ),
}).configure({ ref: 'CreateChatConversationResponseData' })

export type CreateChatConversationResponseData =
  typeof CreateChatConversationResponseDataSchema.infer

export const CreateChatConversationResponseSchema = type({
  'data?': CreateChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateChatConversationResponse' })

export type CreateChatConversationResponse = typeof CreateChatConversationResponseSchema.infer

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignature =
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.infer

export const CreateChatGroupAdminRequestActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'CreateChatGroupAdminRequestActionSignatures' })

export type CreateChatGroupAdminRequestActionSignatures =
  typeof CreateChatGroupAdminRequestActionSignaturesSchema.infer

export const CreateChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(CreateChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'CreateChatGroupAdminRequestRequest' })

export type CreateChatGroupAdminRequestRequest =
  typeof CreateChatGroupAdminRequestRequestSchema.infer

export const CreateChatGroupAdminRequestResponseDataSchema = type({
  requested: type('boolean').describe('Whether the admin request was created.'),
}).configure({ ref: 'CreateChatGroupAdminRequestResponseData' })

export type CreateChatGroupAdminRequestResponseData =
  typeof CreateChatGroupAdminRequestResponseDataSchema.infer

export const CreateChatGroupAdminRequestResponseSchema = type({
  'data?': CreateChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateChatGroupAdminRequestResponse' })

export type CreateChatGroupAdminRequestResponse =
  typeof CreateChatGroupAdminRequestResponseSchema.infer

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignature' })

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignature =
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema.infer

export const CreateChatGroupJoinRequestActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'CreateChatGroupJoinRequestActionSignatures' })

export type CreateChatGroupJoinRequestActionSignatures =
  typeof CreateChatGroupJoinRequestActionSignaturesSchema.infer

export const CreateChatGroupJoinRequestRequestSchema = type({
  'action_signatures?': type(CreateChatGroupJoinRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  token: type('string')
    .and(/^[A-Za-z0-9_-]{10}$/)
    .describe("The 10-character invite token from the group's invite link."),
  '+': 'reject',
}).configure({ ref: 'CreateChatGroupJoinRequestRequest' })

export type CreateChatGroupJoinRequestRequest = typeof CreateChatGroupJoinRequestRequestSchema.infer

export const CreateChatGroupJoinRequestResponseDataSchema = type({
  requested: type('boolean').describe('Whether the join request was created.'),
}).configure({ ref: 'CreateChatGroupJoinRequestResponseData' })

export type CreateChatGroupJoinRequestResponseData =
  typeof CreateChatGroupJoinRequestResponseDataSchema.infer

export const CreateChatGroupJoinRequestResponseSchema = type({
  'data?': CreateChatGroupJoinRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateChatGroupJoinRequestResponse' })

export type CreateChatGroupJoinRequestResponse =
  typeof CreateChatGroupJoinRequestResponseSchema.infer

export const CreateCommunityNotesInfoSchema = type({
  classification: type("'misinformed_or_potentially_misleading' | 'not_misleading'").describe(
    'Community Note classification.',
  ),
  'is_media_note?': type('boolean').describe('Whether the note is a media note.'),
  misleading_tags: type(
    "'disputed_claim_as_fact' | 'factual_error' | 'manipulated_media' | 'misinterpreted_satire' | 'missing_important_context' | 'other' | 'outdated_information'",
  )
    .array()
    .describe('Tags describing why the Post is misleading.'),
  text: type('string')
    .and(/^(?=[\s\S]*https?:\/\/\S+)[\s\S]+$/)
    .describe('The text summary of the Community Note (must contain a URL).'),
  trustworthy_sources: type('boolean').describe('Whether the note cites trustworthy sources.'),
  '+': 'reject',
}).configure({ ref: 'CreateCommunityNotesInfo' })

export type CreateCommunityNotesInfo = typeof CreateCommunityNotesInfoSchema.infer

export const CreateCommunityNotesRequestSchema = type({
  info: CreateCommunityNotesInfoSchema.describe('The Community Note contents.'),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the Post the note is about.'),
  test_mode: type('boolean').describe(
    'If true, the note is only for testing and is not publicly visible.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateCommunityNotesRequest' })

export type CreateCommunityNotesRequest = typeof CreateCommunityNotesRequestSchema.infer

export const CreateCommunityNotesResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created Community Note.'),
}).configure({ ref: 'CreateCommunityNotesResponseData' })

export type CreateCommunityNotesResponseData = typeof CreateCommunityNotesResponseDataSchema.infer

export const CreateCommunityNotesResponseSchema = type({
  'data?': CreateCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateCommunityNotesResponse' })

export type CreateCommunityNotesResponse = typeof CreateCommunityNotesResponseSchema.infer

export const CreateComplianceJobsRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('A user-provided name for this job.'),
  'resumable?': type('boolean').describe(
    'Whether to enable the upload URL with support for resumable uploads.',
  ),
  type: type("'tweets' | 'users'").describe('Type of compliance job to list.'),
  '+': 'reject',
}).configure({ ref: 'CreateComplianceJobsRequest' })

export type CreateComplianceJobsRequest = typeof CreateComplianceJobsRequestSchema.infer

export const CreateComplianceJobsResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateComplianceJobsResponse' })

export type CreateComplianceJobsResponse = typeof CreateComplianceJobsResponseSchema.infer

export const CreateDirectMessagesByConversationIdAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
}).configure({ ref: 'CreateDirectMessagesByConversationIdAttachments' })

export type CreateDirectMessagesByConversationIdAttachments =
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema.infer

export const CreateDirectMessagesByConversationIdRequestSchema = type('unknown | unknown')
  .describe('At least one of `text`, `attachments` is required.')
  .configure({ ref: 'CreateDirectMessagesByConversationIdRequest' })

export type CreateDirectMessagesByConversationIdRequest =
  typeof CreateDirectMessagesByConversationIdRequestSchema.infer

export const CreateDirectMessagesByConversationIdResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The conversation the message was sent to.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
}).configure({ ref: 'CreateDirectMessagesByConversationIdResponseData' })

export type CreateDirectMessagesByConversationIdResponseData =
  typeof CreateDirectMessagesByConversationIdResponseDataSchema.infer

export const CreateDirectMessagesByConversationIdResponseSchema = type({
  'data?': CreateDirectMessagesByConversationIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateDirectMessagesByConversationIdResponse' })

export type CreateDirectMessagesByConversationIdResponse =
  typeof CreateDirectMessagesByConversationIdResponseSchema.infer

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
}).configure({ ref: 'CreateDirectMessagesByParticipantIdAttachments' })

export type CreateDirectMessagesByParticipantIdAttachments =
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema.infer

export const CreateDirectMessagesByParticipantIdRequestSchema = type('unknown | unknown')
  .describe('At least one of `text`, `attachments` is required.')
  .configure({ ref: 'CreateDirectMessagesByParticipantIdRequest' })

export type CreateDirectMessagesByParticipantIdRequest =
  typeof CreateDirectMessagesByParticipantIdRequestSchema.infer

export const CreateDirectMessagesByParticipantIdResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The conversation the message was sent to.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
}).configure({ ref: 'CreateDirectMessagesByParticipantIdResponseData' })

export type CreateDirectMessagesByParticipantIdResponseData =
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema.infer

export const CreateDirectMessagesByParticipantIdResponseSchema = type({
  'data?': CreateDirectMessagesByParticipantIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateDirectMessagesByParticipantIdResponse' })

export type CreateDirectMessagesByParticipantIdResponse =
  typeof CreateDirectMessagesByParticipantIdResponseSchema.infer

export const CreateDirectMessagesConversationMessageAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
}).configure({ ref: 'CreateDirectMessagesConversationMessageAttachments' })

export type CreateDirectMessagesConversationMessageAttachments =
  typeof CreateDirectMessagesConversationMessageAttachmentsSchema.infer

export const CreateDirectMessagesConversationMessageSchema = type({
  'attachments?': type(CreateDirectMessagesConversationMessageAttachmentsSchema)
    .array()
    .describe('Attachments to include with the message.'),
  'text?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the Direct Message.'),
  '+': 'reject',
}).configure({ ref: 'CreateDirectMessagesConversationMessage' })

export type CreateDirectMessagesConversationMessage =
  typeof CreateDirectMessagesConversationMessageSchema.infer

export const CreateDirectMessagesConversationRequestSchema = type({
  conversation_type: type("'Group'").describe(
    'The conversation type to create. Supports `Group` only.',
  ),
  message: CreateDirectMessagesConversationMessageSchema.describe(
    'The initial Direct Message to send to the conversation.',
  ),
  participant_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('2 <= unknown[] <= 49'))
    .describe('Participants for the conversation.'),
  '+': 'reject',
}).configure({ ref: 'CreateDirectMessagesConversationRequest' })

export type CreateDirectMessagesConversationRequest =
  typeof CreateDirectMessagesConversationRequestSchema.infer

export const CreateDirectMessagesConversationResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The id of the created conversation.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
}).configure({ ref: 'CreateDirectMessagesConversationResponseData' })

export type CreateDirectMessagesConversationResponseData =
  typeof CreateDirectMessagesConversationResponseDataSchema.infer

export const CreateDirectMessagesConversationResponseSchema = type({
  'data?': CreateDirectMessagesConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateDirectMessagesConversationResponse' })

export type CreateDirectMessagesConversationResponse =
  typeof CreateDirectMessagesConversationResponseSchema.infer

export const CreateListsRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Description of the List (up to 100 characters).'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Name of the List (1-25 characters).'),
  'private?': type('boolean').describe('Whether the List is private.'),
  '+': 'reject',
}).configure({ ref: 'CreateListsRequest' })

export type CreateListsRequest = typeof CreateListsRequestSchema.infer

export const CreateListsResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created List.'),
  name: type('string').describe('The name of the created List.'),
}).configure({ ref: 'CreateListsResponseData' })

export type CreateListsResponseData = typeof CreateListsResponseDataSchema.infer

export const CreateListsResponseSchema = type({
  'data?': CreateListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateListsResponse' })

export type CreateListsResponse = typeof CreateListsResponseSchema.infer

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = type({
  'allow_download?': 'boolean',
}).configure({ ref: 'CreateMediaMetadataMetadataAllowDownloadStatus' })

export type CreateMediaMetadataMetadataAllowDownloadStatus =
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema.infer

export const CreateMediaMetadataMetadataAltTextSchema = type({
  text: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
}).configure({ ref: 'CreateMediaMetadataMetadataAltText' })

export type CreateMediaMetadataMetadataAltText =
  typeof CreateMediaMetadataMetadataAltTextSchema.infer

export const CreateMediaMetadataMetadataContentExpirationSchema = type({
  timestamp_sec: 'number',
}).configure({ ref: 'CreateMediaMetadataMetadataContentExpiration' })

export type CreateMediaMetadataMetadataContentExpiration =
  typeof CreateMediaMetadataMetadataContentExpirationSchema.infer

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = type({
  whitelist: 'string[]',
}).configure({ ref: 'CreateMediaMetadataMetadataDomainRestrictions' })

export type CreateMediaMetadataMetadataDomainRestrictions =
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema.infer

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = type({
  id: 'string',
  provider: 'string',
}).configure({ ref: 'CreateMediaMetadataMetadataFoundMediaOrigin' })

export type CreateMediaMetadataMetadataFoundMediaOrigin =
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema.infer

export const CreateMediaMetadataMetadataManagementInfoSchema = type({
  managed: 'boolean',
}).configure({ ref: 'CreateMediaMetadataMetadataManagementInfo' })

export type CreateMediaMetadataMetadataManagementInfo =
  typeof CreateMediaMetadataMetadataManagementInfoSchema.infer

export const CreateMediaMetadataMetadataPreviewImageSchema = type({
  media_key: type({}),
}).configure({ ref: 'CreateMediaMetadataMetadataPreviewImage' })

export type CreateMediaMetadataMetadataPreviewImage =
  typeof CreateMediaMetadataMetadataPreviewImageSchema.infer

export const CreateMediaMetadataMetadataSharedInfoSchema = type({ shared: 'boolean' }).configure({
  ref: 'CreateMediaMetadataMetadataSharedInfo',
})

export type CreateMediaMetadataMetadataSharedInfo =
  typeof CreateMediaMetadataMetadataSharedInfoSchema.infer

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = type({}).configure({
  ref: 'CreateMediaMetadataMetadataStickerInfoStickers',
})

export type CreateMediaMetadataMetadataStickerInfoStickers =
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema.infer

export const CreateMediaMetadataMetadataStickerInfoSchema = type({
  stickers: type(CreateMediaMetadataMetadataStickerInfoStickersSchema).array(),
}).configure({ ref: 'CreateMediaMetadataMetadataStickerInfo' })

export type CreateMediaMetadataMetadataStickerInfo =
  typeof CreateMediaMetadataMetadataStickerInfoSchema.infer

export const CreateMediaMetadataMetadataUploadSourceSchema = type({
  upload_source: 'string',
}).configure({ ref: 'CreateMediaMetadataMetadataUploadSource' })

export type CreateMediaMetadataMetadataUploadSource =
  typeof CreateMediaMetadataMetadataUploadSourceSchema.infer

export const CreateMediaMetadataMetadataSchema = type({
  'allow_download_status?': CreateMediaMetadataMetadataAllowDownloadStatusSchema,
  'alt_text?': CreateMediaMetadataMetadataAltTextSchema,
  'audience_policy?': type({}),
  'content_expiration?': CreateMediaMetadataMetadataContentExpirationSchema,
  'domain_restrictions?': CreateMediaMetadataMetadataDomainRestrictionsSchema,
  'found_media_origin?': CreateMediaMetadataMetadataFoundMediaOriginSchema,
  'geo_restrictions?': type({}),
  'management_info?': CreateMediaMetadataMetadataManagementInfoSchema,
  'preview_image?': CreateMediaMetadataMetadataPreviewImageSchema,
  'sensitive_media_warning?': type({}),
  'shared_info?': CreateMediaMetadataMetadataSharedInfoSchema,
  'sticker_info?': CreateMediaMetadataMetadataStickerInfoSchema,
  'upload_source?': CreateMediaMetadataMetadataUploadSourceSchema,
}).configure({ ref: 'CreateMediaMetadataMetadata' })

export type CreateMediaMetadataMetadata = typeof CreateMediaMetadataMetadataSchema.infer

export const CreateMediaMetadataRequestSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The media id the metadata is attached to.'),
  metadata: CreateMediaMetadataMetadataSchema.describe(
    'User-defined metadata to associate with the media.',
  ),
}).configure({ ref: 'CreateMediaMetadataRequest' })

export type CreateMediaMetadataRequest = typeof CreateMediaMetadataRequestSchema.infer

export const CreateMediaMetadataResponseDataSchema = type({
  'associated_metadata?': type({}).describe('The metadata now associated with the media.'),
  id: type('string').describe('The media id the metadata was attached to.'),
}).configure({ ref: 'CreateMediaMetadataResponseData' })

export type CreateMediaMetadataResponseData = typeof CreateMediaMetadataResponseDataSchema.infer

export const CreateMediaMetadataResponseSchema = type({
  'data?': CreateMediaMetadataResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateMediaMetadataResponse' })

export type CreateMediaMetadataResponse = typeof CreateMediaMetadataResponseSchema.infer

export const CreateMediaSubtitlesSubtitlesSchema = type({
  'display_name?': type('string').describe('Language name in a human readable form.'),
  'id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The media id of the subtitle track.'),
  'language_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('BCP47 language code of the subtitle track.'),
}).configure({ ref: 'CreateMediaSubtitlesSubtitles' })

export type CreateMediaSubtitlesSubtitles = typeof CreateMediaSubtitlesSubtitlesSchema.infer

export const CreateMediaSubtitlesRequestSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The media id of the video the subtitles belong to.'),
  media_category: type("'AmplifyVideo' | 'TweetVideo'").describe(
    'The media category of the target media.',
  ),
  subtitles: CreateMediaSubtitlesSubtitlesSchema.describe(
    'The subtitle tracks to associate with the media.',
  ),
}).configure({ ref: 'CreateMediaSubtitlesRequest' })

export type CreateMediaSubtitlesRequest = typeof CreateMediaSubtitlesRequestSchema.infer

export const CreateMediaSubtitlesResponseDataSchema = type({
  'associated_subtitles?': type({}).describe('The subtitles now associated with the media.'),
  'id?': type('string').describe('The media id.'),
  'media_category?': type('string').describe('The media category.'),
}).configure({ ref: 'CreateMediaSubtitlesResponseData' })

export type CreateMediaSubtitlesResponseData = typeof CreateMediaSubtitlesResponseDataSchema.infer

export const CreateMediaSubtitlesResponseSchema = type({
  'data?': CreateMediaSubtitlesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateMediaSubtitlesResponse' })

export type CreateMediaSubtitlesResponse = typeof CreateMediaSubtitlesResponseSchema.infer

export const CreatePostDraftClipSchema = type({
  end_seconds: type('number.integer >= 1').describe(
    'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
  ),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    ),
  start_seconds: type('number.integer >= 0').describe(
    'Second of the video at which the clip starts.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftClip' })

export type CreatePostDraftClip = typeof CreatePostDraftClipSchema.infer

export const CreatePostDraftEditOptionsSchema = type({
  previous_post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the Post being edited.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftEditOptions' })

export type CreatePostDraftEditOptions = typeof CreatePostDraftEditOptionsSchema.infer

export const CreatePostDraftGeoSchema = type({
  place_id: type('string').describe('Place ID for geo tagging.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftGeo' })

export type CreatePostDraftGeo = typeof CreatePostDraftGeoSchema.infer

export const CreatePostDraftMediaCallToActionsAppInstallSchema = type({
  'app_store_id?': type('string').describe('Apple App Store iPhone app id.'),
  'ipad_app_store_id?': type('string').describe('Apple App Store iPad app id.'),
  'play_store_id?': type('string').describe('Google Play Store app id.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftMediaCallToActionsAppInstall' })

export type CreatePostDraftMediaCallToActionsAppInstall =
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema.infer

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftMediaCallToActionsVisitSite' })

export type CreatePostDraftMediaCallToActionsVisitSite =
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema.infer

export const CreatePostDraftMediaCallToActionsWatchNowSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftMediaCallToActionsWatchNow' })

export type CreatePostDraftMediaCallToActionsWatchNow =
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema.infer

export const CreatePostDraftMediaCallToActionsSchema = type({
  'app_install?': CreatePostDraftMediaCallToActionsAppInstallSchema.describe(
    'App Install CTA. At least one store id should be provided.',
  ),
  'visit_site?': CreatePostDraftMediaCallToActionsVisitSiteSchema.describe('Visit Site CTA.'),
  'watch_now?': CreatePostDraftMediaCallToActionsWatchNowSchema.describe('Watch Now CTA.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftMediaCallToActions' })

export type CreatePostDraftMediaCallToActions = typeof CreatePostDraftMediaCallToActionsSchema.infer

export const CreatePostDraftMediaSchema = type({
  'call_to_actions?': CreatePostDraftMediaCallToActionsSchema.describe(
    'Call-to-action button rendered on the media entity.',
  ),
  'description?': type('string').describe(
    'Description for the media, rendered on the Post card for video and Amplify content.',
  ),
  'embeddable?': type('boolean').describe(
    "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
  ),
  media_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('1 <= unknown[] <= 20'))
    .describe('Media IDs to attach to the Post, in the order given.'),
  'preview_media_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Media id whose asset is used as the preview image.'),
  'tagged_user_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] <= 10'))
    .describe('User IDs tagged in the media.'),
  'title?': type('string').describe(
    'Title for the media, rendered on the Post card for video and Amplify content.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftMedia' })

export type CreatePostDraftMedia = typeof CreatePostDraftMediaSchema.infer

export const CreatePostDraftPollSchema = type({
  duration_minutes: type('number.integer >= 5 & number.integer <= 10080').describe(
    'Duration of the poll in minutes.',
  ),
  options: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
    ).array(),
  )
    .and(type('2 <= unknown[] <= 4'))
    .describe('Poll options (2-4 choices, 1-25 characters each).'),
  'reply_settings?': type("'following' | 'mentionedUsers' | 'subscribers' | 'verified'").describe(
    'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftPoll' })

export type CreatePostDraftPoll = typeof CreatePostDraftPollSchema.infer

export const CreatePostDraftReplySchema = type({
  'auto_populate_reply_metadata?': type('boolean').describe(
    'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
  ),
  'exclude_reply_user_ids?': type('string[]').describe(
    'User IDs to exclude from the reply thread.',
  ),
  in_reply_to_tweet_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the tweet being replied to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftReply' })

export type CreatePostDraftReply = typeof CreatePostDraftReplySchema.infer

export const CreatePostDraftRequestSchema = type({
  'card_uri?': type('string').describe('Card URI parameter.'),
  'clip?': CreatePostDraftClipSchema.describe(
    "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
  ),
  'community_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Community to post the tweet to.'),
  'direct_message_deep_link?': type('string').describe('Direct message deep link.'),
  'edit_options?': CreatePostDraftEditOptionsSchema.describe(
    'Edit an existing tweet rather than creating a new one.',
  ),
  'for_super_followers_only?': type('boolean').describe('Restrict tweet to super followers.'),
  'geo?': CreatePostDraftGeoSchema.describe('Geo location for the tweet.'),
  'made_with_ai?': type('boolean').describe('Disclose that the tweet contains AI-generated media.'),
  'media?': CreatePostDraftMediaSchema.describe('Media attachments.'),
  'nullcast?': type('boolean').describe('If true, the tweet is not shown in the public timeline.'),
  'paid_partnership?': type('boolean').describe('Disclose that the tweet is a paid partnership.'),
  'poll?': CreatePostDraftPollSchema.describe('Poll configuration.'),
  'quote_tweet_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Tweet ID to quote.'),
  'reply?': CreatePostDraftReplySchema.describe('Tweet reply configuration.'),
  'reply_settings?': type("'following' | 'mentionedUsers' | 'subscribers' | 'verified'").describe(
    'Who can reply to this tweet.',
  ),
  'share_with_followers?': type('boolean').describe(
    'Share an exclusive (super-follower) tweet with all followers.',
  ),
  'text?': type('string').describe(
    'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostDraftRequest' })

export type CreatePostDraftRequest = typeof CreatePostDraftRequestSchema.infer

export const CreatePostDraftResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the saved draft.'),
  text: type('string').describe('The text of the saved draft.'),
}).configure({ ref: 'CreatePostDraftResponseData' })

export type CreatePostDraftResponseData = typeof CreatePostDraftResponseDataSchema.infer

export const CreatePostDraftResponseSchema = type({
  'data?': CreatePostDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreatePostDraftResponse' })

export type CreatePostDraftResponse = typeof CreatePostDraftResponseSchema.infer

export const CreatePostsClipSchema = type({
  end_seconds: type('number.integer >= 1').describe(
    'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
  ),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    ),
  start_seconds: type('number.integer >= 0').describe(
    'Second of the video at which the clip starts.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostsClip' })

export type CreatePostsClip = typeof CreatePostsClipSchema.infer

export const CreatePostsEditOptionsSchema = type({
  previous_post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the Post being edited.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsEditOptions' })

export type CreatePostsEditOptions = typeof CreatePostsEditOptionsSchema.infer

export const CreatePostsGeoSchema = type({
  place_id: type('string').describe('Place ID for geo tagging.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsGeo' })

export type CreatePostsGeo = typeof CreatePostsGeoSchema.infer

export const CreatePostsMediaCallToActionsAppInstallSchema = type({
  'app_store_id?': type('string').describe('Apple App Store iPhone app id.'),
  'ipad_app_store_id?': type('string').describe('Apple App Store iPad app id.'),
  'play_store_id?': type('string').describe('Google Play Store app id.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsMediaCallToActionsAppInstall' })

export type CreatePostsMediaCallToActionsAppInstall =
  typeof CreatePostsMediaCallToActionsAppInstallSchema.infer

export const CreatePostsMediaCallToActionsVisitSiteSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsMediaCallToActionsVisitSite' })

export type CreatePostsMediaCallToActionsVisitSite =
  typeof CreatePostsMediaCallToActionsVisitSiteSchema.infer

export const CreatePostsMediaCallToActionsWatchNowSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsMediaCallToActionsWatchNow' })

export type CreatePostsMediaCallToActionsWatchNow =
  typeof CreatePostsMediaCallToActionsWatchNowSchema.infer

export const CreatePostsMediaCallToActionsSchema = type({
  'app_install?': CreatePostsMediaCallToActionsAppInstallSchema.describe(
    'App Install CTA. At least one store id should be provided.',
  ),
  'visit_site?': CreatePostsMediaCallToActionsVisitSiteSchema.describe('Visit Site CTA.'),
  'watch_now?': CreatePostsMediaCallToActionsWatchNowSchema.describe('Watch Now CTA.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsMediaCallToActions' })

export type CreatePostsMediaCallToActions = typeof CreatePostsMediaCallToActionsSchema.infer

export const CreatePostsMediaSchema = type({
  'call_to_actions?': CreatePostsMediaCallToActionsSchema.describe(
    'Call-to-action button rendered on the media entity.',
  ),
  'description?': type('string').describe(
    'Description for the media, rendered on the Post card for video and Amplify content.',
  ),
  'embeddable?': type('boolean').describe(
    "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
  ),
  media_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('1 <= unknown[] <= 20'))
    .describe('Media IDs to attach to the Post, in the order given.'),
  'preview_media_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Media id whose asset is used as the preview image.'),
  'tagged_user_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] <= 10'))
    .describe('User IDs tagged in the media.'),
  'title?': type('string').describe(
    'Title for the media, rendered on the Post card for video and Amplify content.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostsMedia' })

export type CreatePostsMedia = typeof CreatePostsMediaSchema.infer

export const CreatePostsPollSchema = type({
  duration_minutes: type('number.integer >= 5 & number.integer <= 10080').describe(
    'Duration of the poll in minutes.',
  ),
  options: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
    ).array(),
  )
    .and(type('2 <= unknown[] <= 4'))
    .describe('Poll options (2-4 choices, 1-25 characters each).'),
  'reply_settings?': type("'following' | 'mentionedUsers' | 'subscribers' | 'verified'").describe(
    'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostsPoll' })

export type CreatePostsPoll = typeof CreatePostsPollSchema.infer

export const CreatePostsReplySchema = type({
  'auto_populate_reply_metadata?': type('boolean').describe(
    'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
  ),
  'exclude_reply_user_ids?': type('string[]').describe(
    'User IDs to exclude from the reply thread.',
  ),
  in_reply_to_tweet_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the tweet being replied to.'),
  '+': 'reject',
}).configure({ ref: 'CreatePostsReply' })

export type CreatePostsReply = typeof CreatePostsReplySchema.infer

export const CreatePostsRequestSchema = type({
  'card_uri?': type('string').describe('Card URI parameter.'),
  'clip?': CreatePostsClipSchema.describe(
    "Clip of another Post's video to share. Cannot be combined with media, a poll, a card, a quoted Post or a direct message deep link.",
  ),
  'community_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Community to post the tweet to.'),
  'direct_message_deep_link?': type('string').describe('Direct message deep link.'),
  'edit_options?': CreatePostsEditOptionsSchema.describe(
    'Edit an existing tweet rather than creating a new one.',
  ),
  'for_super_followers_only?': type('boolean').describe('Restrict tweet to super followers.'),
  'geo?': CreatePostsGeoSchema.describe('Geo location for the tweet.'),
  'made_with_ai?': type('boolean').describe('Disclose that the tweet contains AI-generated media.'),
  'media?': CreatePostsMediaSchema.describe('Media attachments.'),
  'nullcast?': type('boolean').describe('If true, the tweet is not shown in the public timeline.'),
  'paid_partnership?': type('boolean').describe('Disclose that the tweet is a paid partnership.'),
  'poll?': CreatePostsPollSchema.describe('Poll configuration.'),
  'quote_tweet_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Tweet ID to quote.'),
  'reply?': CreatePostsReplySchema.describe('Tweet reply configuration.'),
  'reply_settings?': type("'following' | 'mentionedUsers' | 'subscribers' | 'verified'").describe(
    'Who can reply to this tweet.',
  ),
  'share_with_followers?': type('boolean').describe(
    'Share an exclusive (super-follower) tweet with all followers.',
  ),
  'text?': type('string').describe(
    'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreatePostsRequest' })

export type CreatePostsRequest = typeof CreatePostsRequestSchema.infer

export const CreatePostsResponseDataSchema = type({
  'edit_history_post_ids?': type('string[]').describe(
    "Post IDs in this Post's edit history chain.",
  ),
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the created Post.'),
  text: type('string').describe('The content of the created Post.'),
}).configure({ ref: 'CreatePostsResponseData' })

export type CreatePostsResponseData = typeof CreatePostsResponseDataSchema.infer

export const CreatePostsResponseSchema = type({
  'data?': CreatePostsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreatePostsResponse' })

export type CreatePostsResponse = typeof CreatePostsResponseSchema.infer

export const CreateScheduledBroadcastRecurrenceSchema = type({
  frequency: type("'Daily' | 'Weekly'").describe('Recurrence frequency.'),
  repeats: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Number of repeats (numeric string).'),
  '+': 'reject',
}).configure({ ref: 'CreateScheduledBroadcastRecurrence' })

export type CreateScheduledBroadcastRecurrence =
  typeof CreateScheduledBroadcastRecurrenceSchema.infer

export const CreateScheduledBroadcastRequestSchema = type({
  'available_for_replay?': type('boolean').describe('Enable replay.'),
  'chat_option?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    ),
  'description?': type('string').describe('Description.'),
  'is_locked?': type('boolean').describe('Lock the broadcast.'),
  'locale?': type('string').describe('Locale.'),
  'manual_publish?': type('boolean').describe(
    'If true, do not auto-publish at start; call POST .../live when ready.',
  ),
  'recurrence?': CreateScheduledBroadcastRecurrenceSchema.describe(
    'Deprecated: recurring schedules are being retired and requests that include `recurrence` will be rejected. Create each occurrence as its own scheduled broadcast.',
  ),
  'scheduled_end_ms?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
    ),
  scheduled_start_ms: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Start time, ms since Unix epoch (decimal string).'),
  source_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    ),
  'telecast_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'Deprecated: telecast associations are being retired and this field will be ignored.',
    ),
  'thumbnail_media_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Pre-live slate media id (numeric string).'),
  'title?': type('string').describe('Title / status text.'),
  '+': 'reject',
}).configure({ ref: 'CreateScheduledBroadcastRequest' })

export type CreateScheduledBroadcastRequest = typeof CreateScheduledBroadcastRequestSchema.infer

export const CreateScheduledBroadcastResponseDataSchema = type({
  'available_for_replay?': type('boolean').describe('Whether replay is enabled.'),
  'broadcast_id?': type('string').describe(
    'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
  ),
  'chat_option?': type('string').describe(
    "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
  ),
  'description?': type('string').describe('Optional description.'),
  'locale?': type('string').describe('Optional locale.'),
  'manual_publish?': type('boolean').describe(
    'When true, coordinator will not auto-publish; call POST .../live when ready.',
  ),
  'recurring_schedule_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'scheduled_broadcast_id?': type('string').describe(
    'Numeric scheduler id. Required in the update request body.',
  ),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start, milliseconds since Unix epoch (decimal string).',
  ),
  'source_id?': type('string').describe(
    'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
  ),
  'state?': type('string').describe(
    'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
  ),
  'telecast_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'thumbnail_media_id?': type('string').describe('Optional pre-live slate media id.'),
  'title?': type('string').describe('Broadcast title / status text.'),
}).configure({ ref: 'CreateScheduledBroadcastResponseData' })

export type CreateScheduledBroadcastResponseData =
  typeof CreateScheduledBroadcastResponseDataSchema.infer

export const CreateScheduledBroadcastResponseSchema = type({
  'data?': CreateScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateScheduledBroadcastResponse' })

export type CreateScheduledBroadcastResponse = typeof CreateScheduledBroadcastResponseSchema.infer

export const CreateSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for the source.'),
  region: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
    ),
  '+': 'reject',
}).configure({ ref: 'CreateSourceRequest' })

export type CreateSourceRequest = typeof CreateSourceRequestSchema.infer

export const CreateSourceResponseDataSchema = type({
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  id: type('string').describe(
    'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  ),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'region?': type('string').describe(
    'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
  ),
  'rtmp_url?': type('string').describe('Ingest URL.'),
  'rtmps_url?': type('string').describe(
    "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
  ),
  stream_key: type('string').describe(
    'Stream key. A credential: anyone with it can stream to the source.',
  ),
}).configure({ ref: 'CreateSourceResponseData' })

export type CreateSourceResponseData = typeof CreateSourceResponseDataSchema.infer

export const CreateSourceResponseSchema = type({
  'data?': CreateSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateSourceResponse' })

export type CreateSourceResponse = typeof CreateSourceResponseSchema.infer

export const CreateUserBroadcastRequestSchema = type({
  'is_low_latency?': type('boolean | string | number.integer').describe('Ignored.'),
  'region?': type('string').describe('Ignored: the source sets the region.'),
  source_id: type('string')
    .and(/^[a-zA-Z0-9]{1,32}$/)
    .describe("The source's `rtmp_stream_key`."),
}).configure({ ref: 'CreateUserBroadcastRequest' })

export type CreateUserBroadcastRequest = typeof CreateUserBroadcastRequestSchema.infer

export const CreateUserBroadcastResponseDataBroadcastSchema = type({
  'available_for_replay?': type('boolean').describe('Whether a replay is available.'),
  'broadcast_id?': type('string').describe('Broadcast id.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  'end_ms?': type('string').describe('End time, milliseconds since Unix epoch (decimal string).'),
  'height?': type('number.integer').describe('Video height in pixels.'),
  id: type('string').describe('Broadcast id; equal to `broadcast_id`.'),
  'image_url?': type('string').describe('Thumbnail URL.'),
  'image_url_medium?': type('string').describe('Medium thumbnail URL.'),
  'image_url_small?': type('string').describe('Small thumbnail URL.'),
  'is_high_latency?': type('boolean').describe('Whether the broadcast is high latency.'),
  'language?': type('string').describe('Broadcast language.'),
  'media_id?': type('string').describe('Numeric media id from `media_key`.'),
  'media_key?': type('string').describe("Media key of the broadcast's video."),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end time, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start time, milliseconds since Unix epoch (decimal string).',
  ),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  'state?': type('string').describe(
    '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
  ),
  'status?': type('string').describe('Broadcast title.'),
  'total_watched?': type('string').describe('Total viewers (decimal string).'),
  'total_watching?': type('string').describe('Current viewers (decimal string).'),
  'tweet_id?': type('string').describe('Id of the Post announcing the broadcast.'),
  'twitter_user_id?': type('string').describe("Owner's user id."),
  'updated_at_ms?': type('string').describe(
    'Last update time, milliseconds since Unix epoch (decimal string).',
  ),
  'width?': type('number.integer').describe('Video width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'CreateUserBroadcastResponseDataBroadcast' })

export type CreateUserBroadcastResponseDataBroadcast =
  typeof CreateUserBroadcastResponseDataBroadcastSchema.infer

export const CreateUserBroadcastResponseDataVideoAccessSchema = type({ '+': 'reject' }).configure({
  ref: 'CreateUserBroadcastResponseDataVideoAccess',
})

export type CreateUserBroadcastResponseDataVideoAccess =
  typeof CreateUserBroadcastResponseDataVideoAccessSchema.infer

export const CreateUserBroadcastResponseDataSchema = type({
  broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
  share_url: type('string').describe("The broadcast's watch page."),
  video_access: CreateUserBroadcastResponseDataVideoAccessSchema.describe('Always empty.'),
}).configure({ ref: 'CreateUserBroadcastResponseData' })

export type CreateUserBroadcastResponseData = typeof CreateUserBroadcastResponseDataSchema.infer

export const CreateUserBroadcastResponseSchema = type({
  'data?': CreateUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateUserBroadcastResponse' })

export type CreateUserBroadcastResponse = typeof CreateUserBroadcastResponseSchema.infer

export const CreateUserSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Label for the source.'),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
    ),
  '+': 'reject',
}).configure({ ref: 'CreateUserSourceRequest' })

export type CreateUserSourceRequest = typeof CreateUserSourceRequestSchema.infer

export const CreateUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'CreateUserSourceResponseDataSourceCreationOrigin' })

export type CreateUserSourceResponseDataSourceCreationOrigin =
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema.infer

export const CreateUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'CreateUserSourceResponseDataSourceVideoService' })

export type CreateUserSourceResponseDataSourceVideoService =
  typeof CreateUserSourceResponseDataSourceVideoServiceSchema.infer

export const CreateUserSourceResponseDataSourceSchema = type({
  'creation_origin?': CreateUserSourceResponseDataSourceCreationOriginSchema.describe(
    'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  ),
  'creation_time?': type('number.integer').describe('Creation time, ms since Unix epoch.'),
  id: type('string').describe('Source id; also the RTMP stream key.'),
  'is360?': type('boolean').describe('Whether the source streams 360° video.'),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'owner_id?': type('number.integer').describe(
    "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
  ),
  'rtmp_region?': type('string').describe(
    'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
  ),
  'rtmp_stream_key?': type('string').describe('Stream key; equal to `id`.'),
  'rtmp_url?': type('string').describe('RTMP ingest URL.'),
  'rtmps_url?': type('string').describe('RTMPS ingest URL (port 443).'),
  'video_service?': CreateUserSourceResponseDataSourceVideoServiceSchema.describe(
    'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  ),
  '+': 'reject',
}).configure({ ref: 'CreateUserSourceResponseDataSource' })

export type CreateUserSourceResponseDataSource =
  typeof CreateUserSourceResponseDataSourceSchema.infer

export const CreateUserSourceResponseDataSchema = type({
  source: CreateUserSourceResponseDataSourceSchema,
}).configure({ ref: 'CreateUserSourceResponseData' })

export type CreateUserSourceResponseData = typeof CreateUserSourceResponseDataSchema.infer

export const CreateUserSourceResponseSchema = type({
  'data?': CreateUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateUserSourceResponse' })

export type CreateUserSourceResponse = typeof CreateUserSourceResponseSchema.infer

export const CreateUsersBookmarkFolderRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Name of the Bookmark folder (1-25 characters).'),
  '+': 'reject',
}).configure({ ref: 'CreateUsersBookmarkFolderRequest' })

export type CreateUsersBookmarkFolderRequest = typeof CreateUsersBookmarkFolderRequestSchema.infer

export const CreateUsersBookmarkFolderResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created Bookmark folder.'),
  name: type('string').describe('The name of the created Bookmark folder.'),
}).configure({ ref: 'CreateUsersBookmarkFolderResponseData' })

export type CreateUsersBookmarkFolderResponseData =
  typeof CreateUsersBookmarkFolderResponseDataSchema.infer

export const CreateUsersBookmarkFolderResponseSchema = type({
  'data?': CreateUsersBookmarkFolderResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateUsersBookmarkFolderResponse' })

export type CreateUsersBookmarkFolderResponse = typeof CreateUsersBookmarkFolderResponseSchema.infer

export const CreateUsersBookmarkRequestSchema = type('unknown | unknown')
  .describe('At least one of `tweet_id`, `tweet_ids` is required.')
  .configure({ ref: 'CreateUsersBookmarkRequest' })

export type CreateUsersBookmarkRequest = typeof CreateUsersBookmarkRequestSchema.infer

export const CreateUsersBookmarkResponseSchema = type(
  type({
    'data?': type({
      bookmarked: type('boolean').describe('Indicates whether the Post is bookmarked by the user.'),
    }),
  }),
)
  .or(
    type({
      'data?': type(
        type({
          bookmarked: type('boolean').describe(
            'Indicates whether the Post is bookmarked by the user.',
          ),
          tweet_id: type('string').describe('The Post ID that was bookmarked.'),
        }),
      )
        .array()
        .describe('Successfully bookmarked Posts, in request order.'),
      'errors?': type(
        type({
          'detail?': 'string',
          'title?': 'string',
          'tweet_id?': type('string').describe('Post ID the failure applies to.'),
        }),
      )
        .array()
        .describe('Per-id failures; remaining IDs are still bookmarked.'),
    }),
  )
  .configure({ ref: 'CreateUsersBookmarkResponse' })

export type CreateUsersBookmarkResponse = typeof CreateUsersBookmarkResponseSchema.infer

export const CreateWebhookReplayJobRequestSchema = type({
  from_date: type('string')
    .and(/^[0-9]{12}$/)
    .describe(
      'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
    ),
  to_date: type('string')
    .and(/^[0-9]{12}$/)
    .describe(
      'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
    ),
  webhook_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the webhook to replay events to.'),
}).configure({ ref: 'CreateWebhookReplayJobRequest' })

export type CreateWebhookReplayJobRequest = typeof CreateWebhookReplayJobRequestSchema.infer

export const CreateWebhookReplayJobResponseDataSchema = type({
  created_at: type('string').describe('The UTC timestamp when the replay job was created.'),
  job_id: type('string').describe('The unique identifier for the initiated replay job.'),
}).configure({ ref: 'CreateWebhookReplayJobResponseData' })

export type CreateWebhookReplayJobResponseData =
  typeof CreateWebhookReplayJobResponseDataSchema.infer

export const CreateWebhookReplayJobResponseSchema = type({
  'data?': CreateWebhookReplayJobResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateWebhookReplayJobResponse' })

export type CreateWebhookReplayJobResponse = typeof CreateWebhookReplayJobResponseSchema.infer

export const CreateWebhooksRequestSchema = type({
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The URL the webhook delivers events to.'),
}).configure({ ref: 'CreateWebhooksRequest' })

export type CreateWebhooksRequest = typeof CreateWebhooksRequestSchema.infer

export const CreateWebhooksResponseDataSchema = type({
  created_at: type('string').describe('Creation time of the webhook configuration.'),
  id: type('string').describe('Unique identifier of the webhook configuration.'),
  url: type('string').describe('The URL the webhook delivers events to.'),
  valid: type('boolean').describe('Indicates whether the webhook URL passed validation.'),
}).configure({ ref: 'CreateWebhooksResponseData' })

export type CreateWebhooksResponseData = typeof CreateWebhooksResponseDataSchema.infer

export const CreateWebhooksResponseSchema = type({
  'data?': CreateWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateWebhooksResponse' })

export type CreateWebhooksResponse = typeof CreateWebhooksResponseSchema.infer

export const CreateWebhooksStreamLinkResponseDataSchema = type({
  provisioned: type('boolean').describe('Indicates whether the stream link was provisioned.'),
}).configure({ ref: 'CreateWebhooksStreamLinkResponseData' })

export type CreateWebhooksStreamLinkResponseData =
  typeof CreateWebhooksStreamLinkResponseDataSchema.infer

export const CreateWebhooksStreamLinkResponseSchema = type({
  'data?': CreateWebhooksStreamLinkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'CreateWebhooksStreamLinkResponse' })

export type CreateWebhooksStreamLinkResponse = typeof CreateWebhooksStreamLinkResponseSchema.infer

export const DeleteAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the user has an active subscription.'),
}).configure({ ref: 'DeleteAccountActivitySubscriptionResponseData' })

export type DeleteAccountActivitySubscriptionResponseData =
  typeof DeleteAccountActivitySubscriptionResponseDataSchema.infer

export const DeleteAccountActivitySubscriptionResponseSchema = type({
  'data?': DeleteAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteAccountActivitySubscriptionResponse' })

export type DeleteAccountActivitySubscriptionResponse =
  typeof DeleteAccountActivitySubscriptionResponseSchema.infer

export const DeleteActivitySubscriptionResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the subscription was deleted.'),
}).configure({ ref: 'DeleteActivitySubscriptionResponseData' })

export type DeleteActivitySubscriptionResponseData =
  typeof DeleteActivitySubscriptionResponseDataSchema.infer

export const DeleteActivitySubscriptionResponseSchema = type({
  'data?': DeleteActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteActivitySubscriptionResponse' })

export type DeleteActivitySubscriptionResponse =
  typeof DeleteActivitySubscriptionResponseSchema.infer

export const DeleteActivitySubscriptionsByIdsResponseSchema = type({
  'data?': type(
    type({
      'deleted?': type('boolean').describe('Whether the subscription was deleted.'),
      'subscription_id?': type('string').describe('Id of the deleted subscription.'),
    }),
  ).array(),
  'errors?': type(
    type({
      'message?': type('string').describe('Human-readable failure detail.'),
      'reason?': type('string').describe('Machine-readable failure reason.'),
      'subscription_id?': type('string').describe('Id the failure applies to.'),
    }),
  )
    .array()
    .describe('Per-id failures; deletion continues for the remaining ids.'),
  'meta?': type({
    'total_subscriptions?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Subscriptions remaining after deletion.'),
  }),
}).configure({ ref: 'DeleteActivitySubscriptionsByIdsResponse' })

export type DeleteActivitySubscriptionsByIdsResponse =
  typeof DeleteActivitySubscriptionsByIdsResponseSchema.infer

export const DeleteAllConnectionsResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
}).configure({ ref: 'DeleteAllConnectionsResponseDataResults' })

export type DeleteAllConnectionsResponseDataResults =
  typeof DeleteAllConnectionsResponseDataResultsSchema.infer

export const DeleteAllConnectionsResponseDataSchema = type({
  failed_kills: type('number.integer').describe(
    'Number of connections that could not be terminated.',
  ),
  'results?': type(DeleteAllConnectionsResponseDataResultsSchema).array(),
  successful_kills: type('number.integer').describe(
    'Number of connections successfully terminated.',
  ),
}).configure({ ref: 'DeleteAllConnectionsResponseData' })

export type DeleteAllConnectionsResponseData = typeof DeleteAllConnectionsResponseDataSchema.infer

export const DeleteAllConnectionsResponseSchema = type({
  'data?': DeleteAllConnectionsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteAllConnectionsResponse' })

export type DeleteAllConnectionsResponse = typeof DeleteAllConnectionsResponseSchema.infer

export const DeleteBotResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the bot was deleted.'),
}).configure({ ref: 'DeleteBotResponseData' })

export type DeleteBotResponseData = typeof DeleteBotResponseDataSchema.infer

export const DeleteBotResponseSchema = type({
  'data?': DeleteBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteBotResponse' })

export type DeleteBotResponse = typeof DeleteBotResponseSchema.infer

export const DeleteBroadcastChatMessageResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the chat message was removed.'),
}).configure({ ref: 'DeleteBroadcastChatMessageResponseData' })

export type DeleteBroadcastChatMessageResponseData =
  typeof DeleteBroadcastChatMessageResponseDataSchema.infer

export const DeleteBroadcastChatMessageResponseSchema = type({
  'data?': DeleteBroadcastChatMessageResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteBroadcastChatMessageResponse' })

export type DeleteBroadcastChatMessageResponse =
  typeof DeleteBroadcastChatMessageResponseSchema.infer

export const DeleteBroadcastResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the broadcast was deleted.'),
}).configure({ ref: 'DeleteBroadcastResponseData' })

export type DeleteBroadcastResponseData = typeof DeleteBroadcastResponseDataSchema.infer

export const DeleteBroadcastResponseSchema = type({
  'data?': DeleteBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteBroadcastResponse' })

export type DeleteBroadcastResponse = typeof DeleteBroadcastResponseSchema.infer

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'DeleteChatConversationActionSignaturesMessageEventSignature' })

export type DeleteChatConversationActionSignaturesMessageEventSignature =
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const DeleteChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    DeleteChatConversationActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'DeleteChatConversationActionSignatures' })

export type DeleteChatConversationActionSignatures =
  typeof DeleteChatConversationActionSignaturesSchema.infer

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignature' })

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignature =
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema.infer

export const DeleteChatConversationLegacyActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'DeleteChatConversationLegacyActionSignatures' })

export type DeleteChatConversationLegacyActionSignatures =
  typeof DeleteChatConversationLegacyActionSignaturesSchema.infer

export const DeleteChatConversationLegacyRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationLegacyActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'DeleteChatConversationLegacyRequest' })

export type DeleteChatConversationLegacyRequest =
  typeof DeleteChatConversationLegacyRequestSchema.infer

export const DeleteChatConversationLegacyResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the conversation was deleted.'),
}).configure({ ref: 'DeleteChatConversationLegacyResponseData' })

export type DeleteChatConversationLegacyResponseData =
  typeof DeleteChatConversationLegacyResponseDataSchema.infer

export const DeleteChatConversationLegacyResponseSchema = type({
  'data?': DeleteChatConversationLegacyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteChatConversationLegacyResponse' })

export type DeleteChatConversationLegacyResponse =
  typeof DeleteChatConversationLegacyResponseSchema.infer

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature' })

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature =
  typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.infer

export const DeleteChatConversationMessageTtlActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'DeleteChatConversationMessageTtlActionSignatures' })

export type DeleteChatConversationMessageTtlActionSignatures =
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema.infer

export const DeleteChatConversationMessageTtlRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationMessageTtlActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'DeleteChatConversationMessageTtlRequest' })

export type DeleteChatConversationMessageTtlRequest =
  typeof DeleteChatConversationMessageTtlRequestSchema.infer

export const DeleteChatConversationMessageTtlResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the message lifetime was removed.'),
}).configure({ ref: 'DeleteChatConversationMessageTtlResponseData' })

export type DeleteChatConversationMessageTtlResponseData =
  typeof DeleteChatConversationMessageTtlResponseDataSchema.infer

export const DeleteChatConversationMessageTtlResponseSchema = type({
  'data?': DeleteChatConversationMessageTtlResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteChatConversationMessageTtlResponse' })

export type DeleteChatConversationMessageTtlResponse =
  typeof DeleteChatConversationMessageTtlResponseSchema.infer

export const DeleteChatConversationRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'DeleteChatConversationRequest' })

export type DeleteChatConversationRequest = typeof DeleteChatConversationRequestSchema.infer

export const DeleteChatConversationResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the conversation was deleted.'),
}).configure({ ref: 'DeleteChatConversationResponseData' })

export type DeleteChatConversationResponseData =
  typeof DeleteChatConversationResponseDataSchema.infer

export const DeleteChatConversationResponseSchema = type({
  'data?': DeleteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteChatConversationResponse' })

export type DeleteChatConversationResponse = typeof DeleteChatConversationResponseSchema.infer

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'DeleteChatMessagesActionSignaturesMessageEventSignature' })

export type DeleteChatMessagesActionSignaturesMessageEventSignature =
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureSchema.infer

export const DeleteChatMessagesActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: DeleteChatMessagesActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'DeleteChatMessagesActionSignatures' })

export type DeleteChatMessagesActionSignatures =
  typeof DeleteChatMessagesActionSignaturesSchema.infer

export const DeleteChatMessagesRequestSchema = type({
  action_signatures: type(DeleteChatMessagesActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  delete_message_action: type("'delete_for_all' | 'delete_for_self'").describe(
    "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
  ),
  'media_hash_keys?': type('string[]').describe(
    'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
  ),
  sequence_ids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Sequence IDs of the messages to delete.'),
}).configure({ ref: 'DeleteChatMessagesRequest' })

export type DeleteChatMessagesRequest = typeof DeleteChatMessagesRequestSchema.infer

export const DeleteChatMessagesResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the messages were deleted.'),
}).configure({ ref: 'DeleteChatMessagesResponseData' })

export type DeleteChatMessagesResponseData = typeof DeleteChatMessagesResponseDataSchema.infer

export const DeleteChatMessagesResponseSchema = type({
  'data?': DeleteChatMessagesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteChatMessagesResponse' })

export type DeleteChatMessagesResponse = typeof DeleteChatMessagesResponseSchema.infer

export const DeleteCommunityNotesResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the Community Note was deleted.'),
}).configure({ ref: 'DeleteCommunityNotesResponseData' })

export type DeleteCommunityNotesResponseData = typeof DeleteCommunityNotesResponseDataSchema.infer

export const DeleteCommunityNotesResponseSchema = type({
  'data?': DeleteCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteCommunityNotesResponse' })

export type DeleteCommunityNotesResponse = typeof DeleteCommunityNotesResponseSchema.infer

export const DeleteComplianceJobsByIdResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteComplianceJobsByIdResponse' })

export type DeleteComplianceJobsByIdResponse = typeof DeleteComplianceJobsByIdResponseSchema.infer

export const DeleteConnectionsByEndpointResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
}).configure({ ref: 'DeleteConnectionsByEndpointResponseDataResults' })

export type DeleteConnectionsByEndpointResponseDataResults =
  typeof DeleteConnectionsByEndpointResponseDataResultsSchema.infer

export const DeleteConnectionsByEndpointResponseDataSchema = type({
  failed_kills: type('number.integer').describe(
    'Number of connections that could not be terminated.',
  ),
  'results?': type(DeleteConnectionsByEndpointResponseDataResultsSchema).array(),
  successful_kills: type('number.integer').describe(
    'Number of connections successfully terminated.',
  ),
}).configure({ ref: 'DeleteConnectionsByEndpointResponseData' })

export type DeleteConnectionsByEndpointResponseData =
  typeof DeleteConnectionsByEndpointResponseDataSchema.infer

export const DeleteConnectionsByEndpointResponseSchema = type({
  'data?': DeleteConnectionsByEndpointResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteConnectionsByEndpointResponse' })

export type DeleteConnectionsByEndpointResponse =
  typeof DeleteConnectionsByEndpointResponseSchema.infer

export const DeleteConnectionsByUuidsRequestSchema = type({
  uuids: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Connection UUIDs to terminate (1-100).'),
  '+': 'reject',
}).configure({ ref: 'DeleteConnectionsByUuidsRequest' })

export type DeleteConnectionsByUuidsRequest = typeof DeleteConnectionsByUuidsRequestSchema.infer

export const DeleteConnectionsByUuidsResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
}).configure({ ref: 'DeleteConnectionsByUuidsResponseDataResults' })

export type DeleteConnectionsByUuidsResponseDataResults =
  typeof DeleteConnectionsByUuidsResponseDataResultsSchema.infer

export const DeleteConnectionsByUuidsResponseDataSchema = type({
  failed_kills: type('number.integer').describe(
    'Number of connections that could not be terminated.',
  ),
  'results?': type(DeleteConnectionsByUuidsResponseDataResultsSchema).array(),
  successful_kills: type('number.integer').describe(
    'Number of connections successfully terminated.',
  ),
}).configure({ ref: 'DeleteConnectionsByUuidsResponseData' })

export type DeleteConnectionsByUuidsResponseData =
  typeof DeleteConnectionsByUuidsResponseDataSchema.infer

export const DeleteConnectionsByUuidsResponseSchema = type({
  'data?': DeleteConnectionsByUuidsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteConnectionsByUuidsResponse' })

export type DeleteConnectionsByUuidsResponse = typeof DeleteConnectionsByUuidsResponseSchema.infer

export const DeleteDirectMessagesEventsResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the event was deleted.'),
}).configure({ ref: 'DeleteDirectMessagesEventsResponseData' })

export type DeleteDirectMessagesEventsResponseData =
  typeof DeleteDirectMessagesEventsResponseDataSchema.infer

export const DeleteDirectMessagesEventsResponseSchema = type({
  'data?': DeleteDirectMessagesEventsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteDirectMessagesEventsResponse' })

export type DeleteDirectMessagesEventsResponse =
  typeof DeleteDirectMessagesEventsResponseSchema.infer

export const DeleteListsResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the List was deleted.'),
}).configure({ ref: 'DeleteListsResponseData' })

export type DeleteListsResponseData = typeof DeleteListsResponseDataSchema.infer

export const DeleteListsResponseSchema = type({
  'data?': DeleteListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteListsResponse' })

export type DeleteListsResponse = typeof DeleteListsResponseSchema.infer

export const DeleteMediaSubtitlesRequestSchema = type({
  id: type('string').describe('The media id of the video the subtitles belong to.'),
  language_code: type('string').describe('The language code of the subtitles to delete.'),
  media_category: type('string').describe('The media category of the target media.'),
}).configure({ ref: 'DeleteMediaSubtitlesRequest' })

export type DeleteMediaSubtitlesRequest = typeof DeleteMediaSubtitlesRequestSchema.infer

export const DeleteMediaSubtitlesResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the subtitles were deleted.'),
}).configure({ ref: 'DeleteMediaSubtitlesResponseData' })

export type DeleteMediaSubtitlesResponseData = typeof DeleteMediaSubtitlesResponseDataSchema.infer

export const DeleteMediaSubtitlesResponseSchema = type({
  'data?': DeleteMediaSubtitlesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteMediaSubtitlesResponse' })

export type DeleteMediaSubtitlesResponse = typeof DeleteMediaSubtitlesResponseSchema.infer

export const DeletePostDraftResponseDataSchema = type({
  deleted: type('boolean').describe("Whether the draft is gone from the user's drafts."),
}).configure({ ref: 'DeletePostDraftResponseData' })

export type DeletePostDraftResponseData = typeof DeletePostDraftResponseDataSchema.infer

export const DeletePostDraftResponseSchema = type({
  'data?': DeletePostDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeletePostDraftResponse' })

export type DeletePostDraftResponse = typeof DeletePostDraftResponseSchema.infer

export const DeletePostsResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the Post was deleted.'),
}).configure({ ref: 'DeletePostsResponseData' })

export type DeletePostsResponseData = typeof DeletePostsResponseDataSchema.infer

export const DeletePostsResponseSchema = type({
  'data?': DeletePostsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeletePostsResponse' })

export type DeletePostsResponse = typeof DeletePostsResponseSchema.infer

export const DeleteScheduledBroadcastResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the scheduled broadcast was deleted.'),
}).configure({ ref: 'DeleteScheduledBroadcastResponseData' })

export type DeleteScheduledBroadcastResponseData =
  typeof DeleteScheduledBroadcastResponseDataSchema.infer

export const DeleteScheduledBroadcastResponseSchema = type({
  'data?': DeleteScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteScheduledBroadcastResponse' })

export type DeleteScheduledBroadcastResponse = typeof DeleteScheduledBroadcastResponseSchema.infer

export const DeleteSourceResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the source was deleted.'),
}).configure({ ref: 'DeleteSourceResponseData' })

export type DeleteSourceResponseData = typeof DeleteSourceResponseDataSchema.infer

export const DeleteSourceResponseSchema = type({
  'data?': DeleteSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteSourceResponse' })

export type DeleteSourceResponse = typeof DeleteSourceResponseSchema.infer

export const DeleteUserBroadcastResponseDataSchema = type({
  success: type('boolean').describe('Always `true` on success.'),
}).configure({ ref: 'DeleteUserBroadcastResponseData' })

export type DeleteUserBroadcastResponseData = typeof DeleteUserBroadcastResponseDataSchema.infer

export const DeleteUserBroadcastResponseSchema = type({
  'data?': DeleteUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteUserBroadcastResponse' })

export type DeleteUserBroadcastResponse = typeof DeleteUserBroadcastResponseSchema.infer

export const DeleteUserSourceResponseDataSchema = type({}).configure({
  ref: 'DeleteUserSourceResponseData',
})

export type DeleteUserSourceResponseData = typeof DeleteUserSourceResponseDataSchema.infer

export const DeleteUserSourceResponseSchema = type({
  'data?': DeleteUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteUserSourceResponse' })

export type DeleteUserSourceResponse = typeof DeleteUserSourceResponseSchema.infer

export const DeleteUsersBookmarkResponseDataSchema = type({
  bookmarked: type('boolean').describe('Whether the Post is bookmarked.'),
}).configure({ ref: 'DeleteUsersBookmarkResponseData' })

export type DeleteUsersBookmarkResponseData = typeof DeleteUsersBookmarkResponseDataSchema.infer

export const DeleteUsersBookmarkResponseSchema = type({
  'data?': DeleteUsersBookmarkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteUsersBookmarkResponse' })

export type DeleteUsersBookmarkResponse = typeof DeleteUsersBookmarkResponseSchema.infer

export const DeleteWebhooksResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the webhook configuration was deleted.'),
}).configure({ ref: 'DeleteWebhooksResponseData' })

export type DeleteWebhooksResponseData = typeof DeleteWebhooksResponseDataSchema.infer

export const DeleteWebhooksResponseSchema = type({
  'data?': DeleteWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteWebhooksResponse' })

export type DeleteWebhooksResponse = typeof DeleteWebhooksResponseSchema.infer

export const DeleteWebhooksStreamLinkResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the stream link was deleted.'),
}).configure({ ref: 'DeleteWebhooksStreamLinkResponseData' })

export type DeleteWebhooksStreamLinkResponseData =
  typeof DeleteWebhooksStreamLinkResponseDataSchema.infer

export const DeleteWebhooksStreamLinkResponseSchema = type({
  'data?': DeleteWebhooksStreamLinkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DeleteWebhooksStreamLinkResponse' })

export type DeleteWebhooksStreamLinkResponse = typeof DeleteWebhooksStreamLinkResponseSchema.infer

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignature' })

export type DisableChatGroupInviteActionSignaturesMessageEventSignature =
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema.infer

export const DisableChatGroupInviteActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'DisableChatGroupInviteActionSignatures' })

export type DisableChatGroupInviteActionSignatures =
  typeof DisableChatGroupInviteActionSignaturesSchema.infer

export const DisableChatGroupInviteRequestSchema = type({
  'action_signatures?': type(DisableChatGroupInviteActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'DisableChatGroupInviteRequest' })

export type DisableChatGroupInviteRequest = typeof DisableChatGroupInviteRequestSchema.infer

export const DisableChatGroupInviteResponseDataSchema = type({
  disabled: type('boolean').describe('Whether the invite link was turned off.'),
}).configure({ ref: 'DisableChatGroupInviteResponseData' })

export type DisableChatGroupInviteResponseData =
  typeof DisableChatGroupInviteResponseDataSchema.infer

export const DisableChatGroupInviteResponseSchema = type({
  'data?': DisableChatGroupInviteResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'DisableChatGroupInviteResponse' })

export type DisableChatGroupInviteResponse = typeof DisableChatGroupInviteResponseSchema.infer

export const DmEventAttachmentsSchema = type({
  'card_ids?': type('string[] | null').describe('IDs of cards attached to this Direct Message.'),
  'media_keys?': type('string[] | null').describe(
    'Media keys of media (including audio) attached to this Direct Message.',
  ),
})
  .describe('Media and card attachments present in this Direct Message event.')
  .configure({ ref: 'DmEventAttachments' })

export type DmEventAttachments = typeof DmEventAttachmentsSchema.infer

export const DmEventEntitiesSchema = type({
  'cashtags?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('End index in the text (exclusive).'),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Start index in the text (inclusive).'),
        tag: 'string',
      }).describe('A hashtag or cashtag entity.'),
    ).array(),
  ).or('null'),
  'hashtags?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('End index in the text (exclusive).'),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Start index in the text (inclusive).'),
        tag: 'string',
      }).describe('A hashtag or cashtag entity.'),
    ).array(),
  ).or('null'),
  'mentions?': type(
    type(
      type({
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': 'string | null',
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }).describe('A user mention entity.'),
    ).array(),
  ).or('null'),
  'urls?': type(
    type(
      type({
        'display_url?': type('string | null').describe(
          'The URL as displayed in the Direct Message text.',
        ),
        end: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expanded_url?': type('string | null').describe('The fully resolved URL.'),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        url: type('string').describe('The t.co shortened URL.'),
      }).describe('A URL entity.'),
    ).array(),
  ).or('null'),
})
  .describe(
    'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
  )
  .configure({ ref: 'DmEventEntities' })

export type DmEventEntities = typeof DmEventEntitiesSchema.infer

export const DmEventReferencedPostsSchema = type(
  type({ id: type('string').describe('Unique identifier of the referenced Post.') }).describe(
    'A reference from this event to a Post.',
  ),
)
  .array()
  .configure({ ref: 'DmEventReferencedPosts' })

export type DmEventReferencedPosts = typeof DmEventReferencedPostsSchema.infer

export const DmEventSchema = type({
  'attachments?': DmEventAttachmentsSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dm_conversation_id?': 'string',
  'entities?': DmEventEntitiesSchema,
  'event_type?': 'string',
  'id?': 'string',
  'participant_ids?': 'string[]',
  'referenced_posts?': DmEventReferencedPostsSchema,
  'sender_id?': 'string',
  'text?': 'string',
}).configure({ ref: 'DmEvent' })

export type DmEvent = typeof DmEventSchema.infer

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignature' })

export type EnableChatGroupInviteActionSignaturesMessageEventSignature =
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema.infer

export const EnableChatGroupInviteActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'EnableChatGroupInviteActionSignatures' })

export type EnableChatGroupInviteActionSignatures =
  typeof EnableChatGroupInviteActionSignaturesSchema.infer

export const EnableChatGroupInviteRequestSchema = type({
  'action_signatures?': type(EnableChatGroupInviteActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'affiliate_user_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the affiliate account to associate with the link.'),
  'decrypted_avatar_url?': type('string')
    .and(/^https:\/\//)
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Group avatar URL (https) to show on the invite preview.'),
  'decrypted_title?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Group name to show on the invite preview.'),
  'invite_url?': type('string')
    .and(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/)
    .describe(
      "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
    ),
  'validity_duration_msec?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
    ),
  'validity_expiry_timestamp_msec?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
    ),
  'welcome_message?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Message shown to people who open the link.'),
  '+': 'reject',
}).configure({ ref: 'EnableChatGroupInviteRequest' })

export type EnableChatGroupInviteRequest = typeof EnableChatGroupInviteRequestSchema.infer

export const EnableChatGroupInviteResponseDataSchema = type({
  'conversation_id?': type('string').describe('ID of the group conversation the link joins.'),
  'expires_at?': type('string').describe(
    'When the link expires (ISO 8601). Absent when the link does not expire.',
  ),
  'group_avatar_url?': type('string').describe(
    'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
  ),
  'group_name?': type('string').describe(
    'Group name shown on the invite preview, stored unencrypted.',
  ),
  'invite_url?': type('string').describe('Shareable invite link.'),
  'token?': type('string').describe(
    'Invite token. Together with the conversation ID it identifies the link.',
  ),
  'welcome_message?': type('string').describe('Message shown to people who open the link.'),
}).configure({ ref: 'EnableChatGroupInviteResponseData' })

export type EnableChatGroupInviteResponseData = typeof EnableChatGroupInviteResponseDataSchema.infer

export const EnableChatGroupInviteResponseSchema = type({
  'data?': EnableChatGroupInviteResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'EnableChatGroupInviteResponse' })

export type EnableChatGroupInviteResponse = typeof EnableChatGroupInviteResponseSchema.infer

export const EnsureAccountRequestSchema = type({
  'metadata?': type('string')
    .and(/^[\x00-\uFFFF]*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
    ),
}).configure({ ref: 'EnsureAccountRequest' })

export type EnsureAccountRequest = typeof EnsureAccountRequestSchema.infer

export const EnsureAccountResponseDataSchema = type({
  account_id: type('string').describe('Unique identifier of the developer account.'),
  created: type('boolean').describe('Whether this request created the account.'),
}).configure({ ref: 'EnsureAccountResponseData' })

export type EnsureAccountResponseData = typeof EnsureAccountResponseDataSchema.infer

export const EnsureAccountResponseSchema = type({
  'data?': EnsureAccountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'EnsureAccountResponse' })

export type EnsureAccountResponse = typeof EnsureAccountResponseSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const EvaluateCommunityNotesRequestSchema = type({
  note_text: type('string').describe('Text of the community note to evaluate.'),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the Post the note evaluates.'),
  '+': 'reject',
}).configure({ ref: 'EvaluateCommunityNotesRequest' })

export type EvaluateCommunityNotesRequest = typeof EvaluateCommunityNotesRequestSchema.infer

export const EvaluateCommunityNotesResponseDataSchema = type({
  'claim_opinion_score?': type('number').describe(
    'The evaluated claim-opinion score for the note.',
  ),
}).configure({ ref: 'EvaluateCommunityNotesResponseData' })

export type EvaluateCommunityNotesResponseData =
  typeof EvaluateCommunityNotesResponseDataSchema.infer

export const EvaluateCommunityNotesResponseSchema = type({
  'data?': EvaluateCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'EvaluateCommunityNotesResponse' })

export type EvaluateCommunityNotesResponse = typeof EvaluateCommunityNotesResponseSchema.infer

export const FinalizeMediaUploadResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'FinalizeMediaUploadResponseDataImage' })

export type FinalizeMediaUploadResponseDataImage =
  typeof FinalizeMediaUploadResponseDataImageSchema.infer

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
}).configure({ ref: 'FinalizeMediaUploadResponseDataProcessingInfo' })

export type FinalizeMediaUploadResponseDataProcessingInfo =
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema.infer

export const FinalizeMediaUploadResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
}).configure({ ref: 'FinalizeMediaUploadResponseDataVideo' })

export type FinalizeMediaUploadResponseDataVideo =
  typeof FinalizeMediaUploadResponseDataVideoSchema.infer

export const FinalizeMediaUploadResponseDataSchema = type({
  'expires_after_secs?': type('number.integer').describe(
    'Seconds until the upload session expires.',
  ),
  id: type('string').describe('Unique identifier of the media.'),
  'image?': FinalizeMediaUploadResponseDataImageSchema,
  'media_key?': type('string').describe('The media key for the uploaded media.'),
  'processing_info?': FinalizeMediaUploadResponseDataProcessingInfoSchema,
  'size?': type('number.integer').describe('Total size of the media in bytes.'),
  'video?': FinalizeMediaUploadResponseDataVideoSchema,
}).configure({ ref: 'FinalizeMediaUploadResponseData' })

export type FinalizeMediaUploadResponseData = typeof FinalizeMediaUploadResponseDataSchema.infer

export const FinalizeMediaUploadResponseSchema = type({
  'data?': FinalizeMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'FinalizeMediaUploadResponse' })

export type FinalizeMediaUploadResponse = typeof FinalizeMediaUploadResponseSchema.infer

export const FollowListRequestSchema = type({
  list_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'FollowListRequest' })

export type FollowListRequest = typeof FollowListRequestSchema.infer

export const FollowListResponseDataSchema = type({
  following: type('boolean').describe('Whether the user is following the List.'),
}).configure({ ref: 'FollowListResponseData' })

export type FollowListResponseData = typeof FollowListResponseDataSchema.infer

export const FollowListResponseSchema = type({
  'data?': FollowListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'FollowListResponse' })

export type FollowListResponse = typeof FollowListResponseSchema.infer

export const FollowUserRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'FollowUserRequest' })

export type FollowUserRequest = typeof FollowUserRequestSchema.infer

export const FollowUserResponseDataSchema = type({
  following: type('boolean').describe('Whether the source User is following the target User.'),
  pending_follow: type('boolean').describe(
    "Whether the follow request is pending the target User's approval.",
  ),
}).configure({ ref: 'FollowUserResponseData' })

export type FollowUserResponseData = typeof FollowUserResponseDataSchema.infer

export const FollowUserResponseSchema = type({
  'data?': FollowUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'FollowUserResponse' })

export type FollowUserResponse = typeof FollowUserResponseSchema.infer

export const GetAccountActivitySubscriptionCountResponseDataSchema = type({
  'account_name?': type('string').describe('Name of the subscribing account.'),
  'provisioned_count?': type('string').describe('Number of subscriptions provisioned for the app.'),
  'subscriptions_count_all?': type('string').describe(
    'Number of active subscriptions across all event types.',
  ),
  'subscriptions_count_direct_messages?': type('string').describe(
    'Number of active Direct Message subscriptions.',
  ),
}).configure({ ref: 'GetAccountActivitySubscriptionCountResponseData' })

export type GetAccountActivitySubscriptionCountResponseData =
  typeof GetAccountActivitySubscriptionCountResponseDataSchema.infer

export const GetAccountActivitySubscriptionCountResponseSchema = type({
  'data?': GetAccountActivitySubscriptionCountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetAccountActivitySubscriptionCountResponse' })

export type GetAccountActivitySubscriptionCountResponse =
  typeof GetAccountActivitySubscriptionCountResponseSchema.infer

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = type({
  'user_id?': type('string').describe('Subscribed user.'),
  '+': 'reject',
}).configure({ ref: 'GetAccountActivitySubscriptionsResponseDataSubscriptions' })

export type GetAccountActivitySubscriptionsResponseDataSubscriptions =
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema.infer

export const GetAccountActivitySubscriptionsResponseDataSchema = type({
  'application_id?': type('string').describe('App the subscriptions belong to.'),
  'subscriptions?': type(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema).array(),
  'webhook_id?': type('string').describe('Webhook receiving the subscription events.'),
  'webhook_url?': type('string').describe('URL the webhook delivers events to.'),
}).configure({ ref: 'GetAccountActivitySubscriptionsResponseData' })

export type GetAccountActivitySubscriptionsResponseData =
  typeof GetAccountActivitySubscriptionsResponseDataSchema.infer

export const GetAccountActivitySubscriptionsResponseSchema = type({
  'data?': GetAccountActivitySubscriptionsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetAccountActivitySubscriptionsResponse' })

export type GetAccountActivitySubscriptionsResponse =
  typeof GetAccountActivitySubscriptionsResponseSchema.infer

export const GetActivitySubscriptionsResponseDataFilterSchema = type({
  'direction?': type('string').describe(
    'Optional direction filter for directional events. Not present for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Event-specific string predicates applied to the subscription.'),
  'user_id?': type('string').describe('User the subscription is scoped to.'),
  '+': 'reject',
}).configure({ ref: 'GetActivitySubscriptionsResponseDataFilter' })

export type GetActivitySubscriptionsResponseDataFilter =
  typeof GetActivitySubscriptionsResponseDataFilterSchema.infer

export const GetActivitySubscriptionsResponseDataSchema = type({
  'created_at?': type('string').describe('Subscription creation time.'),
  'event_type?': type('string').describe('Activity event type in dot notation.'),
  'expires_at?': type('string').describe('Subscription expiration time.'),
  'filter?': GetActivitySubscriptionsResponseDataFilterSchema,
  'subscription_id?': type('string').describe('Unique identifier of the subscription.'),
  'tag?': type('string').describe('Optional caller-defined tag.'),
  'updated_at?': type('string').describe('Subscription last-update time.'),
  'webhook_id?': type('string').describe('Webhook receiving the subscription events.'),
}).configure({ ref: 'GetActivitySubscriptionsResponseData' })

export type GetActivitySubscriptionsResponseData =
  typeof GetActivitySubscriptionsResponseDataSchema.infer

export const GetActivitySubscriptionsResponseSchema = type({
  'data?': type(GetActivitySubscriptionsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetActivitySubscriptionsResponse' })

export type GetActivitySubscriptionsResponse = typeof GetActivitySubscriptionsResponseSchema.infer

export const GetAmplifyProgramPostsResponseDataSchema = type({
  added_at: type('string').describe('When the post was published into the program (ISO 8601).'),
  post_id: type('string').describe('Identifier of the post.'),
  'promotion_ends_at?': type('string').describe(
    'When promotion of the post ends (ISO 8601), when one was set.',
  ),
}).configure({ ref: 'GetAmplifyProgramPostsResponseData' })

export type GetAmplifyProgramPostsResponseData =
  typeof GetAmplifyProgramPostsResponseDataSchema.infer

export const GetAmplifyProgramPostsResponseSchema = type({
  'data?': type(GetAmplifyProgramPostsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetAmplifyProgramPostsResponse' })

export type GetAmplifyProgramPostsResponse = typeof GetAmplifyProgramPostsResponseSchema.infer

export const GetAmplifyProgramResponseDataSchema = type({
  advertiser_ids: type('string[]').describe('Advertiser account ids sponsoring the program.'),
  id: type('string').describe('Identifier of the program.'),
  name: type('string').describe('Display name of the program.'),
  publisher_ids: type('string[]').describe('User ids of the publishers enrolled in the program.'),
  state: type("'active' | 'inactive' | 'deleted'").describe(
    'Lifecycle state of the program. Only `active` programs accept posts.',
  ),
}).configure({ ref: 'GetAmplifyProgramResponseData' })

export type GetAmplifyProgramResponseData = typeof GetAmplifyProgramResponseDataSchema.infer

export const GetAmplifyProgramResponseSchema = type({
  'data?': GetAmplifyProgramResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetAmplifyProgramResponse' })

export type GetAmplifyProgramResponse = typeof GetAmplifyProgramResponseSchema.infer

export const GetAmplifyProgramsResponseDataSchema = type({
  advertiser_ids: type('string[]').describe('Advertiser account ids sponsoring the program.'),
  id: type('string').describe('Identifier of the program.'),
  name: type('string').describe('Display name of the program.'),
  publisher_ids: type('string[]').describe('User ids of the publishers enrolled in the program.'),
  state: type("'active' | 'inactive' | 'deleted'").describe(
    'Lifecycle state of the program. Only `active` programs accept posts.',
  ),
}).configure({ ref: 'GetAmplifyProgramsResponseData' })

export type GetAmplifyProgramsResponseData = typeof GetAmplifyProgramsResponseDataSchema.infer

export const GetAmplifyProgramsResponseSchema = type({
  'data?': type(GetAmplifyProgramsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetAmplifyProgramsResponse' })

export type GetAmplifyProgramsResponse = typeof GetAmplifyProgramsResponseSchema.infer

export const GetBotsResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'max_bots?': 'number.integer',
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetBotsResponse' })

export type GetBotsResponse = typeof GetBotsResponseSchema.infer

export const GetBroadcastChatResponseSchema = type({
  'data?': type(BroadcastChatMessageSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetBroadcastChatResponse' })

export type GetBroadcastChatResponse = typeof GetBroadcastChatResponseSchema.infer

export const GetBroadcastResponseSchema = type({
  'data?': BroadcastSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetBroadcastResponse' })

export type GetBroadcastResponse = typeof GetBroadcastResponseSchema.infer

export const GetCallResponseSchema = type({
  'data?': CallSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetCallResponse' })

export type GetCallResponse = typeof GetCallResponseSchema.infer

export const GetChatConversationEventsResponseSchema = type({
  'data?': type(ChatMessageEventSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'conversation_key_events?': 'string[]',
    'has_more?': 'boolean',
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetChatConversationEventsResponse' })

export type GetChatConversationEventsResponse = typeof GetChatConversationEventsResponseSchema.infer

export const GetChatConversationPinnedMessagesResponseSchema = type({
  'data?': type(ChatPinnedMessageSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetChatConversationPinnedMessagesResponse' })

export type GetChatConversationPinnedMessagesResponse =
  typeof GetChatConversationPinnedMessagesResponseSchema.infer

export const GetChatConversationResponseSchema = type({
  'data?': ChatConversationSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetChatConversationResponse' })

export type GetChatConversationResponse = typeof GetChatConversationResponseSchema.infer

export const GetChatConversationsResponseSchema = type({
  'data?': type(ChatConversationSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'has_message_requests?': 'boolean',
    'has_more?': 'boolean',
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetChatConversationsResponse' })

export type GetChatConversationsResponse = typeof GetChatConversationsResponseSchema.infer

export const GetChatGroupAdminRequestsResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
    'total_count?': 'number.integer',
  }),
}).configure({ ref: 'GetChatGroupAdminRequestsResponse' })

export type GetChatGroupAdminRequestsResponse = typeof GetChatGroupAdminRequestsResponseSchema.infer

export const GetChatGroupInviteResponseSchema = type({
  'data?': ChatGroupInviteSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetChatGroupInviteResponse' })

export type GetChatGroupInviteResponse = typeof GetChatGroupInviteResponseSchema.infer

export const GetChatMessageRequestResponseSchema = type({
  'data?': ChatMessageRequestDetailSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetChatMessageRequestResponse' })

export type GetChatMessageRequestResponse = typeof GetChatMessageRequestResponseSchema.infer

export const GetChatMessageRequestsResponseSchema = type({
  'data?': type(ChatMessageRequestSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
    'total_count?': 'number.integer',
  }),
}).configure({ ref: 'GetChatMessageRequestsResponse' })

export type GetChatMessageRequestsResponse = typeof GetChatMessageRequestsResponseSchema.infer

export const GetChatModeratorsResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetChatModeratorsResponse' })

export type GetChatModeratorsResponse = typeof GetChatModeratorsResponseSchema.infer

export const GetChatMutedUsersResponseSchema = type({
  'data?': type(BroadcastChatMuteSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetChatMutedUsersResponse' })

export type GetChatMutedUsersResponse = typeof GetChatMutedUsersResponseSchema.infer

export const GetChatSettingsResponseSchema = type({
  'data?': ChatSettingsSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetChatSettingsResponse' })

export type GetChatSettingsResponse = typeof GetChatSettingsResponseSchema.infer

export const GetCommunitiesByIdResponseSchema = type({
  'data?': CommunitySchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetCommunitiesByIdResponse' })

export type GetCommunitiesByIdResponse = typeof GetCommunitiesByIdResponseSchema.infer

export const GetComplianceJobsByIdResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetComplianceJobsByIdResponse' })

export type GetComplianceJobsByIdResponse = typeof GetComplianceJobsByIdResponseSchema.infer

export const GetComplianceJobsResponseSchema = type({
  'data?': type(ComplianceJobSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetComplianceJobsResponse' })

export type GetComplianceJobsResponse = typeof GetComplianceJobsResponseSchema.infer

export const GetConnectionHistoryResponseSchema = type({
  'data?': type(ConnectionSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetConnectionHistoryResponse' })

export type GetConnectionHistoryResponse = typeof GetConnectionHistoryResponseSchema.infer

export const GetDeveloperAccountResponseDataSchema = type({
  account_id: type('string').describe('Unique identifier of the developer account.'),
  created_at: type('string').describe('Creation time of the account (ISO 8601).'),
  name: type('string').describe('Display name of the developer account.'),
}).configure({ ref: 'GetDeveloperAccountResponseData' })

export type GetDeveloperAccountResponseData = typeof GetDeveloperAccountResponseDataSchema.infer

export const GetDeveloperAccountResponseSchema = type({
  'data?': GetDeveloperAccountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetDeveloperAccountResponse' })

export type GetDeveloperAccountResponse = typeof GetDeveloperAccountResponseSchema.infer

export const GetDirectMessagesEventsByConversationIdResponseSchema = type({
  'data?': type(DmEventSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetDirectMessagesEventsByConversationIdResponse' })

export type GetDirectMessagesEventsByConversationIdResponse =
  typeof GetDirectMessagesEventsByConversationIdResponseSchema.infer

export const GetDirectMessagesEventsByIdResponseSchema = type({
  'data?': DmEventSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetDirectMessagesEventsByIdResponse' })

export type GetDirectMessagesEventsByIdResponse =
  typeof GetDirectMessagesEventsByIdResponseSchema.infer

export const GetDirectMessagesEventsByParticipantIdResponseSchema = type({
  'data?': type(DmEventSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetDirectMessagesEventsByParticipantIdResponse' })

export type GetDirectMessagesEventsByParticipantIdResponse =
  typeof GetDirectMessagesEventsByParticipantIdResponseSchema.infer

export const GetDirectMessagesEventsResponseSchema = type({
  'data?': type(DmEventSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetDirectMessagesEventsResponse' })

export type GetDirectMessagesEventsResponse = typeof GetDirectMessagesEventsResponseSchema.infer

export const ListFollowerCountSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('The number of users who follow this List.')
  .configure({ ref: 'ListFollowerCount' })

export type ListFollowerCount = typeof ListFollowerCountSchema.infer

export const ListMemberCountSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('The number of members in this List.')
  .configure({ ref: 'ListMemberCount' })

export type ListMemberCount = typeof ListMemberCountSchema.infer

export const ListSchema = type({
  'created_at?': 'string',
  'description?': 'string',
  'follower_count?': ListFollowerCountSchema,
  'id?': 'string',
  'member_count?': ListMemberCountSchema,
  'name?': 'string',
  'owner_id?': 'string',
  'private?': 'boolean',
}).configure({ ref: 'List' })

export type List = typeof ListSchema.infer

export const GetListsByIdResponseSchema = type({
  'data?': ListSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetListsByIdResponse' })

export type GetListsByIdResponse = typeof GetListsByIdResponseSchema.infer

export const GetListsFollowersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetListsFollowersResponse' })

export type GetListsFollowersResponse = typeof GetListsFollowersResponseSchema.infer

export const GetListsMembersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetListsMembersResponse' })

export type GetListsMembersResponse = typeof GetListsMembersResponseSchema.infer

export const GetListsPostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetListsPostsResponse' })

export type GetListsPostsResponse = typeof GetListsPostsResponseSchema.infer

export const MediaAnalyticsTimestampedMetricsSchema = type(
  type({
    'metrics?': type(
      type({
        'cta_url_clicks?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'cta_watch_clicks?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'play_from_tap?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'playback25?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'playback50?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'playback75?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'playback_complete?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'playback_start?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'video_views?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
        'watch_time_ms?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('string'),
        )
          .or('null')
          .describe(
            'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
          ),
      }),
    )
      .or('null')
      .describe(
        'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
      ),
    'timestamp?': type('string | null').describe(
      'Start of the metrics bucket, as an ISO 8601 date-time.',
    ),
  }),
)
  .array()
  .describe('Time-bucketed video metrics for the media, one entry per granularity bucket.')
  .configure({ ref: 'MediaAnalyticsTimestampedMetrics' })

export type MediaAnalyticsTimestampedMetrics = typeof MediaAnalyticsTimestampedMetricsSchema.infer

export const MediaAnalyticsSchema = type({
  'cta_url_clicks?': 'number.integer',
  'cta_watch_clicks?': 'number.integer',
  'media_key?': 'string',
  'play_from_tap?': 'number.integer',
  'playback25?': 'number.integer',
  'playback50?': 'number.integer',
  'playback75?': 'number.integer',
  'playback_complete?': 'number.integer',
  'playback_start?': 'number.integer',
  'timestamp?': 'string',
  'timestamped_metrics?': MediaAnalyticsTimestampedMetricsSchema,
  'video_views?': 'number.integer',
  'watch_time_ms?': 'number.integer',
}).configure({ ref: 'MediaAnalytics' })

export type MediaAnalytics = typeof MediaAnalyticsSchema.infer

export const GetMediaAnalyticsResponseSchema = type({
  'data?': type(MediaAnalyticsSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetMediaAnalyticsResponse' })

export type GetMediaAnalyticsResponse = typeof GetMediaAnalyticsResponseSchema.infer

export const GetMediaByMediaKeyResponseSchema = type({
  'data?': MediaSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetMediaByMediaKeyResponse' })

export type GetMediaByMediaKeyResponse = typeof GetMediaByMediaKeyResponseSchema.infer

export const GetMediaByMediaKeysResponseSchema = type({
  'data?': type(MediaSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetMediaByMediaKeysResponse' })

export type GetMediaByMediaKeysResponse = typeof GetMediaByMediaKeysResponseSchema.infer

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = type({
  description: type('string').describe(
    'Human readable name, localized to `lang` when a translation exists.',
  ),
  id: type('number.integer').describe(
    'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetMediaLibraryCategoriesResponseDataAdvertiserCategories' })

export type GetMediaLibraryCategoriesResponseDataAdvertiserCategories =
  typeof GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema.infer

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = type({
  description: type('string').describe(
    'Human readable name, localized to `lang` when a translation exists.',
  ),
  id: type('number.integer').describe(
    'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetMediaLibraryCategoriesResponseDataVideoCategories' })

export type GetMediaLibraryCategoriesResponseDataVideoCategories =
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema.infer

export const GetMediaLibraryCategoriesResponseDataSchema = type({
  advertiser_categories: type(GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema)
    .array()
    .describe('Advertiser categories that can be blocked.'),
  video_categories: type(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema)
    .array()
    .describe('Video categories a library item can be assigned.'),
}).configure({ ref: 'GetMediaLibraryCategoriesResponseData' })

export type GetMediaLibraryCategoriesResponseData =
  typeof GetMediaLibraryCategoriesResponseDataSchema.infer

export const GetMediaLibraryCategoriesResponseSchema = type({
  'data?': GetMediaLibraryCategoriesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetMediaLibraryCategoriesResponse' })

export type GetMediaLibraryCategoriesResponse = typeof GetMediaLibraryCategoriesResponseSchema.infer

export const GetMediaUploadStatusResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'GetMediaUploadStatusResponseDataImage' })

export type GetMediaUploadStatusResponseDataImage =
  typeof GetMediaUploadStatusResponseDataImageSchema.infer

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
}).configure({ ref: 'GetMediaUploadStatusResponseDataProcessingInfo' })

export type GetMediaUploadStatusResponseDataProcessingInfo =
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema.infer

export const GetMediaUploadStatusResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
}).configure({ ref: 'GetMediaUploadStatusResponseDataVideo' })

export type GetMediaUploadStatusResponseDataVideo =
  typeof GetMediaUploadStatusResponseDataVideoSchema.infer

export const GetMediaUploadStatusResponseDataSchema = type({
  'expires_after_secs?': type('number.integer').describe(
    'Seconds until the upload session expires.',
  ),
  id: type('string').describe('Unique identifier of the media.'),
  'image?': GetMediaUploadStatusResponseDataImageSchema,
  'media_key?': type('string').describe('The media key for the uploaded media.'),
  'processing_info?': GetMediaUploadStatusResponseDataProcessingInfoSchema,
  'size?': type('number.integer').describe('Total size of the media in bytes.'),
  'video?': GetMediaUploadStatusResponseDataVideoSchema,
}).configure({ ref: 'GetMediaUploadStatusResponseData' })

export type GetMediaUploadStatusResponseData = typeof GetMediaUploadStatusResponseDataSchema.infer

export const GetMediaUploadStatusResponseSchema = type({
  'data?': GetMediaUploadStatusResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetMediaUploadStatusResponse' })

export type GetMediaUploadStatusResponse = typeof GetMediaUploadStatusResponseSchema.infer

export const NewsClusterPostsResultsSchema = type(
  type({ post_id: type('string').describe('Unique identifier of the Post.') }).describe(
    "A Post belonging to this news story's cluster.",
  ),
)
  .array()
  .configure({ ref: 'NewsClusterPostsResults' })

export type NewsClusterPostsResults = typeof NewsClusterPostsResultsSchema.infer

export const NewsSchema = type({
  'category?': 'string',
  'cluster_posts_results?': NewsClusterPostsResultsSchema,
  'contexts?': type({}),
  'disclaimer?': 'string',
  'hook?': 'string',
  'id?': 'string',
  'keywords?': type({}),
  'name?': 'string',
  'summary?': 'string',
  'updated_at?': 'string',
}).configure({ ref: 'News' })

export type News = typeof NewsSchema.infer

export const GetNewsResponseSchema = type({
  'data?': NewsSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetNewsResponse' })

export type GetNewsResponse = typeof GetNewsResponseSchema.infer

export const GetPostDraftsResponseDataMediaSchema = type({
  media_ids: type('string[]').describe('Media IDs attached to the Post, in order.'),
  'tagged_user_ids?': type('string[]').describe('IDs of the users tagged in any of the media.'),
  '+': 'reject',
}).configure({ ref: 'GetPostDraftsResponseDataMedia' })

export type GetPostDraftsResponseDataMedia = typeof GetPostDraftsResponseDataMediaSchema.infer

export const GetPostDraftsResponseDataReplySchema = type({
  'exclude_reply_user_ids?': type('string[]').describe(
    'IDs of the users the reply does not mention.',
  ),
  in_reply_to_tweet_id: type('string').describe('The ID of the Post the draft replies to.'),
  '+': 'reject',
}).configure({ ref: 'GetPostDraftsResponseDataReply' })

export type GetPostDraftsResponseDataReply = typeof GetPostDraftsResponseDataReplySchema.infer

export const GetPostDraftsResponseDataThreadMediaSchema = type({
  media_ids: type('string[]').describe('Media IDs attached to the Post, in order.'),
  'tagged_user_ids?': type('string[]').describe('IDs of the users tagged in any of the media.'),
  '+': 'reject',
}).configure({ ref: 'GetPostDraftsResponseDataThreadMedia' })

export type GetPostDraftsResponseDataThreadMedia =
  typeof GetPostDraftsResponseDataThreadMediaSchema.infer

export const GetPostDraftsResponseDataThreadSchema = type({
  'media?': GetPostDraftsResponseDataThreadMediaSchema.describe('Media attached to the Post.'),
  'quote_tweet_id?': type('string').describe('The ID of the Post this Post quotes.'),
  text: type('string').describe('The text of the Post. Empty when it only has media.'),
  '+': 'reject',
}).configure({ ref: 'GetPostDraftsResponseDataThread' })

export type GetPostDraftsResponseDataThread = typeof GetPostDraftsResponseDataThreadSchema.infer

export const GetPostDraftsResponseDataSchema = type({
  'created_at?': type('string').describe('When the draft was saved (RFC 3339).'),
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the draft.'),
  'made_with_ai?': type('boolean').describe('Whether the draft discloses AI-generated media.'),
  'media?': GetPostDraftsResponseDataMediaSchema.describe('Media attached to the Post.'),
  'paid_partnership?': type('boolean').describe('Whether the draft discloses a paid partnership.'),
  'quote_tweet_id?': type('string').describe('The ID of the Post this Post quotes.'),
  'reply?': GetPostDraftsResponseDataReplySchema.describe('Present when the draft is a reply.'),
  text: type('string').describe('The text of the draft. Empty for a draft that only has media.'),
  'thread?': type(GetPostDraftsResponseDataThreadSchema)
    .array()
    .describe(
      'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
    ),
  'unsupported_content?': type(
    "'text_formatting' | 'inline_media' | 'media_tags' | 'possibly_sensitive' | 'attachment' | 'cashtag_attachment'",
  )
    .array()
    .describe(
      'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
    ),
  'updated_at?': type('string').describe('When the draft last changed (RFC 3339).'),
}).configure({ ref: 'GetPostDraftsResponseData' })

export type GetPostDraftsResponseData = typeof GetPostDraftsResponseDataSchema.infer

export const GetPostDraftsResponseSchema = type({
  'data?': type(GetPostDraftsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostDraftsResponse' })

export type GetPostDraftsResponse = typeof GetPostDraftsResponseSchema.infer

export const GetPostsAnalyticsResponseSchema = type({
  'data?': type(AnalyticsSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetPostsAnalyticsResponse' })

export type GetPostsAnalyticsResponse = typeof GetPostsAnalyticsResponseSchema.infer

export const GetPostsByIdResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetPostsByIdResponse' })

export type GetPostsByIdResponse = typeof GetPostsByIdResponseSchema.infer

export const GetPostsByIdsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostsByIdsResponse' })

export type GetPostsByIdsResponse = typeof GetPostsByIdsResponseSchema.infer

export const GetPostsCountsAllResponseDataSchema = type({
  end: type('string').describe('End of the count bucket (exclusive), RFC 3339.'),
  post_count: type('number.integer').describe('Number of Posts in the bucket.'),
  start: type('string').describe('Start of the count bucket (inclusive), RFC 3339.'),
}).configure({ ref: 'GetPostsCountsAllResponseData' })

export type GetPostsCountsAllResponseData = typeof GetPostsCountsAllResponseDataSchema.infer

export const GetPostsCountsAllResponseSchema = type({
  'data?': type(GetPostsCountsAllResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'total_post_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
}).configure({ ref: 'GetPostsCountsAllResponse' })

export type GetPostsCountsAllResponse = typeof GetPostsCountsAllResponseSchema.infer

export const GetPostsCountsRecentResponseDataSchema = type({
  end: type('string').describe('End of the count bucket (exclusive), RFC 3339.'),
  post_count: type('number.integer').describe('Number of Posts in the bucket.'),
  start: type('string').describe('Start of the count bucket (inclusive), RFC 3339.'),
}).configure({ ref: 'GetPostsCountsRecentResponseData' })

export type GetPostsCountsRecentResponseData = typeof GetPostsCountsRecentResponseDataSchema.infer

export const GetPostsCountsRecentResponseSchema = type({
  'data?': type(GetPostsCountsRecentResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'total_post_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
}).configure({ ref: 'GetPostsCountsRecentResponse' })

export type GetPostsCountsRecentResponse = typeof GetPostsCountsRecentResponseSchema.infer

export const GetPostsLikingUsersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostsLikingUsersResponse' })

export type GetPostsLikingUsersResponse = typeof GetPostsLikingUsersResponseSchema.infer

export const GetPostsQuotedPostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostsQuotedPostsResponse' })

export type GetPostsQuotedPostsResponse = typeof GetPostsQuotedPostsResponseSchema.infer

export const GetPostsRepostedByResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostsRepostedByResponse' })

export type GetPostsRepostedByResponse = typeof GetPostsRepostedByResponseSchema.infer

export const GetPostsRepostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetPostsRepostsResponse' })

export type GetPostsRepostsResponse = typeof GetPostsRepostsResponseSchema.infer

export const GetRegionResponseSchema = type({
  region: type("'us-east-1' | 'us-west-2'").describe(
    'Ingest region. Pass it as `region` when creating a stream source.',
  ),
}).configure({ ref: 'GetRegionResponse' })

export type GetRegionResponse = typeof GetRegionResponseSchema.infer

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = type({
  'client_app_id?': type('string').describe('Unique identifier of the client application.'),
  rule_count: type('number.integer').describe(
    'Number of rules configured for the client application.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetRuleCountsResponseDataAllProjectClientApps' })

export type GetRuleCountsResponseDataAllProjectClientApps =
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema.infer

export const GetRuleCountsResponseDataClientAppRulesCountSchema = type({
  'client_app_id?': type('string').describe('Unique identifier of the client application.'),
  rule_count: type('number.integer').describe(
    'Number of rules configured for the client application.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetRuleCountsResponseDataClientAppRulesCount' })

export type GetRuleCountsResponseDataClientAppRulesCount =
  typeof GetRuleCountsResponseDataClientAppRulesCountSchema.infer

export const GetRuleCountsResponseDataSchema = type({
  'all_project_client_apps?': type(GetRuleCountsResponseDataAllProjectClientAppsSchema)
    .array()
    .describe('Per-client-app rule counts across the project.'),
  cap_per_client_app: type('string').describe(
    'Maximum number of rules allowed per client application.',
  ),
  cap_per_project: type('string').describe('Maximum number of rules allowed across the project.'),
  client_app_rules_count: GetRuleCountsResponseDataClientAppRulesCountSchema.describe(
    "The calling client application's own rule count.",
  ),
  project_rules_count: type('string').describe(
    'Number of rules across every client application in the project.',
  ),
}).configure({ ref: 'GetRuleCountsResponseData' })

export type GetRuleCountsResponseData = typeof GetRuleCountsResponseDataSchema.infer

export const GetRuleCountsResponseSchema = type({
  'data?': GetRuleCountsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetRuleCountsResponse' })

export type GetRuleCountsResponse = typeof GetRuleCountsResponseSchema.infer

export const GetRulesResponseDataSchema = type({
  'id?': type('string').describe('Unique identifier of the rule.'),
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  'value?': type('string').describe("The rule's filter expression."),
}).configure({ ref: 'GetRulesResponseData' })

export type GetRulesResponseData = typeof GetRulesResponseDataSchema.infer

export const GetRulesResponseSchema = type({
  'data?': type(GetRulesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetRulesResponse' })

export type GetRulesResponse = typeof GetRulesResponseSchema.infer

export const GetScheduledBroadcastResponseDataSchema = type({
  'available_for_replay?': type('boolean').describe('Whether replay is enabled.'),
  'broadcast_id?': type('string').describe(
    'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
  ),
  'chat_option?': type('string').describe(
    "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
  ),
  'description?': type('string').describe('Optional description.'),
  'locale?': type('string').describe('Optional locale.'),
  'manual_publish?': type('boolean').describe(
    'When true, coordinator will not auto-publish; call POST .../live when ready.',
  ),
  'recurring_schedule_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'scheduled_broadcast_id?': type('string').describe(
    'Numeric scheduler id. Required in the update request body.',
  ),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start, milliseconds since Unix epoch (decimal string).',
  ),
  'source_id?': type('string').describe(
    'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
  ),
  'state?': type('string').describe(
    'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
  ),
  'telecast_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'thumbnail_media_id?': type('string').describe('Optional pre-live slate media id.'),
  'title?': type('string').describe('Broadcast title / status text.'),
}).configure({ ref: 'GetScheduledBroadcastResponseData' })

export type GetScheduledBroadcastResponseData = typeof GetScheduledBroadcastResponseDataSchema.infer

export const GetScheduledBroadcastResponseSchema = type({
  'data?': GetScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetScheduledBroadcastResponse' })

export type GetScheduledBroadcastResponse = typeof GetScheduledBroadcastResponseSchema.infer

export const ScheduledCallInviteesSchema = type(
  type({
    id: type('string').describe('X user id of the invitee.'),
    response: type('string').describe('accepted, declined, tentative, or none for no answer yet.'),
  }).describe('Someone invited to a scheduled call, other than the organizer.'),
)
  .array()
  .describe('Everyone invited, except the organizer. Not set for linked calendars.')
  .configure({ ref: 'ScheduledCallInvitees' })

export type ScheduledCallInvitees = typeof ScheduledCallInviteesSchema.infer

export const ScheduledCallSchema = type({
  'calendar?': type('string').describe(
    'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
  ),
  'call_id?': type('string').describe('The X call people join; also its join secret.'),
  'description?': type('string').describe('What the call is about.'),
  'end_time?': type('string').describe('End of this occurrence (RFC 3339).'),
  'id?': type('string').describe(
    'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
  ),
  'invitees?': ScheduledCallInviteesSchema,
  'join_url?': type('string').describe('Link people open to join the call on X.'),
  'occurrence_start_time?': type('string').describe(
    "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
  ),
  'organizer_id?': type('string').describe("X user id of the call's organizer."),
  'recurrence?': type('string').describe(
    'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
  ),
  'start_time?': type('string').describe('Start of this occurrence (RFC 3339).'),
  'status?': type('string').describe('scheduled, or cancelled for a cancelled occurrence.'),
  'time_zone?': type('string').describe('IANA time zone the recurrence follows.'),
  'title?': type('string').describe('Title of the call.'),
}).configure({ ref: 'ScheduledCall' })

export type ScheduledCall = typeof ScheduledCallSchema.infer

export const GetScheduledCallResponseSchema = type({
  'data?': ScheduledCallSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetScheduledCallResponse' })

export type GetScheduledCallResponse = typeof GetScheduledCallResponseSchema.infer

export const GetSourceResponseDataSchema = type({
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  id: type('string').describe(
    'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  ),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'region?': type('string').describe(
    'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
  ),
  'rtmp_url?': type('string').describe('Ingest URL.'),
  'rtmps_url?': type('string').describe(
    "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
  ),
}).configure({ ref: 'GetSourceResponseData' })

export type GetSourceResponseData = typeof GetSourceResponseDataSchema.infer

export const GetSourceResponseSchema = type({
  'data?': GetSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetSourceResponse' })

export type GetSourceResponse = typeof GetSourceResponseSchema.infer

export const GetSourceStreamKeyResponseDataSchema = type({
  id: type('string').describe('Source id.'),
  stream_key: type('string').describe(
    'Stream key. A credential: anyone with it can stream to the source.',
  ),
}).configure({ ref: 'GetSourceStreamKeyResponseData' })

export type GetSourceStreamKeyResponseData = typeof GetSourceStreamKeyResponseDataSchema.infer

export const GetSourceStreamKeyResponseSchema = type({
  'data?': GetSourceStreamKeyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetSourceStreamKeyResponse' })

export type GetSourceStreamKeyResponse = typeof GetSourceStreamKeyResponseSchema.infer

export const GetSpacesBuyersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetSpacesBuyersResponse' })

export type GetSpacesBuyersResponse = typeof GetSpacesBuyersResponseSchema.infer

export const SpaceHostIdsSchema = type('string[]')
  .describe('A list of unique identifiers of the Users who host this Space.')
  .configure({ ref: 'SpaceHostIds' })

export type SpaceHostIds = typeof SpaceHostIdsSchema.infer

export const SpaceInvitedUserIdsSchema = type('string[]')
  .describe('A list of unique identifiers of the Users invited to this Space.')
  .configure({ ref: 'SpaceInvitedUserIds' })

export type SpaceInvitedUserIds = typeof SpaceInvitedUserIdsSchema.infer

export const SpaceSpeakerIdsSchema = type('string[]')
  .describe('A list of unique identifiers of the Users who are speakers in this Space.')
  .configure({ ref: 'SpaceSpeakerIds' })

export type SpaceSpeakerIds = typeof SpaceSpeakerIdsSchema.infer

export const SpaceTopicIdsSchema = type('string[]')
  .describe('A list of unique identifiers of the Topics associated with this Space.')
  .configure({ ref: 'SpaceTopicIds' })

export type SpaceTopicIds = typeof SpaceTopicIdsSchema.infer

export const SpaceSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator_id?': 'string',
  'ended_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'host_ids?': SpaceHostIdsSchema,
  'id?': 'string',
  'invited_user_ids?': SpaceInvitedUserIdsSchema,
  'is_ticketed?': 'boolean',
  'lang?': 'string',
  'participant_count?': 'number.integer',
  'scheduled_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'speaker_ids?': SpaceSpeakerIdsSchema,
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': 'string',
  'subscriber_count?': 'number.integer',
  'title?': 'string',
  'topic_ids?': SpaceTopicIdsSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Space' })

export type Space = typeof SpaceSchema.infer

export const GetSpacesByCreatorIdsResponseSchema = type({
  'data?': type(SpaceSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetSpacesByCreatorIdsResponse' })

export type GetSpacesByCreatorIdsResponse = typeof GetSpacesByCreatorIdsResponseSchema.infer

export const GetSpacesByIdResponseSchema = type({
  'data?': SpaceSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetSpacesByIdResponse' })

export type GetSpacesByIdResponse = typeof GetSpacesByIdResponseSchema.infer

export const GetSpacesByIdsResponseSchema = type({
  'data?': type(SpaceSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetSpacesByIdsResponse' })

export type GetSpacesByIdsResponse = typeof GetSpacesByIdsResponseSchema.infer

export const GetSpacesPostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetSpacesPostsResponse' })

export type GetSpacesPostsResponse = typeof GetSpacesPostsResponseSchema.infer

export const TrendSchema = type({
  'trend_name?': 'string',
  'tweet_count?': 'number.integer',
}).configure({ ref: 'Trend' })

export type Trend = typeof TrendSchema.infer

export const GetTrendsByWoeidResponseSchema = type({
  'data?': type(TrendSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({ 'location?': type({}) }),
}).configure({ ref: 'GetTrendsByWoeidResponse' })

export type GetTrendsByWoeidResponse = typeof GetTrendsByWoeidResponseSchema.infer

export const TrendLocationSchema = type({
  'country?': type('string').describe(
    'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
  ),
  'country_code?': type('string').describe(
    "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
  ),
  'name?': type('string').describe("The location's name."),
  'parent_id?': type('number.integer').describe(
    "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
  ),
  'place_type?': type('string').describe(
    'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
  ),
  'woeid?': type('number.integer').describe(
    "The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`.",
  ),
}).configure({ ref: 'TrendLocation' })

export type TrendLocation = typeof TrendLocationSchema.infer

export const GetTrendsLocationsResponseSchema = type({
  'data?': type(TrendLocationSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetTrendsLocationsResponse' })

export type GetTrendsLocationsResponse = typeof GetTrendsLocationsResponseSchema.infer

export const PersonalizedTrendSchema = type({
  'category?': 'string',
  'post_count?': 'string',
  'trend_name?': 'string',
  'trending_since?': 'string',
}).configure({ ref: 'PersonalizedTrend' })

export type PersonalizedTrend = typeof PersonalizedTrendSchema.infer

export const GetTrendsPersonalizedTrendsResponseSchema = type({
  'data?': type(PersonalizedTrendSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetTrendsPersonalizedTrendsResponse' })

export type GetTrendsPersonalizedTrendsResponse =
  typeof GetTrendsPersonalizedTrendsResponseSchema.infer

export const GetUsageCreditsResponseDataFreeGrantsSchema = type({
  amount: type('number').describe('USD remaining in this free grant.'),
  'expires_at?': type('string').describe(
    'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetUsageCreditsResponseDataFreeGrants' })

export type GetUsageCreditsResponseDataFreeGrants =
  typeof GetUsageCreditsResponseDataFreeGrantsSchema.infer

export const GetUsageCreditsResponseDataSchema = type({
  free_balance: type('number').describe('USD remaining across unexpired free grants.'),
  free_grants: type(GetUsageCreditsResponseDataFreeGrantsSchema)
    .array()
    .describe('Unexpired free grants, soonest expiry first.'),
  prepaid_balance: type('number').describe(
    'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
  ),
  total_balance: type('number').describe(
    'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
  ),
}).configure({ ref: 'GetUsageCreditsResponseData' })

export type GetUsageCreditsResponseData = typeof GetUsageCreditsResponseDataSchema.infer

export const GetUsageCreditsResponseSchema = type({
  'data?': GetUsageCreditsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsageCreditsResponse' })

export type GetUsageCreditsResponse = typeof GetUsageCreditsResponseSchema.infer

export const UsageDailyClientAppUsageSchema = type(
  type({
    'client_app_id?': type('string | null').describe('Unique identifier of the client app.'),
    'usage?': type(
      type({
        date: type('string').describe('The day of the usage entry, as an ISO 8601 date-time.'),
        'usage?': type('string | null').describe('Number of Posts used on this day.'),
      }).describe("A single day's usage entry."),
    )
      .array()
      .describe('Daily usage entries for this client app.'),
    usage_result_count: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of daily usage entries returned for this client app.'),
  }).describe('Per-client-app daily Post usage entry.'),
)
  .array()
  .describe("Per-client-app daily Post usage for the caller's project.")
  .configure({ ref: 'UsageDailyClientAppUsage' })

export type UsageDailyClientAppUsage = typeof UsageDailyClientAppUsageSchema.infer

export const UsageDailyProjectUsageSchema = type({
  'project_id?': type('string | null').describe('Unique identifier of the project.'),
  'usage?': type(
    type(
      type({
        date: type('string').describe('The day of the usage entry, as an ISO 8601 date-time.'),
        'usage?': type('string | null').describe('Number of Posts used on this day.'),
      }).describe("A single day's usage entry."),
    ).array(),
  )
    .or('null')
    .describe('Daily usage entries for the project.'),
})
  .describe("Project-level daily Post usage for the caller's project.")
  .configure({ ref: 'UsageDailyProjectUsage' })

export type UsageDailyProjectUsage = typeof UsageDailyProjectUsageSchema.infer

export const UsageSchema = type({
  'cap_reset_day?': 'number.integer',
  'daily_client_app_usage?': UsageDailyClientAppUsageSchema,
  'daily_project_usage?': UsageDailyProjectUsageSchema,
  'project_cap?': 'string',
  'project_id?': 'string',
  'project_usage?': 'string',
}).configure({ ref: 'Usage' })

export type Usage = typeof UsageSchema.infer

export const GetUsageResponseSchema = type({
  'data?': UsageSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsageResponse' })

export type GetUsageResponse = typeof GetUsageResponseSchema.infer

export const GetUserBroadcastResponseDataBroadcastSchema = type({
  'available_for_replay?': type('boolean').describe('Whether a replay is available.'),
  'broadcast_id?': type('string').describe('Broadcast id.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  'end_ms?': type('string').describe('End time, milliseconds since Unix epoch (decimal string).'),
  'height?': type('number.integer').describe('Video height in pixels.'),
  id: type('string').describe('Broadcast id; equal to `broadcast_id`.'),
  'image_url?': type('string').describe('Thumbnail URL.'),
  'image_url_medium?': type('string').describe('Medium thumbnail URL.'),
  'image_url_small?': type('string').describe('Small thumbnail URL.'),
  'is_high_latency?': type('boolean').describe('Whether the broadcast is high latency.'),
  'language?': type('string').describe('Broadcast language.'),
  'media_id?': type('string').describe('Numeric media id from `media_key`.'),
  'media_key?': type('string').describe("Media key of the broadcast's video."),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end time, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start time, milliseconds since Unix epoch (decimal string).',
  ),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  'state?': type('string').describe(
    '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
  ),
  'status?': type('string').describe('Broadcast title.'),
  'total_watched?': type('string').describe('Total viewers (decimal string).'),
  'total_watching?': type('string').describe('Current viewers (decimal string).'),
  'tweet_id?': type('string').describe('Id of the Post announcing the broadcast.'),
  'twitter_user_id?': type('string').describe("Owner's user id."),
  'updated_at_ms?': type('string').describe(
    'Last update time, milliseconds since Unix epoch (decimal string).',
  ),
  'width?': type('number.integer').describe('Video width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'GetUserBroadcastResponseDataBroadcast' })

export type GetUserBroadcastResponseDataBroadcast =
  typeof GetUserBroadcastResponseDataBroadcastSchema.infer

export const GetUserBroadcastResponseDataSchema = type({
  broadcast: GetUserBroadcastResponseDataBroadcastSchema,
}).configure({ ref: 'GetUserBroadcastResponseData' })

export type GetUserBroadcastResponseData = typeof GetUserBroadcastResponseDataSchema.infer

export const GetUserBroadcastResponseSchema = type({
  'data?': GetUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUserBroadcastResponse' })

export type GetUserBroadcastResponse = typeof GetUserBroadcastResponseSchema.infer

export const GetUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'GetUserSourceResponseDataSourceCreationOrigin' })

export type GetUserSourceResponseDataSourceCreationOrigin =
  typeof GetUserSourceResponseDataSourceCreationOriginSchema.infer

export const GetUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'GetUserSourceResponseDataSourceVideoService' })

export type GetUserSourceResponseDataSourceVideoService =
  typeof GetUserSourceResponseDataSourceVideoServiceSchema.infer

export const GetUserSourceResponseDataSourceSchema = type({
  'creation_origin?': GetUserSourceResponseDataSourceCreationOriginSchema.describe(
    'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  ),
  'creation_time?': type('number.integer').describe('Creation time, ms since Unix epoch.'),
  id: type('string').describe('Source id; also the RTMP stream key.'),
  'is360?': type('boolean').describe('Whether the source streams 360° video.'),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'owner_id?': type('number.integer').describe(
    "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
  ),
  'rtmp_region?': type('string').describe(
    'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
  ),
  'rtmp_stream_key?': type('string').describe('Stream key; equal to `id`.'),
  'rtmp_url?': type('string').describe('RTMP ingest URL.'),
  'rtmps_url?': type('string').describe('RTMPS ingest URL (port 443).'),
  'video_service?': GetUserSourceResponseDataSourceVideoServiceSchema.describe(
    'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  ),
  '+': 'reject',
}).configure({ ref: 'GetUserSourceResponseDataSource' })

export type GetUserSourceResponseDataSource = typeof GetUserSourceResponseDataSourceSchema.infer

export const GetUserSourceResponseDataSchema = type({
  source: GetUserSourceResponseDataSourceSchema,
}).configure({ ref: 'GetUserSourceResponseData' })

export type GetUserSourceResponseData = typeof GetUserSourceResponseDataSchema.infer

export const GetUserSourceResponseSchema = type({
  'data?': GetUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUserSourceResponse' })

export type GetUserSourceResponse = typeof GetUserSourceResponseSchema.infer

export const GetUsersAffiliatesResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersAffiliatesResponse' })

export type GetUsersAffiliatesResponse = typeof GetUsersAffiliatesResponseSchema.infer

export const GetUsersBlockingResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersBlockingResponse' })

export type GetUsersBlockingResponse = typeof GetUsersBlockingResponseSchema.infer

export const GetUsersBookmarkFoldersResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the bookmark folder.'),
  name: type('string').describe('Display name of the bookmark folder.'),
}).configure({ ref: 'GetUsersBookmarkFoldersResponseData' })

export type GetUsersBookmarkFoldersResponseData =
  typeof GetUsersBookmarkFoldersResponseDataSchema.infer

export const GetUsersBookmarkFoldersResponseSchema = type({
  'data?': type(GetUsersBookmarkFoldersResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsersBookmarkFoldersResponse' })

export type GetUsersBookmarkFoldersResponse = typeof GetUsersBookmarkFoldersResponseSchema.infer

export const GetUsersBookmarksByFolderIdResponseSchema = type({
  'data?': type(type({ id: PostIdSchema }))
    .array()
    .describe('The Posts in this bookmark folder, by ID.'),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsersBookmarksByFolderIdResponse' })

export type GetUsersBookmarksByFolderIdResponse =
  typeof GetUsersBookmarksByFolderIdResponseSchema.infer

export const GetUsersBookmarksResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersBookmarksResponse' })

export type GetUsersBookmarksResponse = typeof GetUsersBookmarksResponseSchema.infer

export const GetUsersByIdResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetUsersByIdResponse' })

export type GetUsersByIdResponse = typeof GetUsersByIdResponseSchema.infer

export const GetUsersByIdsResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetUsersByIdsResponse' })

export type GetUsersByIdsResponse = typeof GetUsersByIdsResponseSchema.infer

export const GetUsersByUsernameResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetUsersByUsernameResponse' })

export type GetUsersByUsernameResponse = typeof GetUsersByUsernameResponseSchema.infer

export const GetUsersByUsernamesResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetUsersByUsernamesResponse' })

export type GetUsersByUsernamesResponse = typeof GetUsersByUsernamesResponseSchema.infer

export const GetUsersFollowedListsResponseSchema = type({
  'data?': type(ListSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersFollowedListsResponse' })

export type GetUsersFollowedListsResponse = typeof GetUsersFollowedListsResponseSchema.infer

export const GetUsersFollowersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersFollowersResponse' })

export type GetUsersFollowersResponse = typeof GetUsersFollowersResponseSchema.infer

export const GetUsersFollowingResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersFollowingResponse' })

export type GetUsersFollowingResponse = typeof GetUsersFollowingResponseSchema.infer

export const GetUsersLikedPostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersLikedPostsResponse' })

export type GetUsersLikedPostsResponse = typeof GetUsersLikedPostsResponseSchema.infer

export const GetUsersListMembershipsResponseSchema = type({
  'data?': type(ListSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersListMembershipsResponse' })

export type GetUsersListMembershipsResponse = typeof GetUsersListMembershipsResponseSchema.infer

export const GetUsersMeFollowersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersMeFollowersResponse' })

export type GetUsersMeFollowersResponse = typeof GetUsersMeFollowersResponseSchema.infer

export const GetUsersMeFollowingResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersMeFollowingResponse' })

export type GetUsersMeFollowingResponse = typeof GetUsersMeFollowingResponseSchema.infer

export const GetUsersMeResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'GetUsersMeResponse' })

export type GetUsersMeResponse = typeof GetUsersMeResponseSchema.infer

export const GetUsersMentionsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': type('string').describe('Most recent ID in the data array.'),
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'oldest_id?': type('string').describe('Oldest ID in the data array.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersMentionsResponse' })

export type GetUsersMentionsResponse = typeof GetUsersMentionsResponseSchema.infer

export const GetUsersMutingResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersMutingResponse' })

export type GetUsersMutingResponse = typeof GetUsersMutingResponseSchema.infer

export const GetUsersOwnedListsResponseSchema = type({
  'data?': type(ListSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersOwnedListsResponse' })

export type GetUsersOwnedListsResponse = typeof GetUsersOwnedListsResponseSchema.infer

export const GetUsersPinnedListsResponseSchema = type({
  'data?': type(ListSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersPinnedListsResponse' })

export type GetUsersPinnedListsResponse = typeof GetUsersPinnedListsResponseSchema.infer

export const GetUsersPostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': type('string').describe('Most recent ID in the data array.'),
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'oldest_id?': type('string').describe('Oldest ID in the data array.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersPostsResponse' })

export type GetUsersPostsResponse = typeof GetUsersPostsResponseSchema.infer

export const PublicKeySchema = type({
  'identity_public_key_signature?': 'string',
  'juicebox_config?': type({}),
  'public_key?': 'string',
  'public_key_version?': 'string',
  'signing_public_key?': 'string',
  'user_id?': type('string').describe(
    'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
  ),
}).configure({ ref: 'PublicKey' })

export type PublicKey = typeof PublicKeySchema.infer

export const GetUsersPublicKeyResponseSchema = type({
  'data?': type(PublicKeySchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsersPublicKeyResponse' })

export type GetUsersPublicKeyResponse = typeof GetUsersPublicKeyResponseSchema.infer

export const GetUsersPublicKeysResponseSchema = type({
  'data?': type(PublicKeySchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetUsersPublicKeysResponse' })

export type GetUsersPublicKeysResponse = typeof GetUsersPublicKeysResponseSchema.infer

export const GetUsersRepostsOfMeResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersRepostsOfMeResponse' })

export type GetUsersRepostsOfMeResponse = typeof GetUsersRepostsOfMeResponseSchema.infer

export const GetUsersTimelineResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': type('string').describe('Most recent ID in the data array.'),
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'oldest_id?': type('string').describe('Oldest ID in the data array.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetUsersTimelineResponse' })

export type GetUsersTimelineResponse = typeof GetUsersTimelineResponseSchema.infer

export const WebhookConfigSchema = type({
  'created_at?': 'string',
  'id?': 'string',
  'url?': 'string',
  'valid?': 'boolean',
}).configure({ ref: 'WebhookConfig' })

export type WebhookConfig = typeof WebhookConfigSchema.infer

export const GetWebhooksResponseSchema = type({
  'data?': type(WebhookConfigSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'GetWebhooksResponse' })

export type GetWebhooksResponse = typeof GetWebhooksResponseSchema.infer

export const GetWebhooksStreamLinksResponseDataSchema = type({
  'application_id?': type('string').describe('The application ID'),
  'business_user_id?': type('string').describe('The user ID'),
  'created_at?': type('string').describe('The datetime the webhook was linked to the stream'),
  'fields?': type('string[]').describe('Requested fields to be rendered'),
  'instance_id?': type('string').describe(
    'The stream ID associated with the FilteredStream instance',
  ),
  'webhook_id?': type('string').describe('The unique identifier for the webhook'),
}).configure({ ref: 'GetWebhooksStreamLinksResponseData' })

export type GetWebhooksStreamLinksResponseData =
  typeof GetWebhooksStreamLinksResponseDataSchema.infer

export const GetWebhooksStreamLinksResponseSchema = type({
  'data?': type(GetWebhooksStreamLinksResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GetWebhooksStreamLinksResponse' })

export type GetWebhooksStreamLinksResponse = typeof GetWebhooksStreamLinksResponseSchema.infer

export const GoLiveScheduledBroadcastResponseDataSchema = type({
  'available_for_replay?': type('boolean').describe('Whether replay is enabled.'),
  'broadcast_id?': type('string').describe(
    'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
  ),
  'chat_option?': type('string').describe(
    "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
  ),
  'description?': type('string').describe('Optional description.'),
  'locale?': type('string').describe('Optional locale.'),
  'manual_publish?': type('boolean').describe(
    'When true, coordinator will not auto-publish; call POST .../live when ready.',
  ),
  'recurring_schedule_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'scheduled_broadcast_id?': type('string').describe(
    'Numeric scheduler id. Required in the update request body.',
  ),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start, milliseconds since Unix epoch (decimal string).',
  ),
  'source_id?': type('string').describe(
    'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
  ),
  'state?': type('string').describe(
    'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
  ),
  'telecast_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'thumbnail_media_id?': type('string').describe('Optional pre-live slate media id.'),
  'title?': type('string').describe('Broadcast title / status text.'),
}).configure({ ref: 'GoLiveScheduledBroadcastResponseData' })

export type GoLiveScheduledBroadcastResponseData =
  typeof GoLiveScheduledBroadcastResponseDataSchema.infer

export const GoLiveScheduledBroadcastResponseSchema = type({
  'data?': GoLiveScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'GoLiveScheduledBroadcastResponse' })

export type GoLiveScheduledBroadcastResponse = typeof GoLiveScheduledBroadcastResponseSchema.infer

export const HidePostsReplyRequestSchema = type({
  hidden: type('boolean').describe('Whether the reply should be hidden.'),
  '+': 'reject',
}).configure({ ref: 'HidePostsReplyRequest' })

export type HidePostsReplyRequest = typeof HidePostsReplyRequestSchema.infer

export const HidePostsReplyResponseDataSchema = type({
  'hidden?': type('boolean').describe('Whether the reply is hidden.'),
}).configure({ ref: 'HidePostsReplyResponseData' })

export type HidePostsReplyResponseData = typeof HidePostsReplyResponseDataSchema.infer

export const HidePostsReplyResponseSchema = type({
  'data?': HidePostsReplyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'HidePostsReplyResponse' })

export type HidePostsReplyResponse = typeof HidePostsReplyResponseSchema.infer

export const InitializeChatGroupResponseDataSchema = type({
  conversation_id: type('string').describe('Unique ID for the new group conversation.'),
}).configure({ ref: 'InitializeChatGroupResponseData' })

export type InitializeChatGroupResponseData = typeof InitializeChatGroupResponseDataSchema.infer

export const InitializeChatGroupResponseSchema = type({
  'data?': InitializeChatGroupResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'InitializeChatGroupResponse' })

export type InitializeChatGroupResponse = typeof InitializeChatGroupResponseSchema.infer

export const InitializeMediaUploadRequestSchema = type({
  'additional_owners?': type(type('string').and(/^[0-9]{1,19}$/))
    .array()
    .describe('User ids granted access to the uploaded media.'),
  'media_category?': type(
    "'amplify_video' | 'tweet_gif' | 'tweet_image' | 'tweet_video' | 'dm_gif' | 'dm_image' | 'dm_video' | 'subtitles'",
  ).describe('The media category of the upload.'),
  'media_type?': type(
    "'video/mp4' | 'video/webm' | 'video/mp2t' | 'video/quicktime' | 'text/srt' | 'text/vtt' | 'image/jpeg' | 'image/gif' | 'image/bmp' | 'image/png' | 'image/webp' | 'image/pjpeg' | 'image/tiff' | 'model/gltf-binary' | 'model/vnd.usdz+zip'",
  ).describe('The type of media.'),
  'shared?': type('boolean').describe('Whether this media is shared or not.'),
  'total_bytes?': type('number.integer >= 0 & number.integer <= 17179869184').describe(
    'The total size of the media upload in bytes.',
  ),
  '+': 'reject',
}).configure({ ref: 'InitializeMediaUploadRequest' })

export type InitializeMediaUploadRequest = typeof InitializeMediaUploadRequestSchema.infer

export const InitializeMediaUploadResponseDataSchema = type({
  'expires_after_secs?': type('number.integer').describe(
    'Seconds until the upload session expires.',
  ),
  id: type('string').describe('Unique identifier of the upload session.'),
  'media_key?': type('string').describe('The media key for the uploaded media.'),
}).configure({ ref: 'InitializeMediaUploadResponseData' })

export type InitializeMediaUploadResponseData = typeof InitializeMediaUploadResponseDataSchema.infer

export const InitializeMediaUploadResponseSchema = type({
  'data?': InitializeMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'InitializeMediaUploadResponse' })

export type InitializeMediaUploadResponse = typeof InitializeMediaUploadResponseSchema.infer

export const JoinCallMediaAudioSchema = type({
  'encoding?': type("'pcm16'").describe(
    'Audio encoding on the media WebSocket (PCM16 little-endian mono).',
  ),
  'sample_rate?': type('number.integer').describe('8000, 16000, 24000 (default) or 48000.'),
  '+': 'reject',
}).configure({ ref: 'JoinCallMediaAudio' })

export type JoinCallMediaAudio = typeof JoinCallMediaAudioSchema.infer

export const JoinCallMediaSchema = type({
  'audio?': JoinCallMediaAudioSchema.describe('The audio format your agent sends and receives.'),
  'type?': type("'websocket'").describe(
    'websocket (default): your agent over the media WebSocket.',
  ),
  '+': 'reject',
}).configure({ ref: 'JoinCallMedia' })

export type JoinCallMedia = typeof JoinCallMediaSchema.infer

export const JoinCallRequestSchema = type({
  'media?': JoinCallMediaSchema.describe('The media session to start.'),
  '+': 'reject',
}).configure({ ref: 'JoinCallRequest' })

export type JoinCallRequest = typeof JoinCallRequestSchema.infer

export const JoinCallResponseDataCallSchema = type({
  'conversation_id?': type('string').describe('XChat conversation the call belongs to, if any.'),
  'created_at?': type('string').describe('Creation time (RFC 3339).'),
  'host_id?': type('string').describe("X user id of the call's host."),
  id: type('string').describe('Unique identifier of the call; also its join secret.'),
  'join_policy?': type('string').describe(
    "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
  ),
  'join_url?': type('string').describe('Link people open to join the call on X.'),
  'participant_count?': type('number.integer').describe('People in the call right now.'),
  'title?': type('string').describe('Title of the call.'),
  'viewer_may_join?': type('boolean').describe(
    'Whether the authenticated user may join without asking the host.',
  ),
  '+': 'reject',
}).configure({ ref: 'JoinCallResponseDataCall' })

export type JoinCallResponseDataCall = typeof JoinCallResponseDataCallSchema.infer

export const JoinCallResponseDataSchema = type({
  'admission?': type('string').describe(
    'immediate, or requires_approval when the host must admit the session.',
  ),
  'call?': JoinCallResponseDataCallSchema.describe('The call.'),
  'expires_at?': type('string').describe('When media_token expires (RFC 3339).'),
  'media_token?': type('string').describe('Bearer token for media_url; single use, short-lived.'),
  'media_type?': type('string').describe('websocket.'),
  'media_url?': type('string').describe('Where to open the media WebSocket.'),
  session_id: type('string').describe('Media session id.'),
  '+': 'reject',
}).configure({ ref: 'JoinCallResponseData' })

export type JoinCallResponseData = typeof JoinCallResponseDataSchema.infer

export const JoinCallResponseSchema = type({
  'data?': JoinCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'JoinCallResponse' })

export type JoinCallResponse = typeof JoinCallResponseSchema.infer

export const LeaveCallResponseDataSchema = type({
  'left?': type('boolean').describe('Whether the user left the call.'),
  '+': 'reject',
}).configure({ ref: 'LeaveCallResponseData' })

export type LeaveCallResponseData = typeof LeaveCallResponseDataSchema.infer

export const LeaveCallResponseSchema = type({
  'data?': LeaveCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'LeaveCallResponse' })

export type LeaveCallResponse = typeof LeaveCallResponseSchema.infer

export const UnlikeComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  favorite: type({ id: PostIdSchema, user_id: UserIdSchema }),
}).configure({ ref: 'UnlikeComplianceSchema' })

export type UnlikeComplianceSchema = typeof UnlikeComplianceSchemaSchema.infer

export const LikeComplianceSchemaSchema = type({ delete: UnlikeComplianceSchemaSchema }).configure({
  ref: 'LikeComplianceSchema',
})

export type LikeComplianceSchema = typeof LikeComplianceSchemaSchema.infer

export const LikePostRequestSchema = type({
  tweet_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'LikePostRequest' })

export type LikePostRequest = typeof LikePostRequestSchema.infer

export const LikePostResponseDataSchema = type({
  liked: type('boolean').describe('Whether the User likes the Post.'),
}).configure({ ref: 'LikePostResponseData' })

export type LikePostResponseData = typeof LikePostResponseDataSchema.infer

export const LikePostResponseSchema = type({
  'data?': LikePostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'LikePostResponse' })

export type LikePostResponse = typeof LikePostResponseSchema.infer

export const ListBroadcastsResponseSchema = type({
  'data?': type(BroadcastSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'ListBroadcastsResponse' })

export type ListBroadcastsResponse = typeof ListBroadcastsResponseSchema.infer

export const ListIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a List')
  .configure({ ref: 'ListId' })

export type ListId = typeof ListIdSchema.infer

export const ListLiveCategoriesResponseDataSchema = type({
  id: type('string').describe(
    'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
  ),
  name: type('string').describe('Display name, e.g. `Gaming`. Can change.'),
}).configure({ ref: 'ListLiveCategoriesResponseData' })

export type ListLiveCategoriesResponseData = typeof ListLiveCategoriesResponseDataSchema.infer

export const ListLiveCategoriesResponseSchema = type({
  'data?': type(ListLiveCategoriesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'ListLiveCategoriesResponse' })

export type ListLiveCategoriesResponse = typeof ListLiveCategoriesResponseSchema.infer

export const ListScheduledBroadcastsResponseDataSchema = type({
  'available_for_replay?': type('boolean').describe('Whether replay is enabled.'),
  'broadcast_id?': type('string').describe(
    'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
  ),
  'chat_option?': type('string').describe(
    "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
  ),
  'description?': type('string').describe('Optional description.'),
  'locale?': type('string').describe('Optional locale.'),
  'manual_publish?': type('boolean').describe(
    'When true, coordinator will not auto-publish; call POST .../live when ready.',
  ),
  'recurring_schedule_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'scheduled_broadcast_id?': type('string').describe(
    'Numeric scheduler id. Required in the update request body.',
  ),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start, milliseconds since Unix epoch (decimal string).',
  ),
  'source_id?': type('string').describe(
    'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
  ),
  'state?': type('string').describe(
    'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
  ),
  'telecast_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'thumbnail_media_id?': type('string').describe('Optional pre-live slate media id.'),
  'title?': type('string').describe('Broadcast title / status text.'),
}).configure({ ref: 'ListScheduledBroadcastsResponseData' })

export type ListScheduledBroadcastsResponseData =
  typeof ListScheduledBroadcastsResponseDataSchema.infer

export const ListScheduledBroadcastsResponseSchema = type({
  'data?': type(ListScheduledBroadcastsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ListScheduledBroadcastsResponse' })

export type ListScheduledBroadcastsResponse = typeof ListScheduledBroadcastsResponseSchema.infer

export const ListScheduledCallsResponseSchema = type({
  'data?': type(ScheduledCallSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'ListScheduledCallsResponse' })

export type ListScheduledCallsResponse = typeof ListScheduledCallsResponseSchema.infer

export const ListSourcesResponseDataSchema = type({
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  id: type('string').describe(
    'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  ),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'region?': type('string').describe(
    'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
  ),
  'rtmp_url?': type('string').describe('Ingest URL.'),
  'rtmps_url?': type('string').describe(
    "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
  ),
}).configure({ ref: 'ListSourcesResponseData' })

export type ListSourcesResponseData = typeof ListSourcesResponseDataSchema.infer

export const ListSourcesResponseSchema = type({
  'data?': type(ListSourcesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'ListSourcesResponse' })

export type ListSourcesResponse = typeof ListSourcesResponseSchema.infer

export const ListUserBroadcastsResponseDataBroadcastsSchema = type({
  'available_for_replay?': type('boolean').describe('Whether a replay is available.'),
  'broadcast_id?': type('string').describe('Broadcast id.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  'end_ms?': type('string').describe('End time, milliseconds since Unix epoch (decimal string).'),
  'height?': type('number.integer').describe('Video height in pixels.'),
  id: type('string').describe('Broadcast id; equal to `broadcast_id`.'),
  'image_url?': type('string').describe('Thumbnail URL.'),
  'image_url_medium?': type('string').describe('Medium thumbnail URL.'),
  'image_url_small?': type('string').describe('Small thumbnail URL.'),
  'is_high_latency?': type('boolean').describe('Whether the broadcast is high latency.'),
  'language?': type('string').describe('Broadcast language.'),
  'media_id?': type('string').describe('Numeric media id from `media_key`.'),
  'media_key?': type('string').describe("Media key of the broadcast's video."),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end time, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start time, milliseconds since Unix epoch (decimal string).',
  ),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  'state?': type('string').describe(
    '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
  ),
  'status?': type('string').describe('Broadcast title.'),
  'total_watched?': type('string').describe('Total viewers (decimal string).'),
  'total_watching?': type('string').describe('Current viewers (decimal string).'),
  'tweet_id?': type('string').describe('Id of the Post announcing the broadcast.'),
  'twitter_user_id?': type('string').describe("Owner's user id."),
  'updated_at_ms?': type('string').describe(
    'Last update time, milliseconds since Unix epoch (decimal string).',
  ),
  'width?': type('number.integer').describe('Video width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'ListUserBroadcastsResponseDataBroadcasts' })

export type ListUserBroadcastsResponseDataBroadcasts =
  typeof ListUserBroadcastsResponseDataBroadcastsSchema.infer

export const ListUserBroadcastsResponseDataNextTokenSchema = type({
  offset: type('string').describe('Pass as `pagination_token` to read the next page.'),
  '+': 'reject',
}).configure({ ref: 'ListUserBroadcastsResponseDataNextToken' })

export type ListUserBroadcastsResponseDataNextToken =
  typeof ListUserBroadcastsResponseDataNextTokenSchema.infer

export const ListUserBroadcastsResponseDataSchema = type({
  broadcasts: type(ListUserBroadcastsResponseDataBroadcastsSchema).array(),
  'next_token?': ListUserBroadcastsResponseDataNextTokenSchema,
}).configure({ ref: 'ListUserBroadcastsResponseData' })

export type ListUserBroadcastsResponseData = typeof ListUserBroadcastsResponseDataSchema.infer

export const ListUserBroadcastsResponseSchema = type({
  'data?': ListUserBroadcastsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ListUserBroadcastsResponse' })

export type ListUserBroadcastsResponse = typeof ListUserBroadcastsResponseSchema.infer

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'ListUserSourcesResponseDataSourcesCreationOrigin' })

export type ListUserSourcesResponseDataSourcesCreationOrigin =
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema.infer

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'ListUserSourcesResponseDataSourcesVideoService' })

export type ListUserSourcesResponseDataSourcesVideoService =
  typeof ListUserSourcesResponseDataSourcesVideoServiceSchema.infer

export const ListUserSourcesResponseDataSourcesSchema = type({
  'creation_origin?': ListUserSourcesResponseDataSourcesCreationOriginSchema.describe(
    'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  ),
  'creation_time?': type('number.integer').describe('Creation time, ms since Unix epoch.'),
  id: type('string').describe('Source id; also the RTMP stream key.'),
  'is360?': type('boolean').describe('Whether the source streams 360° video.'),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'owner_id?': type('number.integer').describe(
    "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
  ),
  'rtmp_region?': type('string').describe(
    'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
  ),
  'rtmp_stream_key?': type('string').describe('Stream key; equal to `id`.'),
  'rtmp_url?': type('string').describe('RTMP ingest URL.'),
  'rtmps_url?': type('string').describe('RTMPS ingest URL (port 443).'),
  'video_service?': ListUserSourcesResponseDataSourcesVideoServiceSchema.describe(
    'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  ),
  '+': 'reject',
}).configure({ ref: 'ListUserSourcesResponseDataSources' })

export type ListUserSourcesResponseDataSources =
  typeof ListUserSourcesResponseDataSourcesSchema.infer

export const ListUserSourcesResponseDataSchema = type({
  sources: type(ListUserSourcesResponseDataSourcesSchema).array(),
}).configure({ ref: 'ListUserSourcesResponseData' })

export type ListUserSourcesResponseData = typeof ListUserSourcesResponseDataSchema.infer

export const ListUserSourcesResponseSchema = type({
  'data?': ListUserSourcesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ListUserSourcesResponse' })

export type ListUserSourcesResponse = typeof ListUserSourcesResponseSchema.infer

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'MarkChatConversationReadActionSignaturesMessageEventSignature' })

export type MarkChatConversationReadActionSignaturesMessageEventSignature =
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureSchema.infer

export const MarkChatConversationReadActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    MarkChatConversationReadActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'MarkChatConversationReadActionSignatures' })

export type MarkChatConversationReadActionSignatures =
  typeof MarkChatConversationReadActionSignaturesSchema.infer

export const MarkChatConversationReadRequestSchema = type({
  'action_signatures?': type(MarkChatConversationReadActionSignaturesSchema)
    .array()
    .describe(
      'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
    ),
}).configure({ ref: 'MarkChatConversationReadRequest' })

export type MarkChatConversationReadRequest = typeof MarkChatConversationReadRequestSchema.infer

export const MarkChatConversationReadResponseDataSchema = type({
  success: type('boolean').describe('Whether the conversation was marked read.'),
}).configure({ ref: 'MarkChatConversationReadResponseData' })

export type MarkChatConversationReadResponseData =
  typeof MarkChatConversationReadResponseDataSchema.infer

export const MarkChatConversationReadResponseSchema = type({
  'data?': MarkChatConversationReadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MarkChatConversationReadResponse' })

export type MarkChatConversationReadResponse = typeof MarkChatConversationReadResponseSchema.infer

export const MarkChatConversationUnreadResponseDataSchema = type({
  success: type('boolean').describe('Whether the conversation was marked unread.'),
}).configure({ ref: 'MarkChatConversationUnreadResponseData' })

export type MarkChatConversationUnreadResponseData =
  typeof MarkChatConversationUnreadResponseDataSchema.infer

export const MarkChatConversationUnreadResponseSchema = type({
  'data?': MarkChatConversationUnreadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MarkChatConversationUnreadResponse' })

export type MarkChatConversationUnreadResponse =
  typeof MarkChatConversationUnreadResponseSchema.infer

export const MediaIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Media')
  .configure({ ref: 'MediaId' })

export type MediaId = typeof MediaIdSchema.infer

export const MediaUploadRequestSchema = type({
  'additional_owners?': type('string').describe(
    'Comma-separated list of user IDs who can use this media.',
  ),
  media: type('File | string').describe(
    'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
  ),
  media_category: type(
    "'tweet_image' | 'tweet_video' | 'tweet_gif' | 'dm_image' | 'dm_video' | 'dm_gif' | 'subtitles'",
  ).describe('The category of the media being uploaded.'),
  '+': 'reject',
}).configure({ ref: 'MediaUploadRequest' })

export type MediaUploadRequest = typeof MediaUploadRequestSchema.infer

export const MediaUploadResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'MediaUploadResponseDataImage' })

export type MediaUploadResponseDataImage = typeof MediaUploadResponseDataImageSchema.infer

export const MediaUploadResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
}).configure({ ref: 'MediaUploadResponseDataProcessingInfo' })

export type MediaUploadResponseDataProcessingInfo =
  typeof MediaUploadResponseDataProcessingInfoSchema.infer

export const MediaUploadResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
}).configure({ ref: 'MediaUploadResponseDataVideo' })

export type MediaUploadResponseDataVideo = typeof MediaUploadResponseDataVideoSchema.infer

export const MediaUploadResponseDataSchema = type({
  'expires_after_secs?': type('number.integer').describe(
    'Seconds until the upload session expires.',
  ),
  id: type('string').describe('Unique identifier of the media.'),
  'image?': MediaUploadResponseDataImageSchema,
  'media_key?': type('string').describe('The media key for the uploaded media.'),
  'processing_info?': MediaUploadResponseDataProcessingInfoSchema,
  'size?': type('number.integer').describe('Total size of the media in bytes.'),
  'video?': MediaUploadResponseDataVideoSchema,
}).configure({ ref: 'MediaUploadResponseData' })

export type MediaUploadResponseData = typeof MediaUploadResponseDataSchema.infer

export const MediaUploadResponseSchema = type({
  'data?': MediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MediaUploadResponse' })

export type MediaUploadResponse = typeof MediaUploadResponseSchema.infer

export const MuteBroadcastChatUserRequestSchema = type({
  'end_at_ms?': type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe(
      'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
    ),
  'message_id?': type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('A chat message to remove while muting the user.'),
  user_id: type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('The user to mute.'),
  '+': 'reject',
}).configure({ ref: 'MuteBroadcastChatUserRequest' })

export type MuteBroadcastChatUserRequest = typeof MuteBroadcastChatUserRequestSchema.infer

export const MuteBroadcastChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
}).configure({ ref: 'MuteBroadcastChatUserResponseData' })

export type MuteBroadcastChatUserResponseData = typeof MuteBroadcastChatUserResponseDataSchema.infer

export const MuteBroadcastChatUserResponseSchema = type({
  'data?': MuteBroadcastChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MuteBroadcastChatUserResponse' })

export type MuteBroadcastChatUserResponse = typeof MuteBroadcastChatUserResponseSchema.infer

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'MuteChatConversationActionSignaturesMessageEventSignature' })

export type MuteChatConversationActionSignaturesMessageEventSignature =
  typeof MuteChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const MuteChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: MuteChatConversationActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'MuteChatConversationActionSignatures' })

export type MuteChatConversationActionSignatures =
  typeof MuteChatConversationActionSignaturesSchema.infer

export const MuteChatConversationRequestSchema = type({
  'action_signatures?': type(MuteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'MuteChatConversationRequest' })

export type MuteChatConversationRequest = typeof MuteChatConversationRequestSchema.infer

export const MuteChatConversationResponseDataSchema = type({
  muted: type('boolean').describe('Whether the conversation is muted for the authenticated user.'),
}).configure({ ref: 'MuteChatConversationResponseData' })

export type MuteChatConversationResponseData = typeof MuteChatConversationResponseDataSchema.infer

export const MuteChatConversationResponseSchema = type({
  'data?': MuteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MuteChatConversationResponse' })

export type MuteChatConversationResponse = typeof MuteChatConversationResponseSchema.infer

export const MuteChatUserRequestSchema = type({
  'broadcast_id?': type('string')
    .and(/^[a-zA-Z0-9]{1,24}$/)
    .describe("A broadcast whose host's chats the user is muted in. Required with `message_id`."),
  'end_at_ms?': type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe(
      'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
    ),
  'message_id?': type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('A chat message in `broadcast_id` to remove while muting the user.'),
  user_id: type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('The user to mute.'),
  '+': 'reject',
}).configure({ ref: 'MuteChatUserRequest' })

export type MuteChatUserRequest = typeof MuteChatUserRequestSchema.infer

export const MuteChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
}).configure({ ref: 'MuteChatUserResponseData' })

export type MuteChatUserResponseData = typeof MuteChatUserResponseDataSchema.infer

export const MuteChatUserResponseSchema = type({
  'data?': MuteChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MuteChatUserResponse' })

export type MuteChatUserResponse = typeof MuteChatUserResponseSchema.infer

export const MuteUserRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'MuteUserRequest' })

export type MuteUserRequest = typeof MuteUserRequestSchema.infer

export const MuteUserResponseDataSchema = type({
  muting: type('boolean').describe('Whether the source User is muting the target User.'),
}).configure({ ref: 'MuteUserResponseData' })

export type MuteUserResponseData = typeof MuteUserResponseDataSchema.infer

export const MuteUserResponseSchema = type({
  'data?': MuteUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'MuteUserResponse' })

export type MuteUserResponse = typeof MuteUserResponseSchema.infer

export const NoteInfoSchema = type({
  'classification?': type('string | null').describe(
    'How the noted Post was classified (snake_case).',
  ),
  'misleading_tags?': type('string[] | null').describe(
    'Reasons the noted Post may be misleading (snake_case).',
  ),
  'post_id?': type('string | null').describe('Unique identifier of the Post this note is about.'),
  'rating_status?': type('string | null').describe('Current rating status of the note.'),
  'text?': type('string | null').describe('The text of the Community Note.'),
  'trustworthy_sources?': type('boolean | null').describe(
    'Whether the note cites trustworthy sources.',
  ),
})
  .describe("Details about the Community Note's content, classification and source.")
  .configure({ ref: 'NoteInfo' })

export type NoteInfo = typeof NoteInfoSchema.infer

export const NoteScoringStatusSchema = type({
  'has_access?': type('boolean | null').describe(
    'Whether the caller has access to the scoring details.',
  ),
  'rating_counts_per_model?': type(
    type(
      type({
        'model_name?': type('string | null').describe('Name of the scoring model.'),
        'value?': type(
          type({
            'negative_factor_bucket_counts?': type(
              type({
                'helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'not_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'not_helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'somewhat_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
              }),
            )
              .or('null')
              .describe('Helpfulness counts for one rating factor bucket.'),
            'neutral_factor_bucket_counts?': type(
              type({
                'helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'not_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'not_helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'somewhat_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
              }),
            )
              .or('null')
              .describe('Helpfulness counts for one rating factor bucket.'),
            'positive_factor_bucket_counts?': type(
              type({
                'helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'not_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
                'not_helpful_tag_counts?': type(
                  type(
                    type({
                      'tag_count?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'tag_name?': 'string | null',
                    }).describe('A tag and its count.'),
                  ).array(),
                ).or('null'),
                'somewhat_helpful_count?': type(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).or('null'),
              }),
            )
              .or('null')
              .describe('Helpfulness counts for one rating factor bucket.'),
          }),
        )
          .or('null')
          .describe('Per-factor bucket counts for a scoring model.'),
      }).describe('Rating counts for one scoring model.'),
    ).array(),
  )
    .or('null')
    .describe('Rating counts broken down per scoring model.'),
})
  .describe('Per-model scoring breakdown for the Community Note.')
  .configure({ ref: 'NoteScoringStatus' })

export type NoteScoringStatus = typeof NoteScoringStatusSchema.infer

export const NoteTestResultSchema = type({
  'evaluation_outcome?': type(
    type(
      type({
        evaluator_score_bucket: type('string').describe('The score bucket the evaluator assigned.'),
        evaluator_type: type('string').describe(
          'The type of evaluator that produced this outcome.',
        ),
      }).describe("A single evaluator's outcome for a Community Note."),
    ).array(),
  )
    .or('null')
    .describe('Per-evaluator outcomes for the note.'),
})
  .describe('AI evaluation results for the Community Note (returned in test mode).')
  .configure({ ref: 'NoteTestResult' })

export type NoteTestResult = typeof NoteTestResultSchema.infer

export const NoteSchema = type({
  'id?': 'string',
  'info?': NoteInfoSchema,
  'scoring_status?': NoteScoringStatusSchema,
  'status?': 'string',
  'test_result?': NoteTestResultSchema,
}).configure({ ref: 'Note' })

export type Note = typeof NoteSchema.infer

export const NoteIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Note')
  .configure({ ref: 'NoteId' })

export type NoteId = typeof NoteIdSchema.infer

export const PinListRequestSchema = type({
  list_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'PinListRequest' })

export type PinListRequest = typeof PinListRequestSchema.infer

export const PinListResponseDataSchema = type({
  pinned: type('boolean').describe(
    'Indicates whether the List is pinned by the authenticated user.',
  ),
}).configure({ ref: 'PinListResponseData' })

export type PinListResponseData = typeof PinListResponseDataSchema.infer

export const PinListResponseSchema = type({
  'data?': PinListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'PinListResponse' })

export type PinListResponse = typeof PinListResponseSchema.infer

export const PostComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': PostIdSchema,
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
}).configure({ ref: 'PostComplianceSchema' })

export type PostComplianceSchema = typeof PostComplianceSchemaSchema.infer

export const PostDeleteComplianceSchemaSchema = type({
  delete: PostComplianceSchemaSchema,
}).configure({ ref: 'PostDeleteComplianceSchema' })

export type PostDeleteComplianceSchema = typeof PostDeleteComplianceSchemaSchema.infer

export const PostTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': PostIdSchema,
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
}).configure({ ref: 'PostTakedownComplianceSchema' })

export type PostTakedownComplianceSchema = typeof PostTakedownComplianceSchemaSchema.infer

export const PostWithheldComplianceSchemaSchema = type({
  withheld: PostTakedownComplianceSchemaSchema,
}).configure({ ref: 'PostWithheldComplianceSchema' })

export type PostWithheldComplianceSchema = typeof PostWithheldComplianceSchemaSchema.infer

export const PostDropComplianceSchemaSchema = type({ drop: PostComplianceSchemaSchema }).configure({
  ref: 'PostDropComplianceSchema',
})

export type PostDropComplianceSchema = typeof PostDropComplianceSchemaSchema.infer

export const PostUndropComplianceSchemaSchema = type({
  undrop: PostComplianceSchemaSchema,
}).configure({ ref: 'PostUndropComplianceSchema' })

export type PostUndropComplianceSchema = typeof PostUndropComplianceSchemaSchema.infer

export const PostEditComplianceObjectSchemaSchema = type({
  edit_tweet_ids: type(type(PostIdSchema).array()).and(type('unknown[] >= 1')),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  initial_tweet_id: PostIdSchema,
  tweet: type({ id: PostIdSchema }),
}).configure({ ref: 'PostEditComplianceObjectSchema' })

export type PostEditComplianceObjectSchema = typeof PostEditComplianceObjectSchemaSchema.infer

export const PostEditComplianceSchemaSchema = type({
  tweet_edit: PostEditComplianceObjectSchemaSchema,
}).configure({ ref: 'PostEditComplianceSchema' })

export type PostEditComplianceSchema = typeof PostEditComplianceSchemaSchema.infer

export const PostComplianceDataSchema = type(
  type(
    type(type(PostDeleteComplianceSchemaSchema).or(PostWithheldComplianceSchemaSchema)).or(
      PostDropComplianceSchemaSchema,
    ),
  ).or(PostUndropComplianceSchemaSchema),
)
  .or(PostEditComplianceSchemaSchema)
  .describe('Tweet compliance data.')
  .configure({ ref: 'PostComplianceData' })

export type PostComplianceData = typeof PostComplianceDataSchema.infer

export const PostNoticeSchema = type({
  application: type('string').describe(
    'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  ),
  'details?': type('string').describe('Information shown on the Tweet label'),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  event_type: type('string').describe('The type of label on the Tweet'),
  'extended_details_url?': type('string').describe(
    'Link to more information about this kind of label',
  ),
  'label_title?': type('string').describe('Title/header of the Tweet label'),
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
}).configure({ ref: 'PostNotice' })

export type PostNotice = typeof PostNoticeSchema.infer

export const PostNoticeSchemaSchema = type({ public_tweet_notice: PostNoticeSchema }).configure({
  ref: 'PostNoticeSchema',
})

export type PostNoticeSchema = typeof PostNoticeSchemaSchema.infer

export const PostUnviewableSchema = type({
  application: type('string').describe(
    'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  ),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
}).configure({ ref: 'PostUnviewable' })

export type PostUnviewable = typeof PostUnviewableSchema.infer

export const PostUnviewableSchemaSchema = type({
  public_tweet_unviewable: PostUnviewableSchema,
}).configure({ ref: 'PostUnviewableSchema' })

export type PostUnviewableSchema = typeof PostUnviewableSchemaSchema.infer

export const PostLabelDataSchema = type(PostNoticeSchemaSchema)
  .or(PostUnviewableSchemaSchema)
  .describe('Tweet label data.')
  .configure({ ref: 'PostLabelData' })

export type PostLabelData = typeof PostLabelDataSchema.infer

export const PublicKeyIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a PublicKey')
  .configure({ ref: 'PublicKeyId' })

export type PublicKeyId = typeof PublicKeyIdSchema.infer

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignature' })

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignature =
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.infer

export const RejectChatGroupAdminRequestActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'RejectChatGroupAdminRequestActionSignatures' })

export type RejectChatGroupAdminRequestActionSignatures =
  typeof RejectChatGroupAdminRequestActionSignaturesSchema.infer

export const RejectChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(RejectChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'RejectChatGroupAdminRequestRequest' })

export type RejectChatGroupAdminRequestRequest =
  typeof RejectChatGroupAdminRequestRequestSchema.infer

export const RejectChatGroupAdminRequestResponseDataSchema = type({
  rejected: type('boolean').describe('Whether the admin request was rejected.'),
}).configure({ ref: 'RejectChatGroupAdminRequestResponseData' })

export type RejectChatGroupAdminRequestResponseData =
  typeof RejectChatGroupAdminRequestResponseDataSchema.infer

export const RejectChatGroupAdminRequestResponseSchema = type({
  'data?': RejectChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RejectChatGroupAdminRequestResponse' })

export type RejectChatGroupAdminRequestResponse =
  typeof RejectChatGroupAdminRequestResponseSchema.infer

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature' })

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature =
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema.infer

export const RejectChatGroupJoinRequestsActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'RejectChatGroupJoinRequestsActionSignatures' })

export type RejectChatGroupJoinRequestsActionSignatures =
  typeof RejectChatGroupJoinRequestsActionSignaturesSchema.infer

export const RejectChatGroupJoinRequestsRequestSchema = type({
  'action_signatures?': type(RejectChatGroupJoinRequestsActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] >= 1'))
    .describe('List of user IDs whose join requests to reject.'),
  '+': 'reject',
}).configure({ ref: 'RejectChatGroupJoinRequestsRequest' })

export type RejectChatGroupJoinRequestsRequest =
  typeof RejectChatGroupJoinRequestsRequestSchema.infer

export const RejectChatGroupJoinRequestsResponseDataSchema = type({
  rejected: type('boolean').describe('Whether the join requests were rejected.'),
}).configure({ ref: 'RejectChatGroupJoinRequestsResponseData' })

export type RejectChatGroupJoinRequestsResponseData =
  typeof RejectChatGroupJoinRequestsResponseDataSchema.infer

export const RejectChatGroupJoinRequestsResponseSchema = type({
  'data?': RejectChatGroupJoinRequestsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RejectChatGroupJoinRequestsResponse' })

export type RejectChatGroupJoinRequestsResponse =
  typeof RejectChatGroupJoinRequestsResponseSchema.infer

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignature' })

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignature =
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema.infer

export const RemoveChatGroupAdminsActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'RemoveChatGroupAdminsActionSignatures' })

export type RemoveChatGroupAdminsActionSignatures =
  typeof RemoveChatGroupAdminsActionSignaturesSchema.infer

export const RemoveChatGroupAdminsRequestSchema = type({
  'action_signatures?': type(RemoveChatGroupAdminsActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] >= 1'))
    .describe('List of admin user IDs to revoke admin rights from.'),
  '+': 'reject',
}).configure({ ref: 'RemoveChatGroupAdminsRequest' })

export type RemoveChatGroupAdminsRequest = typeof RemoveChatGroupAdminsRequestSchema.infer

export const RemoveChatGroupAdminsResponseDataSchema = type({
  removed: type('boolean').describe('Whether the admins were removed.'),
}).configure({ ref: 'RemoveChatGroupAdminsResponseData' })

export type RemoveChatGroupAdminsResponseData = typeof RemoveChatGroupAdminsResponseDataSchema.infer

export const RemoveChatGroupAdminsResponseSchema = type({
  'data?': RemoveChatGroupAdminsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RemoveChatGroupAdminsResponse' })

export type RemoveChatGroupAdminsResponse = typeof RemoveChatGroupAdminsResponseSchema.infer

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignature' })

export type RemoveChatGroupMembersActionSignaturesMessageEventSignature =
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema.infer

export const RemoveChatGroupMembersActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'RemoveChatGroupMembersActionSignatures' })

export type RemoveChatGroupMembersActionSignatures =
  typeof RemoveChatGroupMembersActionSignaturesSchema.infer

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema = type({
  encrypted_conversation_key: type('string').describe(
    "Conversation key encrypted with this participant's public key.",
  ),
  public_key_version: type('string').describe(
    "Version of the participant's public key used for encryption.",
  ),
  user_id: type('string').describe('Participant user ID.'),
}).configure({ ref: 'RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys' })

export type RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys =
  typeof RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema.infer

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = type({
  'base64_encoded_encrypted_edit_message_key?': type('string').describe(
    "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
  ),
  'base64_encoded_encrypted_message_key?': type('string').describe(
    'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
  ),
  'base64_encoded_encrypted_pmk?': type('string').describe(
    'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
  ),
  message_sequence_id: type('string').describe('Sequence ID of the message the key belongs to.'),
  'pme_sequence_id?': type('string').describe("Sequence ID of the key's origin event."),
}).configure({ ref: 'RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle' })

export type RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle =
  typeof RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema.infer

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = type({
  'base64_encoded_key_rotation?': type('string').describe('Base64-encoded key rotation payload.'),
  'conversation_key_version?': type('string').describe(
    'Version of the new rotated conversation key.',
  ),
  'conversation_participant_keys?': type(
    RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema,
  )
    .array()
    .describe('Encrypted conversation keys for each participant.'),
  'encrypted_avatar?': type('string').describe(
    'Re-encrypted group avatar with new conversation key.',
  ),
  'encrypted_description?': type('string').describe(
    'Re-encrypted group description with new conversation key.',
  ),
  'encrypted_title?': type('string').describe(
    'Re-encrypted group title with new conversation key.',
  ),
  'rotated_pmk_bundle?': type(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema)
    .array()
    .describe('Pin keys re-wrapped with the rotated conversation key.'),
}).configure({ ref: 'RemoveChatGroupMembersGroupKeyRotationData' })

export type RemoveChatGroupMembersGroupKeyRotationData =
  typeof RemoveChatGroupMembersGroupKeyRotationDataSchema.infer

export const RemoveChatGroupMembersRequestSchema = type({
  'action_signatures?': type(RemoveChatGroupMembersActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'group_key_rotation_data?': RemoveChatGroupMembersGroupKeyRotationDataSchema.describe(
    'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
  ),
  user_ids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of user IDs to remove from the group conversation.'),
}).configure({ ref: 'RemoveChatGroupMembersRequest' })

export type RemoveChatGroupMembersRequest = typeof RemoveChatGroupMembersRequestSchema.infer

export const RemoveChatGroupMembersResponseDataSchema = type({
  removed: type('boolean').describe('Whether the members were removed.'),
}).configure({ ref: 'RemoveChatGroupMembersResponseData' })

export type RemoveChatGroupMembersResponseData =
  typeof RemoveChatGroupMembersResponseDataSchema.infer

export const RemoveChatGroupMembersResponseSchema = type({
  'data?': RemoveChatGroupMembersResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RemoveChatGroupMembersResponse' })

export type RemoveChatGroupMembersResponse = typeof RemoveChatGroupMembersResponseSchema.infer

export const RemoveChatModeratorResponseDataSchema = type({
  moderator_user_ids: type('string[]').describe(
    'The user IDs currently appointed as chat moderators.',
  ),
}).configure({ ref: 'RemoveChatModeratorResponseData' })

export type RemoveChatModeratorResponseData = typeof RemoveChatModeratorResponseDataSchema.infer

export const RemoveChatModeratorResponseSchema = type({
  'data?': RemoveChatModeratorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RemoveChatModeratorResponse' })

export type RemoveChatModeratorResponse = typeof RemoveChatModeratorResponseSchema.infer

export const RemoveListsMemberByUserIdResponseDataSchema = type({
  is_member: type('boolean').describe('Indicates whether the user is a member of the List.'),
}).configure({ ref: 'RemoveListsMemberByUserIdResponseData' })

export type RemoveListsMemberByUserIdResponseData =
  typeof RemoveListsMemberByUserIdResponseDataSchema.infer

export const RemoveListsMemberByUserIdResponseSchema = type({
  'data?': RemoveListsMemberByUserIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RemoveListsMemberByUserIdResponse' })

export type RemoveListsMemberByUserIdResponse = typeof RemoveListsMemberByUserIdResponseSchema.infer

export const RemoveMediaFromLibraryRequestSchema = type({}).configure({
  ref: 'RemoveMediaFromLibraryRequest',
})

export type RemoveMediaFromLibraryRequest = typeof RemoveMediaFromLibraryRequestSchema.infer

export const RemoveMediaFromLibraryResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the library item was removed.'),
}).configure({ ref: 'RemoveMediaFromLibraryResponseData' })

export type RemoveMediaFromLibraryResponseData =
  typeof RemoveMediaFromLibraryResponseDataSchema.infer

export const RemoveMediaFromLibraryResponseSchema = type({
  'data?': RemoveMediaFromLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RemoveMediaFromLibraryResponse' })

export type RemoveMediaFromLibraryResponse = typeof RemoveMediaFromLibraryResponseSchema.infer

export const RepostPostRequestSchema = type({
  tweet_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'RepostPostRequest' })

export type RepostPostRequest = typeof RepostPostRequestSchema.infer

export const RepostPostResponseDataSchema = type({
  rest_id: type('string').describe('The ID of the reposted Post.'),
  retweeted: type('boolean').describe('Indicates whether the user reposted the Post.'),
}).configure({ ref: 'RepostPostResponseData' })

export type RepostPostResponseData = typeof RepostPostResponseDataSchema.infer

export const RepostPostResponseSchema = type({
  'data?': RepostPostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RepostPostResponse' })

export type RepostPostResponse = typeof RepostPostResponseSchema.infer

export const RespondToScheduledCallRequestSchema = type({
  'occurrence_start_time?': type('string')
    .and(
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
    )
    .describe(
      'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
    ),
  response: type("'accepted' | 'declined' | 'tentative'").describe('The answer to the invitation.'),
  'scope?': type("'all' | 'this' | 'this_and_following'").describe(
    'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
  ),
  '+': 'reject',
}).configure({ ref: 'RespondToScheduledCallRequest' })

export type RespondToScheduledCallRequest = typeof RespondToScheduledCallRequestSchema.infer

export const RespondToScheduledCallResponseDataSchema = type({
  'response?': type('string').describe('The answer now on the invitation.'),
  '+': 'reject',
}).configure({ ref: 'RespondToScheduledCallResponseData' })

export type RespondToScheduledCallResponseData =
  typeof RespondToScheduledCallResponseDataSchema.infer

export const RespondToScheduledCallResponseSchema = type({
  'data?': RespondToScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RespondToScheduledCallResponse' })

export type RespondToScheduledCallResponse = typeof RespondToScheduledCallResponseSchema.infer

export const RevokeBotTokenResponseDataSchema = type({
  revoked: type('boolean').describe("Whether the bot's token was revoked."),
}).configure({ ref: 'RevokeBotTokenResponseData' })

export type RevokeBotTokenResponseData = typeof RevokeBotTokenResponseDataSchema.infer

export const RevokeBotTokenResponseSchema = type({
  'data?': RevokeBotTokenResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RevokeBotTokenResponse' })

export type RevokeBotTokenResponse = typeof RevokeBotTokenResponseSchema.infer

export const RotateBotTokenRequestSchema = type({
  'scopes?': type('string[]').describe(
    'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
  ),
  '+': 'reject',
}).configure({ ref: 'RotateBotTokenRequest' })

export type RotateBotTokenRequest = typeof RotateBotTokenRequestSchema.infer

export const RotateBotTokenResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe("Unique identifier of the bot's User account."),
  'name?': type('string').describe("The bot's display name. May be absent for an org-only bot."),
  'scopes?': type('string[]').describe('Scopes granted to the new bearer token.'),
  token: type('string').describe(
    "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
  ),
  'token_expires_at_ms?': type('number.integer').describe(
    'Expiry of the new bearer token, in epoch milliseconds.',
  ),
  'username?': type('string').describe(
    "The bot's X handle (screen name). May be absent for an org-only bot.",
  ),
}).configure({ ref: 'RotateBotTokenResponseData' })

export type RotateBotTokenResponseData = typeof RotateBotTokenResponseDataSchema.infer

export const RotateBotTokenResponseSchema = type({
  'data?': RotateBotTokenResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'RotateBotTokenResponse' })

export type RotateBotTokenResponse = typeof RotateBotTokenResponseSchema.infer

export const RuleIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of this rule.')
  .configure({ ref: 'RuleId' })

export type RuleId = typeof RuleIdSchema.infer

export const RuleTagSchema = type('string')
  .describe('A tag meant for the labeling of user provided rules.')
  .configure({ ref: 'RuleTag' })

export type RuleTag = typeof RuleTagSchema.infer

export const RulesCountAllProjectClientAppsSchema = type(
  type({
    'client_app_id?': type('string | null').describe(
      'Unique identifier of the client application.',
    ),
    rule_count: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of rules configured for the client application.'),
  }).describe('A count of filtered-stream rules for a single client application.'),
)
  .array()
  .configure({ ref: 'RulesCountAllProjectClientApps' })

export type RulesCountAllProjectClientApps = typeof RulesCountAllProjectClientAppsSchema.infer

export const RulesCountClientAppRulesCountSchema = type({
  'client_app_id?': type('string | null').describe('Unique identifier of the client application.'),
  rule_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of rules configured for the client application.'),
})
  .describe('A count of filtered-stream rules for a single client application.')
  .configure({ ref: 'RulesCountClientAppRulesCount' })

export type RulesCountClientAppRulesCount = typeof RulesCountClientAppRulesCountSchema.infer

export const RulesCountSchema = type({
  'all_project_client_apps?': RulesCountAllProjectClientAppsSchema,
  'cap_per_client_app?': 'string',
  'cap_per_project?': 'string',
  'client_app_rules_count?': RulesCountClientAppRulesCountSchema,
  'project_rules_count?': 'string',
}).configure({ ref: 'RulesCount' })

export type RulesCount = typeof RulesCountSchema.infer

export const ScheduleCallRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('What the call is about.'),
  'duration_minutes?': type('number.integer >= 1 & number.integer <= 44640').describe(
    'How long the call lasts, in minutes. Defaults to 30; at most 31 days.',
  ),
  'invitee_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
    .and(type('unknown[] <= 25'))
    .describe('X user ids of the people to invite.'),
  'notify_invitees?': type('boolean').describe(
    'Whether invitees get an email about the call. Defaults to true.',
  ),
  'recurrence?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
    ),
  start_time: type('string')
    .and(
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
    )
    .describe('When the call starts (RFC 3339); not in the past.'),
  'time_zone?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('IANA time zone the recurrence follows, such as America/Los_Angeles.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Title invitees see.'),
  '+': 'reject',
}).configure({ ref: 'ScheduleCallRequest' })

export type ScheduleCallRequest = typeof ScheduleCallRequestSchema.infer

export const ScheduleCallResponseDataInviteesSchema = type({
  'id?': type('string').describe('X user id of the invitee.'),
  'response?': type('string').describe('accepted, declined, tentative, or none for no answer yet.'),
  '+': 'reject',
}).configure({ ref: 'ScheduleCallResponseDataInvitees' })

export type ScheduleCallResponseDataInvitees = typeof ScheduleCallResponseDataInviteesSchema.infer

export const ScheduleCallResponseDataSchema = type({
  'calendar?': type('string').describe(
    'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
  ),
  'call_id?': type('string').describe('The X call people join; also its join secret.'),
  'description?': type('string').describe('What the call is about.'),
  'end_time?': type('string').describe('End of this occurrence (RFC 3339).'),
  'id?': type('string').describe(
    'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
  ),
  'invitees?': type(ScheduleCallResponseDataInviteesSchema)
    .array()
    .describe('Everyone invited, except the organizer. Not set for linked calendars.'),
  'join_url?': type('string').describe('Link people open to join the call on X.'),
  'occurrence_start_time?': type('string').describe(
    "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
  ),
  'organizer_id?': type('string').describe("X user id of the call's organizer."),
  'recurrence?': type('string').describe(
    'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
  ),
  'start_time?': type('string').describe('Start of this occurrence (RFC 3339).'),
  'status?': type('string').describe('scheduled, or cancelled for a cancelled occurrence.'),
  'time_zone?': type('string').describe('IANA time zone the recurrence follows.'),
  'title?': type('string').describe('Title of the call.'),
  '+': 'reject',
}).configure({ ref: 'ScheduleCallResponseData' })

export type ScheduleCallResponseData = typeof ScheduleCallResponseDataSchema.infer

export const ScheduleCallResponseSchema = type({
  'data?': ScheduleCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ScheduleCallResponse' })

export type ScheduleCallResponse = typeof ScheduleCallResponseSchema.infer

export const SearchCommunitiesResponseSchema = type({
  'data?': type(CommunitySchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
  }),
}).configure({ ref: 'SearchCommunitiesResponse' })

export type SearchCommunitiesResponse = typeof SearchCommunitiesResponseSchema.infer

export const SearchCommunityNotesWrittenResponseSchema = type({
  'data?': type(NoteSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchCommunityNotesWrittenResponse' })

export type SearchCommunityNotesWrittenResponse =
  typeof SearchCommunityNotesWrittenResponseSchema.infer

export const SearchEligiblePostsResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchEligiblePostsResponse' })

export type SearchEligiblePostsResponse = typeof SearchEligiblePostsResponseSchema.infer

export const SearchNewsResponseSchema = type({
  'data?': type(NewsSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchNewsResponse' })

export type SearchNewsResponse = typeof SearchNewsResponseSchema.infer

export const SearchPostsAllResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': type('string').describe('Most recent ID in the data array.'),
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'oldest_id?': type('string').describe('Oldest ID in the data array.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchPostsAllResponse' })

export type SearchPostsAllResponse = typeof SearchPostsAllResponseSchema.infer

export const SearchPostsRecentResponseSchema = type({
  'data?': type(PostSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': type('string').describe('Most recent ID in the data array.'),
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'oldest_id?': type('string').describe('Oldest ID in the data array.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchPostsRecentResponse' })

export type SearchPostsRecentResponse = typeof SearchPostsRecentResponseSchema.infer

export const SearchSpacesResponseSchema = type({
  'data?': type(SpaceSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
}).configure({ ref: 'SearchSpacesResponse' })

export type SearchSpacesResponse = typeof SearchSpacesResponseSchema.infer

export const SearchUsersResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
    'previous_token?': type('string').describe(
      'Pagination token for the previous page of results.',
    ),
  }),
}).configure({ ref: 'SearchUsersResponse' })

export type SearchUsersResponse = typeof SearchUsersResponseSchema.infer

export const SendBroadcastChatRequestSchema = type({
  'relay_source?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
    ),
  'relay_user?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
    ),
  'reply_to?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Message id to reply to, returned as timestamp when sent.'),
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('The chat message text.'),
  '+': 'reject',
}).configure({ ref: 'SendBroadcastChatRequest' })

export type SendBroadcastChatRequest = typeof SendBroadcastChatRequestSchema.infer

export const SendBroadcastChatResponseDataSchema = type({
  success: type('boolean').describe('Whether the chat message was sent.'),
  timestamp: type('string').describe('Server timestamp of the message, in nanoseconds.'),
}).configure({ ref: 'SendBroadcastChatResponseData' })

export type SendBroadcastChatResponseData = typeof SendBroadcastChatResponseDataSchema.infer

export const SendBroadcastChatResponseSchema = type({
  'data?': SendBroadcastChatResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'SendBroadcastChatResponse' })

export type SendBroadcastChatResponse = typeof SendBroadcastChatResponseSchema.infer

export const SendChatMessageContentMessageSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the message.'),
  '+': 'reject',
}).configure({ ref: 'SendChatMessageContentMessage' })

export type SendChatMessageContentMessage = typeof SendChatMessageContentMessageSchema.infer

export const SendChatMessageContentReactionAddSchema = type({
  emoji: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Emoji of the reaction.'),
  event_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the message event the reaction is on.'),
  '+': 'reject',
}).configure({ ref: 'SendChatMessageContentReactionAdd' })

export type SendChatMessageContentReactionAdd = typeof SendChatMessageContentReactionAddSchema.infer

export const SendChatMessageContentReactionRemoveSchema = type({
  emoji: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Emoji of the reaction.'),
  event_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the message event the reaction is on.'),
  '+': 'reject',
}).configure({ ref: 'SendChatMessageContentReactionRemove' })

export type SendChatMessageContentReactionRemove =
  typeof SendChatMessageContentReactionRemoveSchema.infer

export const SendChatMessageContentSchema = type({
  'message?': SendChatMessageContentMessageSchema.describe('A text message.'),
  'reaction_add?': SendChatMessageContentReactionAddSchema.describe(
    'Adds a reaction to a message.',
  ),
  'reaction_remove?': SendChatMessageContentReactionRemoveSchema.describe(
    'Removes a reaction from a message.',
  ),
  '+': 'reject',
}).configure({ ref: 'SendChatMessageContent' })

export type SendChatMessageContent = typeof SendChatMessageContentSchema.infer

export const SendChatMessageRequestSchema = type('unknown | unknown')
  .describe('At least one of `encoded_message_create_event`, `content` is required.')
  .configure({ ref: 'SendChatMessageRequest' })

export type SendChatMessageRequest = typeof SendChatMessageRequestSchema.infer

export const SendChatMessageResponseDataSchema = type({
  encoded_message_event: type('string').describe(
    'Base64-encoded Thrift message event for the sent message.',
  ),
}).configure({ ref: 'SendChatMessageResponseData' })

export type SendChatMessageResponseData = typeof SendChatMessageResponseDataSchema.infer

export const SendChatMessageResponseSchema = type({
  'data?': SendChatMessageResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'SendChatMessageResponse' })

export type SendChatMessageResponse = typeof SendChatMessageResponseSchema.infer

export const SendChatTypingIndicatorResponseDataSchema = type({
  success: type('boolean').describe('Whether the typing indicator was sent.'),
}).configure({ ref: 'SendChatTypingIndicatorResponseData' })

export type SendChatTypingIndicatorResponseData =
  typeof SendChatTypingIndicatorResponseDataSchema.infer

export const SendChatTypingIndicatorResponseSchema = type({
  'data?': SendChatTypingIndicatorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'SendChatTypingIndicatorResponse' })

export type SendChatTypingIndicatorResponse = typeof SendChatTypingIndicatorResponseSchema.infer

export const StreamLabelsComplianceResponseSchema = type(
  type({ data: PostLabelDataSchema }).describe('Tweet Label event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet label stream events.')
  .configure({ ref: 'StreamLabelsComplianceResponse' })

export type StreamLabelsComplianceResponse = typeof StreamLabelsComplianceResponseSchema.infer

export const StreamLikesComplianceResponseSchema = type(
  type({ data: LikeComplianceSchemaSchema }).describe('Compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Likes compliance stream events.')
  .configure({ ref: 'StreamLikesComplianceResponse' })

export type StreamLikesComplianceResponse = typeof StreamLikesComplianceResponseSchema.infer

export const StreamLikesFirehoseResponseSchema = type({
  'data?': LikeWithPostAuthorSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamLikesFirehoseResponse' })

export type StreamLikesFirehoseResponse = typeof StreamLikesFirehoseResponseSchema.infer

export const StreamLikesSample10ResponseSchema = type({
  'data?': LikeWithPostAuthorSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamLikesSample10Response' })

export type StreamLikesSample10Response = typeof StreamLikesSample10ResponseSchema.infer

export const StreamPostsComplianceResponseSchema = type(
  type({ data: PostComplianceDataSchema }).describe('Compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet compliance stream events.')
  .configure({ ref: 'StreamPostsComplianceResponse' })

export type StreamPostsComplianceResponse = typeof StreamPostsComplianceResponseSchema.infer

export const StreamPostsFirehoseEnResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsFirehoseEnResponse' })

export type StreamPostsFirehoseEnResponse = typeof StreamPostsFirehoseEnResponseSchema.infer

export const StreamPostsFirehoseJaResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsFirehoseJaResponse' })

export type StreamPostsFirehoseJaResponse = typeof StreamPostsFirehoseJaResponseSchema.infer

export const StreamPostsFirehoseKoResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsFirehoseKoResponse' })

export type StreamPostsFirehoseKoResponse = typeof StreamPostsFirehoseKoResponseSchema.infer

export const StreamPostsFirehosePtResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsFirehosePtResponse' })

export type StreamPostsFirehosePtResponse = typeof StreamPostsFirehosePtResponseSchema.infer

export const StreamPostsFirehoseResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsFirehoseResponse' })

export type StreamPostsFirehoseResponse = typeof StreamPostsFirehoseResponseSchema.infer

export const StreamPostsResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'matching_rules?': type(type({ id: RuleIdSchema, 'tag?': RuleTagSchema }))
    .array()
    .describe('The list of rules which matched the Tweet'),
})
  .describe(
    'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  )
  .configure({ ref: 'StreamPostsResponse' })

export type StreamPostsResponse = typeof StreamPostsResponseSchema.infer

export const StreamPostsSample10ResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsSample10Response' })

export type StreamPostsSample10Response = typeof StreamPostsSample10ResponseSchema.infer

export const StreamPostsSampleResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
}).configure({ ref: 'StreamPostsSampleResponse' })

export type StreamPostsSampleResponse = typeof StreamPostsSampleResponseSchema.infer

export const UserComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
}).configure({ ref: 'UserComplianceSchema' })

export type UserComplianceSchema = typeof UserComplianceSchemaSchema.infer

export const UserProtectComplianceSchemaSchema = type({
  user_protect: UserComplianceSchemaSchema,
}).configure({ ref: 'UserProtectComplianceSchema' })

export type UserProtectComplianceSchema = typeof UserProtectComplianceSchemaSchema.infer

export const UserUnprotectComplianceSchemaSchema = type({
  user_unprotect: UserComplianceSchemaSchema,
}).configure({ ref: 'UserUnprotectComplianceSchema' })

export type UserUnprotectComplianceSchema = typeof UserUnprotectComplianceSchemaSchema.infer

export const UserDeleteComplianceSchemaSchema = type({
  user_delete: UserComplianceSchemaSchema,
}).configure({ ref: 'UserDeleteComplianceSchema' })

export type UserDeleteComplianceSchema = typeof UserDeleteComplianceSchemaSchema.infer

export const UserUndeleteComplianceSchemaSchema = type({
  user_undelete: UserComplianceSchemaSchema,
}).configure({ ref: 'UserUndeleteComplianceSchema' })

export type UserUndeleteComplianceSchema = typeof UserUndeleteComplianceSchemaSchema.infer

export const UserSuspendComplianceSchemaSchema = type({
  user_suspend: UserComplianceSchemaSchema,
}).configure({ ref: 'UserSuspendComplianceSchema' })

export type UserSuspendComplianceSchema = typeof UserSuspendComplianceSchemaSchema.infer

export const UserUnsuspendComplianceSchemaSchema = type({
  user_unsuspend: UserComplianceSchemaSchema,
}).configure({ ref: 'UserUnsuspendComplianceSchema' })

export type UserUnsuspendComplianceSchema = typeof UserUnsuspendComplianceSchemaSchema.infer

export const UserTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
}).configure({ ref: 'UserTakedownComplianceSchema' })

export type UserTakedownComplianceSchema = typeof UserTakedownComplianceSchemaSchema.infer

export const UserWithheldComplianceSchemaSchema = type({
  user_withheld: UserTakedownComplianceSchemaSchema,
}).configure({ ref: 'UserWithheldComplianceSchema' })

export type UserWithheldComplianceSchema = typeof UserWithheldComplianceSchemaSchema.infer

export const UserScrubGeoObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  up_to_tweet_id: PostIdSchema,
  user: type({ id: UserIdSchema }),
}).configure({ ref: 'UserScrubGeoObjectSchema' })

export type UserScrubGeoObjectSchema = typeof UserScrubGeoObjectSchemaSchema.infer

export const UserScrubGeoSchemaSchema = type({
  scrub_geo: UserScrubGeoObjectSchemaSchema,
}).configure({ ref: 'UserScrubGeoSchema' })

export type UserScrubGeoSchema = typeof UserScrubGeoSchemaSchema.infer

export const UserProfileModificationObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  new_value: 'string',
  profile_field: 'string',
  user: type({ id: UserIdSchema }),
}).configure({ ref: 'UserProfileModificationObjectSchema' })

export type UserProfileModificationObjectSchema =
  typeof UserProfileModificationObjectSchemaSchema.infer

export const UserProfileModificationComplianceSchemaSchema = type({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
}).configure({ ref: 'UserProfileModificationComplianceSchema' })

export type UserProfileModificationComplianceSchema =
  typeof UserProfileModificationComplianceSchemaSchema.infer

export const UserComplianceDataSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(UserProtectComplianceSchemaSchema).or(UserUnprotectComplianceSchemaSchema),
            ).or(UserDeleteComplianceSchemaSchema),
          ).or(UserUndeleteComplianceSchemaSchema),
        ).or(UserSuspendComplianceSchemaSchema),
      ).or(UserUnsuspendComplianceSchemaSchema),
    ).or(UserWithheldComplianceSchemaSchema),
  ).or(UserScrubGeoSchemaSchema),
)
  .or(UserProfileModificationComplianceSchemaSchema)
  .describe('User compliance data.')
  .configure({ ref: 'UserComplianceData' })

export type UserComplianceData = typeof UserComplianceDataSchema.infer

export const StreamUsersComplianceResponseSchema = type(
  type({ data: UserComplianceDataSchema }).describe('User compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('User compliance stream events.')
  .configure({ ref: 'StreamUsersComplianceResponse' })

export type StreamUsersComplianceResponse = typeof StreamUsersComplianceResponseSchema.infer

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignature' })

export type UnarchiveChatConversationActionSignaturesMessageEventSignature =
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const UnarchiveChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UnarchiveChatConversationActionSignatures' })

export type UnarchiveChatConversationActionSignatures =
  typeof UnarchiveChatConversationActionSignaturesSchema.infer

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature' })

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature =
  typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema.infer

export const UnarchiveChatConversationLegacyActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UnarchiveChatConversationLegacyActionSignatures' })

export type UnarchiveChatConversationLegacyActionSignatures =
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema.infer

export const UnarchiveChatConversationLegacyRequestSchema = type({
  'action_signatures?': type(UnarchiveChatConversationLegacyActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'UnarchiveChatConversationLegacyRequest' })

export type UnarchiveChatConversationLegacyRequest =
  typeof UnarchiveChatConversationLegacyRequestSchema.infer

export const UnarchiveChatConversationLegacyResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
}).configure({ ref: 'UnarchiveChatConversationLegacyResponseData' })

export type UnarchiveChatConversationLegacyResponseData =
  typeof UnarchiveChatConversationLegacyResponseDataSchema.infer

export const UnarchiveChatConversationLegacyResponseSchema = type({
  'data?': UnarchiveChatConversationLegacyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnarchiveChatConversationLegacyResponse' })

export type UnarchiveChatConversationLegacyResponse =
  typeof UnarchiveChatConversationLegacyResponseSchema.infer

export const UnarchiveChatConversationRequestSchema = type({
  'action_signatures?': type(UnarchiveChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'UnarchiveChatConversationRequest' })

export type UnarchiveChatConversationRequest = typeof UnarchiveChatConversationRequestSchema.infer

export const UnarchiveChatConversationResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
}).configure({ ref: 'UnarchiveChatConversationResponseData' })

export type UnarchiveChatConversationResponseData =
  typeof UnarchiveChatConversationResponseDataSchema.infer

export const UnarchiveChatConversationResponseSchema = type({
  'data?': UnarchiveChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnarchiveChatConversationResponse' })

export type UnarchiveChatConversationResponse = typeof UnarchiveChatConversationResponseSchema.infer

export const UnblockUsersDmsResponseDataSchema = type({
  blocked: type('boolean').describe('Indicates whether the target user is DM-blocked.'),
}).configure({ ref: 'UnblockUsersDmsResponseData' })

export type UnblockUsersDmsResponseData = typeof UnblockUsersDmsResponseDataSchema.infer

export const UnblockUsersDmsResponseSchema = type({
  'data?': UnblockUsersDmsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnblockUsersDmsResponse' })

export type UnblockUsersDmsResponse = typeof UnblockUsersDmsResponseSchema.infer

export const UnfollowListResponseDataSchema = type({
  following: type('boolean').describe('Indicates whether the user is following the List.'),
}).configure({ ref: 'UnfollowListResponseData' })

export type UnfollowListResponseData = typeof UnfollowListResponseDataSchema.infer

export const UnfollowListResponseSchema = type({
  'data?': UnfollowListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnfollowListResponse' })

export type UnfollowListResponse = typeof UnfollowListResponseSchema.infer

export const UnfollowUserResponseDataSchema = type({
  following: type('boolean').describe('Whether the user is followed.'),
}).configure({ ref: 'UnfollowUserResponseData' })

export type UnfollowUserResponseData = typeof UnfollowUserResponseDataSchema.infer

export const UnfollowUserResponseSchema = type({
  'data?': UnfollowUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnfollowUserResponse' })

export type UnfollowUserResponse = typeof UnfollowUserResponseSchema.infer

export const UnlikePostResponseDataSchema = type({
  liked: type('boolean').describe('Whether the Post is liked.'),
}).configure({ ref: 'UnlikePostResponseData' })

export type UnlikePostResponseData = typeof UnlikePostResponseDataSchema.infer

export const UnlikePostResponseSchema = type({
  'data?': UnlikePostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnlikePostResponse' })

export type UnlikePostResponse = typeof UnlikePostResponseSchema.infer

export const UnmuteBroadcastChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
}).configure({ ref: 'UnmuteBroadcastChatUserResponseData' })

export type UnmuteBroadcastChatUserResponseData =
  typeof UnmuteBroadcastChatUserResponseDataSchema.infer

export const UnmuteBroadcastChatUserResponseSchema = type({
  'data?': UnmuteBroadcastChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnmuteBroadcastChatUserResponse' })

export type UnmuteBroadcastChatUserResponse = typeof UnmuteBroadcastChatUserResponseSchema.infer

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UnmuteChatConversationActionSignaturesMessageEventSignature' })

export type UnmuteChatConversationActionSignaturesMessageEventSignature =
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureSchema.infer

export const UnmuteChatConversationActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UnmuteChatConversationActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UnmuteChatConversationActionSignatures' })

export type UnmuteChatConversationActionSignatures =
  typeof UnmuteChatConversationActionSignaturesSchema.infer

export const UnmuteChatConversationRequestSchema = type({
  'action_signatures?': type(UnmuteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
}).configure({ ref: 'UnmuteChatConversationRequest' })

export type UnmuteChatConversationRequest = typeof UnmuteChatConversationRequestSchema.infer

export const UnmuteChatConversationResponseDataSchema = type({
  muted: type('boolean').describe('Whether the conversation is muted for the authenticated user.'),
}).configure({ ref: 'UnmuteChatConversationResponseData' })

export type UnmuteChatConversationResponseData =
  typeof UnmuteChatConversationResponseDataSchema.infer

export const UnmuteChatConversationResponseSchema = type({
  'data?': UnmuteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnmuteChatConversationResponse' })

export type UnmuteChatConversationResponse = typeof UnmuteChatConversationResponseSchema.infer

export const UnmuteChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
}).configure({ ref: 'UnmuteChatUserResponseData' })

export type UnmuteChatUserResponseData = typeof UnmuteChatUserResponseDataSchema.infer

export const UnmuteChatUserResponseSchema = type({
  'data?': UnmuteChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnmuteChatUserResponse' })

export type UnmuteChatUserResponse = typeof UnmuteChatUserResponseSchema.infer

export const UnmuteUserResponseDataSchema = type({
  muting: type('boolean').describe('Whether the user is muted.'),
}).configure({ ref: 'UnmuteUserResponseData' })

export type UnmuteUserResponseData = typeof UnmuteUserResponseDataSchema.infer

export const UnmuteUserResponseSchema = type({
  'data?': UnmuteUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnmuteUserResponse' })

export type UnmuteUserResponse = typeof UnmuteUserResponseSchema.infer

export const UnpinListResponseDataSchema = type({
  pinned: type('boolean').describe(
    'Indicates whether the List is pinned by the authenticated user.',
  ),
}).configure({ ref: 'UnpinListResponseData' })

export type UnpinListResponseData = typeof UnpinListResponseDataSchema.infer

export const UnpinListResponseSchema = type({
  'data?': UnpinListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnpinListResponse' })

export type UnpinListResponse = typeof UnpinListResponseSchema.infer

export const UnrepostPostResponseDataSchema = type({
  retweeted: type('boolean').describe('Whether the Post is reposted.'),
}).configure({ ref: 'UnrepostPostResponseData' })

export type UnrepostPostResponseData = typeof UnrepostPostResponseDataSchema.infer

export const UnrepostPostResponseSchema = type({
  'data?': UnrepostPostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UnrepostPostResponse' })

export type UnrepostPostResponse = typeof UnrepostPostResponseSchema.infer

export const UpdateActivitySubscriptionRequestSchema = type({
  'tag?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Optional caller-defined tag.'),
  'webhook_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Webhook to deliver the subscription events to.'),
  '+': 'reject',
}).configure({ ref: 'UpdateActivitySubscriptionRequest' })

export type UpdateActivitySubscriptionRequest = typeof UpdateActivitySubscriptionRequestSchema.infer

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = type({
  'direction?': type('string').describe(
    'Optional direction filter for directional events. Not present for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Event-specific string predicates applied to the subscription.'),
  'user_id?': type('string').describe('User the subscription is scoped to.'),
  '+': 'reject',
}).configure({ ref: 'UpdateActivitySubscriptionResponseDataSubscriptionFilter' })

export type UpdateActivitySubscriptionResponseDataSubscriptionFilter =
  typeof UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema.infer

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = type({
  'created_at?': type('string').describe('Subscription creation time.'),
  'event_type?': type('string').describe('Activity event type in dot notation.'),
  'expires_at?': type('string').describe('Subscription expiration time.'),
  'filter?':
    UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema.describe('Subscription filter.'),
  'subscription_id?': type('string').describe('Unique identifier of the subscription.'),
  'tag?': type('string').describe('Optional caller-defined tag.'),
  'updated_at?': type('string').describe('Subscription last-update time.'),
  'webhook_id?': type('string').describe('Webhook receiving the subscription events.'),
  '+': 'reject',
}).configure({ ref: 'UpdateActivitySubscriptionResponseDataSubscription' })

export type UpdateActivitySubscriptionResponseDataSubscription =
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema.infer

export const UpdateActivitySubscriptionResponseDataSchema = type({
  'subscription?': UpdateActivitySubscriptionResponseDataSubscriptionSchema,
  'total_subscriptions?': type('number.integer').describe(
    'Total active subscriptions for the instance.',
  ),
}).configure({ ref: 'UpdateActivitySubscriptionResponseData' })

export type UpdateActivitySubscriptionResponseData =
  typeof UpdateActivitySubscriptionResponseDataSchema.infer

export const UpdateActivitySubscriptionResponseSchema = type({
  'data?': UpdateActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateActivitySubscriptionResponse' })

export type UpdateActivitySubscriptionResponse =
  typeof UpdateActivitySubscriptionResponseSchema.infer

export const UpdateBotRequestSchema = type({
  'display_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('New display name.'),
  'dm_permission?': type("'everyone' | 'premium' | 'no_one'").describe(
    "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
  ),
  'handle?': type('string')
    .and(/^[A-Za-z0-9_]{5,15}$/)
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('New handle (X screen name): 5-15 characters, letters, numbers, or underscores.'),
  '+': 'reject',
}).configure({ ref: 'UpdateBotRequest' })

export type UpdateBotRequest = typeof UpdateBotRequestSchema.infer

export const UpdateBotResponseDataSchema = type({
  updated: type('boolean').describe('Whether the bot was updated.'),
}).configure({ ref: 'UpdateBotResponseData' })

export type UpdateBotResponseData = typeof UpdateBotResponseDataSchema.infer

export const UpdateBotResponseSchema = type({
  'data?': UpdateBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateBotResponse' })

export type UpdateBotResponse = typeof UpdateBotResponseSchema.infer

export const UpdateBroadcastRequestSchema = type({
  'chat_option?': type('number.integer >= 0 & number.integer <= 6').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'live_category_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('New broadcast title.'),
  '+': 'reject',
}).configure({ ref: 'UpdateBroadcastRequest' })

export type UpdateBroadcastRequest = typeof UpdateBroadcastRequestSchema.infer

export const UpdateBroadcastResponseDataSchema = type({
  broadcast_id: type('string').describe('Broadcast id; the same as `id`.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  id: type('string').describe('Broadcast id.'),
  'language?': type('string').describe('Broadcast language.'),
  'live_category_id?': type('string').describe(
    "The broadcast's live category. Missing when it has none.",
  ),
  'media_key?': type('string').describe('Media key of the broadcast.'),
  share_url: type('string').describe("The broadcast's watch page."),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  state: type('string').describe('Broadcast state, `RUNNING` once live.'),
  'title?': type('string').describe('Broadcast title.'),
  'tweet_id?': type('string').describe(
    "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
  ),
}).configure({ ref: 'UpdateBroadcastResponseData' })

export type UpdateBroadcastResponseData = typeof UpdateBroadcastResponseDataSchema.infer

export const UpdateBroadcastResponseSchema = type({
  'data?': UpdateBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateBroadcastResponse' })

export type UpdateBroadcastResponse = typeof UpdateBroadcastResponseSchema.infer

export const UpdateBroadcastStateRequestSchema = type({
  'chat_option?': type('number.integer').describe('Not allowed with `END`.'),
  'locale?': type('string').describe('Not allowed with `END`.'),
  'should_not_tweet?': type('boolean').describe('Not allowed with `END`.'),
  state: type('string').describe('`END`. `PUBLISH` is not supported.'),
  'title?': type('string').describe('Not allowed with `END`.'),
}).configure({ ref: 'UpdateBroadcastStateRequest' })

export type UpdateBroadcastStateRequest = typeof UpdateBroadcastStateRequestSchema.infer

export const UpdateBroadcastStateResponseDataSchema = type({
  id: type('string').describe('Broadcast id.'),
  state: type('string').describe('Always `ENDED`.'),
}).configure({ ref: 'UpdateBroadcastStateResponseData' })

export type UpdateBroadcastStateResponseData = typeof UpdateBroadcastStateResponseDataSchema.infer

export const UpdateBroadcastStateResponseSchema = type({
  'data?': UpdateBroadcastStateResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateBroadcastStateResponse' })

export type UpdateBroadcastStateResponse = typeof UpdateBroadcastStateResponseSchema.infer

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature' })

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature =
  typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.infer

export const UpdateChatConversationMessageTtlActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UpdateChatConversationMessageTtlActionSignatures' })

export type UpdateChatConversationMessageTtlActionSignatures =
  typeof UpdateChatConversationMessageTtlActionSignaturesSchema.infer

export const UpdateChatConversationMessageTtlRequestSchema = type({
  'action_signatures?': type(UpdateChatConversationMessageTtlActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  message_ttl_ms: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('How long new messages last, in milliseconds.'),
  '+': 'reject',
}).configure({ ref: 'UpdateChatConversationMessageTtlRequest' })

export type UpdateChatConversationMessageTtlRequest =
  typeof UpdateChatConversationMessageTtlRequestSchema.infer

export const UpdateChatConversationMessageTtlResponseDataSchema = type({
  updated: type('boolean').describe('Whether the message lifetime was set.'),
}).configure({ ref: 'UpdateChatConversationMessageTtlResponseData' })

export type UpdateChatConversationMessageTtlResponseData =
  typeof UpdateChatConversationMessageTtlResponseDataSchema.infer

export const UpdateChatConversationMessageTtlResponseSchema = type({
  'data?': UpdateChatConversationMessageTtlResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateChatConversationMessageTtlResponse' })

export type UpdateChatConversationMessageTtlResponse =
  typeof UpdateChatConversationMessageTtlResponseSchema.infer

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  type({
    'message_signing_key_info_list?': type(
      UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
      .array()
      .describe('List of signing key information for message verification.'),
    public_key_version: type('string')
      .and(/^[0-9]+$/)
      .describe('The version of the public key used for signing.'),
    signature: type('string')
      .and(/^[A-Za-z0-9+\/=_-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The signature of the message event.'),
    signature_version: type('string')
      .and(/^[0-9]+$/)
      .describe('The version of the signature algorithm.'),
    'signing_public_key?': type('string').describe('The public key used for signing.'),
  }).configure({
    ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature',
  })

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature =
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema.infer

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UpdateChatConversationScreenCaptureBlockingActionSignatures' })

export type UpdateChatConversationScreenCaptureBlockingActionSignatures =
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema.infer

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  type({
    'message_signing_key_info_list?': type(
      UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
    )
      .array()
      .describe('List of signing key information for message verification.'),
    public_key_version: type('string')
      .and(/^[0-9]+$/)
      .describe('The version of the public key used for signing.'),
    signature: type('string')
      .and(/^[A-Za-z0-9+\/=_-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The signature of the message event.'),
    signature_version: type('string')
      .and(/^[0-9]+$/)
      .describe('The version of the signature algorithm.'),
    'signing_public_key?': type('string').describe('The public key used for signing.'),
  }).configure({
    ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature',
  })

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature =
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema.infer

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UpdateChatConversationScreenCaptureDetectionActionSignatures' })

export type UpdateChatConversationScreenCaptureDetectionActionSignatures =
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema.infer

export const UpdateChatConversationScreenCaptureRequestSchema = type('unknown | unknown')
  .describe('At least one of `blocking`, `detection` is required.')
  .configure({ ref: 'UpdateChatConversationScreenCaptureRequest' })

export type UpdateChatConversationScreenCaptureRequest =
  typeof UpdateChatConversationScreenCaptureRequestSchema.infer

export const UpdateChatConversationScreenCaptureResponseDataSchema = type({
  'blocking?': type('boolean').describe('The screenshot blocking setting, when changed.'),
  'detection?': type('boolean').describe('The screenshot detection setting, when changed.'),
}).configure({ ref: 'UpdateChatConversationScreenCaptureResponseData' })

export type UpdateChatConversationScreenCaptureResponseData =
  typeof UpdateChatConversationScreenCaptureResponseDataSchema.infer

export const UpdateChatConversationScreenCaptureResponseSchema = type({
  'data?': UpdateChatConversationScreenCaptureResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateChatConversationScreenCaptureResponse' })

export type UpdateChatConversationScreenCaptureResponse =
  typeof UpdateChatConversationScreenCaptureResponseSchema.infer

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UpdateChatGroupActionSignaturesMessageEventSignature' })

export type UpdateChatGroupActionSignaturesMessageEventSignature =
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureSchema.infer

export const UpdateChatGroupActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature: UpdateChatGroupActionSignaturesMessageEventSignatureSchema.describe(
    'Message event signature supplied with an action signature.',
  ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UpdateChatGroupActionSignatures' })

export type UpdateChatGroupActionSignatures = typeof UpdateChatGroupActionSignaturesSchema.infer

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
  }).configure({
    ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
  })

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema.infer

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema = type({
  'message_signing_key_info_list?': type(
    UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
  )
    .array()
    .describe('List of signing key information for message verification.'),
  public_key_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the public key used for signing.'),
  signature: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The signature of the message event.'),
  signature_version: type('string')
    .and(/^[0-9]+$/)
    .describe('The version of the signature algorithm.'),
  'signing_public_key?': type('string').describe('The public key used for signing.'),
}).configure({ ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature' })

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature =
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema.infer

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = type({
  encoded_message_event_detail: type('string')
    .and(/^[A-Za-z0-9+\/=_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base64-encoded Thrift MessageEventDetail for the signed action.'),
  message_event_signature:
    UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema.describe(
      'Message event signature supplied with an action signature.',
    ),
  message_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client-generated ID of the message being signed.'),
  'signature_payload?': type('string').describe(
    'Payload string the client signed; used only in server-side failure logs.',
  ),
}).configure({ ref: 'UpdateChatGroupAdminSettingsActionSignatures' })

export type UpdateChatGroupAdminSettingsActionSignatures =
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema.infer

export const UpdateChatGroupAdminSettingsRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown',
)
  .describe(
    'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
  )
  .configure({ ref: 'UpdateChatGroupAdminSettingsRequest' })

export type UpdateChatGroupAdminSettingsRequest =
  typeof UpdateChatGroupAdminSettingsRequestSchema.infer

export const UpdateChatGroupAdminSettingsResponseDataSchema = type({
  updated: type('boolean').describe('Whether the admin settings were updated.'),
}).configure({ ref: 'UpdateChatGroupAdminSettingsResponseData' })

export type UpdateChatGroupAdminSettingsResponseData =
  typeof UpdateChatGroupAdminSettingsResponseDataSchema.infer

export const UpdateChatGroupAdminSettingsResponseSchema = type({
  'data?': UpdateChatGroupAdminSettingsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateChatGroupAdminSettingsResponse' })

export type UpdateChatGroupAdminSettingsResponse =
  typeof UpdateChatGroupAdminSettingsResponseSchema.infer

export const UpdateChatGroupConversationParticipantKeysSchema = type({
  encrypted_conversation_key: type('string').describe(
    "Conversation key encrypted with this participant's public key.",
  ),
  public_key_version: type('string').describe(
    "Version of the participant's public key used for encryption.",
  ),
  user_id: type('string').describe('Participant user ID.'),
}).configure({ ref: 'UpdateChatGroupConversationParticipantKeys' })

export type UpdateChatGroupConversationParticipantKeys =
  typeof UpdateChatGroupConversationParticipantKeysSchema.infer

export const UpdateChatGroupRotatedPmkBundleSchema = type({
  'base64_encoded_encrypted_edit_message_key?': type('string').describe(
    "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
  ),
  'base64_encoded_encrypted_message_key?': type('string').describe(
    'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
  ),
  'base64_encoded_encrypted_pmk?': type('string').describe(
    'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
  ),
  message_sequence_id: type('string').describe('Sequence ID of the message the key belongs to.'),
  'pme_sequence_id?': type('string').describe("Sequence ID of the key's origin event."),
}).configure({ ref: 'UpdateChatGroupRotatedPmkBundle' })

export type UpdateChatGroupRotatedPmkBundle = typeof UpdateChatGroupRotatedPmkBundleSchema.infer

export const UpdateChatGroupRequestSchema = type({
  'action_signatures?': type(UpdateChatGroupActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  'base64_encoded_key_rotation?': type('string').describe('Base64-encoded key rotation payload.'),
  conversation_key_version: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Version of the conversation key the values are encrypted with.'),
  'conversation_participant_keys?': type(UpdateChatGroupConversationParticipantKeysSchema)
    .array()
    .describe('Encrypted conversation keys for each participant.'),
  'group_avatar_url?': type('string').describe('Encrypted group avatar URL.'),
  'group_description?': type('string').describe('Encrypted group description.'),
  'group_name?': type('string').describe('Encrypted group name.'),
  modified_fields: type(type("'group_name' | 'group_avatar_url' | 'group_description'").array())
    .and(type('unknown[] >= 1'))
    .describe('The group values this request changes.'),
  'rotated_pmk_bundle?': type(UpdateChatGroupRotatedPmkBundleSchema)
    .array()
    .describe('Pin keys re-wrapped with the rotated conversation key.'),
  '+': 'reject',
}).configure({ ref: 'UpdateChatGroupRequest' })

export type UpdateChatGroupRequest = typeof UpdateChatGroupRequestSchema.infer

export const UpdateChatGroupResponseDataSchema = type({
  'conversation_key_change_sequence_id?': type('string').describe(
    'Sequence ID of the key change, when the edit rotated the key.',
  ),
  updated: type('boolean').describe('Whether the group was updated.'),
}).configure({ ref: 'UpdateChatGroupResponseData' })

export type UpdateChatGroupResponseData = typeof UpdateChatGroupResponseDataSchema.infer

export const UpdateChatGroupResponseSchema = type({
  'data?': UpdateChatGroupResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateChatGroupResponse' })

export type UpdateChatGroupResponse = typeof UpdateChatGroupResponseSchema.infer

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = type({
  'accept_calls_from_addressbook?': type('boolean').describe(
    'Whether the user accepts calls from address-book contacts.',
  ),
  'accept_calls_from_everyone?': type('boolean').describe(
    'Whether the user accepts calls from anyone.',
  ),
  'accept_calls_from_following?': type('boolean').describe(
    'Whether the user accepts calls from accounts they follow.',
  ),
  'accept_calls_from_verified?': type('boolean').describe(
    'Whether the user accepts calls from verified accounts.',
  ),
  '+': 'reject',
}).configure({ ref: 'UpdateChatSettingsAvSettingsAvCallPermissions' })

export type UpdateChatSettingsAvSettingsAvCallPermissions =
  typeof UpdateChatSettingsAvSettingsAvCallPermissionsSchema.infer

export const UpdateChatSettingsAvSettingsSchema = type({
  'av_call_permissions?': UpdateChatSettingsAvSettingsAvCallPermissionsSchema.describe(
    'Who may place audio or video calls to the user.',
  ),
  'has_av_calls_enabled?': type('boolean').describe('Whether audio and video calls are enabled.'),
  'has_enhanced_call_privacy_enabled?': type('boolean').describe(
    'Whether enhanced call privacy is enabled.',
  ),
  '+': 'reject',
}).configure({ ref: 'UpdateChatSettingsAvSettings' })

export type UpdateChatSettingsAvSettings = typeof UpdateChatSettingsAvSettingsSchema.infer

export const UpdateChatSettingsRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown',
)
  .describe(
    'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
  )
  .configure({ ref: 'UpdateChatSettingsRequest' })

export type UpdateChatSettingsRequest = typeof UpdateChatSettingsRequestSchema.infer

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema = type({
  'accept_calls_from_addressbook?': type('boolean').describe(
    'Whether the user accepts calls from address-book contacts.',
  ),
  'accept_calls_from_everyone?': type('boolean').describe(
    'Whether the user accepts calls from anyone.',
  ),
  'accept_calls_from_following?': type('boolean').describe(
    'Whether the user accepts calls from accounts they follow.',
  ),
  'accept_calls_from_verified?': type('boolean').describe(
    'Whether the user accepts calls from verified accounts.',
  ),
  '+': 'reject',
}).configure({ ref: 'UpdateChatSettingsResponseDataAvSettingsAvCallPermissions' })

export type UpdateChatSettingsResponseDataAvSettingsAvCallPermissions =
  typeof UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema.infer

export const UpdateChatSettingsResponseDataAvSettingsSchema = type({
  'av_call_permissions?': UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema.describe(
    'Who may place audio or video calls to the user.',
  ),
  'has_av_calls_enabled?': type('boolean').describe('Whether audio and video calls are enabled.'),
  'has_enhanced_call_privacy_enabled?': type('boolean').describe(
    'Whether enhanced call privacy is enabled.',
  ),
  '+': 'reject',
}).configure({ ref: 'UpdateChatSettingsResponseDataAvSettings' })

export type UpdateChatSettingsResponseDataAvSettings =
  typeof UpdateChatSettingsResponseDataAvSettingsSchema.infer

export const UpdateChatSettingsResponseDataSchema = type({
  'allow_dms_from?': type("'all' | 'verified' | 'following'").describe(
    "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
  ),
  'always_allow_dms_from_subscribers?': type('boolean').describe(
    "Whether the user's subscribers can always message them regardless of allow_dms_from.",
  ),
  'av_settings?': UpdateChatSettingsResponseDataAvSettingsSchema.describe(
    'Audio and video call settings.',
  ),
  'dm_quality_filter?': type("'enabled' | 'disabled'").describe(
    'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
  ),
  'dm_receipt_settings?': type("'all_enabled' | 'all_disabled'").describe(
    'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
  ),
}).configure({ ref: 'UpdateChatSettingsResponseData' })

export type UpdateChatSettingsResponseData = typeof UpdateChatSettingsResponseDataSchema.infer

export const UpdateChatSettingsResponseSchema = type({
  'data?': UpdateChatSettingsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateChatSettingsResponse' })

export type UpdateChatSettingsResponse = typeof UpdateChatSettingsResponseSchema.infer

export const UpdateListsRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('New description for the List (up to 100 characters).'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('New name for the List (1-25 characters).'),
  'private?': type('boolean').describe('Whether the List is private.'),
  '+': 'reject',
}).configure({ ref: 'UpdateListsRequest' })

export type UpdateListsRequest = typeof UpdateListsRequestSchema.infer

export const UpdateListsResponseDataSchema = type({
  updated: type('boolean').describe('Indicates whether the List was updated.'),
}).configure({ ref: 'UpdateListsResponseData' })

export type UpdateListsResponseData = typeof UpdateListsResponseDataSchema.infer

export const UpdateListsResponseSchema = type({
  'data?': UpdateListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateListsResponse' })

export type UpdateListsResponse = typeof UpdateListsResponseSchema.infer

export const UpdateMediaInLibraryMonetizationSchema = type({
  'allowed_countries?': type(type('string').and(/^[A-Za-z]{2}$/))
    .array()
    .describe(
      'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
    ),
  'blocked_advertiser_category_ids?': type('number.integer[]').describe(
    'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
  ),
  'blocked_advertiser_ids?': type('string[]').describe(
    'Advertiser account ids whose ads may not run against the video.',
  ),
  'enabled?': type('boolean').describe(
    'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
  ),
  'program_id?': type('string').describe(
    'Amplify program to monetize the video through, instead of `video_category_ids`.',
  ),
  'video_category_ids?': type('number.integer[]')
    .and(type('unknown[] <= 2'))
    .describe(
      'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
    ),
  '+': 'reject',
}).configure({ ref: 'UpdateMediaInLibraryMonetization' })

export type UpdateMediaInLibraryMonetization = typeof UpdateMediaInLibraryMonetizationSchema.infer

export const UpdateMediaInLibraryRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Description shown with the video in the player card.'),
  'label?': type('string').describe('Label of the item in the library.'),
  'monetization?': UpdateMediaInLibraryMonetizationSchema.describe(
    'Monetization settings. Videos only.',
  ),
  'name?': type('string').describe('Name of the item in the library.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Title shown with the video in the player card.'),
}).configure({ ref: 'UpdateMediaInLibraryRequest' })

export type UpdateMediaInLibraryRequest = typeof UpdateMediaInLibraryRequestSchema.infer

export const UpdateMediaInLibraryResponseDataSchema = type({
  updated: type('boolean').describe('Whether the library item was updated.'),
}).configure({ ref: 'UpdateMediaInLibraryResponseData' })

export type UpdateMediaInLibraryResponseData = typeof UpdateMediaInLibraryResponseDataSchema.infer

export const UpdateMediaInLibraryResponseSchema = type({
  'data?': UpdateMediaInLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateMediaInLibraryResponse' })

export type UpdateMediaInLibraryResponse = typeof UpdateMediaInLibraryResponseSchema.infer

export const UpdateRulesAddSchema = type({
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  value: type('string').describe('Rule filter expression.'),
  '+': 'reject',
}).configure({ ref: 'UpdateRulesAdd' })

export type UpdateRulesAdd = typeof UpdateRulesAddSchema.infer

export const UpdateRulesDeleteSchema = type({
  'ids?': type('string | number.integer')
    .array()
    .describe('Rule ids (Snowflake external ids) to delete.'),
  'values?': type('string[]').describe('Rule values to delete.'),
  '+': 'reject',
}).configure({ ref: 'UpdateRulesDelete' })

export type UpdateRulesDelete = typeof UpdateRulesDeleteSchema.infer

export const UpdateRulesRequestSchema = type({
  'add?': type(UpdateRulesAddSchema).array().describe('Rules to add.'),
  'delete?': UpdateRulesDeleteSchema.describe('Rules to delete by id or by value.'),
  '+': 'reject',
}).configure({ ref: 'UpdateRulesRequest' })

export type UpdateRulesRequest = typeof UpdateRulesRequestSchema.infer

export const UpdateRulesResponseDataSchema = type({
  'id?': type('string').describe('Unique identifier of the rule.'),
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  'value?': type('string').describe("The rule's filter expression."),
}).configure({ ref: 'UpdateRulesResponseData' })

export type UpdateRulesResponseData = typeof UpdateRulesResponseDataSchema.infer

export const UpdateRulesResponseSchema = type({
  'data?': type(UpdateRulesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({ 'sent?': 'string', 'summary?': type({}) }),
}).configure({ ref: 'UpdateRulesResponse' })

export type UpdateRulesResponse = typeof UpdateRulesResponseSchema.infer

export const UpdateScheduledBroadcastRequestSchema = type({
  'available_for_replay?': type('boolean').describe('Enable replay.'),
  'chat_option?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe(
      "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
    ),
  'description?': type('string').describe('Description.'),
  'is_locked?': type('boolean').describe('Lock the broadcast.'),
  'locale?': type('string').describe('Locale.'),
  'manual_publish?': type('boolean').describe(
    'If true, do not auto-publish at start; call POST .../live when ready.',
  ),
  'roll_forward?': type('boolean').describe(
    'Deprecated: recurring schedules are being retired and `true` will be rejected.',
  ),
  scheduled_broadcast_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Numeric scheduler id from create/list/get.'),
  scheduled_end_ms: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('End time, ms since Unix epoch (decimal string).'),
  scheduled_start_ms: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Start time, ms since Unix epoch (decimal string).'),
  'source_id?': type('string').describe(
    "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
  ),
  'thumbnail_media_id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Pre-live slate media id (numeric string).'),
  'title?': type('string').describe('Title / status text.'),
  '+': 'reject',
}).configure({ ref: 'UpdateScheduledBroadcastRequest' })

export type UpdateScheduledBroadcastRequest = typeof UpdateScheduledBroadcastRequestSchema.infer

export const UpdateScheduledBroadcastResponseDataSchema = type({
  'available_for_replay?': type('boolean').describe('Whether replay is enabled.'),
  'broadcast_id?': type('string').describe(
    'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
  ),
  'chat_option?': type('string').describe(
    "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
  ),
  'description?': type('string').describe('Optional description.'),
  'locale?': type('string').describe('Optional locale.'),
  'manual_publish?': type('boolean').describe(
    'When true, coordinator will not auto-publish; call POST .../live when ready.',
  ),
  'recurring_schedule_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'scheduled_broadcast_id?': type('string').describe(
    'Numeric scheduler id. Required in the update request body.',
  ),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start, milliseconds since Unix epoch (decimal string).',
  ),
  'source_id?': type('string').describe(
    'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
  ),
  'state?': type('string').describe(
    'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
  ),
  'telecast_id?': type('string').describe('Deprecated: always null for new schedules.'),
  'thumbnail_media_id?': type('string').describe('Optional pre-live slate media id.'),
  'title?': type('string').describe('Broadcast title / status text.'),
}).configure({ ref: 'UpdateScheduledBroadcastResponseData' })

export type UpdateScheduledBroadcastResponseData =
  typeof UpdateScheduledBroadcastResponseDataSchema.infer

export const UpdateScheduledBroadcastResponseSchema = type({
  'data?': UpdateScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateScheduledBroadcastResponse' })

export type UpdateScheduledBroadcastResponse = typeof UpdateScheduledBroadcastResponseSchema.infer

export const UpdateScheduledCallRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown | unknown',
)
  .describe(
    'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
  )
  .configure({ ref: 'UpdateScheduledCallRequest' })

export type UpdateScheduledCallRequest = typeof UpdateScheduledCallRequestSchema.infer

export const UpdateScheduledCallResponseDataSchema = type({
  'updated?': type('boolean').describe('Whether the scheduled call was changed.'),
  '+': 'reject',
}).configure({ ref: 'UpdateScheduledCallResponseData' })

export type UpdateScheduledCallResponseData = typeof UpdateScheduledCallResponseDataSchema.infer

export const UpdateScheduledCallResponseSchema = type({
  'data?': UpdateScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateScheduledCallResponse' })

export type UpdateScheduledCallResponse = typeof UpdateScheduledCallResponseSchema.infer

export const UpdateSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('New label for the source.'),
  '+': 'reject',
}).configure({ ref: 'UpdateSourceRequest' })

export type UpdateSourceRequest = typeof UpdateSourceRequestSchema.infer

export const UpdateSourceResponseDataSchema = type({
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  id: type('string').describe(
    'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
  ),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'region?': type('string').describe(
    'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
  ),
  'rtmp_url?': type('string').describe('Ingest URL.'),
  'rtmps_url?': type('string').describe(
    "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
  ),
}).configure({ ref: 'UpdateSourceResponseData' })

export type UpdateSourceResponseData = typeof UpdateSourceResponseDataSchema.infer

export const UpdateSourceResponseSchema = type({
  'data?': UpdateSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateSourceResponse' })

export type UpdateSourceResponse = typeof UpdateSourceResponseSchema.infer

export const UpdateUserBroadcastStateRequestSchema = type({
  'chat_option?': type('number.integer | string').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
  ),
  'locale?': type('string').describe('Broadcast language. `PUBLISH` only.'),
  'should_not_tweet?': type('boolean | string | number.integer').describe(
    'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
  ),
  state: type('string').describe('`PUBLISH` or `END`.'),
  'title?': type('string').describe('Broadcast title. `PUBLISH` only.'),
}).configure({ ref: 'UpdateUserBroadcastStateRequest' })

export type UpdateUserBroadcastStateRequest = typeof UpdateUserBroadcastStateRequestSchema.infer

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = type({
  'available_for_replay?': type('boolean').describe('Whether a replay is available.'),
  'broadcast_id?': type('string').describe('Broadcast id.'),
  'chat_option?': type('number.integer').describe(
    "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
  ),
  'created_at_ms?': type('string').describe(
    'Creation time, milliseconds since Unix epoch (decimal string).',
  ),
  'end_ms?': type('string').describe('End time, milliseconds since Unix epoch (decimal string).'),
  'height?': type('number.integer').describe('Video height in pixels.'),
  id: type('string').describe('Broadcast id; equal to `broadcast_id`.'),
  'image_url?': type('string').describe('Thumbnail URL.'),
  'image_url_medium?': type('string').describe('Medium thumbnail URL.'),
  'image_url_small?': type('string').describe('Small thumbnail URL.'),
  'is_high_latency?': type('boolean').describe('Whether the broadcast is high latency.'),
  'language?': type('string').describe('Broadcast language.'),
  'media_id?': type('string').describe('Numeric media id from `media_key`.'),
  'media_key?': type('string').describe("Media key of the broadcast's video."),
  'scheduled_end_ms?': type('string').describe(
    'Scheduled end time, milliseconds since Unix epoch (decimal string).',
  ),
  'scheduled_start_ms?': type('string').describe(
    'Scheduled start time, milliseconds since Unix epoch (decimal string).',
  ),
  'start_ms?': type('string').describe(
    'Start time, milliseconds since Unix epoch (decimal string).',
  ),
  'state?': type('string').describe(
    '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
  ),
  'status?': type('string').describe('Broadcast title.'),
  'total_watched?': type('string').describe('Total viewers (decimal string).'),
  'total_watching?': type('string').describe('Current viewers (decimal string).'),
  'tweet_id?': type('string').describe('Id of the Post announcing the broadcast.'),
  'twitter_user_id?': type('string').describe("Owner's user id."),
  'updated_at_ms?': type('string').describe(
    'Last update time, milliseconds since Unix epoch (decimal string).',
  ),
  'width?': type('number.integer').describe('Video width in pixels.'),
  '+': 'reject',
}).configure({ ref: 'UpdateUserBroadcastStateResponseDataBroadcast' })

export type UpdateUserBroadcastStateResponseDataBroadcast =
  typeof UpdateUserBroadcastStateResponseDataBroadcastSchema.infer

export const UpdateUserBroadcastStateResponseDataSchema = type({
  'broadcast?': UpdateUserBroadcastStateResponseDataBroadcastSchema.describe(
    'The published broadcast, on `PUBLISH`.',
  ),
  'success?': type('boolean').describe('`true` once `END` succeeds.'),
  'tweet_error?': type('string').describe(
    'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
  ),
}).configure({ ref: 'UpdateUserBroadcastStateResponseData' })

export type UpdateUserBroadcastStateResponseData =
  typeof UpdateUserBroadcastStateResponseDataSchema.infer

export const UpdateUserBroadcastStateResponseSchema = type({
  'data?': UpdateUserBroadcastStateResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateUserBroadcastStateResponse' })

export type UpdateUserBroadcastStateResponse = typeof UpdateUserBroadcastStateResponseSchema.infer

export const UpdateUserSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('New label for the source.'),
  '+': 'reject',
}).configure({ ref: 'UpdateUserSourceRequest' })

export type UpdateUserSourceRequest = typeof UpdateUserSourceRequestSchema.infer

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'UpdateUserSourceResponseDataSourceCreationOrigin' })

export type UpdateUserSourceResponseDataSourceCreationOrigin =
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema.infer

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
}).configure({ ref: 'UpdateUserSourceResponseDataSourceVideoService' })

export type UpdateUserSourceResponseDataSourceVideoService =
  typeof UpdateUserSourceResponseDataSourceVideoServiceSchema.infer

export const UpdateUserSourceResponseDataSourceSchema = type({
  'creation_origin?': UpdateUserSourceResponseDataSourceCreationOriginSchema.describe(
    'Where a source created before the move to on-prem was created, e.g. `{"value": 2, "name": "MediaStudio", "original_name": "MEDIA_STUDIO"}`; omitted for on-prem sources.',
  ),
  'creation_time?': type('number.integer').describe('Creation time, ms since Unix epoch.'),
  id: type('string').describe('Source id; also the RTMP stream key.'),
  'is360?': type('boolean').describe('Whether the source streams 360° video.'),
  'is_stream_active?': type('boolean').describe(
    'Whether an encoder is currently sending video to the source.',
  ),
  'name?': type('string').describe('Label for the source.'),
  'owner_id?': type('number.integer').describe(
    "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
  ),
  'rtmp_region?': type('string').describe(
    'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
  ),
  'rtmp_stream_key?': type('string').describe('Stream key; equal to `id`.'),
  'rtmp_url?': type('string').describe('RTMP ingest URL.'),
  'rtmps_url?': type('string').describe('RTMPS ingest URL (port 443).'),
  'video_service?': UpdateUserSourceResponseDataSourceVideoServiceSchema.describe(
    'Video service of a source created before the move to on-prem, e.g. `{"value": 0, "name": "Vidman", "original_name": "VIDMAN"}`; omitted for on-prem sources.',
  ),
  '+': 'reject',
}).configure({ ref: 'UpdateUserSourceResponseDataSource' })

export type UpdateUserSourceResponseDataSource =
  typeof UpdateUserSourceResponseDataSourceSchema.infer

export const UpdateUserSourceResponseDataSchema = type({
  source: UpdateUserSourceResponseDataSourceSchema,
}).configure({ ref: 'UpdateUserSourceResponseData' })

export type UpdateUserSourceResponseData = typeof UpdateUserSourceResponseDataSchema.infer

export const UpdateUserSourceResponseSchema = type({
  'data?': UpdateUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UpdateUserSourceResponse' })

export type UpdateUserSourceResponse = typeof UpdateUserSourceResponseSchema.infer

export const UploadComplianceJobSubmissionRequestSchema = type({
  submission: type('File').describe('The newline-delimited ID file, forwarded verbatim.'),
  '+': 'reject',
}).configure({ ref: 'UploadComplianceJobSubmissionRequest' })

export type UploadComplianceJobSubmissionRequest =
  typeof UploadComplianceJobSubmissionRequestSchema.infer

export const UploadComplianceJobSubmissionResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UploadComplianceJobSubmissionResponse' })

export type UploadComplianceJobSubmissionResponse =
  typeof UploadComplianceJobSubmissionResponseSchema.infer

export const UsersIdBlockRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
}).configure({ ref: 'UsersIdBlockRequest' })

export type UsersIdBlockRequest = typeof UsersIdBlockRequestSchema.infer

export const UsersIdBlockResponseDataSchema = type({
  blocking: type('boolean').describe('Indicates whether the user is blocked by the source user.'),
}).configure({ ref: 'UsersIdBlockResponseData' })

export type UsersIdBlockResponseData = typeof UsersIdBlockResponseDataSchema.infer

export const UsersIdBlockResponseSchema = type({
  'data?': UsersIdBlockResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UsersIdBlockResponse' })

export type UsersIdBlockResponse = typeof UsersIdBlockResponseSchema.infer

export const UsersIdUnblockResponseDataSchema = type({
  blocking: type('boolean').describe(
    'Indicates whether the source User is blocking the target User.',
  ),
}).configure({ ref: 'UsersIdUnblockResponseData' })

export type UsersIdUnblockResponseData = typeof UsersIdUnblockResponseDataSchema.infer

export const UsersIdUnblockResponseSchema = type({
  'data?': UsersIdUnblockResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'UsersIdUnblockResponse' })

export type UsersIdUnblockResponse = typeof UsersIdUnblockResponseSchema.infer

export const ValidateAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the user has an active subscription.'),
}).configure({ ref: 'ValidateAccountActivitySubscriptionResponseData' })

export type ValidateAccountActivitySubscriptionResponseData =
  typeof ValidateAccountActivitySubscriptionResponseDataSchema.infer

export const ValidateAccountActivitySubscriptionResponseSchema = type({
  'data?': ValidateAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ValidateAccountActivitySubscriptionResponse' })

export type ValidateAccountActivitySubscriptionResponse =
  typeof ValidateAccountActivitySubscriptionResponseSchema.infer

export const ValidateWebhooksResponseDataSchema = type({
  valid: type('boolean').describe('Indicates whether the CRC validation check was triggered.'),
}).configure({ ref: 'ValidateWebhooksResponseData' })

export type ValidateWebhooksResponseData = typeof ValidateWebhooksResponseDataSchema.infer

export const ValidateWebhooksResponseSchema = type({
  'data?': ValidateWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
}).configure({ ref: 'ValidateWebhooksResponse' })

export type ValidateWebhooksResponse = typeof ValidateWebhooksResponseSchema.infer

export const WebhookConfigIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a WebhookConfig')
  .configure({ ref: 'WebhookConfigId' })

export type WebhookConfigId = typeof WebhookConfigIdSchema.infer

export const AnalyticsFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Analytics object.'),
  ),
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'author_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const BroadcastChatMessageFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'author_name' | 'author_username' | 'broadcast_id' | 'created_at_ms' | 'id' | 'relay_source' | 'relay_user' | 'reply_to' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a BroadcastChatMessage object.'),
  ),
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'user_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const BroadcastChatMuteFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'end_at_ms'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a BroadcastChatMute object.'),
  ),
)
export const BroadcastFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Broadcast object.'),
  ),
)
export const CallExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'host_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const CallFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Call object.'),
  ),
)
export const ChatConversationExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const ChatConversationFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatConversation object.'),
  ),
)
export const ChatGroupInviteFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'conversation_id' | 'expires_at' | 'group_avatar_url' | 'group_name' | 'invite_url' | 'join_state' | 'member_count' | 'token' | 'welcome_message'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatGroupInvite object.'),
  ),
)
export const ChatMessageEventFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'conversation_id' | 'conversation_key_version' | 'conversation_token' | 'created_at' | 'encoded_event' | 'id' | 'is_trusted' | 'message_event_signature' | 'previous_id' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatMessageEvent object.'),
  ),
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'conversation_id' | 'conversation_key_events' | 'has_more_events' | 'message_events' | 'message_request_state' | 'participant_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatMessageRequestDetail object.'),
  ),
)
export const ChatMessageRequestFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'conversation_id' | 'conversation_key_events' | 'encoded_message_create_event' | 'has_more_events' | 'message_events' | 'sender_id' | 'sender_recently_modified_profile' | 'social_proof_user_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatMessageRequest object.'),
  ),
)
export const ChatPinnedMessageFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'encoded_event'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatPinnedMessage object.'),
  ),
)
export const ChatSettingsFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'allow_dms_from' | 'always_allow_dms_from_subscribers' | 'av_settings' | 'dm_quality_filter' | 'dm_receipt_settings'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ChatSettings object.'),
  ),
)
export const CommunityFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'access' | 'created_at' | 'description' | 'id' | 'join_policy' | 'member_count' | 'name'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Community object.'),
  ),
)
export const ComplianceJobFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ComplianceJob object.'),
  ),
)
export const ConnectionFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'client_ip' | 'connected_at' | 'disconnect_reason' | 'disconnected_at' | 'endpoint_name' | 'id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Connection object.'),
  ),
)
export const DmEventExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const DmEventFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a DmEvent object.'),
  ),
)
export const ListExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'owner_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const ListFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a List object.'),
  ),
)
export const MediaAnalyticsFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'cta_url_clicks' | 'cta_watch_clicks' | 'media_key' | 'play_from_tap' | 'playback25' | 'playback50' | 'playback75' | 'playback_complete' | 'playback_start' | 'timestamp' | 'timestamped_metrics' | 'video_views' | 'watch_time_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a MediaAnalytics object.'),
  ),
)
export const MediaFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Media object.'),
  ),
)
export const NewsFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'category' | 'cluster_posts_results' | 'contexts' | 'contexts' | 'contexts' | 'contexts' | 'disclaimer' | 'hook' | 'id' | 'keywords' | 'name' | 'summary' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a News object.'),
  ),
)
export const NoteFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'id' | 'info' | 'scoring_status' | 'status' | 'test_result'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Note object.'),
  ),
)
export const PersonalizedTrendFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'category' | 'post_count' | 'trend_name' | 'trending_since'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a PersonalizedTrend object.'),
  ),
)
export const PlaceFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Place object.'),
  ),
)
export const PollFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Poll object.'),
  ),
)
export const PostExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const PostFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Post object.'),
  ),
)
export const PublicKeyFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'identity_public_key_signature' | 'juicebox_config' | 'public_key' | 'public_key_version' | 'signing_public_key' | 'user_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a PublicKey object.'),
  ),
)
export const RulesCountFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'all_project_client_apps' | 'cap_per_client_app' | 'cap_per_project' | 'client_app_rules_count' | 'project_rules_count'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a RulesCount object.'),
  ),
)
export const ScheduledCallExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'call_id' | 'invitees' | 'organizer_id'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const ScheduledCallFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'calendar' | 'call_id' | 'description' | 'end_time' | 'id' | 'join_url' | 'occurrence_start_time' | 'recurrence' | 'start_time' | 'status' | 'time_zone' | 'title'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a ScheduledCall object.'),
  ),
)
export const SpaceExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const SpaceFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Space object.'),
  ),
)
export const TopicFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'description' | 'id' | 'name'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Topic object.'),
  ),
)
export const TrendFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'trend_name' | 'tweet_count'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Trend object.'),
  ),
)
export const TrendLocationFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'country' | 'country_code' | 'name' | 'parent_id' | 'place_type' | 'woeid'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a TrendLocation object.'),
  ),
)
export const UsageFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'cap_reset_day' | 'daily_client_app_usage' | 'daily_project_usage' | 'project_cap' | 'project_id' | 'project_usage'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a Usage object.'),
  ),
)
export const UserExpansionsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
  ),
)
export const UserFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a User object.'),
  ),
)
export const WebhookConfigFieldsParameterParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'created_at' | 'id' | 'url' | 'valid'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      )
      .describe('The fields available for a WebhookConfig object.'),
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
