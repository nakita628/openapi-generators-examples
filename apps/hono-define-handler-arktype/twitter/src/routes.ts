import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptChatMessageRequestResponseDataSchema = type({
  accepted: type('boolean').describe('Whether the message request was accepted.'),
})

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
})

export type ResourceNotFoundProblem = typeof ResourceNotFoundProblemSchema.infer

export const InvalidRequestProblemSchema = type({
  detail: 'string',
  'parameter?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/invalid-request'",
  'value?': 'string',
})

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
})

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
})

export type NotAuthorizedForFieldProblem = typeof NotAuthorizedForFieldProblemSchema.infer

export const FieldUnauthorizedProblemSchema = type({
  detail: 'string',
  field: 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/field-unauthorized'",
})

export type FieldUnauthorizedProblem = typeof FieldUnauthorizedProblemSchema.infer

export const FieldHydrationFailureProblemSchema = type({
  detail: 'string',
  field: 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/field-hydration-failure'",
})

export type FieldHydrationFailureProblem = typeof FieldHydrationFailureProblemSchema.infer

export const ResourceUnavailableProblemSchema = type({
  detail: 'string',
  'resource_id?': 'string',
  resource_type: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/resource-unavailable'",
})

export type ResourceUnavailableProblem = typeof ResourceUnavailableProblemSchema.infer

export const DisallowedResourceProblemSchema = type({
  detail: 'string',
  'resource_id?': 'string',
  'resource_type?': 'string',
  'section?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/disallowed-resource'",
})

export type DisallowedResourceProblem = typeof DisallowedResourceProblemSchema.infer

export const RecipientNotMessageableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/recipient-not-messageable'",
})

export type RecipientNotMessageableProblem = typeof RecipientNotMessageableProblemSchema.infer

export const InternalErrorProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/internal-error'",
})

export type InternalErrorProblem = typeof InternalErrorProblemSchema.infer

export const ChatPermissionsUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/chat-permissions-unavailable'",
})

export type ChatPermissionsUnavailableProblem = typeof ChatPermissionsUnavailableProblemSchema.infer

export const EncryptionRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/encryption-required'",
})

export type EncryptionRequiredProblem = typeof EncryptionRequiredProblemSchema.infer

export const MessageRequestNotSupportedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/message-request-not-supported'",
})

export type MessageRequestNotSupportedProblem = typeof MessageRequestNotSupportedProblemSchema.infer

export const RecipientXchatSetupRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/recipient-xchat-setup-required'",
})

export type RecipientXchatSetupRequiredProblem =
  typeof RecipientXchatSetupRequiredProblemSchema.infer

export const UnencryptedSendNotAllowedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/unencrypted-send-not-allowed'",
})

export type UnencryptedSendNotAllowedProblem = typeof UnencryptedSendNotAllowedProblemSchema.infer

export const XchatSetupRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/xchat-setup-required'",
})

export type XchatSetupRequiredProblem = typeof XchatSetupRequiredProblemSchema.infer

export const DmBadAttachmentProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-attachment'",
})

export type DmBadAttachmentProblem = typeof DmBadAttachmentProblemSchema.infer

export const DmBadCtaProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-cta'",
})

export type DmBadCtaProblem = typeof DmBadCtaProblemSchema.infer

export const DmBadCustomProfileProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-custom-profile'",
})

export type DmBadCustomProfileProblem = typeof DmBadCustomProfileProblemSchema.infer

export const DmBadMediaProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-media'",
})

export type DmBadMediaProblem = typeof DmBadMediaProblemSchema.infer

export const DmBadQuickReplyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-quick-reply'",
})

export type DmBadQuickReplyProblem = typeof DmBadQuickReplyProblemSchema.infer

export const DmBadUrlProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-bad-url'",
})

export type DmBadUrlProblem = typeof DmBadUrlProblemSchema.infer

export const DmConversationNameTooLongProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-conversation-name-too-long'",
})

export type DmConversationNameTooLongProblem = typeof DmConversationNameTooLongProblemSchema.infer

export const DmConversationNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-conversation-not-found'",
})

export type DmConversationNotFoundProblem = typeof DmConversationNotFoundProblemSchema.infer

export const DmDuplicateProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-duplicate'",
})

export type DmDuplicateProblem = typeof DmDuplicateProblemSchema.infer

export const DmInactiveDeviceProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-inactive-device'",
})

export type DmInactiveDeviceProblem = typeof DmInactiveDeviceProblemSchema.infer

export const DmNotDeliveredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-delivered'",
})

export type DmNotDeliveredProblem = typeof DmNotDeliveredProblemSchema.infer

export const DmNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-found'",
})

export type DmNotFoundProblem = typeof DmNotFoundProblemSchema.infer

export const DmNotOwnerProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-not-owner'",
})

export type DmNotOwnerProblem = typeof DmNotOwnerProblemSchema.infer

export const DmParticipantNotAddedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-not-added'",
})

export type DmParticipantNotAddedProblem = typeof DmParticipantNotAddedProblemSchema.infer

export const DmParticipantNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-not-found'",
})

export type DmParticipantNotFoundProblem = typeof DmParticipantNotFoundProblemSchema.infer

export const DmParticipantRestrictedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-restricted'",
})

export type DmParticipantRestrictedProblem = typeof DmParticipantRestrictedProblemSchema.infer

export const DmParticipantUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-participant-unavailable'",
})

export type DmParticipantUnavailableProblem = typeof DmParticipantUnavailableProblemSchema.infer

export const DmRateLimitedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-rate-limited'",
})

export type DmRateLimitedProblem = typeof DmRateLimitedProblemSchema.infer

export const DmRecipientBlocksSenderProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-blocks-sender'",
})

export type DmRecipientBlocksSenderProblem = typeof DmRecipientBlocksSenderProblemSchema.infer

export const DmRecipientCannotReceiveProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-cannot-receive'",
})

export type DmRecipientCannotReceiveProblem = typeof DmRecipientCannotReceiveProblemSchema.infer

export const DmRecipientEncryptedUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'",
})

export type DmRecipientEncryptedUnavailableProblem =
  typeof DmRecipientEncryptedUnavailableProblemSchema.infer

export const DmRecipientNotAcceptingProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-not-accepting'",
})

export type DmRecipientNotAcceptingProblem = typeof DmRecipientNotAcceptingProblemSchema.infer

export const DmRecipientNotFoundProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-not-found'",
})

export type DmRecipientNotFoundProblem = typeof DmRecipientNotFoundProblemSchema.infer

export const DmRecipientRestrictsGroupsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-restricts-groups'",
})

export type DmRecipientRestrictsGroupsProblem = typeof DmRecipientRestrictsGroupsProblemSchema.infer

export const DmRecipientUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-recipient-unavailable'",
})

export type DmRecipientUnavailableProblem = typeof DmRecipientUnavailableProblemSchema.infer

export const DmRequestInProgressProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-request-in-progress'",
})

export type DmRequestInProgressProblem = typeof DmRequestInProgressProblemSchema.infer

export const DmSafetyLimitedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-safety-limited'",
})

export type DmSafetyLimitedProblem = typeof DmSafetyLimitedProblemSchema.infer

export const DmSafetyRejectedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-safety-rejected'",
})

export type DmSafetyRejectedProblem = typeof DmSafetyRejectedProblemSchema.infer

export const DmSenderBlocksRecipientProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-blocks-recipient'",
})

export type DmSenderBlocksRecipientProblem = typeof DmSenderBlocksRecipientProblemSchema.infer

export const DmSenderDeclinedDmsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-declined-dms'",
})

export type DmSenderDeclinedDmsProblem = typeof DmSenderDeclinedDmsProblemSchema.infer

export const DmSenderDmsClosedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-dms-closed'",
})

export type DmSenderDmsClosedProblem = typeof DmSenderDmsClosedProblemSchema.infer

export const DmSenderEncryptedUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-encrypted-unavailable'",
})

export type DmSenderEncryptedUnavailableProblem =
  typeof DmSenderEncryptedUnavailableProblemSchema.infer

export const DmSenderNotInConversationProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-in-conversation'",
})

export type DmSenderNotInConversationProblem = typeof DmSenderNotInConversationProblemSchema.infer

export const DmSenderNotPermittedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-permitted'",
})

export type DmSenderNotPermittedProblem = typeof DmSenderNotPermittedProblemSchema.infer

export const DmSenderNotVerifiedProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-not-verified'",
})

export type DmSenderNotVerifiedProblem = typeof DmSenderNotVerifiedProblemSchema.infer

export const DmSenderPhoneRequiredProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-phone-required'",
})

export type DmSenderPhoneRequiredProblem = typeof DmSenderPhoneRequiredProblemSchema.infer

export const DmSenderReadOnlyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-read-only'",
})

export type DmSenderReadOnlyProblem = typeof DmSenderReadOnlyProblemSchema.infer

export const DmSenderUnavailableProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-sender-unavailable'",
})

export type DmSenderUnavailableProblem = typeof DmSenderUnavailableProblemSchema.infer

export const DmTextEmptyProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-text-empty'",
})

export type DmTextEmptyProblem = typeof DmTextEmptyProblemSchema.infer

export const DmTextTooLongProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-text-too-long'",
})

export type DmTextTooLongProblem = typeof DmTextTooLongProblemSchema.infer

export const DmTooFewParticipantsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-too-few-participants'",
})

export type DmTooFewParticipantsProblem = typeof DmTooFewParticipantsProblemSchema.infer

export const DmTooManyParticipantsProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-too-many-participants'",
})

export type DmTooManyParticipantsProblem = typeof DmTooManyParticipantsProblemSchema.infer

export const DmUnsupportedMessageProblemSchema = type({
  detail: 'string',
  'status?': 'number.integer',
  title: 'string',
  type: "'https://api.x.com/2/problems/dm-unsupported-message'",
})

export type DmUnsupportedMessageProblem = typeof DmUnsupportedMessageProblemSchema.infer

export const DuplicateRuleProblemSchema = type({
  'detail?': 'string',
  'id?': 'string',
  title: 'string',
  type: "'https://api.twitter.com/2/problems/duplicate-rules'",
  value: 'string',
})

export type DuplicateRuleProblem = typeof DuplicateRuleProblemSchema.infer

export const InvalidRuleProblemSchema = type({
  'detail?': 'string',
  details: 'string[]',
  title: 'string',
  type: "'https://api.twitter.com/2/problems/invalid-rules'",
  'value?': 'string',
})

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
).or(
  type(InvalidRuleProblemSchema).and({
    type: "'https://api.twitter.com/2/problems/invalid-rules'",
  }),
)

export type Problem = typeof ProblemSchema.infer

export const AcceptChatMessageRequestResponseSchema = type({
  'data?': AcceptChatMessageRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AcceptChatMessageRequestResponse = typeof AcceptChatMessageRequestResponseSchema.infer

export const ActivityEventIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('The unique identifier of an Activity event.')

export type ActivityEventId = typeof ActivityEventIdSchema.infer

export const KeywordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .describe('A keyword to filter on.')

export type Keyword = typeof KeywordSchema.infer

export const UserIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a User')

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
}).describe('An XAA subscription filter.')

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
})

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
}).describe('Nonpublic engagement metrics for the media at the time of the request.')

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
}).describe(
  'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
)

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
}).describe('Promoted nonpublic engagement metrics for the media at the time of the request.')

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
}).describe('Public engagement metrics for the media at the time of the request.')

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
}).describe(
  'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
)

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
})

export type Media = typeof MediaSchema.infer

export const PlaceContainedWithinSchema = type('string[]').describe(
  'A list of unique identifiers of the Places that contain this place.',
)

export type PlaceContainedWithin = typeof PlaceContainedWithinSchema.infer

export const PlaceGeoSchema = type({
  bbox: type('number[]')
    .and(type('unknown[] == 4'))
    .describe(
      'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
    ),
  properties: type({}).describe('Additional GeoJSON feature properties.'),
  type: type("'Feature'").describe('The GeoJSON feature type.'),
}).describe('The geographic location of this place, expressed as a GeoJSON Feature.')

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
})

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

export type PollOptions = typeof PollOptionsSchema.infer

export const PollSchema = type({
  'duration_minutes?': 'number.integer',
  'end_datetime?': 'string',
  'id?': 'string',
  'options?': PollOptionsSchema,
  'voting_status?': 'string',
})

export type Poll = typeof PollSchema.infer

export const PostAttachmentsSchema = type({
  'media_keys?': type('string[] | null').describe('Media keys of media attached to this Post.'),
  'media_source_tweet_id?': type('string[] | null').describe(
    'IDs of the source Posts the attached media originated from.',
  ),
  'poll_ids?': type('string[] | null').describe('IDs of polls attached to this Post.'),
}).describe('Specifies the type of attachments (if any) present in this Post.')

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
}).describe('Indicates how much longer (if at all) this Post can be edited.')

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
}).describe('A list of metadata entities (hashtags, mentions, URLs) found in the Post text.')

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
}).describe('The location tagged on the Post, if the user provided one.')

export type PostGeo = typeof PostGeoSchema.infer

export const PostMatchedMediaNotesSchema = type(
  type({
    'match_status?': type('string | null').describe('The status of the media note match.'),
    'note_id?': type('string | null').describe("The matched note's unique identifier."),
  }).describe('A Community-Notes media match for this Post.'),
)
  .array()
  .describe('Community-Notes media matches for this Post.')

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
}).describe('The full content of the Post, including text beyond 280 characters.')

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
}).describe('Engagement metrics for the Post at the time of the request.')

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

export type PostReferencedPosts = typeof PostReferencedPostsSchema.infer

export const PostScopesSchema = type({
  followers: type('boolean').describe(
    "Indicates whether visibility of this Post is limited to the author's followers.",
  ),
}).describe('The scopes for this Post.')

export type PostScopes = typeof PostScopesSchema.infer

export const PostSuggestedSourceLinksSchema = type('string[]').describe(
  'URLs suggested as sources for this Post.',
)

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
}).describe('Withholding details for withheld content.')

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
})

export type Post = typeof PostSchema.infer

export const TopicSchema = type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' })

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
}).describe("Metadata about a user's affiliation.")

export type UserAffiliation = typeof UserAffiliationSchema.infer

export const UserConnectionStatusSchema = type(
  type(
    "'blocking' | 'follow_request_received' | 'follow_request_sent' | 'followed_by' | 'following' | 'muting'",
  ).describe('A connection between the authenticated User and this User.'),
)
  .array()
  .describe('Returns detailed information about the relationship between two users.')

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
}).describe("A list of metadata found in the User's profile description.")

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
}).describe('A list of metrics for this User.')

export type UserPublicMetrics = typeof UserPublicMetricsSchema.infer

export const UserSubscriptionSchema = type({
  subscribes_to_you: type('boolean').describe('Indicates if this User subscribes to you.'),
}).describe('The subscription relationship between this User and you.')

export type UserSubscription = typeof UserSubscriptionSchema.infer

export const UserWithheldSchema = type({
  'country_codes?': type('string[] | null').describe(
    'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
  ),
  'scope?': type("'user' | null").describe(
    'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
  ),
}).describe('Withholding details for withheld content.')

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
})

export type User = typeof UserSchema.infer

export const ExpansionsSchema = type({
  'calls?': type(CallSchema).array(),
  'media?': type(MediaSchema).array(),
  'places?': type(PlaceSchema).array(),
  'polls?': type(PollSchema).array(),
  'posts?': type(PostSchema).array(),
  'topics?': type(TopicSchema).array(),
  'users?': type(UserSchema).array(),
})

export type Expansions = typeof ExpansionsSchema.infer

export const ProfileUpdateActivityResponsePayloadSchema = type({
  'after?': 'string',
  'before?': 'string',
  '+': 'reject',
})

export type ProfileUpdateActivityResponsePayload =
  typeof ProfileUpdateActivityResponsePayloadSchema.infer

export const NewsActivityResponsePayloadSchema = type({
  'category?': 'string',
  'headline?': 'string',
  'hook?': 'string',
  'summary?': 'string',
  '+': 'reject',
})

export type NewsActivityResponsePayload = typeof NewsActivityResponsePayloadSchema.infer

export const TrendActivityLocationSchema = type({
  'country?': 'string',
  'country_code?': 'string',
  name: 'string',
  'parent_id?': 'number.integer',
  'place_type?': "'town' | 'country' | 'supername'",
  woeid: 'number.integer',
  '+': 'reject',
}).describe('The location where the trend surfaced.')

export type TrendActivityLocation = typeof TrendActivityLocationSchema.infer

export const TrendActivityResponsePayloadSchema = type({
  location: TrendActivityLocationSchema,
  trend_name: 'string',
  'tweet_count?': 'number.integer',
  '+': 'reject',
}).describe('A newly surfaced trend in a WOEID location.')

export type TrendActivityResponsePayload = typeof TrendActivityResponsePayloadSchema.infer

export const FollowActivityResponsePayloadSchema = type({
  'source?': UserSchema,
  'target?': UserSchema,
  '+': 'reject',
})

export type FollowActivityResponsePayload = typeof FollowActivityResponsePayloadSchema.infer

export const PostIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Post')

export type PostId = typeof PostIdSchema.infer

export const PostDeleteActivityResponsePayloadSchema = type({
  author_id: UserIdSchema,
  id: PostIdSchema,
  '+': 'reject',
}).describe('The identity of a deleted Post.')

export type PostDeleteActivityResponsePayload = typeof PostDeleteActivityResponsePayloadSchema.infer

export const LikeIdSchema = type('string')
  .and(/^[A-Za-z0-9_]{1,40}$/)
  .describe('The unique identifier of this Like.')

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
}).describe('A Like event, with the tweet author user and the tweet being liked')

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
).or(type(LikeWithPostAuthorSchema).and({ '../event_type': "'like.create'" }))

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
}).describe('An activity event or error that can be returned by the x activity streaming API.')

export type ActivityStreamResponse = typeof ActivityStreamResponseSchema.infer

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type AddChatGroupAdminsRequest = typeof AddChatGroupAdminsRequestSchema.infer

export const AddChatGroupAdminsResponseDataSchema = type({
  added: type('boolean').describe('Whether the admins were added.'),
})

export type AddChatGroupAdminsResponseData = typeof AddChatGroupAdminsResponseDataSchema.infer

export const AddChatGroupAdminsResponseSchema = type({
  'data?': AddChatGroupAdminsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AddChatGroupAdminsResponse = typeof AddChatGroupAdminsResponseSchema.infer

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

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
})

export type AddChatGroupMembersRequest = typeof AddChatGroupMembersRequestSchema.infer

export const AddChatGroupMembersResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AddChatGroupMembersResponse = typeof AddChatGroupMembersResponseSchema.infer

export const AddChatModeratorRequestSchema = type({
  user_id: type('string')
    .and(/^[1-9][0-9]{0,18}$/)
    .describe('The user to appoint as a moderator.'),
  '+': 'reject',
})

export type AddChatModeratorRequest = typeof AddChatModeratorRequestSchema.infer

export const AddChatModeratorResponseDataSchema = type({
  moderator_user_ids: type('string[]').describe(
    'The user IDs currently appointed as chat moderators.',
  ),
})

export type AddChatModeratorResponseData = typeof AddChatModeratorResponseDataSchema.infer

export const AddChatModeratorResponseSchema = type({
  'data?': AddChatModeratorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AddChatModeratorResponse = typeof AddChatModeratorResponseSchema.infer

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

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
})

export type AddConversationKeysRequest = typeof AddConversationKeysRequestSchema.infer

export const AddConversationKeysResponseDataSchema = type({
  'conversation_id?': type('string').describe('Canonical ID of the conversation.'),
  'sequence_id?': type('string').describe('Sequence ID of the key change.'),
})

export type AddConversationKeysResponseData = typeof AddConversationKeysResponseDataSchema.infer

export const AddConversationKeysResponseSchema = type({
  'data?': AddConversationKeysResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AddConversationKeysResponse = typeof AddConversationKeysResponseSchema.infer

export const AddListsMemberRequestSchema = type({
  user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type AddListsMemberRequest = typeof AddListsMemberRequestSchema.infer

export const AddListsMemberResponseDataSchema = type({
  is_member: type('boolean').describe('Indicates whether the user is a member of the List.'),
})

export type AddListsMemberResponseData = typeof AddListsMemberResponseDataSchema.infer

export const AddListsMemberResponseSchema = type({
  'data?': AddListsMemberResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type AddMediaToLibraryRequest = typeof AddMediaToLibraryRequestSchema.infer

export const AddMediaToLibraryResponseDataSchema = type({
  media_key: type('string').describe('The media key of the library item.'),
})

export type AddMediaToLibraryResponseData = typeof AddMediaToLibraryResponseDataSchema.infer

export const AddMediaToLibraryResponseSchema = type({
  'data?': AddMediaToLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type AddPostToAmplifyProgramsRequest = typeof AddPostToAmplifyProgramsRequestSchema.infer

export const AddPostToAmplifyProgramsResponseDataSchema = type({
  added: type('boolean').describe('Whether the post was published into the programs.'),
})

export type AddPostToAmplifyProgramsResponseData =
  typeof AddPostToAmplifyProgramsResponseDataSchema.infer

export const AddPostToAmplifyProgramsResponseSchema = type({
  'data?': AddPostToAmplifyProgramsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type AddUserPublicKeyPublicKey = typeof AddUserPublicKeyPublicKeySchema.infer

export const AddUserPublicKeyRequestSchema = type({
  public_key: AddUserPublicKeyPublicKeySchema.describe('Public key registration payload.'),
})

export type AddUserPublicKeyRequest = typeof AddUserPublicKeyRequestSchema.infer

export const AddUserPublicKeyResponseDataSchema = type({
  'juicebox_config?': type({}).describe('Juicebox recovery-service configuration for this key.'),
  'public_key_version?': type('string').describe('Version assigned to the registered public key.'),
})

export type AddUserPublicKeyResponseData = typeof AddUserPublicKeyResponseDataSchema.infer

export const AddUserPublicKeyResponseSchema = type({
  'data?': AddUserPublicKeyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type Analytics = typeof AnalyticsSchema.infer

export const AnalyticsIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Analytics')

export type AnalyticsId = typeof AnalyticsIdSchema.infer

export const AppendMediaUploadRequestSchema = type({
  media: type('File | string').describe(
    'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
  ),
  segment_index: type('number.integer >= 0 & number.integer <= 9999').describe(
    "The segment's position in the file, counting from 0.",
  ),
  '+': 'reject',
})

export type AppendMediaUploadRequest = typeof AppendMediaUploadRequestSchema.infer

export const AppendMediaUploadResponseDataSchema = type({
  'expires_at?': type('number.integer').describe('Epoch seconds when the upload session expires.'),
})

export type AppendMediaUploadResponseData = typeof AppendMediaUploadResponseDataSchema.infer

export const AppendMediaUploadResponseSchema = type({
  'data?': AppendMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type AppendMediaUploadResponse = typeof AppendMediaUploadResponseSchema.infer

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type ApproveChatGroupAdminRequestActionSignatures =
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema.infer

export const ApproveChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(ApproveChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type ApproveChatGroupAdminRequestRequest =
  typeof ApproveChatGroupAdminRequestRequestSchema.infer

export const ApproveChatGroupAdminRequestResponseDataSchema = type({
  approved: type('boolean').describe('Whether the admin request was approved.'),
})

export type ApproveChatGroupAdminRequestResponseData =
  typeof ApproveChatGroupAdminRequestResponseDataSchema.infer

export const ApproveChatGroupAdminRequestResponseSchema = type({
  'data?': ApproveChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ApproveChatGroupAdminRequestResponse =
  typeof ApproveChatGroupAdminRequestResponseSchema.infer

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type ArchiveChatConversationActionSignatures =
  typeof ArchiveChatConversationActionSignaturesSchema.infer

export const ArchiveChatConversationRequestSchema = type({
  'action_signatures?': type(ArchiveChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type ArchiveChatConversationRequest = typeof ArchiveChatConversationRequestSchema.infer

export const ArchiveChatConversationResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
})

export type ArchiveChatConversationResponseData =
  typeof ArchiveChatConversationResponseDataSchema.infer

export const ArchiveChatConversationResponseSchema = type({
  'data?': ArchiveChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ArchiveChatConversationResponse = typeof ArchiveChatConversationResponseSchema.infer

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
})

export type ArticleCreateDraftContentStateBlocksDataCashtags =
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
})

export type ArticleCreateDraftContentStateBlocksDataHashtags =
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
})

export type ArticleCreateDraftContentStateBlocksDataMentions =
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema.infer

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = type({
  from_index: type('number.integer >= 0').describe('Start index of the tagged span.'),
  text: type('string').describe('The tagged text.'),
  to_index: type('number.integer >= 0').describe('End index of the tagged span.'),
  '+': 'reject',
})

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
})

export type ArticleCreateDraftContentStateBlocksData =
  typeof ArticleCreateDraftContentStateBlocksDataSchema.infer

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = type({
  key: type('number.integer >= 0').describe('The key of the referenced entity, as an integer.'),
  length: type('number.integer >= 0').describe('Length of the entity range.'),
  offset: type('number.integer >= 0').describe('Start offset in the text.'),
  '+': 'reject',
})

export type ArticleCreateDraftContentStateBlocksEntityRanges =
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema.infer

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = type({
  length: type('number.integer >= 0').describe('Length of the styled range.'),
  offset: type('number.integer >= 0').describe('Start offset in the text.'),
  style: type("'bold' | 'italic' | 'strikethrough'").describe('The inline style.'),
  '+': 'reject',
})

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
})

export type ArticleCreateDraftContentStateBlocks =
  typeof ArticleCreateDraftContentStateBlocksSchema.infer

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = type({
  media_category: 'string',
  media_id: 'string',
  '+': 'reject',
})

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
})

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
})

export type ArticleCreateDraftContentStateEntitiesValue =
  typeof ArticleCreateDraftContentStateEntitiesValueSchema.infer

export const ArticleCreateDraftContentStateEntitiesSchema = type({
  key: type('string').describe(
    'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
  ),
  value: ArticleCreateDraftContentStateEntitiesValueSchema,
  '+': 'reject',
})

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
})

export type ArticleCreateDraftContentState = typeof ArticleCreateDraftContentStateSchema.infer

export const ArticleCreateDraftCoverMediaSchema = type({
  media_category: type('string').describe('The media category (e.g. tweet_image).'),
  media_id: type('string').describe('The media ID from the media upload endpoint.'),
  '+': 'reject',
})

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
}).describe('Create a draft Article.')

export type ArticleCreateDraftRequest = typeof ArticleCreateDraftRequestSchema.infer

export const ArticleCreateDraftResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the created draft Article.'),
  title: type('string').describe('The title of the draft Article.'),
})

export type ArticleCreateDraftResponseData = typeof ArticleCreateDraftResponseDataSchema.infer

export const ArticleCreateDraftResponseSchema = type({
  'data?': ArticleCreateDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ArticleCreateDraftResponse = typeof ArticleCreateDraftResponseSchema.infer

export const ArticlePublishResponseDataSchema = type({
  post_id: type('string').describe('The ID of the post created for the published Article.'),
})

export type ArticlePublishResponseData = typeof ArticlePublishResponseDataSchema.infer

export const ArticlePublishResponseSchema = type({
  'data?': ArticlePublishResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ArticlePublishResponse = typeof ArticlePublishResponseSchema.infer

export const BlockUsersDmsResponseDataSchema = type({
  blocked: type('boolean').describe('Indicates whether the target user is DM-blocked.'),
})

export type BlockUsersDmsResponseData = typeof BlockUsersDmsResponseDataSchema.infer

export const BlockUsersDmsResponseSchema = type({
  'data?': BlockUsersDmsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type BroadcastChatMessage = typeof BroadcastChatMessageSchema.infer

export const BroadcastChatMuteSchema = type({
  'end_at_ms?': type('string').describe(
    'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
  ),
  'user_id?': type('string').describe("The muted user's ID."),
})

export type BroadcastChatMute = typeof BroadcastChatMuteSchema.infer

export const CancelScheduledCallResponseDataSchema = type({
  'cancelled?': type('boolean').describe('Whether the occurrences are cancelled.'),
  '+': 'reject',
})

export type CancelScheduledCallResponseData = typeof CancelScheduledCallResponseDataSchema.infer

export const CancelScheduledCallResponseSchema = type({
  'data?': CancelScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
}).describe('Group actions restricted to admins. true means only admins can perform the action.')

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
}).describe('An active invite link for a group Chat conversation.')

export type ChatConversationInvite = typeof ChatConversationInviteSchema.infer

export const ChatConversationPendingMemberIdsSchema = type('string[]').describe(
  'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
)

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
})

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
})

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
})

export type ChatMediaUploadAppendRequest = typeof ChatMediaUploadAppendRequestSchema.infer

export const ChatMediaUploadAppendResponseDataSchema = type({
  'expires_at?': type('number.integer').describe('Epoch seconds when the upload session expires.'),
})

export type ChatMediaUploadAppendResponseData = typeof ChatMediaUploadAppendResponseDataSchema.infer

export const ChatMediaUploadAppendResponseSchema = type({
  'data?': ChatMediaUploadAppendResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type ChatMediaUploadFinalizeRequest = typeof ChatMediaUploadFinalizeRequestSchema.infer

export const ChatMediaUploadFinalizeResponseDataSchema = type({
  success: type('boolean').describe('Whether the upload was finalized.'),
})

export type ChatMediaUploadFinalizeResponseData =
  typeof ChatMediaUploadFinalizeResponseDataSchema.infer

export const ChatMediaUploadFinalizeResponseSchema = type({
  'data?': ChatMediaUploadFinalizeResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ChatMediaUploadFinalizeResponse = typeof ChatMediaUploadFinalizeResponseSchema.infer

export const ChatMediaUploadInitializeRequestSchema = type({
  conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
  total_bytes: type('number.integer >= 0').describe('Total size of the media upload in bytes.'),
  '+': 'reject',
})

export type ChatMediaUploadInitializeRequest = typeof ChatMediaUploadInitializeRequestSchema.infer

export const ChatMediaUploadInitializeResponseDataSchema = type({
  conversation_id: type('string').describe('Canonical ID of the conversation.'),
  media_hash_key: type('string').describe('Hash key addressing the uploaded media.'),
  session_id: type('string').describe('Upload session ID.'),
})

export type ChatMediaUploadInitializeResponseData =
  typeof ChatMediaUploadInitializeResponseDataSchema.infer

export const ChatMediaUploadInitializeResponseSchema = type({
  'data?': ChatMediaUploadInitializeResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type ChatMessageEvent = typeof ChatMessageEventSchema.infer

export const ChatMessageRequestConversationKeyEventsSchema = type('string[]').describe(
  'The conversation key change events needed to decrypt `message_events`.',
)

export type ChatMessageRequestConversationKeyEvents =
  typeof ChatMessageRequestConversationKeyEventsSchema.infer

export const ChatMessageRequestMessageEventsSchema = type('string[]').describe(
  "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
)

export type ChatMessageRequestMessageEvents = typeof ChatMessageRequestMessageEventsSchema.infer

export const ChatMessageRequestSocialProofUserIdsSchema = type('string[]').describe(
  'IDs of users the authenticated user follows who also follow the sender.',
)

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
})

export type ChatMessageRequest = typeof ChatMessageRequestSchema.infer

export const ChatMessageRequestDetailConversationKeyEventsSchema = type('string[]').describe(
  'The conversation key change events needed to decrypt `message_events`.',
)

export type ChatMessageRequestDetailConversationKeyEvents =
  typeof ChatMessageRequestDetailConversationKeyEventsSchema.infer

export const ChatMessageRequestDetailMessageEventsSchema = type('string[]').describe(
  'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
)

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
})

export type ChatMessageRequestDetail = typeof ChatMessageRequestDetailSchema.infer

export const ChatPinnedMessageSchema = type({
  'encoded_event?': type('string').describe(
    'Base64-encoded Thrift pin event with end-to-end encrypted contents.',
  ),
})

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
}).describe('Audio and video call settings.')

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
})

export type ChatSettings = typeof ChatSettingsSchema.infer

export const CommunitySchema = type({
  'access?': 'string',
  'created_at?': 'string',
  'description?': 'string',
  'id?': 'string',
  'join_policy?': 'string',
  'member_count?': 'number.integer',
  'name?': 'string',
})

export type Community = typeof CommunitySchema.infer

export const CommunityIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Community')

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
})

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
})

export type Connection = typeof ConnectionSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe('A two-letter ISO 3166-1 alpha-2 country code.')

export type CountryCode = typeof CountryCodeSchema.infer

export const CreateAccountActivitySubscriptionRequestSchema = type({})

export type CreateAccountActivitySubscriptionRequest =
  typeof CreateAccountActivitySubscriptionRequestSchema.infer

export const CreateAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the subscription is active.'),
})

export type CreateAccountActivitySubscriptionResponseData =
  typeof CreateAccountActivitySubscriptionResponseDataSchema.infer

export const CreateAccountActivitySubscriptionResponseSchema = type({
  'data?': CreateAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateActivitySubscriptionRequest = typeof CreateActivitySubscriptionRequestSchema.infer

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = type({
  'direction?': type('string').describe(
    'Optional direction filter for directional events. Not present for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Event-specific string predicates applied to the subscription.'),
  'user_id?': type('string').describe('User the subscription is scoped to.'),
  '+': 'reject',
})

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
})

export type CreateActivitySubscriptionResponseDataSubscription =
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema.infer

export const CreateActivitySubscriptionResponseDataSchema = type({
  'subscription?': CreateActivitySubscriptionResponseDataSubscriptionSchema,
})

export type CreateActivitySubscriptionResponseData =
  typeof CreateActivitySubscriptionResponseDataSchema.infer

export const CreateActivitySubscriptionResponseSchema = type({
  'data?': CreateActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateBotResponseData = typeof CreateBotResponseDataSchema.infer

export const CreateBotResponseSchema = type({
  'data?': CreateBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateBroadcastResponseData = typeof CreateBroadcastResponseDataSchema.infer

export const CreateBroadcastResponseSchema = type({
  'data?': CreateBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateCallResponseData = typeof CreateCallResponseDataSchema.infer

export const CreateCallResponseSchema = type({
  'data?': CreateCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateCallResponse = typeof CreateCallResponseSchema.infer

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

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
})

export type CreateChatConversationRequest = typeof CreateChatConversationRequestSchema.infer

export const CreateChatConversationResponseDataSchema = type({
  conversation_id: type('string').describe('Canonical ID of the created conversation.'),
  'conversation_key_change_sequence_id?': type('string').describe(
    'Sequence ID of the conversation key change.',
  ),
})

export type CreateChatConversationResponseData =
  typeof CreateChatConversationResponseDataSchema.infer

export const CreateChatConversationResponseSchema = type({
  'data?': CreateChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateChatConversationResponse = typeof CreateChatConversationResponseSchema.infer

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type CreateChatGroupAdminRequestActionSignatures =
  typeof CreateChatGroupAdminRequestActionSignaturesSchema.infer

export const CreateChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(CreateChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type CreateChatGroupAdminRequestRequest =
  typeof CreateChatGroupAdminRequestRequestSchema.infer

export const CreateChatGroupAdminRequestResponseDataSchema = type({
  requested: type('boolean').describe('Whether the admin request was created.'),
})

export type CreateChatGroupAdminRequestResponseData =
  typeof CreateChatGroupAdminRequestResponseDataSchema.infer

export const CreateChatGroupAdminRequestResponseSchema = type({
  'data?': CreateChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateChatGroupAdminRequestResponse =
  typeof CreateChatGroupAdminRequestResponseSchema.infer

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type CreateChatGroupJoinRequestRequest = typeof CreateChatGroupJoinRequestRequestSchema.infer

export const CreateChatGroupJoinRequestResponseDataSchema = type({
  requested: type('boolean').describe('Whether the join request was created.'),
})

export type CreateChatGroupJoinRequestResponseData =
  typeof CreateChatGroupJoinRequestResponseDataSchema.infer

export const CreateChatGroupJoinRequestResponseSchema = type({
  'data?': CreateChatGroupJoinRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateCommunityNotesRequest = typeof CreateCommunityNotesRequestSchema.infer

export const CreateCommunityNotesResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created Community Note.'),
})

export type CreateCommunityNotesResponseData = typeof CreateCommunityNotesResponseDataSchema.infer

export const CreateCommunityNotesResponseSchema = type({
  'data?': CreateCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type CreateComplianceJobsRequest = typeof CreateComplianceJobsRequestSchema.infer

export const CreateComplianceJobsResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateComplianceJobsResponse = typeof CreateComplianceJobsResponseSchema.infer

export const CreateDirectMessagesByConversationIdAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
})

export type CreateDirectMessagesByConversationIdAttachments =
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema.infer

export const CreateDirectMessagesByConversationIdRequestSchema = type('unknown | unknown').describe(
  'At least one of `text`, `attachments` is required.',
)

export type CreateDirectMessagesByConversationIdRequest =
  typeof CreateDirectMessagesByConversationIdRequestSchema.infer

export const CreateDirectMessagesByConversationIdResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The conversation the message was sent to.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
})

export type CreateDirectMessagesByConversationIdResponseData =
  typeof CreateDirectMessagesByConversationIdResponseDataSchema.infer

export const CreateDirectMessagesByConversationIdResponseSchema = type({
  'data?': CreateDirectMessagesByConversationIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateDirectMessagesByConversationIdResponse =
  typeof CreateDirectMessagesByConversationIdResponseSchema.infer

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
})

export type CreateDirectMessagesByParticipantIdAttachments =
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema.infer

export const CreateDirectMessagesByParticipantIdRequestSchema = type('unknown | unknown').describe(
  'At least one of `text`, `attachments` is required.',
)

export type CreateDirectMessagesByParticipantIdRequest =
  typeof CreateDirectMessagesByParticipantIdRequestSchema.infer

export const CreateDirectMessagesByParticipantIdResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The conversation the message was sent to.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
})

export type CreateDirectMessagesByParticipantIdResponseData =
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema.infer

export const CreateDirectMessagesByParticipantIdResponseSchema = type({
  'data?': CreateDirectMessagesByParticipantIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateDirectMessagesByParticipantIdResponse =
  typeof CreateDirectMessagesByParticipantIdResponseSchema.infer

export const CreateDirectMessagesConversationMessageAttachmentsSchema = type({
  media_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('A media id to attach to the message.'),
  '+': 'reject',
})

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
})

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
})

export type CreateDirectMessagesConversationRequest =
  typeof CreateDirectMessagesConversationRequestSchema.infer

export const CreateDirectMessagesConversationResponseDataSchema = type({
  dm_conversation_id: type('string').describe('The id of the created conversation.'),
  dm_event_id: type('string').describe('The id of the created DM event.'),
})

export type CreateDirectMessagesConversationResponseData =
  typeof CreateDirectMessagesConversationResponseDataSchema.infer

export const CreateDirectMessagesConversationResponseSchema = type({
  'data?': CreateDirectMessagesConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type CreateListsRequest = typeof CreateListsRequestSchema.infer

export const CreateListsResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created List.'),
  name: type('string').describe('The name of the created List.'),
})

export type CreateListsResponseData = typeof CreateListsResponseDataSchema.infer

export const CreateListsResponseSchema = type({
  'data?': CreateListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateListsResponse = typeof CreateListsResponseSchema.infer

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = type({
  'allow_download?': 'boolean',
})

export type CreateMediaMetadataMetadataAllowDownloadStatus =
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema.infer

export const CreateMediaMetadataMetadataAltTextSchema = type({
  text: type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
})

export type CreateMediaMetadataMetadataAltText =
  typeof CreateMediaMetadataMetadataAltTextSchema.infer

export const CreateMediaMetadataMetadataContentExpirationSchema = type({ timestamp_sec: 'number' })

export type CreateMediaMetadataMetadataContentExpiration =
  typeof CreateMediaMetadataMetadataContentExpirationSchema.infer

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = type({ whitelist: 'string[]' })

export type CreateMediaMetadataMetadataDomainRestrictions =
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema.infer

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = type({
  id: 'string',
  provider: 'string',
})

export type CreateMediaMetadataMetadataFoundMediaOrigin =
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema.infer

export const CreateMediaMetadataMetadataManagementInfoSchema = type({ managed: 'boolean' })

export type CreateMediaMetadataMetadataManagementInfo =
  typeof CreateMediaMetadataMetadataManagementInfoSchema.infer

export const CreateMediaMetadataMetadataPreviewImageSchema = type({ media_key: type({}) })

export type CreateMediaMetadataMetadataPreviewImage =
  typeof CreateMediaMetadataMetadataPreviewImageSchema.infer

export const CreateMediaMetadataMetadataSharedInfoSchema = type({ shared: 'boolean' })

export type CreateMediaMetadataMetadataSharedInfo =
  typeof CreateMediaMetadataMetadataSharedInfoSchema.infer

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = type({})

export type CreateMediaMetadataMetadataStickerInfoStickers =
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema.infer

export const CreateMediaMetadataMetadataStickerInfoSchema = type({
  stickers: type(CreateMediaMetadataMetadataStickerInfoStickersSchema).array(),
})

export type CreateMediaMetadataMetadataStickerInfo =
  typeof CreateMediaMetadataMetadataStickerInfoSchema.infer

export const CreateMediaMetadataMetadataUploadSourceSchema = type({ upload_source: 'string' })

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
})

export type CreateMediaMetadataMetadata = typeof CreateMediaMetadataMetadataSchema.infer

export const CreateMediaMetadataRequestSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The media id the metadata is attached to.'),
  metadata: CreateMediaMetadataMetadataSchema.describe(
    'User-defined metadata to associate with the media.',
  ),
})

export type CreateMediaMetadataRequest = typeof CreateMediaMetadataRequestSchema.infer

export const CreateMediaMetadataResponseDataSchema = type({
  'associated_metadata?': type({}).describe('The metadata now associated with the media.'),
  id: type('string').describe('The media id the metadata was attached to.'),
})

export type CreateMediaMetadataResponseData = typeof CreateMediaMetadataResponseDataSchema.infer

export const CreateMediaMetadataResponseSchema = type({
  'data?': CreateMediaMetadataResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateMediaMetadataResponse = typeof CreateMediaMetadataResponseSchema.infer

export const CreateMediaSubtitlesSubtitlesSchema = type({
  'display_name?': type('string').describe('Language name in a human readable form.'),
  'id?': type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The media id of the subtitle track.'),
  'language_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('BCP47 language code of the subtitle track.'),
})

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
})

export type CreateMediaSubtitlesRequest = typeof CreateMediaSubtitlesRequestSchema.infer

export const CreateMediaSubtitlesResponseDataSchema = type({
  'associated_subtitles?': type({}).describe('The subtitles now associated with the media.'),
  'id?': type('string').describe('The media id.'),
  'media_category?': type('string').describe('The media category.'),
})

export type CreateMediaSubtitlesResponseData = typeof CreateMediaSubtitlesResponseDataSchema.infer

export const CreateMediaSubtitlesResponseSchema = type({
  'data?': CreateMediaSubtitlesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type CreatePostDraftClip = typeof CreatePostDraftClipSchema.infer

export const CreatePostDraftEditOptionsSchema = type({
  previous_post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the Post being edited.'),
  '+': 'reject',
})

export type CreatePostDraftEditOptions = typeof CreatePostDraftEditOptionsSchema.infer

export const CreatePostDraftGeoSchema = type({
  place_id: type('string').describe('Place ID for geo tagging.'),
  '+': 'reject',
})

export type CreatePostDraftGeo = typeof CreatePostDraftGeoSchema.infer

export const CreatePostDraftMediaCallToActionsAppInstallSchema = type({
  'app_store_id?': type('string').describe('Apple App Store iPhone app id.'),
  'ipad_app_store_id?': type('string').describe('Apple App Store iPad app id.'),
  'play_store_id?': type('string').describe('Google Play Store app id.'),
  '+': 'reject',
})

export type CreatePostDraftMediaCallToActionsAppInstall =
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema.infer

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
})

export type CreatePostDraftMediaCallToActionsVisitSite =
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema.infer

export const CreatePostDraftMediaCallToActionsWatchNowSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
})

export type CreatePostDraftMediaCallToActionsWatchNow =
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema.infer

export const CreatePostDraftMediaCallToActionsSchema = type({
  'app_install?': CreatePostDraftMediaCallToActionsAppInstallSchema.describe(
    'App Install CTA. At least one store id should be provided.',
  ),
  'visit_site?': CreatePostDraftMediaCallToActionsVisitSiteSchema.describe('Visit Site CTA.'),
  'watch_now?': CreatePostDraftMediaCallToActionsWatchNowSchema.describe('Watch Now CTA.'),
  '+': 'reject',
})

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
})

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
})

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
})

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
})

export type CreatePostDraftRequest = typeof CreatePostDraftRequestSchema.infer

export const CreatePostDraftResponseDataSchema = type({
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the saved draft.'),
  text: type('string').describe('The text of the saved draft.'),
})

export type CreatePostDraftResponseData = typeof CreatePostDraftResponseDataSchema.infer

export const CreatePostDraftResponseSchema = type({
  'data?': CreatePostDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type CreatePostsClip = typeof CreatePostsClipSchema.infer

export const CreatePostsEditOptionsSchema = type({
  previous_post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The ID of the Post being edited.'),
  '+': 'reject',
})

export type CreatePostsEditOptions = typeof CreatePostsEditOptionsSchema.infer

export const CreatePostsGeoSchema = type({
  place_id: type('string').describe('Place ID for geo tagging.'),
  '+': 'reject',
})

export type CreatePostsGeo = typeof CreatePostsGeoSchema.infer

export const CreatePostsMediaCallToActionsAppInstallSchema = type({
  'app_store_id?': type('string').describe('Apple App Store iPhone app id.'),
  'ipad_app_store_id?': type('string').describe('Apple App Store iPad app id.'),
  'play_store_id?': type('string').describe('Google Play Store app id.'),
  '+': 'reject',
})

export type CreatePostsMediaCallToActionsAppInstall =
  typeof CreatePostsMediaCallToActionsAppInstallSchema.infer

export const CreatePostsMediaCallToActionsVisitSiteSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
})

export type CreatePostsMediaCallToActionsVisitSite =
  typeof CreatePostsMediaCallToActionsVisitSiteSchema.infer

export const CreatePostsMediaCallToActionsWatchNowSchema = type({
  url: type('string').describe('HTTPS URL the CTA links to.'),
  '+': 'reject',
})

export type CreatePostsMediaCallToActionsWatchNow =
  typeof CreatePostsMediaCallToActionsWatchNowSchema.infer

export const CreatePostsMediaCallToActionsSchema = type({
  'app_install?': CreatePostsMediaCallToActionsAppInstallSchema.describe(
    'App Install CTA. At least one store id should be provided.',
  ),
  'visit_site?': CreatePostsMediaCallToActionsVisitSiteSchema.describe('Visit Site CTA.'),
  'watch_now?': CreatePostsMediaCallToActionsWatchNowSchema.describe('Watch Now CTA.'),
  '+': 'reject',
})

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
})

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
})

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
})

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
})

export type CreatePostsRequest = typeof CreatePostsRequestSchema.infer

export const CreatePostsResponseDataSchema = type({
  'edit_history_post_ids?': type('string[]').describe(
    "Post IDs in this Post's edit history chain.",
  ),
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Unique identifier of the created Post.'),
  text: type('string').describe('The content of the created Post.'),
})

export type CreatePostsResponseData = typeof CreatePostsResponseDataSchema.infer

export const CreatePostsResponseSchema = type({
  'data?': CreatePostsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreatePostsResponse = typeof CreatePostsResponseSchema.infer

export const CreateScheduledBroadcastRecurrenceSchema = type({
  frequency: type("'Daily' | 'Weekly'").describe('Recurrence frequency.'),
  repeats: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('Number of repeats (numeric string).'),
  '+': 'reject',
})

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
})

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
})

export type CreateScheduledBroadcastResponseData =
  typeof CreateScheduledBroadcastResponseDataSchema.infer

export const CreateScheduledBroadcastResponseSchema = type({
  'data?': CreateScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type CreateSourceResponseData = typeof CreateSourceResponseDataSchema.infer

export const CreateSourceResponseSchema = type({
  'data?': CreateSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateSourceResponse = typeof CreateSourceResponseSchema.infer

export const CreateUserBroadcastRequestSchema = type({
  'is_low_latency?': type('boolean | string | number.integer').describe('Ignored.'),
  'region?': type('string').describe('Ignored: the source sets the region.'),
  source_id: type('string')
    .and(/^[a-zA-Z0-9]{1,32}$/)
    .describe("The source's `rtmp_stream_key`."),
})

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
})

export type CreateUserBroadcastResponseDataBroadcast =
  typeof CreateUserBroadcastResponseDataBroadcastSchema.infer

export const CreateUserBroadcastResponseDataVideoAccessSchema = type({ '+': 'reject' })

export type CreateUserBroadcastResponseDataVideoAccess =
  typeof CreateUserBroadcastResponseDataVideoAccessSchema.infer

export const CreateUserBroadcastResponseDataSchema = type({
  broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
  share_url: type('string').describe("The broadcast's watch page."),
  video_access: CreateUserBroadcastResponseDataVideoAccessSchema.describe('Always empty.'),
})

export type CreateUserBroadcastResponseData = typeof CreateUserBroadcastResponseDataSchema.infer

export const CreateUserBroadcastResponseSchema = type({
  'data?': CreateUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type CreateUserSourceRequest = typeof CreateUserSourceRequestSchema.infer

export const CreateUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

export type CreateUserSourceResponseDataSourceCreationOrigin =
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema.infer

export const CreateUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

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
})

export type CreateUserSourceResponseDataSource =
  typeof CreateUserSourceResponseDataSourceSchema.infer

export const CreateUserSourceResponseDataSchema = type({
  source: CreateUserSourceResponseDataSourceSchema,
})

export type CreateUserSourceResponseData = typeof CreateUserSourceResponseDataSchema.infer

export const CreateUserSourceResponseSchema = type({
  'data?': CreateUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateUserSourceResponse = typeof CreateUserSourceResponseSchema.infer

export const CreateUsersBookmarkFolderRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Name of the Bookmark folder (1-25 characters).'),
  '+': 'reject',
})

export type CreateUsersBookmarkFolderRequest = typeof CreateUsersBookmarkFolderRequestSchema.infer

export const CreateUsersBookmarkFolderResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the created Bookmark folder.'),
  name: type('string').describe('The name of the created Bookmark folder.'),
})

export type CreateUsersBookmarkFolderResponseData =
  typeof CreateUsersBookmarkFolderResponseDataSchema.infer

export const CreateUsersBookmarkFolderResponseSchema = type({
  'data?': CreateUsersBookmarkFolderResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateUsersBookmarkFolderResponse = typeof CreateUsersBookmarkFolderResponseSchema.infer

export const CreateUsersBookmarkRequestSchema = type('unknown | unknown').describe(
  'At least one of `tweet_id`, `tweet_ids` is required.',
)

export type CreateUsersBookmarkRequest = typeof CreateUsersBookmarkRequestSchema.infer

export const CreateUsersBookmarkResponseSchema = type(
  type({
    'data?': type({
      bookmarked: type('boolean').describe('Indicates whether the Post is bookmarked by the user.'),
    }),
  }),
).or(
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
})

export type CreateWebhookReplayJobRequest = typeof CreateWebhookReplayJobRequestSchema.infer

export const CreateWebhookReplayJobResponseDataSchema = type({
  created_at: type('string').describe('The UTC timestamp when the replay job was created.'),
  job_id: type('string').describe('The unique identifier for the initiated replay job.'),
})

export type CreateWebhookReplayJobResponseData =
  typeof CreateWebhookReplayJobResponseDataSchema.infer

export const CreateWebhookReplayJobResponseSchema = type({
  'data?': CreateWebhookReplayJobResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateWebhookReplayJobResponse = typeof CreateWebhookReplayJobResponseSchema.infer

export const CreateWebhooksRequestSchema = type({
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The URL the webhook delivers events to.'),
})

export type CreateWebhooksRequest = typeof CreateWebhooksRequestSchema.infer

export const CreateWebhooksResponseDataSchema = type({
  created_at: type('string').describe('Creation time of the webhook configuration.'),
  id: type('string').describe('Unique identifier of the webhook configuration.'),
  url: type('string').describe('The URL the webhook delivers events to.'),
  valid: type('boolean').describe('Indicates whether the webhook URL passed validation.'),
})

export type CreateWebhooksResponseData = typeof CreateWebhooksResponseDataSchema.infer

export const CreateWebhooksResponseSchema = type({
  'data?': CreateWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateWebhooksResponse = typeof CreateWebhooksResponseSchema.infer

export const CreateWebhooksStreamLinkResponseDataSchema = type({
  provisioned: type('boolean').describe('Indicates whether the stream link was provisioned.'),
})

export type CreateWebhooksStreamLinkResponseData =
  typeof CreateWebhooksStreamLinkResponseDataSchema.infer

export const CreateWebhooksStreamLinkResponseSchema = type({
  'data?': CreateWebhooksStreamLinkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type CreateWebhooksStreamLinkResponse = typeof CreateWebhooksStreamLinkResponseSchema.infer

export const DeleteAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the user has an active subscription.'),
})

export type DeleteAccountActivitySubscriptionResponseData =
  typeof DeleteAccountActivitySubscriptionResponseDataSchema.infer

export const DeleteAccountActivitySubscriptionResponseSchema = type({
  'data?': DeleteAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteAccountActivitySubscriptionResponse =
  typeof DeleteAccountActivitySubscriptionResponseSchema.infer

export const DeleteActivitySubscriptionResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the subscription was deleted.'),
})

export type DeleteActivitySubscriptionResponseData =
  typeof DeleteActivitySubscriptionResponseDataSchema.infer

export const DeleteActivitySubscriptionResponseSchema = type({
  'data?': DeleteActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type DeleteActivitySubscriptionsByIdsResponse =
  typeof DeleteActivitySubscriptionsByIdsResponseSchema.infer

export const DeleteAllConnectionsResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
})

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
})

export type DeleteAllConnectionsResponseData = typeof DeleteAllConnectionsResponseDataSchema.infer

export const DeleteAllConnectionsResponseSchema = type({
  'data?': DeleteAllConnectionsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteAllConnectionsResponse = typeof DeleteAllConnectionsResponseSchema.infer

export const DeleteBotResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the bot was deleted.'),
})

export type DeleteBotResponseData = typeof DeleteBotResponseDataSchema.infer

export const DeleteBotResponseSchema = type({
  'data?': DeleteBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteBotResponse = typeof DeleteBotResponseSchema.infer

export const DeleteBroadcastChatMessageResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the chat message was removed.'),
})

export type DeleteBroadcastChatMessageResponseData =
  typeof DeleteBroadcastChatMessageResponseDataSchema.infer

export const DeleteBroadcastChatMessageResponseSchema = type({
  'data?': DeleteBroadcastChatMessageResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteBroadcastChatMessageResponse =
  typeof DeleteBroadcastChatMessageResponseSchema.infer

export const DeleteBroadcastResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the broadcast was deleted.'),
})

export type DeleteBroadcastResponseData = typeof DeleteBroadcastResponseDataSchema.infer

export const DeleteBroadcastResponseSchema = type({
  'data?': DeleteBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteBroadcastResponse = typeof DeleteBroadcastResponseSchema.infer

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type DeleteChatConversationActionSignatures =
  typeof DeleteChatConversationActionSignaturesSchema.infer

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type DeleteChatConversationLegacyActionSignatures =
  typeof DeleteChatConversationLegacyActionSignaturesSchema.infer

export const DeleteChatConversationLegacyRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationLegacyActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type DeleteChatConversationLegacyRequest =
  typeof DeleteChatConversationLegacyRequestSchema.infer

export const DeleteChatConversationLegacyResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the conversation was deleted.'),
})

export type DeleteChatConversationLegacyResponseData =
  typeof DeleteChatConversationLegacyResponseDataSchema.infer

export const DeleteChatConversationLegacyResponseSchema = type({
  'data?': DeleteChatConversationLegacyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteChatConversationLegacyResponse =
  typeof DeleteChatConversationLegacyResponseSchema.infer

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type DeleteChatConversationMessageTtlActionSignatures =
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema.infer

export const DeleteChatConversationMessageTtlRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationMessageTtlActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type DeleteChatConversationMessageTtlRequest =
  typeof DeleteChatConversationMessageTtlRequestSchema.infer

export const DeleteChatConversationMessageTtlResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the message lifetime was removed.'),
})

export type DeleteChatConversationMessageTtlResponseData =
  typeof DeleteChatConversationMessageTtlResponseDataSchema.infer

export const DeleteChatConversationMessageTtlResponseSchema = type({
  'data?': DeleteChatConversationMessageTtlResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteChatConversationMessageTtlResponse =
  typeof DeleteChatConversationMessageTtlResponseSchema.infer

export const DeleteChatConversationRequestSchema = type({
  'action_signatures?': type(DeleteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type DeleteChatConversationRequest = typeof DeleteChatConversationRequestSchema.infer

export const DeleteChatConversationResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the conversation was deleted.'),
})

export type DeleteChatConversationResponseData =
  typeof DeleteChatConversationResponseDataSchema.infer

export const DeleteChatConversationResponseSchema = type({
  'data?': DeleteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteChatConversationResponse = typeof DeleteChatConversationResponseSchema.infer

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type DeleteChatMessagesRequest = typeof DeleteChatMessagesRequestSchema.infer

export const DeleteChatMessagesResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the messages were deleted.'),
})

export type DeleteChatMessagesResponseData = typeof DeleteChatMessagesResponseDataSchema.infer

export const DeleteChatMessagesResponseSchema = type({
  'data?': DeleteChatMessagesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteChatMessagesResponse = typeof DeleteChatMessagesResponseSchema.infer

export const DeleteCommunityNotesResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the Community Note was deleted.'),
})

export type DeleteCommunityNotesResponseData = typeof DeleteCommunityNotesResponseDataSchema.infer

export const DeleteCommunityNotesResponseSchema = type({
  'data?': DeleteCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteCommunityNotesResponse = typeof DeleteCommunityNotesResponseSchema.infer

export const DeleteComplianceJobsByIdResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteComplianceJobsByIdResponse = typeof DeleteComplianceJobsByIdResponseSchema.infer

export const DeleteConnectionsByEndpointResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
})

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
})

export type DeleteConnectionsByEndpointResponseData =
  typeof DeleteConnectionsByEndpointResponseDataSchema.infer

export const DeleteConnectionsByEndpointResponseSchema = type({
  'data?': DeleteConnectionsByEndpointResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteConnectionsByEndpointResponse =
  typeof DeleteConnectionsByEndpointResponseSchema.infer

export const DeleteConnectionsByUuidsRequestSchema = type({
  uuids: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('Connection UUIDs to terminate (1-100).'),
  '+': 'reject',
})

export type DeleteConnectionsByUuidsRequest = typeof DeleteConnectionsByUuidsRequestSchema.infer

export const DeleteConnectionsByUuidsResponseDataResultsSchema = type({
  'error_message?': 'string',
  success: 'boolean',
  uuid: 'string',
  '+': 'reject',
})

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
})

export type DeleteConnectionsByUuidsResponseData =
  typeof DeleteConnectionsByUuidsResponseDataSchema.infer

export const DeleteConnectionsByUuidsResponseSchema = type({
  'data?': DeleteConnectionsByUuidsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteConnectionsByUuidsResponse = typeof DeleteConnectionsByUuidsResponseSchema.infer

export const DeleteDirectMessagesEventsResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the event was deleted.'),
})

export type DeleteDirectMessagesEventsResponseData =
  typeof DeleteDirectMessagesEventsResponseDataSchema.infer

export const DeleteDirectMessagesEventsResponseSchema = type({
  'data?': DeleteDirectMessagesEventsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteDirectMessagesEventsResponse =
  typeof DeleteDirectMessagesEventsResponseSchema.infer

export const DeleteListsResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the List was deleted.'),
})

export type DeleteListsResponseData = typeof DeleteListsResponseDataSchema.infer

export const DeleteListsResponseSchema = type({
  'data?': DeleteListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteListsResponse = typeof DeleteListsResponseSchema.infer

export const DeleteMediaSubtitlesRequestSchema = type({
  id: type('string').describe('The media id of the video the subtitles belong to.'),
  language_code: type('string').describe('The language code of the subtitles to delete.'),
  media_category: type('string').describe('The media category of the target media.'),
})

export type DeleteMediaSubtitlesRequest = typeof DeleteMediaSubtitlesRequestSchema.infer

export const DeleteMediaSubtitlesResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the subtitles were deleted.'),
})

export type DeleteMediaSubtitlesResponseData = typeof DeleteMediaSubtitlesResponseDataSchema.infer

export const DeleteMediaSubtitlesResponseSchema = type({
  'data?': DeleteMediaSubtitlesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteMediaSubtitlesResponse = typeof DeleteMediaSubtitlesResponseSchema.infer

export const DeletePostDraftResponseDataSchema = type({
  deleted: type('boolean').describe("Whether the draft is gone from the user's drafts."),
})

export type DeletePostDraftResponseData = typeof DeletePostDraftResponseDataSchema.infer

export const DeletePostDraftResponseSchema = type({
  'data?': DeletePostDraftResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeletePostDraftResponse = typeof DeletePostDraftResponseSchema.infer

export const DeletePostsResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the Post was deleted.'),
})

export type DeletePostsResponseData = typeof DeletePostsResponseDataSchema.infer

export const DeletePostsResponseSchema = type({
  'data?': DeletePostsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeletePostsResponse = typeof DeletePostsResponseSchema.infer

export const DeleteScheduledBroadcastResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the scheduled broadcast was deleted.'),
})

export type DeleteScheduledBroadcastResponseData =
  typeof DeleteScheduledBroadcastResponseDataSchema.infer

export const DeleteScheduledBroadcastResponseSchema = type({
  'data?': DeleteScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteScheduledBroadcastResponse = typeof DeleteScheduledBroadcastResponseSchema.infer

export const DeleteSourceResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the source was deleted.'),
})

export type DeleteSourceResponseData = typeof DeleteSourceResponseDataSchema.infer

export const DeleteSourceResponseSchema = type({
  'data?': DeleteSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteSourceResponse = typeof DeleteSourceResponseSchema.infer

export const DeleteUserBroadcastResponseDataSchema = type({
  success: type('boolean').describe('Always `true` on success.'),
})

export type DeleteUserBroadcastResponseData = typeof DeleteUserBroadcastResponseDataSchema.infer

export const DeleteUserBroadcastResponseSchema = type({
  'data?': DeleteUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteUserBroadcastResponse = typeof DeleteUserBroadcastResponseSchema.infer

export const DeleteUserSourceResponseDataSchema = type({})

export type DeleteUserSourceResponseData = typeof DeleteUserSourceResponseDataSchema.infer

export const DeleteUserSourceResponseSchema = type({
  'data?': DeleteUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteUserSourceResponse = typeof DeleteUserSourceResponseSchema.infer

export const DeleteUsersBookmarkResponseDataSchema = type({
  bookmarked: type('boolean').describe('Whether the Post is bookmarked.'),
})

export type DeleteUsersBookmarkResponseData = typeof DeleteUsersBookmarkResponseDataSchema.infer

export const DeleteUsersBookmarkResponseSchema = type({
  'data?': DeleteUsersBookmarkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteUsersBookmarkResponse = typeof DeleteUsersBookmarkResponseSchema.infer

export const DeleteWebhooksResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the webhook configuration was deleted.'),
})

export type DeleteWebhooksResponseData = typeof DeleteWebhooksResponseDataSchema.infer

export const DeleteWebhooksResponseSchema = type({
  'data?': DeleteWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteWebhooksResponse = typeof DeleteWebhooksResponseSchema.infer

export const DeleteWebhooksStreamLinkResponseDataSchema = type({
  deleted: type('boolean').describe('Indicates whether the stream link was deleted.'),
})

export type DeleteWebhooksStreamLinkResponseData =
  typeof DeleteWebhooksStreamLinkResponseDataSchema.infer

export const DeleteWebhooksStreamLinkResponseSchema = type({
  'data?': DeleteWebhooksStreamLinkResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DeleteWebhooksStreamLinkResponse = typeof DeleteWebhooksStreamLinkResponseSchema.infer

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type DisableChatGroupInviteActionSignatures =
  typeof DisableChatGroupInviteActionSignaturesSchema.infer

export const DisableChatGroupInviteRequestSchema = type({
  'action_signatures?': type(DisableChatGroupInviteActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type DisableChatGroupInviteRequest = typeof DisableChatGroupInviteRequestSchema.infer

export const DisableChatGroupInviteResponseDataSchema = type({
  disabled: type('boolean').describe('Whether the invite link was turned off.'),
})

export type DisableChatGroupInviteResponseData =
  typeof DisableChatGroupInviteResponseDataSchema.infer

export const DisableChatGroupInviteResponseSchema = type({
  'data?': DisableChatGroupInviteResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type DisableChatGroupInviteResponse = typeof DisableChatGroupInviteResponseSchema.infer

export const DmEventAttachmentsSchema = type({
  'card_ids?': type('string[] | null').describe('IDs of cards attached to this Direct Message.'),
  'media_keys?': type('string[] | null').describe(
    'Media keys of media (including audio) attached to this Direct Message.',
  ),
}).describe('Media and card attachments present in this Direct Message event.')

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
}).describe(
  'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
)

export type DmEventEntities = typeof DmEventEntitiesSchema.infer

export const DmEventReferencedPostsSchema = type(
  type({ id: type('string').describe('Unique identifier of the referenced Post.') }).describe(
    'A reference from this event to a Post.',
  ),
).array()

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
})

export type DmEvent = typeof DmEventSchema.infer

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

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
})

export type EnableChatGroupInviteResponseData = typeof EnableChatGroupInviteResponseDataSchema.infer

export const EnableChatGroupInviteResponseSchema = type({
  'data?': EnableChatGroupInviteResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type EnableChatGroupInviteResponse = typeof EnableChatGroupInviteResponseSchema.infer

export const EnsureAccountRequestSchema = type({
  'metadata?': type('string')
    .and(/^[\x00-\uFFFF]*$/)
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
    ),
})

export type EnsureAccountRequest = typeof EnsureAccountRequestSchema.infer

export const EnsureAccountResponseDataSchema = type({
  account_id: type('string').describe('Unique identifier of the developer account.'),
  created: type('boolean').describe('Whether this request created the account.'),
})

export type EnsureAccountResponseData = typeof EnsureAccountResponseDataSchema.infer

export const EnsureAccountResponseSchema = type({
  'data?': EnsureAccountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type EnsureAccountResponse = typeof EnsureAccountResponseSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
})

export type Error = typeof ErrorSchema.infer

export const EvaluateCommunityNotesRequestSchema = type({
  note_text: type('string').describe('Text of the community note to evaluate.'),
  post_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the Post the note evaluates.'),
  '+': 'reject',
})

export type EvaluateCommunityNotesRequest = typeof EvaluateCommunityNotesRequestSchema.infer

export const EvaluateCommunityNotesResponseDataSchema = type({
  'claim_opinion_score?': type('number').describe(
    'The evaluated claim-opinion score for the note.',
  ),
})

export type EvaluateCommunityNotesResponseData =
  typeof EvaluateCommunityNotesResponseDataSchema.infer

export const EvaluateCommunityNotesResponseSchema = type({
  'data?': EvaluateCommunityNotesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type EvaluateCommunityNotesResponse = typeof EvaluateCommunityNotesResponseSchema.infer

export const FinalizeMediaUploadResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
})

export type FinalizeMediaUploadResponseDataImage =
  typeof FinalizeMediaUploadResponseDataImageSchema.infer

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
})

export type FinalizeMediaUploadResponseDataProcessingInfo =
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema.infer

export const FinalizeMediaUploadResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
})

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
})

export type FinalizeMediaUploadResponseData = typeof FinalizeMediaUploadResponseDataSchema.infer

export const FinalizeMediaUploadResponseSchema = type({
  'data?': FinalizeMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type FinalizeMediaUploadResponse = typeof FinalizeMediaUploadResponseSchema.infer

export const FollowListRequestSchema = type({
  list_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type FollowListRequest = typeof FollowListRequestSchema.infer

export const FollowListResponseDataSchema = type({
  following: type('boolean').describe('Whether the user is following the List.'),
})

export type FollowListResponseData = typeof FollowListResponseDataSchema.infer

export const FollowListResponseSchema = type({
  'data?': FollowListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type FollowListResponse = typeof FollowListResponseSchema.infer

export const FollowUserRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type FollowUserRequest = typeof FollowUserRequestSchema.infer

export const FollowUserResponseDataSchema = type({
  following: type('boolean').describe('Whether the source User is following the target User.'),
  pending_follow: type('boolean').describe(
    "Whether the follow request is pending the target User's approval.",
  ),
})

export type FollowUserResponseData = typeof FollowUserResponseDataSchema.infer

export const FollowUserResponseSchema = type({
  'data?': FollowUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GetAccountActivitySubscriptionCountResponseData =
  typeof GetAccountActivitySubscriptionCountResponseDataSchema.infer

export const GetAccountActivitySubscriptionCountResponseSchema = type({
  'data?': GetAccountActivitySubscriptionCountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetAccountActivitySubscriptionCountResponse =
  typeof GetAccountActivitySubscriptionCountResponseSchema.infer

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = type({
  'user_id?': type('string').describe('Subscribed user.'),
  '+': 'reject',
})

export type GetAccountActivitySubscriptionsResponseDataSubscriptions =
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema.infer

export const GetAccountActivitySubscriptionsResponseDataSchema = type({
  'application_id?': type('string').describe('App the subscriptions belong to.'),
  'subscriptions?': type(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema).array(),
  'webhook_id?': type('string').describe('Webhook receiving the subscription events.'),
  'webhook_url?': type('string').describe('URL the webhook delivers events to.'),
})

export type GetAccountActivitySubscriptionsResponseData =
  typeof GetAccountActivitySubscriptionsResponseDataSchema.infer

export const GetAccountActivitySubscriptionsResponseSchema = type({
  'data?': GetAccountActivitySubscriptionsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type GetActivitySubscriptionsResponseData =
  typeof GetActivitySubscriptionsResponseDataSchema.infer

export const GetActivitySubscriptionsResponseSchema = type({
  'data?': type(GetActivitySubscriptionsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetActivitySubscriptionsResponse = typeof GetActivitySubscriptionsResponseSchema.infer

export const GetAmplifyProgramPostsResponseDataSchema = type({
  added_at: type('string').describe('When the post was published into the program (ISO 8601).'),
  post_id: type('string').describe('Identifier of the post.'),
  'promotion_ends_at?': type('string').describe(
    'When promotion of the post ends (ISO 8601), when one was set.',
  ),
})

export type GetAmplifyProgramPostsResponseData =
  typeof GetAmplifyProgramPostsResponseDataSchema.infer

export const GetAmplifyProgramPostsResponseSchema = type({
  'data?': type(GetAmplifyProgramPostsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetAmplifyProgramPostsResponse = typeof GetAmplifyProgramPostsResponseSchema.infer

export const GetAmplifyProgramResponseDataSchema = type({
  advertiser_ids: type('string[]').describe('Advertiser account ids sponsoring the program.'),
  id: type('string').describe('Identifier of the program.'),
  name: type('string').describe('Display name of the program.'),
  publisher_ids: type('string[]').describe('User ids of the publishers enrolled in the program.'),
  state: type("'active' | 'inactive' | 'deleted'").describe(
    'Lifecycle state of the program. Only `active` programs accept posts.',
  ),
})

export type GetAmplifyProgramResponseData = typeof GetAmplifyProgramResponseDataSchema.infer

export const GetAmplifyProgramResponseSchema = type({
  'data?': GetAmplifyProgramResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetAmplifyProgramResponse = typeof GetAmplifyProgramResponseSchema.infer

export const GetAmplifyProgramsResponseDataSchema = type({
  advertiser_ids: type('string[]').describe('Advertiser account ids sponsoring the program.'),
  id: type('string').describe('Identifier of the program.'),
  name: type('string').describe('Display name of the program.'),
  publisher_ids: type('string[]').describe('User ids of the publishers enrolled in the program.'),
  state: type("'active' | 'inactive' | 'deleted'").describe(
    'Lifecycle state of the program. Only `active` programs accept posts.',
  ),
})

export type GetAmplifyProgramsResponseData = typeof GetAmplifyProgramsResponseDataSchema.infer

export const GetAmplifyProgramsResponseSchema = type({
  'data?': type(GetAmplifyProgramsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type GetBroadcastChatResponse = typeof GetBroadcastChatResponseSchema.infer

export const GetBroadcastResponseSchema = type({
  'data?': BroadcastSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetBroadcastResponse = typeof GetBroadcastResponseSchema.infer

export const GetCallResponseSchema = type({
  'data?': CallSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

export type GetChatConversationPinnedMessagesResponse =
  typeof GetChatConversationPinnedMessagesResponseSchema.infer

export const GetChatConversationResponseSchema = type({
  'data?': ChatConversationSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

export type GetChatGroupAdminRequestsResponse = typeof GetChatGroupAdminRequestsResponseSchema.infer

export const GetChatGroupInviteResponseSchema = type({
  'data?': ChatGroupInviteSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetChatGroupInviteResponse = typeof GetChatGroupInviteResponseSchema.infer

export const GetChatMessageRequestResponseSchema = type({
  'data?': ChatMessageRequestDetailSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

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
})

export type GetChatMutedUsersResponse = typeof GetChatMutedUsersResponseSchema.infer

export const GetChatSettingsResponseSchema = type({
  'data?': ChatSettingsSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetChatSettingsResponse = typeof GetChatSettingsResponseSchema.infer

export const GetCommunitiesByIdResponseSchema = type({
  'data?': CommunitySchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetCommunitiesByIdResponse = typeof GetCommunitiesByIdResponseSchema.infer

export const GetComplianceJobsByIdResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetComplianceJobsByIdResponse = typeof GetComplianceJobsByIdResponseSchema.infer

export const GetComplianceJobsResponseSchema = type({
  'data?': type(ComplianceJobSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
})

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
})

export type GetConnectionHistoryResponse = typeof GetConnectionHistoryResponseSchema.infer

export const GetDeveloperAccountResponseDataSchema = type({
  account_id: type('string').describe('Unique identifier of the developer account.'),
  created_at: type('string').describe('Creation time of the account (ISO 8601).'),
  name: type('string').describe('Display name of the developer account.'),
})

export type GetDeveloperAccountResponseData = typeof GetDeveloperAccountResponseDataSchema.infer

export const GetDeveloperAccountResponseSchema = type({
  'data?': GetDeveloperAccountResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GetDirectMessagesEventsByConversationIdResponse =
  typeof GetDirectMessagesEventsByConversationIdResponseSchema.infer

export const GetDirectMessagesEventsByIdResponseSchema = type({
  'data?': DmEventSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

export type GetDirectMessagesEventsResponse = typeof GetDirectMessagesEventsResponseSchema.infer

export const ListFollowerCountSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('The number of users who follow this List.')

export type ListFollowerCount = typeof ListFollowerCountSchema.infer

export const ListMemberCountSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('The number of members in this List.')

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
})

export type List = typeof ListSchema.infer

export const GetListsByIdResponseSchema = type({
  'data?': ListSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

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
})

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
})

export type MediaAnalytics = typeof MediaAnalyticsSchema.infer

export const GetMediaAnalyticsResponseSchema = type({
  'data?': type(MediaAnalyticsSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetMediaAnalyticsResponse = typeof GetMediaAnalyticsResponseSchema.infer

export const GetMediaByMediaKeyResponseSchema = type({
  'data?': MediaSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetMediaByMediaKeyResponse = typeof GetMediaByMediaKeyResponseSchema.infer

export const GetMediaByMediaKeysResponseSchema = type({
  'data?': type(MediaSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetMediaByMediaKeysResponse = typeof GetMediaByMediaKeysResponseSchema.infer

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = type({
  description: type('string').describe(
    'Human readable name, localized to `lang` when a translation exists.',
  ),
  id: type('number.integer').describe(
    'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
  ),
  '+': 'reject',
})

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
})

export type GetMediaLibraryCategoriesResponseDataVideoCategories =
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema.infer

export const GetMediaLibraryCategoriesResponseDataSchema = type({
  advertiser_categories: type(GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema)
    .array()
    .describe('Advertiser categories that can be blocked.'),
  video_categories: type(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema)
    .array()
    .describe('Video categories a library item can be assigned.'),
})

export type GetMediaLibraryCategoriesResponseData =
  typeof GetMediaLibraryCategoriesResponseDataSchema.infer

export const GetMediaLibraryCategoriesResponseSchema = type({
  'data?': GetMediaLibraryCategoriesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetMediaLibraryCategoriesResponse = typeof GetMediaLibraryCategoriesResponseSchema.infer

export const GetMediaUploadStatusResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
})

export type GetMediaUploadStatusResponseDataImage =
  typeof GetMediaUploadStatusResponseDataImageSchema.infer

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
})

export type GetMediaUploadStatusResponseDataProcessingInfo =
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema.infer

export const GetMediaUploadStatusResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
})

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
})

export type GetMediaUploadStatusResponseData = typeof GetMediaUploadStatusResponseDataSchema.infer

export const GetMediaUploadStatusResponseSchema = type({
  'data?': GetMediaUploadStatusResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetMediaUploadStatusResponse = typeof GetMediaUploadStatusResponseSchema.infer

export const NewsClusterPostsResultsSchema = type(
  type({ post_id: type('string').describe('Unique identifier of the Post.') }).describe(
    "A Post belonging to this news story's cluster.",
  ),
).array()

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
})

export type News = typeof NewsSchema.infer

export const GetNewsResponseSchema = type({
  'data?': NewsSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetNewsResponse = typeof GetNewsResponseSchema.infer

export const GetPostDraftsResponseDataMediaSchema = type({
  media_ids: type('string[]').describe('Media IDs attached to the Post, in order.'),
  'tagged_user_ids?': type('string[]').describe('IDs of the users tagged in any of the media.'),
  '+': 'reject',
})

export type GetPostDraftsResponseDataMedia = typeof GetPostDraftsResponseDataMediaSchema.infer

export const GetPostDraftsResponseDataReplySchema = type({
  'exclude_reply_user_ids?': type('string[]').describe(
    'IDs of the users the reply does not mention.',
  ),
  in_reply_to_tweet_id: type('string').describe('The ID of the Post the draft replies to.'),
  '+': 'reject',
})

export type GetPostDraftsResponseDataReply = typeof GetPostDraftsResponseDataReplySchema.infer

export const GetPostDraftsResponseDataThreadMediaSchema = type({
  media_ids: type('string[]').describe('Media IDs attached to the Post, in order.'),
  'tagged_user_ids?': type('string[]').describe('IDs of the users tagged in any of the media.'),
  '+': 'reject',
})

export type GetPostDraftsResponseDataThreadMedia =
  typeof GetPostDraftsResponseDataThreadMediaSchema.infer

export const GetPostDraftsResponseDataThreadSchema = type({
  'media?': GetPostDraftsResponseDataThreadMediaSchema.describe('Media attached to the Post.'),
  'quote_tweet_id?': type('string').describe('The ID of the Post this Post quotes.'),
  text: type('string').describe('The text of the Post. Empty when it only has media.'),
  '+': 'reject',
})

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
})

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
})

export type GetPostDraftsResponse = typeof GetPostDraftsResponseSchema.infer

export const GetPostsAnalyticsResponseSchema = type({
  'data?': type(AnalyticsSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetPostsAnalyticsResponse = typeof GetPostsAnalyticsResponseSchema.infer

export const GetPostsByIdResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

export type GetPostsByIdsResponse = typeof GetPostsByIdsResponseSchema.infer

export const GetPostsCountsAllResponseDataSchema = type({
  end: type('string').describe('End of the count bucket (exclusive), RFC 3339.'),
  post_count: type('number.integer').describe('Number of Posts in the bucket.'),
  start: type('string').describe('Start of the count bucket (inclusive), RFC 3339.'),
})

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
})

export type GetPostsCountsAllResponse = typeof GetPostsCountsAllResponseSchema.infer

export const GetPostsCountsRecentResponseDataSchema = type({
  end: type('string').describe('End of the count bucket (exclusive), RFC 3339.'),
  post_count: type('number.integer').describe('Number of Posts in the bucket.'),
  start: type('string').describe('Start of the count bucket (inclusive), RFC 3339.'),
})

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
})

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
})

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
})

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
})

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
})

export type GetPostsRepostsResponse = typeof GetPostsRepostsResponseSchema.infer

export const GetRegionResponseSchema = type({
  region: type("'us-east-1' | 'us-west-2'").describe(
    'Ingest region. Pass it as `region` when creating a stream source.',
  ),
})

export type GetRegionResponse = typeof GetRegionResponseSchema.infer

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = type({
  'client_app_id?': type('string').describe('Unique identifier of the client application.'),
  rule_count: type('number.integer').describe(
    'Number of rules configured for the client application.',
  ),
  '+': 'reject',
})

export type GetRuleCountsResponseDataAllProjectClientApps =
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema.infer

export const GetRuleCountsResponseDataClientAppRulesCountSchema = type({
  'client_app_id?': type('string').describe('Unique identifier of the client application.'),
  rule_count: type('number.integer').describe(
    'Number of rules configured for the client application.',
  ),
  '+': 'reject',
})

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
})

export type GetRuleCountsResponseData = typeof GetRuleCountsResponseDataSchema.infer

export const GetRuleCountsResponseSchema = type({
  'data?': GetRuleCountsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetRuleCountsResponse = typeof GetRuleCountsResponseSchema.infer

export const GetRulesResponseDataSchema = type({
  'id?': type('string').describe('Unique identifier of the rule.'),
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  'value?': type('string').describe("The rule's filter expression."),
})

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
})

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
})

export type GetScheduledBroadcastResponseData = typeof GetScheduledBroadcastResponseDataSchema.infer

export const GetScheduledBroadcastResponseSchema = type({
  'data?': GetScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetScheduledBroadcastResponse = typeof GetScheduledBroadcastResponseSchema.infer

export const ScheduledCallInviteesSchema = type(
  type({
    id: type('string').describe('X user id of the invitee.'),
    response: type('string').describe('accepted, declined, tentative, or none for no answer yet.'),
  }).describe('Someone invited to a scheduled call, other than the organizer.'),
)
  .array()
  .describe('Everyone invited, except the organizer. Not set for linked calendars.')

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
})

export type ScheduledCall = typeof ScheduledCallSchema.infer

export const GetScheduledCallResponseSchema = type({
  'data?': ScheduledCallSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

export type GetSourceResponseData = typeof GetSourceResponseDataSchema.infer

export const GetSourceResponseSchema = type({
  'data?': GetSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetSourceResponse = typeof GetSourceResponseSchema.infer

export const GetSourceStreamKeyResponseDataSchema = type({
  id: type('string').describe('Source id.'),
  stream_key: type('string').describe(
    'Stream key. A credential: anyone with it can stream to the source.',
  ),
})

export type GetSourceStreamKeyResponseData = typeof GetSourceStreamKeyResponseDataSchema.infer

export const GetSourceStreamKeyResponseSchema = type({
  'data?': GetSourceStreamKeyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GetSpacesBuyersResponse = typeof GetSpacesBuyersResponseSchema.infer

export const SpaceHostIdsSchema = type('string[]').describe(
  'A list of unique identifiers of the Users who host this Space.',
)

export type SpaceHostIds = typeof SpaceHostIdsSchema.infer

export const SpaceInvitedUserIdsSchema = type('string[]').describe(
  'A list of unique identifiers of the Users invited to this Space.',
)

export type SpaceInvitedUserIds = typeof SpaceInvitedUserIdsSchema.infer

export const SpaceSpeakerIdsSchema = type('string[]').describe(
  'A list of unique identifiers of the Users who are speakers in this Space.',
)

export type SpaceSpeakerIds = typeof SpaceSpeakerIdsSchema.infer

export const SpaceTopicIdsSchema = type('string[]').describe(
  'A list of unique identifiers of the Topics associated with this Space.',
)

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
})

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
})

export type GetSpacesByCreatorIdsResponse = typeof GetSpacesByCreatorIdsResponseSchema.infer

export const GetSpacesByIdResponseSchema = type({
  'data?': SpaceSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

export type GetSpacesByIdResponse = typeof GetSpacesByIdResponseSchema.infer

export const GetSpacesByIdsResponseSchema = type({
  'data?': type(SpaceSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

export type GetSpacesPostsResponse = typeof GetSpacesPostsResponseSchema.infer

export const TrendSchema = type({ 'trend_name?': 'string', 'tweet_count?': 'number.integer' })

export type Trend = typeof TrendSchema.infer

export const GetTrendsByWoeidResponseSchema = type({
  'data?': type(TrendSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({ 'location?': type({}) }),
})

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
})

export type TrendLocation = typeof TrendLocationSchema.infer

export const GetTrendsLocationsResponseSchema = type({
  'data?': type(TrendLocationSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetTrendsLocationsResponse = typeof GetTrendsLocationsResponseSchema.infer

export const PersonalizedTrendSchema = type({
  'category?': 'string',
  'post_count?': 'string',
  'trend_name?': 'string',
  'trending_since?': 'string',
})

export type PersonalizedTrend = typeof PersonalizedTrendSchema.infer

export const GetTrendsPersonalizedTrendsResponseSchema = type({
  'data?': type(PersonalizedTrendSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetTrendsPersonalizedTrendsResponse =
  typeof GetTrendsPersonalizedTrendsResponseSchema.infer

export const GetUsageCreditsResponseDataFreeGrantsSchema = type({
  amount: type('number').describe('USD remaining in this free grant.'),
  'expires_at?': type('string').describe(
    'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
  ),
  '+': 'reject',
})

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
})

export type GetUsageCreditsResponseData = typeof GetUsageCreditsResponseDataSchema.infer

export const GetUsageCreditsResponseSchema = type({
  'data?': GetUsageCreditsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
}).describe("Project-level daily Post usage for the caller's project.")

export type UsageDailyProjectUsage = typeof UsageDailyProjectUsageSchema.infer

export const UsageSchema = type({
  'cap_reset_day?': 'number.integer',
  'daily_client_app_usage?': UsageDailyClientAppUsageSchema,
  'daily_project_usage?': UsageDailyProjectUsageSchema,
  'project_cap?': 'string',
  'project_id?': 'string',
  'project_usage?': 'string',
})

export type Usage = typeof UsageSchema.infer

export const GetUsageResponseSchema = type({
  'data?': UsageSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GetUserBroadcastResponseDataBroadcast =
  typeof GetUserBroadcastResponseDataBroadcastSchema.infer

export const GetUserBroadcastResponseDataSchema = type({
  broadcast: GetUserBroadcastResponseDataBroadcastSchema,
})

export type GetUserBroadcastResponseData = typeof GetUserBroadcastResponseDataSchema.infer

export const GetUserBroadcastResponseSchema = type({
  'data?': GetUserBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GetUserBroadcastResponse = typeof GetUserBroadcastResponseSchema.infer

export const GetUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

export type GetUserSourceResponseDataSourceCreationOrigin =
  typeof GetUserSourceResponseDataSourceCreationOriginSchema.infer

export const GetUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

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
})

export type GetUserSourceResponseDataSource = typeof GetUserSourceResponseDataSourceSchema.infer

export const GetUserSourceResponseDataSchema = type({
  source: GetUserSourceResponseDataSourceSchema,
})

export type GetUserSourceResponseData = typeof GetUserSourceResponseDataSchema.infer

export const GetUserSourceResponseSchema = type({
  'data?': GetUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type GetUsersBlockingResponse = typeof GetUsersBlockingResponseSchema.infer

export const GetUsersBookmarkFoldersResponseDataSchema = type({
  id: type('string').describe('Unique identifier of the bookmark folder.'),
  name: type('string').describe('Display name of the bookmark folder.'),
})

export type GetUsersBookmarkFoldersResponseData =
  typeof GetUsersBookmarkFoldersResponseDataSchema.infer

export const GetUsersBookmarkFoldersResponseSchema = type({
  'data?': type(GetUsersBookmarkFoldersResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetUsersBookmarkFoldersResponse = typeof GetUsersBookmarkFoldersResponseSchema.infer

export const GetUsersBookmarksByFolderIdResponseSchema = type({
  'data?': type(type({ id: PostIdSchema }))
    .array()
    .describe('The Posts in this bookmark folder, by ID.'),
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GetUsersBookmarksResponse = typeof GetUsersBookmarksResponseSchema.infer

export const GetUsersByIdResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

export type GetUsersByIdResponse = typeof GetUsersByIdResponseSchema.infer

export const GetUsersByIdsResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

export type GetUsersByIdsResponse = typeof GetUsersByIdsResponseSchema.infer

export const GetUsersByUsernameResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

export type GetUsersByUsernameResponse = typeof GetUsersByUsernameResponseSchema.infer

export const GetUsersByUsernamesResponseSchema = type({
  'data?': type(UserSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type GetUsersMeFollowingResponse = typeof GetUsersMeFollowingResponseSchema.infer

export const GetUsersMeResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(ProblemSchema).array(),
  'includes?': ExpansionsSchema,
})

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
})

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
})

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
})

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
})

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
})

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
})

export type PublicKey = typeof PublicKeySchema.infer

export const GetUsersPublicKeyResponseSchema = type({
  'data?': type(PublicKeySchema).array(),
  'errors?': type(ProblemSchema).array(),
})

export type GetUsersPublicKeyResponse = typeof GetUsersPublicKeyResponseSchema.infer

export const GetUsersPublicKeysResponseSchema = type({
  'data?': type(PublicKeySchema).array(),
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type GetUsersTimelineResponse = typeof GetUsersTimelineResponseSchema.infer

export const WebhookConfigSchema = type({
  'created_at?': 'string',
  'id?': 'string',
  'url?': 'string',
  'valid?': 'boolean',
})

export type WebhookConfig = typeof WebhookConfigSchema.infer

export const GetWebhooksResponseSchema = type({
  'data?': type(WebhookConfigSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
})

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
})

export type GetWebhooksStreamLinksResponseData =
  typeof GetWebhooksStreamLinksResponseDataSchema.infer

export const GetWebhooksStreamLinksResponseSchema = type({
  'data?': type(GetWebhooksStreamLinksResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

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
})

export type GoLiveScheduledBroadcastResponseData =
  typeof GoLiveScheduledBroadcastResponseDataSchema.infer

export const GoLiveScheduledBroadcastResponseSchema = type({
  'data?': GoLiveScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type GoLiveScheduledBroadcastResponse = typeof GoLiveScheduledBroadcastResponseSchema.infer

export const HidePostsReplyRequestSchema = type({
  hidden: type('boolean').describe('Whether the reply should be hidden.'),
  '+': 'reject',
})

export type HidePostsReplyRequest = typeof HidePostsReplyRequestSchema.infer

export const HidePostsReplyResponseDataSchema = type({
  'hidden?': type('boolean').describe('Whether the reply is hidden.'),
})

export type HidePostsReplyResponseData = typeof HidePostsReplyResponseDataSchema.infer

export const HidePostsReplyResponseSchema = type({
  'data?': HidePostsReplyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type HidePostsReplyResponse = typeof HidePostsReplyResponseSchema.infer

export const InitializeChatGroupResponseDataSchema = type({
  conversation_id: type('string').describe('Unique ID for the new group conversation.'),
})

export type InitializeChatGroupResponseData = typeof InitializeChatGroupResponseDataSchema.infer

export const InitializeChatGroupResponseSchema = type({
  'data?': InitializeChatGroupResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type InitializeMediaUploadRequest = typeof InitializeMediaUploadRequestSchema.infer

export const InitializeMediaUploadResponseDataSchema = type({
  'expires_after_secs?': type('number.integer').describe(
    'Seconds until the upload session expires.',
  ),
  id: type('string').describe('Unique identifier of the upload session.'),
  'media_key?': type('string').describe('The media key for the uploaded media.'),
})

export type InitializeMediaUploadResponseData = typeof InitializeMediaUploadResponseDataSchema.infer

export const InitializeMediaUploadResponseSchema = type({
  'data?': InitializeMediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type InitializeMediaUploadResponse = typeof InitializeMediaUploadResponseSchema.infer

export const JoinCallMediaAudioSchema = type({
  'encoding?': type("'pcm16'").describe(
    'Audio encoding on the media WebSocket (PCM16 little-endian mono).',
  ),
  'sample_rate?': type('number.integer').describe('8000, 16000, 24000 (default) or 48000.'),
  '+': 'reject',
})

export type JoinCallMediaAudio = typeof JoinCallMediaAudioSchema.infer

export const JoinCallMediaSchema = type({
  'audio?': JoinCallMediaAudioSchema.describe('The audio format your agent sends and receives.'),
  'type?': type("'websocket'").describe(
    'websocket (default): your agent over the media WebSocket.',
  ),
  '+': 'reject',
})

export type JoinCallMedia = typeof JoinCallMediaSchema.infer

export const JoinCallRequestSchema = type({
  'media?': JoinCallMediaSchema.describe('The media session to start.'),
  '+': 'reject',
})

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
})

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
})

export type JoinCallResponseData = typeof JoinCallResponseDataSchema.infer

export const JoinCallResponseSchema = type({
  'data?': JoinCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type JoinCallResponse = typeof JoinCallResponseSchema.infer

export const LeaveCallResponseDataSchema = type({
  'left?': type('boolean').describe('Whether the user left the call.'),
  '+': 'reject',
})

export type LeaveCallResponseData = typeof LeaveCallResponseDataSchema.infer

export const LeaveCallResponseSchema = type({
  'data?': LeaveCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type LeaveCallResponse = typeof LeaveCallResponseSchema.infer

export const UnlikeComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  favorite: type({ id: PostIdSchema, user_id: UserIdSchema }),
})

export type UnlikeComplianceSchema = typeof UnlikeComplianceSchemaSchema.infer

export const LikeComplianceSchemaSchema = type({ delete: UnlikeComplianceSchemaSchema })

export type LikeComplianceSchema = typeof LikeComplianceSchemaSchema.infer

export const LikePostRequestSchema = type({
  tweet_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type LikePostRequest = typeof LikePostRequestSchema.infer

export const LikePostResponseDataSchema = type({
  liked: type('boolean').describe('Whether the User likes the Post.'),
})

export type LikePostResponseData = typeof LikePostResponseDataSchema.infer

export const LikePostResponseSchema = type({
  'data?': LikePostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type ListBroadcastsResponse = typeof ListBroadcastsResponseSchema.infer

export const ListIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a List')

export type ListId = typeof ListIdSchema.infer

export const ListLiveCategoriesResponseDataSchema = type({
  id: type('string').describe(
    'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
  ),
  name: type('string').describe('Display name, e.g. `Gaming`. Can change.'),
})

export type ListLiveCategoriesResponseData = typeof ListLiveCategoriesResponseDataSchema.infer

export const ListLiveCategoriesResponseSchema = type({
  'data?': type(ListLiveCategoriesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
})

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
})

export type ListScheduledBroadcastsResponseData =
  typeof ListScheduledBroadcastsResponseDataSchema.infer

export const ListScheduledBroadcastsResponseSchema = type({
  'data?': type(ListScheduledBroadcastsResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type ListSourcesResponseData = typeof ListSourcesResponseDataSchema.infer

export const ListSourcesResponseSchema = type({
  'data?': type(ListSourcesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
})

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
})

export type ListUserBroadcastsResponseDataBroadcasts =
  typeof ListUserBroadcastsResponseDataBroadcastsSchema.infer

export const ListUserBroadcastsResponseDataNextTokenSchema = type({
  offset: type('string').describe('Pass as `pagination_token` to read the next page.'),
  '+': 'reject',
})

export type ListUserBroadcastsResponseDataNextToken =
  typeof ListUserBroadcastsResponseDataNextTokenSchema.infer

export const ListUserBroadcastsResponseDataSchema = type({
  broadcasts: type(ListUserBroadcastsResponseDataBroadcastsSchema).array(),
  'next_token?': ListUserBroadcastsResponseDataNextTokenSchema,
})

export type ListUserBroadcastsResponseData = typeof ListUserBroadcastsResponseDataSchema.infer

export const ListUserBroadcastsResponseSchema = type({
  'data?': ListUserBroadcastsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ListUserBroadcastsResponse = typeof ListUserBroadcastsResponseSchema.infer

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

export type ListUserSourcesResponseDataSourcesCreationOrigin =
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema.infer

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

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
})

export type ListUserSourcesResponseDataSources =
  typeof ListUserSourcesResponseDataSourcesSchema.infer

export const ListUserSourcesResponseDataSchema = type({
  sources: type(ListUserSourcesResponseDataSourcesSchema).array(),
})

export type ListUserSourcesResponseData = typeof ListUserSourcesResponseDataSchema.infer

export const ListUserSourcesResponseSchema = type({
  'data?': ListUserSourcesResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ListUserSourcesResponse = typeof ListUserSourcesResponseSchema.infer

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type MarkChatConversationReadActionSignatures =
  typeof MarkChatConversationReadActionSignaturesSchema.infer

export const MarkChatConversationReadRequestSchema = type({
  'action_signatures?': type(MarkChatConversationReadActionSignaturesSchema)
    .array()
    .describe(
      'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
    ),
})

export type MarkChatConversationReadRequest = typeof MarkChatConversationReadRequestSchema.infer

export const MarkChatConversationReadResponseDataSchema = type({
  success: type('boolean').describe('Whether the conversation was marked read.'),
})

export type MarkChatConversationReadResponseData =
  typeof MarkChatConversationReadResponseDataSchema.infer

export const MarkChatConversationReadResponseSchema = type({
  'data?': MarkChatConversationReadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type MarkChatConversationReadResponse = typeof MarkChatConversationReadResponseSchema.infer

export const MarkChatConversationUnreadResponseDataSchema = type({
  success: type('boolean').describe('Whether the conversation was marked unread.'),
})

export type MarkChatConversationUnreadResponseData =
  typeof MarkChatConversationUnreadResponseDataSchema.infer

export const MarkChatConversationUnreadResponseSchema = type({
  'data?': MarkChatConversationUnreadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type MarkChatConversationUnreadResponse =
  typeof MarkChatConversationUnreadResponseSchema.infer

export const MediaIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Media')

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
})

export type MediaUploadRequest = typeof MediaUploadRequestSchema.infer

export const MediaUploadResponseDataImageSchema = type({
  'h?': type('number.integer').describe('Height in pixels.'),
  'image_type?': type('string').describe('MIME type of the uploaded image.'),
  'w?': type('number.integer').describe('Width in pixels.'),
  '+': 'reject',
})

export type MediaUploadResponseDataImage = typeof MediaUploadResponseDataImageSchema.infer

export const MediaUploadResponseDataProcessingInfoSchema = type({
  'check_after_secs?': type('number.integer').describe(
    'Seconds to wait before polling status again.',
  ),
  'progress_percent?': type('number.integer').describe('Processing completion percentage.'),
  'state?': type('string').describe('Processing state (pending, in_progress, failed, succeeded).'),
  '+': 'reject',
})

export type MediaUploadResponseDataProcessingInfo =
  typeof MediaUploadResponseDataProcessingInfoSchema.infer

export const MediaUploadResponseDataVideoSchema = type({
  'video_type?': type('string').describe('MIME type of the processed video.'),
  '+': 'reject',
})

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
})

export type MediaUploadResponseData = typeof MediaUploadResponseDataSchema.infer

export const MediaUploadResponseSchema = type({
  'data?': MediaUploadResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type MuteBroadcastChatUserRequest = typeof MuteBroadcastChatUserRequestSchema.infer

export const MuteBroadcastChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
})

export type MuteBroadcastChatUserResponseData = typeof MuteBroadcastChatUserResponseDataSchema.infer

export const MuteBroadcastChatUserResponseSchema = type({
  'data?': MuteBroadcastChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type MuteBroadcastChatUserResponse = typeof MuteBroadcastChatUserResponseSchema.infer

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type MuteChatConversationActionSignatures =
  typeof MuteChatConversationActionSignaturesSchema.infer

export const MuteChatConversationRequestSchema = type({
  'action_signatures?': type(MuteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type MuteChatConversationRequest = typeof MuteChatConversationRequestSchema.infer

export const MuteChatConversationResponseDataSchema = type({
  muted: type('boolean').describe('Whether the conversation is muted for the authenticated user.'),
})

export type MuteChatConversationResponseData = typeof MuteChatConversationResponseDataSchema.infer

export const MuteChatConversationResponseSchema = type({
  'data?': MuteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type MuteChatUserRequest = typeof MuteChatUserRequestSchema.infer

export const MuteChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
})

export type MuteChatUserResponseData = typeof MuteChatUserResponseDataSchema.infer

export const MuteChatUserResponseSchema = type({
  'data?': MuteChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type MuteChatUserResponse = typeof MuteChatUserResponseSchema.infer

export const MuteUserRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type MuteUserRequest = typeof MuteUserRequestSchema.infer

export const MuteUserResponseDataSchema = type({
  muting: type('boolean').describe('Whether the source User is muting the target User.'),
})

export type MuteUserResponseData = typeof MuteUserResponseDataSchema.infer

export const MuteUserResponseSchema = type({
  'data?': MuteUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
}).describe("Details about the Community Note's content, classification and source.")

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
}).describe('Per-model scoring breakdown for the Community Note.')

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
}).describe('AI evaluation results for the Community Note (returned in test mode).')

export type NoteTestResult = typeof NoteTestResultSchema.infer

export const NoteSchema = type({
  'id?': 'string',
  'info?': NoteInfoSchema,
  'scoring_status?': NoteScoringStatusSchema,
  'status?': 'string',
  'test_result?': NoteTestResultSchema,
})

export type Note = typeof NoteSchema.infer

export const NoteIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a Note')

export type NoteId = typeof NoteIdSchema.infer

export const PinListRequestSchema = type({
  list_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type PinListRequest = typeof PinListRequestSchema.infer

export const PinListResponseDataSchema = type({
  pinned: type('boolean').describe(
    'Indicates whether the List is pinned by the authenticated user.',
  ),
})

export type PinListResponseData = typeof PinListResponseDataSchema.infer

export const PinListResponseSchema = type({
  'data?': PinListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type PinListResponse = typeof PinListResponseSchema.infer

export const PostComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': PostIdSchema,
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
})

export type PostComplianceSchema = typeof PostComplianceSchemaSchema.infer

export const PostDeleteComplianceSchemaSchema = type({ delete: PostComplianceSchemaSchema })

export type PostDeleteComplianceSchema = typeof PostDeleteComplianceSchemaSchema.infer

export const PostTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': PostIdSchema,
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
})

export type PostTakedownComplianceSchema = typeof PostTakedownComplianceSchemaSchema.infer

export const PostWithheldComplianceSchemaSchema = type({
  withheld: PostTakedownComplianceSchemaSchema,
})

export type PostWithheldComplianceSchema = typeof PostWithheldComplianceSchemaSchema.infer

export const PostDropComplianceSchemaSchema = type({ drop: PostComplianceSchemaSchema })

export type PostDropComplianceSchema = typeof PostDropComplianceSchemaSchema.infer

export const PostUndropComplianceSchemaSchema = type({ undrop: PostComplianceSchemaSchema })

export type PostUndropComplianceSchema = typeof PostUndropComplianceSchemaSchema.infer

export const PostEditComplianceObjectSchemaSchema = type({
  edit_tweet_ids: type(type(PostIdSchema).array()).and(type('unknown[] >= 1')),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  initial_tweet_id: PostIdSchema,
  tweet: type({ id: PostIdSchema }),
})

export type PostEditComplianceObjectSchema = typeof PostEditComplianceObjectSchemaSchema.infer

export const PostEditComplianceSchemaSchema = type({
  tweet_edit: PostEditComplianceObjectSchemaSchema,
})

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
})

export type PostNotice = typeof PostNoticeSchema.infer

export const PostNoticeSchemaSchema = type({ public_tweet_notice: PostNoticeSchema })

export type PostNoticeSchema = typeof PostNoticeSchemaSchema.infer

export const PostUnviewableSchema = type({
  application: type('string').describe(
    'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  ),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  tweet: type({ author_id: UserIdSchema, id: PostIdSchema }),
})

export type PostUnviewable = typeof PostUnviewableSchema.infer

export const PostUnviewableSchemaSchema = type({ public_tweet_unviewable: PostUnviewableSchema })

export type PostUnviewableSchema = typeof PostUnviewableSchemaSchema.infer

export const PostLabelDataSchema = type(PostNoticeSchemaSchema)
  .or(PostUnviewableSchemaSchema)
  .describe('Tweet label data.')

export type PostLabelData = typeof PostLabelDataSchema.infer

export const PublicKeyIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a PublicKey')

export type PublicKeyId = typeof PublicKeyIdSchema.infer

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type RejectChatGroupAdminRequestActionSignatures =
  typeof RejectChatGroupAdminRequestActionSignaturesSchema.infer

export const RejectChatGroupAdminRequestRequestSchema = type({
  'action_signatures?': type(RejectChatGroupAdminRequestActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type RejectChatGroupAdminRequestRequest =
  typeof RejectChatGroupAdminRequestRequestSchema.infer

export const RejectChatGroupAdminRequestResponseDataSchema = type({
  rejected: type('boolean').describe('Whether the admin request was rejected.'),
})

export type RejectChatGroupAdminRequestResponseData =
  typeof RejectChatGroupAdminRequestResponseDataSchema.infer

export const RejectChatGroupAdminRequestResponseSchema = type({
  'data?': RejectChatGroupAdminRequestResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RejectChatGroupAdminRequestResponse =
  typeof RejectChatGroupAdminRequestResponseSchema.infer

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type RejectChatGroupJoinRequestsRequest =
  typeof RejectChatGroupJoinRequestsRequestSchema.infer

export const RejectChatGroupJoinRequestsResponseDataSchema = type({
  rejected: type('boolean').describe('Whether the join requests were rejected.'),
})

export type RejectChatGroupJoinRequestsResponseData =
  typeof RejectChatGroupJoinRequestsResponseDataSchema.infer

export const RejectChatGroupJoinRequestsResponseSchema = type({
  'data?': RejectChatGroupJoinRequestsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RejectChatGroupJoinRequestsResponse =
  typeof RejectChatGroupJoinRequestsResponseSchema.infer

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type RemoveChatGroupAdminsRequest = typeof RemoveChatGroupAdminsRequestSchema.infer

export const RemoveChatGroupAdminsResponseDataSchema = type({
  removed: type('boolean').describe('Whether the admins were removed.'),
})

export type RemoveChatGroupAdminsResponseData = typeof RemoveChatGroupAdminsResponseDataSchema.infer

export const RemoveChatGroupAdminsResponseSchema = type({
  'data?': RemoveChatGroupAdminsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RemoveChatGroupAdminsResponse = typeof RemoveChatGroupAdminsResponseSchema.infer

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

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
})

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
})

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
})

export type RemoveChatGroupMembersRequest = typeof RemoveChatGroupMembersRequestSchema.infer

export const RemoveChatGroupMembersResponseDataSchema = type({
  removed: type('boolean').describe('Whether the members were removed.'),
})

export type RemoveChatGroupMembersResponseData =
  typeof RemoveChatGroupMembersResponseDataSchema.infer

export const RemoveChatGroupMembersResponseSchema = type({
  'data?': RemoveChatGroupMembersResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RemoveChatGroupMembersResponse = typeof RemoveChatGroupMembersResponseSchema.infer

export const RemoveChatModeratorResponseDataSchema = type({
  moderator_user_ids: type('string[]').describe(
    'The user IDs currently appointed as chat moderators.',
  ),
})

export type RemoveChatModeratorResponseData = typeof RemoveChatModeratorResponseDataSchema.infer

export const RemoveChatModeratorResponseSchema = type({
  'data?': RemoveChatModeratorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RemoveChatModeratorResponse = typeof RemoveChatModeratorResponseSchema.infer

export const RemoveListsMemberByUserIdResponseDataSchema = type({
  is_member: type('boolean').describe('Indicates whether the user is a member of the List.'),
})

export type RemoveListsMemberByUserIdResponseData =
  typeof RemoveListsMemberByUserIdResponseDataSchema.infer

export const RemoveListsMemberByUserIdResponseSchema = type({
  'data?': RemoveListsMemberByUserIdResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RemoveListsMemberByUserIdResponse = typeof RemoveListsMemberByUserIdResponseSchema.infer

export const RemoveMediaFromLibraryRequestSchema = type({})

export type RemoveMediaFromLibraryRequest = typeof RemoveMediaFromLibraryRequestSchema.infer

export const RemoveMediaFromLibraryResponseDataSchema = type({
  deleted: type('boolean').describe('Whether the library item was removed.'),
})

export type RemoveMediaFromLibraryResponseData =
  typeof RemoveMediaFromLibraryResponseDataSchema.infer

export const RemoveMediaFromLibraryResponseSchema = type({
  'data?': RemoveMediaFromLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RemoveMediaFromLibraryResponse = typeof RemoveMediaFromLibraryResponseSchema.infer

export const RepostPostRequestSchema = type({
  tweet_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type RepostPostRequest = typeof RepostPostRequestSchema.infer

export const RepostPostResponseDataSchema = type({
  rest_id: type('string').describe('The ID of the reposted Post.'),
  retweeted: type('boolean').describe('Indicates whether the user reposted the Post.'),
})

export type RepostPostResponseData = typeof RepostPostResponseDataSchema.infer

export const RepostPostResponseSchema = type({
  'data?': RepostPostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type RespondToScheduledCallRequest = typeof RespondToScheduledCallRequestSchema.infer

export const RespondToScheduledCallResponseDataSchema = type({
  'response?': type('string').describe('The answer now on the invitation.'),
  '+': 'reject',
})

export type RespondToScheduledCallResponseData =
  typeof RespondToScheduledCallResponseDataSchema.infer

export const RespondToScheduledCallResponseSchema = type({
  'data?': RespondToScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RespondToScheduledCallResponse = typeof RespondToScheduledCallResponseSchema.infer

export const RevokeBotTokenResponseDataSchema = type({
  revoked: type('boolean').describe("Whether the bot's token was revoked."),
})

export type RevokeBotTokenResponseData = typeof RevokeBotTokenResponseDataSchema.infer

export const RevokeBotTokenResponseSchema = type({
  'data?': RevokeBotTokenResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RevokeBotTokenResponse = typeof RevokeBotTokenResponseSchema.infer

export const RotateBotTokenRequestSchema = type({
  'scopes?': type('string[]').describe(
    'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
  ),
  '+': 'reject',
})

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
})

export type RotateBotTokenResponseData = typeof RotateBotTokenResponseDataSchema.infer

export const RotateBotTokenResponseSchema = type({
  'data?': RotateBotTokenResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type RotateBotTokenResponse = typeof RotateBotTokenResponseSchema.infer

export const RuleIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of this rule.')

export type RuleId = typeof RuleIdSchema.infer

export const RuleTagSchema = type('string').describe(
  'A tag meant for the labeling of user provided rules.',
)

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
).array()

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
}).describe('A count of filtered-stream rules for a single client application.')

export type RulesCountClientAppRulesCount = typeof RulesCountClientAppRulesCountSchema.infer

export const RulesCountSchema = type({
  'all_project_client_apps?': RulesCountAllProjectClientAppsSchema,
  'cap_per_client_app?': 'string',
  'cap_per_project?': 'string',
  'client_app_rules_count?': RulesCountClientAppRulesCountSchema,
  'project_rules_count?': 'string',
})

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
})

export type ScheduleCallRequest = typeof ScheduleCallRequestSchema.infer

export const ScheduleCallResponseDataInviteesSchema = type({
  'id?': type('string').describe('X user id of the invitee.'),
  'response?': type('string').describe('accepted, declined, tentative, or none for no answer yet.'),
  '+': 'reject',
})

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
})

export type ScheduleCallResponseData = typeof ScheduleCallResponseDataSchema.infer

export const ScheduleCallResponseSchema = type({
  'data?': ScheduleCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ScheduleCallResponse = typeof ScheduleCallResponseSchema.infer

export const SearchCommunitiesResponseSchema = type({
  'data?': type(CommunitySchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'next_token?': type('string').describe('Pagination token for the next page of results.'),
  }),
})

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
})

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
})

export type SearchEligiblePostsResponse = typeof SearchEligiblePostsResponseSchema.infer

export const SearchNewsResponseSchema = type({
  'data?': type(NewsSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({
    'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of items in the data array.',
    ),
  }),
})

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
})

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
})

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
})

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
})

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
})

export type SendBroadcastChatRequest = typeof SendBroadcastChatRequestSchema.infer

export const SendBroadcastChatResponseDataSchema = type({
  success: type('boolean').describe('Whether the chat message was sent.'),
  timestamp: type('string').describe('Server timestamp of the message, in nanoseconds.'),
})

export type SendBroadcastChatResponseData = typeof SendBroadcastChatResponseDataSchema.infer

export const SendBroadcastChatResponseSchema = type({
  'data?': SendBroadcastChatResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type SendBroadcastChatResponse = typeof SendBroadcastChatResponseSchema.infer

export const SendChatMessageContentMessageSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the message.'),
  '+': 'reject',
})

export type SendChatMessageContentMessage = typeof SendChatMessageContentMessageSchema.infer

export const SendChatMessageContentReactionAddSchema = type({
  emoji: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Emoji of the reaction.'),
  event_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the message event the reaction is on.'),
  '+': 'reject',
})

export type SendChatMessageContentReactionAdd = typeof SendChatMessageContentReactionAddSchema.infer

export const SendChatMessageContentReactionRemoveSchema = type({
  emoji: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Emoji of the reaction.'),
  event_id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('ID of the message event the reaction is on.'),
  '+': 'reject',
})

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
})

export type SendChatMessageContent = typeof SendChatMessageContentSchema.infer

export const SendChatMessageRequestSchema = type('unknown | unknown').describe(
  'At least one of `encoded_message_create_event`, `content` is required.',
)

export type SendChatMessageRequest = typeof SendChatMessageRequestSchema.infer

export const SendChatMessageResponseDataSchema = type({
  encoded_message_event: type('string').describe(
    'Base64-encoded Thrift message event for the sent message.',
  ),
})

export type SendChatMessageResponseData = typeof SendChatMessageResponseDataSchema.infer

export const SendChatMessageResponseSchema = type({
  'data?': SendChatMessageResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type SendChatMessageResponse = typeof SendChatMessageResponseSchema.infer

export const SendChatTypingIndicatorResponseDataSchema = type({
  success: type('boolean').describe('Whether the typing indicator was sent.'),
})

export type SendChatTypingIndicatorResponseData =
  typeof SendChatTypingIndicatorResponseDataSchema.infer

export const SendChatTypingIndicatorResponseSchema = type({
  'data?': SendChatTypingIndicatorResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type SendChatTypingIndicatorResponse = typeof SendChatTypingIndicatorResponseSchema.infer

export const StreamLabelsComplianceResponseSchema = type(
  type({ data: PostLabelDataSchema }).describe('Tweet Label event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet label stream events.')

export type StreamLabelsComplianceResponse = typeof StreamLabelsComplianceResponseSchema.infer

export const StreamLikesComplianceResponseSchema = type(
  type({ data: LikeComplianceSchemaSchema }).describe('Compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Likes compliance stream events.')

export type StreamLikesComplianceResponse = typeof StreamLikesComplianceResponseSchema.infer

export const StreamLikesFirehoseResponseSchema = type({
  'data?': LikeWithPostAuthorSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamLikesFirehoseResponse = typeof StreamLikesFirehoseResponseSchema.infer

export const StreamLikesSample10ResponseSchema = type({
  'data?': LikeWithPostAuthorSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamLikesSample10Response = typeof StreamLikesSample10ResponseSchema.infer

export const StreamPostsComplianceResponseSchema = type(
  type({ data: PostComplianceDataSchema }).describe('Compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet compliance stream events.')

export type StreamPostsComplianceResponse = typeof StreamPostsComplianceResponseSchema.infer

export const StreamPostsFirehoseEnResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsFirehoseEnResponse = typeof StreamPostsFirehoseEnResponseSchema.infer

export const StreamPostsFirehoseJaResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsFirehoseJaResponse = typeof StreamPostsFirehoseJaResponseSchema.infer

export const StreamPostsFirehoseKoResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsFirehoseKoResponse = typeof StreamPostsFirehoseKoResponseSchema.infer

export const StreamPostsFirehosePtResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsFirehosePtResponse = typeof StreamPostsFirehosePtResponseSchema.infer

export const StreamPostsFirehoseResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsFirehoseResponse = typeof StreamPostsFirehoseResponseSchema.infer

export const StreamPostsResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'matching_rules?': type(type({ id: RuleIdSchema, 'tag?': RuleTagSchema }))
    .array()
    .describe('The list of rules which matched the Tweet'),
}).describe(
  'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
)

export type StreamPostsResponse = typeof StreamPostsResponseSchema.infer

export const StreamPostsSample10ResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsSample10Response = typeof StreamPostsSample10ResponseSchema.infer

export const StreamPostsSampleResponseSchema = type({
  'data?': PostSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamPostsSampleResponse = typeof StreamPostsSampleResponseSchema.infer

export const UserComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
})

export type UserComplianceSchema = typeof UserComplianceSchemaSchema.infer

export const UserProtectComplianceSchemaSchema = type({ user_protect: UserComplianceSchemaSchema })

export type UserProtectComplianceSchema = typeof UserProtectComplianceSchemaSchema.infer

export const UserUnprotectComplianceSchemaSchema = type({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchema = typeof UserUnprotectComplianceSchemaSchema.infer

export const UserDeleteComplianceSchemaSchema = type({ user_delete: UserComplianceSchemaSchema })

export type UserDeleteComplianceSchema = typeof UserDeleteComplianceSchemaSchema.infer

export const UserUndeleteComplianceSchemaSchema = type({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchema = typeof UserUndeleteComplianceSchemaSchema.infer

export const UserSuspendComplianceSchemaSchema = type({ user_suspend: UserComplianceSchemaSchema })

export type UserSuspendComplianceSchema = typeof UserSuspendComplianceSchemaSchema.infer

export const UserUnsuspendComplianceSchemaSchema = type({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchema = typeof UserUnsuspendComplianceSchemaSchema.infer

export const UserTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
})

export type UserTakedownComplianceSchema = typeof UserTakedownComplianceSchemaSchema.infer

export const UserWithheldComplianceSchemaSchema = type({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchema = typeof UserWithheldComplianceSchemaSchema.infer

export const UserScrubGeoObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  up_to_tweet_id: PostIdSchema,
  user: type({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchema = typeof UserScrubGeoObjectSchemaSchema.infer

export const UserScrubGeoSchemaSchema = type({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchema = typeof UserScrubGeoSchemaSchema.infer

export const UserProfileModificationObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  new_value: 'string',
  profile_field: 'string',
  user: type({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchema =
  typeof UserProfileModificationObjectSchemaSchema.infer

export const UserProfileModificationComplianceSchemaSchema = type({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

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

export type UserComplianceData = typeof UserComplianceDataSchema.infer

export const StreamUsersComplianceResponseSchema = type(
  type({ data: UserComplianceDataSchema }).describe('User compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('User compliance stream events.')

export type StreamUsersComplianceResponse = typeof StreamUsersComplianceResponseSchema.infer

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type UnarchiveChatConversationActionSignatures =
  typeof UnarchiveChatConversationActionSignaturesSchema.infer

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type UnarchiveChatConversationLegacyActionSignatures =
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema.infer

export const UnarchiveChatConversationLegacyRequestSchema = type({
  'action_signatures?': type(UnarchiveChatConversationLegacyActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type UnarchiveChatConversationLegacyRequest =
  typeof UnarchiveChatConversationLegacyRequestSchema.infer

export const UnarchiveChatConversationLegacyResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
})

export type UnarchiveChatConversationLegacyResponseData =
  typeof UnarchiveChatConversationLegacyResponseDataSchema.infer

export const UnarchiveChatConversationLegacyResponseSchema = type({
  'data?': UnarchiveChatConversationLegacyResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnarchiveChatConversationLegacyResponse =
  typeof UnarchiveChatConversationLegacyResponseSchema.infer

export const UnarchiveChatConversationRequestSchema = type({
  'action_signatures?': type(UnarchiveChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type UnarchiveChatConversationRequest = typeof UnarchiveChatConversationRequestSchema.infer

export const UnarchiveChatConversationResponseDataSchema = type({
  archived: type('boolean').describe(
    'Whether the conversation is archived for the authenticated user.',
  ),
})

export type UnarchiveChatConversationResponseData =
  typeof UnarchiveChatConversationResponseDataSchema.infer

export const UnarchiveChatConversationResponseSchema = type({
  'data?': UnarchiveChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnarchiveChatConversationResponse = typeof UnarchiveChatConversationResponseSchema.infer

export const UnblockUsersDmsResponseDataSchema = type({
  blocked: type('boolean').describe('Indicates whether the target user is DM-blocked.'),
})

export type UnblockUsersDmsResponseData = typeof UnblockUsersDmsResponseDataSchema.infer

export const UnblockUsersDmsResponseSchema = type({
  'data?': UnblockUsersDmsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnblockUsersDmsResponse = typeof UnblockUsersDmsResponseSchema.infer

export const UnfollowListResponseDataSchema = type({
  following: type('boolean').describe('Indicates whether the user is following the List.'),
})

export type UnfollowListResponseData = typeof UnfollowListResponseDataSchema.infer

export const UnfollowListResponseSchema = type({
  'data?': UnfollowListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnfollowListResponse = typeof UnfollowListResponseSchema.infer

export const UnfollowUserResponseDataSchema = type({
  following: type('boolean').describe('Whether the user is followed.'),
})

export type UnfollowUserResponseData = typeof UnfollowUserResponseDataSchema.infer

export const UnfollowUserResponseSchema = type({
  'data?': UnfollowUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnfollowUserResponse = typeof UnfollowUserResponseSchema.infer

export const UnlikePostResponseDataSchema = type({
  liked: type('boolean').describe('Whether the Post is liked.'),
})

export type UnlikePostResponseData = typeof UnlikePostResponseDataSchema.infer

export const UnlikePostResponseSchema = type({
  'data?': UnlikePostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnlikePostResponse = typeof UnlikePostResponseSchema.infer

export const UnmuteBroadcastChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
})

export type UnmuteBroadcastChatUserResponseData =
  typeof UnmuteBroadcastChatUserResponseDataSchema.infer

export const UnmuteBroadcastChatUserResponseSchema = type({
  'data?': UnmuteBroadcastChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnmuteBroadcastChatUserResponse = typeof UnmuteBroadcastChatUserResponseSchema.infer

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type UnmuteChatConversationActionSignatures =
  typeof UnmuteChatConversationActionSignaturesSchema.infer

export const UnmuteChatConversationRequestSchema = type({
  'action_signatures?': type(UnmuteChatConversationActionSignaturesSchema)
    .array()
    .describe('Signatures for this action, forwarded in the order they are sent.'),
  '+': 'reject',
})

export type UnmuteChatConversationRequest = typeof UnmuteChatConversationRequestSchema.infer

export const UnmuteChatConversationResponseDataSchema = type({
  muted: type('boolean').describe('Whether the conversation is muted for the authenticated user.'),
})

export type UnmuteChatConversationResponseData =
  typeof UnmuteChatConversationResponseDataSchema.infer

export const UnmuteChatConversationResponseSchema = type({
  'data?': UnmuteChatConversationResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnmuteChatConversationResponse = typeof UnmuteChatConversationResponseSchema.infer

export const UnmuteChatUserResponseDataSchema = type({
  muted: type('boolean').describe('Whether the user is muted in this broadcast chat.'),
})

export type UnmuteChatUserResponseData = typeof UnmuteChatUserResponseDataSchema.infer

export const UnmuteChatUserResponseSchema = type({
  'data?': UnmuteChatUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnmuteChatUserResponse = typeof UnmuteChatUserResponseSchema.infer

export const UnmuteUserResponseDataSchema = type({
  muting: type('boolean').describe('Whether the user is muted.'),
})

export type UnmuteUserResponseData = typeof UnmuteUserResponseDataSchema.infer

export const UnmuteUserResponseSchema = type({
  'data?': UnmuteUserResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnmuteUserResponse = typeof UnmuteUserResponseSchema.infer

export const UnpinListResponseDataSchema = type({
  pinned: type('boolean').describe(
    'Indicates whether the List is pinned by the authenticated user.',
  ),
})

export type UnpinListResponseData = typeof UnpinListResponseDataSchema.infer

export const UnpinListResponseSchema = type({
  'data?': UnpinListResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UnpinListResponse = typeof UnpinListResponseSchema.infer

export const UnrepostPostResponseDataSchema = type({
  retweeted: type('boolean').describe('Whether the Post is reposted.'),
})

export type UnrepostPostResponseData = typeof UnrepostPostResponseDataSchema.infer

export const UnrepostPostResponseSchema = type({
  'data?': UnrepostPostResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type UpdateActivitySubscriptionRequest = typeof UpdateActivitySubscriptionRequestSchema.infer

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = type({
  'direction?': type('string').describe(
    'Optional direction filter for directional events. Not present for mute.* or block.* events.',
  ),
  'keyword?': type('string').describe('Optional keyword filter.'),
  'qualifiers?': type({}).describe('Event-specific string predicates applied to the subscription.'),
  'user_id?': type('string').describe('User the subscription is scoped to.'),
  '+': 'reject',
})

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
})

export type UpdateActivitySubscriptionResponseDataSubscription =
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema.infer

export const UpdateActivitySubscriptionResponseDataSchema = type({
  'subscription?': UpdateActivitySubscriptionResponseDataSubscriptionSchema,
  'total_subscriptions?': type('number.integer').describe(
    'Total active subscriptions for the instance.',
  ),
})

export type UpdateActivitySubscriptionResponseData =
  typeof UpdateActivitySubscriptionResponseDataSchema.infer

export const UpdateActivitySubscriptionResponseSchema = type({
  'data?': UpdateActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type UpdateBotRequest = typeof UpdateBotRequestSchema.infer

export const UpdateBotResponseDataSchema = type({
  updated: type('boolean').describe('Whether the bot was updated.'),
})

export type UpdateBotResponseData = typeof UpdateBotResponseDataSchema.infer

export const UpdateBotResponseSchema = type({
  'data?': UpdateBotResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type UpdateBroadcastResponseData = typeof UpdateBroadcastResponseDataSchema.infer

export const UpdateBroadcastResponseSchema = type({
  'data?': UpdateBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateBroadcastResponse = typeof UpdateBroadcastResponseSchema.infer

export const UpdateBroadcastStateRequestSchema = type({
  'chat_option?': type('number.integer').describe('Not allowed with `END`.'),
  'locale?': type('string').describe('Not allowed with `END`.'),
  'should_not_tweet?': type('boolean').describe('Not allowed with `END`.'),
  state: type('string').describe('`END`. `PUBLISH` is not supported.'),
  'title?': type('string').describe('Not allowed with `END`.'),
})

export type UpdateBroadcastStateRequest = typeof UpdateBroadcastStateRequestSchema.infer

export const UpdateBroadcastStateResponseDataSchema = type({
  id: type('string').describe('Broadcast id.'),
  state: type('string').describe('Always `ENDED`.'),
})

export type UpdateBroadcastStateResponseData = typeof UpdateBroadcastStateResponseDataSchema.infer

export const UpdateBroadcastStateResponseSchema = type({
  'data?': UpdateBroadcastStateResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateBroadcastStateResponse = typeof UpdateBroadcastStateResponseSchema.infer

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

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
})

export type UpdateChatConversationMessageTtlRequest =
  typeof UpdateChatConversationMessageTtlRequestSchema.infer

export const UpdateChatConversationMessageTtlResponseDataSchema = type({
  updated: type('boolean').describe('Whether the message lifetime was set.'),
})

export type UpdateChatConversationMessageTtlResponseData =
  typeof UpdateChatConversationMessageTtlResponseDataSchema.infer

export const UpdateChatConversationMessageTtlResponseSchema = type({
  'data?': UpdateChatConversationMessageTtlResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateChatConversationMessageTtlResponse =
  typeof UpdateChatConversationMessageTtlResponseSchema.infer

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

export type UpdateChatConversationScreenCaptureBlockingActionSignatures =
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema.infer

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

export type UpdateChatConversationScreenCaptureDetectionActionSignatures =
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema.infer

export const UpdateChatConversationScreenCaptureRequestSchema = type('unknown | unknown').describe(
  'At least one of `blocking`, `detection` is required.',
)

export type UpdateChatConversationScreenCaptureRequest =
  typeof UpdateChatConversationScreenCaptureRequestSchema.infer

export const UpdateChatConversationScreenCaptureResponseDataSchema = type({
  'blocking?': type('boolean').describe('The screenshot blocking setting, when changed.'),
  'detection?': type('boolean').describe('The screenshot detection setting, when changed.'),
})

export type UpdateChatConversationScreenCaptureResponseData =
  typeof UpdateChatConversationScreenCaptureResponseDataSchema.infer

export const UpdateChatConversationScreenCaptureResponseSchema = type({
  'data?': UpdateChatConversationScreenCaptureResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateChatConversationScreenCaptureResponse =
  typeof UpdateChatConversationScreenCaptureResponseSchema.infer

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type UpdateChatGroupActionSignatures = typeof UpdateChatGroupActionSignaturesSchema.infer

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  type({
    'member_id?': type('string').describe('The member ID associated with this signing key.'),
    'public_key_version?': type('string').describe('The version of the public key.'),
    'signing_public_key?': type('string').describe('The signing public key.'),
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
})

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
})

export type UpdateChatGroupAdminSettingsActionSignatures =
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema.infer

export const UpdateChatGroupAdminSettingsRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown',
).describe(
  'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
)

export type UpdateChatGroupAdminSettingsRequest =
  typeof UpdateChatGroupAdminSettingsRequestSchema.infer

export const UpdateChatGroupAdminSettingsResponseDataSchema = type({
  updated: type('boolean').describe('Whether the admin settings were updated.'),
})

export type UpdateChatGroupAdminSettingsResponseData =
  typeof UpdateChatGroupAdminSettingsResponseDataSchema.infer

export const UpdateChatGroupAdminSettingsResponseSchema = type({
  'data?': UpdateChatGroupAdminSettingsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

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
})

export type UpdateChatGroupRequest = typeof UpdateChatGroupRequestSchema.infer

export const UpdateChatGroupResponseDataSchema = type({
  'conversation_key_change_sequence_id?': type('string').describe(
    'Sequence ID of the key change, when the edit rotated the key.',
  ),
  updated: type('boolean').describe('Whether the group was updated.'),
})

export type UpdateChatGroupResponseData = typeof UpdateChatGroupResponseDataSchema.infer

export const UpdateChatGroupResponseSchema = type({
  'data?': UpdateChatGroupResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type UpdateChatSettingsAvSettings = typeof UpdateChatSettingsAvSettingsSchema.infer

export const UpdateChatSettingsRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown',
).describe(
  'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
)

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
})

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
})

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
})

export type UpdateChatSettingsResponseData = typeof UpdateChatSettingsResponseDataSchema.infer

export const UpdateChatSettingsResponseSchema = type({
  'data?': UpdateChatSettingsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

export type UpdateListsRequest = typeof UpdateListsRequestSchema.infer

export const UpdateListsResponseDataSchema = type({
  updated: type('boolean').describe('Indicates whether the List was updated.'),
})

export type UpdateListsResponseData = typeof UpdateListsResponseDataSchema.infer

export const UpdateListsResponseSchema = type({
  'data?': UpdateListsResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

export type UpdateMediaInLibraryRequest = typeof UpdateMediaInLibraryRequestSchema.infer

export const UpdateMediaInLibraryResponseDataSchema = type({
  updated: type('boolean').describe('Whether the library item was updated.'),
})

export type UpdateMediaInLibraryResponseData = typeof UpdateMediaInLibraryResponseDataSchema.infer

export const UpdateMediaInLibraryResponseSchema = type({
  'data?': UpdateMediaInLibraryResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateMediaInLibraryResponse = typeof UpdateMediaInLibraryResponseSchema.infer

export const UpdateRulesAddSchema = type({
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  value: type('string').describe('Rule filter expression.'),
  '+': 'reject',
})

export type UpdateRulesAdd = typeof UpdateRulesAddSchema.infer

export const UpdateRulesDeleteSchema = type({
  'ids?': type('string | number.integer')
    .array()
    .describe('Rule ids (Snowflake external ids) to delete.'),
  'values?': type('string[]').describe('Rule values to delete.'),
  '+': 'reject',
})

export type UpdateRulesDelete = typeof UpdateRulesDeleteSchema.infer

export const UpdateRulesRequestSchema = type({
  'add?': type(UpdateRulesAddSchema).array().describe('Rules to add.'),
  'delete?': UpdateRulesDeleteSchema.describe('Rules to delete by id or by value.'),
  '+': 'reject',
})

export type UpdateRulesRequest = typeof UpdateRulesRequestSchema.infer

export const UpdateRulesResponseDataSchema = type({
  'id?': type('string').describe('Unique identifier of the rule.'),
  'tag?': type('string').describe('Optional caller-defined label for the rule.'),
  'value?': type('string').describe("The rule's filter expression."),
})

export type UpdateRulesResponseData = typeof UpdateRulesResponseDataSchema.infer

export const UpdateRulesResponseSchema = type({
  'data?': type(UpdateRulesResponseDataSchema).array(),
  'errors?': type(ProblemSchema).array(),
  'meta?': type({ 'sent?': 'string', 'summary?': type({}) }),
})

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
})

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
})

export type UpdateScheduledBroadcastResponseData =
  typeof UpdateScheduledBroadcastResponseDataSchema.infer

export const UpdateScheduledBroadcastResponseSchema = type({
  'data?': UpdateScheduledBroadcastResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateScheduledBroadcastResponse = typeof UpdateScheduledBroadcastResponseSchema.infer

export const UpdateScheduledCallRequestSchema = type(
  'unknown | unknown | unknown | unknown | unknown | unknown | unknown',
).describe(
  'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
)

export type UpdateScheduledCallRequest = typeof UpdateScheduledCallRequestSchema.infer

export const UpdateScheduledCallResponseDataSchema = type({
  'updated?': type('boolean').describe('Whether the scheduled call was changed.'),
  '+': 'reject',
})

export type UpdateScheduledCallResponseData = typeof UpdateScheduledCallResponseDataSchema.infer

export const UpdateScheduledCallResponseSchema = type({
  'data?': UpdateScheduledCallResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateScheduledCallResponse = typeof UpdateScheduledCallResponseSchema.infer

export const UpdateSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('New label for the source.'),
  '+': 'reject',
})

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
})

export type UpdateSourceResponseData = typeof UpdateSourceResponseDataSchema.infer

export const UpdateSourceResponseSchema = type({
  'data?': UpdateSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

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
})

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
})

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
})

export type UpdateUserBroadcastStateResponseData =
  typeof UpdateUserBroadcastStateResponseDataSchema.infer

export const UpdateUserBroadcastStateResponseSchema = type({
  'data?': UpdateUserBroadcastStateResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateUserBroadcastStateResponse = typeof UpdateUserBroadcastStateResponseSchema.infer

export const UpdateUserSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('New label for the source.'),
  '+': 'reject',
})

export type UpdateUserSourceRequest = typeof UpdateUserSourceRequestSchema.infer

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

export type UpdateUserSourceResponseDataSourceCreationOrigin =
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema.infer

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = type({
  'name?': type('string').describe('Name, e.g. `PublicApi`.'),
  'original_name?': type('string').describe('Upper-case name, e.g. `PUBLIC_API`.'),
  'value?': type('number.integer').describe('Numeric value.'),
  '+': 'reject',
})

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
})

export type UpdateUserSourceResponseDataSource =
  typeof UpdateUserSourceResponseDataSourceSchema.infer

export const UpdateUserSourceResponseDataSchema = type({
  source: UpdateUserSourceResponseDataSourceSchema,
})

export type UpdateUserSourceResponseData = typeof UpdateUserSourceResponseDataSchema.infer

export const UpdateUserSourceResponseSchema = type({
  'data?': UpdateUserSourceResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UpdateUserSourceResponse = typeof UpdateUserSourceResponseSchema.infer

export const UploadComplianceJobSubmissionRequestSchema = type({
  submission: type('File').describe('The newline-delimited ID file, forwarded verbatim.'),
  '+': 'reject',
})

export type UploadComplianceJobSubmissionRequest =
  typeof UploadComplianceJobSubmissionRequestSchema.infer

export const UploadComplianceJobSubmissionResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UploadComplianceJobSubmissionResponse =
  typeof UploadComplianceJobSubmissionResponseSchema.infer

export const UsersIdBlockRequestSchema = type({
  target_user_id: type('string').and(/^[0-9]{1,19}$/),
  '+': 'reject',
})

export type UsersIdBlockRequest = typeof UsersIdBlockRequestSchema.infer

export const UsersIdBlockResponseDataSchema = type({
  blocking: type('boolean').describe('Indicates whether the user is blocked by the source user.'),
})

export type UsersIdBlockResponseData = typeof UsersIdBlockResponseDataSchema.infer

export const UsersIdBlockResponseSchema = type({
  'data?': UsersIdBlockResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UsersIdBlockResponse = typeof UsersIdBlockResponseSchema.infer

export const UsersIdUnblockResponseDataSchema = type({
  blocking: type('boolean').describe(
    'Indicates whether the source User is blocking the target User.',
  ),
})

export type UsersIdUnblockResponseData = typeof UsersIdUnblockResponseDataSchema.infer

export const UsersIdUnblockResponseSchema = type({
  'data?': UsersIdUnblockResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type UsersIdUnblockResponse = typeof UsersIdUnblockResponseSchema.infer

export const ValidateAccountActivitySubscriptionResponseDataSchema = type({
  subscribed: type('boolean').describe('Whether the user has an active subscription.'),
})

export type ValidateAccountActivitySubscriptionResponseData =
  typeof ValidateAccountActivitySubscriptionResponseDataSchema.infer

export const ValidateAccountActivitySubscriptionResponseSchema = type({
  'data?': ValidateAccountActivitySubscriptionResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ValidateAccountActivitySubscriptionResponse =
  typeof ValidateAccountActivitySubscriptionResponseSchema.infer

export const ValidateWebhooksResponseDataSchema = type({
  valid: type('boolean').describe('Indicates whether the CRC validation check was triggered.'),
})

export type ValidateWebhooksResponseData = typeof ValidateWebhooksResponseDataSchema.infer

export const ValidateWebhooksResponseSchema = type({
  'data?': ValidateWebhooksResponseDataSchema,
  'errors?': type(ProblemSchema).array(),
})

export type ValidateWebhooksResponse = typeof ValidateWebhooksResponseSchema.infer

export const WebhookConfigIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a WebhookConfig')

export type WebhookConfigId = typeof WebhookConfigIdSchema.infer

export const AnalyticsFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const BroadcastChatMessageFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const BroadcastChatMuteFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const BroadcastFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const CallExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const CallFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatConversationExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatConversationFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatGroupInviteFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatMessageEventFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatMessageRequestFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatPinnedMessageFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ChatSettingsFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const CommunityFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ComplianceJobFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ConnectionFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const DmEventExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const DmEventFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ListExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const ListFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const MediaAnalyticsFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const MediaFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const NewsFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const NoteFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const PersonalizedTrendFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const PlaceFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const PollFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Poll object.'),
)
export const PostExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const PostFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const PublicKeyFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const RulesCountFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const ScheduledCallExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const ScheduledCallFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const SpaceExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type("'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'").array(),
    )
      .and(type('unknown[] >= 1'))
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ),
)
export const SpaceFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const TopicFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const TrendFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const TrendLocationFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type("'country' | 'country_code' | 'name' | 'parent_id' | 'place_type' | 'woeid'").array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a TrendLocation object.'),
)
export const UsageFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const UserExpansionsParameterParamsSchema = type('unknown').pipe(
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
)
export const UserFieldsParameterParamsSchema = type('unknown').pipe(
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
)
export const WebhookConfigFieldsParameterParamsSchema = type('unknown').pipe(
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

export const get2AccountHandler = defineHandler({
  response: { '~standard': GetDeveloperAccountResponseSchema['~standard'] },
})

export const post2AccountHandler = defineHandler({
  json: { '~standard': EnsureAccountRequestSchema['~standard'] },
  response: { '~standard': EnsureAccountResponseSchema['~standard'] },
})

export const get2AccountActivitySubscriptionsCountHandler = defineHandler({
  response: { '~standard': GetAccountActivitySubscriptionCountResponseSchema['~standard'] },
})

export const get2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler = defineHandler({
  param: { '~standard': type({ webhook_id: WebhookConfigIdSchema })['~standard'] },
  response: { '~standard': ValidateAccountActivitySubscriptionResponseSchema['~standard'] },
})

export const post2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler = defineHandler({
  param: { '~standard': type({ webhook_id: WebhookConfigIdSchema })['~standard'] },
  json: { '~standard': CreateAccountActivitySubscriptionRequestSchema['~standard'] },
  response: { '~standard': CreateAccountActivitySubscriptionResponseSchema['~standard'] },
})

export const get2AccountActivityWebhooksWebhookIdSubscriptionsAllListHandler = defineHandler({
  param: { '~standard': type({ webhook_id: WebhookConfigIdSchema })['~standard'] },
  response: { '~standard': GetAccountActivitySubscriptionsResponseSchema['~standard'] },
})

export const delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllHandler = defineHandler({
  param: {
    '~standard': type({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema })['~standard'],
  },
  response: { '~standard': DeleteAccountActivitySubscriptionResponseSchema['~standard'] },
})

export const get2ActivityStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ActivityStreamResponseSchema['~standard'] },
})

export const get2ActivitySubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user_id?': UserIdSchema,
    })['~standard'],
  },
  response: { '~standard': GetActivitySubscriptionsResponseSchema['~standard'] },
})

export const post2ActivitySubscriptionsHandler = defineHandler({
  json: { '~standard': CreateActivitySubscriptionRequestSchema['~standard'] },
  response: { '~standard': CreateActivitySubscriptionResponseSchema['~standard'] },
})

export const delete2ActivitySubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(type('1 <= unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteActivitySubscriptionsByIdsResponseSchema['~standard'] },
})

export const put2ActivitySubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ subscription_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'],
  },
  json: { '~standard': UpdateActivitySubscriptionRequestSchema['~standard'] },
  response: { '~standard': UpdateActivitySubscriptionResponseSchema['~standard'] },
})

export const delete2ActivitySubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ subscription_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'],
  },
  response: { '~standard': DeleteActivitySubscriptionResponseSchema['~standard'] },
})

export const post2ArticlesDraftHandler = defineHandler({
  json: { '~standard': ArticleCreateDraftRequestSchema['~standard'] },
  response: { '~standard': ArticleCreateDraftResponseSchema['~standard'] },
})

export const post2ArticlesArticleIdPublishHandler = defineHandler({
  param: { '~standard': type({ article_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': ArticlePublishResponseSchema['~standard'] },
})

export const get2BotsHandler = defineHandler({
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetBotsResponseSchema['~standard'] },
})

export const post2BotsHandler = defineHandler({
  json: { '~standard': CreateBotRequestSchema['~standard'] },
  response: { '~standard': CreateBotResponseSchema['~standard'] },
})

export const put2BotsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': UpdateBotRequestSchema['~standard'] },
  response: { '~standard': UpdateBotResponseSchema['~standard'] },
})

export const delete2BotsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': DeleteBotResponseSchema['~standard'] },
})

export const post2BotsIdTokenHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': RotateBotTokenRequestSchema['~standard'] },
  response: { '~standard': RotateBotTokenResponseSchema['~standard'] },
})

export const delete2BotsIdTokenHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': RevokeBotTokenResponseSchema['~standard'] },
})

export const get2BroadcastsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'broadcast.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': ListBroadcastsResponseSchema['~standard'] },
})

export const post2BroadcastsHandler = defineHandler({
  json: { '~standard': CreateBroadcastRequestSchema['~standard'] },
  response: { '~standard': CreateBroadcastResponseSchema['~standard'] },
})

export const get2BroadcastsCategoriesHandler = defineHandler({
  response: { '~standard': ListLiveCategoriesResponseSchema['~standard'] },
})

export const get2BroadcastsChatModeratorsHandler = defineHandler({
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatModeratorsResponseSchema['~standard'] },
})

export const post2BroadcastsChatModeratorsHandler = defineHandler({
  json: { '~standard': AddChatModeratorRequestSchema['~standard'] },
  response: { '~standard': AddChatModeratorResponseSchema['~standard'] },
})

export const delete2BroadcastsChatModeratorsUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: type('string').and(/^[1-9][0-9]{0,18}$/) })['~standard'] },
  response: { '~standard': RemoveChatModeratorResponseSchema['~standard'] },
})

export const get2BroadcastsChatMutesHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'broadcast_chat_mute.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'end_at_ms'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a BroadcastChatMute object.'),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'user_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatMutedUsersResponseSchema['~standard'] },
})

export const post2BroadcastsChatMutesHandler = defineHandler({
  json: { '~standard': MuteChatUserRequestSchema['~standard'] },
  response: { '~standard': MuteChatUserResponseSchema['~standard'] },
})

export const delete2BroadcastsChatMutesUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: type('string').and(/^[1-9][0-9]{0,18}$/) })['~standard'] },
  query: {
    '~standard': type({ 'broadcast_id?': type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'],
  },
  response: { '~standard': UnmuteChatUserResponseSchema['~standard'] },
})

export const get2BroadcastsScheduledHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'oldest_start_time?': 'string',
      'newest_start_time?': 'string',
      'pagination_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListScheduledBroadcastsResponseSchema['~standard'] },
})

export const post2BroadcastsScheduledHandler = defineHandler({
  json: { '~standard': CreateScheduledBroadcastRequestSchema['~standard'] },
  response: { '~standard': CreateScheduledBroadcastResponseSchema['~standard'] },
})

export const get2BroadcastsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  response: { '~standard': GetScheduledBroadcastResponseSchema['~standard'] },
})

export const put2BroadcastsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  json: { '~standard': UpdateScheduledBroadcastRequestSchema['~standard'] },
  response: { '~standard': UpdateScheduledBroadcastResponseSchema['~standard'] },
})

export const delete2BroadcastsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'roll_forward?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteScheduledBroadcastResponseSchema['~standard'] },
})

export const post2BroadcastsScheduledIdLiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  response: { '~standard': GoLiveScheduledBroadcastResponseSchema['~standard'] },
})

export const get2BroadcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'broadcast.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetBroadcastResponseSchema['~standard'] },
})

export const put2BroadcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  json: { '~standard': UpdateBroadcastRequestSchema['~standard'] },
  response: { '~standard': UpdateBroadcastResponseSchema['~standard'] },
})

export const delete2BroadcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  response: { '~standard': DeleteBroadcastResponseSchema['~standard'] },
})

export const get2BroadcastsIdChatHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
        ),
      'pagination_token?': 'string',
      'broadcast_chat_message.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'author_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetBroadcastChatResponseSchema['~standard'] },
})

export const post2BroadcastsIdChatHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  json: { '~standard': SendBroadcastChatRequestSchema['~standard'] },
  response: { '~standard': SendBroadcastChatResponseSchema['~standard'] },
})

export const post2BroadcastsIdChatMutesHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  json: { '~standard': MuteBroadcastChatUserRequestSchema['~standard'] },
  response: { '~standard': MuteBroadcastChatUserResponseSchema['~standard'] },
})

export const delete2BroadcastsIdChatMutesUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
      user_id: type('string').and(/^[1-9][0-9]{0,18}$/),
    })['~standard'],
  },
  response: { '~standard': UnmuteBroadcastChatUserResponseSchema['~standard'] },
})

export const delete2BroadcastsIdChatMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
      message_id: type('string').and(/^[0-9]{1,19}$/),
    })['~standard'],
  },
  response: { '~standard': DeleteBroadcastChatMessageResponseSchema['~standard'] },
})

export const put2BroadcastsIdStateHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  json: { '~standard': UpdateBroadcastStateRequestSchema['~standard'] },
  response: { '~standard': UpdateBroadcastStateResponseSchema['~standard'] },
})

export const post2CallsHandler = defineHandler({
  json: { '~standard': CreateCallRequestSchema['~standard'] },
  response: { '~standard': CreateCallResponseSchema['~standard'] },
})

export const get2CallsScheduledHandler = defineHandler({
  query: {
    '~standard': type({
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'scheduled_call.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'call_id' | 'invitees' | 'organizer_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'call.fields?': type('unknown')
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
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': ListScheduledCallsResponseSchema['~standard'] },
})

export const post2CallsScheduledHandler = defineHandler({
  json: { '~standard': ScheduleCallRequestSchema['~standard'] },
  response: { '~standard': ScheduleCallResponseSchema['~standard'] },
})

export const get2CallsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'scheduled_call.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'call_id' | 'invitees' | 'organizer_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'call.fields?': type('unknown')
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
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetScheduledCallResponseSchema['~standard'] },
})

export const put2CallsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': UpdateScheduledCallRequestSchema['~standard'] },
  response: { '~standard': UpdateScheduledCallResponseSchema['~standard'] },
})

export const delete2CallsScheduledIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'scope?': "'all' | 'this' | 'this_and_following'",
      'occurrence_start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'notify_invitees?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CancelScheduledCallResponseSchema['~standard'] },
})

export const post2CallsScheduledIdRsvpHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': RespondToScheduledCallRequestSchema['~standard'] },
  response: { '~standard': RespondToScheduledCallResponseSchema['~standard'] },
})

export const get2CallsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })['~standard'] },
  query: {
    '~standard': type({
      'call.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'host_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetCallResponseSchema['~standard'] },
})

export const post2CallsIdJoinHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })['~standard'] },
  json: { '~standard': JoinCallRequestSchema['~standard'] },
  response: { '~standard': JoinCallResponseSchema['~standard'] },
})

export const post2CallsIdLeaveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })['~standard'] },
  response: { '~standard': LeaveCallResponseSchema['~standard'] },
})

export const get2ChatConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': 'string',
      'unread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': "'direct' | 'group'",
      'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_muted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'participant_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'participant_query?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'chat_conversation.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatConversationsResponseSchema['~standard'] },
})

export const post2ChatConversationsGroupHandler = defineHandler({
  json: { '~standard': CreateChatConversationRequestSchema['~standard'] },
  response: { '~standard': CreateChatConversationResponseSchema['~standard'] },
})

export const post2ChatConversationsGroupInitializeHandler = defineHandler({
  response: { '~standard': InitializeChatGroupResponseSchema['~standard'] },
})

export const get2ChatConversationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'chat_conversation.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatConversationResponseSchema['~standard'] },
})

export const put2ChatConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': UpdateChatGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateChatGroupResponseSchema['~standard'] },
})

export const delete2ChatConversationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': DeleteChatConversationLegacyRequestSchema['~standard'] },
  response: { '~standard': DeleteChatConversationLegacyResponseSchema['~standard'] },
})

export const get2ChatConversationsIdAdminRequestsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'pagination_token?': 'string',
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatGroupAdminRequestsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdAdminRequestsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': CreateChatGroupAdminRequestRequestSchema['~standard'] },
  response: { '~standard': CreateChatGroupAdminRequestResponseSchema['~standard'] },
})

export const post2ChatConversationsIdAdminRequestsUserIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^g[0-9]{1,19}$/),
      user_id: type('string').and(/^[0-9]{1,19}$/),
    })['~standard'],
  },
  json: { '~standard': ApproveChatGroupAdminRequestRequestSchema['~standard'] },
  response: { '~standard': ApproveChatGroupAdminRequestResponseSchema['~standard'] },
})

export const post2ChatConversationsIdAdminRequestsUserIdRejectHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^g[0-9]{1,19}$/),
      user_id: type('string').and(/^[0-9]{1,19}$/),
    })['~standard'],
  },
  json: { '~standard': RejectChatGroupAdminRequestRequestSchema['~standard'] },
  response: { '~standard': RejectChatGroupAdminRequestResponseSchema['~standard'] },
})

export const put2ChatConversationsIdAdminSettingsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': UpdateChatGroupAdminSettingsRequestSchema['~standard'] },
  response: { '~standard': UpdateChatGroupAdminSettingsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdAdminsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': AddChatGroupAdminsRequestSchema['~standard'] },
  response: { '~standard': AddChatGroupAdminsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdAdminsRemoveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': RemoveChatGroupAdminsRequestSchema['~standard'] },
  response: { '~standard': RemoveChatGroupAdminsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdArchiveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': ArchiveChatConversationRequestSchema['~standard'] },
  response: { '~standard': ArchiveChatConversationResponseSchema['~standard'] },
})

export const delete2ChatConversationsIdArchiveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': UnarchiveChatConversationLegacyRequestSchema['~standard'] },
  response: { '~standard': UnarchiveChatConversationLegacyResponseSchema['~standard'] },
})

export const post2ChatConversationsIdDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': DeleteChatConversationRequestSchema['~standard'] },
  response: { '~standard': DeleteChatConversationResponseSchema['~standard'] },
})

export const get2ChatConversationsIdEventsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'chat_message_event.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatConversationEventsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdInviteHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': EnableChatGroupInviteRequestSchema['~standard'] },
  response: { '~standard': EnableChatGroupInviteResponseSchema['~standard'] },
})

export const post2ChatConversationsIdInviteDisableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': DisableChatGroupInviteRequestSchema['~standard'] },
  response: { '~standard': DisableChatGroupInviteResponseSchema['~standard'] },
})

export const get2ChatConversationsIdInvitesTokenHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^g[0-9]{1,19}$/),
      token: type('string').and(/^[A-Za-z0-9_-]{10}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'chat_group_invite.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatGroupInviteResponseSchema['~standard'] },
})

export const post2ChatConversationsIdJoinRequestsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': CreateChatGroupJoinRequestRequestSchema['~standard'] },
  response: { '~standard': CreateChatGroupJoinRequestResponseSchema['~standard'] },
})

export const post2ChatConversationsIdJoinRequestsRejectHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^g[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': RejectChatGroupJoinRequestsRequestSchema['~standard'] },
  response: { '~standard': RejectChatGroupJoinRequestsResponseSchema['~standard'] },
})

export const post2ChatConversationsIdKeysHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': AddConversationKeysRequestSchema['~standard'] },
  response: { '~standard': AddConversationKeysResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMembersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': AddChatGroupMembersRequestSchema['~standard'] },
  response: { '~standard': AddChatGroupMembersResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMembersRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': RemoveChatGroupMembersRequestSchema['~standard'] },
  response: { '~standard': RemoveChatGroupMembersResponseSchema['~standard'] },
})

export const put2ChatConversationsIdMessageTtlHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': UpdateChatConversationMessageTtlRequestSchema['~standard'] },
  response: { '~standard': UpdateChatConversationMessageTtlResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMessageTtlRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': DeleteChatConversationMessageTtlRequestSchema['~standard'] },
  response: { '~standard': DeleteChatConversationMessageTtlResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': SendChatMessageRequestSchema['~standard'] },
  response: { '~standard': SendChatMessageResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMessagesDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': DeleteChatMessagesRequestSchema['~standard'] },
  response: { '~standard': DeleteChatMessagesResponseSchema['~standard'] },
})

export const post2ChatConversationsIdMuteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': MuteChatConversationRequestSchema['~standard'] },
  response: { '~standard': MuteChatConversationResponseSchema['~standard'] },
})

export const get2ChatConversationsIdPinnedMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
      'chat_pinned_message.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'encoded_event'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a ChatPinnedMessage object.'),
    })['~standard'],
  },
  response: { '~standard': GetChatConversationPinnedMessagesResponseSchema['~standard'] },
})

export const post2ChatConversationsIdReadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': MarkChatConversationReadRequestSchema['~standard'] },
  response: { '~standard': MarkChatConversationReadResponseSchema['~standard'] },
})

export const put2ChatConversationsIdScreenCaptureHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': UpdateChatConversationScreenCaptureRequestSchema['~standard'] },
  response: { '~standard': UpdateChatConversationScreenCaptureResponseSchema['~standard'] },
})

export const post2ChatConversationsIdTypingHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  response: { '~standard': SendChatTypingIndicatorResponseSchema['~standard'] },
})

export const post2ChatConversationsIdUnarchiveHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': UnarchiveChatConversationRequestSchema['~standard'] },
  response: { '~standard': UnarchiveChatConversationResponseSchema['~standard'] },
})

export const post2ChatConversationsIdUnmuteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  json: { '~standard': UnmuteChatConversationRequestSchema['~standard'] },
  response: { '~standard': UnmuteChatConversationResponseSchema['~standard'] },
})

export const post2ChatConversationsIdUnreadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
    })['~standard'],
  },
  response: { '~standard': MarkChatConversationUnreadResponseSchema['~standard'] },
})

export const post2ChatMediaUploadInitializeHandler = defineHandler({
  json: { '~standard': ChatMediaUploadInitializeRequestSchema['~standard'] },
  response: { '~standard': ChatMediaUploadInitializeResponseSchema['~standard'] },
})

export const post2ChatMediaUploadIdAppendHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
      media: type('File | string').describe(
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      ),
      media_hash_key: type('string').describe(
        'The media hash key returned by the initialize step.',
      ),
      segment_index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 999')
        .describe('The index of this segment in the upload sequence.'),
      '+': 'reject',
    })['~standard'],
  },
  json: { '~standard': ChatMediaUploadAppendRequestSchema['~standard'] },
  response: { '~standard': ChatMediaUploadAppendResponseSchema['~standard'] },
})

export const post2ChatMediaUploadIdFinalizeHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  json: { '~standard': ChatMediaUploadFinalizeRequestSchema['~standard'] },
  response: { '~standard': ChatMediaUploadFinalizeResponseSchema['~standard'] },
})

export const get2ChatMediaIdMediaHashKeyHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
      media_hash_key: type('string').and(/^[a-zA-Z0-9]{1,50}$/),
    })['~standard'],
  },
})

export const get2ChatMessageRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'inbox_type?': "'you_may_know' | 'low_quality'",
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'pagination_token?': type('string').and(/^[0-9]{1,10}$/),
      'chat_message_request.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatMessageRequestsResponseSchema['~standard'] },
})

export const get2ChatMessageRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'chat_message_request_detail.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatMessageRequestResponseSchema['~standard'] },
})

export const post2ChatMessageRequestsIdAcceptHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) })[
      '~standard'
    ],
  },
  response: { '~standard': AcceptChatMessageRequestResponseSchema['~standard'] },
})

export const get2ChatSettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'chat_settings.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetChatSettingsResponseSchema['~standard'] },
})

export const put2ChatSettingsHandler = defineHandler({
  json: { '~standard': UpdateChatSettingsRequestSchema['~standard'] },
  response: { '~standard': UpdateChatSettingsResponseSchema['~standard'] },
})

export const get2CommunitiesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'community.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchCommunitiesResponseSchema['~standard'] },
})

export const get2CommunitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: CommunityIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'community.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetCommunitiesByIdResponseSchema['~standard'] },
})

export const get2ComplianceJobsHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'tweets' | 'users'",
      'status?': "'created' | 'in_progress' | 'failed' | 'complete'",
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetComplianceJobsResponseSchema['~standard'] },
})

export const post2ComplianceJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
  json: { '~standard': CreateComplianceJobsRequestSchema['~standard'] },
  response: { '~standard': CreateComplianceJobsResponseSchema['~standard'] },
})

export const get2ComplianceJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetComplianceJobsByIdResponseSchema['~standard'] },
})

export const delete2ComplianceJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': DeleteComplianceJobsByIdResponseSchema['~standard'] },
})

export const get2ComplianceJobsIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
})

export const put2ComplianceJobsIdUploadHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      'compliance_job.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': UploadComplianceJobSubmissionResponseSchema['~standard'] },
})

export const get2ConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'active' | 'inactive' | 'all'",
      'endpoints?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'connection.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetConnectionHistoryResponseSchema['~standard'] },
})

export const delete2ConnectionsHandler = defineHandler({
  json: { '~standard': DeleteConnectionsByUuidsRequestSchema['~standard'] },
  response: { '~standard': DeleteConnectionsByUuidsResponseSchema['~standard'] },
})

export const delete2ConnectionsAllHandler = defineHandler({
  response: { '~standard': DeleteAllConnectionsResponseSchema['~standard'] },
})

export const delete2ConnectionsEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint_id:
        "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
    })['~standard'],
  },
  response: { '~standard': DeleteConnectionsByEndpointResponseSchema['~standard'] },
})

export const post2DmConversationsHandler = defineHandler({
  json: { '~standard': CreateDirectMessagesConversationRequestSchema['~standard'] },
  response: { '~standard': CreateDirectMessagesConversationResponseSchema['~standard'] },
})

export const get2DmConversationsMediaDmIdMediaIdResourceIdHandler = defineHandler({
  param: {
    '~standard': type({ dm_id: 'string', media_id: 'string', resource_id: 'string' })['~standard'],
  },
})

export const get2DmConversationsWithParticipantIdDmEventsHandler = defineHandler({
  param: {
    '~standard': type({ participant_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'post.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetDirectMessagesEventsByParticipantIdResponseSchema['~standard'] },
})

export const post2DmConversationsWithParticipantIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({ participant_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'],
  },
  json: { '~standard': CreateDirectMessagesByParticipantIdRequestSchema['~standard'] },
  response: { '~standard': CreateDirectMessagesByParticipantIdResponseSchema['~standard'] },
})

export const post2DmConversationsDmConversationIdMessagesHandler = defineHandler({
  param: { '~standard': type({ dm_conversation_id: 'string' })['~standard'] },
  json: { '~standard': CreateDirectMessagesByConversationIdRequestSchema['~standard'] },
  response: { '~standard': CreateDirectMessagesByConversationIdResponseSchema['~standard'] },
})

export const get2DmConversationsIdDmEventsHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'post.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetDirectMessagesEventsByConversationIdResponseSchema['~standard'] },
})

export const get2DmEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'post.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetDirectMessagesEventsResponseSchema['~standard'] },
})

export const get2DmEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'dm_event.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'post.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetDirectMessagesEventsByIdResponseSchema['~standard'] },
})

export const delete2DmEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': DeleteDirectMessagesEventsResponseSchema['~standard'] },
})

export const get2LikesComplianceStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamLikesComplianceResponseSchema['~standard'] },
})

export const get2LikesFirehoseStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'like_with_tweet_author.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': StreamLikesFirehoseResponseSchema['~standard'] },
})

export const get2LikesSample10StreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'like_with_tweet_author.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': StreamLikesSample10ResponseSchema['~standard'] },
})

export const post2ListsHandler = defineHandler({
  json: { '~standard': CreateListsRequestSchema['~standard'] },
  response: { '~standard': CreateListsResponseSchema['~standard'] },
})

export const get2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'list.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetListsByIdResponseSchema['~standard'] },
})

export const put2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  json: { '~standard': UpdateListsRequestSchema['~standard'] },
  response: { '~standard': UpdateListsResponseSchema['~standard'] },
})

export const delete2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  response: { '~standard': DeleteListsResponseSchema['~standard'] },
})

export const get2ListsIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetListsFollowersResponseSchema['~standard'] },
})

export const get2ListsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetListsMembersResponseSchema['~standard'] },
})

export const post2ListsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  json: { '~standard': AddListsMemberRequestSchema['~standard'] },
  response: { '~standard': AddListsMemberResponseSchema['~standard'] },
})

export const delete2ListsIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema, user_id: UserIdSchema })['~standard'] },
  response: { '~standard': RemoveListsMemberByUserIdResponseSchema['~standard'] },
})

export const get2ListsIdTweetsHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetListsPostsResponseSchema['~standard'] },
})

export const get2MediaHandler = defineHandler({
  query: {
    '~standard': type({
      media_keys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetMediaByMediaKeysResponseSchema['~standard'] },
})

export const post2MediaAmplifyPostsHandler = defineHandler({
  json: { '~standard': AddPostToAmplifyProgramsRequestSchema['~standard'] },
  response: { '~standard': AddPostToAmplifyProgramsResponseSchema['~standard'] },
})

export const get2MediaAmplifyProgramsHandler = defineHandler({
  response: { '~standard': GetAmplifyProgramsResponseSchema['~standard'] },
})

export const get2MediaAmplifyProgramsProgramIdHandler = defineHandler({
  param: {
    '~standard': type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })['~standard'],
  },
  response: { '~standard': GetAmplifyProgramResponseSchema['~standard'] },
})

export const get2MediaAmplifyProgramsProgramIdPostsHandler = defineHandler({
  param: {
    '~standard': type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })['~standard'],
  },
  response: { '~standard': GetAmplifyProgramPostsResponseSchema['~standard'] },
})

export const get2MediaAnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      media_keys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'granularity?': "'hourly' | 'daily' | 'total'",
      'media_analytics.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetMediaAnalyticsResponseSchema['~standard'] },
})

export const post2MediaLibraryHandler = defineHandler({
  json: { '~standard': AddMediaToLibraryRequestSchema['~standard'] },
  response: { '~standard': AddMediaToLibraryResponseSchema['~standard'] },
})

export const get2MediaLibraryCategoriesHandler = defineHandler({
  query: {
    '~standard': type({ 'lang?': type('string').and(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/) })[
      '~standard'
    ],
  },
  response: { '~standard': GetMediaLibraryCategoriesResponseSchema['~standard'] },
})

export const put2MediaLibraryMediaKeyHandler = defineHandler({
  param: { '~standard': type({ media_key: type('string').and(/^[0-9]+_[0-9]+$/) })['~standard'] },
  json: { '~standard': UpdateMediaInLibraryRequestSchema['~standard'] },
  response: { '~standard': UpdateMediaInLibraryResponseSchema['~standard'] },
})

export const delete2MediaLibraryMediaKeyHandler = defineHandler({
  param: { '~standard': type({ media_key: type('string').and(/^[0-9]+_[0-9]+$/) })['~standard'] },
  json: { '~standard': RemoveMediaFromLibraryRequestSchema['~standard'] },
  response: { '~standard': RemoveMediaFromLibraryResponseSchema['~standard'] },
})

export const post2MediaMetadataHandler = defineHandler({
  json: { '~standard': CreateMediaMetadataRequestSchema['~standard'] },
  response: { '~standard': CreateMediaMetadataResponseSchema['~standard'] },
})

export const post2MediaSubtitlesHandler = defineHandler({
  json: { '~standard': CreateMediaSubtitlesRequestSchema['~standard'] },
  response: { '~standard': CreateMediaSubtitlesResponseSchema['~standard'] },
})

export const delete2MediaSubtitlesHandler = defineHandler({
  json: { '~standard': DeleteMediaSubtitlesRequestSchema['~standard'] },
  response: { '~standard': DeleteMediaSubtitlesResponseSchema['~standard'] },
})

export const get2MediaUploadHandler = defineHandler({
  query: { '~standard': type({ media_id: MediaIdSchema, 'command?': "'STATUS'" })['~standard'] },
  response: { '~standard': GetMediaUploadStatusResponseSchema['~standard'] },
})

export const post2MediaUploadHandler = defineHandler({
  form: { '~standard': MediaUploadRequestSchema['~standard'] },
  json: { '~standard': MediaUploadRequestSchema['~standard'] },
  response: { '~standard': MediaUploadResponseSchema['~standard'] },
})

export const post2MediaUploadInitializeHandler = defineHandler({
  json: { '~standard': InitializeMediaUploadRequestSchema['~standard'] },
  response: { '~standard': InitializeMediaUploadResponseSchema['~standard'] },
})

export const post2MediaUploadIdAppendHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  form: {
    '~standard': type({
      media: type('File | string').describe(
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
      ),
      segment_index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9999')
        .describe("The segment's position in the file, counting from 0."),
      '+': 'reject',
    })['~standard'],
  },
  json: { '~standard': AppendMediaUploadRequestSchema['~standard'] },
  response: { '~standard': AppendMediaUploadResponseSchema['~standard'] },
})

export const post2MediaUploadIdFinalizeHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': FinalizeMediaUploadResponseSchema['~standard'] },
})

export const get2MediaMediaKeyHandler = defineHandler({
  param: {
    '~standard': type({ media_key: type('string').and(/^([0-9]+)_([0-9]+)$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'media.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetMediaByMediaKeyResponseSchema['~standard'] },
})

export const get2NewsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_age_hours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 720',
        ),
      'news.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchNewsResponseSchema['~standard'] },
})

export const get2NewsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  query: {
    '~standard': type({
      'news.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetNewsResponseSchema['~standard'] },
})

export const post2NotesHandler = defineHandler({
  json: { '~standard': CreateCommunityNotesRequestSchema['~standard'] },
  response: { '~standard': CreateCommunityNotesResponseSchema['~standard'] },
})

export const post2NotesEvaluateHandler = defineHandler({
  json: { '~standard': EvaluateCommunityNotesRequestSchema['~standard'] },
  response: { '~standard': EvaluateCommunityNotesResponseSchema['~standard'] },
})

export const get2NotesSearchNotesWrittenHandler = defineHandler({
  query: {
    '~standard': type({
      test_mode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'note.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'id' | 'info' | 'scoring_status' | 'status' | 'test_result'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Note object.'),
    })['~standard'],
  },
  response: { '~standard': SearchCommunityNotesWrittenResponseSchema['~standard'] },
})

export const get2NotesSearchPostsEligibleForNotesHandler = defineHandler({
  query: {
    '~standard': type({
      test_mode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'post_selection?': 'string',
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchEligiblePostsResponseSchema['~standard'] },
})

export const delete2NotesIdHandler = defineHandler({
  param: { '~standard': type({ id: NoteIdSchema })['~standard'] },
  response: { '~standard': DeleteCommunityNotesResponseSchema['~standard'] },
})

export const get2OpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const get2PostsDraftsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
    })['~standard'],
  },
  response: { '~standard': GetPostDraftsResponseSchema['~standard'] },
})

export const post2PostsDraftsHandler = defineHandler({
  json: { '~standard': CreatePostDraftRequestSchema['~standard'] },
  response: { '~standard': CreatePostDraftResponseSchema['~standard'] },
})

export const delete2PostsDraftsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': DeletePostDraftResponseSchema['~standard'] },
})

export const get2RegionHandler = defineHandler({
  response: { '~standard': GetRegionResponseSchema['~standard'] },
})

export const get2SourcesHandler = defineHandler({
  response: { '~standard': ListSourcesResponseSchema['~standard'] },
})

export const post2SourcesHandler = defineHandler({
  json: { '~standard': CreateSourceRequestSchema['~standard'] },
  response: { '~standard': CreateSourceResponseSchema['~standard'] },
})

export const get2SourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetSourceResponseSchema['~standard'] },
})

export const put2SourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateSourceRequestSchema['~standard'] },
  response: { '~standard': UpdateSourceResponseSchema['~standard'] },
})

export const delete2SourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeleteSourceResponseSchema['~standard'] },
})

export const get2SourcesIdStreamKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetSourceStreamKeyResponseSchema['~standard'] },
})

export const get2SpacesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      'space.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': GetSpacesByIdsResponseSchema['~standard'] },
})

export const get2SpacesByCreatorIdsHandler = defineHandler({
  query: {
    '~standard': type({
      user_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'space.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': GetSpacesByCreatorIdsResponseSchema['~standard'] },
})

export const get2SpacesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'state?': "'live' | 'scheduled' | 'all'",
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'space.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': SearchSpacesResponseSchema['~standard'] },
})

export const get2SpacesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'space.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': GetSpacesByIdResponseSchema['~standard'] },
})

export const get2SpacesIdBuyersHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetSpacesBuyersResponseSchema['~standard'] },
})

export const get2SpacesIdTweetsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetSpacesPostsResponseSchema['~standard'] },
})

export const get2TrendsByWoeidWoeidHandler = defineHandler({
  param: {
    '~standard': type({
      woeid: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_trends?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'trend.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'trend_name' | 'tweet_count'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Trend object.'),
    })['~standard'],
  },
  response: { '~standard': GetTrendsByWoeidResponseSchema['~standard'] },
})

export const get2TrendsLocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'trend_location.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetTrendsLocationsResponseSchema['~standard'] },
})

export const get2TweetsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PostIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsByIdsResponseSchema['~standard'] },
})

export const post2TweetsHandler = defineHandler({
  json: { '~standard': CreatePostsRequestSchema['~standard'] },
  response: { '~standard': CreatePostsResponseSchema['~standard'] },
})

export const get2TweetsAnalyticsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AnalyticsIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      start_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      end_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'granularity?': "'hourly' | 'weekly' | 'daily' | 'total'",
      'analytics.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsAnalyticsResponseSchema['~standard'] },
})

export const get2TweetsComplianceStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsComplianceResponseSchema['~standard'] },
})

export const get2TweetsCountsAllHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'granularity?': "'minute' | 'hour' | 'day'",
      'search_count.fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPostsCountsAllResponseSchema['~standard'] },
})

export const get2TweetsCountsRecentHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'granularity?': "'minute' | 'hour' | 'day'",
      'search_count.fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPostsCountsRecentResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsFirehoseResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamLangEnHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 8',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsFirehoseEnResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamLangJaHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsFirehoseJaResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamLangKoHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsFirehoseKoResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamLangPtHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsFirehosePtResponseSchema['~standard'] },
})

export const get2TweetsLabelStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamLabelsComplianceResponseSchema['~standard'] },
})

export const get2TweetsSampleStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsSampleResponseSchema['~standard'] },
})

export const get2TweetsSample10StreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsSample10ResponseSchema['~standard'] },
})

export const get2TweetsSearchAllHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
        ),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'sort_order?': "'recency' | 'relevancy'",
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchPostsAllResponseSchema['~standard'] },
})

export const get2TweetsSearchRecentHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'sort_order?': "'recency' | 'relevancy'",
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchPostsRecentResponseSchema['~standard'] },
})

export const get2TweetsSearchStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'media.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'poll.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type.enumerated(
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
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'place.fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPostsResponseSchema['~standard'] },
})

export const get2TweetsSearchStreamRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(type('unknown[] <= 1000')),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': GetRulesResponseSchema['~standard'] },
})

export const post2TweetsSearchStreamRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': UpdateRulesRequestSchema['~standard'] },
  response: { '~standard': UpdateRulesResponseSchema['~standard'] },
})

export const get2TweetsSearchStreamRulesCountsHandler = defineHandler({
  query: { '~standard': type({ 'rules_count.fields?': 'string' })['~standard'] },
  response: { '~standard': GetRuleCountsResponseSchema['~standard'] },
})

export const get2TweetsSearchWebhooksHandler = defineHandler({
  response: { '~standard': GetWebhooksStreamLinksResponseSchema['~standard'] },
})

export const post2TweetsSearchWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': CreateWebhooksStreamLinkResponseSchema['~standard'] },
})

export const delete2TweetsSearchWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': DeleteWebhooksStreamLinkResponseSchema['~standard'] },
})

export const get2TweetsIdHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsByIdResponseSchema['~standard'] },
})

export const delete2TweetsIdHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  response: { '~standard': DeletePostsResponseSchema['~standard'] },
})

export const get2TweetsIdLikingUsersHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsLikingUsersResponseSchema['~standard'] },
})

export const get2TweetsIdQuoteTweetsHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsQuotedPostsResponseSchema['~standard'] },
})

export const get2TweetsIdRetweetedByHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsRepostedByResponseSchema['~standard'] },
})

export const get2TweetsIdRetweetsHandler = defineHandler({
  param: { '~standard': type({ id: PostIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetPostsRepostsResponseSchema['~standard'] },
})

export const put2TweetsTweetIdHiddenHandler = defineHandler({
  param: { '~standard': type({ tweet_id: PostIdSchema })['~standard'] },
  json: { '~standard': HidePostsReplyRequestSchema['~standard'] },
  response: { '~standard': HidePostsReplyResponseSchema['~standard'] },
})

export const get2UsageCreditsHandler = defineHandler({
  response: { '~standard': GetUsageCreditsResponseSchema['~standard'] },
})

export const get2UsageTweetsHandler = defineHandler({
  query: {
    '~standard': type({
      'days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 90',
        ),
      'usage.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsageResponseSchema['~standard'] },
})

export const get2UsersHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersByIdsResponseSchema['~standard'] },
})

export const get2UsersByHandler = defineHandler({
  query: {
    '~standard': type({
      usernames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[A-Za-z0-9_]{1,15}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersByUsernamesResponseSchema['~standard'] },
})

export const get2UsersByUsernameUsernameHandler = defineHandler({
  param: {
    '~standard': type({ username: type('string').and(/^[A-Za-z0-9_]{1,15}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersByUsernameResponseSchema['~standard'] },
})

export const get2UsersComplianceStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': StreamUsersComplianceResponseSchema['~standard'] },
})

export const get2UsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersMeResponseSchema['~standard'] },
})

export const get2UsersMeFollowersHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersMeFollowersResponseSchema['~standard'] },
})

export const get2UsersMeFollowingHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersMeFollowingResponseSchema['~standard'] },
})

export const get2UsersPersonalizedTrendsHandler = defineHandler({
  query: {
    '~standard': type({
      'personalized_trend.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'category' | 'post_count' | 'trend_name' | 'trending_since'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a PersonalizedTrend object.'),
    })['~standard'],
  },
  response: { '~standard': GetTrendsPersonalizedTrendsResponseSchema['~standard'] },
})

export const get2UsersPublicKeysHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PublicKeyIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'public_key.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersPublicKeysResponseSchema['~standard'] },
})

export const get2UsersRepostsOfMeHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersRepostsOfMeResponseSchema['~standard'] },
})

export const get2UsersSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .and(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'next_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': SearchUsersResponseSchema['~standard'] },
})

export const get2UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersByIdResponseSchema['~standard'] },
})

export const get2UsersIdAffiliatesHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': 'string',
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersAffiliatesResponseSchema['~standard'] },
})

export const get2UsersIdBlockingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersBlockingResponseSchema['~standard'] },
})

export const post2UsersIdBlockingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': UsersIdBlockRequestSchema['~standard'] },
  response: { '~standard': UsersIdBlockResponseSchema['~standard'] },
})

export const get2UsersIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersBookmarksResponseSchema['~standard'] },
})

export const post2UsersIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': CreateUsersBookmarkRequestSchema['~standard'] },
  response: { '~standard': CreateUsersBookmarkResponseSchema['~standard'] },
})

export const get2UsersIdBookmarksFoldersHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: { '~standard': GetUsersBookmarkFoldersResponseSchema['~standard'] },
})

export const post2UsersIdBookmarksFoldersHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': CreateUsersBookmarkFolderRequestSchema['~standard'] },
  response: { '~standard': CreateUsersBookmarkFolderResponseSchema['~standard'] },
})

export const get2UsersIdBookmarksFoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdSchema, folder_id: type('string').and(/^[0-9]{1,19}$/) })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetUsersBookmarksByFolderIdResponseSchema['~standard'] },
})

export const delete2UsersIdBookmarksTweetIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema, tweet_id: PostIdSchema })['~standard'] },
  response: { '~standard': DeleteUsersBookmarkResponseSchema['~standard'] },
})

export const get2UsersIdBroadcastsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: { '~standard': type({ 'pagination_token?': 'string' })['~standard'] },
  response: { '~standard': ListUserBroadcastsResponseSchema['~standard'] },
})

export const post2UsersIdBroadcastsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': CreateUserBroadcastRequestSchema['~standard'] },
  response: { '~standard': CreateUserBroadcastResponseSchema['~standard'] },
})

export const get2UsersIdBroadcastsBroadcastIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: UserIdSchema,
      broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
    })['~standard'],
  },
  response: { '~standard': GetUserBroadcastResponseSchema['~standard'] },
})

export const delete2UsersIdBroadcastsBroadcastIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: UserIdSchema,
      broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
    })['~standard'],
  },
  response: { '~standard': DeleteUserBroadcastResponseSchema['~standard'] },
})

export const put2UsersIdBroadcastsBroadcastIdStateHandler = defineHandler({
  param: {
    '~standard': type({
      id: UserIdSchema,
      broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
    })['~standard'],
  },
  json: { '~standard': UpdateUserBroadcastStateRequestSchema['~standard'] },
  response: { '~standard': UpdateUserBroadcastStateResponseSchema['~standard'] },
})

export const post2UsersIdDmBlockHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  response: { '~standard': BlockUsersDmsResponseSchema['~standard'] },
})

export const post2UsersIdDmUnblockHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  response: { '~standard': UnblockUsersDmsResponseSchema['~standard'] },
})

export const get2UsersIdFollowedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'list.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersFollowedListsResponseSchema['~standard'] },
})

export const post2UsersIdFollowedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': FollowListRequestSchema['~standard'] },
  response: { '~standard': FollowListResponseSchema['~standard'] },
})

export const delete2UsersIdFollowedListsListIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema, list_id: ListIdSchema })['~standard'] },
  response: { '~standard': UnfollowListResponseSchema['~standard'] },
})

export const get2UsersIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersFollowersResponseSchema['~standard'] },
})

export const get2UsersIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
      ),
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersFollowingResponseSchema['~standard'] },
})

export const post2UsersIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': FollowUserRequestSchema['~standard'] },
  response: { '~standard': FollowUserResponseSchema['~standard'] },
})

export const get2UsersIdLikedTweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersLikedPostsResponseSchema['~standard'] },
})

export const post2UsersIdLikesHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': LikePostRequestSchema['~standard'] },
  response: { '~standard': LikePostResponseSchema['~standard'] },
})

export const delete2UsersIdLikesTweetIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema, tweet_id: PostIdSchema })['~standard'] },
  response: { '~standard': UnlikePostResponseSchema['~standard'] },
})

export const get2UsersIdListMembershipsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'list.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersListMembershipsResponseSchema['~standard'] },
})

export const get2UsersIdMentionsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersMentionsResponseSchema['~standard'] },
})

export const get2UsersIdMutingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': 'string',
      'user.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersMutingResponseSchema['~standard'] },
})

export const post2UsersIdMutingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': MuteUserRequestSchema['~standard'] },
  response: { '~standard': MuteUserResponseSchema['~standard'] },
})

export const get2UsersIdOwnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': 'string',
      'list.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersOwnedListsResponseSchema['~standard'] },
})

export const get2UsersIdPinnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'list.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersPinnedListsResponseSchema['~standard'] },
})

export const post2UsersIdPinnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': PinListRequestSchema['~standard'] },
  response: { '~standard': PinListResponseSchema['~standard'] },
})

export const delete2UsersIdPinnedListsListIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema, list_id: ListIdSchema })['~standard'] },
  response: { '~standard': UnpinListResponseSchema['~standard'] },
})

export const get2UsersIdPublicKeysHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'public_key.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersPublicKeyResponseSchema['~standard'] },
})

export const post2UsersIdPublicKeysHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': AddUserPublicKeyRequestSchema['~standard'] },
  response: { '~standard': AddUserPublicKeyResponseSchema['~standard'] },
})

export const post2UsersIdRetweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': RepostPostRequestSchema['~standard'] },
  response: { '~standard': RepostPostResponseSchema['~standard'] },
})

export const delete2UsersIdRetweetsSourceTweetIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdSchema, source_tweet_id: type('string').and(/^[0-9]{1,19}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': UnrepostPostResponseSchema['~standard'] },
})

export const get2UsersIdSourcesHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  response: { '~standard': ListUserSourcesResponseSchema['~standard'] },
})

export const post2UsersIdSourcesHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  json: { '~standard': CreateUserSourceRequestSchema['~standard'] },
  response: { '~standard': CreateUserSourceResponseSchema['~standard'] },
})

export const get2UsersIdSourcesSourceIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': GetUserSourceResponseSchema['~standard'] },
})

export const put2UsersIdSourcesSourceIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) })[
      '~standard'
    ],
  },
  json: { '~standard': UpdateUserSourceRequestSchema['~standard'] },
  response: { '~standard': UpdateUserSourceResponseSchema['~standard'] },
})

export const delete2UsersIdSourcesSourceIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': DeleteUserSourceResponseSchema['~standard'] },
})

export const get2UsersIdTimelinesReverseChronologicalHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'replies' | 'retweets'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersTimelineResponseSchema['~standard'] },
})

export const get2UsersIdTweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type('string').and(/^[0-9]{1,19}$/),
      'until_id?': type('string').and(/^[0-9]{1,19}$/),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'post.fields?': type('unknown')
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
      'expansions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user.fields?': type('unknown')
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
      'media.fields?': type('unknown')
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
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'place.fields?': type('unknown')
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
    })['~standard'],
  },
  response: { '~standard': GetUsersPostsResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdBlockingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })['~standard'],
  },
  response: { '~standard': UsersIdUnblockResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdFollowingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })['~standard'],
  },
  response: { '~standard': UnfollowUserResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdMutingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })['~standard'],
  },
  response: { '~standard': UnmuteUserResponseSchema['~standard'] },
})

export const get2WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'webhook_config.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'created_at' | 'id' | 'url' | 'valid'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a WebhookConfig object.'),
    })['~standard'],
  },
  response: { '~standard': GetWebhooksResponseSchema['~standard'] },
})

export const post2WebhooksHandler = defineHandler({
  json: { '~standard': CreateWebhooksRequestSchema['~standard'] },
  response: { '~standard': CreateWebhooksResponseSchema['~standard'] },
})

export const post2WebhooksReplayHandler = defineHandler({
  json: { '~standard': CreateWebhookReplayJobRequestSchema['~standard'] },
  response: { '~standard': CreateWebhookReplayJobResponseSchema['~standard'] },
})

export const put2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': ValidateWebhooksResponseSchema['~standard'] },
})

export const delete2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })['~standard'] },
  response: { '~standard': DeleteWebhooksResponseSchema['~standard'] },
})
