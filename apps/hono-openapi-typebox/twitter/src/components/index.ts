import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AcceptChatMessageRequestResponseDataSchema = Type.Object(
  { accepted: Type.Boolean({ description: 'Whether the message request was accepted.' }) },
  { ref: 'AcceptChatMessageRequestResponseData' },
)

export type AcceptChatMessageRequestResponseData = Static<
  typeof AcceptChatMessageRequestResponseDataSchema
>

export const ResourceNotFoundProblemSchema = Type.Object(
  {
    detail: Type.String(),
    parameter: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/resource-not-found'),
    value: Type.Optional(Type.String()),
  },
  { ref: 'ResourceNotFoundProblem' },
)

export type ResourceNotFoundProblem = Static<typeof ResourceNotFoundProblemSchema>

export const InvalidRequestProblemSchema = Type.Object(
  {
    detail: Type.String(),
    parameter: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/invalid-request'),
    value: Type.Optional(Type.String()),
  },
  { ref: 'InvalidRequestProblem' },
)

export type InvalidRequestProblem = Static<typeof InvalidRequestProblemSchema>

export const NotAuthorizedForResourceProblemSchema = Type.Object(
  {
    detail: Type.String(),
    parameter: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.String(),
    section: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/not-authorized-for-resource'),
    value: Type.Optional(Type.String()),
  },
  { ref: 'NotAuthorizedForResourceProblem' },
)

export type NotAuthorizedForResourceProblem = Static<typeof NotAuthorizedForResourceProblemSchema>

export const NotAuthorizedForFieldProblemSchema = Type.Object(
  {
    detail: Type.String(),
    field: Type.String(),
    parameter: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/not-authorized-for-field'),
    value: Type.Optional(Type.String()),
  },
  { ref: 'NotAuthorizedForFieldProblem' },
)

export type NotAuthorizedForFieldProblem = Static<typeof NotAuthorizedForFieldProblemSchema>

export const FieldUnauthorizedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    field: Type.String(),
    resource_type: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/field-unauthorized'),
  },
  { ref: 'FieldUnauthorizedProblem' },
)

export type FieldUnauthorizedProblem = Static<typeof FieldUnauthorizedProblemSchema>

export const FieldHydrationFailureProblemSchema = Type.Object(
  {
    detail: Type.String(),
    field: Type.String(),
    resource_type: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/field-hydration-failure'),
  },
  { ref: 'FieldHydrationFailureProblem' },
)

export type FieldHydrationFailureProblem = Static<typeof FieldHydrationFailureProblemSchema>

export const ResourceUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/resource-unavailable'),
  },
  { ref: 'ResourceUnavailableProblem' },
)

export type ResourceUnavailableProblem = Static<typeof ResourceUnavailableProblemSchema>

export const DisallowedResourceProblemSchema = Type.Object(
  {
    detail: Type.String(),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/disallowed-resource'),
  },
  { ref: 'DisallowedResourceProblem' },
)

export type DisallowedResourceProblem = Static<typeof DisallowedResourceProblemSchema>

export const RecipientNotMessageableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/recipient-not-messageable'),
  },
  { ref: 'RecipientNotMessageableProblem' },
)

export type RecipientNotMessageableProblem = Static<typeof RecipientNotMessageableProblemSchema>

export const InternalErrorProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/internal-error'),
  },
  { ref: 'InternalErrorProblem' },
)

export type InternalErrorProblem = Static<typeof InternalErrorProblemSchema>

export const ChatPermissionsUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
  },
  { ref: 'ChatPermissionsUnavailableProblem' },
)

export type ChatPermissionsUnavailableProblem = Static<
  typeof ChatPermissionsUnavailableProblemSchema
>

export const EncryptionRequiredProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/encryption-required'),
  },
  { ref: 'EncryptionRequiredProblem' },
)

export type EncryptionRequiredProblem = Static<typeof EncryptionRequiredProblemSchema>

export const MessageRequestNotSupportedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/message-request-not-supported'),
  },
  { ref: 'MessageRequestNotSupportedProblem' },
)

export type MessageRequestNotSupportedProblem = Static<
  typeof MessageRequestNotSupportedProblemSchema
>

export const RecipientXchatSetupRequiredProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
  },
  { ref: 'RecipientXchatSetupRequiredProblem' },
)

export type RecipientXchatSetupRequiredProblem = Static<
  typeof RecipientXchatSetupRequiredProblemSchema
>

export const UnencryptedSendNotAllowedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
  },
  { ref: 'UnencryptedSendNotAllowedProblem' },
)

export type UnencryptedSendNotAllowedProblem = Static<typeof UnencryptedSendNotAllowedProblemSchema>

export const XchatSetupRequiredProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/xchat-setup-required'),
  },
  { ref: 'XchatSetupRequiredProblem' },
)

export type XchatSetupRequiredProblem = Static<typeof XchatSetupRequiredProblemSchema>

export const DmBadAttachmentProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-attachment'),
  },
  { ref: 'DmBadAttachmentProblem' },
)

export type DmBadAttachmentProblem = Static<typeof DmBadAttachmentProblemSchema>

export const DmBadCtaProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-cta'),
  },
  { ref: 'DmBadCtaProblem' },
)

export type DmBadCtaProblem = Static<typeof DmBadCtaProblemSchema>

export const DmBadCustomProfileProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-custom-profile'),
  },
  { ref: 'DmBadCustomProfileProblem' },
)

export type DmBadCustomProfileProblem = Static<typeof DmBadCustomProfileProblemSchema>

export const DmBadMediaProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-media'),
  },
  { ref: 'DmBadMediaProblem' },
)

export type DmBadMediaProblem = Static<typeof DmBadMediaProblemSchema>

export const DmBadQuickReplyProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-quick-reply'),
  },
  { ref: 'DmBadQuickReplyProblem' },
)

export type DmBadQuickReplyProblem = Static<typeof DmBadQuickReplyProblemSchema>

export const DmBadUrlProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-bad-url'),
  },
  { ref: 'DmBadUrlProblem' },
)

export type DmBadUrlProblem = Static<typeof DmBadUrlProblemSchema>

export const DmConversationNameTooLongProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
  },
  { ref: 'DmConversationNameTooLongProblem' },
)

export type DmConversationNameTooLongProblem = Static<typeof DmConversationNameTooLongProblemSchema>

export const DmConversationNotFoundProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-conversation-not-found'),
  },
  { ref: 'DmConversationNotFoundProblem' },
)

export type DmConversationNotFoundProblem = Static<typeof DmConversationNotFoundProblemSchema>

export const DmDuplicateProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-duplicate'),
  },
  { ref: 'DmDuplicateProblem' },
)

export type DmDuplicateProblem = Static<typeof DmDuplicateProblemSchema>

export const DmInactiveDeviceProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-inactive-device'),
  },
  { ref: 'DmInactiveDeviceProblem' },
)

export type DmInactiveDeviceProblem = Static<typeof DmInactiveDeviceProblemSchema>

export const DmNotDeliveredProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-not-delivered'),
  },
  { ref: 'DmNotDeliveredProblem' },
)

export type DmNotDeliveredProblem = Static<typeof DmNotDeliveredProblemSchema>

export const DmNotFoundProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-not-found'),
  },
  { ref: 'DmNotFoundProblem' },
)

export type DmNotFoundProblem = Static<typeof DmNotFoundProblemSchema>

export const DmNotOwnerProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-not-owner'),
  },
  { ref: 'DmNotOwnerProblem' },
)

export type DmNotOwnerProblem = Static<typeof DmNotOwnerProblemSchema>

export const DmParticipantNotAddedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-participant-not-added'),
  },
  { ref: 'DmParticipantNotAddedProblem' },
)

export type DmParticipantNotAddedProblem = Static<typeof DmParticipantNotAddedProblemSchema>

export const DmParticipantNotFoundProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-participant-not-found'),
  },
  { ref: 'DmParticipantNotFoundProblem' },
)

export type DmParticipantNotFoundProblem = Static<typeof DmParticipantNotFoundProblemSchema>

export const DmParticipantRestrictedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-participant-restricted'),
  },
  { ref: 'DmParticipantRestrictedProblem' },
)

export type DmParticipantRestrictedProblem = Static<typeof DmParticipantRestrictedProblemSchema>

export const DmParticipantUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-participant-unavailable'),
  },
  { ref: 'DmParticipantUnavailableProblem' },
)

export type DmParticipantUnavailableProblem = Static<typeof DmParticipantUnavailableProblemSchema>

export const DmRateLimitedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-rate-limited'),
  },
  { ref: 'DmRateLimitedProblem' },
)

export type DmRateLimitedProblem = Static<typeof DmRateLimitedProblemSchema>

export const DmRecipientBlocksSenderProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
  },
  { ref: 'DmRecipientBlocksSenderProblem' },
)

export type DmRecipientBlocksSenderProblem = Static<typeof DmRecipientBlocksSenderProblemSchema>

export const DmRecipientCannotReceiveProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
  },
  { ref: 'DmRecipientCannotReceiveProblem' },
)

export type DmRecipientCannotReceiveProblem = Static<typeof DmRecipientCannotReceiveProblemSchema>

export const DmRecipientEncryptedUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
  },
  { ref: 'DmRecipientEncryptedUnavailableProblem' },
)

export type DmRecipientEncryptedUnavailableProblem = Static<
  typeof DmRecipientEncryptedUnavailableProblemSchema
>

export const DmRecipientNotAcceptingProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
  },
  { ref: 'DmRecipientNotAcceptingProblem' },
)

export type DmRecipientNotAcceptingProblem = Static<typeof DmRecipientNotAcceptingProblemSchema>

export const DmRecipientNotFoundProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-not-found'),
  },
  { ref: 'DmRecipientNotFoundProblem' },
)

export type DmRecipientNotFoundProblem = Static<typeof DmRecipientNotFoundProblemSchema>

export const DmRecipientRestrictsGroupsProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
  },
  { ref: 'DmRecipientRestrictsGroupsProblem' },
)

export type DmRecipientRestrictsGroupsProblem = Static<
  typeof DmRecipientRestrictsGroupsProblemSchema
>

export const DmRecipientUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-recipient-unavailable'),
  },
  { ref: 'DmRecipientUnavailableProblem' },
)

export type DmRecipientUnavailableProblem = Static<typeof DmRecipientUnavailableProblemSchema>

export const DmRequestInProgressProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-request-in-progress'),
  },
  { ref: 'DmRequestInProgressProblem' },
)

export type DmRequestInProgressProblem = Static<typeof DmRequestInProgressProblemSchema>

export const DmSafetyLimitedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-safety-limited'),
  },
  { ref: 'DmSafetyLimitedProblem' },
)

export type DmSafetyLimitedProblem = Static<typeof DmSafetyLimitedProblemSchema>

export const DmSafetyRejectedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-safety-rejected'),
  },
  { ref: 'DmSafetyRejectedProblem' },
)

export type DmSafetyRejectedProblem = Static<typeof DmSafetyRejectedProblemSchema>

export const DmSenderBlocksRecipientProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
  },
  { ref: 'DmSenderBlocksRecipientProblem' },
)

export type DmSenderBlocksRecipientProblem = Static<typeof DmSenderBlocksRecipientProblemSchema>

export const DmSenderDeclinedDmsProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-declined-dms'),
  },
  { ref: 'DmSenderDeclinedDmsProblem' },
)

export type DmSenderDeclinedDmsProblem = Static<typeof DmSenderDeclinedDmsProblemSchema>

export const DmSenderDmsClosedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-dms-closed'),
  },
  { ref: 'DmSenderDmsClosedProblem' },
)

export type DmSenderDmsClosedProblem = Static<typeof DmSenderDmsClosedProblemSchema>

export const DmSenderEncryptedUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
  },
  { ref: 'DmSenderEncryptedUnavailableProblem' },
)

export type DmSenderEncryptedUnavailableProblem = Static<
  typeof DmSenderEncryptedUnavailableProblemSchema
>

export const DmSenderNotInConversationProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
  },
  { ref: 'DmSenderNotInConversationProblem' },
)

export type DmSenderNotInConversationProblem = Static<typeof DmSenderNotInConversationProblemSchema>

export const DmSenderNotPermittedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-permitted'),
  },
  { ref: 'DmSenderNotPermittedProblem' },
)

export type DmSenderNotPermittedProblem = Static<typeof DmSenderNotPermittedProblemSchema>

export const DmSenderNotVerifiedProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-verified'),
  },
  { ref: 'DmSenderNotVerifiedProblem' },
)

export type DmSenderNotVerifiedProblem = Static<typeof DmSenderNotVerifiedProblemSchema>

export const DmSenderPhoneRequiredProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-phone-required'),
  },
  { ref: 'DmSenderPhoneRequiredProblem' },
)

export type DmSenderPhoneRequiredProblem = Static<typeof DmSenderPhoneRequiredProblemSchema>

export const DmSenderReadOnlyProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-read-only'),
  },
  { ref: 'DmSenderReadOnlyProblem' },
)

export type DmSenderReadOnlyProblem = Static<typeof DmSenderReadOnlyProblemSchema>

export const DmSenderUnavailableProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-sender-unavailable'),
  },
  { ref: 'DmSenderUnavailableProblem' },
)

export type DmSenderUnavailableProblem = Static<typeof DmSenderUnavailableProblemSchema>

export const DmTextEmptyProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-text-empty'),
  },
  { ref: 'DmTextEmptyProblem' },
)

export type DmTextEmptyProblem = Static<typeof DmTextEmptyProblemSchema>

export const DmTextTooLongProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-text-too-long'),
  },
  { ref: 'DmTextTooLongProblem' },
)

export type DmTextTooLongProblem = Static<typeof DmTextTooLongProblemSchema>

export const DmTooFewParticipantsProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-too-few-participants'),
  },
  { ref: 'DmTooFewParticipantsProblem' },
)

export type DmTooFewParticipantsProblem = Static<typeof DmTooFewParticipantsProblemSchema>

export const DmTooManyParticipantsProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-too-many-participants'),
  },
  { ref: 'DmTooManyParticipantsProblem' },
)

export type DmTooManyParticipantsProblem = Static<typeof DmTooManyParticipantsProblemSchema>

export const DmUnsupportedMessageProblemSchema = Type.Object(
  {
    detail: Type.String(),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.Literal('https://api.x.com/2/problems/dm-unsupported-message'),
  },
  { ref: 'DmUnsupportedMessageProblem' },
)

export type DmUnsupportedMessageProblem = Static<typeof DmUnsupportedMessageProblemSchema>

export const DuplicateRuleProblemSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    title: Type.String(),
    type: Type.Literal('https://api.twitter.com/2/problems/duplicate-rules'),
    value: Type.String(),
  },
  { ref: 'DuplicateRuleProblem' },
)

export type DuplicateRuleProblem = Static<typeof DuplicateRuleProblemSchema>

export const InvalidRuleProblemSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    details: Type.Array(Type.String()),
    title: Type.String(),
    type: Type.Literal('https://api.twitter.com/2/problems/invalid-rules'),
    value: Type.Optional(Type.String()),
  },
  { ref: 'InvalidRuleProblem' },
)

export type InvalidRuleProblem = Static<typeof InvalidRuleProblemSchema>

export const ProblemSchema = Type.Union(
  [
    Type.Intersect([
      ResourceNotFoundProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/resource-not-found') }),
    ]),
    Type.Intersect([
      InvalidRequestProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/invalid-request') }),
    ]),
    Type.Intersect([
      NotAuthorizedForResourceProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/not-authorized-for-resource'),
      }),
    ]),
    Type.Intersect([
      NotAuthorizedForFieldProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/not-authorized-for-field') }),
    ]),
    Type.Intersect([
      FieldUnauthorizedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/field-unauthorized') }),
    ]),
    Type.Intersect([
      FieldHydrationFailureProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/field-hydration-failure') }),
    ]),
    Type.Intersect([
      ResourceUnavailableProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/resource-unavailable') }),
    ]),
    Type.Intersect([
      DisallowedResourceProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/disallowed-resource') }),
    ]),
    Type.Intersect([
      RecipientNotMessageableProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/recipient-not-messageable') }),
    ]),
    Type.Intersect([
      InternalErrorProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/internal-error') }),
    ]),
    Type.Intersect([
      ChatPermissionsUnavailableProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/chat-permissions-unavailable'),
      }),
    ]),
    Type.Intersect([
      EncryptionRequiredProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/encryption-required') }),
    ]),
    Type.Intersect([
      MessageRequestNotSupportedProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/message-request-not-supported'),
      }),
    ]),
    Type.Intersect([
      RecipientXchatSetupRequiredProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/recipient-xchat-setup-required'),
      }),
    ]),
    Type.Intersect([
      UnencryptedSendNotAllowedProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/unencrypted-send-not-allowed'),
      }),
    ]),
    Type.Intersect([
      XchatSetupRequiredProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/xchat-setup-required') }),
    ]),
    Type.Intersect([
      DmBadAttachmentProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-attachment') }),
    ]),
    Type.Intersect([
      DmBadCtaProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-cta') }),
    ]),
    Type.Intersect([
      DmBadCustomProfileProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-custom-profile') }),
    ]),
    Type.Intersect([
      DmBadMediaProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-media') }),
    ]),
    Type.Intersect([
      DmBadQuickReplyProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-quick-reply') }),
    ]),
    Type.Intersect([
      DmBadUrlProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-bad-url') }),
    ]),
    Type.Intersect([
      DmConversationNameTooLongProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-conversation-name-too-long'),
      }),
    ]),
    Type.Intersect([
      DmConversationNotFoundProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-conversation-not-found') }),
    ]),
    Type.Intersect([
      DmDuplicateProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-duplicate') }),
    ]),
    Type.Intersect([
      DmInactiveDeviceProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-inactive-device') }),
    ]),
    Type.Intersect([
      DmNotDeliveredProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-not-delivered') }),
    ]),
    Type.Intersect([
      DmNotFoundProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-not-found') }),
    ]),
    Type.Intersect([
      DmNotOwnerProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-not-owner') }),
    ]),
    Type.Intersect([
      DmParticipantNotAddedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-participant-not-added') }),
    ]),
    Type.Intersect([
      DmParticipantNotFoundProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-participant-not-found') }),
    ]),
    Type.Intersect([
      DmParticipantRestrictedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-participant-restricted') }),
    ]),
    Type.Intersect([
      DmParticipantUnavailableProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-participant-unavailable'),
      }),
    ]),
    Type.Intersect([
      DmRateLimitedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-rate-limited') }),
    ]),
    Type.Intersect([
      DmRecipientBlocksSenderProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-recipient-blocks-sender'),
      }),
    ]),
    Type.Intersect([
      DmRecipientCannotReceiveProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-recipient-cannot-receive'),
      }),
    ]),
    Type.Intersect([
      DmRecipientEncryptedUnavailableProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-recipient-encrypted-unavailable'),
      }),
    ]),
    Type.Intersect([
      DmRecipientNotAcceptingProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-recipient-not-accepting'),
      }),
    ]),
    Type.Intersect([
      DmRecipientNotFoundProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-recipient-not-found') }),
    ]),
    Type.Intersect([
      DmRecipientRestrictsGroupsProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-recipient-restricts-groups'),
      }),
    ]),
    Type.Intersect([
      DmRecipientUnavailableProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-recipient-unavailable') }),
    ]),
    Type.Intersect([
      DmRequestInProgressProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-request-in-progress') }),
    ]),
    Type.Intersect([
      DmSafetyLimitedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-safety-limited') }),
    ]),
    Type.Intersect([
      DmSafetyRejectedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-safety-rejected') }),
    ]),
    Type.Intersect([
      DmSenderBlocksRecipientProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-sender-blocks-recipient'),
      }),
    ]),
    Type.Intersect([
      DmSenderDeclinedDmsProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-declined-dms') }),
    ]),
    Type.Intersect([
      DmSenderDmsClosedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-dms-closed') }),
    ]),
    Type.Intersect([
      DmSenderEncryptedUnavailableProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-sender-encrypted-unavailable'),
      }),
    ]),
    Type.Intersect([
      DmSenderNotInConversationProblemSchema,
      Type.Object({
        type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-in-conversation'),
      }),
    ]),
    Type.Intersect([
      DmSenderNotPermittedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-permitted') }),
    ]),
    Type.Intersect([
      DmSenderNotVerifiedProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-not-verified') }),
    ]),
    Type.Intersect([
      DmSenderPhoneRequiredProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-phone-required') }),
    ]),
    Type.Intersect([
      DmSenderReadOnlyProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-read-only') }),
    ]),
    Type.Intersect([
      DmSenderUnavailableProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-sender-unavailable') }),
    ]),
    Type.Intersect([
      DmTextEmptyProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-text-empty') }),
    ]),
    Type.Intersect([
      DmTextTooLongProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-text-too-long') }),
    ]),
    Type.Intersect([
      DmTooFewParticipantsProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-too-few-participants') }),
    ]),
    Type.Intersect([
      DmTooManyParticipantsProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-too-many-participants') }),
    ]),
    Type.Intersect([
      DmUnsupportedMessageProblemSchema,
      Type.Object({ type: Type.Literal('https://api.x.com/2/problems/dm-unsupported-message') }),
    ]),
    Type.Intersect([
      DuplicateRuleProblemSchema,
      Type.Object({ type: Type.Literal('https://api.twitter.com/2/problems/duplicate-rules') }),
    ]),
    Type.Intersect([
      InvalidRuleProblemSchema,
      Type.Object({ type: Type.Literal('https://api.twitter.com/2/problems/invalid-rules') }),
    ]),
  ],
  { ref: 'Problem' },
)

export type Problem = Static<typeof ProblemSchema>

export const AcceptChatMessageRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(AcceptChatMessageRequestResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AcceptChatMessageRequestResponse' },
)

export type AcceptChatMessageRequestResponse = Static<typeof AcceptChatMessageRequestResponseSchema>

export const ActivityEventIdSchema = Type.String({
  ref: 'ActivityEventId',
  pattern: '^[0-9]{1,19}$',
  description: 'The unique identifier of an Activity event.',
  examples: ['1146654567674912769'],
})

export type ActivityEventId = Static<typeof ActivityEventIdSchema>

export const KeywordSchema = Type.String({
  ref: 'Keyword',
  minLength: 1,
  maxLength: 150,
  description: 'A keyword to filter on.',
  examples: ['The President'],
})

export type Keyword = Static<typeof KeywordSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a User',
  examples: ['2244994945'],
})

export type UserId = Static<typeof UserIdSchema>

export const ActivitySubscriptionFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
        description: 'Optional direction filter for directional events.',
      }),
    ),
    keyword: Type.Optional(KeywordSchema),
    qualifiers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Event-specific string predicates applied to the subscription.',
      }),
    ),
    user_id: Type.Optional(UserIdSchema),
  },
  {
    ref: 'ActivitySubscriptionFilter',
    additionalProperties: false,
    description: 'An XAA subscription filter.',
  },
)

export type ActivitySubscriptionFilter = Static<typeof ActivitySubscriptionFilterSchema>

export const CallSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Creation time (RFC 3339).' })),
    host_id: Type.Optional(Type.String({ description: "X user id of the call's host." })),
    id: Type.Optional(
      Type.String({ description: 'Unique identifier of the call; also its join secret.' }),
    ),
    join_policy: Type.Optional(
      Type.String({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: Type.Optional(
      Type.String({ description: 'Link people open to join the call on X.' }),
    ),
    participant_count: Type.Optional(
      Type.Integer({ description: 'People in the call right now.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the call.' })),
    viewer_may_join: Type.Optional(
      Type.Boolean({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  },
  { ref: 'Call' },
)

export type Call = Static<typeof CallSchema>

export const MediaNonPublicMetricsSchema = Type.Object(
  {
    playback_0_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_100_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_25_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 25% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_50_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 50% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_75_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 75% of this video.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaNonPublicMetrics',
    description: 'Nonpublic engagement metrics for the media at the time of the request.',
  },
)

export type MediaNonPublicMetrics = Static<typeof MediaNonPublicMetricsSchema>

export const MediaOrganicMetricsSchema = Type.Object(
  {
    cta_url_click_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: "Number of clicks on the video's call-to-action URL." }),
        Type.Null(),
      ]),
    ),
    cta_watch_click_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of clicks on the video\'s "watch" call to action.' }),
        Type.Null(),
      ]),
    ),
    playback_0_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_100_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_25_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 25% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_50_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 50% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_75_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 75% of this video.' }),
        Type.Null(),
      ]),
    ),
    view_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The number of organic views of this video.' }),
        Type.Null(),
      ]),
    ),
    watch_time_ms: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Total time this video has been watched, in milliseconds.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaOrganicMetrics',
    description:
      'Lifetime organic engagement metrics for the media at the time of the request.\nOnly available to the user who uploaded the video.',
  },
)

export type MediaOrganicMetrics = Static<typeof MediaOrganicMetricsSchema>

export const MediaPromotedMetricsSchema = Type.Object(
  {
    playback_0_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who started playback (0% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_100_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of users who completed playback (100% quartile) of this video.',
        }),
        Type.Null(),
      ]),
    ),
    playback_25_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 25% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_50_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 50% of this video.' }),
        Type.Null(),
      ]),
    ),
    playback_75_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of users who watched at least 75% of this video.' }),
        Type.Null(),
      ]),
    ),
    view_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of promoted views of this video. Null when the backend returns quartile data without a view count.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaPromotedMetrics',
    description: 'Promoted nonpublic engagement metrics for the media at the time of the request.',
  },
)

export type MediaPromotedMetrics = Static<typeof MediaPromotedMetricsSchema>

export const MediaPublicMetricsSchema = Type.Object(
  { view_count: Type.Integer({ description: 'The number of times this video has been viewed.' }) },
  {
    ref: 'MediaPublicMetrics',
    description: 'Public engagement metrics for the media at the time of the request.',
  },
)

export type MediaPublicMetrics = Static<typeof MediaPublicMetricsSchema>

export const MediaRevenueSchema = Type.Object(
  {
    amount_micros: Type.Integer({
      description: 'Revenue earned by this video, in micro-units (1/1,000,000) of `currency_code`.',
    }),
    currency_code: Type.String({
      description: 'ISO 4217 code of the currency `amount_micros` is denominated in.',
    }),
  },
  {
    ref: 'MediaRevenue',
    description:
      'Lifetime revenue earned by the media. Only available to the user who\nuploaded the video, and only to apps holding the `media.library.read` scope.',
  },
)

export type MediaRevenue = Static<typeof MediaRevenueSchema>

export const MediaVariantsSchema = Type.Array(
  Type.Object(
    {
      bit_rate: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The bit rate of this variant, in bits per second. Absent for playlist variants.',
          }),
          Type.Null(),
        ]),
      ),
      content_type: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The MIME type of this variant, for example "video/mp4" or "application/x-mpegURL".',
          }),
          Type.Null(),
        ]),
      ),
      url: Type.Optional(
        Type.Union([Type.String({ description: 'The URL to this media variant.' }), Type.Null()]),
      ),
    },
    { description: 'A single playback or display variant of a media object.' },
  ),
  {
    ref: 'MediaVariants',
    description:
      'Each media object may have multiple display or playback variants, with different resolutions or formats.',
  },
)

export type MediaVariants = Static<typeof MediaVariantsSchema>

export const MediaSchema = Type.Object(
  {
    alt_text: Type.Optional(Type.String()),
    duration_ms: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    media_key: Type.Optional(Type.String()),
    non_public_metrics: Type.Optional(MediaNonPublicMetricsSchema),
    organic_metrics: Type.Optional(MediaOrganicMetricsSchema),
    preview_image_url: Type.Optional(Type.String()),
    promoted_metrics: Type.Optional(MediaPromotedMetricsSchema),
    public_metrics: Type.Optional(MediaPublicMetricsSchema),
    revenue: Type.Optional(MediaRevenueSchema),
    type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    variants: Type.Optional(MediaVariantsSchema),
    width: Type.Optional(Type.Integer()),
  },
  { ref: 'Media' },
)

export type Media = Static<typeof MediaSchema>

export const PlaceContainedWithinSchema = Type.Array(Type.String(), {
  ref: 'PlaceContainedWithin',
  description: 'A list of unique identifiers of the Places that contain this place.',
})

export type PlaceContainedWithin = Static<typeof PlaceContainedWithinSchema>

export const PlaceGeoSchema = Type.Object(
  {
    bbox: Type.Array(Type.Number(), {
      minItems: 4,
      maxItems: 4,
      description:
        'The bounding box as [southwest_longitude, southwest_latitude, northeast_longitude, northeast_latitude].',
    }),
    properties: Type.Object({}, { description: 'Additional GeoJSON feature properties.' }),
    type: Type.Union([Type.Literal('Feature')], { description: 'The GeoJSON feature type.' }),
  },
  {
    ref: 'PlaceGeo',
    description: 'The geographic location of this place, expressed as a GeoJSON Feature.',
  },
)

export type PlaceGeo = Static<typeof PlaceGeoSchema>

export const PlaceSchema = Type.Object(
  {
    contained_within: Type.Optional(PlaceContainedWithinSchema),
    country: Type.Optional(Type.String()),
    country_code: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    geo: Type.Optional(PlaceGeoSchema),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    place_type: Type.Optional(Type.String()),
  },
  { ref: 'Place' },
)

export type Place = Static<typeof PlaceSchema>

export const PollOptionsSchema = Type.Array(
  Type.Object(
    {
      label: Type.String({ description: 'The text label of this poll option.' }),
      position: Type.Integer({
        description: 'The 1-based position of this option within the poll.',
      }),
      votes: Type.Integer({ description: 'The number of votes this option has received.' }),
    },
    { description: 'A single option (choice) available in a poll.' },
  ),
  { ref: 'PollOptions', description: 'The list of options (choices) available in this poll.' },
)

export type PollOptions = Static<typeof PollOptionsSchema>

export const PollSchema = Type.Object(
  {
    duration_minutes: Type.Optional(Type.Integer()),
    end_datetime: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    options: Type.Optional(PollOptionsSchema),
    voting_status: Type.Optional(Type.String()),
  },
  { ref: 'Poll' },
)

export type Poll = Static<typeof PollSchema>

export const PostAttachmentsSchema = Type.Object(
  {
    media_keys: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Media keys of media attached to this Post.' }),
        Type.Null(),
      ]),
    ),
    media_source_tweet_id: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'IDs of the source Posts the attached media originated from.',
        }),
        Type.Null(),
      ]),
    ),
    poll_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'IDs of polls attached to this Post.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PostAttachments',
    description: 'Specifies the type of attachments (if any) present in this Post.',
  },
)

export type PostAttachments = Static<typeof PostAttachmentsSchema>

export const PostContextAnnotationsSchema = Type.Array(
  Type.Object(
    {
      domain: Type.Union(
        [
          Type.Object(
            {
              description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { description: 'A domain or entity referenced by a context annotation.' },
          ),
        ],
        { description: 'The domain (broad category) this annotation belongs to.' },
      ),
      entity: Type.Union(
        [
          Type.Object(
            {
              description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { description: 'A domain or entity referenced by a context annotation.' },
          ),
        ],
        { description: 'The specific entity recognized within the domain.' },
      ),
    },
    { description: 'A single inferred annotation about the Post (domain and entity context).' },
  ),
  {
    ref: 'PostContextAnnotations',
    description: 'Annotations inferred about the Post (domain and entity context).',
  },
)

export type PostContextAnnotations = Static<typeof PostContextAnnotationsSchema>

export const PostDisplayTextRangeSchema = Type.Array(Type.Integer(), {
  ref: 'PostDisplayTextRange',
  minItems: 2,
  maxItems: 2,
  description:
    'The inclusive start and exclusive end indices of the displayable content of the Post.',
})

export type PostDisplayTextRange = Static<typeof PostDisplayTextRangeSchema>

export const PostEditControlsSchema = Type.Object(
  {
    editable_until: Type.Optional(
      Type.Union([
        Type.String({ description: 'The time until which this Post can be edited.' }),
        Type.Null(),
      ]),
    ),
    edits_remaining: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of edits still allowed for this Post.' }),
        Type.Null(),
      ]),
    ),
    is_edit_eligible: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates whether this Post is eligible to be edited.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PostEditControls',
    description: 'Indicates how much longer (if at all) this Post can be edited.',
  },
)

export type PostEditControls = Static<typeof PostEditControlsSchema>

export const PostEntitiesSchema = Type.Object(
  {
    cashtags: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer({ description: 'End index in the text (exclusive).' }),
              start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
              tag: Type.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    hashtags: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer({ description: 'End index in the text (exclusive).' }),
              start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
              tag: Type.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    mentions: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer(),
              id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              start: Type.Integer(),
              username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            { description: 'A user mention entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    urls: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Description of the linked page, when available.' }),
                  Type.Null(),
                ]),
              ),
              display_url: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The URL as displayed in the Post text.' }),
                  Type.Null(),
                ]),
              ),
              end: Type.Integer(),
              expanded_url: Type.Optional(
                Type.Union([Type.String({ description: 'The fully resolved URL.' }), Type.Null()]),
              ),
              images: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Object(
                      {
                        height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      },
                      { description: 'A preview image for a linked page.' },
                    ),
                  ),
                  Type.Null(),
                ]),
              ),
              media_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              start: Type.Integer(),
              status: Type.Optional(
                Type.Union([
                  Type.Integer({ description: 'HTTP status from resolving the URL.' }),
                  Type.Null(),
                ]),
              ),
              title: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Title of the linked page, when available.' }),
                  Type.Null(),
                ]),
              ),
              unwound_url: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The final destination after following redirects.' }),
                  Type.Null(),
                ]),
              ),
              url: Type.Optional(
                Type.Union([Type.String({ description: 'The t.co shortened URL.' }), Type.Null()]),
              ),
            },
            { description: 'A URL entity found in the Post text, enriched with link metadata.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PostEntities',
    description: 'A list of metadata entities (hashtags, mentions, URLs) found in the Post text.',
  },
)

export type PostEntities = Static<typeof PostEntitiesSchema>

export const PostGeoSchema = Type.Object(
  {
    coordinates: Type.Optional(
      Type.Union([
        Type.Object(
          {
            coordinates: Type.Array(Type.Number(), {
              minItems: 2,
              maxItems: 2,
              description: '[longitude, latitude].',
            }),
            type: Type.Literal('Point', { description: 'The GeoJSON geometry type.' }),
          },
          { description: 'A GeoJSON Point geometry.' },
        ),
        Type.Null(),
      ]),
    ),
    place_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the tagged place.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PostGeo', description: 'The location tagged on the Post, if the user provided one.' },
)

export type PostGeo = Static<typeof PostGeoSchema>

export const PostMatchedMediaNotesSchema = Type.Array(
  Type.Object(
    {
      match_status: Type.Optional(
        Type.Union([
          Type.String({ description: 'The status of the media note match.' }),
          Type.Null(),
        ]),
      ),
      note_id: Type.Optional(
        Type.Union([
          Type.String({ description: "The matched note's unique identifier." }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'A Community-Notes media match for this Post.' },
  ),
  { ref: 'PostMatchedMediaNotes', description: 'Community-Notes media matches for this Post.' },
)

export type PostMatchedMediaNotes = Static<typeof PostMatchedMediaNotesSchema>

export const PostMediaMetadataSchema = Type.Array(
  Type.Object(
    {
      alt_text: Type.Optional(
        Type.Union([
          Type.String({ description: 'Alternative text describing the media for accessibility.' }),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.Union([Type.String({ description: 'Description of the media.' }), Type.Null()]),
      ),
      media_key: Type.Optional(
        Type.Union([
          Type.String({ description: 'The unique identifier of the media.' }),
          Type.Null(),
        ]),
      ),
      title: Type.Optional(
        Type.Union([Type.String({ description: 'Title of the media.' }), Type.Null()]),
      ),
    },
    { description: 'Metadata for one media item attached to this Post.' },
  ),
  { ref: 'PostMediaMetadata', description: 'Metadata for media attached to this Post.' },
)

export type PostMediaMetadata = Static<typeof PostMediaMetadataSchema>

export const PostNotePostSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cashtags: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer({ description: 'End index in the text (exclusive).' }),
                      start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
                      tag: Type.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            hashtags: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer({ description: 'End index in the text (exclusive).' }),
                      start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
                      tag: Type.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            mentions: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer(),
                      id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      start: Type.Integer(),
                      username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { description: 'A user mention entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            urls: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      display_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      end: Type.Integer(),
                      expanded_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      start: Type.Integer(),
                      url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { description: 'A URL entity found in note Post text.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Metadata entities (hashtags, cashtags, mentions, URLs) found in the note Post text.',
          },
        ),
        Type.Null(),
      ]),
    ),
    text: Type.String({ description: 'The full note text of the Post.' }),
  },
  {
    ref: 'PostNotePost',
    description: 'The full content of the Post, including text beyond 280 characters.',
  },
)

export type PostNotePost = Static<typeof PostNotePostSchema>

export const PostNoteRequestSuggestionsSchema = Type.Array(
  Type.Object(
    {
      source_link: Type.Optional(
        Type.Union([
          Type.String({ description: 'A suggested source link supporting the note request.' }),
          Type.Null(),
        ]),
      ),
      suggestion: Type.Optional(
        Type.Union([
          Type.String({ description: 'The text of the note request suggestion.' }),
          Type.Null(),
        ]),
      ),
      suggestion_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'The unique identifier of the note request suggestion.' }),
          Type.Null(),
        ]),
      ),
    },
    { description: 'A Community-Notes request suggestion for this Post.' },
  ),
  {
    ref: 'PostNoteRequestSuggestions',
    description: 'Community-Notes request suggestions for this Post.',
  },
)

export type PostNoteRequestSuggestions = Static<typeof PostNoteRequestSuggestionsSchema>

export const PostPublicMetricsSchema = Type.Object(
  {
    bookmark_count: Type.Integer({ description: 'Number of times this Post has been bookmarked.' }),
    impression_count: Type.Integer({ description: 'Number of times this Post has been viewed.' }),
    like_count: Type.Integer({ description: 'Number of likes on this Post.' }),
    quote_count: Type.Integer({ description: 'Number of quote Posts of this Post.' }),
    reply_count: Type.Integer({ description: 'Number of replies to this Post.' }),
    repost_count: Type.Integer({ description: 'Number of times this Post has been reposted.' }),
  },
  {
    ref: 'PostPublicMetrics',
    description: 'Engagement metrics for the Post at the time of the request.',
  },
)

export type PostPublicMetrics = Static<typeof PostPublicMetricsSchema>

export const PostReferencedPostsSchema = Type.Array(
  Type.Object(
    {
      id: Type.String({ description: 'Unique identifier of the referenced Post.' }),
      type: Type.Union(
        [
          Type.Union(
            [Type.Literal('retweeted'), Type.Literal('quoted'), Type.Literal('replied_to')],
            { description: 'The kind of Post-to-Post reference.' },
          ),
        ],
        { description: 'How this Post references the other Post.' },
      ),
    },
    { description: 'A reference from this Post to another Post (repost, quote, or reply).' },
  ),
  {
    ref: 'PostReferencedPosts',
    description:
      "A list of Posts this Post refers to. If the Post is a Retweet, Quote or Reply, it includes the referenced Post's type and ID.",
  },
)

export type PostReferencedPosts = Static<typeof PostReferencedPostsSchema>

export const PostScopesSchema = Type.Object(
  {
    followers: Type.Boolean({
      description:
        "Indicates whether visibility of this Post is limited to the author's followers.",
    }),
  },
  { ref: 'PostScopes', description: 'The scopes for this Post.' },
)

export type PostScopes = Static<typeof PostScopesSchema>

export const PostSuggestedSourceLinksSchema = Type.Array(Type.String(), {
  ref: 'PostSuggestedSourceLinks',
  description: 'URLs suggested as sources for this Post.',
})

export type PostSuggestedSourceLinks = Static<typeof PostSuggestedSourceLinksSchema>

export const PostSuggestedSourceLinksWithCountsSchema = Type.Array(
  Type.Object(
    {
      count: Type.Optional(
        Type.Union([
          Type.Integer({ description: 'Number of times this source link was suggested.' }),
          Type.Null(),
        ]),
      ),
      url: Type.Optional(
        Type.Union([Type.String({ description: 'The suggested source URL.' }), Type.Null()]),
      ),
    },
    {
      description:
        'A suggested source URL for this Post with the number of times it was suggested.',
    },
  ),
  {
    ref: 'PostSuggestedSourceLinksWithCounts',
    description:
      'Suggested source URLs for this Post, each with the number of times it was suggested.',
  },
)

export type PostSuggestedSourceLinksWithCounts = Static<
  typeof PostSuggestedSourceLinksWithCountsSchema
>

export const PostWithheldSchema = Type.Object(
  {
    copyright: Type.Boolean({
      description: 'Indicates whether this content is withheld due to a copyright claim.',
    }),
    country_codes: Type.Array(Type.String(), {
      description: 'Uppercase ISO 3166-1 alpha-2 country codes where this content is withheld.',
    }),
    scope: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('post'), Type.Literal('user')], {
          description: 'Whether the withholding applies to a Post or a User.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PostWithheld', description: 'Withholding details for withheld content.' },
)

export type PostWithheld = Static<typeof PostWithheldSchema>

export const PostSchema = Type.Object(
  {
    article: Type.Optional(Type.Object({})),
    article_title: Type.Optional(
      Type.Object(
        {},
        { description: 'Metadata about the long-form Article attached to this Post, if any.' },
      ),
    ),
    attachments: Type.Optional(PostAttachmentsSchema),
    author_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the author of this Post.' }),
    ),
    card_uri: Type.Optional(Type.String()),
    community_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the Community this Post belongs to, if any.',
      }),
    ),
    context_annotations: Type.Optional(PostContextAnnotationsSchema),
    conversation_id: Type.Optional(
      Type.String({
        description:
          "The ID of the conversation this Post belongs to (matches the root Post's ID).",
      }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation time of the Post.' }),
    ),
    display_text_range: Type.Optional(PostDisplayTextRangeSchema),
    edit_controls: Type.Optional(PostEditControlsSchema),
    edit_history_post_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: "A list of Post IDs in this Post's edit history chain.",
      }),
    ),
    entities: Type.Optional(PostEntitiesSchema),
    geo: Type.Optional(PostGeoSchema),
    id: Type.Optional(Type.String({ description: 'Unique identifier of this Post.' })),
    in_reply_to_user_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the User this Post is replying to.' }),
    ),
    lang: Type.Optional(
      Type.String({
        description: 'Language of the Post, if detected by X. Returned as a BCP47 language tag.',
      }),
    ),
    matched_media_notes: Type.Optional(PostMatchedMediaNotesSchema),
    media_metadata: Type.Optional(PostMediaMetadataSchema),
    non_public_metrics: Type.Optional(
      Type.Object(
        {},
        { description: 'Nonpublic engagement metrics for the Post at the time of the request.' },
      ),
    ),
    note_post: Type.Optional(PostNotePostSchema),
    note_request_suggestions: Type.Optional(PostNoteRequestSuggestionsSchema),
    organic_metrics: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Organic nonpublic engagement metrics for the Post at the time of the request.',
        },
      ),
    ),
    paid_partnership: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this Post is a paid partnership, i.e. it has been disclosed by the author as containing paid promotion.',
      }),
    ),
    possibly_sensitive: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this Post contains URLs marked as sensitive, for example content suitable for mature audiences.',
      }),
    ),
    promoted_metrics: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Promoted nonpublic engagement metrics for the Post at the time of the request.',
        },
      ),
    ),
    public_metrics: Type.Optional(PostPublicMetricsSchema),
    referenced_posts: Type.Optional(PostReferencedPostsSchema),
    reply_settings: Type.Optional(
      Type.String({ description: 'Shows who can reply to this Post.' }),
    ),
    scopes: Type.Optional(PostScopesSchema),
    source: Type.Optional(
      Type.String({ description: 'The name of the app the user posted from. This is deprecated.' }),
    ),
    suggested_source_links: Type.Optional(PostSuggestedSourceLinksSchema),
    suggested_source_links_with_counts: Type.Optional(PostSuggestedSourceLinksWithCountsSchema),
    text: Type.Optional(Type.String({ description: 'The content of the Post.' })),
    username: Type.Optional(Type.String()),
    withheld: Type.Optional(PostWithheldSchema),
  },
  { ref: 'Post' },
)

export type Post = Static<typeof PostSchema>

export const TopicSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Topic' },
)

export type Topic = Static<typeof TopicSchema>

export const UserAffiliationSchema = Type.Object(
  {
    badge_url: Type.Optional(
      Type.Union([
        Type.String({
          description: "URL of the affiliation badge image shown on the User's profile.",
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the affiliation.' }), Type.Null()]),
    ),
    url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL associated with the affiliation.' }),
        Type.Null(),
      ]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'A list of unique identifiers of the accounts this User is affiliated with.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserAffiliation', description: "Metadata about a user's affiliation." },
)

export type UserAffiliation = Static<typeof UserAffiliationSchema>

export const UserConnectionStatusSchema = Type.Array(
  Type.Union(
    [
      Type.Literal('blocking'),
      Type.Literal('follow_request_received'),
      Type.Literal('follow_request_sent'),
      Type.Literal('followed_by'),
      Type.Literal('following'),
      Type.Literal('muting'),
    ],
    { description: 'A connection between the authenticated User and this User.' },
  ),
  {
    ref: 'UserConnectionStatus',
    description: 'Returns detailed information about the relationship between two users.',
  },
)

export type UserConnectionStatus = Static<typeof UserConnectionStatusSchema>

export const UserEntitiesSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cashtags: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer({ description: 'End index in the text (exclusive).' }),
                      start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
                      tag: Type.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            hashtags: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer({ description: 'End index in the text (exclusive).' }),
                      start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
                      tag: Type.String(),
                    },
                    { description: 'A hashtag or cashtag entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            mentions: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      end: Type.Integer(),
                      id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      start: Type.Integer(),
                      username: Type.String(),
                    },
                    { description: 'A user mention entity.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
            urls: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      description: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'Description of the linked page, when available.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      display_url: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The URL as displayed in the Post text.' }),
                          Type.Null(),
                        ]),
                      ),
                      end: Type.Integer(),
                      expanded_url: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The fully resolved URL.' }),
                          Type.Null(),
                        ]),
                      ),
                      images: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Object(
                              {
                                height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                                url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                              },
                              { description: 'A preview image for a linked page.' },
                            ),
                          ),
                          Type.Null(),
                        ]),
                      ),
                      media_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      start: Type.Integer(),
                      status: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'HTTP status from resolving the URL.' }),
                          Type.Null(),
                        ]),
                      ),
                      title: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Title of the linked page, when available.' }),
                          Type.Null(),
                        ]),
                      ),
                      unwound_url: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'The final destination after following redirects.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      url: Type.String({ description: 'The t.co shortened URL.' }),
                    },
                    { description: 'A URL entity found in profile text.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: "Entities found in the User's bio." },
        ),
        Type.Null(),
      ]),
    ),
    url: Type.Optional(
      Type.Union([
        Type.Object(
          {
            urls: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object(
                    {
                      description: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'Description of the linked page, when available.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      display_url: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The URL as displayed in the Post text.' }),
                          Type.Null(),
                        ]),
                      ),
                      end: Type.Integer(),
                      expanded_url: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'The fully resolved URL.' }),
                          Type.Null(),
                        ]),
                      ),
                      images: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Object(
                              {
                                height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                                url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                              },
                              { description: 'A preview image for a linked page.' },
                            ),
                          ),
                          Type.Null(),
                        ]),
                      ),
                      media_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      start: Type.Integer(),
                      status: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'HTTP status from resolving the URL.' }),
                          Type.Null(),
                        ]),
                      ),
                      title: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Title of the linked page, when available.' }),
                          Type.Null(),
                        ]),
                      ),
                      unwound_url: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'The final destination after following redirects.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      url: Type.String({ description: 'The t.co shortened URL.' }),
                    },
                    { description: 'A URL entity found in profile text.' },
                  ),
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: "Entities for the User's profile website URL." },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserEntities',
    description: "A list of metadata found in the User's profile description.",
  },
)

export type UserEntities = Static<typeof UserEntitiesSchema>

export const UserPublicMetricsSchema = Type.Object(
  {
    followers_count: Type.Integer({ description: 'Number of Users who follow this User.' }),
    following_count: Type.Integer({ description: 'Number of Users this User follows.' }),
    like_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of Posts this User has liked.' }),
        Type.Null(),
      ]),
    ),
    listed_count: Type.Integer({ description: 'Number of Lists that include this User.' }),
    media_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of media items posted by this User.' }),
        Type.Null(),
      ]),
    ),
    post_count: Type.Integer({
      description: 'Number of Posts (including Reposts) created by this User.',
    }),
  },
  { ref: 'UserPublicMetrics', description: 'A list of metrics for this User.' },
)

export type UserPublicMetrics = Static<typeof UserPublicMetricsSchema>

export const UserSubscriptionSchema = Type.Object(
  { subscribes_to_you: Type.Boolean({ description: 'Indicates if this User subscribes to you.' }) },
  {
    ref: 'UserSubscription',
    description: 'The subscription relationship between this User and you.',
  },
)

export type UserSubscription = Static<typeof UserSubscriptionSchema>

export const UserWithheldSchema = Type.Object(
  {
    country_codes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'A list of countries (as ISO 3166-1 alpha-2 codes) where this content is withheld.',
        }),
        Type.Null(),
      ]),
    ),
    scope: Type.Optional(
      Type.Union([
        Type.Literal('user', {
          description:
            'The scope of the withholding. Only present, with the value "user", when the entire User is withheld.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserWithheld', description: 'Withholding details for withheld content.' },
)

export type UserWithheld = Static<typeof UserWithheldSchema>

export const UserSchema = Type.Object(
  {
    active_follower_count: Type.Optional(
      Type.Integer({
        description:
          'The number of followers who were active on X in the last 24 hours. Returned only for the authenticated user when account analytics is enabled. Omitted for accounts with 50 or fewer followers. An estimate for accounts with at least 20,000 followers.',
      }),
    ),
    affiliation: Type.Optional(UserAffiliationSchema),
    confirmed_email: Type.Optional(Type.String()),
    connection_status: Type.Optional(UserConnectionStatusSchema),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation time of this User.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The text of this User's profile description (also known as bio), if the User provided one.",
      }),
    ),
    entities: Type.Optional(UserEntitiesSchema),
    id: Type.Optional(Type.String({ description: 'Unique identifier of this User.' })),
    is_identity_verified: Type.Optional(
      Type.Boolean({ description: 'Indicates if this User has completed identity verification.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location.",
      }),
    ),
    most_recent_post_id: Type.Optional(
      Type.String({ description: "Unique identifier of this User's most recent Post." }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The friendly name of this User, as shown on their profile.' }),
    ),
    org_only: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if this User is an org-only bot, which only members of its developer account can add to group chats. Omitted when it can't be determined for you, so it is never reported as false in that case. A bot can read its own value with its own token.",
      }),
    ),
    parody: Type.Optional(
      Type.Boolean({ description: 'Indicates if this User is a parody account.' }),
    ),
    pinned_post_id: Type.Optional(
      Type.String({ description: "Unique identifier of this User's pinned Post." }),
    ),
    profile_banner_url: Type.Optional(
      Type.String({ description: 'The URL to the profile banner for this User.' }),
    ),
    profile_image_url: Type.Optional(
      Type.String({ description: 'The URL to the profile image for this User.' }),
    ),
    protected: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if this User has chosen to protect their Posts (in other words, if this User's Posts are private).",
      }),
    ),
    public_metrics: Type.Optional(UserPublicMetricsSchema),
    receives_your_chat: Type.Optional(
      Type.String({
        description:
          "How you can send a Chat message to this User: encrypted (end-to-end, the default), unencrypted (X Chat can't encrypt your 1:1 chat, so send plaintext `content` instead), or none (you can't message them).",
      }),
    ),
    receives_your_dm: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if you can send a DM to this User. Omitted when the DM permission can't be determined, so it is never reported as false in that case.",
      }),
    ),
    subscriber_count: Type.Optional(
      Type.Integer({ description: 'The number of Premium subscribers of this User.' }),
    ),
    subscribes_to_you: Type.Optional(
      Type.Boolean({ description: 'Indicates if this User subscribes to you.' }),
    ),
    subscription: Type.Optional(UserSubscriptionSchema),
    subscription_type: Type.Optional(
      Type.String({
        description:
          'The X Blue subscription type of the user, e.g.: Basic, Premium, PremiumPlus or None.',
      }),
    ),
    url: Type.Optional(Type.String({ description: "The URL specified in the User's profile." })),
    username: Type.Optional(
      Type.String({ description: 'The X handle (screen name) of this User.' }),
    ),
    verified: Type.Optional(
      Type.Boolean({ description: 'Indicates if this User is a verified X User.' }),
    ),
    verified_followers_count: Type.Optional(
      Type.Integer({ description: 'The number of verified followers of this User.' }),
    ),
    verified_type: Type.Optional(
      Type.String({
        description:
          'The X Blue verified type of the user, e.g.: blue, government, business or none.',
      }),
    ),
    withheld: Type.Optional(UserWithheldSchema),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const ExpansionsSchema = Type.Object(
  {
    calls: Type.Optional(Type.Array(CallSchema)),
    media: Type.Optional(Type.Array(MediaSchema)),
    places: Type.Optional(Type.Array(PlaceSchema)),
    polls: Type.Optional(Type.Array(PollSchema)),
    posts: Type.Optional(Type.Array(PostSchema)),
    topics: Type.Optional(Type.Array(TopicSchema)),
    users: Type.Optional(Type.Array(UserSchema)),
  },
  { ref: 'Expansions' },
)

export type Expansions = Static<typeof ExpansionsSchema>

export const ProfileUpdateActivityResponsePayloadSchema = Type.Object(
  { after: Type.Optional(Type.String()), before: Type.Optional(Type.String()) },
  { ref: 'ProfileUpdateActivityResponsePayload', additionalProperties: false },
)

export type ProfileUpdateActivityResponsePayload = Static<
  typeof ProfileUpdateActivityResponsePayloadSchema
>

export const NewsActivityResponsePayloadSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    headline: Type.Optional(Type.String()),
    hook: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
  },
  { ref: 'NewsActivityResponsePayload', additionalProperties: false },
)

export type NewsActivityResponsePayload = Static<typeof NewsActivityResponsePayloadSchema>

export const TrendActivityLocationSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    country_code: Type.Optional(Type.String()),
    name: Type.String(),
    parent_id: Type.Optional(Type.Integer()),
    place_type: Type.Optional(
      Type.Union([Type.Literal('town'), Type.Literal('country'), Type.Literal('supername')]),
    ),
    woeid: Type.Integer(),
  },
  {
    ref: 'TrendActivityLocation',
    additionalProperties: false,
    description: 'The location where the trend surfaced.',
  },
)

export type TrendActivityLocation = Static<typeof TrendActivityLocationSchema>

export const TrendActivityResponsePayloadSchema = Type.Object(
  {
    location: TrendActivityLocationSchema,
    trend_name: Type.String(),
    tweet_count: Type.Optional(Type.Integer()),
  },
  {
    ref: 'TrendActivityResponsePayload',
    additionalProperties: false,
    description: 'A newly surfaced trend in a WOEID location.',
  },
)

export type TrendActivityResponsePayload = Static<typeof TrendActivityResponsePayloadSchema>

export const FollowActivityResponsePayloadSchema = Type.Object(
  { source: Type.Optional(UserSchema), target: Type.Optional(UserSchema) },
  { ref: 'FollowActivityResponsePayload', additionalProperties: false },
)

export type FollowActivityResponsePayload = Static<typeof FollowActivityResponsePayloadSchema>

export const PostIdSchema = Type.String({
  ref: 'PostId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Post',
  examples: ['1346889436626259968'],
})

export type PostId = Static<typeof PostIdSchema>

export const PostDeleteActivityResponsePayloadSchema = Type.Object(
  { author_id: UserIdSchema, id: PostIdSchema },
  {
    ref: 'PostDeleteActivityResponsePayload',
    additionalProperties: false,
    description: 'The identity of a deleted Post.',
  },
)

export type PostDeleteActivityResponsePayload = Static<
  typeof PostDeleteActivityResponsePayloadSchema
>

export const LikeIdSchema = Type.String({
  ref: 'LikeId',
  pattern: '^[A-Za-z0-9_]{1,40}$',
  description: 'The unique identifier of this Like.',
  examples: ['8ba4f34e6235d905a46bac021d98e923'],
})

export type LikeId = Static<typeof LikeIdSchema>

export const LikeWithPostAuthorSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation time of the Tweet.',
        examples: ['2021-01-06T18:40:40.000Z'],
      }),
    ),
    id: Type.Optional(LikeIdSchema),
    liked_tweet_id: Type.Optional(PostIdSchema),
    timestamp_ms: Type.Optional(
      Type.Integer({ description: 'Timestamp in milliseconds of creation.' }),
    ),
    tweet_author_id: Type.Optional(UserIdSchema),
  },
  {
    ref: 'LikeWithPostAuthor',
    description: 'A Like event, with the tweet author user and the tweet being liked',
  },
)

export type LikeWithPostAuthor = Static<typeof LikeWithPostAuthorSchema>

export const ActivityStreamingResponsePayloadSchema = Type.Union(
  [
    Type.Intersect([
      ProfileUpdateActivityResponsePayloadSchema,
      Type.Object({
        '../event_type': Type.Union([
          Type.Literal('profile.update.affiliate_badge'),
          Type.Literal('profile.update.banner_picture'),
          Type.Literal('profile.update.bio'),
          Type.Literal('profile.update.geo'),
          Type.Literal('profile.update.handle'),
          Type.Literal('profile.update.profile_picture'),
          Type.Literal('profile.update.screenname'),
          Type.Literal('profile.update.url'),
          Type.Literal('profile.update.verified_badge'),
        ]),
      }),
    ]),
    Type.Intersect([
      NewsActivityResponsePayloadSchema,
      Type.Object({ '../event_type': Type.Literal('news.new') }),
    ]),
    Type.Intersect([
      TrendActivityResponsePayloadSchema,
      Type.Object({ '../event_type': Type.Literal('trends.new') }),
    ]),
    Type.Intersect([
      FollowActivityResponsePayloadSchema,
      Type.Object({
        '../event_type': Type.Union([
          Type.Literal('follow.follow'),
          Type.Literal('follow.unfollow'),
          Type.Literal('subscriptions.subscribe'),
          Type.Literal('subscriptions.unsubscribe'),
        ]),
      }),
    ]),
    Type.Intersect([
      PostSchema,
      Type.Object({
        '../event_type': Type.Union([
          Type.Literal('post.create'),
          Type.Literal('post.mention.create'),
          Type.Literal('post.quote.create'),
          Type.Literal('post.reply.create'),
          Type.Literal('post.repost.create'),
        ]),
      }),
    ]),
    Type.Intersect([
      PostDeleteActivityResponsePayloadSchema,
      Type.Object({ '../event_type': Type.Literal('post.delete') }),
    ]),
    Type.Intersect([
      LikeWithPostAuthorSchema,
      Type.Object({ '../event_type': Type.Literal('like.create') }),
    ]),
  ],
  { ref: 'ActivityStreamingResponsePayload' },
)

export type ActivityStreamingResponsePayload = Static<typeof ActivityStreamingResponsePayloadSchema>

export const ActivityStreamResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The time the activity occurred, not when it was delivered.',
            examples: ['2026-10-06T22:20:14.123Z'],
          }),
        ),
        event_type: Type.Optional(Type.String()),
        event_uuid: Type.Optional(ActivityEventIdSchema),
        filter: Type.Optional(ActivitySubscriptionFilterSchema),
        includes: Type.Optional(ExpansionsSchema),
        payload: Type.Optional(ActivityStreamingResponsePayloadSchema),
        tag: Type.Optional(Type.String()),
      }),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  {
    ref: 'ActivityStreamResponse',
    description: 'An activity event or error that can be returned by the x activity streaming API.',
  },
)

export type ActivityStreamResponse = Static<typeof ActivityStreamResponseSchema>

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        AddChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'AddChatGroupAdminsActionSignaturesMessageEventSignature' },
)

export type AddChatGroupAdminsActionSignaturesMessageEventSignature = Static<
  typeof AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupAdminsActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: AddChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'AddChatGroupAdminsActionSignatures' },
)

export type AddChatGroupAdminsActionSignatures = Static<
  typeof AddChatGroupAdminsActionSignaturesSchema
>

export const AddChatGroupAdminsRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(AddChatGroupAdminsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of member user IDs to make admins.',
    }),
  },
  { ref: 'AddChatGroupAdminsRequest', additionalProperties: false },
)

export type AddChatGroupAdminsRequest = Static<typeof AddChatGroupAdminsRequestSchema>

export const AddChatGroupAdminsResponseDataSchema = Type.Object(
  { added: Type.Boolean({ description: 'Whether the admins were added.' }) },
  { ref: 'AddChatGroupAdminsResponseData' },
)

export type AddChatGroupAdminsResponseData = Static<typeof AddChatGroupAdminsResponseDataSchema>

export const AddChatGroupAdminsResponseSchema = Type.Object(
  {
    data: Type.Optional(AddChatGroupAdminsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddChatGroupAdminsResponse' },
)

export type AddChatGroupAdminsResponse = Static<typeof AddChatGroupAdminsResponseSchema>

export const AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddChatGroupMembersActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        AddChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'AddChatGroupMembersActionSignaturesMessageEventSignature' },
)

export type AddChatGroupMembersActionSignaturesMessageEventSignature = Static<
  typeof AddChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const AddChatGroupMembersActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: AddChatGroupMembersActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'AddChatGroupMembersActionSignatures' },
)

export type AddChatGroupMembersActionSignatures = Static<
  typeof AddChatGroupMembersActionSignaturesSchema
>

export const AddChatGroupMembersConversationParticipantKeysSchema = Type.Object(
  {
    encrypted_conversation_key: Type.String({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: Type.String({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: Type.String({ description: 'Participant user ID.' }),
  },
  { ref: 'AddChatGroupMembersConversationParticipantKeys' },
)

export type AddChatGroupMembersConversationParticipantKeys = Static<
  typeof AddChatGroupMembersConversationParticipantKeysSchema
>

export const AddChatGroupMembersRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(AddChatGroupMembersActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    conversation_key_version: Type.Optional(
      Type.String({ description: 'Version of the new rotated conversation key.' }),
    ),
    conversation_participant_keys: Type.Optional(
      Type.Array(AddChatGroupMembersConversationParticipantKeysSchema, {
        description: 'Encrypted conversation keys for each participant.',
      }),
    ),
    encrypted_avatar_url: Type.Optional(
      Type.String({ description: 'Re-encrypted group avatar URL with new conversation key.' }),
    ),
    encrypted_title: Type.Optional(
      Type.String({ description: 'Re-encrypted group title with new conversation key.' }),
    ),
    user_ids: Type.Array(Type.String(), {
      description: 'List of user IDs to add to the group conversation.',
    }),
  },
  { ref: 'AddChatGroupMembersRequest' },
)

export type AddChatGroupMembersRequest = Static<typeof AddChatGroupMembersRequestSchema>

export const AddChatGroupMembersResponseSchema = Type.Object(
  { data: Type.Optional(PostSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'AddChatGroupMembersResponse' },
)

export type AddChatGroupMembersResponse = Static<typeof AddChatGroupMembersResponseSchema>

export const AddChatModeratorRequestSchema = Type.Object(
  {
    user_id: Type.String({
      pattern: '^[1-9][0-9]{0,18}$',
      description: 'The user to appoint as a moderator.',
    }),
  },
  { ref: 'AddChatModeratorRequest', additionalProperties: false },
)

export type AddChatModeratorRequest = Static<typeof AddChatModeratorRequestSchema>

export const AddChatModeratorResponseDataSchema = Type.Object(
  {
    moderator_user_ids: Type.Array(Type.String(), {
      description: 'The user IDs currently appointed as chat moderators.',
    }),
  },
  { ref: 'AddChatModeratorResponseData' },
)

export type AddChatModeratorResponseData = Static<typeof AddChatModeratorResponseDataSchema>

export const AddChatModeratorResponseSchema = Type.Object(
  {
    data: Type.Optional(AddChatModeratorResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddChatModeratorResponse' },
)

export type AddChatModeratorResponse = Static<typeof AddChatModeratorResponseSchema>

export const AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const AddConversationKeysActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        AddConversationKeysActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'AddConversationKeysActionSignaturesMessageEventSignature' },
)

export type AddConversationKeysActionSignaturesMessageEventSignature = Static<
  typeof AddConversationKeysActionSignaturesMessageEventSignatureSchema
>

export const AddConversationKeysActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: AddConversationKeysActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'AddConversationKeysActionSignatures' },
)

export type AddConversationKeysActionSignatures = Static<
  typeof AddConversationKeysActionSignaturesSchema
>

export const AddConversationKeysConversationParticipantKeysSchema = Type.Object(
  {
    encrypted_conversation_key: Type.String({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: Type.String({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: Type.String({ description: 'Participant user ID.' }),
  },
  { ref: 'AddConversationKeysConversationParticipantKeys' },
)

export type AddConversationKeysConversationParticipantKeys = Static<
  typeof AddConversationKeysConversationParticipantKeysSchema
>

export const AddConversationKeysRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(AddConversationKeysActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    base64_encoded_key_rotation: Type.Optional(
      Type.String({
        description: 'Base64-encoded key rotation payload for ratchet tree key management.',
      }),
    ),
    conversation_key_version: Type.String({
      description:
        'Version of the conversation encryption key (typically a timestamp in milliseconds).',
    }),
    conversation_participant_keys: Type.Array(
      AddConversationKeysConversationParticipantKeysSchema,
      { description: 'Encrypted conversation keys for each participant.' },
    ),
  },
  { ref: 'AddConversationKeysRequest' },
)

export type AddConversationKeysRequest = Static<typeof AddConversationKeysRequestSchema>

export const AddConversationKeysResponseDataSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'Canonical ID of the conversation.' }),
    ),
    sequence_id: Type.Optional(Type.String({ description: 'Sequence ID of the key change.' })),
  },
  { ref: 'AddConversationKeysResponseData' },
)

export type AddConversationKeysResponseData = Static<typeof AddConversationKeysResponseDataSchema>

export const AddConversationKeysResponseSchema = Type.Object(
  {
    data: Type.Optional(AddConversationKeysResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddConversationKeysResponse' },
)

export type AddConversationKeysResponse = Static<typeof AddConversationKeysResponseSchema>

export const AddListsMemberRequestSchema = Type.Object(
  { user_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'AddListsMemberRequest', additionalProperties: false },
)

export type AddListsMemberRequest = Static<typeof AddListsMemberRequestSchema>

export const AddListsMemberResponseDataSchema = Type.Object(
  {
    is_member: Type.Boolean({ description: 'Indicates whether the user is a member of the List.' }),
  },
  { ref: 'AddListsMemberResponseData' },
)

export type AddListsMemberResponseData = Static<typeof AddListsMemberResponseDataSchema>

export const AddListsMemberResponseSchema = Type.Object(
  {
    data: Type.Optional(AddListsMemberResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddListsMemberResponse' },
)

export type AddListsMemberResponse = Static<typeof AddListsMemberResponseSchema>

export const AddMediaToLibraryMonetizationSchema = Type.Object(
  {
    allowed_countries: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z]{2}$' }), {
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: Type.Optional(
      Type.String({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        maxItems: 2,
        description:
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
      }),
    ),
  },
  { ref: 'AddMediaToLibraryMonetization', additionalProperties: false },
)

export type AddMediaToLibraryMonetization = Static<typeof AddMediaToLibraryMonetizationSchema>

export const AddMediaToLibraryRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'Description shown with the video in the player card.',
      }),
    ),
    label: Type.Optional(Type.String({ description: 'Label of the item in the library.' })),
    media_key: Type.String({
      pattern: '^[0-9]+_[0-9]+$',
      description: 'The media key of the uploaded image, GIF or video to add.',
    }),
    monetization: Type.Optional(AddMediaToLibraryMonetizationSchema),
    name: Type.Optional(Type.String({ description: 'Name of the item in the library.' })),
    title: Type.Optional(
      Type.String({ maxLength: 70, description: 'Title shown with the video in the player card.' }),
    ),
  },
  { ref: 'AddMediaToLibraryRequest' },
)

export type AddMediaToLibraryRequest = Static<typeof AddMediaToLibraryRequestSchema>

export const AddMediaToLibraryResponseDataSchema = Type.Object(
  { media_key: Type.String({ description: 'The media key of the library item.' }) },
  { ref: 'AddMediaToLibraryResponseData' },
)

export type AddMediaToLibraryResponseData = Static<typeof AddMediaToLibraryResponseDataSchema>

export const AddMediaToLibraryResponseSchema = Type.Object(
  {
    data: Type.Optional(AddMediaToLibraryResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddMediaToLibraryResponse' },
)

export type AddMediaToLibraryResponse = Static<typeof AddMediaToLibraryResponseSchema>

export const AddPostToAmplifyProgramsRequestSchema = Type.Object(
  {
    blocked_advertiser_ids: Type.Optional(
      Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
        description: 'Advertiser account ids whose pre-rolls may not run on this post.',
      }),
    ),
    post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The post to publish. It must belong to the user.',
    }),
    program_ids: Type.Array(Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }), {
      minItems: 1,
      description: 'The programs to publish the post into.',
    }),
    promotion_ends_at: Type.Optional(
      Type.String({ description: 'When promotion of the post ends (ISO 8601).' }),
    ),
  },
  { ref: 'AddPostToAmplifyProgramsRequest' },
)

export type AddPostToAmplifyProgramsRequest = Static<typeof AddPostToAmplifyProgramsRequestSchema>

export const AddPostToAmplifyProgramsResponseDataSchema = Type.Object(
  { added: Type.Boolean({ description: 'Whether the post was published into the programs.' }) },
  { ref: 'AddPostToAmplifyProgramsResponseData' },
)

export type AddPostToAmplifyProgramsResponseData = Static<
  typeof AddPostToAmplifyProgramsResponseDataSchema
>

export const AddPostToAmplifyProgramsResponseSchema = Type.Object(
  {
    data: Type.Optional(AddPostToAmplifyProgramsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddPostToAmplifyProgramsResponse' },
)

export type AddPostToAmplifyProgramsResponse = Static<typeof AddPostToAmplifyProgramsResponseSchema>

export const AddUserPublicKeyPublicKeySchema = Type.Object(
  {
    identity_public_key_signature: Type.Optional(
      Type.String({ description: 'Signature over the identity public key.' }),
    ),
    public_key: Type.Optional(
      Type.String({ description: 'Identity public key (base64 encoded).' }),
    ),
    public_key_fingerprint: Type.Optional(
      Type.String({ description: 'Fingerprint of the identity public key.' }),
    ),
    registration_method: Type.Optional(
      Type.String({ description: 'Registration method for the public key.' }),
    ),
    signing_public_key: Type.Optional(
      Type.String({ description: 'Signing public key (base64 encoded).' }),
    ),
    signing_public_key_signature: Type.Optional(
      Type.String({ description: 'Signature over the signing public key.' }),
    ),
  },
  { ref: 'AddUserPublicKeyPublicKey' },
)

export type AddUserPublicKeyPublicKey = Static<typeof AddUserPublicKeyPublicKeySchema>

export const AddUserPublicKeyRequestSchema = Type.Object(
  { public_key: AddUserPublicKeyPublicKeySchema },
  { ref: 'AddUserPublicKeyRequest' },
)

export type AddUserPublicKeyRequest = Static<typeof AddUserPublicKeyRequestSchema>

export const AddUserPublicKeyResponseDataSchema = Type.Object(
  {
    juicebox_config: Type.Optional(
      Type.Object({}, { description: 'Juicebox recovery-service configuration for this key.' }),
    ),
    public_key_version: Type.Optional(
      Type.String({ description: 'Version assigned to the registered public key.' }),
    ),
  },
  { ref: 'AddUserPublicKeyResponseData' },
)

export type AddUserPublicKeyResponseData = Static<typeof AddUserPublicKeyResponseDataSchema>

export const AddUserPublicKeyResponseSchema = Type.Object(
  {
    data: Type.Optional(AddUserPublicKeyResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AddUserPublicKeyResponse' },
)

export type AddUserPublicKeyResponse = Static<typeof AddUserPublicKeyResponseSchema>

export const AnalyticsTimestampedMetricsSchema = Type.Array(
  Type.Object({
    metrics: Type.Optional(
      Type.Union([
        Type.Object(
          {
            app_install_attempts: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            app_opens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            bookmarks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            detail_expands: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            email_tweet: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            engagements: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            follows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            hashtag_clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            impressions: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            likes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            media_views: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            permalink_clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            quote_tweets: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            replies: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            retweets: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            shares: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            unfollows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            unlikes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            url_clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
            user_profile_clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
          },
          { description: 'Engagement metric counts for this bucket.' },
        ),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' }),
        Type.Null(),
      ]),
    ),
  }),
  {
    ref: 'AnalyticsTimestampedMetrics',
    description: 'Time-bucketed engagement metrics for the Post, one entry per granularity bucket.',
  },
)

export type AnalyticsTimestampedMetrics = Static<typeof AnalyticsTimestampedMetricsSchema>

export const AnalyticsSchema = Type.Object(
  {
    app_install_attempts: Type.Optional(Type.Integer()),
    app_opens: Type.Optional(Type.Integer()),
    bookmarks: Type.Optional(Type.Integer()),
    detail_expands: Type.Optional(Type.Integer()),
    email_tweet: Type.Optional(Type.Integer()),
    engagements: Type.Optional(Type.Integer()),
    follows: Type.Optional(Type.Integer()),
    hashtag_clicks: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    impressions: Type.Optional(Type.Integer()),
    likes: Type.Optional(Type.Integer()),
    media_views: Type.Optional(Type.Integer()),
    permalink_clicks: Type.Optional(Type.Integer()),
    quote_tweets: Type.Optional(Type.Integer()),
    replies: Type.Optional(Type.Integer()),
    retweets: Type.Optional(Type.Integer()),
    shares: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    timestamped_metrics: Type.Optional(AnalyticsTimestampedMetricsSchema),
    unfollows: Type.Optional(Type.Integer()),
    unlikes: Type.Optional(Type.Integer()),
    url_clicks: Type.Optional(Type.Integer()),
    user_profile_clicks: Type.Optional(Type.Integer()),
  },
  { ref: 'Analytics' },
)

export type Analytics = Static<typeof AnalyticsSchema>

export const AnalyticsIdSchema = Type.String({
  ref: 'AnalyticsId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Analytics',
})

export type AnalyticsId = Static<typeof AnalyticsIdSchema>

export const AppendMediaUploadRequestSchema = Type.Object(
  {
    media: Type.Union([Type.String(), Type.String()], {
      description:
        'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    segment_index: Type.Integer({
      minimum: 0,
      maximum: 9999,
      description: "The segment's position in the file, counting from 0.",
    }),
  },
  { ref: 'AppendMediaUploadRequest', additionalProperties: false },
)

export type AppendMediaUploadRequest = Static<typeof AppendMediaUploadRequestSchema>

export const AppendMediaUploadResponseDataSchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.Integer({ description: 'Epoch seconds when the upload session expires.' }),
    ),
  },
  { ref: 'AppendMediaUploadResponseData' },
)

export type AppendMediaUploadResponseData = Static<typeof AppendMediaUploadResponseDataSchema>

export const AppendMediaUploadResponseSchema = Type.Object(
  {
    data: Type.Optional(AppendMediaUploadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'AppendMediaUploadResponse' },
)

export type AppendMediaUploadResponse = Static<typeof AppendMediaUploadResponseSchema>

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature' },
)

export type ApproveChatGroupAdminRequestActionSignaturesMessageEventSignature = Static<
  typeof ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const ApproveChatGroupAdminRequestActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      ApproveChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'ApproveChatGroupAdminRequestActionSignatures' },
)

export type ApproveChatGroupAdminRequestActionSignatures = Static<
  typeof ApproveChatGroupAdminRequestActionSignaturesSchema
>

export const ApproveChatGroupAdminRequestRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(ApproveChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'ApproveChatGroupAdminRequestRequest', additionalProperties: false },
)

export type ApproveChatGroupAdminRequestRequest = Static<
  typeof ApproveChatGroupAdminRequestRequestSchema
>

export const ApproveChatGroupAdminRequestResponseDataSchema = Type.Object(
  { approved: Type.Boolean({ description: 'Whether the admin request was approved.' }) },
  { ref: 'ApproveChatGroupAdminRequestResponseData' },
)

export type ApproveChatGroupAdminRequestResponseData = Static<
  typeof ApproveChatGroupAdminRequestResponseDataSchema
>

export const ApproveChatGroupAdminRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(ApproveChatGroupAdminRequestResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ApproveChatGroupAdminRequestResponse' },
)

export type ApproveChatGroupAdminRequestResponse = Static<
  typeof ApproveChatGroupAdminRequestResponseSchema
>

export const ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const ArchiveChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        ArchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'ArchiveChatConversationActionSignaturesMessageEventSignature' },
)

export type ArchiveChatConversationActionSignaturesMessageEventSignature = Static<
  typeof ArchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const ArchiveChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: ArchiveChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'ArchiveChatConversationActionSignatures' },
)

export type ArchiveChatConversationActionSignatures = Static<
  typeof ArchiveChatConversationActionSignaturesSchema
>

export const ArchiveChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(ArchiveChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'ArchiveChatConversationRequest', additionalProperties: false },
)

export type ArchiveChatConversationRequest = Static<typeof ArchiveChatConversationRequestSchema>

export const ArchiveChatConversationResponseDataSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'Whether the conversation is archived for the authenticated user.',
    }),
  },
  { ref: 'ArchiveChatConversationResponseData' },
)

export type ArchiveChatConversationResponseData = Static<
  typeof ArchiveChatConversationResponseDataSchema
>

export const ArchiveChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(ArchiveChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ArchiveChatConversationResponse' },
)

export type ArchiveChatConversationResponse = Static<typeof ArchiveChatConversationResponseSchema>

export const ArticleCreateDraftContentStateBlocksDataCashtagsSchema = Type.Object(
  {
    from_index: Type.Integer({ minimum: 0, description: 'Start index of the tagged span.' }),
    text: Type.String({ description: 'The tagged text.' }),
    to_index: Type.Integer({ minimum: 0, description: 'End index of the tagged span.' }),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksDataCashtags', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksDataCashtags = Static<
  typeof ArticleCreateDraftContentStateBlocksDataCashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataHashtagsSchema = Type.Object(
  {
    from_index: Type.Integer({ minimum: 0, description: 'Start index of the tagged span.' }),
    text: Type.String({ description: 'The tagged text.' }),
    to_index: Type.Integer({ minimum: 0, description: 'End index of the tagged span.' }),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksDataHashtags', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksDataHashtags = Static<
  typeof ArticleCreateDraftContentStateBlocksDataHashtagsSchema
>

export const ArticleCreateDraftContentStateBlocksDataMentionsSchema = Type.Object(
  {
    from_index: Type.Integer({ minimum: 0, description: 'Start index of the tagged span.' }),
    text: Type.String({ description: 'The tagged text.' }),
    to_index: Type.Integer({ minimum: 0, description: 'End index of the tagged span.' }),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksDataMentions', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksDataMentions = Static<
  typeof ArticleCreateDraftContentStateBlocksDataMentionsSchema
>

export const ArticleCreateDraftContentStateBlocksDataUrlsSchema = Type.Object(
  {
    from_index: Type.Integer({ minimum: 0, description: 'Start index of the tagged span.' }),
    text: Type.String({ description: 'The tagged text.' }),
    to_index: Type.Integer({ minimum: 0, description: 'End index of the tagged span.' }),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksDataUrls', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksDataUrls = Static<
  typeof ArticleCreateDraftContentStateBlocksDataUrlsSchema
>

export const ArticleCreateDraftContentStateBlocksDataSchema = Type.Object(
  {
    cashtags: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksDataCashtagsSchema, {
        description: 'Cashtag spans in this block.',
      }),
    ),
    hashtags: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksDataHashtagsSchema, {
        description: 'Hashtag spans in this block.',
      }),
    ),
    mentions: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksDataMentionsSchema, {
        description: 'Mention spans in this block.',
      }),
    ),
    urls: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksDataUrlsSchema, {
        description: 'URL spans in this block.',
      }),
    ),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksData', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksData = Static<
  typeof ArticleCreateDraftContentStateBlocksDataSchema
>

export const ArticleCreateDraftContentStateBlocksEntityRangesSchema = Type.Object(
  {
    key: Type.Integer({
      minimum: 0,
      description: 'The key of the referenced entity, as an integer.',
    }),
    length: Type.Integer({ minimum: 0, description: 'Length of the entity range.' }),
    offset: Type.Integer({ minimum: 0, description: 'Start offset in the text.' }),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksEntityRanges', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksEntityRanges = Static<
  typeof ArticleCreateDraftContentStateBlocksEntityRangesSchema
>

export const ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema = Type.Object(
  {
    length: Type.Integer({ minimum: 0, description: 'Length of the styled range.' }),
    offset: Type.Integer({ minimum: 0, description: 'Start offset in the text.' }),
    style: Type.Union(
      [Type.Literal('bold'), Type.Literal('italic'), Type.Literal('strikethrough')],
      { description: 'The inline style.' },
    ),
  },
  { ref: 'ArticleCreateDraftContentStateBlocksInlineStyleRanges', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocksInlineStyleRanges = Static<
  typeof ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema
>

export const ArticleCreateDraftContentStateBlocksSchema = Type.Object(
  {
    data: Type.Optional(ArticleCreateDraftContentStateBlocksDataSchema),
    entity_ranges: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksEntityRangesSchema, {
        description:
          'Entity references. Each item has offset, length and key, the entity\'s key as an integer (0 for "0").',
      }),
    ),
    inline_style_ranges: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateBlocksInlineStyleRangesSchema, {
        description:
          'Inline styles. Each item has offset, length and style: bold, italic or strikethrough, in lowercase.',
      }),
    ),
    key: Type.Optional(Type.String({ description: 'Optional block key.' })),
    text: Type.String({
      description:
        'The text content of this block. For latex entities, this holds the LaTeX source; for divider/markdown/image/post atomic placeholders, typically a single space.',
    }),
    type: Type.Union(
      [
        Type.Literal('unstyled'),
        Type.Literal('header-one'),
        Type.Literal('header-two'),
        Type.Literal('unordered-list-item'),
        Type.Literal('ordered-list-item'),
        Type.Literal('blockquote'),
        Type.Literal('atomic'),
      ],
      {
        description:
          'The block type. Articles have two heading levels, header-one and header-two. Use atomic for non-text embeds (image, post, markdown, divider, latex).',
      },
    ),
  },
  { ref: 'ArticleCreateDraftContentStateBlocks', additionalProperties: false },
)

export type ArticleCreateDraftContentStateBlocks = Static<
  typeof ArticleCreateDraftContentStateBlocksSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema = Type.Object(
  { media_category: Type.String(), media_id: Type.String() },
  { ref: 'ArticleCreateDraftContentStateEntitiesValueDataMediaItems', additionalProperties: false },
)

export type ArticleCreateDraftContentStateEntitiesValueDataMediaItems = Static<
  typeof ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema
>

export const ArticleCreateDraftContentStateEntitiesValueDataSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'Caption text.' })),
    entity_key: Type.Optional(
      Type.String({
        description:
          'Opaque entity key. Used with type emoji (and reserved for other keyed embeds) to match in-app Articles composer payloads.',
      }),
    ),
    markdown: Type.Optional(
      Type.String({
        description:
          'Markdown body for type markdown. Use fenced code blocks (```lang ... ```) for code. Max weighted length is enforced by the Articles backend (10,000 per article).',
      }),
    ),
    media_items: Type.Optional(
      Type.Array(ArticleCreateDraftContentStateEntitiesValueDataMediaItemsSchema, {
        description: 'Media keys. Used with type image.',
      }),
    ),
    post_id: Type.Optional(
      Type.String({ description: 'The ID of the post to embed. Used with type post.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL. Used with type link.' })),
  },
  { ref: 'ArticleCreateDraftContentStateEntitiesValueData', additionalProperties: false },
)

export type ArticleCreateDraftContentStateEntitiesValueData = Static<
  typeof ArticleCreateDraftContentStateEntitiesValueDataSchema
>

export const ArticleCreateDraftContentStateEntitiesValueSchema = Type.Object(
  {
    data: ArticleCreateDraftContentStateEntitiesValueDataSchema,
    mutability: Type.Union(
      [Type.Literal('immutable'), Type.Literal('mutable'), Type.Literal('segmented')],
      {
        description:
          'Whether the entity can be edited. Recommended: immutable for post, image, divider, latex; mutable for link and markdown (matches the in-app Articles composer).',
      },
    ),
    type: Type.Union(
      [
        Type.Literal('post'),
        Type.Literal('link'),
        Type.Literal('image'),
        Type.Literal('emoji'),
        Type.Literal('markdown'),
        Type.Literal('divider'),
        Type.Literal('latex'),
      ],
      {
        description:
          'The entity type. markdown carries code blocks, GFM tables, and other Markdown; emoji maps to backend TWEMOJI (Twemoji is internal); divider is a horizontal rule; latex renders TeX from the block text. Tables are not a separate enum value — use type markdown with a pipe table in data.markdown.',
      },
    ),
  },
  { ref: 'ArticleCreateDraftContentStateEntitiesValue', additionalProperties: false },
)

export type ArticleCreateDraftContentStateEntitiesValue = Static<
  typeof ArticleCreateDraftContentStateEntitiesValueSchema
>

export const ArticleCreateDraftContentStateEntitiesSchema = Type.Object(
  {
    key: Type.String({
      description:
        'The entity\'s key, a string such as "0". entity_ranges refer to it as an integer.',
    }),
    value: ArticleCreateDraftContentStateEntitiesValueSchema,
  },
  { ref: 'ArticleCreateDraftContentStateEntities', additionalProperties: false },
)

export type ArticleCreateDraftContentStateEntities = Static<
  typeof ArticleCreateDraftContentStateEntitiesSchema
>

export const ArticleCreateDraftContentStateSchema = Type.Object(
  {
    blocks: Type.Array(ArticleCreateDraftContentStateBlocksSchema, {
      description: 'The text blocks that make up the article body.',
    }),
    entities: Type.Array(ArticleCreateDraftContentStateEntitiesSchema, {
      description:
        'Non-text entities referenced by blocks (links, embedded posts, images, emoji, markdown/code/tables, dividers, LaTeX). Full set matches article storage.',
    }),
  },
  { ref: 'ArticleCreateDraftContentState', additionalProperties: false },
)

export type ArticleCreateDraftContentState = Static<typeof ArticleCreateDraftContentStateSchema>

export const ArticleCreateDraftCoverMediaSchema = Type.Object(
  {
    media_category: Type.String({ description: 'The media category (e.g. tweet_image).' }),
    media_id: Type.String({ description: 'The media ID from the media upload endpoint.' }),
  },
  { ref: 'ArticleCreateDraftCoverMedia', additionalProperties: false },
)

export type ArticleCreateDraftCoverMedia = Static<typeof ArticleCreateDraftCoverMediaSchema>

export const ArticleCreateDraftRequestSchema = Type.Object(
  {
    content_state: ArticleCreateDraftContentStateSchema,
    cover_media: Type.Optional(ArticleCreateDraftCoverMediaSchema),
    title: Type.String({ minLength: 1, description: 'The title of the Article.' }),
  },
  {
    ref: 'ArticleCreateDraftRequest',
    additionalProperties: false,
    description: 'Create a draft Article.',
  },
)

export type ArticleCreateDraftRequest = Static<typeof ArticleCreateDraftRequestSchema>

export const ArticleCreateDraftResponseDataSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Unique identifier of the created draft Article.',
    }),
    title: Type.String({ description: 'The title of the draft Article.' }),
  },
  { ref: 'ArticleCreateDraftResponseData' },
)

export type ArticleCreateDraftResponseData = Static<typeof ArticleCreateDraftResponseDataSchema>

export const ArticleCreateDraftResponseSchema = Type.Object(
  {
    data: Type.Optional(ArticleCreateDraftResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ArticleCreateDraftResponse' },
)

export type ArticleCreateDraftResponse = Static<typeof ArticleCreateDraftResponseSchema>

export const ArticlePublishResponseDataSchema = Type.Object(
  {
    post_id: Type.String({ description: 'The ID of the post created for the published Article.' }),
  },
  { ref: 'ArticlePublishResponseData' },
)

export type ArticlePublishResponseData = Static<typeof ArticlePublishResponseDataSchema>

export const ArticlePublishResponseSchema = Type.Object(
  {
    data: Type.Optional(ArticlePublishResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ArticlePublishResponse' },
)

export type ArticlePublishResponse = Static<typeof ArticlePublishResponseSchema>

export const BlockUsersDmsResponseDataSchema = Type.Object(
  { blocked: Type.Boolean({ description: 'Indicates whether the target user is DM-blocked.' }) },
  { ref: 'BlockUsersDmsResponseData' },
)

export type BlockUsersDmsResponseData = Static<typeof BlockUsersDmsResponseDataSchema>

export const BlockUsersDmsResponseSchema = Type.Object(
  {
    data: Type.Optional(BlockUsersDmsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'BlockUsersDmsResponse' },
)

export type BlockUsersDmsResponse = Static<typeof BlockUsersDmsResponseSchema>

export const BroadcastSchema = Type.Object(
  {
    available_for_replay: Type.Optional(Type.Boolean()),
    broadcast_id: Type.Optional(Type.String()),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Type.Optional(Type.String()),
    end_ms: Type.Optional(Type.String()),
    height: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    image_url: Type.Optional(Type.String()),
    image_url_medium: Type.Optional(Type.String()),
    image_url_small: Type.Optional(Type.String()),
    is_high_latency: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String()),
    live_category_id: Type.Optional(
      Type.String({
        description:
          'Id of the live category the host picked for the broadcast, as listed by GET /2/broadcasts/categories. Omitted when the broadcast has none.',
      }),
    ),
    media_key: Type.Optional(Type.String()),
    scheduled_end_ms: Type.Optional(Type.String()),
    scheduled_start_ms: Type.Optional(Type.String()),
    share_url: Type.Optional(Type.String()),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the source the broadcast streams from, as returned by GET /2/sources.',
      }),
    ),
    start_ms: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    total_watched: Type.Optional(Type.String()),
    total_watching: Type.Optional(Type.String()),
    tweet_id: Type.Optional(Type.String()),
    twitter_user_id: Type.Optional(Type.String()),
    updated_at_ms: Type.Optional(Type.String()),
    width: Type.Optional(Type.Integer()),
  },
  { ref: 'Broadcast' },
)

export type Broadcast = Static<typeof BroadcastSchema>

export const BroadcastChatMessageSchema = Type.Object(
  {
    author_id: Type.Optional(Type.String()),
    author_name: Type.Optional(Type.String()),
    author_username: Type.Optional(Type.String()),
    broadcast_id: Type.Optional(Type.String()),
    created_at_ms: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    relay_source: Type.Optional(Type.String()),
    relay_user: Type.Optional(Type.String()),
    reply_to: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'BroadcastChatMessage' },
)

export type BroadcastChatMessage = Static<typeof BroadcastChatMessageSchema>

export const BroadcastChatMuteSchema = Type.Object(
  {
    end_at_ms: Type.Optional(
      Type.String({
        description:
          'The Unix timestamp in milliseconds when the mute expires. Absent for indefinite mutes.',
      }),
    ),
    user_id: Type.Optional(Type.String({ description: "The muted user's ID." })),
  },
  { ref: 'BroadcastChatMute' },
)

export type BroadcastChatMute = Static<typeof BroadcastChatMuteSchema>

export const CancelScheduledCallResponseDataSchema = Type.Object(
  {
    cancelled: Type.Optional(
      Type.Boolean({ description: 'Whether the occurrences are cancelled.' }),
    ),
  },
  { ref: 'CancelScheduledCallResponseData', additionalProperties: false },
)

export type CancelScheduledCallResponseData = Static<typeof CancelScheduledCallResponseDataSchema>

export const CancelScheduledCallResponseSchema = Type.Object(
  {
    data: Type.Optional(CancelScheduledCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CancelScheduledCallResponse' },
)

export type CancelScheduledCallResponse = Static<typeof CancelScheduledCallResponseSchema>

export const ChatConversationAdminSettingsSchema = Type.Object(
  {
    add_member: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether only admins may add members.' }),
        Type.Null(),
      ]),
    ),
    block_screen_capture: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether only admins may block screen capture. Through the API, only admins can change\nscreen capture in a group, whatever this setting says.',
        }),
        Type.Null(),
      ]),
    ),
    edit_group_info: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether only admins may edit group info.' }),
        Type.Null(),
      ]),
    ),
    edit_message_ttl: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether only admins may edit the message TTL.' }),
        Type.Null(),
      ]),
    ),
    send_message: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether only admins may send messages.' }),
        Type.Null(),
      ]),
    ),
    start_call: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether only admins may start a call.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChatConversationAdminSettings',
    description:
      'Group actions restricted to admins. true means only admins can perform the action.',
  },
)

export type ChatConversationAdminSettings = Static<typeof ChatConversationAdminSettingsSchema>

export const ChatConversationInviteSchema = Type.Object(
  {
    admin_user_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the admin who turned on the invite link.',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'When the invite link stops working.' }),
        Type.Null(),
      ]),
    ),
    invite_url: Type.String({ description: 'The shareable invite link.' }),
    token: Type.Optional(
      Type.Union([
        Type.String({ description: 'Token identifying this invite link.' }),
        Type.Null(),
      ]),
    ),
    welcome_message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Message shown to Users who join through the invite link.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ChatConversationInvite',
    description: 'An active invite link for a group Chat conversation.',
  },
)

export type ChatConversationInvite = Static<typeof ChatConversationInviteSchema>

export const ChatConversationPendingMemberIdsSchema = Type.Array(Type.String(), {
  ref: 'ChatConversationPendingMemberIds',
  description:
    'Unique identifiers of Users who asked to join this group and are awaiting approval. Returned only to callers who can add members.',
})

export type ChatConversationPendingMemberIds = Static<typeof ChatConversationPendingMemberIdsSchema>

export const ChatConversationSchema = Type.Object(
  {
    admin_ids: Type.Optional(Type.Array(Type.String())),
    admin_settings: Type.Optional(ChatConversationAdminSettingsSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    group_avatar_url: Type.Optional(Type.String()),
    group_description: Type.Optional(
      Type.String({
        description: 'The group description, encrypted with the conversation key like group_name.',
      }),
    ),
    group_description_key_version: Type.Optional(
      Type.String({
        description: 'The conversation key version that group_description is encrypted with.',
      }),
    ),
    group_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    invite: Type.Optional(ChatConversationInviteSchema),
    is_archived: Type.Optional(
      Type.Boolean({ description: 'Whether the authenticated user archived this conversation.' }),
    ),
    is_muted: Type.Optional(Type.Boolean()),
    last_read_event_id: Type.Optional(
      Type.String({
        description:
          'The event ID you have read up to: the seen_until_sequence_id of your latest read receipt. Absent when you have no read receipt.',
      }),
    ),
    member_ids: Type.Optional(Type.Array(Type.String())),
    message_ttl_ms: Type.Optional(Type.Integer()),
    newest_event_id: Type.Optional(
      Type.String({ description: 'The ID of the latest notifying message in the conversation.' }),
    ),
    participant_ids: Type.Optional(Type.Array(Type.String())),
    pending_member_ids: Type.Optional(ChatConversationPendingMemberIdsSchema),
    screen_capture_blocking_enabled: Type.Optional(Type.Boolean()),
    screen_capture_detection_enabled: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
    unread: Type.Optional(
      Type.Boolean({
        description:
          'Whether the conversation is unread for you: its latest notifying message was sent by someone else after last_read_event_id, or you have no read receipt. Marking the conversation unread does not set it.',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ChatConversation' },
)

export type ChatConversation = Static<typeof ChatConversationSchema>

export const ChatGroupInviteSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'ID of the group conversation the link joins.' }),
    ),
    expires_at: Type.Optional(
      Type.String({
        description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
      }),
    ),
    group_avatar_url: Type.Optional(
      Type.String({
        description:
          'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
      }),
    ),
    group_name: Type.Optional(
      Type.String({ description: 'Group name shown on the invite preview, stored unencrypted.' }),
    ),
    invite_url: Type.Optional(Type.String({ description: 'Shareable invite link.' })),
    join_state: Type.Optional(
      Type.String({
        description:
          "The authenticated user's relationship to the group: `member`, `not_member`, `removed`, or `requested`.",
      }),
    ),
    member_count: Type.Optional(Type.Integer({ description: 'Number of members in the group.' })),
    token: Type.Optional(
      Type.String({
        description: 'Invite token. Together with the conversation ID it identifies the link.',
      }),
    ),
    welcome_message: Type.Optional(
      Type.String({ description: 'Message shown to people who open the link.' }),
    ),
  },
  { ref: 'ChatGroupInvite' },
)

export type ChatGroupInvite = Static<typeof ChatGroupInviteSchema>

export const ChatMediaUploadAppendRequestSchema = Type.Object(
  {
    conversation_id: Type.String({ description: 'The XChat conversation the upload belongs to.' }),
    media: Type.Union([Type.String(), Type.String()], {
      description:
        'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_hash_key: Type.String({
      description: 'The media hash key returned by the initialize step.',
    }),
    segment_index: Type.Integer({
      minimum: 0,
      maximum: 999,
      description: 'The index of this segment in the upload sequence.',
    }),
  },
  { ref: 'ChatMediaUploadAppendRequest', additionalProperties: false },
)

export type ChatMediaUploadAppendRequest = Static<typeof ChatMediaUploadAppendRequestSchema>

export const ChatMediaUploadAppendResponseDataSchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.Integer({ description: 'Epoch seconds when the upload session expires.' }),
    ),
  },
  { ref: 'ChatMediaUploadAppendResponseData' },
)

export type ChatMediaUploadAppendResponseData = Static<
  typeof ChatMediaUploadAppendResponseDataSchema
>

export const ChatMediaUploadAppendResponseSchema = Type.Object(
  {
    data: Type.Optional(ChatMediaUploadAppendResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ChatMediaUploadAppendResponse' },
)

export type ChatMediaUploadAppendResponse = Static<typeof ChatMediaUploadAppendResponseSchema>

export const ChatMediaUploadFinalizeRequestSchema = Type.Object(
  {
    conversation_id: Type.String({ description: 'The XChat conversation the upload belongs to.' }),
    media_hash_key: Type.String({
      description: 'The media hash key returned by the initialize step.',
    }),
    message_id: Type.Optional(
      Type.String({ description: 'Optional message identifier associated with the upload.' }),
    ),
    num_parts: Type.String({ description: 'Total number of uploaded parts, as a numeric string.' }),
    ttl_msec: Type.Optional(
      Type.String({
        description: 'Optional TTL for the media in milliseconds, as a numeric string.',
      }),
    ),
  },
  { ref: 'ChatMediaUploadFinalizeRequest', additionalProperties: false },
)

export type ChatMediaUploadFinalizeRequest = Static<typeof ChatMediaUploadFinalizeRequestSchema>

export const ChatMediaUploadFinalizeResponseDataSchema = Type.Object(
  { success: Type.Boolean({ description: 'Whether the upload was finalized.' }) },
  { ref: 'ChatMediaUploadFinalizeResponseData' },
)

export type ChatMediaUploadFinalizeResponseData = Static<
  typeof ChatMediaUploadFinalizeResponseDataSchema
>

export const ChatMediaUploadFinalizeResponseSchema = Type.Object(
  {
    data: Type.Optional(ChatMediaUploadFinalizeResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ChatMediaUploadFinalizeResponse' },
)

export type ChatMediaUploadFinalizeResponse = Static<typeof ChatMediaUploadFinalizeResponseSchema>

export const ChatMediaUploadInitializeRequestSchema = Type.Object(
  {
    conversation_id: Type.String({ description: 'The XChat conversation the upload belongs to.' }),
    total_bytes: Type.Integer({
      minimum: 0,
      description: 'Total size of the media upload in bytes.',
    }),
  },
  { ref: 'ChatMediaUploadInitializeRequest', additionalProperties: false },
)

export type ChatMediaUploadInitializeRequest = Static<typeof ChatMediaUploadInitializeRequestSchema>

export const ChatMediaUploadInitializeResponseDataSchema = Type.Object(
  {
    conversation_id: Type.String({ description: 'Canonical ID of the conversation.' }),
    media_hash_key: Type.String({ description: 'Hash key addressing the uploaded media.' }),
    session_id: Type.String({ description: 'Upload session ID.' }),
  },
  { ref: 'ChatMediaUploadInitializeResponseData' },
)

export type ChatMediaUploadInitializeResponseData = Static<
  typeof ChatMediaUploadInitializeResponseDataSchema
>

export const ChatMediaUploadInitializeResponseSchema = Type.Object(
  {
    data: Type.Optional(ChatMediaUploadInitializeResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ChatMediaUploadInitializeResponse' },
)

export type ChatMediaUploadInitializeResponse = Static<
  typeof ChatMediaUploadInitializeResponseSchema
>

export const ChatMessageEventSchema = Type.Object(
  {
    conversation_id: Type.Optional(Type.String()),
    conversation_key_version: Type.Optional(
      Type.String({
        description:
          "The version of the conversation key that encrypts the event's contents. Absent when the event is not encrypted, such as a message sent before the conversation was encrypted.",
      }),
    ),
    conversation_token: Type.Optional(
      Type.String({
        description: 'Usually present on encrypted events; unencrypted events have none.',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    encoded_event: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_trusted: Type.Optional(Type.Boolean()),
    message_event_signature: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Usually present on encrypted events; unencrypted events have none. Treat an encrypted event without one as unverified.',
        },
      ),
    ),
    previous_id: Type.Optional(Type.String()),
    sender_id: Type.Optional(Type.String()),
  },
  { ref: 'ChatMessageEvent' },
)

export type ChatMessageEvent = Static<typeof ChatMessageEventSchema>

export const ChatMessageRequestConversationKeyEventsSchema = Type.Array(Type.String(), {
  ref: 'ChatMessageRequestConversationKeyEvents',
  description: 'The conversation key change events needed to decrypt `message_events`.',
})

export type ChatMessageRequestConversationKeyEvents = Static<
  typeof ChatMessageRequestConversationKeyEventsSchema
>

export const ChatMessageRequestMessageEventsSchema = Type.Array(Type.String(), {
  ref: 'ChatMessageRequestMessageEvents',
  description:
    "The conversation's latest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.",
})

export type ChatMessageRequestMessageEvents = Static<typeof ChatMessageRequestMessageEventsSchema>

export const ChatMessageRequestSocialProofUserIdsSchema = Type.Array(Type.String(), {
  ref: 'ChatMessageRequestSocialProofUserIds',
  description: 'IDs of users the authenticated user follows who also follow the sender.',
})

export type ChatMessageRequestSocialProofUserIds = Static<
  typeof ChatMessageRequestSocialProofUserIdsSchema
>

export const ChatMessageRequestSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' }),
    ),
    conversation_key_events: Type.Optional(ChatMessageRequestConversationKeyEventsSchema),
    encoded_message_create_event: Type.Optional(
      Type.String({
        description:
          'The message that previews the request, as an encoded message event. Its contents are end-to-end encrypted unless the conversation is unencrypted.',
      }),
    ),
    has_more_events: Type.Optional(
      Type.Boolean({
        description: 'Whether the conversation has older message events than `message_events`.',
      }),
    ),
    message_events: Type.Optional(ChatMessageRequestMessageEventsSchema),
    sender_id: Type.Optional(
      Type.String({ description: 'The user ID of the user who sent the request.' }),
    ),
    sender_recently_modified_profile: Type.Optional(
      Type.Boolean({
        description:
          'Whether the sender recently changed their name or avatar, a possible sign of impersonation.',
      }),
    ),
    social_proof_user_ids: Type.Optional(ChatMessageRequestSocialProofUserIdsSchema),
  },
  { ref: 'ChatMessageRequest' },
)

export type ChatMessageRequest = Static<typeof ChatMessageRequestSchema>

export const ChatMessageRequestDetailConversationKeyEventsSchema = Type.Array(Type.String(), {
  ref: 'ChatMessageRequestDetailConversationKeyEvents',
  description: 'The conversation key change events needed to decrypt `message_events`.',
})

export type ChatMessageRequestDetailConversationKeyEvents = Static<
  typeof ChatMessageRequestDetailConversationKeyEventsSchema
>

export const ChatMessageRequestDetailMessageEventsSchema = Type.Array(Type.String(), {
  ref: 'ChatMessageRequestDetailMessageEvents',
  description:
    'The newest message events, newest first, as encoded message events. Their contents are end-to-end encrypted unless the conversation is unencrypted.',
})

export type ChatMessageRequestDetailMessageEvents = Static<
  typeof ChatMessageRequestDetailMessageEventsSchema
>

export const ChatMessageRequestDetailSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'The 1:1 conversation ID: both user IDs joined by a hyphen.' }),
    ),
    conversation_key_events: Type.Optional(ChatMessageRequestDetailConversationKeyEventsSchema),
    has_more_events: Type.Optional(
      Type.Boolean({
        description:
          "Whether older message events may exist. Always `true` when `message_events` isn't empty.",
      }),
    ),
    message_events: Type.Optional(ChatMessageRequestDetailMessageEventsSchema),
    message_request_state: Type.Optional(
      Type.String({
        description:
          "`received` while the other user's request is pending, `sent` while the authenticated user's request is pending, `none` otherwise.",
      }),
    ),
    participant_id: Type.Optional(
      Type.String({
        description:
          'The other user in the conversation: the sender when `message_request_state` is `received`.',
      }),
    ),
  },
  { ref: 'ChatMessageRequestDetail' },
)

export type ChatMessageRequestDetail = Static<typeof ChatMessageRequestDetailSchema>

export const ChatPinnedMessageSchema = Type.Object(
  {
    encoded_event: Type.Optional(
      Type.String({
        description: 'Base64-encoded Thrift pin event with end-to-end encrypted contents.',
      }),
    ),
  },
  { ref: 'ChatPinnedMessage' },
)

export type ChatPinnedMessage = Static<typeof ChatPinnedMessageSchema>

export const ChatSettingsAvSettingsSchema = Type.Object(
  {
    av_call_permissions: Type.Optional(
      Type.Union([
        Type.Object(
          {
            accept_calls_from_addressbook: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether the user accepts calls from address-book contacts.',
                }),
                Type.Null(),
              ]),
            ),
            accept_calls_from_everyone: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
                Type.Null(),
              ]),
            ),
            accept_calls_from_following: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether the user accepts calls from accounts they follow.',
                }),
                Type.Null(),
              ]),
            ),
            accept_calls_from_verified: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether the user accepts calls from verified accounts.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Who may place audio or video calls to the user.' },
        ),
        Type.Null(),
      ]),
    ),
    has_av_calls_enabled: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether audio and video calls are enabled.' }),
        Type.Null(),
      ]),
    ),
    has_enhanced_call_privacy_enabled: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether enhanced call privacy is enabled.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChatSettingsAvSettings', description: 'Audio and video call settings.' },
)

export type ChatSettingsAvSettings = Static<typeof ChatSettingsAvSettingsSchema>

export const ChatSettingsSchema = Type.Object(
  {
    allow_dms_from: Type.Optional(
      Type.String({
        description:
          'Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows).',
      }),
    ),
    always_allow_dms_from_subscribers: Type.Optional(
      Type.Boolean({
        description:
          "Whether the user's subscribers can always message them regardless of allow_dms_from.",
      }),
    ),
    av_settings: Type.Optional(ChatSettingsAvSettingsSchema),
    dm_quality_filter: Type.Optional(
      Type.String({
        description:
          'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
      }),
    ),
    dm_receipt_settings: Type.Optional(
      Type.String({
        description:
          'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
      }),
    ),
  },
  { ref: 'ChatSettings' },
)

export type ChatSettings = Static<typeof ChatSettingsSchema>

export const CommunitySchema = Type.Object(
  {
    access: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    join_policy: Type.Optional(Type.String()),
    member_count: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Community' },
)

export type Community = Static<typeof CommunitySchema>

export const CommunityIdSchema = Type.String({
  ref: 'CommunityId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Community',
})

export type CommunityId = Static<typeof CommunityIdSchema>

export const ComplianceJobSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String()),
    download_expires_at: Type.Optional(Type.String()),
    download_url: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    resumable: Type.Optional(Type.Boolean()),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    upload_expires_at: Type.Optional(Type.String()),
    upload_url: Type.Optional(Type.String()),
  },
  { ref: 'ComplianceJob' },
)

export type ComplianceJob = Static<typeof ComplianceJobSchema>

export const ConnectionSchema = Type.Object(
  {
    client_ip: Type.Optional(Type.String()),
    connected_at: Type.Optional(Type.String({ format: 'date-time' })),
    disconnect_reason: Type.Optional(Type.String()),
    disconnected_at: Type.Optional(Type.String({ format: 'date-time' })),
    endpoint_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'Connection' },
)

export type Connection = Static<typeof ConnectionSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  description: 'A two-letter ISO 3166-1 alpha-2 country code.',
  examples: ['US'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CreateAccountActivitySubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'CreateAccountActivitySubscriptionRequest' },
)

export type CreateAccountActivitySubscriptionRequest = Static<
  typeof CreateAccountActivitySubscriptionRequestSchema
>

export const CreateAccountActivitySubscriptionResponseDataSchema = Type.Object(
  { subscribed: Type.Boolean({ description: 'Whether the subscription is active.' }) },
  { ref: 'CreateAccountActivitySubscriptionResponseData' },
)

export type CreateAccountActivitySubscriptionResponseData = Static<
  typeof CreateAccountActivitySubscriptionResponseDataSchema
>

export const CreateAccountActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateAccountActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateAccountActivitySubscriptionResponse' },
)

export type CreateAccountActivitySubscriptionResponse = Static<
  typeof CreateAccountActivitySubscriptionResponseSchema
>

export const CreateActivitySubscriptionFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
        description:
          'Optional direction filter for directional events. Not supported for mute.* or block.* events.',
      }),
    ),
    keyword: Type.Optional(Type.String({ description: 'Optional keyword filter.' })),
    qualifiers: Type.Optional(
      Type.Object({}, { description: 'Optional event-specific string predicates.' }),
    ),
    user_id: Type.Optional(
      Type.String({
        description:
          'User the subscription is scoped to. For mute.* and block.* events, this must be the authenticated source user.',
      }),
    ),
  },
  { ref: 'CreateActivitySubscriptionFilter', additionalProperties: false },
)

export type CreateActivitySubscriptionFilter = Static<typeof CreateActivitySubscriptionFilterSchema>

export const CreateActivitySubscriptionRequestSchema = Type.Object(
  {
    event_type: Type.Union(
      [
        Type.Literal('profile.update.bio'),
        Type.Literal('profile.update.profile_picture'),
        Type.Literal('profile.update.banner_picture'),
        Type.Literal('profile.update.screenname'),
        Type.Literal('profile.update.geo'),
        Type.Literal('profile.update.url'),
        Type.Literal('profile.update.verified_badge'),
        Type.Literal('profile.update.affiliate_badge'),
        Type.Literal('profile.update.handle'),
        Type.Literal('trends.new'),
        Type.Literal('news.new'),
        Type.Literal('follow.follow'),
        Type.Literal('follow.unfollow'),
        Type.Literal('subscriptions.subscribe'),
        Type.Literal('subscriptions.unsubscribe'),
        Type.Literal('spaces.start'),
        Type.Literal('spaces.end'),
        Type.Literal('broadcast.start'),
        Type.Literal('broadcast.end'),
        Type.Literal('broadcast.chat'),
        Type.Literal('broadcast.chat.remove'),
        Type.Literal('chat.received'),
        Type.Literal('chat.sent'),
        Type.Literal('chat.conversation.join'),
        Type.Literal('chat.conversation_join'),
        Type.Literal('chat.conversation.member_added'),
        Type.Literal('chat.conversation.member_removed'),
        Type.Literal('chat.conversation.admin_added'),
        Type.Literal('chat.conversation.admin_removed'),
        Type.Literal('chat.update.group_name'),
        Type.Literal('chat.update.restrictions'),
        Type.Literal('dm.sent'),
        Type.Literal('dm.received'),
        Type.Literal('dm.indicate_typing'),
        Type.Literal('dm.read'),
        Type.Literal('post.create'),
        Type.Literal('post.delete'),
        Type.Literal('post.mention.create'),
        Type.Literal('post.reply.create'),
        Type.Literal('post.quote.create'),
        Type.Literal('post.repost.create'),
        Type.Literal('like.create'),
        Type.Literal('mute.mute'),
        Type.Literal('mute.unmute'),
        Type.Literal('block.block'),
        Type.Literal('block.unblock'),
      ],
      {
        description:
          'Activity event type in dot notation. `chat.conversation_join` is a deprecated alias of `chat.conversation.join`; responses always use the canonical name.',
      },
    ),
    expires_at: Type.Optional(
      Type.String({
        description:
          'Optional RFC 3339 expiration time. Re-creating the same subscription refreshes this value; omitting it makes the subscription permanent.',
      }),
    ),
    filter: CreateActivitySubscriptionFilterSchema,
    tag: Type.Optional(
      Type.String({ minLength: 1, maxLength: 200, description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  },
  { ref: 'CreateActivitySubscriptionRequest', additionalProperties: false },
)

export type CreateActivitySubscriptionRequest = Static<
  typeof CreateActivitySubscriptionRequestSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Type.Optional(Type.String({ description: 'Optional keyword filter.' })),
    qualifiers: Type.Optional(
      Type.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: Type.Optional(Type.String({ description: 'User the subscription is scoped to.' })),
  },
  { ref: 'CreateActivitySubscriptionResponseDataSubscriptionFilter', additionalProperties: false },
)

export type CreateActivitySubscriptionResponseDataSubscriptionFilter = Static<
  typeof CreateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const CreateActivitySubscriptionResponseDataSubscriptionSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Subscription creation time.' })),
    event_type: Type.Optional(Type.String({ description: 'Activity event type in dot notation.' })),
    expires_at: Type.Optional(Type.String({ description: 'Subscription expiration time.' })),
    filter: Type.Optional(CreateActivitySubscriptionResponseDataSubscriptionFilterSchema),
    subscription_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined tag.' })),
    updated_at: Type.Optional(Type.String({ description: 'Subscription last-update time.' })),
    webhook_id: Type.Optional(
      Type.String({ description: 'Webhook receiving the subscription events.' }),
    ),
  },
  { ref: 'CreateActivitySubscriptionResponseDataSubscription', additionalProperties: false },
)

export type CreateActivitySubscriptionResponseDataSubscription = Static<
  typeof CreateActivitySubscriptionResponseDataSubscriptionSchema
>

export const CreateActivitySubscriptionResponseDataSchema = Type.Object(
  { subscription: Type.Optional(CreateActivitySubscriptionResponseDataSubscriptionSchema) },
  { ref: 'CreateActivitySubscriptionResponseData' },
)

export type CreateActivitySubscriptionResponseData = Static<
  typeof CreateActivitySubscriptionResponseDataSchema
>

export const CreateActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateActivitySubscriptionResponse' },
)

export type CreateActivitySubscriptionResponse = Static<
  typeof CreateActivitySubscriptionResponseSchema
>

export const CreateBotRequestSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: "The bot's display name; defaults to the handle.",
      }),
    ),
    handle: Type.String({
      pattern: '^[A-Za-z0-9_]{5,15}$',
      minLength: 5,
      maxLength: 15,
      description:
        "The bot's handle (X screen name): 5-15 characters, letters, numbers, or underscores.",
    }),
    org_only: Type.Optional(
      Type.Boolean({
        description:
          "Whether only members of the bot's developer account can add it to group chats. An org-only bot has no public profile and doesn't appear in public search. Everyone in its developer account should be able to message it, so leave its Direct Messages open to everyone rather than premium senders only. Defaults to false. Applies only when the request creates the bot: a handle that already names one of the project's bots keeps that bot's setting, which the response's org_only reports.",
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Scopes for the bot's bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).",
      }),
    ),
  },
  { ref: 'CreateBotRequest', additionalProperties: false },
)

export type CreateBotRequest = Static<typeof CreateBotRequestSchema>

export const CreateBotResponseDataSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: "Unique identifier of the bot's User account.",
    }),
    name: Type.Optional(Type.String({ description: "The bot's display name." })),
    org_only: Type.Optional(
      Type.Boolean({
        description:
          "Whether the bot is org only. For a handle that already names one of the project's bots, this is that bot's current setting. Absent when X couldn't read the setting back.",
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: "Scopes granted to the bot's bearer token." }),
    ),
    token: Type.String({
      description: "The bot's bearer token. Returned exactly once; store it securely.",
    }),
    token_expires_at_ms: Type.Optional(
      Type.Integer({ description: "Expiry of the bot's bearer token, in epoch milliseconds." }),
    ),
    username: Type.Optional(Type.String({ description: "The bot's X handle (screen name)." })),
  },
  { ref: 'CreateBotResponseData' },
)

export type CreateBotResponseData = Static<typeof CreateBotResponseDataSchema>

export const CreateBotResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateBotResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateBotResponse' },
)

export type CreateBotResponse = Static<typeof CreateBotResponseSchema>

export const CreateBroadcastRequestSchema = Type.Object(
  {
    additional_source_ids: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        maxItems: 2,
        description:
          "Ids of further sources to go live on together with `source_id`, one per video format, at most 2, each a source's `id` from GET /2/sources. `source_id` comes first; duplicates are ignored.",
      }),
    ),
    chat_option: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 6,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'The live category the host picked, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. Ignored when the source already has a live broadcast.',
      }),
    ),
    locale: Type.Optional(Type.String({ description: 'Broadcast language, e.g. `en`.' })),
    should_not_tweet: Type.Optional(
      Type.Boolean({ description: 'Skip the Post announcing the broadcast. Defaults to false.' }),
    ),
    source_id: Type.String({
      description:
        "Id of the source to go live on: a source's `id` (19 digits) from GET /2/sources.",
    }),
    title: Type.Optional(
      Type.String({ description: "Broadcast title. Defaults to the user's display name." }),
    ),
  },
  { ref: 'CreateBroadcastRequest', additionalProperties: false },
)

export type CreateBroadcastRequest = Static<typeof CreateBroadcastRequestSchema>

export const CreateBroadcastResponseDataSchema = Type.Object(
  {
    broadcast_id: Type.String({ description: 'Broadcast id; the same as `id`.' }),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    id: Type.String({ description: 'Broadcast id.' }),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    live_category_id: Type.Optional(
      Type.String({ description: "The broadcast's live category. Missing when it has none." }),
    ),
    media_key: Type.Optional(Type.String({ description: 'Media key of the broadcast.' })),
    share_url: Type.String({ description: "The broadcast's watch page." }),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.String({ description: 'Broadcast state, `RUNNING` once live.' }),
    title: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    tweet_id: Type.Optional(
      Type.String({
        description:
          "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
      }),
    ),
  },
  { ref: 'CreateBroadcastResponseData' },
)

export type CreateBroadcastResponseData = Static<typeof CreateBroadcastResponseDataSchema>

export const CreateBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateBroadcastResponse' },
)

export type CreateBroadcastResponse = Static<typeof CreateBroadcastResponseSchema>

export const CreateCallRequestSchema = Type.Object(
  {
    audio_only: Type.Optional(Type.Boolean({ description: 'Start the call without video.' })),
    conversation_id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9:_-]+$',
        maxLength: 128,
        description: 'XChat conversation to start the call in.',
      }),
    ),
    join_policy: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('trusted')], {
        description:
          "open (default): anyone with the link joins; closed: the host admits each person; trusted: members of the host's Verified Organization join, others ask.",
      }),
    ),
    title: Type.Optional(
      Type.String({ maxLength: 100, description: 'Title shown to participants.' }),
    ),
  },
  { ref: 'CreateCallRequest', additionalProperties: false },
)

export type CreateCallRequest = Static<typeof CreateCallRequestSchema>

export const CreateCallResponseDataSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Creation time (RFC 3339).' })),
    host_id: Type.Optional(Type.String({ description: "X user id of the call's host." })),
    id: Type.String({ description: 'Unique identifier of the call; also its join secret.' }),
    join_policy: Type.Optional(
      Type.String({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: Type.Optional(
      Type.String({ description: 'Link people open to join the call on X.' }),
    ),
    participant_count: Type.Optional(
      Type.Integer({ description: 'People in the call right now.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the call.' })),
    viewer_may_join: Type.Optional(
      Type.Boolean({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  },
  { ref: 'CreateCallResponseData', additionalProperties: false },
)

export type CreateCallResponseData = Static<typeof CreateCallResponseDataSchema>

export const CreateCallResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateCallResponse' },
)

export type CreateCallResponse = Static<typeof CreateCallResponseSchema>

export const CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        CreateChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'CreateChatConversationActionSignaturesMessageEventSignature' },
)

export type CreateChatConversationActionSignaturesMessageEventSignature = Static<
  typeof CreateChatConversationActionSignaturesMessageEventSignatureSchema
>

export const CreateChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: CreateChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'CreateChatConversationActionSignatures' },
)

export type CreateChatConversationActionSignatures = Static<
  typeof CreateChatConversationActionSignaturesSchema
>

export const CreateChatConversationConversationParticipantKeysSchema = Type.Object(
  {
    encrypted_conversation_key: Type.String({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: Type.String({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: Type.String({ description: 'Participant user ID.' }),
  },
  { ref: 'CreateChatConversationConversationParticipantKeys' },
)

export type CreateChatConversationConversationParticipantKeys = Static<
  typeof CreateChatConversationConversationParticipantKeysSchema
>

export const CreateChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(CreateChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    base64_encoded_key_rotation: Type.Optional(
      Type.String({ description: 'Base64-encoded key rotation payload.' }),
    ),
    conversation_id: Type.String({ description: 'Client-generated conversation ID.' }),
    conversation_key_version: Type.String({
      description: 'Version of the conversation encryption key.',
    }),
    conversation_participant_keys: Type.Array(
      CreateChatConversationConversationParticipantKeysSchema,
      { description: 'Encrypted conversation keys for each participant.' },
    ),
    group_admins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'User IDs of group admins. Defaults to the creator if omitted.',
      }),
    ),
    group_avatar_url: Type.Optional(
      Type.String({ description: 'URL of the avatar image for the group conversation.' }),
    ),
    group_description: Type.Optional(
      Type.String({ description: 'Description for the group conversation.' }),
    ),
    group_members: Type.Array(Type.String(), {
      description: 'User IDs of group members to include in the conversation.',
    }),
    group_name: Type.Optional(
      Type.String({ description: 'Display name for the group conversation.' }),
    ),
    ttl_msec: Type.Optional(
      Type.String({
        description: 'Message time-to-live in milliseconds. Messages expire after this duration.',
      }),
    ),
  },
  { ref: 'CreateChatConversationRequest' },
)

export type CreateChatConversationRequest = Static<typeof CreateChatConversationRequestSchema>

export const CreateChatConversationResponseDataSchema = Type.Object(
  {
    conversation_id: Type.String({ description: 'Canonical ID of the created conversation.' }),
    conversation_key_change_sequence_id: Type.Optional(
      Type.String({ description: 'Sequence ID of the conversation key change.' }),
    ),
  },
  { ref: 'CreateChatConversationResponseData' },
)

export type CreateChatConversationResponseData = Static<
  typeof CreateChatConversationResponseDataSchema
>

export const CreateChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateChatConversationResponse' },
)

export type CreateChatConversationResponse = Static<typeof CreateChatConversationResponseSchema>

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'CreateChatGroupAdminRequestActionSignaturesMessageEventSignature' },
)

export type CreateChatGroupAdminRequestActionSignaturesMessageEventSignature = Static<
  typeof CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupAdminRequestActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: CreateChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'CreateChatGroupAdminRequestActionSignatures' },
)

export type CreateChatGroupAdminRequestActionSignatures = Static<
  typeof CreateChatGroupAdminRequestActionSignaturesSchema
>

export const CreateChatGroupAdminRequestRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(CreateChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'CreateChatGroupAdminRequestRequest', additionalProperties: false },
)

export type CreateChatGroupAdminRequestRequest = Static<
  typeof CreateChatGroupAdminRequestRequestSchema
>

export const CreateChatGroupAdminRequestResponseDataSchema = Type.Object(
  { requested: Type.Boolean({ description: 'Whether the admin request was created.' }) },
  { ref: 'CreateChatGroupAdminRequestResponseData' },
)

export type CreateChatGroupAdminRequestResponseData = Static<
  typeof CreateChatGroupAdminRequestResponseDataSchema
>

export const CreateChatGroupAdminRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateChatGroupAdminRequestResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateChatGroupAdminRequestResponse' },
)

export type CreateChatGroupAdminRequestResponse = Static<
  typeof CreateChatGroupAdminRequestResponseSchema
>

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'CreateChatGroupJoinRequestActionSignaturesMessageEventSignature' },
)

export type CreateChatGroupJoinRequestActionSignaturesMessageEventSignature = Static<
  typeof CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema
>

export const CreateChatGroupJoinRequestActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: CreateChatGroupJoinRequestActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'CreateChatGroupJoinRequestActionSignatures' },
)

export type CreateChatGroupJoinRequestActionSignatures = Static<
  typeof CreateChatGroupJoinRequestActionSignaturesSchema
>

export const CreateChatGroupJoinRequestRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(CreateChatGroupJoinRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    token: Type.String({
      pattern: '^[A-Za-z0-9_-]{10}$',
      description: "The 10-character invite token from the group's invite link.",
    }),
  },
  { ref: 'CreateChatGroupJoinRequestRequest', additionalProperties: false },
)

export type CreateChatGroupJoinRequestRequest = Static<
  typeof CreateChatGroupJoinRequestRequestSchema
>

export const CreateChatGroupJoinRequestResponseDataSchema = Type.Object(
  { requested: Type.Boolean({ description: 'Whether the join request was created.' }) },
  { ref: 'CreateChatGroupJoinRequestResponseData' },
)

export type CreateChatGroupJoinRequestResponseData = Static<
  typeof CreateChatGroupJoinRequestResponseDataSchema
>

export const CreateChatGroupJoinRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateChatGroupJoinRequestResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateChatGroupJoinRequestResponse' },
)

export type CreateChatGroupJoinRequestResponse = Static<
  typeof CreateChatGroupJoinRequestResponseSchema
>

export const CreateCommunityNotesInfoSchema = Type.Object(
  {
    classification: Type.Union(
      [Type.Literal('misinformed_or_potentially_misleading'), Type.Literal('not_misleading')],
      { description: 'Community Note classification.' },
    ),
    is_media_note: Type.Optional(
      Type.Boolean({ description: 'Whether the note is a media note.' }),
    ),
    misleading_tags: Type.Array(
      Type.Union([
        Type.Literal('disputed_claim_as_fact'),
        Type.Literal('factual_error'),
        Type.Literal('manipulated_media'),
        Type.Literal('misinterpreted_satire'),
        Type.Literal('missing_important_context'),
        Type.Literal('other'),
        Type.Literal('outdated_information'),
      ]),
      { description: 'Tags describing why the Post is misleading.' },
    ),
    text: Type.String({
      pattern: '^(?=[\\s\\S]*https?://\\S+)[\\s\\S]+$',
      description: 'The text summary of the Community Note (must contain a URL).',
    }),
    trustworthy_sources: Type.Boolean({
      description: 'Whether the note cites trustworthy sources.',
    }),
  },
  { ref: 'CreateCommunityNotesInfo', additionalProperties: false },
)

export type CreateCommunityNotesInfo = Static<typeof CreateCommunityNotesInfoSchema>

export const CreateCommunityNotesRequestSchema = Type.Object(
  {
    info: CreateCommunityNotesInfoSchema,
    post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the Post the note is about.',
    }),
    test_mode: Type.Boolean({
      description: 'If true, the note is only for testing and is not publicly visible.',
    }),
  },
  { ref: 'CreateCommunityNotesRequest', additionalProperties: false },
)

export type CreateCommunityNotesRequest = Static<typeof CreateCommunityNotesRequestSchema>

export const CreateCommunityNotesResponseDataSchema = Type.Object(
  { id: Type.String({ description: 'Unique identifier of the created Community Note.' }) },
  { ref: 'CreateCommunityNotesResponseData' },
)

export type CreateCommunityNotesResponseData = Static<typeof CreateCommunityNotesResponseDataSchema>

export const CreateCommunityNotesResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateCommunityNotesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateCommunityNotesResponse' },
)

export type CreateCommunityNotesResponse = Static<typeof CreateCommunityNotesResponseSchema>

export const CreateComplianceJobsRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 64, description: 'A user-provided name for this job.' }),
    ),
    resumable: Type.Optional(
      Type.Boolean({
        description: 'Whether to enable the upload URL with support for resumable uploads.',
      }),
    ),
    type: Type.Union([Type.Literal('tweets'), Type.Literal('users')], {
      description: 'Type of compliance job to list.',
    }),
  },
  { ref: 'CreateComplianceJobsRequest', additionalProperties: false },
)

export type CreateComplianceJobsRequest = Static<typeof CreateComplianceJobsRequestSchema>

export const CreateComplianceJobsResponseSchema = Type.Object(
  { data: Type.Optional(ComplianceJobSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'CreateComplianceJobsResponse' },
)

export type CreateComplianceJobsResponse = Static<typeof CreateComplianceJobsResponseSchema>

export const CreateDirectMessagesByConversationIdAttachmentsSchema = Type.Object(
  {
    media_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { ref: 'CreateDirectMessagesByConversationIdAttachments', additionalProperties: false },
)

export type CreateDirectMessagesByConversationIdAttachments = Static<
  typeof CreateDirectMessagesByConversationIdAttachmentsSchema
>

export const CreateDirectMessagesByConversationIdRequestSchema = Type.Union(
  [Type.Any(), Type.Any()],
  {
    ref: 'CreateDirectMessagesByConversationIdRequest',
    description: 'At least one of `text`, `attachments` is required.',
  },
)

export type CreateDirectMessagesByConversationIdRequest = Static<
  typeof CreateDirectMessagesByConversationIdRequestSchema
>

export const CreateDirectMessagesByConversationIdResponseDataSchema = Type.Object(
  {
    dm_conversation_id: Type.String({ description: 'The conversation the message was sent to.' }),
    dm_event_id: Type.String({ description: 'The id of the created DM event.' }),
  },
  { ref: 'CreateDirectMessagesByConversationIdResponseData' },
)

export type CreateDirectMessagesByConversationIdResponseData = Static<
  typeof CreateDirectMessagesByConversationIdResponseDataSchema
>

export const CreateDirectMessagesByConversationIdResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateDirectMessagesByConversationIdResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateDirectMessagesByConversationIdResponse' },
)

export type CreateDirectMessagesByConversationIdResponse = Static<
  typeof CreateDirectMessagesByConversationIdResponseSchema
>

export const CreateDirectMessagesByParticipantIdAttachmentsSchema = Type.Object(
  {
    media_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { ref: 'CreateDirectMessagesByParticipantIdAttachments', additionalProperties: false },
)

export type CreateDirectMessagesByParticipantIdAttachments = Static<
  typeof CreateDirectMessagesByParticipantIdAttachmentsSchema
>

export const CreateDirectMessagesByParticipantIdRequestSchema = Type.Union(
  [Type.Any(), Type.Any()],
  {
    ref: 'CreateDirectMessagesByParticipantIdRequest',
    description: 'At least one of `text`, `attachments` is required.',
  },
)

export type CreateDirectMessagesByParticipantIdRequest = Static<
  typeof CreateDirectMessagesByParticipantIdRequestSchema
>

export const CreateDirectMessagesByParticipantIdResponseDataSchema = Type.Object(
  {
    dm_conversation_id: Type.String({ description: 'The conversation the message was sent to.' }),
    dm_event_id: Type.String({ description: 'The id of the created DM event.' }),
  },
  { ref: 'CreateDirectMessagesByParticipantIdResponseData' },
)

export type CreateDirectMessagesByParticipantIdResponseData = Static<
  typeof CreateDirectMessagesByParticipantIdResponseDataSchema
>

export const CreateDirectMessagesByParticipantIdResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateDirectMessagesByParticipantIdResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateDirectMessagesByParticipantIdResponse' },
)

export type CreateDirectMessagesByParticipantIdResponse = Static<
  typeof CreateDirectMessagesByParticipantIdResponseSchema
>

export const CreateDirectMessagesConversationMessageAttachmentsSchema = Type.Object(
  {
    media_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'A media id to attach to the message.',
    }),
  },
  { ref: 'CreateDirectMessagesConversationMessageAttachments', additionalProperties: false },
)

export type CreateDirectMessagesConversationMessageAttachments = Static<
  typeof CreateDirectMessagesConversationMessageAttachmentsSchema
>

export const CreateDirectMessagesConversationMessageSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(CreateDirectMessagesConversationMessageAttachmentsSchema, {
        description: 'Attachments to include with the message.',
      }),
    ),
    text: Type.Optional(Type.String({ minLength: 1, description: 'Text of the Direct Message.' })),
  },
  { ref: 'CreateDirectMessagesConversationMessage', additionalProperties: false },
)

export type CreateDirectMessagesConversationMessage = Static<
  typeof CreateDirectMessagesConversationMessageSchema
>

export const CreateDirectMessagesConversationRequestSchema = Type.Object(
  {
    conversation_type: Type.Literal('Group', {
      description: 'The conversation type to create. Supports `Group` only.',
    }),
    message: CreateDirectMessagesConversationMessageSchema,
    participant_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 2,
      maxItems: 49,
      description: 'Participants for the conversation.',
    }),
  },
  { ref: 'CreateDirectMessagesConversationRequest', additionalProperties: false },
)

export type CreateDirectMessagesConversationRequest = Static<
  typeof CreateDirectMessagesConversationRequestSchema
>

export const CreateDirectMessagesConversationResponseDataSchema = Type.Object(
  {
    dm_conversation_id: Type.String({ description: 'The id of the created conversation.' }),
    dm_event_id: Type.String({ description: 'The id of the created DM event.' }),
  },
  { ref: 'CreateDirectMessagesConversationResponseData' },
)

export type CreateDirectMessagesConversationResponseData = Static<
  typeof CreateDirectMessagesConversationResponseDataSchema
>

export const CreateDirectMessagesConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateDirectMessagesConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateDirectMessagesConversationResponse' },
)

export type CreateDirectMessagesConversationResponse = Static<
  typeof CreateDirectMessagesConversationResponseSchema
>

export const CreateListsRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Description of the List (up to 100 characters).',
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 25,
      description: 'Name of the List (1-25 characters).',
    }),
    private: Type.Optional(Type.Boolean({ description: 'Whether the List is private.' })),
  },
  { ref: 'CreateListsRequest', additionalProperties: false },
)

export type CreateListsRequest = Static<typeof CreateListsRequestSchema>

export const CreateListsResponseDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of the created List.' }),
    name: Type.String({ description: 'The name of the created List.' }),
  },
  { ref: 'CreateListsResponseData' },
)

export type CreateListsResponseData = Static<typeof CreateListsResponseDataSchema>

export const CreateListsResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateListsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateListsResponse' },
)

export type CreateListsResponse = Static<typeof CreateListsResponseSchema>

export const CreateMediaMetadataMetadataAllowDownloadStatusSchema = Type.Object(
  { allow_download: Type.Optional(Type.Boolean()) },
  { ref: 'CreateMediaMetadataMetadataAllowDownloadStatus' },
)

export type CreateMediaMetadataMetadataAllowDownloadStatus = Static<
  typeof CreateMediaMetadataMetadataAllowDownloadStatusSchema
>

export const CreateMediaMetadataMetadataAltTextSchema = Type.Object(
  { text: Type.String({ maxLength: 1000 }) },
  { ref: 'CreateMediaMetadataMetadataAltText' },
)

export type CreateMediaMetadataMetadataAltText = Static<
  typeof CreateMediaMetadataMetadataAltTextSchema
>

export const CreateMediaMetadataMetadataContentExpirationSchema = Type.Object(
  { timestamp_sec: Type.Number() },
  { ref: 'CreateMediaMetadataMetadataContentExpiration' },
)

export type CreateMediaMetadataMetadataContentExpiration = Static<
  typeof CreateMediaMetadataMetadataContentExpirationSchema
>

export const CreateMediaMetadataMetadataDomainRestrictionsSchema = Type.Object(
  { whitelist: Type.Array(Type.String()) },
  { ref: 'CreateMediaMetadataMetadataDomainRestrictions' },
)

export type CreateMediaMetadataMetadataDomainRestrictions = Static<
  typeof CreateMediaMetadataMetadataDomainRestrictionsSchema
>

export const CreateMediaMetadataMetadataFoundMediaOriginSchema = Type.Object(
  { id: Type.String(), provider: Type.String() },
  { ref: 'CreateMediaMetadataMetadataFoundMediaOrigin' },
)

export type CreateMediaMetadataMetadataFoundMediaOrigin = Static<
  typeof CreateMediaMetadataMetadataFoundMediaOriginSchema
>

export const CreateMediaMetadataMetadataManagementInfoSchema = Type.Object(
  { managed: Type.Boolean() },
  { ref: 'CreateMediaMetadataMetadataManagementInfo' },
)

export type CreateMediaMetadataMetadataManagementInfo = Static<
  typeof CreateMediaMetadataMetadataManagementInfoSchema
>

export const CreateMediaMetadataMetadataPreviewImageSchema = Type.Object(
  { media_key: Type.Object({}) },
  { ref: 'CreateMediaMetadataMetadataPreviewImage' },
)

export type CreateMediaMetadataMetadataPreviewImage = Static<
  typeof CreateMediaMetadataMetadataPreviewImageSchema
>

export const CreateMediaMetadataMetadataSharedInfoSchema = Type.Object(
  { shared: Type.Boolean() },
  { ref: 'CreateMediaMetadataMetadataSharedInfo' },
)

export type CreateMediaMetadataMetadataSharedInfo = Static<
  typeof CreateMediaMetadataMetadataSharedInfoSchema
>

export const CreateMediaMetadataMetadataStickerInfoStickersSchema = Type.Object(
  {},
  { ref: 'CreateMediaMetadataMetadataStickerInfoStickers' },
)

export type CreateMediaMetadataMetadataStickerInfoStickers = Static<
  typeof CreateMediaMetadataMetadataStickerInfoStickersSchema
>

export const CreateMediaMetadataMetadataStickerInfoSchema = Type.Object(
  { stickers: Type.Array(CreateMediaMetadataMetadataStickerInfoStickersSchema) },
  { ref: 'CreateMediaMetadataMetadataStickerInfo' },
)

export type CreateMediaMetadataMetadataStickerInfo = Static<
  typeof CreateMediaMetadataMetadataStickerInfoSchema
>

export const CreateMediaMetadataMetadataUploadSourceSchema = Type.Object(
  { upload_source: Type.String() },
  { ref: 'CreateMediaMetadataMetadataUploadSource' },
)

export type CreateMediaMetadataMetadataUploadSource = Static<
  typeof CreateMediaMetadataMetadataUploadSourceSchema
>

export const CreateMediaMetadataMetadataSchema = Type.Object(
  {
    allow_download_status: Type.Optional(CreateMediaMetadataMetadataAllowDownloadStatusSchema),
    alt_text: Type.Optional(CreateMediaMetadataMetadataAltTextSchema),
    audience_policy: Type.Optional(Type.Object({})),
    content_expiration: Type.Optional(CreateMediaMetadataMetadataContentExpirationSchema),
    domain_restrictions: Type.Optional(CreateMediaMetadataMetadataDomainRestrictionsSchema),
    found_media_origin: Type.Optional(CreateMediaMetadataMetadataFoundMediaOriginSchema),
    geo_restrictions: Type.Optional(Type.Object({})),
    management_info: Type.Optional(CreateMediaMetadataMetadataManagementInfoSchema),
    preview_image: Type.Optional(CreateMediaMetadataMetadataPreviewImageSchema),
    sensitive_media_warning: Type.Optional(Type.Object({})),
    shared_info: Type.Optional(CreateMediaMetadataMetadataSharedInfoSchema),
    sticker_info: Type.Optional(CreateMediaMetadataMetadataStickerInfoSchema),
    upload_source: Type.Optional(CreateMediaMetadataMetadataUploadSourceSchema),
  },
  { ref: 'CreateMediaMetadataMetadata' },
)

export type CreateMediaMetadataMetadata = Static<typeof CreateMediaMetadataMetadataSchema>

export const CreateMediaMetadataRequestSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The media id the metadata is attached to.',
    }),
    metadata: CreateMediaMetadataMetadataSchema,
  },
  { ref: 'CreateMediaMetadataRequest' },
)

export type CreateMediaMetadataRequest = Static<typeof CreateMediaMetadataRequestSchema>

export const CreateMediaMetadataResponseDataSchema = Type.Object(
  {
    associated_metadata: Type.Optional(
      Type.Object({}, { description: 'The metadata now associated with the media.' }),
    ),
    id: Type.String({ description: 'The media id the metadata was attached to.' }),
  },
  { ref: 'CreateMediaMetadataResponseData' },
)

export type CreateMediaMetadataResponseData = Static<typeof CreateMediaMetadataResponseDataSchema>

export const CreateMediaMetadataResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateMediaMetadataResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateMediaMetadataResponse' },
)

export type CreateMediaMetadataResponse = Static<typeof CreateMediaMetadataResponseSchema>

export const CreateMediaSubtitlesSubtitlesSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({ description: 'Language name in a human readable form.' }),
    ),
    id: Type.Optional(
      Type.String({ pattern: '^[0-9]{1,19}$', description: 'The media id of the subtitle track.' }),
    ),
    language_code: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        description: 'BCP47 language code of the subtitle track.',
      }),
    ),
  },
  { ref: 'CreateMediaSubtitlesSubtitles' },
)

export type CreateMediaSubtitlesSubtitles = Static<typeof CreateMediaSubtitlesSubtitlesSchema>

export const CreateMediaSubtitlesRequestSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The media id of the video the subtitles belong to.',
    }),
    media_category: Type.Union([Type.Literal('AmplifyVideo'), Type.Literal('TweetVideo')], {
      description: 'The media category of the target media.',
    }),
    subtitles: CreateMediaSubtitlesSubtitlesSchema,
  },
  { ref: 'CreateMediaSubtitlesRequest' },
)

export type CreateMediaSubtitlesRequest = Static<typeof CreateMediaSubtitlesRequestSchema>

export const CreateMediaSubtitlesResponseDataSchema = Type.Object(
  {
    associated_subtitles: Type.Optional(
      Type.Object({}, { description: 'The subtitles now associated with the media.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The media id.' })),
    media_category: Type.Optional(Type.String({ description: 'The media category.' })),
  },
  { ref: 'CreateMediaSubtitlesResponseData' },
)

export type CreateMediaSubtitlesResponseData = Static<typeof CreateMediaSubtitlesResponseDataSchema>

export const CreateMediaSubtitlesResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateMediaSubtitlesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateMediaSubtitlesResponse' },
)

export type CreateMediaSubtitlesResponse = Static<typeof CreateMediaSubtitlesResponseSchema>

export const CreatePostDraftClipSchema = Type.Object(
  {
    end_seconds: Type.Integer({
      minimum: 1,
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: Type.Integer({
      minimum: 0,
      description: 'Second of the video at which the clip starts.',
    }),
  },
  { ref: 'CreatePostDraftClip', additionalProperties: false },
)

export type CreatePostDraftClip = Static<typeof CreatePostDraftClipSchema>

export const CreatePostDraftEditOptionsSchema = Type.Object(
  {
    previous_post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the Post being edited.',
    }),
  },
  { ref: 'CreatePostDraftEditOptions', additionalProperties: false },
)

export type CreatePostDraftEditOptions = Static<typeof CreatePostDraftEditOptionsSchema>

export const CreatePostDraftGeoSchema = Type.Object(
  { place_id: Type.String({ description: 'Place ID for geo tagging.' }) },
  { ref: 'CreatePostDraftGeo', additionalProperties: false },
)

export type CreatePostDraftGeo = Static<typeof CreatePostDraftGeoSchema>

export const CreatePostDraftMediaCallToActionsAppInstallSchema = Type.Object(
  {
    app_store_id: Type.Optional(Type.String({ description: 'Apple App Store iPhone app id.' })),
    ipad_app_store_id: Type.Optional(Type.String({ description: 'Apple App Store iPad app id.' })),
    play_store_id: Type.Optional(Type.String({ description: 'Google Play Store app id.' })),
  },
  { ref: 'CreatePostDraftMediaCallToActionsAppInstall', additionalProperties: false },
)

export type CreatePostDraftMediaCallToActionsAppInstall = Static<
  typeof CreatePostDraftMediaCallToActionsAppInstallSchema
>

export const CreatePostDraftMediaCallToActionsVisitSiteSchema = Type.Object(
  { url: Type.String({ description: 'HTTPS URL the CTA links to.' }) },
  { ref: 'CreatePostDraftMediaCallToActionsVisitSite', additionalProperties: false },
)

export type CreatePostDraftMediaCallToActionsVisitSite = Static<
  typeof CreatePostDraftMediaCallToActionsVisitSiteSchema
>

export const CreatePostDraftMediaCallToActionsWatchNowSchema = Type.Object(
  { url: Type.String({ description: 'HTTPS URL the CTA links to.' }) },
  { ref: 'CreatePostDraftMediaCallToActionsWatchNow', additionalProperties: false },
)

export type CreatePostDraftMediaCallToActionsWatchNow = Static<
  typeof CreatePostDraftMediaCallToActionsWatchNowSchema
>

export const CreatePostDraftMediaCallToActionsSchema = Type.Object(
  {
    app_install: Type.Optional(CreatePostDraftMediaCallToActionsAppInstallSchema),
    visit_site: Type.Optional(CreatePostDraftMediaCallToActionsVisitSiteSchema),
    watch_now: Type.Optional(CreatePostDraftMediaCallToActionsWatchNowSchema),
  },
  { ref: 'CreatePostDraftMediaCallToActions', additionalProperties: false },
)

export type CreatePostDraftMediaCallToActions = Static<
  typeof CreatePostDraftMediaCallToActionsSchema
>

export const CreatePostDraftMediaSchema = Type.Object(
  {
    call_to_actions: Type.Optional(CreatePostDraftMediaCallToActionsSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: Type.Optional(
      Type.Boolean({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      maxItems: 20,
      description: 'Media IDs to attach to the Post, in the order given.',
    }),
    preview_media_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: Type.Optional(
      Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 10,
        description: 'User IDs tagged in the media.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  },
  { ref: 'CreatePostDraftMedia', additionalProperties: false },
)

export type CreatePostDraftMedia = Static<typeof CreatePostDraftMediaSchema>

export const CreatePostDraftPollSchema = Type.Object(
  {
    duration_minutes: Type.Integer({
      minimum: 5,
      maximum: 10080,
      description: 'Duration of the poll in minutes.',
    }),
    options: Type.Array(Type.String({ minLength: 1, maxLength: 25 }), {
      minItems: 2,
      maxItems: 4,
      description: 'Poll options (2-4 choices, 1-25 characters each).',
    }),
    reply_settings: Type.Optional(
      Type.Union(
        [
          Type.Literal('following'),
          Type.Literal('mentionedUsers'),
          Type.Literal('subscribers'),
          Type.Literal('verified'),
        ],
        {
          description:
            'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        },
      ),
    ),
  },
  { ref: 'CreatePostDraftPoll', additionalProperties: false },
)

export type CreatePostDraftPoll = Static<typeof CreatePostDraftPollSchema>

export const CreatePostDraftReplySchema = Type.Object(
  {
    auto_populate_reply_metadata: Type.Optional(
      Type.Boolean({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'User IDs to exclude from the reply thread.' }),
    ),
    in_reply_to_tweet_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the tweet being replied to.',
    }),
  },
  { ref: 'CreatePostDraftReply', additionalProperties: false },
)

export type CreatePostDraftReply = Static<typeof CreatePostDraftReplySchema>

export const CreatePostDraftRequestSchema = Type.Object(
  {
    card_uri: Type.Optional(Type.String({ description: 'Card URI parameter.' })),
    clip: Type.Optional(CreatePostDraftClipSchema),
    community_id: Type.Optional(
      Type.String({ pattern: '^[0-9]{1,19}$', description: 'Community to post the tweet to.' }),
    ),
    direct_message_deep_link: Type.Optional(
      Type.String({ description: 'Direct message deep link.' }),
    ),
    edit_options: Type.Optional(CreatePostDraftEditOptionsSchema),
    for_super_followers_only: Type.Optional(
      Type.Boolean({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: Type.Optional(CreatePostDraftGeoSchema),
    made_with_ai: Type.Optional(
      Type.Boolean({ description: 'Disclose that the tweet contains AI-generated media.' }),
    ),
    media: Type.Optional(CreatePostDraftMediaSchema),
    nullcast: Type.Optional(
      Type.Boolean({ description: 'If true, the tweet is not shown in the public timeline.' }),
    ),
    paid_partnership: Type.Optional(
      Type.Boolean({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: Type.Optional(CreatePostDraftPollSchema),
    quote_tweet_id: Type.Optional(
      Type.String({ pattern: '^[0-9]{1,19}$', description: 'Tweet ID to quote.' }),
    ),
    reply: Type.Optional(CreatePostDraftReplySchema),
    reply_settings: Type.Optional(
      Type.Union(
        [
          Type.Literal('following'),
          Type.Literal('mentionedUsers'),
          Type.Literal('subscribers'),
          Type.Literal('verified'),
        ],
        { description: 'Who can reply to this tweet.' },
      ),
    ),
    share_with_followers: Type.Optional(
      Type.Boolean({
        description: 'Share an exclusive (super-follower) tweet with all followers.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
        default: '',
      }),
    ),
  },
  { ref: 'CreatePostDraftRequest', additionalProperties: false },
)

export type CreatePostDraftRequest = Static<typeof CreatePostDraftRequestSchema>

export const CreatePostDraftResponseDataSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Unique identifier of the saved draft.',
    }),
    text: Type.String({ description: 'The text of the saved draft.' }),
  },
  { ref: 'CreatePostDraftResponseData' },
)

export type CreatePostDraftResponseData = Static<typeof CreatePostDraftResponseDataSchema>

export const CreatePostDraftResponseSchema = Type.Object(
  {
    data: Type.Optional(CreatePostDraftResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreatePostDraftResponse' },
)

export type CreatePostDraftResponse = Static<typeof CreatePostDraftResponseSchema>

export const CreatePostsClipSchema = Type.Object(
  {
    end_seconds: Type.Integer({
      minimum: 1,
      description:
        'Second of the video at which the clip ends. A clip is 5 to 60 seconds long and at most 30% of the video.',
    }),
    post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description:
        'The ID of the Post whose video is clipped. The Post must have exactly one video, longer than 2 minutes.',
    }),
    start_seconds: Type.Integer({
      minimum: 0,
      description: 'Second of the video at which the clip starts.',
    }),
  },
  { ref: 'CreatePostsClip', additionalProperties: false },
)

export type CreatePostsClip = Static<typeof CreatePostsClipSchema>

export const CreatePostsEditOptionsSchema = Type.Object(
  {
    previous_post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the Post being edited.',
    }),
  },
  { ref: 'CreatePostsEditOptions', additionalProperties: false },
)

export type CreatePostsEditOptions = Static<typeof CreatePostsEditOptionsSchema>

export const CreatePostsGeoSchema = Type.Object(
  { place_id: Type.String({ description: 'Place ID for geo tagging.' }) },
  { ref: 'CreatePostsGeo', additionalProperties: false },
)

export type CreatePostsGeo = Static<typeof CreatePostsGeoSchema>

export const CreatePostsMediaCallToActionsAppInstallSchema = Type.Object(
  {
    app_store_id: Type.Optional(Type.String({ description: 'Apple App Store iPhone app id.' })),
    ipad_app_store_id: Type.Optional(Type.String({ description: 'Apple App Store iPad app id.' })),
    play_store_id: Type.Optional(Type.String({ description: 'Google Play Store app id.' })),
  },
  { ref: 'CreatePostsMediaCallToActionsAppInstall', additionalProperties: false },
)

export type CreatePostsMediaCallToActionsAppInstall = Static<
  typeof CreatePostsMediaCallToActionsAppInstallSchema
>

export const CreatePostsMediaCallToActionsVisitSiteSchema = Type.Object(
  { url: Type.String({ description: 'HTTPS URL the CTA links to.' }) },
  { ref: 'CreatePostsMediaCallToActionsVisitSite', additionalProperties: false },
)

export type CreatePostsMediaCallToActionsVisitSite = Static<
  typeof CreatePostsMediaCallToActionsVisitSiteSchema
>

export const CreatePostsMediaCallToActionsWatchNowSchema = Type.Object(
  { url: Type.String({ description: 'HTTPS URL the CTA links to.' }) },
  { ref: 'CreatePostsMediaCallToActionsWatchNow', additionalProperties: false },
)

export type CreatePostsMediaCallToActionsWatchNow = Static<
  typeof CreatePostsMediaCallToActionsWatchNowSchema
>

export const CreatePostsMediaCallToActionsSchema = Type.Object(
  {
    app_install: Type.Optional(CreatePostsMediaCallToActionsAppInstallSchema),
    visit_site: Type.Optional(CreatePostsMediaCallToActionsVisitSiteSchema),
    watch_now: Type.Optional(CreatePostsMediaCallToActionsWatchNowSchema),
  },
  { ref: 'CreatePostsMediaCallToActions', additionalProperties: false },
)

export type CreatePostsMediaCallToActions = Static<typeof CreatePostsMediaCallToActionsSchema>

export const CreatePostsMediaSchema = Type.Object(
  {
    call_to_actions: Type.Optional(CreatePostsMediaCallToActionsSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Description for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
    embeddable: Type.Optional(
      Type.Boolean({
        description:
          "When true, the media's asset URLs do not expire and external syndicated playback is allowed.",
      }),
    ),
    media_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      maxItems: 20,
      description: 'Media IDs to attach to the Post, in the order given.',
    }),
    preview_media_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Media id whose asset is used as the preview image.',
      }),
    ),
    tagged_user_ids: Type.Optional(
      Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 10,
        description: 'User IDs tagged in the media.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Title for the media, rendered on the Post card for video and Amplify content.',
      }),
    ),
  },
  { ref: 'CreatePostsMedia', additionalProperties: false },
)

export type CreatePostsMedia = Static<typeof CreatePostsMediaSchema>

export const CreatePostsPollSchema = Type.Object(
  {
    duration_minutes: Type.Integer({
      minimum: 5,
      maximum: 10080,
      description: 'Duration of the poll in minutes.',
    }),
    options: Type.Array(Type.String({ minLength: 1, maxLength: 25 }), {
      minItems: 2,
      maxItems: 4,
      description: 'Poll options (2-4 choices, 1-25 characters each).',
    }),
    reply_settings: Type.Optional(
      Type.Union(
        [
          Type.Literal('following'),
          Type.Literal('mentionedUsers'),
          Type.Literal('subscribers'),
          Type.Literal('verified'),
        ],
        {
          description:
            'Who can reply to the poll Tweet. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
        },
      ),
    ),
  },
  { ref: 'CreatePostsPoll', additionalProperties: false },
)

export type CreatePostsPoll = Static<typeof CreatePostsPollSchema>

export const CreatePostsReplySchema = Type.Object(
  {
    auto_populate_reply_metadata: Type.Optional(
      Type.Boolean({
        description:
          'If true, reply metadata is automatically populated. Accepted for compatibility; it carries no backend argument and is dropped before the mutation is issued (see `translate_body`).',
      }),
    ),
    exclude_reply_user_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'User IDs to exclude from the reply thread.' }),
    ),
    in_reply_to_tweet_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the tweet being replied to.',
    }),
  },
  { ref: 'CreatePostsReply', additionalProperties: false },
)

export type CreatePostsReply = Static<typeof CreatePostsReplySchema>

export const CreatePostsRequestSchema = Type.Object(
  {
    card_uri: Type.Optional(Type.String({ description: 'Card URI parameter.' })),
    clip: Type.Optional(CreatePostsClipSchema),
    community_id: Type.Optional(
      Type.String({ pattern: '^[0-9]{1,19}$', description: 'Community to post the tweet to.' }),
    ),
    direct_message_deep_link: Type.Optional(
      Type.String({ description: 'Direct message deep link.' }),
    ),
    edit_options: Type.Optional(CreatePostsEditOptionsSchema),
    for_super_followers_only: Type.Optional(
      Type.Boolean({ description: 'Restrict tweet to super followers.' }),
    ),
    geo: Type.Optional(CreatePostsGeoSchema),
    made_with_ai: Type.Optional(
      Type.Boolean({ description: 'Disclose that the tweet contains AI-generated media.' }),
    ),
    media: Type.Optional(CreatePostsMediaSchema),
    nullcast: Type.Optional(
      Type.Boolean({ description: 'If true, the tweet is not shown in the public timeline.' }),
    ),
    paid_partnership: Type.Optional(
      Type.Boolean({ description: 'Disclose that the tweet is a paid partnership.' }),
    ),
    poll: Type.Optional(CreatePostsPollSchema),
    quote_tweet_id: Type.Optional(
      Type.String({ pattern: '^[0-9]{1,19}$', description: 'Tweet ID to quote.' }),
    ),
    reply: Type.Optional(CreatePostsReplySchema),
    reply_settings: Type.Optional(
      Type.Union(
        [
          Type.Literal('following'),
          Type.Literal('mentionedUsers'),
          Type.Literal('subscribers'),
          Type.Literal('verified'),
        ],
        { description: 'Who can reply to this tweet.' },
      ),
    ),
    share_with_followers: Type.Optional(
      Type.Boolean({
        description: 'Share an exclusive (super-follower) tweet with all followers.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Text of the Post. Required unless media is provided. At most 280 characters unless the account has X Premium.',
        default: '',
      }),
    ),
  },
  { ref: 'CreatePostsRequest', additionalProperties: false },
)

export type CreatePostsRequest = Static<typeof CreatePostsRequestSchema>

export const CreatePostsResponseDataSchema = Type.Object(
  {
    edit_history_post_ids: Type.Optional(
      Type.Array(Type.String(), { description: "Post IDs in this Post's edit history chain." }),
    ),
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Unique identifier of the created Post.',
    }),
    text: Type.String({ description: 'The content of the created Post.' }),
  },
  { ref: 'CreatePostsResponseData' },
)

export type CreatePostsResponseData = Static<typeof CreatePostsResponseDataSchema>

export const CreatePostsResponseSchema = Type.Object(
  {
    data: Type.Optional(CreatePostsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreatePostsResponse' },
)

export type CreatePostsResponse = Static<typeof CreatePostsResponseSchema>

export const CreateScheduledBroadcastRecurrenceSchema = Type.Object(
  {
    frequency: Type.Union([Type.Literal('Daily'), Type.Literal('Weekly')], {
      description: 'Recurrence frequency.',
    }),
    repeats: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Number of repeats (numeric string).',
    }),
  },
  { ref: 'CreateScheduledBroadcastRecurrence', additionalProperties: false },
)

export type CreateScheduledBroadcastRecurrence = Static<
  typeof CreateScheduledBroadcastRecurrenceSchema
>

export const CreateScheduledBroadcastRequestSchema = Type.Object(
  {
    available_for_replay: Type.Optional(Type.Boolean({ description: 'Enable replay.' })),
    chat_option: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description.' })),
    is_locked: Type.Optional(Type.Boolean({ description: 'Lock the broadcast.' })),
    locale: Type.Optional(Type.String({ description: 'Locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    recurrence: Type.Optional(CreateScheduledBroadcastRecurrenceSchema),
    scheduled_end_ms: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'Optional end time, ms since Unix epoch (decimal string). Omit for an open-ended broadcast.',
      }),
    ),
    scheduled_start_ms: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: Type.String({
      minLength: 1,
      description:
        "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
    }),
    telecast_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'Deprecated: telecast associations are being retired and this field will be ignored.',
      }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title / status text.' })),
  },
  { ref: 'CreateScheduledBroadcastRequest', additionalProperties: false },
)

export type CreateScheduledBroadcastRequest = Static<typeof CreateScheduledBroadcastRequestSchema>

export const CreateScheduledBroadcastResponseDataSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether replay is enabled.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({
        description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
      }),
    ),
    chat_option: Type.Optional(
      Type.String({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional description.' })),
    locale: Type.Optional(Type.String({ description: 'Optional locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
      }),
    ),
    recurring_schedule_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    scheduled_broadcast_id: Type.Optional(
      Type.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
    ),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
      }),
    ),
    telecast_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({ description: 'Optional pre-live slate media id.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Broadcast title / status text.' })),
  },
  { ref: 'CreateScheduledBroadcastResponseData' },
)

export type CreateScheduledBroadcastResponseData = Static<
  typeof CreateScheduledBroadcastResponseDataSchema
>

export const CreateScheduledBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateScheduledBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateScheduledBroadcastResponse' },
)

export type CreateScheduledBroadcastResponse = Static<typeof CreateScheduledBroadcastResponseSchema>

export const CreateSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'Label for the source.' }),
    region: Type.String({
      minLength: 1,
      description:
        "Ingest region, as returned by GET /2/region. us-west-1 and us-west-2 ingest in US West; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 ingest in US East. The response's `region` is the serving location (`us-east-1` or `us-west-2`).",
    }),
  },
  { ref: 'CreateSourceRequest', additionalProperties: false },
)

export type CreateSourceRequest = Static<typeof CreateSourceRequestSchema>

export const CreateSourceResponseDataSchema = Type.Object(
  {
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    id: Type.String({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
      }),
    ),
    rtmp_url: Type.Optional(Type.String({ description: 'Ingest URL.' })),
    rtmps_url: Type.Optional(
      Type.String({
        description:
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
      }),
    ),
    stream_key: Type.String({
      description: 'Stream key. A credential: anyone with it can stream to the source.',
    }),
  },
  { ref: 'CreateSourceResponseData' },
)

export type CreateSourceResponseData = Static<typeof CreateSourceResponseDataSchema>

export const CreateSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateSourceResponse' },
)

export type CreateSourceResponse = Static<typeof CreateSourceResponseSchema>

export const CreateUserBroadcastRequestSchema = Type.Object(
  {
    is_low_latency: Type.Optional(
      Type.Union([Type.Boolean(), Type.String(), Type.Integer()], { description: 'Ignored.' }),
    ),
    region: Type.Optional(Type.String({ description: 'Ignored: the source sets the region.' })),
    source_id: Type.String({
      pattern: '^[a-zA-Z0-9]{1,32}$',
      description: "The source's `rtmp_stream_key`.",
    }),
  },
  { ref: 'CreateUserBroadcastRequest' },
)

export type CreateUserBroadcastRequest = Static<typeof CreateUserBroadcastRequestSchema>

export const CreateUserBroadcastResponseDataBroadcastSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Type.Optional(Type.String({ description: 'Broadcast id.' })),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Type.Optional(
      Type.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Video height in pixels.' })),
    id: Type.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Type.Optional(Type.String({ description: 'Thumbnail URL.' })),
    image_url_medium: Type.Optional(Type.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: Type.Optional(Type.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: Type.Optional(
      Type.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    media_id: Type.Optional(Type.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: Type.Optional(Type.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    total_watched: Type.Optional(Type.String({ description: 'Total viewers (decimal string).' })),
    total_watching: Type.Optional(
      Type.String({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Type.Optional(
      Type.String({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Type.Optional(Type.String({ description: "Owner's user id." })),
    updated_at_ms: Type.Optional(
      Type.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Video width in pixels.' })),
  },
  { ref: 'CreateUserBroadcastResponseDataBroadcast', additionalProperties: false },
)

export type CreateUserBroadcastResponseDataBroadcast = Static<
  typeof CreateUserBroadcastResponseDataBroadcastSchema
>

export const CreateUserBroadcastResponseDataVideoAccessSchema = Type.Object(
  {},
  { ref: 'CreateUserBroadcastResponseDataVideoAccess', additionalProperties: false },
)

export type CreateUserBroadcastResponseDataVideoAccess = Static<
  typeof CreateUserBroadcastResponseDataVideoAccessSchema
>

export const CreateUserBroadcastResponseDataSchema = Type.Object(
  {
    broadcast: CreateUserBroadcastResponseDataBroadcastSchema,
    share_url: Type.String({ description: "The broadcast's watch page." }),
    video_access: CreateUserBroadcastResponseDataVideoAccessSchema,
  },
  { ref: 'CreateUserBroadcastResponseData' },
)

export type CreateUserBroadcastResponseData = Static<typeof CreateUserBroadcastResponseDataSchema>

export const CreateUserBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateUserBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateUserBroadcastResponse' },
)

export type CreateUserBroadcastResponse = Static<typeof CreateUserBroadcastResponseSchema>

export const CreateUserSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'Label for the source.' }),
    region: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
      }),
    ),
  },
  { ref: 'CreateUserSourceRequest', additionalProperties: false },
)

export type CreateUserSourceRequest = Static<typeof CreateUserSourceRequestSchema>

export const CreateUserSourceResponseDataSourceCreationOriginSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'CreateUserSourceResponseDataSourceCreationOrigin', additionalProperties: false },
)

export type CreateUserSourceResponseDataSourceCreationOrigin = Static<
  typeof CreateUserSourceResponseDataSourceCreationOriginSchema
>

export const CreateUserSourceResponseDataSourceVideoServiceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'CreateUserSourceResponseDataSourceVideoService', additionalProperties: false },
)

export type CreateUserSourceResponseDataSourceVideoService = Static<
  typeof CreateUserSourceResponseDataSourceVideoServiceSchema
>

export const CreateUserSourceResponseDataSourceSchema = Type.Object(
  {
    creation_origin: Type.Optional(CreateUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: Type.Optional(
      Type.Integer({ description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: Type.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: Type.Optional(Type.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    owner_id: Type.Optional(
      Type.Integer({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Type.Optional(
      Type.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Type.Optional(Type.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: Type.Optional(Type.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: Type.Optional(Type.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: Type.Optional(CreateUserSourceResponseDataSourceVideoServiceSchema),
  },
  { ref: 'CreateUserSourceResponseDataSource', additionalProperties: false },
)

export type CreateUserSourceResponseDataSource = Static<
  typeof CreateUserSourceResponseDataSourceSchema
>

export const CreateUserSourceResponseDataSchema = Type.Object(
  { source: CreateUserSourceResponseDataSourceSchema },
  { ref: 'CreateUserSourceResponseData' },
)

export type CreateUserSourceResponseData = Static<typeof CreateUserSourceResponseDataSchema>

export const CreateUserSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateUserSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateUserSourceResponse' },
)

export type CreateUserSourceResponse = Static<typeof CreateUserSourceResponseSchema>

export const CreateUsersBookmarkFolderRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 25,
      description: 'Name of the Bookmark folder (1-25 characters).',
    }),
  },
  { ref: 'CreateUsersBookmarkFolderRequest', additionalProperties: false },
)

export type CreateUsersBookmarkFolderRequest = Static<typeof CreateUsersBookmarkFolderRequestSchema>

export const CreateUsersBookmarkFolderResponseDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of the created Bookmark folder.' }),
    name: Type.String({ description: 'The name of the created Bookmark folder.' }),
  },
  { ref: 'CreateUsersBookmarkFolderResponseData' },
)

export type CreateUsersBookmarkFolderResponseData = Static<
  typeof CreateUsersBookmarkFolderResponseDataSchema
>

export const CreateUsersBookmarkFolderResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateUsersBookmarkFolderResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateUsersBookmarkFolderResponse' },
)

export type CreateUsersBookmarkFolderResponse = Static<
  typeof CreateUsersBookmarkFolderResponseSchema
>

export const CreateUsersBookmarkRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'CreateUsersBookmarkRequest',
  description: 'At least one of `tweet_id`, `tweet_ids` is required.',
})

export type CreateUsersBookmarkRequest = Static<typeof CreateUsersBookmarkRequestSchema>

export const CreateUsersBookmarkResponseSchema = Type.Union(
  [
    Type.Object({
      data: Type.Optional(
        Type.Object({
          bookmarked: Type.Boolean({
            description: 'Indicates whether the Post is bookmarked by the user.',
          }),
        }),
      ),
    }),
    Type.Object({
      data: Type.Optional(
        Type.Array(
          Type.Object({
            bookmarked: Type.Boolean({
              description: 'Indicates whether the Post is bookmarked by the user.',
            }),
            tweet_id: Type.String({ description: 'The Post ID that was bookmarked.' }),
          }),
          { description: 'Successfully bookmarked Posts, in request order.' },
        ),
      ),
      errors: Type.Optional(
        Type.Array(
          Type.Object({
            detail: Type.Optional(Type.String()),
            title: Type.Optional(Type.String()),
            tweet_id: Type.Optional(
              Type.String({ description: 'Post ID the failure applies to.' }),
            ),
          }),
          { description: 'Per-id failures; remaining IDs are still bookmarked.' },
        ),
      ),
    }),
  ],
  { ref: 'CreateUsersBookmarkResponse' },
)

export type CreateUsersBookmarkResponse = Static<typeof CreateUsersBookmarkResponseSchema>

export const CreateWebhookReplayJobRequestSchema = Type.Object(
  {
    from_date: Type.String({
      pattern: '^[0-9]{12}$',
      description:
        'The oldest (inclusive) UTC timestamp from which events are replayed, in yyyymmddhhmm format.',
    }),
    to_date: Type.String({
      pattern: '^[0-9]{12}$',
      description:
        'The newest (inclusive) UTC timestamp up to which events are replayed, in yyyymmddhhmm format.',
    }),
    webhook_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The ID of the webhook to replay events to.',
    }),
  },
  { ref: 'CreateWebhookReplayJobRequest' },
)

export type CreateWebhookReplayJobRequest = Static<typeof CreateWebhookReplayJobRequestSchema>

export const CreateWebhookReplayJobResponseDataSchema = Type.Object(
  {
    created_at: Type.String({ description: 'The UTC timestamp when the replay job was created.' }),
    job_id: Type.String({ description: 'The unique identifier for the initiated replay job.' }),
  },
  { ref: 'CreateWebhookReplayJobResponseData' },
)

export type CreateWebhookReplayJobResponseData = Static<
  typeof CreateWebhookReplayJobResponseDataSchema
>

export const CreateWebhookReplayJobResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateWebhookReplayJobResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateWebhookReplayJobResponse' },
)

export type CreateWebhookReplayJobResponse = Static<typeof CreateWebhookReplayJobResponseSchema>

export const CreateWebhooksRequestSchema = Type.Object(
  {
    url: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The URL the webhook delivers events to.',
    }),
  },
  { ref: 'CreateWebhooksRequest' },
)

export type CreateWebhooksRequest = Static<typeof CreateWebhooksRequestSchema>

export const CreateWebhooksResponseDataSchema = Type.Object(
  {
    created_at: Type.String({ description: 'Creation time of the webhook configuration.' }),
    id: Type.String({ description: 'Unique identifier of the webhook configuration.' }),
    url: Type.String({ description: 'The URL the webhook delivers events to.' }),
    valid: Type.Boolean({ description: 'Indicates whether the webhook URL passed validation.' }),
  },
  { ref: 'CreateWebhooksResponseData' },
)

export type CreateWebhooksResponseData = Static<typeof CreateWebhooksResponseDataSchema>

export const CreateWebhooksResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateWebhooksResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateWebhooksResponse' },
)

export type CreateWebhooksResponse = Static<typeof CreateWebhooksResponseSchema>

export const CreateWebhooksStreamLinkResponseDataSchema = Type.Object(
  {
    provisioned: Type.Boolean({
      description: 'Indicates whether the stream link was provisioned.',
    }),
  },
  { ref: 'CreateWebhooksStreamLinkResponseData' },
)

export type CreateWebhooksStreamLinkResponseData = Static<
  typeof CreateWebhooksStreamLinkResponseDataSchema
>

export const CreateWebhooksStreamLinkResponseSchema = Type.Object(
  {
    data: Type.Optional(CreateWebhooksStreamLinkResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'CreateWebhooksStreamLinkResponse' },
)

export type CreateWebhooksStreamLinkResponse = Static<typeof CreateWebhooksStreamLinkResponseSchema>

export const DeleteAccountActivitySubscriptionResponseDataSchema = Type.Object(
  { subscribed: Type.Boolean({ description: 'Whether the user has an active subscription.' }) },
  { ref: 'DeleteAccountActivitySubscriptionResponseData' },
)

export type DeleteAccountActivitySubscriptionResponseData = Static<
  typeof DeleteAccountActivitySubscriptionResponseDataSchema
>

export const DeleteAccountActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteAccountActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteAccountActivitySubscriptionResponse' },
)

export type DeleteAccountActivitySubscriptionResponse = Static<
  typeof DeleteAccountActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the subscription was deleted.' }) },
  { ref: 'DeleteActivitySubscriptionResponseData' },
)

export type DeleteActivitySubscriptionResponseData = Static<
  typeof DeleteActivitySubscriptionResponseDataSchema
>

export const DeleteActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteActivitySubscriptionResponse' },
)

export type DeleteActivitySubscriptionResponse = Static<
  typeof DeleteActivitySubscriptionResponseSchema
>

export const DeleteActivitySubscriptionsByIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          deleted: Type.Optional(
            Type.Boolean({ description: 'Whether the subscription was deleted.' }),
          ),
          subscription_id: Type.Optional(
            Type.String({ description: 'Id of the deleted subscription.' }),
          ),
        }),
      ),
    ),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          message: Type.Optional(Type.String({ description: 'Human-readable failure detail.' })),
          reason: Type.Optional(Type.String({ description: 'Machine-readable failure reason.' })),
          subscription_id: Type.Optional(
            Type.String({ description: 'Id the failure applies to.' }),
          ),
        }),
        { description: 'Per-id failures; deletion continues for the remaining ids.' },
      ),
    ),
    meta: Type.Optional(
      Type.Object({
        total_subscriptions: Type.Optional(
          Type.Integer({ description: 'Subscriptions remaining after deletion.' }),
        ),
      }),
    ),
  },
  { ref: 'DeleteActivitySubscriptionsByIdsResponse' },
)

export type DeleteActivitySubscriptionsByIdsResponse = Static<
  typeof DeleteActivitySubscriptionsByIdsResponseSchema
>

export const DeleteAllConnectionsResponseDataResultsSchema = Type.Object(
  { error_message: Type.Optional(Type.String()), success: Type.Boolean(), uuid: Type.String() },
  { ref: 'DeleteAllConnectionsResponseDataResults', additionalProperties: false },
)

export type DeleteAllConnectionsResponseDataResults = Static<
  typeof DeleteAllConnectionsResponseDataResultsSchema
>

export const DeleteAllConnectionsResponseDataSchema = Type.Object(
  {
    failed_kills: Type.Integer({
      description: 'Number of connections that could not be terminated.',
    }),
    results: Type.Optional(Type.Array(DeleteAllConnectionsResponseDataResultsSchema)),
    successful_kills: Type.Integer({
      description: 'Number of connections successfully terminated.',
    }),
  },
  { ref: 'DeleteAllConnectionsResponseData' },
)

export type DeleteAllConnectionsResponseData = Static<typeof DeleteAllConnectionsResponseDataSchema>

export const DeleteAllConnectionsResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteAllConnectionsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteAllConnectionsResponse' },
)

export type DeleteAllConnectionsResponse = Static<typeof DeleteAllConnectionsResponseSchema>

export const DeleteBotResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the bot was deleted.' }) },
  { ref: 'DeleteBotResponseData' },
)

export type DeleteBotResponseData = Static<typeof DeleteBotResponseDataSchema>

export const DeleteBotResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteBotResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteBotResponse' },
)

export type DeleteBotResponse = Static<typeof DeleteBotResponseSchema>

export const DeleteBroadcastChatMessageResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the chat message was removed.' }) },
  { ref: 'DeleteBroadcastChatMessageResponseData' },
)

export type DeleteBroadcastChatMessageResponseData = Static<
  typeof DeleteBroadcastChatMessageResponseDataSchema
>

export const DeleteBroadcastChatMessageResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteBroadcastChatMessageResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteBroadcastChatMessageResponse' },
)

export type DeleteBroadcastChatMessageResponse = Static<
  typeof DeleteBroadcastChatMessageResponseSchema
>

export const DeleteBroadcastResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the broadcast was deleted.' }) },
  { ref: 'DeleteBroadcastResponseData' },
)

export type DeleteBroadcastResponseData = Static<typeof DeleteBroadcastResponseDataSchema>

export const DeleteBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteBroadcastResponse' },
)

export type DeleteBroadcastResponse = Static<typeof DeleteBroadcastResponseSchema>

export const DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        DeleteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'DeleteChatConversationActionSignaturesMessageEventSignature' },
)

export type DeleteChatConversationActionSignaturesMessageEventSignature = Static<
  typeof DeleteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: DeleteChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationActionSignatures' },
)

export type DeleteChatConversationActionSignatures = Static<
  typeof DeleteChatConversationActionSignaturesSchema
>

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        DeleteChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'DeleteChatConversationLegacyActionSignaturesMessageEventSignature' },
)

export type DeleteChatConversationLegacyActionSignaturesMessageEventSignature = Static<
  typeof DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationLegacyActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      DeleteChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationLegacyActionSignatures' },
)

export type DeleteChatConversationLegacyActionSignatures = Static<
  typeof DeleteChatConversationLegacyActionSignaturesSchema
>

export const DeleteChatConversationLegacyRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(DeleteChatConversationLegacyActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationLegacyRequest', additionalProperties: false },
)

export type DeleteChatConversationLegacyRequest = Static<
  typeof DeleteChatConversationLegacyRequestSchema
>

export const DeleteChatConversationLegacyResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the conversation was deleted.' }) },
  { ref: 'DeleteChatConversationLegacyResponseData' },
)

export type DeleteChatConversationLegacyResponseData = Static<
  typeof DeleteChatConversationLegacyResponseDataSchema
>

export const DeleteChatConversationLegacyResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteChatConversationLegacyResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteChatConversationLegacyResponse' },
)

export type DeleteChatConversationLegacyResponse = Static<
  typeof DeleteChatConversationLegacyResponseSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema =
  Type.Object(
    {
      message_signing_key_info_list: Type.Optional(
        Type.Array(
          DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          { description: 'List of signing key information for message verification.' },
        ),
      ),
      public_key_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the public key used for signing.',
      }),
      signature: Type.String({
        pattern: '^[A-Za-z0-9+/=_-]+$',
        minLength: 1,
        description: 'The signature of the message event.',
      }),
      signature_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the signature algorithm.',
      }),
      signing_public_key: Type.Optional(
        Type.String({ description: 'The public key used for signing.' }),
      ),
    },
    { ref: 'DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature' },
  )

export type DeleteChatConversationMessageTtlActionSignaturesMessageEventSignature = Static<
  typeof DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatConversationMessageTtlActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      DeleteChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationMessageTtlActionSignatures' },
)

export type DeleteChatConversationMessageTtlActionSignatures = Static<
  typeof DeleteChatConversationMessageTtlActionSignaturesSchema
>

export const DeleteChatConversationMessageTtlRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(DeleteChatConversationMessageTtlActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationMessageTtlRequest', additionalProperties: false },
)

export type DeleteChatConversationMessageTtlRequest = Static<
  typeof DeleteChatConversationMessageTtlRequestSchema
>

export const DeleteChatConversationMessageTtlResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the message lifetime was removed.' }) },
  { ref: 'DeleteChatConversationMessageTtlResponseData' },
)

export type DeleteChatConversationMessageTtlResponseData = Static<
  typeof DeleteChatConversationMessageTtlResponseDataSchema
>

export const DeleteChatConversationMessageTtlResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteChatConversationMessageTtlResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteChatConversationMessageTtlResponse' },
)

export type DeleteChatConversationMessageTtlResponse = Static<
  typeof DeleteChatConversationMessageTtlResponseSchema
>

export const DeleteChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(DeleteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'DeleteChatConversationRequest', additionalProperties: false },
)

export type DeleteChatConversationRequest = Static<typeof DeleteChatConversationRequestSchema>

export const DeleteChatConversationResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the conversation was deleted.' }) },
  { ref: 'DeleteChatConversationResponseData' },
)

export type DeleteChatConversationResponseData = Static<
  typeof DeleteChatConversationResponseDataSchema
>

export const DeleteChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteChatConversationResponse' },
)

export type DeleteChatConversationResponse = Static<typeof DeleteChatConversationResponseSchema>

export const DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DeleteChatMessagesActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        DeleteChatMessagesActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'DeleteChatMessagesActionSignaturesMessageEventSignature' },
)

export type DeleteChatMessagesActionSignaturesMessageEventSignature = Static<
  typeof DeleteChatMessagesActionSignaturesMessageEventSignatureSchema
>

export const DeleteChatMessagesActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: DeleteChatMessagesActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'DeleteChatMessagesActionSignatures' },
)

export type DeleteChatMessagesActionSignatures = Static<
  typeof DeleteChatMessagesActionSignaturesSchema
>

export const DeleteChatMessagesRequestSchema = Type.Object(
  {
    action_signatures: Type.Array(DeleteChatMessagesActionSignaturesSchema, {
      description: 'Signatures for this action, forwarded in the order they are sent.',
    }),
    delete_message_action: Type.Union(
      [Type.Literal('delete_for_all'), Type.Literal('delete_for_self')],
      {
        description:
          "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
      },
    ),
    media_hash_keys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
      }),
    ),
    sequence_ids: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Sequence IDs of the messages to delete.',
    }),
  },
  { ref: 'DeleteChatMessagesRequest' },
)

export type DeleteChatMessagesRequest = Static<typeof DeleteChatMessagesRequestSchema>

export const DeleteChatMessagesResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the messages were deleted.' }) },
  { ref: 'DeleteChatMessagesResponseData' },
)

export type DeleteChatMessagesResponseData = Static<typeof DeleteChatMessagesResponseDataSchema>

export const DeleteChatMessagesResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteChatMessagesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteChatMessagesResponse' },
)

export type DeleteChatMessagesResponse = Static<typeof DeleteChatMessagesResponseSchema>

export const DeleteCommunityNotesResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Indicates whether the Community Note was deleted.' }) },
  { ref: 'DeleteCommunityNotesResponseData' },
)

export type DeleteCommunityNotesResponseData = Static<typeof DeleteCommunityNotesResponseDataSchema>

export const DeleteCommunityNotesResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteCommunityNotesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteCommunityNotesResponse' },
)

export type DeleteCommunityNotesResponse = Static<typeof DeleteCommunityNotesResponseSchema>

export const DeleteComplianceJobsByIdResponseSchema = Type.Object(
  { data: Type.Optional(ComplianceJobSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'DeleteComplianceJobsByIdResponse' },
)

export type DeleteComplianceJobsByIdResponse = Static<typeof DeleteComplianceJobsByIdResponseSchema>

export const DeleteConnectionsByEndpointResponseDataResultsSchema = Type.Object(
  { error_message: Type.Optional(Type.String()), success: Type.Boolean(), uuid: Type.String() },
  { ref: 'DeleteConnectionsByEndpointResponseDataResults', additionalProperties: false },
)

export type DeleteConnectionsByEndpointResponseDataResults = Static<
  typeof DeleteConnectionsByEndpointResponseDataResultsSchema
>

export const DeleteConnectionsByEndpointResponseDataSchema = Type.Object(
  {
    failed_kills: Type.Integer({
      description: 'Number of connections that could not be terminated.',
    }),
    results: Type.Optional(Type.Array(DeleteConnectionsByEndpointResponseDataResultsSchema)),
    successful_kills: Type.Integer({
      description: 'Number of connections successfully terminated.',
    }),
  },
  { ref: 'DeleteConnectionsByEndpointResponseData' },
)

export type DeleteConnectionsByEndpointResponseData = Static<
  typeof DeleteConnectionsByEndpointResponseDataSchema
>

export const DeleteConnectionsByEndpointResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteConnectionsByEndpointResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteConnectionsByEndpointResponse' },
)

export type DeleteConnectionsByEndpointResponse = Static<
  typeof DeleteConnectionsByEndpointResponseSchema
>

export const DeleteConnectionsByUuidsRequestSchema = Type.Object(
  {
    uuids: Type.Array(Type.String(), {
      minItems: 1,
      maxItems: 100,
      description: 'Connection UUIDs to terminate (1-100).',
    }),
  },
  { ref: 'DeleteConnectionsByUuidsRequest', additionalProperties: false },
)

export type DeleteConnectionsByUuidsRequest = Static<typeof DeleteConnectionsByUuidsRequestSchema>

export const DeleteConnectionsByUuidsResponseDataResultsSchema = Type.Object(
  { error_message: Type.Optional(Type.String()), success: Type.Boolean(), uuid: Type.String() },
  { ref: 'DeleteConnectionsByUuidsResponseDataResults', additionalProperties: false },
)

export type DeleteConnectionsByUuidsResponseDataResults = Static<
  typeof DeleteConnectionsByUuidsResponseDataResultsSchema
>

export const DeleteConnectionsByUuidsResponseDataSchema = Type.Object(
  {
    failed_kills: Type.Integer({
      description: 'Number of connections that could not be terminated.',
    }),
    results: Type.Optional(Type.Array(DeleteConnectionsByUuidsResponseDataResultsSchema)),
    successful_kills: Type.Integer({
      description: 'Number of connections successfully terminated.',
    }),
  },
  { ref: 'DeleteConnectionsByUuidsResponseData' },
)

export type DeleteConnectionsByUuidsResponseData = Static<
  typeof DeleteConnectionsByUuidsResponseDataSchema
>

export const DeleteConnectionsByUuidsResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteConnectionsByUuidsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteConnectionsByUuidsResponse' },
)

export type DeleteConnectionsByUuidsResponse = Static<typeof DeleteConnectionsByUuidsResponseSchema>

export const DeleteDirectMessagesEventsResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the event was deleted.' }) },
  { ref: 'DeleteDirectMessagesEventsResponseData' },
)

export type DeleteDirectMessagesEventsResponseData = Static<
  typeof DeleteDirectMessagesEventsResponseDataSchema
>

export const DeleteDirectMessagesEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteDirectMessagesEventsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteDirectMessagesEventsResponse' },
)

export type DeleteDirectMessagesEventsResponse = Static<
  typeof DeleteDirectMessagesEventsResponseSchema
>

export const DeleteListsResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Indicates whether the List was deleted.' }) },
  { ref: 'DeleteListsResponseData' },
)

export type DeleteListsResponseData = Static<typeof DeleteListsResponseDataSchema>

export const DeleteListsResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteListsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteListsResponse' },
)

export type DeleteListsResponse = Static<typeof DeleteListsResponseSchema>

export const DeleteMediaSubtitlesRequestSchema = Type.Object(
  {
    id: Type.String({ description: 'The media id of the video the subtitles belong to.' }),
    language_code: Type.String({ description: 'The language code of the subtitles to delete.' }),
    media_category: Type.String({ description: 'The media category of the target media.' }),
  },
  { ref: 'DeleteMediaSubtitlesRequest' },
)

export type DeleteMediaSubtitlesRequest = Static<typeof DeleteMediaSubtitlesRequestSchema>

export const DeleteMediaSubtitlesResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Indicates whether the subtitles were deleted.' }) },
  { ref: 'DeleteMediaSubtitlesResponseData' },
)

export type DeleteMediaSubtitlesResponseData = Static<typeof DeleteMediaSubtitlesResponseDataSchema>

export const DeleteMediaSubtitlesResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteMediaSubtitlesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteMediaSubtitlesResponse' },
)

export type DeleteMediaSubtitlesResponse = Static<typeof DeleteMediaSubtitlesResponseSchema>

export const DeletePostDraftResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: "Whether the draft is gone from the user's drafts." }) },
  { ref: 'DeletePostDraftResponseData' },
)

export type DeletePostDraftResponseData = Static<typeof DeletePostDraftResponseDataSchema>

export const DeletePostDraftResponseSchema = Type.Object(
  {
    data: Type.Optional(DeletePostDraftResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeletePostDraftResponse' },
)

export type DeletePostDraftResponse = Static<typeof DeletePostDraftResponseSchema>

export const DeletePostsResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the Post was deleted.' }) },
  { ref: 'DeletePostsResponseData' },
)

export type DeletePostsResponseData = Static<typeof DeletePostsResponseDataSchema>

export const DeletePostsResponseSchema = Type.Object(
  {
    data: Type.Optional(DeletePostsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeletePostsResponse' },
)

export type DeletePostsResponse = Static<typeof DeletePostsResponseSchema>

export const DeleteScheduledBroadcastResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the scheduled broadcast was deleted.' }) },
  { ref: 'DeleteScheduledBroadcastResponseData' },
)

export type DeleteScheduledBroadcastResponseData = Static<
  typeof DeleteScheduledBroadcastResponseDataSchema
>

export const DeleteScheduledBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteScheduledBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteScheduledBroadcastResponse' },
)

export type DeleteScheduledBroadcastResponse = Static<typeof DeleteScheduledBroadcastResponseSchema>

export const DeleteSourceResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the source was deleted.' }) },
  { ref: 'DeleteSourceResponseData' },
)

export type DeleteSourceResponseData = Static<typeof DeleteSourceResponseDataSchema>

export const DeleteSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteSourceResponse' },
)

export type DeleteSourceResponse = Static<typeof DeleteSourceResponseSchema>

export const DeleteUserBroadcastResponseDataSchema = Type.Object(
  { success: Type.Boolean({ description: 'Always `true` on success.' }) },
  { ref: 'DeleteUserBroadcastResponseData' },
)

export type DeleteUserBroadcastResponseData = Static<typeof DeleteUserBroadcastResponseDataSchema>

export const DeleteUserBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteUserBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteUserBroadcastResponse' },
)

export type DeleteUserBroadcastResponse = Static<typeof DeleteUserBroadcastResponseSchema>

export const DeleteUserSourceResponseDataSchema = Type.Object(
  {},
  { ref: 'DeleteUserSourceResponseData' },
)

export type DeleteUserSourceResponseData = Static<typeof DeleteUserSourceResponseDataSchema>

export const DeleteUserSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteUserSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteUserSourceResponse' },
)

export type DeleteUserSourceResponse = Static<typeof DeleteUserSourceResponseSchema>

export const DeleteUsersBookmarkResponseDataSchema = Type.Object(
  { bookmarked: Type.Boolean({ description: 'Whether the Post is bookmarked.' }) },
  { ref: 'DeleteUsersBookmarkResponseData' },
)

export type DeleteUsersBookmarkResponseData = Static<typeof DeleteUsersBookmarkResponseDataSchema>

export const DeleteUsersBookmarkResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteUsersBookmarkResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteUsersBookmarkResponse' },
)

export type DeleteUsersBookmarkResponse = Static<typeof DeleteUsersBookmarkResponseSchema>

export const DeleteWebhooksResponseDataSchema = Type.Object(
  {
    deleted: Type.Boolean({
      description: 'Indicates whether the webhook configuration was deleted.',
    }),
  },
  { ref: 'DeleteWebhooksResponseData' },
)

export type DeleteWebhooksResponseData = Static<typeof DeleteWebhooksResponseDataSchema>

export const DeleteWebhooksResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteWebhooksResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteWebhooksResponse' },
)

export type DeleteWebhooksResponse = Static<typeof DeleteWebhooksResponseSchema>

export const DeleteWebhooksStreamLinkResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Indicates whether the stream link was deleted.' }) },
  { ref: 'DeleteWebhooksStreamLinkResponseData' },
)

export type DeleteWebhooksStreamLinkResponseData = Static<
  typeof DeleteWebhooksStreamLinkResponseDataSchema
>

export const DeleteWebhooksStreamLinkResponseSchema = Type.Object(
  {
    data: Type.Optional(DeleteWebhooksStreamLinkResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DeleteWebhooksStreamLinkResponse' },
)

export type DeleteWebhooksStreamLinkResponse = Static<typeof DeleteWebhooksStreamLinkResponseSchema>

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        DisableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'DisableChatGroupInviteActionSignaturesMessageEventSignature' },
)

export type DisableChatGroupInviteActionSignaturesMessageEventSignature = Static<
  typeof DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const DisableChatGroupInviteActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: DisableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'DisableChatGroupInviteActionSignatures' },
)

export type DisableChatGroupInviteActionSignatures = Static<
  typeof DisableChatGroupInviteActionSignaturesSchema
>

export const DisableChatGroupInviteRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(DisableChatGroupInviteActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'DisableChatGroupInviteRequest', additionalProperties: false },
)

export type DisableChatGroupInviteRequest = Static<typeof DisableChatGroupInviteRequestSchema>

export const DisableChatGroupInviteResponseDataSchema = Type.Object(
  { disabled: Type.Boolean({ description: 'Whether the invite link was turned off.' }) },
  { ref: 'DisableChatGroupInviteResponseData' },
)

export type DisableChatGroupInviteResponseData = Static<
  typeof DisableChatGroupInviteResponseDataSchema
>

export const DisableChatGroupInviteResponseSchema = Type.Object(
  {
    data: Type.Optional(DisableChatGroupInviteResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'DisableChatGroupInviteResponse' },
)

export type DisableChatGroupInviteResponse = Static<typeof DisableChatGroupInviteResponseSchema>

export const DmEventAttachmentsSchema = Type.Object(
  {
    card_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'IDs of cards attached to this Direct Message.' }),
        Type.Null(),
      ]),
    ),
    media_keys: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Media keys of media (including audio) attached to this Direct Message.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DmEventAttachments',
    description: 'Media and card attachments present in this Direct Message event.',
  },
)

export type DmEventAttachments = Static<typeof DmEventAttachmentsSchema>

export const DmEventEntitiesSchema = Type.Object(
  {
    cashtags: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer({ description: 'End index in the text (exclusive).' }),
              start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
              tag: Type.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    hashtags: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer({ description: 'End index in the text (exclusive).' }),
              start: Type.Integer({ description: 'Start index in the text (inclusive).' }),
              tag: Type.String(),
            },
            { description: 'A hashtag or cashtag entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    mentions: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              end: Type.Integer(),
              id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              start: Type.Integer(),
              username: Type.String(),
            },
            { description: 'A user mention entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
    urls: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              display_url: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The URL as displayed in the Direct Message text.' }),
                  Type.Null(),
                ]),
              ),
              end: Type.Integer(),
              expanded_url: Type.Optional(
                Type.Union([Type.String({ description: 'The fully resolved URL.' }), Type.Null()]),
              ),
              start: Type.Integer(),
              url: Type.String({ description: 'The t.co shortened URL.' }),
            },
            { description: 'A URL entity.' },
          ),
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DmEventEntities',
    description:
      'A list of metadata entities (hashtags, cashtags, mentions, URLs) found in the Direct Message text.',
  },
)

export type DmEventEntities = Static<typeof DmEventEntitiesSchema>

export const DmEventReferencedPostsSchema = Type.Array(
  Type.Object(
    { id: Type.String({ description: 'Unique identifier of the referenced Post.' }) },
    { description: 'A reference from this event to a Post.' },
  ),
  { ref: 'DmEventReferencedPosts' },
)

export type DmEventReferencedPosts = Static<typeof DmEventReferencedPostsSchema>

export const DmEventSchema = Type.Object(
  {
    attachments: Type.Optional(DmEventAttachmentsSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    dm_conversation_id: Type.Optional(Type.String()),
    entities: Type.Optional(DmEventEntitiesSchema),
    event_type: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    participant_ids: Type.Optional(Type.Array(Type.String())),
    referenced_posts: Type.Optional(DmEventReferencedPostsSchema),
    sender_id: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'DmEvent' },
)

export type DmEvent = Static<typeof DmEventSchema>

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        EnableChatGroupInviteActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'EnableChatGroupInviteActionSignaturesMessageEventSignature' },
)

export type EnableChatGroupInviteActionSignaturesMessageEventSignature = Static<
  typeof EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema
>

export const EnableChatGroupInviteActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: EnableChatGroupInviteActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'EnableChatGroupInviteActionSignatures' },
)

export type EnableChatGroupInviteActionSignatures = Static<
  typeof EnableChatGroupInviteActionSignaturesSchema
>

export const EnableChatGroupInviteRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(EnableChatGroupInviteActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    affiliate_user_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'ID of the affiliate account to associate with the link.',
      }),
    ),
    decrypted_avatar_url: Type.Optional(
      Type.String({
        pattern: '^https://',
        maxLength: 2048,
        description: 'Group avatar URL (https) to show on the invite preview.',
      }),
    ),
    decrypted_title: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Group name to show on the invite preview.' }),
    ),
    invite_url: Type.Optional(
      Type.String({
        pattern: '^https://x\\.com/i/chat/group_join/g[0-9]{1,19}/[A-Za-z0-9_-]{10}$',
        description:
          "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
      }),
    ),
    validity_duration_msec: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
      }),
    ),
    validity_expiry_timestamp_msec: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
      }),
    ),
    welcome_message: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Message shown to people who open the link.' }),
    ),
  },
  { ref: 'EnableChatGroupInviteRequest', additionalProperties: false },
)

export type EnableChatGroupInviteRequest = Static<typeof EnableChatGroupInviteRequestSchema>

export const EnableChatGroupInviteResponseDataSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'ID of the group conversation the link joins.' }),
    ),
    expires_at: Type.Optional(
      Type.String({
        description: 'When the link expires (ISO 8601). Absent when the link does not expire.',
      }),
    ),
    group_avatar_url: Type.Optional(
      Type.String({
        description:
          'Group avatar URL shown on the invite preview, stored unencrypted. Absent when the backend flags the avatar as NSFW.',
      }),
    ),
    group_name: Type.Optional(
      Type.String({ description: 'Group name shown on the invite preview, stored unencrypted.' }),
    ),
    invite_url: Type.Optional(Type.String({ description: 'Shareable invite link.' })),
    token: Type.Optional(
      Type.String({
        description: 'Invite token. Together with the conversation ID it identifies the link.',
      }),
    ),
    welcome_message: Type.Optional(
      Type.String({ description: 'Message shown to people who open the link.' }),
    ),
  },
  { ref: 'EnableChatGroupInviteResponseData' },
)

export type EnableChatGroupInviteResponseData = Static<
  typeof EnableChatGroupInviteResponseDataSchema
>

export const EnableChatGroupInviteResponseSchema = Type.Object(
  {
    data: Type.Optional(EnableChatGroupInviteResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'EnableChatGroupInviteResponse' },
)

export type EnableChatGroupInviteResponse = Static<typeof EnableChatGroupInviteResponseSchema>

export const EnsureAccountRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.String({
        pattern: '^[\\x00-\\uFFFF]*$',
        maxLength: 64,
        description:
          'Optional provisioning-credit metadata (an opaque string, e.g. a subscription tier) to claim for the account, attributed to the calling app. Omit to just ensure the account.',
      }),
    ),
  },
  { ref: 'EnsureAccountRequest' },
)

export type EnsureAccountRequest = Static<typeof EnsureAccountRequestSchema>

export const EnsureAccountResponseDataSchema = Type.Object(
  {
    account_id: Type.String({ description: 'Unique identifier of the developer account.' }),
    created: Type.Boolean({ description: 'Whether this request created the account.' }),
  },
  { ref: 'EnsureAccountResponseData' },
)

export type EnsureAccountResponseData = Static<typeof EnsureAccountResponseDataSchema>

export const EnsureAccountResponseSchema = Type.Object(
  {
    data: Type.Optional(EnsureAccountResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'EnsureAccountResponse' },
)

export type EnsureAccountResponse = Static<typeof EnsureAccountResponseSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Integer(), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const EvaluateCommunityNotesRequestSchema = Type.Object(
  {
    note_text: Type.String({ description: 'Text of the community note to evaluate.' }),
    post_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the Post the note evaluates.',
    }),
  },
  { ref: 'EvaluateCommunityNotesRequest', additionalProperties: false },
)

export type EvaluateCommunityNotesRequest = Static<typeof EvaluateCommunityNotesRequestSchema>

export const EvaluateCommunityNotesResponseDataSchema = Type.Object(
  {
    claim_opinion_score: Type.Optional(
      Type.Number({ description: 'The evaluated claim-opinion score for the note.' }),
    ),
  },
  { ref: 'EvaluateCommunityNotesResponseData' },
)

export type EvaluateCommunityNotesResponseData = Static<
  typeof EvaluateCommunityNotesResponseDataSchema
>

export const EvaluateCommunityNotesResponseSchema = Type.Object(
  {
    data: Type.Optional(EvaluateCommunityNotesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'EvaluateCommunityNotesResponse' },
)

export type EvaluateCommunityNotesResponse = Static<typeof EvaluateCommunityNotesResponseSchema>

export const FinalizeMediaUploadResponseDataImageSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer({ description: 'Height in pixels.' })),
    image_type: Type.Optional(Type.String({ description: 'MIME type of the uploaded image.' })),
    w: Type.Optional(Type.Integer({ description: 'Width in pixels.' })),
  },
  { ref: 'FinalizeMediaUploadResponseDataImage', additionalProperties: false },
)

export type FinalizeMediaUploadResponseDataImage = Static<
  typeof FinalizeMediaUploadResponseDataImageSchema
>

export const FinalizeMediaUploadResponseDataProcessingInfoSchema = Type.Object(
  {
    check_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds to wait before polling status again.' }),
    ),
    progress_percent: Type.Optional(
      Type.Integer({ description: 'Processing completion percentage.' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { ref: 'FinalizeMediaUploadResponseDataProcessingInfo', additionalProperties: false },
)

export type FinalizeMediaUploadResponseDataProcessingInfo = Static<
  typeof FinalizeMediaUploadResponseDataProcessingInfoSchema
>

export const FinalizeMediaUploadResponseDataVideoSchema = Type.Object(
  { video_type: Type.Optional(Type.String({ description: 'MIME type of the processed video.' })) },
  { ref: 'FinalizeMediaUploadResponseDataVideo', additionalProperties: false },
)

export type FinalizeMediaUploadResponseDataVideo = Static<
  typeof FinalizeMediaUploadResponseDataVideoSchema
>

export const FinalizeMediaUploadResponseDataSchema = Type.Object(
  {
    expires_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds until the upload session expires.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the media.' }),
    image: Type.Optional(FinalizeMediaUploadResponseDataImageSchema),
    media_key: Type.Optional(Type.String({ description: 'The media key for the uploaded media.' })),
    processing_info: Type.Optional(FinalizeMediaUploadResponseDataProcessingInfoSchema),
    size: Type.Optional(Type.Integer({ description: 'Total size of the media in bytes.' })),
    video: Type.Optional(FinalizeMediaUploadResponseDataVideoSchema),
  },
  { ref: 'FinalizeMediaUploadResponseData' },
)

export type FinalizeMediaUploadResponseData = Static<typeof FinalizeMediaUploadResponseDataSchema>

export const FinalizeMediaUploadResponseSchema = Type.Object(
  {
    data: Type.Optional(FinalizeMediaUploadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'FinalizeMediaUploadResponse' },
)

export type FinalizeMediaUploadResponse = Static<typeof FinalizeMediaUploadResponseSchema>

export const FollowListRequestSchema = Type.Object(
  { list_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'FollowListRequest', additionalProperties: false },
)

export type FollowListRequest = Static<typeof FollowListRequestSchema>

export const FollowListResponseDataSchema = Type.Object(
  { following: Type.Boolean({ description: 'Whether the user is following the List.' }) },
  { ref: 'FollowListResponseData' },
)

export type FollowListResponseData = Static<typeof FollowListResponseDataSchema>

export const FollowListResponseSchema = Type.Object(
  {
    data: Type.Optional(FollowListResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'FollowListResponse' },
)

export type FollowListResponse = Static<typeof FollowListResponseSchema>

export const FollowUserRequestSchema = Type.Object(
  { target_user_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'FollowUserRequest', additionalProperties: false },
)

export type FollowUserRequest = Static<typeof FollowUserRequestSchema>

export const FollowUserResponseDataSchema = Type.Object(
  {
    following: Type.Boolean({
      description: 'Whether the source User is following the target User.',
    }),
    pending_follow: Type.Boolean({
      description: "Whether the follow request is pending the target User's approval.",
    }),
  },
  { ref: 'FollowUserResponseData' },
)

export type FollowUserResponseData = Static<typeof FollowUserResponseDataSchema>

export const FollowUserResponseSchema = Type.Object(
  {
    data: Type.Optional(FollowUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'FollowUserResponse' },
)

export type FollowUserResponse = Static<typeof FollowUserResponseSchema>

export const GetAccountActivitySubscriptionCountResponseDataSchema = Type.Object(
  {
    account_name: Type.Optional(Type.String({ description: 'Name of the subscribing account.' })),
    provisioned_count: Type.Optional(
      Type.String({ description: 'Number of subscriptions provisioned for the app.' }),
    ),
    subscriptions_count_all: Type.Optional(
      Type.String({ description: 'Number of active subscriptions across all event types.' }),
    ),
    subscriptions_count_direct_messages: Type.Optional(
      Type.String({ description: 'Number of active Direct Message subscriptions.' }),
    ),
  },
  { ref: 'GetAccountActivitySubscriptionCountResponseData' },
)

export type GetAccountActivitySubscriptionCountResponseData = Static<
  typeof GetAccountActivitySubscriptionCountResponseDataSchema
>

export const GetAccountActivitySubscriptionCountResponseSchema = Type.Object(
  {
    data: Type.Optional(GetAccountActivitySubscriptionCountResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetAccountActivitySubscriptionCountResponse' },
)

export type GetAccountActivitySubscriptionCountResponse = Static<
  typeof GetAccountActivitySubscriptionCountResponseSchema
>

export const GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema = Type.Object(
  { user_id: Type.Optional(Type.String({ description: 'Subscribed user.' })) },
  { ref: 'GetAccountActivitySubscriptionsResponseDataSubscriptions', additionalProperties: false },
)

export type GetAccountActivitySubscriptionsResponseDataSubscriptions = Static<
  typeof GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema
>

export const GetAccountActivitySubscriptionsResponseDataSchema = Type.Object(
  {
    application_id: Type.Optional(Type.String({ description: 'App the subscriptions belong to.' })),
    subscriptions: Type.Optional(
      Type.Array(GetAccountActivitySubscriptionsResponseDataSubscriptionsSchema),
    ),
    webhook_id: Type.Optional(
      Type.String({ description: 'Webhook receiving the subscription events.' }),
    ),
    webhook_url: Type.Optional(Type.String({ description: 'URL the webhook delivers events to.' })),
  },
  { ref: 'GetAccountActivitySubscriptionsResponseData' },
)

export type GetAccountActivitySubscriptionsResponseData = Static<
  typeof GetAccountActivitySubscriptionsResponseDataSchema
>

export const GetAccountActivitySubscriptionsResponseSchema = Type.Object(
  {
    data: Type.Optional(GetAccountActivitySubscriptionsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetAccountActivitySubscriptionsResponse' },
)

export type GetAccountActivitySubscriptionsResponse = Static<
  typeof GetAccountActivitySubscriptionsResponseSchema
>

export const GetActivitySubscriptionsResponseDataFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Type.Optional(Type.String({ description: 'Optional keyword filter.' })),
    qualifiers: Type.Optional(
      Type.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: Type.Optional(Type.String({ description: 'User the subscription is scoped to.' })),
  },
  { ref: 'GetActivitySubscriptionsResponseDataFilter', additionalProperties: false },
)

export type GetActivitySubscriptionsResponseDataFilter = Static<
  typeof GetActivitySubscriptionsResponseDataFilterSchema
>

export const GetActivitySubscriptionsResponseDataSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Subscription creation time.' })),
    event_type: Type.Optional(Type.String({ description: 'Activity event type in dot notation.' })),
    expires_at: Type.Optional(Type.String({ description: 'Subscription expiration time.' })),
    filter: Type.Optional(GetActivitySubscriptionsResponseDataFilterSchema),
    subscription_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined tag.' })),
    updated_at: Type.Optional(Type.String({ description: 'Subscription last-update time.' })),
    webhook_id: Type.Optional(
      Type.String({ description: 'Webhook receiving the subscription events.' }),
    ),
  },
  { ref: 'GetActivitySubscriptionsResponseData' },
)

export type GetActivitySubscriptionsResponseData = Static<
  typeof GetActivitySubscriptionsResponseDataSchema
>

export const GetActivitySubscriptionsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetActivitySubscriptionsResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetActivitySubscriptionsResponse' },
)

export type GetActivitySubscriptionsResponse = Static<typeof GetActivitySubscriptionsResponseSchema>

export const GetAmplifyProgramPostsResponseDataSchema = Type.Object(
  {
    added_at: Type.String({
      description: 'When the post was published into the program (ISO 8601).',
    }),
    post_id: Type.String({ description: 'Identifier of the post.' }),
    promotion_ends_at: Type.Optional(
      Type.String({ description: 'When promotion of the post ends (ISO 8601), when one was set.' }),
    ),
  },
  { ref: 'GetAmplifyProgramPostsResponseData' },
)

export type GetAmplifyProgramPostsResponseData = Static<
  typeof GetAmplifyProgramPostsResponseDataSchema
>

export const GetAmplifyProgramPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetAmplifyProgramPostsResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetAmplifyProgramPostsResponse' },
)

export type GetAmplifyProgramPostsResponse = Static<typeof GetAmplifyProgramPostsResponseSchema>

export const GetAmplifyProgramResponseDataSchema = Type.Object(
  {
    advertiser_ids: Type.Array(Type.String(), {
      description: 'Advertiser account ids sponsoring the program.',
    }),
    id: Type.String({ description: 'Identifier of the program.' }),
    name: Type.String({ description: 'Display name of the program.' }),
    publisher_ids: Type.Array(Type.String(), {
      description: 'User ids of the publishers enrolled in the program.',
    }),
    state: Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('deleted')], {
      description: 'Lifecycle state of the program. Only `active` programs accept posts.',
    }),
  },
  { ref: 'GetAmplifyProgramResponseData' },
)

export type GetAmplifyProgramResponseData = Static<typeof GetAmplifyProgramResponseDataSchema>

export const GetAmplifyProgramResponseSchema = Type.Object(
  {
    data: Type.Optional(GetAmplifyProgramResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetAmplifyProgramResponse' },
)

export type GetAmplifyProgramResponse = Static<typeof GetAmplifyProgramResponseSchema>

export const GetAmplifyProgramsResponseDataSchema = Type.Object(
  {
    advertiser_ids: Type.Array(Type.String(), {
      description: 'Advertiser account ids sponsoring the program.',
    }),
    id: Type.String({ description: 'Identifier of the program.' }),
    name: Type.String({ description: 'Display name of the program.' }),
    publisher_ids: Type.Array(Type.String(), {
      description: 'User ids of the publishers enrolled in the program.',
    }),
    state: Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('deleted')], {
      description: 'Lifecycle state of the program. Only `active` programs accept posts.',
    }),
  },
  { ref: 'GetAmplifyProgramsResponseData' },
)

export type GetAmplifyProgramsResponseData = Static<typeof GetAmplifyProgramsResponseDataSchema>

export const GetAmplifyProgramsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetAmplifyProgramsResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetAmplifyProgramsResponse' },
)

export type GetAmplifyProgramsResponse = Static<typeof GetAmplifyProgramsResponseSchema>

export const GetBotsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        max_bots: Type.Optional(Type.Integer()),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetBotsResponse' },
)

export type GetBotsResponse = Static<typeof GetBotsResponseSchema>

export const GetBroadcastChatResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BroadcastChatMessageSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetBroadcastChatResponse' },
)

export type GetBroadcastChatResponse = Static<typeof GetBroadcastChatResponseSchema>

export const GetBroadcastResponseSchema = Type.Object(
  { data: Type.Optional(BroadcastSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetBroadcastResponse' },
)

export type GetBroadcastResponse = Static<typeof GetBroadcastResponseSchema>

export const GetCallResponseSchema = Type.Object(
  {
    data: Type.Optional(CallSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetCallResponse' },
)

export type GetCallResponse = Static<typeof GetCallResponseSchema>

export const GetChatConversationEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ChatMessageEventSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        conversation_key_events: Type.Optional(Type.Array(Type.String())),
        has_more: Type.Optional(Type.Boolean()),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetChatConversationEventsResponse' },
)

export type GetChatConversationEventsResponse = Static<
  typeof GetChatConversationEventsResponseSchema
>

export const GetChatConversationPinnedMessagesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ChatPinnedMessageSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetChatConversationPinnedMessagesResponse' },
)

export type GetChatConversationPinnedMessagesResponse = Static<
  typeof GetChatConversationPinnedMessagesResponseSchema
>

export const GetChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(ChatConversationSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetChatConversationResponse' },
)

export type GetChatConversationResponse = Static<typeof GetChatConversationResponseSchema>

export const GetChatConversationsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ChatConversationSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        has_message_requests: Type.Optional(Type.Boolean()),
        has_more: Type.Optional(Type.Boolean()),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetChatConversationsResponse' },
)

export type GetChatConversationsResponse = Static<typeof GetChatConversationsResponseSchema>

export const GetChatGroupAdminRequestsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
        total_count: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'GetChatGroupAdminRequestsResponse' },
)

export type GetChatGroupAdminRequestsResponse = Static<
  typeof GetChatGroupAdminRequestsResponseSchema
>

export const GetChatGroupInviteResponseSchema = Type.Object(
  { data: Type.Optional(ChatGroupInviteSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetChatGroupInviteResponse' },
)

export type GetChatGroupInviteResponse = Static<typeof GetChatGroupInviteResponseSchema>

export const GetChatMessageRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(ChatMessageRequestDetailSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetChatMessageRequestResponse' },
)

export type GetChatMessageRequestResponse = Static<typeof GetChatMessageRequestResponseSchema>

export const GetChatMessageRequestsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ChatMessageRequestSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
        total_count: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'GetChatMessageRequestsResponse' },
)

export type GetChatMessageRequestsResponse = Static<typeof GetChatMessageRequestsResponseSchema>

export const GetChatModeratorsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetChatModeratorsResponse' },
)

export type GetChatModeratorsResponse = Static<typeof GetChatModeratorsResponseSchema>

export const GetChatMutedUsersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BroadcastChatMuteSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetChatMutedUsersResponse' },
)

export type GetChatMutedUsersResponse = Static<typeof GetChatMutedUsersResponseSchema>

export const GetChatSettingsResponseSchema = Type.Object(
  { data: Type.Optional(ChatSettingsSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetChatSettingsResponse' },
)

export type GetChatSettingsResponse = Static<typeof GetChatSettingsResponseSchema>

export const GetCommunitiesByIdResponseSchema = Type.Object(
  { data: Type.Optional(CommunitySchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetCommunitiesByIdResponse' },
)

export type GetCommunitiesByIdResponse = Static<typeof GetCommunitiesByIdResponseSchema>

export const GetComplianceJobsByIdResponseSchema = Type.Object(
  { data: Type.Optional(ComplianceJobSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetComplianceJobsByIdResponse' },
)

export type GetComplianceJobsByIdResponse = Static<typeof GetComplianceJobsByIdResponseSchema>

export const GetComplianceJobsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ComplianceJobSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetComplianceJobsResponse' },
)

export type GetComplianceJobsResponse = Static<typeof GetComplianceJobsResponseSchema>

export const GetConnectionHistoryResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ConnectionSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetConnectionHistoryResponse' },
)

export type GetConnectionHistoryResponse = Static<typeof GetConnectionHistoryResponseSchema>

export const GetDeveloperAccountResponseDataSchema = Type.Object(
  {
    account_id: Type.String({ description: 'Unique identifier of the developer account.' }),
    created_at: Type.String({ description: 'Creation time of the account (ISO 8601).' }),
    name: Type.String({ description: 'Display name of the developer account.' }),
  },
  { ref: 'GetDeveloperAccountResponseData' },
)

export type GetDeveloperAccountResponseData = Static<typeof GetDeveloperAccountResponseDataSchema>

export const GetDeveloperAccountResponseSchema = Type.Object(
  {
    data: Type.Optional(GetDeveloperAccountResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetDeveloperAccountResponse' },
)

export type GetDeveloperAccountResponse = Static<typeof GetDeveloperAccountResponseSchema>

export const GetDirectMessagesEventsByConversationIdResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetDirectMessagesEventsByConversationIdResponse' },
)

export type GetDirectMessagesEventsByConversationIdResponse = Static<
  typeof GetDirectMessagesEventsByConversationIdResponseSchema
>

export const GetDirectMessagesEventsByIdResponseSchema = Type.Object(
  {
    data: Type.Optional(DmEventSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetDirectMessagesEventsByIdResponse' },
)

export type GetDirectMessagesEventsByIdResponse = Static<
  typeof GetDirectMessagesEventsByIdResponseSchema
>

export const GetDirectMessagesEventsByParticipantIdResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetDirectMessagesEventsByParticipantIdResponse' },
)

export type GetDirectMessagesEventsByParticipantIdResponse = Static<
  typeof GetDirectMessagesEventsByParticipantIdResponseSchema
>

export const GetDirectMessagesEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetDirectMessagesEventsResponse' },
)

export type GetDirectMessagesEventsResponse = Static<typeof GetDirectMessagesEventsResponseSchema>

export const ListFollowerCountSchema = Type.Integer({
  ref: 'ListFollowerCount',
  description: 'The number of users who follow this List.',
})

export type ListFollowerCount = Static<typeof ListFollowerCountSchema>

export const ListMemberCountSchema = Type.Integer({
  ref: 'ListMemberCount',
  description: 'The number of members in this List.',
})

export type ListMemberCount = Static<typeof ListMemberCountSchema>

export const ListSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    follower_count: Type.Optional(ListFollowerCountSchema),
    id: Type.Optional(Type.String()),
    member_count: Type.Optional(ListMemberCountSchema),
    name: Type.Optional(Type.String()),
    owner_id: Type.Optional(Type.String()),
    private: Type.Optional(Type.Boolean()),
  },
  { ref: 'List' },
)

export type List = Static<typeof ListSchema>

export const GetListsByIdResponseSchema = Type.Object(
  {
    data: Type.Optional(ListSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetListsByIdResponse' },
)

export type GetListsByIdResponse = Static<typeof GetListsByIdResponseSchema>

export const GetListsFollowersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetListsFollowersResponse' },
)

export type GetListsFollowersResponse = Static<typeof GetListsFollowersResponseSchema>

export const GetListsMembersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetListsMembersResponse' },
)

export type GetListsMembersResponse = Static<typeof GetListsMembersResponseSchema>

export const GetListsPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetListsPostsResponse' },
)

export type GetListsPostsResponse = Static<typeof GetListsPostsResponseSchema>

export const MediaAnalyticsTimestampedMetricsSchema = Type.Array(
  Type.Object({
    metrics: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cta_url_clicks: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            cta_watch_clicks: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            play_from_tap: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            playback25: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            playback50: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            playback75: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            playback_complete: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            playback_start: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            video_views: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
            watch_time_ms: Type.Optional(
              Type.Union([
                Type.Union([Type.Integer(), Type.String()], {
                  description:
                    'A video metric counter: an integer when the backend value parses as a number, otherwise the original string.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Video metric counts for this bucket. Counters are integers when the backend value parses as a number, otherwise the original string is preserved.',
          },
        ),
        Type.Null(),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({ description: 'Start of the metrics bucket, as an ISO 8601 date-time.' }),
        Type.Null(),
      ]),
    ),
  }),
  {
    ref: 'MediaAnalyticsTimestampedMetrics',
    description: 'Time-bucketed video metrics for the media, one entry per granularity bucket.',
  },
)

export type MediaAnalyticsTimestampedMetrics = Static<typeof MediaAnalyticsTimestampedMetricsSchema>

export const MediaAnalyticsSchema = Type.Object(
  {
    cta_url_clicks: Type.Optional(Type.Integer()),
    cta_watch_clicks: Type.Optional(Type.Integer()),
    media_key: Type.Optional(Type.String()),
    play_from_tap: Type.Optional(Type.Integer()),
    playback25: Type.Optional(Type.Integer()),
    playback50: Type.Optional(Type.Integer()),
    playback75: Type.Optional(Type.Integer()),
    playback_complete: Type.Optional(Type.Integer()),
    playback_start: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
    timestamped_metrics: Type.Optional(MediaAnalyticsTimestampedMetricsSchema),
    video_views: Type.Optional(Type.Integer()),
    watch_time_ms: Type.Optional(Type.Integer()),
  },
  { ref: 'MediaAnalytics' },
)

export type MediaAnalytics = Static<typeof MediaAnalyticsSchema>

export const GetMediaAnalyticsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MediaAnalyticsSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetMediaAnalyticsResponse' },
)

export type GetMediaAnalyticsResponse = Static<typeof GetMediaAnalyticsResponseSchema>

export const GetMediaByMediaKeyResponseSchema = Type.Object(
  { data: Type.Optional(MediaSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetMediaByMediaKeyResponse' },
)

export type GetMediaByMediaKeyResponse = Static<typeof GetMediaByMediaKeyResponseSchema>

export const GetMediaByMediaKeysResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MediaSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetMediaByMediaKeysResponse' },
)

export type GetMediaByMediaKeysResponse = Static<typeof GetMediaByMediaKeysResponseSchema>

export const GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema = Type.Object(
  {
    description: Type.String({
      description: 'Human readable name, localized to `lang` when a translation exists.',
    }),
    id: Type.Integer({
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
  },
  { ref: 'GetMediaLibraryCategoriesResponseDataAdvertiserCategories', additionalProperties: false },
)

export type GetMediaLibraryCategoriesResponseDataAdvertiserCategories = Static<
  typeof GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema = Type.Object(
  {
    description: Type.String({
      description: 'Human readable name, localized to `lang` when a translation exists.',
    }),
    id: Type.Integer({
      description:
        'Identifier used in `monetization.video_category_ids` / `monetization.blocked_advertiser_category_ids`.',
    }),
  },
  { ref: 'GetMediaLibraryCategoriesResponseDataVideoCategories', additionalProperties: false },
)

export type GetMediaLibraryCategoriesResponseDataVideoCategories = Static<
  typeof GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema
>

export const GetMediaLibraryCategoriesResponseDataSchema = Type.Object(
  {
    advertiser_categories: Type.Array(
      GetMediaLibraryCategoriesResponseDataAdvertiserCategoriesSchema,
      { description: 'Advertiser categories that can be blocked.' },
    ),
    video_categories: Type.Array(GetMediaLibraryCategoriesResponseDataVideoCategoriesSchema, {
      description: 'Video categories a library item can be assigned.',
    }),
  },
  { ref: 'GetMediaLibraryCategoriesResponseData' },
)

export type GetMediaLibraryCategoriesResponseData = Static<
  typeof GetMediaLibraryCategoriesResponseDataSchema
>

export const GetMediaLibraryCategoriesResponseSchema = Type.Object(
  {
    data: Type.Optional(GetMediaLibraryCategoriesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetMediaLibraryCategoriesResponse' },
)

export type GetMediaLibraryCategoriesResponse = Static<
  typeof GetMediaLibraryCategoriesResponseSchema
>

export const GetMediaUploadStatusResponseDataImageSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer({ description: 'Height in pixels.' })),
    image_type: Type.Optional(Type.String({ description: 'MIME type of the uploaded image.' })),
    w: Type.Optional(Type.Integer({ description: 'Width in pixels.' })),
  },
  { ref: 'GetMediaUploadStatusResponseDataImage', additionalProperties: false },
)

export type GetMediaUploadStatusResponseDataImage = Static<
  typeof GetMediaUploadStatusResponseDataImageSchema
>

export const GetMediaUploadStatusResponseDataProcessingInfoSchema = Type.Object(
  {
    check_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds to wait before polling status again.' }),
    ),
    progress_percent: Type.Optional(
      Type.Integer({ description: 'Processing completion percentage.' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { ref: 'GetMediaUploadStatusResponseDataProcessingInfo', additionalProperties: false },
)

export type GetMediaUploadStatusResponseDataProcessingInfo = Static<
  typeof GetMediaUploadStatusResponseDataProcessingInfoSchema
>

export const GetMediaUploadStatusResponseDataVideoSchema = Type.Object(
  { video_type: Type.Optional(Type.String({ description: 'MIME type of the processed video.' })) },
  { ref: 'GetMediaUploadStatusResponseDataVideo', additionalProperties: false },
)

export type GetMediaUploadStatusResponseDataVideo = Static<
  typeof GetMediaUploadStatusResponseDataVideoSchema
>

export const GetMediaUploadStatusResponseDataSchema = Type.Object(
  {
    expires_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds until the upload session expires.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the media.' }),
    image: Type.Optional(GetMediaUploadStatusResponseDataImageSchema),
    media_key: Type.Optional(Type.String({ description: 'The media key for the uploaded media.' })),
    processing_info: Type.Optional(GetMediaUploadStatusResponseDataProcessingInfoSchema),
    size: Type.Optional(Type.Integer({ description: 'Total size of the media in bytes.' })),
    video: Type.Optional(GetMediaUploadStatusResponseDataVideoSchema),
  },
  { ref: 'GetMediaUploadStatusResponseData' },
)

export type GetMediaUploadStatusResponseData = Static<typeof GetMediaUploadStatusResponseDataSchema>

export const GetMediaUploadStatusResponseSchema = Type.Object(
  {
    data: Type.Optional(GetMediaUploadStatusResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetMediaUploadStatusResponse' },
)

export type GetMediaUploadStatusResponse = Static<typeof GetMediaUploadStatusResponseSchema>

export const NewsClusterPostsResultsSchema = Type.Array(
  Type.Object(
    { post_id: Type.String({ description: 'Unique identifier of the Post.' }) },
    { description: "A Post belonging to this news story's cluster." },
  ),
  { ref: 'NewsClusterPostsResults' },
)

export type NewsClusterPostsResults = Static<typeof NewsClusterPostsResultsSchema>

export const NewsSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    cluster_posts_results: Type.Optional(NewsClusterPostsResultsSchema),
    contexts: Type.Optional(Type.Object({})),
    disclaimer: Type.Optional(Type.String()),
    hook: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'News' },
)

export type News = Static<typeof NewsSchema>

export const GetNewsResponseSchema = Type.Object(
  { data: Type.Optional(NewsSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetNewsResponse' },
)

export type GetNewsResponse = Static<typeof GetNewsResponseSchema>

export const GetPostDraftsResponseDataMediaSchema = Type.Object(
  {
    media_ids: Type.Array(Type.String(), {
      description: 'Media IDs attached to the Post, in order.',
    }),
    tagged_user_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'IDs of the users tagged in any of the media.' }),
    ),
  },
  { ref: 'GetPostDraftsResponseDataMedia', additionalProperties: false },
)

export type GetPostDraftsResponseDataMedia = Static<typeof GetPostDraftsResponseDataMediaSchema>

export const GetPostDraftsResponseDataReplySchema = Type.Object(
  {
    exclude_reply_user_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'IDs of the users the reply does not mention.' }),
    ),
    in_reply_to_tweet_id: Type.String({ description: 'The ID of the Post the draft replies to.' }),
  },
  { ref: 'GetPostDraftsResponseDataReply', additionalProperties: false },
)

export type GetPostDraftsResponseDataReply = Static<typeof GetPostDraftsResponseDataReplySchema>

export const GetPostDraftsResponseDataThreadMediaSchema = Type.Object(
  {
    media_ids: Type.Array(Type.String(), {
      description: 'Media IDs attached to the Post, in order.',
    }),
    tagged_user_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'IDs of the users tagged in any of the media.' }),
    ),
  },
  { ref: 'GetPostDraftsResponseDataThreadMedia', additionalProperties: false },
)

export type GetPostDraftsResponseDataThreadMedia = Static<
  typeof GetPostDraftsResponseDataThreadMediaSchema
>

export const GetPostDraftsResponseDataThreadSchema = Type.Object(
  {
    media: Type.Optional(GetPostDraftsResponseDataThreadMediaSchema),
    quote_tweet_id: Type.Optional(
      Type.String({ description: 'The ID of the Post this Post quotes.' }),
    ),
    text: Type.String({ description: 'The text of the Post. Empty when it only has media.' }),
  },
  { ref: 'GetPostDraftsResponseDataThread', additionalProperties: false },
)

export type GetPostDraftsResponseDataThread = Static<typeof GetPostDraftsResponseDataThreadSchema>

export const GetPostDraftsResponseDataSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'When the draft was saved (RFC 3339).' })),
    id: Type.String({ pattern: '^[0-9]{1,19}$', description: 'Unique identifier of the draft.' }),
    made_with_ai: Type.Optional(
      Type.Boolean({ description: 'Whether the draft discloses AI-generated media.' }),
    ),
    media: Type.Optional(GetPostDraftsResponseDataMediaSchema),
    paid_partnership: Type.Optional(
      Type.Boolean({ description: 'Whether the draft discloses a paid partnership.' }),
    ),
    quote_tweet_id: Type.Optional(
      Type.String({ description: 'The ID of the Post this Post quotes.' }),
    ),
    reply: Type.Optional(GetPostDraftsResponseDataReplySchema),
    text: Type.String({
      description: 'The text of the draft. Empty for a draft that only has media.',
    }),
    thread: Type.Optional(
      Type.Array(GetPostDraftsResponseDataThreadSchema, {
        description:
          'For a draft that is a thread, the Posts after the first one, in order. Each replies to the Post before it.',
      }),
    ),
    unsupported_content: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('text_formatting'),
          Type.Literal('inline_media'),
          Type.Literal('media_tags'),
          Type.Literal('possibly_sensitive'),
          Type.Literal('attachment'),
          Type.Literal('cashtag_attachment'),
        ]),
        {
          description:
            'Parts of the draft that the other fields do not carry. Present only when the draft holds more than is listed.',
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'When the draft last changed (RFC 3339).' }),
    ),
  },
  { ref: 'GetPostDraftsResponseData' },
)

export type GetPostDraftsResponseData = Static<typeof GetPostDraftsResponseDataSchema>

export const GetPostDraftsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetPostDraftsResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostDraftsResponse' },
)

export type GetPostDraftsResponse = Static<typeof GetPostDraftsResponseSchema>

export const GetPostsAnalyticsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(AnalyticsSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetPostsAnalyticsResponse' },
)

export type GetPostsAnalyticsResponse = Static<typeof GetPostsAnalyticsResponseSchema>

export const GetPostsByIdResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetPostsByIdResponse' },
)

export type GetPostsByIdResponse = Static<typeof GetPostsByIdResponseSchema>

export const GetPostsByIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostsByIdsResponse' },
)

export type GetPostsByIdsResponse = Static<typeof GetPostsByIdsResponseSchema>

export const GetPostsCountsAllResponseDataSchema = Type.Object(
  {
    end: Type.String({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
    post_count: Type.Integer({ description: 'Number of Posts in the bucket.' }),
    start: Type.String({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
  },
  { ref: 'GetPostsCountsAllResponseData' },
)

export type GetPostsCountsAllResponseData = Static<typeof GetPostsCountsAllResponseDataSchema>

export const GetPostsCountsAllResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetPostsCountsAllResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        total_post_count: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'GetPostsCountsAllResponse' },
)

export type GetPostsCountsAllResponse = Static<typeof GetPostsCountsAllResponseSchema>

export const GetPostsCountsRecentResponseDataSchema = Type.Object(
  {
    end: Type.String({ description: 'End of the count bucket (exclusive), RFC 3339.' }),
    post_count: Type.Integer({ description: 'Number of Posts in the bucket.' }),
    start: Type.String({ description: 'Start of the count bucket (inclusive), RFC 3339.' }),
  },
  { ref: 'GetPostsCountsRecentResponseData' },
)

export type GetPostsCountsRecentResponseData = Static<typeof GetPostsCountsRecentResponseDataSchema>

export const GetPostsCountsRecentResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetPostsCountsRecentResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        total_post_count: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'GetPostsCountsRecentResponse' },
)

export type GetPostsCountsRecentResponse = Static<typeof GetPostsCountsRecentResponseSchema>

export const GetPostsLikingUsersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostsLikingUsersResponse' },
)

export type GetPostsLikingUsersResponse = Static<typeof GetPostsLikingUsersResponseSchema>

export const GetPostsQuotedPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostsQuotedPostsResponse' },
)

export type GetPostsQuotedPostsResponse = Static<typeof GetPostsQuotedPostsResponseSchema>

export const GetPostsRepostedByResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostsRepostedByResponse' },
)

export type GetPostsRepostedByResponse = Static<typeof GetPostsRepostedByResponseSchema>

export const GetPostsRepostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetPostsRepostsResponse' },
)

export type GetPostsRepostsResponse = Static<typeof GetPostsRepostsResponseSchema>

export const GetRegionResponseSchema = Type.Object(
  {
    region: Type.Union([Type.Literal('us-east-1'), Type.Literal('us-west-2')], {
      description: 'Ingest region. Pass it as `region` when creating a stream source.',
    }),
  },
  { ref: 'GetRegionResponse' },
)

export type GetRegionResponse = Static<typeof GetRegionResponseSchema>

export const GetRuleCountsResponseDataAllProjectClientAppsSchema = Type.Object(
  {
    client_app_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: Type.Integer({
      description: 'Number of rules configured for the client application.',
    }),
  },
  { ref: 'GetRuleCountsResponseDataAllProjectClientApps', additionalProperties: false },
)

export type GetRuleCountsResponseDataAllProjectClientApps = Static<
  typeof GetRuleCountsResponseDataAllProjectClientAppsSchema
>

export const GetRuleCountsResponseDataClientAppRulesCountSchema = Type.Object(
  {
    client_app_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the client application.' }),
    ),
    rule_count: Type.Integer({
      description: 'Number of rules configured for the client application.',
    }),
  },
  { ref: 'GetRuleCountsResponseDataClientAppRulesCount', additionalProperties: false },
)

export type GetRuleCountsResponseDataClientAppRulesCount = Static<
  typeof GetRuleCountsResponseDataClientAppRulesCountSchema
>

export const GetRuleCountsResponseDataSchema = Type.Object(
  {
    all_project_client_apps: Type.Optional(
      Type.Array(GetRuleCountsResponseDataAllProjectClientAppsSchema, {
        description: 'Per-client-app rule counts across the project.',
      }),
    ),
    cap_per_client_app: Type.String({
      description: 'Maximum number of rules allowed per client application.',
    }),
    cap_per_project: Type.String({
      description: 'Maximum number of rules allowed across the project.',
    }),
    client_app_rules_count: GetRuleCountsResponseDataClientAppRulesCountSchema,
    project_rules_count: Type.String({
      description: 'Number of rules across every client application in the project.',
    }),
  },
  { ref: 'GetRuleCountsResponseData' },
)

export type GetRuleCountsResponseData = Static<typeof GetRuleCountsResponseDataSchema>

export const GetRuleCountsResponseSchema = Type.Object(
  {
    data: Type.Optional(GetRuleCountsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetRuleCountsResponse' },
)

export type GetRuleCountsResponse = Static<typeof GetRuleCountsResponseSchema>

export const GetRulesResponseDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of the rule.' })),
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined label for the rule.' })),
    value: Type.Optional(Type.String({ description: "The rule's filter expression." })),
  },
  { ref: 'GetRulesResponseData' },
)

export type GetRulesResponseData = Static<typeof GetRulesResponseDataSchema>

export const GetRulesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetRulesResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetRulesResponse' },
)

export type GetRulesResponse = Static<typeof GetRulesResponseSchema>

export const GetScheduledBroadcastResponseDataSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether replay is enabled.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({
        description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
      }),
    ),
    chat_option: Type.Optional(
      Type.String({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional description.' })),
    locale: Type.Optional(Type.String({ description: 'Optional locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
      }),
    ),
    recurring_schedule_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    scheduled_broadcast_id: Type.Optional(
      Type.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
    ),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
      }),
    ),
    telecast_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({ description: 'Optional pre-live slate media id.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Broadcast title / status text.' })),
  },
  { ref: 'GetScheduledBroadcastResponseData' },
)

export type GetScheduledBroadcastResponseData = Static<
  typeof GetScheduledBroadcastResponseDataSchema
>

export const GetScheduledBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(GetScheduledBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetScheduledBroadcastResponse' },
)

export type GetScheduledBroadcastResponse = Static<typeof GetScheduledBroadcastResponseSchema>

export const ScheduledCallInviteesSchema = Type.Array(
  Type.Object(
    {
      id: Type.String({ description: 'X user id of the invitee.' }),
      response: Type.String({
        description: 'accepted, declined, tentative, or none for no answer yet.',
      }),
    },
    { description: 'Someone invited to a scheduled call, other than the organizer.' },
  ),
  {
    ref: 'ScheduledCallInvitees',
    description: 'Everyone invited, except the organizer. Not set for linked calendars.',
  },
)

export type ScheduledCallInvitees = Static<typeof ScheduledCallInviteesSchema>

export const ScheduledCallSchema = Type.Object(
  {
    calendar: Type.Optional(
      Type.String({
        description:
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
      }),
    ),
    call_id: Type.Optional(
      Type.String({ description: 'The X call people join; also its join secret.' }),
    ),
    description: Type.Optional(Type.String({ description: 'What the call is about.' })),
    end_time: Type.Optional(Type.String({ description: 'End of this occurrence (RFC 3339).' })),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
      }),
    ),
    invitees: Type.Optional(ScheduledCallInviteesSchema),
    join_url: Type.Optional(
      Type.String({ description: 'Link people open to join the call on X.' }),
    ),
    occurrence_start_time: Type.Optional(
      Type.String({
        description:
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
      }),
    ),
    organizer_id: Type.Optional(Type.String({ description: "X user id of the call's organizer." })),
    recurrence: Type.Optional(
      Type.String({
        description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
      }),
    ),
    start_time: Type.Optional(Type.String({ description: 'Start of this occurrence (RFC 3339).' })),
    status: Type.Optional(
      Type.String({ description: 'scheduled, or cancelled for a cancelled occurrence.' }),
    ),
    time_zone: Type.Optional(
      Type.String({ description: 'IANA time zone the recurrence follows.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the call.' })),
  },
  { ref: 'ScheduledCall' },
)

export type ScheduledCall = Static<typeof ScheduledCallSchema>

export const GetScheduledCallResponseSchema = Type.Object(
  {
    data: Type.Optional(ScheduledCallSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetScheduledCallResponse' },
)

export type GetScheduledCallResponse = Static<typeof GetScheduledCallResponseSchema>

export const GetSourceResponseDataSchema = Type.Object(
  {
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    id: Type.String({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
      }),
    ),
    rtmp_url: Type.Optional(Type.String({ description: 'Ingest URL.' })),
    rtmps_url: Type.Optional(
      Type.String({
        description:
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
      }),
    ),
  },
  { ref: 'GetSourceResponseData' },
)

export type GetSourceResponseData = Static<typeof GetSourceResponseDataSchema>

export const GetSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(GetSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetSourceResponse' },
)

export type GetSourceResponse = Static<typeof GetSourceResponseSchema>

export const GetSourceStreamKeyResponseDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Source id.' }),
    stream_key: Type.String({
      description: 'Stream key. A credential: anyone with it can stream to the source.',
    }),
  },
  { ref: 'GetSourceStreamKeyResponseData' },
)

export type GetSourceStreamKeyResponseData = Static<typeof GetSourceStreamKeyResponseDataSchema>

export const GetSourceStreamKeyResponseSchema = Type.Object(
  {
    data: Type.Optional(GetSourceStreamKeyResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetSourceStreamKeyResponse' },
)

export type GetSourceStreamKeyResponse = Static<typeof GetSourceStreamKeyResponseSchema>

export const GetSpacesBuyersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetSpacesBuyersResponse' },
)

export type GetSpacesBuyersResponse = Static<typeof GetSpacesBuyersResponseSchema>

export const SpaceHostIdsSchema = Type.Array(Type.String(), {
  ref: 'SpaceHostIds',
  description: 'A list of unique identifiers of the Users who host this Space.',
})

export type SpaceHostIds = Static<typeof SpaceHostIdsSchema>

export const SpaceInvitedUserIdsSchema = Type.Array(Type.String(), {
  ref: 'SpaceInvitedUserIds',
  description: 'A list of unique identifiers of the Users invited to this Space.',
})

export type SpaceInvitedUserIds = Static<typeof SpaceInvitedUserIdsSchema>

export const SpaceSpeakerIdsSchema = Type.Array(Type.String(), {
  ref: 'SpaceSpeakerIds',
  description: 'A list of unique identifiers of the Users who are speakers in this Space.',
})

export type SpaceSpeakerIds = Static<typeof SpaceSpeakerIdsSchema>

export const SpaceTopicIdsSchema = Type.Array(Type.String(), {
  ref: 'SpaceTopicIds',
  description: 'A list of unique identifiers of the Topics associated with this Space.',
})

export type SpaceTopicIds = Static<typeof SpaceTopicIdsSchema>

export const SpaceSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    creator_id: Type.Optional(Type.String()),
    ended_at: Type.Optional(Type.String({ format: 'date-time' })),
    host_ids: Type.Optional(SpaceHostIdsSchema),
    id: Type.Optional(Type.String()),
    invited_user_ids: Type.Optional(SpaceInvitedUserIdsSchema),
    is_ticketed: Type.Optional(Type.Boolean()),
    lang: Type.Optional(Type.String()),
    participant_count: Type.Optional(Type.Integer()),
    scheduled_start: Type.Optional(Type.String({ format: 'date-time' })),
    speaker_ids: Type.Optional(SpaceSpeakerIdsSchema),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    state: Type.Optional(Type.String()),
    subscriber_count: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    topic_ids: Type.Optional(SpaceTopicIdsSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Space' },
)

export type Space = Static<typeof SpaceSchema>

export const GetSpacesByCreatorIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetSpacesByCreatorIdsResponse' },
)

export type GetSpacesByCreatorIdsResponse = Static<typeof GetSpacesByCreatorIdsResponseSchema>

export const GetSpacesByIdResponseSchema = Type.Object(
  {
    data: Type.Optional(SpaceSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetSpacesByIdResponse' },
)

export type GetSpacesByIdResponse = Static<typeof GetSpacesByIdResponseSchema>

export const GetSpacesByIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetSpacesByIdsResponse' },
)

export type GetSpacesByIdsResponse = Static<typeof GetSpacesByIdsResponseSchema>

export const GetSpacesPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetSpacesPostsResponse' },
)

export type GetSpacesPostsResponse = Static<typeof GetSpacesPostsResponseSchema>

export const TrendSchema = Type.Object(
  { trend_name: Type.Optional(Type.String()), tweet_count: Type.Optional(Type.Integer()) },
  { ref: 'Trend' },
)

export type Trend = Static<typeof TrendSchema>

export const GetTrendsByWoeidResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TrendSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(Type.Object({ location: Type.Optional(Type.Object({})) })),
  },
  { ref: 'GetTrendsByWoeidResponse' },
)

export type GetTrendsByWoeidResponse = Static<typeof GetTrendsByWoeidResponseSchema>

export const TrendLocationSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          'The country the location is in. Omitted for a location that is not in one country, such as Worldwide.',
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        description:
          "The two-letter code of the location's country, such as `US`. Omitted when `country` is.",
      }),
    ),
    name: Type.Optional(Type.String({ description: "The location's name." })),
    parent_id: Type.Optional(
      Type.Integer({
        description:
          "The WOEID of the location that contains this one, such as a town's country. Omitted for a location with no parent.",
      }),
    ),
    place_type: Type.Optional(
      Type.String({
        description:
          'The kind of place: `town`, `country`, or `supername` (Worldwide). Omitted for a location whose kind is not known.',
      }),
    ),
    woeid: Type.Optional(
      Type.Integer({
        description: "The location's WOEID. Pass it to `GET /2/trends/by/woeid/{woeid}`.",
      }),
    ),
  },
  { ref: 'TrendLocation' },
)

export type TrendLocation = Static<typeof TrendLocationSchema>

export const GetTrendsLocationsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TrendLocationSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetTrendsLocationsResponse' },
)

export type GetTrendsLocationsResponse = Static<typeof GetTrendsLocationsResponseSchema>

export const PersonalizedTrendSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    post_count: Type.Optional(Type.String()),
    trend_name: Type.Optional(Type.String()),
    trending_since: Type.Optional(Type.String()),
  },
  { ref: 'PersonalizedTrend' },
)

export type PersonalizedTrend = Static<typeof PersonalizedTrendSchema>

export const GetTrendsPersonalizedTrendsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PersonalizedTrendSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetTrendsPersonalizedTrendsResponse' },
)

export type GetTrendsPersonalizedTrendsResponse = Static<
  typeof GetTrendsPersonalizedTrendsResponseSchema
>

export const GetUsageCreditsResponseDataFreeGrantsSchema = Type.Object(
  {
    amount: Type.Number({ description: 'USD remaining in this free grant.' }),
    expires_at: Type.Optional(
      Type.String({
        description:
          'When this grant expires (RFC 3339). Omitted if the grant never expires or the expiry is unknown.',
      }),
    ),
  },
  { ref: 'GetUsageCreditsResponseDataFreeGrants', additionalProperties: false },
)

export type GetUsageCreditsResponseDataFreeGrants = Static<
  typeof GetUsageCreditsResponseDataFreeGrantsSchema
>

export const GetUsageCreditsResponseDataSchema = Type.Object(
  {
    free_balance: Type.Number({ description: 'USD remaining across unexpired free grants.' }),
    free_grants: Type.Array(GetUsageCreditsResponseDataFreeGrantsSchema, {
      description: 'Unexpired free grants, soonest expiry first.',
    }),
    prepaid_balance: Type.Number({
      description:
        'Purchased (prepaid) USD balance. May be negative when paid usage has overdrawn this bucket.',
    }),
    total_balance: Type.Number({
      description:
        'Spendable USD remaining, clamped at 0.00: total_balance = max(0, prepaid_balance + free_balance).',
    }),
  },
  { ref: 'GetUsageCreditsResponseData' },
)

export type GetUsageCreditsResponseData = Static<typeof GetUsageCreditsResponseDataSchema>

export const GetUsageCreditsResponseSchema = Type.Object(
  {
    data: Type.Optional(GetUsageCreditsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUsageCreditsResponse' },
)

export type GetUsageCreditsResponse = Static<typeof GetUsageCreditsResponseSchema>

export const UsageDailyClientAppUsageSchema = Type.Array(
  Type.Object(
    {
      client_app_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'Unique identifier of the client app.' }),
          Type.Null(),
        ]),
      ),
      usage: Type.Optional(
        Type.Array(
          Type.Object(
            {
              date: Type.String({
                description: 'The day of the usage entry, as an ISO 8601 date-time.',
              }),
              usage: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Number of Posts used on this day.' }),
                  Type.Null(),
                ]),
              ),
            },
            { description: "A single day's usage entry." },
          ),
          { description: 'Daily usage entries for this client app.' },
        ),
      ),
      usage_result_count: Type.Integer({
        description: 'Number of daily usage entries returned for this client app.',
      }),
    },
    { description: 'Per-client-app daily Post usage entry.' },
  ),
  {
    ref: 'UsageDailyClientAppUsage',
    description: "Per-client-app daily Post usage for the caller's project.",
  },
)

export type UsageDailyClientAppUsage = Static<typeof UsageDailyClientAppUsageSchema>

export const UsageDailyProjectUsageSchema = Type.Object(
  {
    project_id: Type.Optional(
      Type.Union([Type.String({ description: 'Unique identifier of the project.' }), Type.Null()]),
    ),
    usage: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              date: Type.String({
                description: 'The day of the usage entry, as an ISO 8601 date-time.',
              }),
              usage: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Number of Posts used on this day.' }),
                  Type.Null(),
                ]),
              ),
            },
            { description: "A single day's usage entry." },
          ),
          { description: 'Daily usage entries for the project.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UsageDailyProjectUsage',
    description: "Project-level daily Post usage for the caller's project.",
  },
)

export type UsageDailyProjectUsage = Static<typeof UsageDailyProjectUsageSchema>

export const UsageSchema = Type.Object(
  {
    cap_reset_day: Type.Optional(Type.Integer()),
    daily_client_app_usage: Type.Optional(UsageDailyClientAppUsageSchema),
    daily_project_usage: Type.Optional(UsageDailyProjectUsageSchema),
    project_cap: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.String()),
    project_usage: Type.Optional(Type.String()),
  },
  { ref: 'Usage' },
)

export type Usage = Static<typeof UsageSchema>

export const GetUsageResponseSchema = Type.Object(
  { data: Type.Optional(UsageSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'GetUsageResponse' },
)

export type GetUsageResponse = Static<typeof GetUsageResponseSchema>

export const GetUserBroadcastResponseDataBroadcastSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Type.Optional(Type.String({ description: 'Broadcast id.' })),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Type.Optional(
      Type.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Video height in pixels.' })),
    id: Type.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Type.Optional(Type.String({ description: 'Thumbnail URL.' })),
    image_url_medium: Type.Optional(Type.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: Type.Optional(Type.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: Type.Optional(
      Type.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    media_id: Type.Optional(Type.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: Type.Optional(Type.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    total_watched: Type.Optional(Type.String({ description: 'Total viewers (decimal string).' })),
    total_watching: Type.Optional(
      Type.String({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Type.Optional(
      Type.String({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Type.Optional(Type.String({ description: "Owner's user id." })),
    updated_at_ms: Type.Optional(
      Type.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Video width in pixels.' })),
  },
  { ref: 'GetUserBroadcastResponseDataBroadcast', additionalProperties: false },
)

export type GetUserBroadcastResponseDataBroadcast = Static<
  typeof GetUserBroadcastResponseDataBroadcastSchema
>

export const GetUserBroadcastResponseDataSchema = Type.Object(
  { broadcast: GetUserBroadcastResponseDataBroadcastSchema },
  { ref: 'GetUserBroadcastResponseData' },
)

export type GetUserBroadcastResponseData = Static<typeof GetUserBroadcastResponseDataSchema>

export const GetUserBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(GetUserBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUserBroadcastResponse' },
)

export type GetUserBroadcastResponse = Static<typeof GetUserBroadcastResponseSchema>

export const GetUserSourceResponseDataSourceCreationOriginSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'GetUserSourceResponseDataSourceCreationOrigin', additionalProperties: false },
)

export type GetUserSourceResponseDataSourceCreationOrigin = Static<
  typeof GetUserSourceResponseDataSourceCreationOriginSchema
>

export const GetUserSourceResponseDataSourceVideoServiceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'GetUserSourceResponseDataSourceVideoService', additionalProperties: false },
)

export type GetUserSourceResponseDataSourceVideoService = Static<
  typeof GetUserSourceResponseDataSourceVideoServiceSchema
>

export const GetUserSourceResponseDataSourceSchema = Type.Object(
  {
    creation_origin: Type.Optional(GetUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: Type.Optional(
      Type.Integer({ description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: Type.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: Type.Optional(Type.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    owner_id: Type.Optional(
      Type.Integer({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Type.Optional(
      Type.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Type.Optional(Type.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: Type.Optional(Type.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: Type.Optional(Type.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: Type.Optional(GetUserSourceResponseDataSourceVideoServiceSchema),
  },
  { ref: 'GetUserSourceResponseDataSource', additionalProperties: false },
)

export type GetUserSourceResponseDataSource = Static<typeof GetUserSourceResponseDataSourceSchema>

export const GetUserSourceResponseDataSchema = Type.Object(
  { source: GetUserSourceResponseDataSourceSchema },
  { ref: 'GetUserSourceResponseData' },
)

export type GetUserSourceResponseData = Static<typeof GetUserSourceResponseDataSchema>

export const GetUserSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(GetUserSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUserSourceResponse' },
)

export type GetUserSourceResponse = Static<typeof GetUserSourceResponseSchema>

export const GetUsersAffiliatesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersAffiliatesResponse' },
)

export type GetUsersAffiliatesResponse = Static<typeof GetUsersAffiliatesResponseSchema>

export const GetUsersBlockingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersBlockingResponse' },
)

export type GetUsersBlockingResponse = Static<typeof GetUsersBlockingResponseSchema>

export const GetUsersBookmarkFoldersResponseDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier of the bookmark folder.' }),
    name: Type.String({ description: 'Display name of the bookmark folder.' }),
  },
  { ref: 'GetUsersBookmarkFoldersResponseData' },
)

export type GetUsersBookmarkFoldersResponseData = Static<
  typeof GetUsersBookmarkFoldersResponseDataSchema
>

export const GetUsersBookmarkFoldersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetUsersBookmarkFoldersResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUsersBookmarkFoldersResponse' },
)

export type GetUsersBookmarkFoldersResponse = Static<typeof GetUsersBookmarkFoldersResponseSchema>

export const GetUsersBookmarksByFolderIdResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.Object({ id: PostIdSchema }), {
        description: 'The Posts in this bookmark folder, by ID.',
      }),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUsersBookmarksByFolderIdResponse' },
)

export type GetUsersBookmarksByFolderIdResponse = Static<
  typeof GetUsersBookmarksByFolderIdResponseSchema
>

export const GetUsersBookmarksResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersBookmarksResponse' },
)

export type GetUsersBookmarksResponse = Static<typeof GetUsersBookmarksResponseSchema>

export const GetUsersByIdResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetUsersByIdResponse' },
)

export type GetUsersByIdResponse = Static<typeof GetUsersByIdResponseSchema>

export const GetUsersByIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetUsersByIdsResponse' },
)

export type GetUsersByIdsResponse = Static<typeof GetUsersByIdsResponseSchema>

export const GetUsersByUsernameResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetUsersByUsernameResponse' },
)

export type GetUsersByUsernameResponse = Static<typeof GetUsersByUsernameResponseSchema>

export const GetUsersByUsernamesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetUsersByUsernamesResponse' },
)

export type GetUsersByUsernamesResponse = Static<typeof GetUsersByUsernamesResponseSchema>

export const GetUsersFollowedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersFollowedListsResponse' },
)

export type GetUsersFollowedListsResponse = Static<typeof GetUsersFollowedListsResponseSchema>

export const GetUsersFollowersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersFollowersResponse' },
)

export type GetUsersFollowersResponse = Static<typeof GetUsersFollowersResponseSchema>

export const GetUsersFollowingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersFollowingResponse' },
)

export type GetUsersFollowingResponse = Static<typeof GetUsersFollowingResponseSchema>

export const GetUsersLikedPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersLikedPostsResponse' },
)

export type GetUsersLikedPostsResponse = Static<typeof GetUsersLikedPostsResponseSchema>

export const GetUsersListMembershipsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersListMembershipsResponse' },
)

export type GetUsersListMembershipsResponse = Static<typeof GetUsersListMembershipsResponseSchema>

export const GetUsersMeFollowersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersMeFollowersResponse' },
)

export type GetUsersMeFollowersResponse = Static<typeof GetUsersMeFollowersResponseSchema>

export const GetUsersMeFollowingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersMeFollowingResponse' },
)

export type GetUsersMeFollowingResponse = Static<typeof GetUsersMeFollowingResponseSchema>

export const GetUsersMeResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'GetUsersMeResponse' },
)

export type GetUsersMeResponse = Static<typeof GetUsersMeResponseSchema>

export const GetUsersMentionsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(Type.String({ description: 'Most recent ID in the data array.' })),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        oldest_id: Type.Optional(Type.String({ description: 'Oldest ID in the data array.' })),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersMentionsResponse' },
)

export type GetUsersMentionsResponse = Static<typeof GetUsersMentionsResponseSchema>

export const GetUsersMutingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersMutingResponse' },
)

export type GetUsersMutingResponse = Static<typeof GetUsersMutingResponseSchema>

export const GetUsersOwnedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersOwnedListsResponse' },
)

export type GetUsersOwnedListsResponse = Static<typeof GetUsersOwnedListsResponseSchema>

export const GetUsersPinnedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersPinnedListsResponse' },
)

export type GetUsersPinnedListsResponse = Static<typeof GetUsersPinnedListsResponseSchema>

export const GetUsersPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(Type.String({ description: 'Most recent ID in the data array.' })),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        oldest_id: Type.Optional(Type.String({ description: 'Oldest ID in the data array.' })),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersPostsResponse' },
)

export type GetUsersPostsResponse = Static<typeof GetUsersPostsResponseSchema>

export const PublicKeySchema = Type.Object(
  {
    identity_public_key_signature: Type.Optional(Type.String()),
    juicebox_config: Type.Optional(Type.Object({})),
    public_key: Type.Optional(Type.String()),
    public_key_version: Type.Optional(Type.String()),
    signing_public_key: Type.Optional(Type.String()),
    user_id: Type.Optional(
      Type.String({
        description:
          'ID of the user the key belongs to. Returned by Get Public Keys for Multiple Users.',
      }),
    ),
  },
  { ref: 'PublicKey' },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const GetUsersPublicKeyResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PublicKeySchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUsersPublicKeyResponse' },
)

export type GetUsersPublicKeyResponse = Static<typeof GetUsersPublicKeyResponseSchema>

export const GetUsersPublicKeysResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PublicKeySchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetUsersPublicKeysResponse' },
)

export type GetUsersPublicKeysResponse = Static<typeof GetUsersPublicKeysResponseSchema>

export const GetUsersRepostsOfMeResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersRepostsOfMeResponse' },
)

export type GetUsersRepostsOfMeResponse = Static<typeof GetUsersRepostsOfMeResponseSchema>

export const GetUsersTimelineResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(Type.String({ description: 'Most recent ID in the data array.' })),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        oldest_id: Type.Optional(Type.String({ description: 'Oldest ID in the data array.' })),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetUsersTimelineResponse' },
)

export type GetUsersTimelineResponse = Static<typeof GetUsersTimelineResponseSchema>

export const WebhookConfigSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    valid: Type.Optional(Type.Boolean()),
  },
  { ref: 'WebhookConfig' },
)

export type WebhookConfig = Static<typeof WebhookConfigSchema>

export const GetWebhooksResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(WebhookConfigSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'GetWebhooksResponse' },
)

export type GetWebhooksResponse = Static<typeof GetWebhooksResponseSchema>

export const GetWebhooksStreamLinksResponseDataSchema = Type.Object(
  {
    application_id: Type.Optional(Type.String({ description: 'The application ID' })),
    business_user_id: Type.Optional(Type.String({ description: 'The user ID' })),
    created_at: Type.Optional(
      Type.String({ description: 'The datetime the webhook was linked to the stream' }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), { description: 'Requested fields to be rendered' }),
    ),
    instance_id: Type.Optional(
      Type.String({ description: 'The stream ID associated with the FilteredStream instance' }),
    ),
    webhook_id: Type.Optional(
      Type.String({ description: 'The unique identifier for the webhook' }),
    ),
  },
  { ref: 'GetWebhooksStreamLinksResponseData' },
)

export type GetWebhooksStreamLinksResponseData = Static<
  typeof GetWebhooksStreamLinksResponseDataSchema
>

export const GetWebhooksStreamLinksResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GetWebhooksStreamLinksResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GetWebhooksStreamLinksResponse' },
)

export type GetWebhooksStreamLinksResponse = Static<typeof GetWebhooksStreamLinksResponseSchema>

export const GoLiveScheduledBroadcastResponseDataSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether replay is enabled.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({
        description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
      }),
    ),
    chat_option: Type.Optional(
      Type.String({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional description.' })),
    locale: Type.Optional(Type.String({ description: 'Optional locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
      }),
    ),
    recurring_schedule_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    scheduled_broadcast_id: Type.Optional(
      Type.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
    ),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
      }),
    ),
    telecast_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({ description: 'Optional pre-live slate media id.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Broadcast title / status text.' })),
  },
  { ref: 'GoLiveScheduledBroadcastResponseData' },
)

export type GoLiveScheduledBroadcastResponseData = Static<
  typeof GoLiveScheduledBroadcastResponseDataSchema
>

export const GoLiveScheduledBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(GoLiveScheduledBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'GoLiveScheduledBroadcastResponse' },
)

export type GoLiveScheduledBroadcastResponse = Static<typeof GoLiveScheduledBroadcastResponseSchema>

export const HidePostsReplyRequestSchema = Type.Object(
  { hidden: Type.Boolean({ description: 'Whether the reply should be hidden.' }) },
  { ref: 'HidePostsReplyRequest', additionalProperties: false },
)

export type HidePostsReplyRequest = Static<typeof HidePostsReplyRequestSchema>

export const HidePostsReplyResponseDataSchema = Type.Object(
  { hidden: Type.Optional(Type.Boolean({ description: 'Whether the reply is hidden.' })) },
  { ref: 'HidePostsReplyResponseData' },
)

export type HidePostsReplyResponseData = Static<typeof HidePostsReplyResponseDataSchema>

export const HidePostsReplyResponseSchema = Type.Object(
  {
    data: Type.Optional(HidePostsReplyResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'HidePostsReplyResponse' },
)

export type HidePostsReplyResponse = Static<typeof HidePostsReplyResponseSchema>

export const InitializeChatGroupResponseDataSchema = Type.Object(
  { conversation_id: Type.String({ description: 'Unique ID for the new group conversation.' }) },
  { ref: 'InitializeChatGroupResponseData' },
)

export type InitializeChatGroupResponseData = Static<typeof InitializeChatGroupResponseDataSchema>

export const InitializeChatGroupResponseSchema = Type.Object(
  {
    data: Type.Optional(InitializeChatGroupResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'InitializeChatGroupResponse' },
)

export type InitializeChatGroupResponse = Static<typeof InitializeChatGroupResponseSchema>

export const InitializeMediaUploadRequestSchema = Type.Object(
  {
    additional_owners: Type.Optional(
      Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
        description: 'User ids granted access to the uploaded media.',
      }),
    ),
    media_category: Type.Optional(
      Type.Union(
        [
          Type.Literal('amplify_video'),
          Type.Literal('tweet_gif'),
          Type.Literal('tweet_image'),
          Type.Literal('tweet_video'),
          Type.Literal('dm_gif'),
          Type.Literal('dm_image'),
          Type.Literal('dm_video'),
          Type.Literal('subtitles'),
        ],
        { description: 'The media category of the upload.' },
      ),
    ),
    media_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('video/mp4'),
          Type.Literal('video/webm'),
          Type.Literal('video/mp2t'),
          Type.Literal('video/quicktime'),
          Type.Literal('text/srt'),
          Type.Literal('text/vtt'),
          Type.Literal('image/jpeg'),
          Type.Literal('image/gif'),
          Type.Literal('image/bmp'),
          Type.Literal('image/png'),
          Type.Literal('image/webp'),
          Type.Literal('image/pjpeg'),
          Type.Literal('image/tiff'),
          Type.Literal('model/gltf-binary'),
          Type.Literal('model/vnd.usdz+zip'),
        ],
        { description: 'The type of media.' },
      ),
    ),
    shared: Type.Optional(Type.Boolean({ description: 'Whether this media is shared or not.' })),
    total_bytes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 17179869184,
        description: 'The total size of the media upload in bytes.',
      }),
    ),
  },
  { ref: 'InitializeMediaUploadRequest', additionalProperties: false },
)

export type InitializeMediaUploadRequest = Static<typeof InitializeMediaUploadRequestSchema>

export const InitializeMediaUploadResponseDataSchema = Type.Object(
  {
    expires_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds until the upload session expires.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the upload session.' }),
    media_key: Type.Optional(Type.String({ description: 'The media key for the uploaded media.' })),
  },
  { ref: 'InitializeMediaUploadResponseData' },
)

export type InitializeMediaUploadResponseData = Static<
  typeof InitializeMediaUploadResponseDataSchema
>

export const InitializeMediaUploadResponseSchema = Type.Object(
  {
    data: Type.Optional(InitializeMediaUploadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'InitializeMediaUploadResponse' },
)

export type InitializeMediaUploadResponse = Static<typeof InitializeMediaUploadResponseSchema>

export const JoinCallMediaAudioSchema = Type.Object(
  {
    encoding: Type.Optional(
      Type.Literal('pcm16', {
        description: 'Audio encoding on the media WebSocket (PCM16 little-endian mono).',
      }),
    ),
    sample_rate: Type.Optional(
      Type.Integer({ description: '8000, 16000, 24000 (default) or 48000.' }),
    ),
  },
  { ref: 'JoinCallMediaAudio', additionalProperties: false },
)

export type JoinCallMediaAudio = Static<typeof JoinCallMediaAudioSchema>

export const JoinCallMediaSchema = Type.Object(
  {
    audio: Type.Optional(JoinCallMediaAudioSchema),
    type: Type.Optional(
      Type.Literal('websocket', {
        description: 'websocket (default): your agent over the media WebSocket.',
      }),
    ),
  },
  { ref: 'JoinCallMedia', additionalProperties: false },
)

export type JoinCallMedia = Static<typeof JoinCallMediaSchema>

export const JoinCallRequestSchema = Type.Object(
  { media: Type.Optional(JoinCallMediaSchema) },
  { ref: 'JoinCallRequest', additionalProperties: false },
)

export type JoinCallRequest = Static<typeof JoinCallRequestSchema>

export const JoinCallResponseDataCallSchema = Type.Object(
  {
    conversation_id: Type.Optional(
      Type.String({ description: 'XChat conversation the call belongs to, if any.' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Creation time (RFC 3339).' })),
    host_id: Type.Optional(Type.String({ description: "X user id of the call's host." })),
    id: Type.String({ description: 'Unique identifier of the call; also its join secret.' }),
    join_policy: Type.Optional(
      Type.String({
        description:
          "Who may join: open (anyone with the link), closed (the host admits people), or trusted (the host's Verified Organization).",
      }),
    ),
    join_url: Type.Optional(
      Type.String({ description: 'Link people open to join the call on X.' }),
    ),
    participant_count: Type.Optional(
      Type.Integer({ description: 'People in the call right now.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the call.' })),
    viewer_may_join: Type.Optional(
      Type.Boolean({
        description: 'Whether the authenticated user may join without asking the host.',
      }),
    ),
  },
  { ref: 'JoinCallResponseDataCall', additionalProperties: false },
)

export type JoinCallResponseDataCall = Static<typeof JoinCallResponseDataCallSchema>

export const JoinCallResponseDataSchema = Type.Object(
  {
    admission: Type.Optional(
      Type.String({
        description: 'immediate, or requires_approval when the host must admit the session.',
      }),
    ),
    call: Type.Optional(JoinCallResponseDataCallSchema),
    expires_at: Type.Optional(Type.String({ description: 'When media_token expires (RFC 3339).' })),
    media_token: Type.Optional(
      Type.String({ description: 'Bearer token for media_url; single use, short-lived.' }),
    ),
    media_type: Type.Optional(Type.String({ description: 'websocket.' })),
    media_url: Type.Optional(Type.String({ description: 'Where to open the media WebSocket.' })),
    session_id: Type.String({ description: 'Media session id.' }),
  },
  { ref: 'JoinCallResponseData', additionalProperties: false },
)

export type JoinCallResponseData = Static<typeof JoinCallResponseDataSchema>

export const JoinCallResponseSchema = Type.Object(
  {
    data: Type.Optional(JoinCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'JoinCallResponse' },
)

export type JoinCallResponse = Static<typeof JoinCallResponseSchema>

export const LeaveCallResponseDataSchema = Type.Object(
  { left: Type.Optional(Type.Boolean({ description: 'Whether the user left the call.' })) },
  { ref: 'LeaveCallResponseData', additionalProperties: false },
)

export type LeaveCallResponseData = Static<typeof LeaveCallResponseDataSchema>

export const LeaveCallResponseSchema = Type.Object(
  {
    data: Type.Optional(LeaveCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'LeaveCallResponse' },
)

export type LeaveCallResponse = Static<typeof LeaveCallResponseSchema>

export const UnlikeComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    favorite: Type.Object({ id: PostIdSchema, user_id: UserIdSchema }),
  },
  { ref: 'UnlikeComplianceSchema' },
)

export type UnlikeComplianceSchema = Static<typeof UnlikeComplianceSchemaSchema>

export const LikeComplianceSchemaSchema = Type.Object(
  { delete: UnlikeComplianceSchemaSchema },
  { ref: 'LikeComplianceSchema' },
)

export type LikeComplianceSchema = Static<typeof LikeComplianceSchemaSchema>

export const LikePostRequestSchema = Type.Object(
  { tweet_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'LikePostRequest', additionalProperties: false },
)

export type LikePostRequest = Static<typeof LikePostRequestSchema>

export const LikePostResponseDataSchema = Type.Object(
  { liked: Type.Boolean({ description: 'Whether the User likes the Post.' }) },
  { ref: 'LikePostResponseData' },
)

export type LikePostResponseData = Static<typeof LikePostResponseDataSchema>

export const LikePostResponseSchema = Type.Object(
  {
    data: Type.Optional(LikePostResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'LikePostResponse' },
)

export type LikePostResponse = Static<typeof LikePostResponseSchema>

export const ListBroadcastsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BroadcastSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'ListBroadcastsResponse' },
)

export type ListBroadcastsResponse = Static<typeof ListBroadcastsResponseSchema>

export const ListIdSchema = Type.String({
  ref: 'ListId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a List',
  examples: ['1146654567674912769'],
})

export type ListId = Static<typeof ListIdSchema>

export const ListLiveCategoriesResponseDataSchema = Type.Object(
  {
    id: Type.String({
      description:
        'Category id, e.g. `gaming`. Permanent. Pass it as `live_category_id` on POST /2/broadcasts.',
    }),
    name: Type.String({ description: 'Display name, e.g. `Gaming`. Can change.' }),
  },
  { ref: 'ListLiveCategoriesResponseData' },
)

export type ListLiveCategoriesResponseData = Static<typeof ListLiveCategoriesResponseDataSchema>

export const ListLiveCategoriesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListLiveCategoriesResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'ListLiveCategoriesResponse' },
)

export type ListLiveCategoriesResponse = Static<typeof ListLiveCategoriesResponseSchema>

export const ListScheduledBroadcastsResponseDataSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether replay is enabled.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({
        description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
      }),
    ),
    chat_option: Type.Optional(
      Type.String({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional description.' })),
    locale: Type.Optional(Type.String({ description: 'Optional locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
      }),
    ),
    recurring_schedule_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    scheduled_broadcast_id: Type.Optional(
      Type.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
    ),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
      }),
    ),
    telecast_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({ description: 'Optional pre-live slate media id.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Broadcast title / status text.' })),
  },
  { ref: 'ListScheduledBroadcastsResponseData' },
)

export type ListScheduledBroadcastsResponseData = Static<
  typeof ListScheduledBroadcastsResponseDataSchema
>

export const ListScheduledBroadcastsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListScheduledBroadcastsResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ListScheduledBroadcastsResponse' },
)

export type ListScheduledBroadcastsResponse = Static<typeof ListScheduledBroadcastsResponseSchema>

export const ListScheduledCallsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ScheduledCallSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'ListScheduledCallsResponse' },
)

export type ListScheduledCallsResponse = Static<typeof ListScheduledCallsResponseSchema>

export const ListSourcesResponseDataSchema = Type.Object(
  {
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    id: Type.String({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
      }),
    ),
    rtmp_url: Type.Optional(Type.String({ description: 'Ingest URL.' })),
    rtmps_url: Type.Optional(
      Type.String({
        description:
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
      }),
    ),
  },
  { ref: 'ListSourcesResponseData' },
)

export type ListSourcesResponseData = Static<typeof ListSourcesResponseDataSchema>

export const ListSourcesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSourcesResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'ListSourcesResponse' },
)

export type ListSourcesResponse = Static<typeof ListSourcesResponseSchema>

export const ListUserBroadcastsResponseDataBroadcastsSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Type.Optional(Type.String({ description: 'Broadcast id.' })),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Type.Optional(
      Type.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Video height in pixels.' })),
    id: Type.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Type.Optional(Type.String({ description: 'Thumbnail URL.' })),
    image_url_medium: Type.Optional(Type.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: Type.Optional(Type.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: Type.Optional(
      Type.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    media_id: Type.Optional(Type.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: Type.Optional(Type.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    total_watched: Type.Optional(Type.String({ description: 'Total viewers (decimal string).' })),
    total_watching: Type.Optional(
      Type.String({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Type.Optional(
      Type.String({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Type.Optional(Type.String({ description: "Owner's user id." })),
    updated_at_ms: Type.Optional(
      Type.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Video width in pixels.' })),
  },
  { ref: 'ListUserBroadcastsResponseDataBroadcasts', additionalProperties: false },
)

export type ListUserBroadcastsResponseDataBroadcasts = Static<
  typeof ListUserBroadcastsResponseDataBroadcastsSchema
>

export const ListUserBroadcastsResponseDataNextTokenSchema = Type.Object(
  { offset: Type.String({ description: 'Pass as `pagination_token` to read the next page.' }) },
  { ref: 'ListUserBroadcastsResponseDataNextToken', additionalProperties: false },
)

export type ListUserBroadcastsResponseDataNextToken = Static<
  typeof ListUserBroadcastsResponseDataNextTokenSchema
>

export const ListUserBroadcastsResponseDataSchema = Type.Object(
  {
    broadcasts: Type.Array(ListUserBroadcastsResponseDataBroadcastsSchema),
    next_token: Type.Optional(ListUserBroadcastsResponseDataNextTokenSchema),
  },
  { ref: 'ListUserBroadcastsResponseData' },
)

export type ListUserBroadcastsResponseData = Static<typeof ListUserBroadcastsResponseDataSchema>

export const ListUserBroadcastsResponseSchema = Type.Object(
  {
    data: Type.Optional(ListUserBroadcastsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ListUserBroadcastsResponse' },
)

export type ListUserBroadcastsResponse = Static<typeof ListUserBroadcastsResponseSchema>

export const ListUserSourcesResponseDataSourcesCreationOriginSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'ListUserSourcesResponseDataSourcesCreationOrigin', additionalProperties: false },
)

export type ListUserSourcesResponseDataSourcesCreationOrigin = Static<
  typeof ListUserSourcesResponseDataSourcesCreationOriginSchema
>

export const ListUserSourcesResponseDataSourcesVideoServiceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'ListUserSourcesResponseDataSourcesVideoService', additionalProperties: false },
)

export type ListUserSourcesResponseDataSourcesVideoService = Static<
  typeof ListUserSourcesResponseDataSourcesVideoServiceSchema
>

export const ListUserSourcesResponseDataSourcesSchema = Type.Object(
  {
    creation_origin: Type.Optional(ListUserSourcesResponseDataSourcesCreationOriginSchema),
    creation_time: Type.Optional(
      Type.Integer({ description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: Type.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: Type.Optional(Type.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    owner_id: Type.Optional(
      Type.Integer({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Type.Optional(
      Type.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Type.Optional(Type.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: Type.Optional(Type.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: Type.Optional(Type.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: Type.Optional(ListUserSourcesResponseDataSourcesVideoServiceSchema),
  },
  { ref: 'ListUserSourcesResponseDataSources', additionalProperties: false },
)

export type ListUserSourcesResponseDataSources = Static<
  typeof ListUserSourcesResponseDataSourcesSchema
>

export const ListUserSourcesResponseDataSchema = Type.Object(
  { sources: Type.Array(ListUserSourcesResponseDataSourcesSchema) },
  { ref: 'ListUserSourcesResponseData' },
)

export type ListUserSourcesResponseData = Static<typeof ListUserSourcesResponseDataSchema>

export const ListUserSourcesResponseSchema = Type.Object(
  {
    data: Type.Optional(ListUserSourcesResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ListUserSourcesResponse' },
)

export type ListUserSourcesResponse = Static<typeof ListUserSourcesResponseSchema>

export const MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MarkChatConversationReadActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        MarkChatConversationReadActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'MarkChatConversationReadActionSignaturesMessageEventSignature' },
)

export type MarkChatConversationReadActionSignaturesMessageEventSignature = Static<
  typeof MarkChatConversationReadActionSignaturesMessageEventSignatureSchema
>

export const MarkChatConversationReadActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: MarkChatConversationReadActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'MarkChatConversationReadActionSignatures' },
)

export type MarkChatConversationReadActionSignatures = Static<
  typeof MarkChatConversationReadActionSignaturesSchema
>

export const MarkChatConversationReadRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(MarkChatConversationReadActionSignaturesSchema, {
        description:
          'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
      }),
    ),
  },
  { ref: 'MarkChatConversationReadRequest' },
)

export type MarkChatConversationReadRequest = Static<typeof MarkChatConversationReadRequestSchema>

export const MarkChatConversationReadResponseDataSchema = Type.Object(
  { success: Type.Boolean({ description: 'Whether the conversation was marked read.' }) },
  { ref: 'MarkChatConversationReadResponseData' },
)

export type MarkChatConversationReadResponseData = Static<
  typeof MarkChatConversationReadResponseDataSchema
>

export const MarkChatConversationReadResponseSchema = Type.Object(
  {
    data: Type.Optional(MarkChatConversationReadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MarkChatConversationReadResponse' },
)

export type MarkChatConversationReadResponse = Static<typeof MarkChatConversationReadResponseSchema>

export const MarkChatConversationUnreadResponseDataSchema = Type.Object(
  { success: Type.Boolean({ description: 'Whether the conversation was marked unread.' }) },
  { ref: 'MarkChatConversationUnreadResponseData' },
)

export type MarkChatConversationUnreadResponseData = Static<
  typeof MarkChatConversationUnreadResponseDataSchema
>

export const MarkChatConversationUnreadResponseSchema = Type.Object(
  {
    data: Type.Optional(MarkChatConversationUnreadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MarkChatConversationUnreadResponse' },
)

export type MarkChatConversationUnreadResponse = Static<
  typeof MarkChatConversationUnreadResponseSchema
>

export const MediaIdSchema = Type.String({
  ref: 'MediaId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Media',
})

export type MediaId = Static<typeof MediaIdSchema>

export const MediaUploadRequestSchema = Type.Object(
  {
    additional_owners: Type.Optional(
      Type.String({ description: 'Comma-separated list of user IDs who can use this media.' }),
    ),
    media: Type.Union([Type.String(), Type.String()], {
      description:
        'The media file to upload: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
    }),
    media_category: Type.Union(
      [
        Type.Literal('tweet_image'),
        Type.Literal('tweet_video'),
        Type.Literal('tweet_gif'),
        Type.Literal('dm_image'),
        Type.Literal('dm_video'),
        Type.Literal('dm_gif'),
        Type.Literal('subtitles'),
      ],
      { description: 'The category of the media being uploaded.' },
    ),
  },
  { ref: 'MediaUploadRequest', additionalProperties: false },
)

export type MediaUploadRequest = Static<typeof MediaUploadRequestSchema>

export const MediaUploadResponseDataImageSchema = Type.Object(
  {
    h: Type.Optional(Type.Integer({ description: 'Height in pixels.' })),
    image_type: Type.Optional(Type.String({ description: 'MIME type of the uploaded image.' })),
    w: Type.Optional(Type.Integer({ description: 'Width in pixels.' })),
  },
  { ref: 'MediaUploadResponseDataImage', additionalProperties: false },
)

export type MediaUploadResponseDataImage = Static<typeof MediaUploadResponseDataImageSchema>

export const MediaUploadResponseDataProcessingInfoSchema = Type.Object(
  {
    check_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds to wait before polling status again.' }),
    ),
    progress_percent: Type.Optional(
      Type.Integer({ description: 'Processing completion percentage.' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'Processing state (pending, in_progress, failed, succeeded).' }),
    ),
  },
  { ref: 'MediaUploadResponseDataProcessingInfo', additionalProperties: false },
)

export type MediaUploadResponseDataProcessingInfo = Static<
  typeof MediaUploadResponseDataProcessingInfoSchema
>

export const MediaUploadResponseDataVideoSchema = Type.Object(
  { video_type: Type.Optional(Type.String({ description: 'MIME type of the processed video.' })) },
  { ref: 'MediaUploadResponseDataVideo', additionalProperties: false },
)

export type MediaUploadResponseDataVideo = Static<typeof MediaUploadResponseDataVideoSchema>

export const MediaUploadResponseDataSchema = Type.Object(
  {
    expires_after_secs: Type.Optional(
      Type.Integer({ description: 'Seconds until the upload session expires.' }),
    ),
    id: Type.String({ description: 'Unique identifier of the media.' }),
    image: Type.Optional(MediaUploadResponseDataImageSchema),
    media_key: Type.Optional(Type.String({ description: 'The media key for the uploaded media.' })),
    processing_info: Type.Optional(MediaUploadResponseDataProcessingInfoSchema),
    size: Type.Optional(Type.Integer({ description: 'Total size of the media in bytes.' })),
    video: Type.Optional(MediaUploadResponseDataVideoSchema),
  },
  { ref: 'MediaUploadResponseData' },
)

export type MediaUploadResponseData = Static<typeof MediaUploadResponseDataSchema>

export const MediaUploadResponseSchema = Type.Object(
  {
    data: Type.Optional(MediaUploadResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MediaUploadResponse' },
)

export type MediaUploadResponse = Static<typeof MediaUploadResponseSchema>

export const MuteBroadcastChatUserRequestSchema = Type.Object(
  {
    end_at_ms: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description: 'A chat message to remove while muting the user.',
      }),
    ),
    user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$', description: 'The user to mute.' }),
  },
  { ref: 'MuteBroadcastChatUserRequest', additionalProperties: false },
)

export type MuteBroadcastChatUserRequest = Static<typeof MuteBroadcastChatUserRequestSchema>

export const MuteBroadcastChatUserResponseDataSchema = Type.Object(
  { muted: Type.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }) },
  { ref: 'MuteBroadcastChatUserResponseData' },
)

export type MuteBroadcastChatUserResponseData = Static<
  typeof MuteBroadcastChatUserResponseDataSchema
>

export const MuteBroadcastChatUserResponseSchema = Type.Object(
  {
    data: Type.Optional(MuteBroadcastChatUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MuteBroadcastChatUserResponse' },
)

export type MuteBroadcastChatUserResponse = Static<typeof MuteBroadcastChatUserResponseSchema>

export const MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const MuteChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        MuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'MuteChatConversationActionSignaturesMessageEventSignature' },
)

export type MuteChatConversationActionSignaturesMessageEventSignature = Static<
  typeof MuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const MuteChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: MuteChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'MuteChatConversationActionSignatures' },
)

export type MuteChatConversationActionSignatures = Static<
  typeof MuteChatConversationActionSignaturesSchema
>

export const MuteChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(MuteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'MuteChatConversationRequest', additionalProperties: false },
)

export type MuteChatConversationRequest = Static<typeof MuteChatConversationRequestSchema>

export const MuteChatConversationResponseDataSchema = Type.Object(
  {
    muted: Type.Boolean({
      description: 'Whether the conversation is muted for the authenticated user.',
    }),
  },
  { ref: 'MuteChatConversationResponseData' },
)

export type MuteChatConversationResponseData = Static<typeof MuteChatConversationResponseDataSchema>

export const MuteChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(MuteChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MuteChatConversationResponse' },
)

export type MuteChatConversationResponse = Static<typeof MuteChatConversationResponseSchema>

export const MuteChatUserRequestSchema = Type.Object(
  {
    broadcast_id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]{1,24}$',
        description:
          "A broadcast whose host's chats the user is muted in. Required with `message_id`.",
      }),
    ),
    end_at_ms: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description:
          'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
      }),
    ),
    message_id: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,18}$',
        description: 'A chat message in `broadcast_id` to remove while muting the user.',
      }),
    ),
    user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$', description: 'The user to mute.' }),
  },
  { ref: 'MuteChatUserRequest', additionalProperties: false },
)

export type MuteChatUserRequest = Static<typeof MuteChatUserRequestSchema>

export const MuteChatUserResponseDataSchema = Type.Object(
  { muted: Type.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }) },
  { ref: 'MuteChatUserResponseData' },
)

export type MuteChatUserResponseData = Static<typeof MuteChatUserResponseDataSchema>

export const MuteChatUserResponseSchema = Type.Object(
  {
    data: Type.Optional(MuteChatUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MuteChatUserResponse' },
)

export type MuteChatUserResponse = Static<typeof MuteChatUserResponseSchema>

export const MuteUserRequestSchema = Type.Object(
  { target_user_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'MuteUserRequest', additionalProperties: false },
)

export type MuteUserRequest = Static<typeof MuteUserRequestSchema>

export const MuteUserResponseDataSchema = Type.Object(
  { muting: Type.Boolean({ description: 'Whether the source User is muting the target User.' }) },
  { ref: 'MuteUserResponseData' },
)

export type MuteUserResponseData = Static<typeof MuteUserResponseDataSchema>

export const MuteUserResponseSchema = Type.Object(
  {
    data: Type.Optional(MuteUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'MuteUserResponse' },
)

export type MuteUserResponse = Static<typeof MuteUserResponseSchema>

export const NoteInfoSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Union([
        Type.String({ description: 'How the noted Post was classified (snake_case).' }),
        Type.Null(),
      ]),
    ),
    misleading_tags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Reasons the noted Post may be misleading (snake_case).',
        }),
        Type.Null(),
      ]),
    ),
    post_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique identifier of the Post this note is about.' }),
        Type.Null(),
      ]),
    ),
    rating_status: Type.Optional(
      Type.Union([Type.String({ description: 'Current rating status of the note.' }), Type.Null()]),
    ),
    text: Type.Optional(
      Type.Union([Type.String({ description: 'The text of the Community Note.' }), Type.Null()]),
    ),
    trustworthy_sources: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the note cites trustworthy sources.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NoteInfo',
    description: "Details about the Community Note's content, classification and source.",
  },
)

export type NoteInfo = Static<typeof NoteInfoSchema>

export const NoteScoringStatusSchema = Type.Object(
  {
    has_access: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the caller has access to the scoring details.' }),
        Type.Null(),
      ]),
    ),
    rating_counts_per_model: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              model_name: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Name of the scoring model.' }),
                  Type.Null(),
                ]),
              ),
              value: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      negative_factor_bucket_counts: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              not_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              not_helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      neutral_factor_bucket_counts: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              not_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              not_helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      positive_factor_bucket_counts: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              not_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                              not_helpful_tag_counts: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object(
                                      {
                                        tag_count: Type.Optional(
                                          Type.Union([Type.Integer(), Type.Null()]),
                                        ),
                                        tag_name: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                      },
                                      { description: 'A tag and its count.' },
                                    ),
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              somewhat_helpful_count: Type.Optional(
                                Type.Union([Type.Integer(), Type.Null()]),
                              ),
                            },
                            { description: 'Helpfulness counts for one rating factor bucket.' },
                          ),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'Per-factor bucket counts for a scoring model.' },
                  ),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'Rating counts for one scoring model.' },
          ),
          { description: 'Rating counts broken down per scoring model.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NoteScoringStatus', description: 'Per-model scoring breakdown for the Community Note.' },
)

export type NoteScoringStatus = Static<typeof NoteScoringStatusSchema>

export const NoteTestResultSchema = Type.Object(
  {
    evaluation_outcome: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              evaluator_score_bucket: Type.String({
                description: 'The score bucket the evaluator assigned.',
              }),
              evaluator_type: Type.String({
                description: 'The type of evaluator that produced this outcome.',
              }),
            },
            { description: "A single evaluator's outcome for a Community Note." },
          ),
          { description: 'Per-evaluator outcomes for the note.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NoteTestResult',
    description: 'AI evaluation results for the Community Note (returned in test mode).',
  },
)

export type NoteTestResult = Static<typeof NoteTestResultSchema>

export const NoteSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    info: Type.Optional(NoteInfoSchema),
    scoring_status: Type.Optional(NoteScoringStatusSchema),
    status: Type.Optional(Type.String()),
    test_result: Type.Optional(NoteTestResultSchema),
  },
  { ref: 'Note' },
)

export type Note = Static<typeof NoteSchema>

export const NoteIdSchema = Type.String({
  ref: 'NoteId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a Note',
})

export type NoteId = Static<typeof NoteIdSchema>

export const PinListRequestSchema = Type.Object(
  { list_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'PinListRequest', additionalProperties: false },
)

export type PinListRequest = Static<typeof PinListRequestSchema>

export const PinListResponseDataSchema = Type.Object(
  {
    pinned: Type.Boolean({
      description: 'Indicates whether the List is pinned by the authenticated user.',
    }),
  },
  { ref: 'PinListResponseData' },
)

export type PinListResponseData = Static<typeof PinListResponseDataSchema>

export const PinListResponseSchema = Type.Object(
  {
    data: Type.Optional(PinListResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'PinListResponse' },
)

export type PinListResponse = Static<typeof PinListResponseSchema>

export const PostComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    quote_tweet_id: Type.Optional(PostIdSchema),
    tweet: Type.Object({ author_id: UserIdSchema, id: PostIdSchema }),
  },
  { ref: 'PostComplianceSchema' },
)

export type PostComplianceSchema = Static<typeof PostComplianceSchemaSchema>

export const PostDeleteComplianceSchemaSchema = Type.Object(
  { delete: PostComplianceSchemaSchema },
  { ref: 'PostDeleteComplianceSchema' },
)

export type PostDeleteComplianceSchema = Static<typeof PostDeleteComplianceSchemaSchema>

export const PostTakedownComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    quote_tweet_id: Type.Optional(PostIdSchema),
    tweet: Type.Object({ author_id: UserIdSchema, id: PostIdSchema }),
    withheld_in_countries: Type.Array(CountryCodeSchema, { minItems: 1 }),
  },
  { ref: 'PostTakedownComplianceSchema' },
)

export type PostTakedownComplianceSchema = Static<typeof PostTakedownComplianceSchemaSchema>

export const PostWithheldComplianceSchemaSchema = Type.Object(
  { withheld: PostTakedownComplianceSchemaSchema },
  { ref: 'PostWithheldComplianceSchema' },
)

export type PostWithheldComplianceSchema = Static<typeof PostWithheldComplianceSchemaSchema>

export const PostDropComplianceSchemaSchema = Type.Object(
  { drop: PostComplianceSchemaSchema },
  { ref: 'PostDropComplianceSchema' },
)

export type PostDropComplianceSchema = Static<typeof PostDropComplianceSchemaSchema>

export const PostUndropComplianceSchemaSchema = Type.Object(
  { undrop: PostComplianceSchemaSchema },
  { ref: 'PostUndropComplianceSchema' },
)

export type PostUndropComplianceSchema = Static<typeof PostUndropComplianceSchemaSchema>

export const PostEditComplianceObjectSchemaSchema = Type.Object(
  {
    edit_tweet_ids: Type.Array(PostIdSchema, { minItems: 1 }),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    initial_tweet_id: PostIdSchema,
    tweet: Type.Object({ id: PostIdSchema }),
  },
  { ref: 'PostEditComplianceObjectSchema' },
)

export type PostEditComplianceObjectSchema = Static<typeof PostEditComplianceObjectSchemaSchema>

export const PostEditComplianceSchemaSchema = Type.Object(
  { tweet_edit: PostEditComplianceObjectSchemaSchema },
  { ref: 'PostEditComplianceSchema' },
)

export type PostEditComplianceSchema = Static<typeof PostEditComplianceSchemaSchema>

export const PostComplianceDataSchema = Type.Union(
  [
    PostDeleteComplianceSchemaSchema,
    PostWithheldComplianceSchemaSchema,
    PostDropComplianceSchemaSchema,
    PostUndropComplianceSchemaSchema,
    PostEditComplianceSchemaSchema,
  ],
  { ref: 'PostComplianceData', description: 'Tweet compliance data.' },
)

export type PostComplianceData = Static<typeof PostComplianceDataSchema>

export const PostNoticeSchema = Type.Object(
  {
    application: Type.String({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
    details: Type.Optional(Type.String({ description: 'Information shown on the Tweet label' })),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    event_type: Type.String({
      description: 'The type of label on the Tweet',
      examples: ['misleading'],
    }),
    extended_details_url: Type.Optional(
      Type.String({ description: 'Link to more information about this kind of label' }),
    ),
    label_title: Type.Optional(Type.String({ description: 'Title/header of the Tweet label' })),
    tweet: Type.Object({ author_id: UserIdSchema, id: PostIdSchema }),
  },
  { ref: 'PostNotice' },
)

export type PostNotice = Static<typeof PostNoticeSchema>

export const PostNoticeSchemaSchema = Type.Object(
  { public_tweet_notice: PostNoticeSchema },
  { ref: 'PostNoticeSchema' },
)

export type PostNoticeSchema = Static<typeof PostNoticeSchemaSchema>

export const PostUnviewableSchema = Type.Object(
  {
    application: Type.String({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    tweet: Type.Object({ author_id: UserIdSchema, id: PostIdSchema }),
  },
  { ref: 'PostUnviewable' },
)

export type PostUnviewable = Static<typeof PostUnviewableSchema>

export const PostUnviewableSchemaSchema = Type.Object(
  { public_tweet_unviewable: PostUnviewableSchema },
  { ref: 'PostUnviewableSchema' },
)

export type PostUnviewableSchema = Static<typeof PostUnviewableSchemaSchema>

export const PostLabelDataSchema = Type.Union(
  [PostNoticeSchemaSchema, PostUnviewableSchemaSchema],
  { ref: 'PostLabelData', description: 'Tweet label data.' },
)

export type PostLabelData = Static<typeof PostLabelDataSchema>

export const PublicKeyIdSchema = Type.String({
  ref: 'PublicKeyId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a PublicKey',
})

export type PublicKeyId = Static<typeof PublicKeyIdSchema>

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'RejectChatGroupAdminRequestActionSignaturesMessageEventSignature' },
)

export type RejectChatGroupAdminRequestActionSignaturesMessageEventSignature = Static<
  typeof RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupAdminRequestActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: RejectChatGroupAdminRequestActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'RejectChatGroupAdminRequestActionSignatures' },
)

export type RejectChatGroupAdminRequestActionSignatures = Static<
  typeof RejectChatGroupAdminRequestActionSignaturesSchema
>

export const RejectChatGroupAdminRequestRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(RejectChatGroupAdminRequestActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'RejectChatGroupAdminRequestRequest', additionalProperties: false },
)

export type RejectChatGroupAdminRequestRequest = Static<
  typeof RejectChatGroupAdminRequestRequestSchema
>

export const RejectChatGroupAdminRequestResponseDataSchema = Type.Object(
  { rejected: Type.Boolean({ description: 'Whether the admin request was rejected.' }) },
  { ref: 'RejectChatGroupAdminRequestResponseData' },
)

export type RejectChatGroupAdminRequestResponseData = Static<
  typeof RejectChatGroupAdminRequestResponseDataSchema
>

export const RejectChatGroupAdminRequestResponseSchema = Type.Object(
  {
    data: Type.Optional(RejectChatGroupAdminRequestResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RejectChatGroupAdminRequestResponse' },
)

export type RejectChatGroupAdminRequestResponse = Static<
  typeof RejectChatGroupAdminRequestResponseSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature' },
)

export type RejectChatGroupJoinRequestsActionSignaturesMessageEventSignature = Static<
  typeof RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema
>

export const RejectChatGroupJoinRequestsActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: RejectChatGroupJoinRequestsActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'RejectChatGroupJoinRequestsActionSignatures' },
)

export type RejectChatGroupJoinRequestsActionSignatures = Static<
  typeof RejectChatGroupJoinRequestsActionSignaturesSchema
>

export const RejectChatGroupJoinRequestsRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(RejectChatGroupJoinRequestsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of user IDs whose join requests to reject.',
    }),
  },
  { ref: 'RejectChatGroupJoinRequestsRequest', additionalProperties: false },
)

export type RejectChatGroupJoinRequestsRequest = Static<
  typeof RejectChatGroupJoinRequestsRequestSchema
>

export const RejectChatGroupJoinRequestsResponseDataSchema = Type.Object(
  { rejected: Type.Boolean({ description: 'Whether the join requests were rejected.' }) },
  { ref: 'RejectChatGroupJoinRequestsResponseData' },
)

export type RejectChatGroupJoinRequestsResponseData = Static<
  typeof RejectChatGroupJoinRequestsResponseDataSchema
>

export const RejectChatGroupJoinRequestsResponseSchema = Type.Object(
  {
    data: Type.Optional(RejectChatGroupJoinRequestsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RejectChatGroupJoinRequestsResponse' },
)

export type RejectChatGroupJoinRequestsResponse = Static<
  typeof RejectChatGroupJoinRequestsResponseSchema
>

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        RemoveChatGroupAdminsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'RemoveChatGroupAdminsActionSignaturesMessageEventSignature' },
)

export type RemoveChatGroupAdminsActionSignaturesMessageEventSignature = Static<
  typeof RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupAdminsActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: RemoveChatGroupAdminsActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'RemoveChatGroupAdminsActionSignatures' },
)

export type RemoveChatGroupAdminsActionSignatures = Static<
  typeof RemoveChatGroupAdminsActionSignaturesSchema
>

export const RemoveChatGroupAdminsRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(RemoveChatGroupAdminsActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    user_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
      minItems: 1,
      description: 'List of admin user IDs to revoke admin rights from.',
    }),
  },
  { ref: 'RemoveChatGroupAdminsRequest', additionalProperties: false },
)

export type RemoveChatGroupAdminsRequest = Static<typeof RemoveChatGroupAdminsRequestSchema>

export const RemoveChatGroupAdminsResponseDataSchema = Type.Object(
  { removed: Type.Boolean({ description: 'Whether the admins were removed.' }) },
  { ref: 'RemoveChatGroupAdminsResponseData' },
)

export type RemoveChatGroupAdminsResponseData = Static<
  typeof RemoveChatGroupAdminsResponseDataSchema
>

export const RemoveChatGroupAdminsResponseSchema = Type.Object(
  {
    data: Type.Optional(RemoveChatGroupAdminsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RemoveChatGroupAdminsResponse' },
)

export type RemoveChatGroupAdminsResponse = Static<typeof RemoveChatGroupAdminsResponseSchema>

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        RemoveChatGroupMembersActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'RemoveChatGroupMembersActionSignaturesMessageEventSignature' },
)

export type RemoveChatGroupMembersActionSignaturesMessageEventSignature = Static<
  typeof RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema
>

export const RemoveChatGroupMembersActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: RemoveChatGroupMembersActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'RemoveChatGroupMembersActionSignatures' },
)

export type RemoveChatGroupMembersActionSignatures = Static<
  typeof RemoveChatGroupMembersActionSignaturesSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema =
  Type.Object(
    {
      encrypted_conversation_key: Type.String({
        description: "Conversation key encrypted with this participant's public key.",
      }),
      public_key_version: Type.String({
        description: "Version of the participant's public key used for encryption.",
      }),
      user_id: Type.String({ description: 'Participant user ID.' }),
    },
    { ref: 'RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys' },
  )

export type RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeys = Static<
  typeof RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema = Type.Object(
  {
    base64_encoded_encrypted_edit_message_key: Type.Optional(
      Type.String({
        description:
          "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
      }),
    ),
    base64_encoded_encrypted_message_key: Type.Optional(
      Type.String({
        description:
          'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
      }),
    ),
    base64_encoded_encrypted_pmk: Type.Optional(
      Type.String({
        description:
          'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
      }),
    ),
    message_sequence_id: Type.String({
      description: 'Sequence ID of the message the key belongs to.',
    }),
    pme_sequence_id: Type.Optional(
      Type.String({ description: "Sequence ID of the key's origin event." }),
    ),
  },
  { ref: 'RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle' },
)

export type RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundle = Static<
  typeof RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema
>

export const RemoveChatGroupMembersGroupKeyRotationDataSchema = Type.Object(
  {
    base64_encoded_key_rotation: Type.Optional(
      Type.String({ description: 'Base64-encoded key rotation payload.' }),
    ),
    conversation_key_version: Type.Optional(
      Type.String({ description: 'Version of the new rotated conversation key.' }),
    ),
    conversation_participant_keys: Type.Optional(
      Type.Array(RemoveChatGroupMembersGroupKeyRotationDataConversationParticipantKeysSchema, {
        description: 'Encrypted conversation keys for each participant.',
      }),
    ),
    encrypted_avatar: Type.Optional(
      Type.String({ description: 'Re-encrypted group avatar with new conversation key.' }),
    ),
    encrypted_description: Type.Optional(
      Type.String({ description: 'Re-encrypted group description with new conversation key.' }),
    ),
    encrypted_title: Type.Optional(
      Type.String({ description: 'Re-encrypted group title with new conversation key.' }),
    ),
    rotated_pmk_bundle: Type.Optional(
      Type.Array(RemoveChatGroupMembersGroupKeyRotationDataRotatedPmkBundleSchema, {
        description: 'Pin keys re-wrapped with the rotated conversation key.',
      }),
    ),
  },
  { ref: 'RemoveChatGroupMembersGroupKeyRotationData' },
)

export type RemoveChatGroupMembersGroupKeyRotationData = Static<
  typeof RemoveChatGroupMembersGroupKeyRotationDataSchema
>

export const RemoveChatGroupMembersRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(RemoveChatGroupMembersActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    group_key_rotation_data: Type.Optional(RemoveChatGroupMembersGroupKeyRotationDataSchema),
    user_ids: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of user IDs to remove from the group conversation.',
    }),
  },
  { ref: 'RemoveChatGroupMembersRequest' },
)

export type RemoveChatGroupMembersRequest = Static<typeof RemoveChatGroupMembersRequestSchema>

export const RemoveChatGroupMembersResponseDataSchema = Type.Object(
  { removed: Type.Boolean({ description: 'Whether the members were removed.' }) },
  { ref: 'RemoveChatGroupMembersResponseData' },
)

export type RemoveChatGroupMembersResponseData = Static<
  typeof RemoveChatGroupMembersResponseDataSchema
>

export const RemoveChatGroupMembersResponseSchema = Type.Object(
  {
    data: Type.Optional(RemoveChatGroupMembersResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RemoveChatGroupMembersResponse' },
)

export type RemoveChatGroupMembersResponse = Static<typeof RemoveChatGroupMembersResponseSchema>

export const RemoveChatModeratorResponseDataSchema = Type.Object(
  {
    moderator_user_ids: Type.Array(Type.String(), {
      description: 'The user IDs currently appointed as chat moderators.',
    }),
  },
  { ref: 'RemoveChatModeratorResponseData' },
)

export type RemoveChatModeratorResponseData = Static<typeof RemoveChatModeratorResponseDataSchema>

export const RemoveChatModeratorResponseSchema = Type.Object(
  {
    data: Type.Optional(RemoveChatModeratorResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RemoveChatModeratorResponse' },
)

export type RemoveChatModeratorResponse = Static<typeof RemoveChatModeratorResponseSchema>

export const RemoveListsMemberByUserIdResponseDataSchema = Type.Object(
  {
    is_member: Type.Boolean({ description: 'Indicates whether the user is a member of the List.' }),
  },
  { ref: 'RemoveListsMemberByUserIdResponseData' },
)

export type RemoveListsMemberByUserIdResponseData = Static<
  typeof RemoveListsMemberByUserIdResponseDataSchema
>

export const RemoveListsMemberByUserIdResponseSchema = Type.Object(
  {
    data: Type.Optional(RemoveListsMemberByUserIdResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RemoveListsMemberByUserIdResponse' },
)

export type RemoveListsMemberByUserIdResponse = Static<
  typeof RemoveListsMemberByUserIdResponseSchema
>

export const RemoveMediaFromLibraryRequestSchema = Type.Object(
  {},
  { ref: 'RemoveMediaFromLibraryRequest' },
)

export type RemoveMediaFromLibraryRequest = Static<typeof RemoveMediaFromLibraryRequestSchema>

export const RemoveMediaFromLibraryResponseDataSchema = Type.Object(
  { deleted: Type.Boolean({ description: 'Whether the library item was removed.' }) },
  { ref: 'RemoveMediaFromLibraryResponseData' },
)

export type RemoveMediaFromLibraryResponseData = Static<
  typeof RemoveMediaFromLibraryResponseDataSchema
>

export const RemoveMediaFromLibraryResponseSchema = Type.Object(
  {
    data: Type.Optional(RemoveMediaFromLibraryResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RemoveMediaFromLibraryResponse' },
)

export type RemoveMediaFromLibraryResponse = Static<typeof RemoveMediaFromLibraryResponseSchema>

export const RepostPostRequestSchema = Type.Object(
  { tweet_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'RepostPostRequest', additionalProperties: false },
)

export type RepostPostRequest = Static<typeof RepostPostRequestSchema>

export const RepostPostResponseDataSchema = Type.Object(
  {
    rest_id: Type.String({ description: 'The ID of the reposted Post.' }),
    retweeted: Type.Boolean({ description: 'Indicates whether the user reposted the Post.' }),
  },
  { ref: 'RepostPostResponseData' },
)

export type RepostPostResponseData = Static<typeof RepostPostResponseDataSchema>

export const RepostPostResponseSchema = Type.Object(
  {
    data: Type.Optional(RepostPostResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RepostPostResponse' },
)

export type RepostPostResponse = Static<typeof RepostPostResponseSchema>

export const RespondToScheduledCallRequestSchema = Type.Object(
  {
    occurrence_start_time: Type.Optional(
      Type.String({
        pattern:
          '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(\\.\\d{1,9})?(Z|[+-]([01]\\d|2[0-3]):[0-5]\\d)$',
        description:
          'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
      }),
    ),
    response: Type.Union(
      [Type.Literal('accepted'), Type.Literal('declined'), Type.Literal('tentative')],
      { description: 'The answer to the invitation.' },
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('this'), Type.Literal('this_and_following')], {
        description:
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
      }),
    ),
  },
  { ref: 'RespondToScheduledCallRequest', additionalProperties: false },
)

export type RespondToScheduledCallRequest = Static<typeof RespondToScheduledCallRequestSchema>

export const RespondToScheduledCallResponseDataSchema = Type.Object(
  { response: Type.Optional(Type.String({ description: 'The answer now on the invitation.' })) },
  { ref: 'RespondToScheduledCallResponseData', additionalProperties: false },
)

export type RespondToScheduledCallResponseData = Static<
  typeof RespondToScheduledCallResponseDataSchema
>

export const RespondToScheduledCallResponseSchema = Type.Object(
  {
    data: Type.Optional(RespondToScheduledCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RespondToScheduledCallResponse' },
)

export type RespondToScheduledCallResponse = Static<typeof RespondToScheduledCallResponseSchema>

export const RevokeBotTokenResponseDataSchema = Type.Object(
  { revoked: Type.Boolean({ description: "Whether the bot's token was revoked." }) },
  { ref: 'RevokeBotTokenResponseData' },
)

export type RevokeBotTokenResponseData = Static<typeof RevokeBotTokenResponseDataSchema>

export const RevokeBotTokenResponseSchema = Type.Object(
  {
    data: Type.Optional(RevokeBotTokenResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RevokeBotTokenResponse' },
)

export type RevokeBotTokenResponse = Static<typeof RevokeBotTokenResponseSchema>

export const RotateBotTokenRequestSchema = Type.Object(
  {
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
      }),
    ),
  },
  { ref: 'RotateBotTokenRequest', additionalProperties: false },
)

export type RotateBotTokenRequest = Static<typeof RotateBotTokenRequestSchema>

export const RotateBotTokenResponseDataSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: "Unique identifier of the bot's User account.",
    }),
    name: Type.Optional(
      Type.String({ description: "The bot's display name. May be absent for an org-only bot." }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'Scopes granted to the new bearer token.' }),
    ),
    token: Type.String({
      description:
        "The bot's new bearer token. Returned exactly once; store it securely. Every previously issued token for this bot is invalidated.",
    }),
    token_expires_at_ms: Type.Optional(
      Type.Integer({ description: 'Expiry of the new bearer token, in epoch milliseconds.' }),
    ),
    username: Type.Optional(
      Type.String({
        description: "The bot's X handle (screen name). May be absent for an org-only bot.",
      }),
    ),
  },
  { ref: 'RotateBotTokenResponseData' },
)

export type RotateBotTokenResponseData = Static<typeof RotateBotTokenResponseDataSchema>

export const RotateBotTokenResponseSchema = Type.Object(
  {
    data: Type.Optional(RotateBotTokenResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'RotateBotTokenResponse' },
)

export type RotateBotTokenResponse = Static<typeof RotateBotTokenResponseSchema>

export const RuleIdSchema = Type.String({
  ref: 'RuleId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of this rule.',
  examples: ['120897978112909812'],
})

export type RuleId = Static<typeof RuleIdSchema>

export const RuleTagSchema = Type.String({
  ref: 'RuleTag',
  description: 'A tag meant for the labeling of user provided rules.',
  examples: ['Non-retweeted coffee Posts'],
})

export type RuleTag = Static<typeof RuleTagSchema>

export const RulesCountAllProjectClientAppsSchema = Type.Array(
  Type.Object(
    {
      client_app_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'Unique identifier of the client application.' }),
          Type.Null(),
        ]),
      ),
      rule_count: Type.Integer({
        description: 'Number of rules configured for the client application.',
      }),
    },
    { description: 'A count of filtered-stream rules for a single client application.' },
  ),
  { ref: 'RulesCountAllProjectClientApps' },
)

export type RulesCountAllProjectClientApps = Static<typeof RulesCountAllProjectClientAppsSchema>

export const RulesCountClientAppRulesCountSchema = Type.Object(
  {
    client_app_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique identifier of the client application.' }),
        Type.Null(),
      ]),
    ),
    rule_count: Type.Integer({
      description: 'Number of rules configured for the client application.',
    }),
  },
  {
    ref: 'RulesCountClientAppRulesCount',
    description: 'A count of filtered-stream rules for a single client application.',
  },
)

export type RulesCountClientAppRulesCount = Static<typeof RulesCountClientAppRulesCountSchema>

export const RulesCountSchema = Type.Object(
  {
    all_project_client_apps: Type.Optional(RulesCountAllProjectClientAppsSchema),
    cap_per_client_app: Type.Optional(Type.String()),
    cap_per_project: Type.Optional(Type.String()),
    client_app_rules_count: Type.Optional(RulesCountClientAppRulesCountSchema),
    project_rules_count: Type.Optional(Type.String()),
  },
  { ref: 'RulesCount' },
)

export type RulesCount = Static<typeof RulesCountSchema>

export const ScheduleCallRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ maxLength: 1000, description: 'What the call is about.' }),
    ),
    duration_minutes: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 44640,
        description: 'How long the call lasts, in minutes. Defaults to 30; at most 31 days.',
      }),
    ),
    invitee_ids: Type.Optional(
      Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
        maxItems: 25,
        description: 'X user ids of the people to invite.',
      }),
    ),
    notify_invitees: Type.Optional(
      Type.Boolean({
        description: 'Whether invitees get an email about the call. Defaults to true.',
      }),
    ),
    recurrence: Type.Optional(
      Type.String({
        maxLength: 500,
        description:
          'RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO; the RRULE: prefix is optional.',
      }),
    ),
    start_time: Type.String({
      pattern:
        '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(\\.\\d{1,9})?(Z|[+-]([01]\\d|2[0-3]):[0-5]\\d)$',
      description: 'When the call starts (RFC 3339); not in the past.',
    }),
    time_zone: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'IANA time zone the recurrence follows, such as America/Los_Angeles.',
      }),
    ),
    title: Type.Optional(Type.String({ maxLength: 100, description: 'Title invitees see.' })),
  },
  { ref: 'ScheduleCallRequest', additionalProperties: false },
)

export type ScheduleCallRequest = Static<typeof ScheduleCallRequestSchema>

export const ScheduleCallResponseDataInviteesSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'X user id of the invitee.' })),
    response: Type.Optional(
      Type.String({ description: 'accepted, declined, tentative, or none for no answer yet.' }),
    ),
  },
  { ref: 'ScheduleCallResponseDataInvitees', additionalProperties: false },
)

export type ScheduleCallResponseDataInvitees = Static<typeof ScheduleCallResponseDataInviteesSchema>

export const ScheduleCallResponseDataSchema = Type.Object(
  {
    calendar: Type.Optional(
      Type.String({
        description:
          'Where the call lives: x (X Calls), or outlook for a Microsoft Outlook calendar the user linked to X, whose calls are changed there.',
      }),
    ),
    call_id: Type.Optional(
      Type.String({ description: 'The X call people join; also its join secret.' }),
    ),
    description: Type.Optional(Type.String({ description: 'What the call is about.' })),
    end_time: Type.Optional(Type.String({ description: 'End of this occurrence (RFC 3339).' })),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the scheduled call: what PUT, DELETE and rsvp take. Calls on linked calendars have none.',
      }),
    ),
    invitees: Type.Optional(
      Type.Array(ScheduleCallResponseDataInviteesSchema, {
        description: 'Everyone invited, except the organizer. Not set for linked calendars.',
      }),
    ),
    join_url: Type.Optional(
      Type.String({ description: 'Link people open to join the call on X.' }),
    ),
    occurrence_start_time: Type.Optional(
      Type.String({
        description:
          "For a recurring call, this occurrence's original start (RFC 3339): pass it as occurrence_start_time to change, cancel or answer just this occurrence.",
      }),
    ),
    organizer_id: Type.Optional(Type.String({ description: "X user id of the call's organizer." })),
    recurrence: Type.Optional(
      Type.String({
        description: 'RFC 5545 RRULE the call repeats by, such as FREQ=WEEKLY;BYDAY=MO.',
      }),
    ),
    start_time: Type.Optional(Type.String({ description: 'Start of this occurrence (RFC 3339).' })),
    status: Type.Optional(
      Type.String({ description: 'scheduled, or cancelled for a cancelled occurrence.' }),
    ),
    time_zone: Type.Optional(
      Type.String({ description: 'IANA time zone the recurrence follows.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the call.' })),
  },
  { ref: 'ScheduleCallResponseData', additionalProperties: false },
)

export type ScheduleCallResponseData = Static<typeof ScheduleCallResponseDataSchema>

export const ScheduleCallResponseSchema = Type.Object(
  {
    data: Type.Optional(ScheduleCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ScheduleCallResponse' },
)

export type ScheduleCallResponse = Static<typeof ScheduleCallResponseSchema>

export const SearchCommunitiesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(CommunitySchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchCommunitiesResponse' },
)

export type SearchCommunitiesResponse = Static<typeof SearchCommunitiesResponseSchema>

export const SearchCommunityNotesWrittenResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(NoteSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchCommunityNotesWrittenResponse' },
)

export type SearchCommunityNotesWrittenResponse = Static<
  typeof SearchCommunityNotesWrittenResponseSchema
>

export const SearchEligiblePostsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchEligiblePostsResponse' },
)

export type SearchEligiblePostsResponse = Static<typeof SearchEligiblePostsResponseSchema>

export const SearchNewsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(NewsSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchNewsResponse' },
)

export type SearchNewsResponse = Static<typeof SearchNewsResponseSchema>

export const SearchPostsAllResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(Type.String({ description: 'Most recent ID in the data array.' })),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        oldest_id: Type.Optional(Type.String({ description: 'Oldest ID in the data array.' })),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchPostsAllResponse' },
)

export type SearchPostsAllResponse = Static<typeof SearchPostsAllResponseSchema>

export const SearchPostsRecentResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PostSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(Type.String({ description: 'Most recent ID in the data array.' })),
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        oldest_id: Type.Optional(Type.String({ description: 'Oldest ID in the data array.' })),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchPostsRecentResponse' },
)

export type SearchPostsRecentResponse = Static<typeof SearchPostsRecentResponseSchema>

export const SearchSpacesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        result_count: Type.Optional(
          Type.Integer({ description: 'Number of items in the data array.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchSpacesResponse' },
)

export type SearchSpacesResponse = Static<typeof SearchSpacesResponseSchema>

export const SearchUsersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(
          Type.String({ description: 'Pagination token for the next page of results.' }),
        ),
        previous_token: Type.Optional(
          Type.String({ description: 'Pagination token for the previous page of results.' }),
        ),
      }),
    ),
  },
  { ref: 'SearchUsersResponse' },
)

export type SearchUsersResponse = Static<typeof SearchUsersResponseSchema>

export const SendBroadcastChatRequestSchema = Type.Object(
  {
    relay_source: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
      }),
    ),
    relay_user: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
      }),
    ),
    reply_to: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Message id to reply to, returned as timestamp when sent.',
      }),
    ),
    text: Type.String({ minLength: 1, maxLength: 140, description: 'The chat message text.' }),
  },
  { ref: 'SendBroadcastChatRequest', additionalProperties: false },
)

export type SendBroadcastChatRequest = Static<typeof SendBroadcastChatRequestSchema>

export const SendBroadcastChatResponseDataSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Whether the chat message was sent.' }),
    timestamp: Type.String({ description: 'Server timestamp of the message, in nanoseconds.' }),
  },
  { ref: 'SendBroadcastChatResponseData' },
)

export type SendBroadcastChatResponseData = Static<typeof SendBroadcastChatResponseDataSchema>

export const SendBroadcastChatResponseSchema = Type.Object(
  {
    data: Type.Optional(SendBroadcastChatResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'SendBroadcastChatResponse' },
)

export type SendBroadcastChatResponse = Static<typeof SendBroadcastChatResponseSchema>

export const SendChatMessageContentMessageSchema = Type.Object(
  { text: Type.String({ minLength: 1, description: 'Text of the message.' }) },
  { ref: 'SendChatMessageContentMessage', additionalProperties: false },
)

export type SendChatMessageContentMessage = Static<typeof SendChatMessageContentMessageSchema>

export const SendChatMessageContentReactionAddSchema = Type.Object(
  {
    emoji: Type.String({ minLength: 1, description: 'Emoji of the reaction.' }),
    event_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the message event the reaction is on.',
    }),
  },
  { ref: 'SendChatMessageContentReactionAdd', additionalProperties: false },
)

export type SendChatMessageContentReactionAdd = Static<
  typeof SendChatMessageContentReactionAddSchema
>

export const SendChatMessageContentReactionRemoveSchema = Type.Object(
  {
    emoji: Type.String({ minLength: 1, description: 'Emoji of the reaction.' }),
    event_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'ID of the message event the reaction is on.',
    }),
  },
  { ref: 'SendChatMessageContentReactionRemove', additionalProperties: false },
)

export type SendChatMessageContentReactionRemove = Static<
  typeof SendChatMessageContentReactionRemoveSchema
>

export const SendChatMessageContentSchema = Type.Object(
  {
    message: Type.Optional(SendChatMessageContentMessageSchema),
    reaction_add: Type.Optional(SendChatMessageContentReactionAddSchema),
    reaction_remove: Type.Optional(SendChatMessageContentReactionRemoveSchema),
  },
  { ref: 'SendChatMessageContent', additionalProperties: false },
)

export type SendChatMessageContent = Static<typeof SendChatMessageContentSchema>

export const SendChatMessageRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'SendChatMessageRequest',
  description: 'At least one of `encoded_message_create_event`, `content` is required.',
})

export type SendChatMessageRequest = Static<typeof SendChatMessageRequestSchema>

export const SendChatMessageResponseDataSchema = Type.Object(
  {
    encoded_message_event: Type.String({
      description: 'Base64-encoded Thrift message event for the sent message.',
    }),
  },
  { ref: 'SendChatMessageResponseData' },
)

export type SendChatMessageResponseData = Static<typeof SendChatMessageResponseDataSchema>

export const SendChatMessageResponseSchema = Type.Object(
  {
    data: Type.Optional(SendChatMessageResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'SendChatMessageResponse' },
)

export type SendChatMessageResponse = Static<typeof SendChatMessageResponseSchema>

export const SendChatTypingIndicatorResponseDataSchema = Type.Object(
  { success: Type.Boolean({ description: 'Whether the typing indicator was sent.' }) },
  { ref: 'SendChatTypingIndicatorResponseData' },
)

export type SendChatTypingIndicatorResponseData = Static<
  typeof SendChatTypingIndicatorResponseDataSchema
>

export const SendChatTypingIndicatorResponseSchema = Type.Object(
  {
    data: Type.Optional(SendChatTypingIndicatorResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'SendChatTypingIndicatorResponse' },
)

export type SendChatTypingIndicatorResponse = Static<typeof SendChatTypingIndicatorResponseSchema>

export const StreamLabelsComplianceResponseSchema = Type.Union(
  [
    Type.Object({ data: PostLabelDataSchema }, { description: 'Tweet Label event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'StreamLabelsComplianceResponse', description: 'Tweet label stream events.' },
)

export type StreamLabelsComplianceResponse = Static<typeof StreamLabelsComplianceResponseSchema>

export const StreamLikesComplianceResponseSchema = Type.Union(
  [
    Type.Object({ data: LikeComplianceSchemaSchema }, { description: 'Compliance event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'StreamLikesComplianceResponse', description: 'Likes compliance stream events.' },
)

export type StreamLikesComplianceResponse = Static<typeof StreamLikesComplianceResponseSchema>

export const StreamLikesFirehoseResponseSchema = Type.Object(
  {
    data: Type.Optional(LikeWithPostAuthorSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamLikesFirehoseResponse' },
)

export type StreamLikesFirehoseResponse = Static<typeof StreamLikesFirehoseResponseSchema>

export const StreamLikesSample10ResponseSchema = Type.Object(
  {
    data: Type.Optional(LikeWithPostAuthorSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamLikesSample10Response' },
)

export type StreamLikesSample10Response = Static<typeof StreamLikesSample10ResponseSchema>

export const StreamPostsComplianceResponseSchema = Type.Union(
  [
    Type.Object({ data: PostComplianceDataSchema }, { description: 'Compliance event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'StreamPostsComplianceResponse', description: 'Tweet compliance stream events.' },
)

export type StreamPostsComplianceResponse = Static<typeof StreamPostsComplianceResponseSchema>

export const StreamPostsFirehoseEnResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsFirehoseEnResponse' },
)

export type StreamPostsFirehoseEnResponse = Static<typeof StreamPostsFirehoseEnResponseSchema>

export const StreamPostsFirehoseJaResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsFirehoseJaResponse' },
)

export type StreamPostsFirehoseJaResponse = Static<typeof StreamPostsFirehoseJaResponseSchema>

export const StreamPostsFirehoseKoResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsFirehoseKoResponse' },
)

export type StreamPostsFirehoseKoResponse = Static<typeof StreamPostsFirehoseKoResponseSchema>

export const StreamPostsFirehosePtResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsFirehosePtResponse' },
)

export type StreamPostsFirehosePtResponse = Static<typeof StreamPostsFirehosePtResponseSchema>

export const StreamPostsFirehoseResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsFirehoseResponse' },
)

export type StreamPostsFirehoseResponse = Static<typeof StreamPostsFirehoseResponseSchema>

export const StreamPostsResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    matching_rules: Type.Optional(
      Type.Array(Type.Object({ id: RuleIdSchema, tag: Type.Optional(RuleTagSchema) }), {
        description: 'The list of rules which matched the Tweet',
      }),
    ),
  },
  {
    ref: 'StreamPostsResponse',
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  },
)

export type StreamPostsResponse = Static<typeof StreamPostsResponseSchema>

export const StreamPostsSample10ResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsSample10Response' },
)

export type StreamPostsSample10Response = Static<typeof StreamPostsSample10ResponseSchema>

export const StreamPostsSampleResponseSchema = Type.Object(
  {
    data: Type.Optional(PostSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamPostsSampleResponse' },
)

export type StreamPostsSampleResponse = Static<typeof StreamPostsSampleResponseSchema>

export const UserComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserComplianceSchema' },
)

export type UserComplianceSchema = Static<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = Type.Object(
  { user_protect: UserComplianceSchemaSchema },
  { ref: 'UserProtectComplianceSchema' },
)

export type UserProtectComplianceSchema = Static<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = Type.Object(
  { user_unprotect: UserComplianceSchemaSchema },
  { ref: 'UserUnprotectComplianceSchema' },
)

export type UserUnprotectComplianceSchema = Static<typeof UserUnprotectComplianceSchemaSchema>

export const UserDeleteComplianceSchemaSchema = Type.Object(
  { user_delete: UserComplianceSchemaSchema },
  { ref: 'UserDeleteComplianceSchema' },
)

export type UserDeleteComplianceSchema = Static<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = Type.Object(
  { user_undelete: UserComplianceSchemaSchema },
  { ref: 'UserUndeleteComplianceSchema' },
)

export type UserUndeleteComplianceSchema = Static<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = Type.Object(
  { user_suspend: UserComplianceSchemaSchema },
  { ref: 'UserSuspendComplianceSchema' },
)

export type UserSuspendComplianceSchema = Static<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = Type.Object(
  { user_unsuspend: UserComplianceSchemaSchema },
  { ref: 'UserUnsuspendComplianceSchema' },
)

export type UserUnsuspendComplianceSchema = Static<typeof UserUnsuspendComplianceSchemaSchema>

export const UserTakedownComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    user: Type.Object({ id: UserIdSchema }),
    withheld_in_countries: Type.Array(CountryCodeSchema, { minItems: 1 }),
  },
  { ref: 'UserTakedownComplianceSchema' },
)

export type UserTakedownComplianceSchema = Static<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = Type.Object(
  { user_withheld: UserTakedownComplianceSchemaSchema },
  { ref: 'UserWithheldComplianceSchema' },
)

export type UserWithheldComplianceSchema = Static<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    up_to_tweet_id: PostIdSchema,
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserScrubGeoObjectSchema' },
)

export type UserScrubGeoObjectSchema = Static<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = Type.Object(
  { scrub_geo: UserScrubGeoObjectSchemaSchema },
  { ref: 'UserScrubGeoSchema' },
)

export type UserScrubGeoSchema = Static<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    new_value: Type.String(),
    profile_field: Type.String(),
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserProfileModificationObjectSchema' },
)

export type UserProfileModificationObjectSchema = Static<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = Type.Object(
  { user_profile_modification: UserProfileModificationObjectSchemaSchema },
  { ref: 'UserProfileModificationComplianceSchema' },
)

export type UserProfileModificationComplianceSchema = Static<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = Type.Union(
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
  { ref: 'UserComplianceData', description: 'User compliance data.' },
)

export type UserComplianceData = Static<typeof UserComplianceDataSchema>

export const StreamUsersComplianceResponseSchema = Type.Union(
  [
    Type.Object({ data: UserComplianceDataSchema }, { description: 'User compliance event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'StreamUsersComplianceResponse', description: 'User compliance stream events.' },
)

export type StreamUsersComplianceResponse = Static<typeof StreamUsersComplianceResponseSchema>

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        UnarchiveChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'UnarchiveChatConversationActionSignaturesMessageEventSignature' },
)

export type UnarchiveChatConversationActionSignaturesMessageEventSignature = Static<
  typeof UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: UnarchiveChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UnarchiveChatConversationActionSignatures' },
)

export type UnarchiveChatConversationActionSignatures = Static<
  typeof UnarchiveChatConversationActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema =
  Type.Object(
    {
      message_signing_key_info_list: Type.Optional(
        Type.Array(
          UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          { description: 'List of signing key information for message verification.' },
        ),
      ),
      public_key_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the public key used for signing.',
      }),
      signature: Type.String({
        pattern: '^[A-Za-z0-9+/=_-]+$',
        minLength: 1,
        description: 'The signature of the message event.',
      }),
      signature_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the signature algorithm.',
      }),
      signing_public_key: Type.Optional(
        Type.String({ description: 'The public key used for signing.' }),
      ),
    },
    { ref: 'UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature' },
  )

export type UnarchiveChatConversationLegacyActionSignaturesMessageEventSignature = Static<
  typeof UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema
>

export const UnarchiveChatConversationLegacyActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      UnarchiveChatConversationLegacyActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UnarchiveChatConversationLegacyActionSignatures' },
)

export type UnarchiveChatConversationLegacyActionSignatures = Static<
  typeof UnarchiveChatConversationLegacyActionSignaturesSchema
>

export const UnarchiveChatConversationLegacyRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(UnarchiveChatConversationLegacyActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'UnarchiveChatConversationLegacyRequest', additionalProperties: false },
)

export type UnarchiveChatConversationLegacyRequest = Static<
  typeof UnarchiveChatConversationLegacyRequestSchema
>

export const UnarchiveChatConversationLegacyResponseDataSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'Whether the conversation is archived for the authenticated user.',
    }),
  },
  { ref: 'UnarchiveChatConversationLegacyResponseData' },
)

export type UnarchiveChatConversationLegacyResponseData = Static<
  typeof UnarchiveChatConversationLegacyResponseDataSchema
>

export const UnarchiveChatConversationLegacyResponseSchema = Type.Object(
  {
    data: Type.Optional(UnarchiveChatConversationLegacyResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnarchiveChatConversationLegacyResponse' },
)

export type UnarchiveChatConversationLegacyResponse = Static<
  typeof UnarchiveChatConversationLegacyResponseSchema
>

export const UnarchiveChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(UnarchiveChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'UnarchiveChatConversationRequest', additionalProperties: false },
)

export type UnarchiveChatConversationRequest = Static<typeof UnarchiveChatConversationRequestSchema>

export const UnarchiveChatConversationResponseDataSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'Whether the conversation is archived for the authenticated user.',
    }),
  },
  { ref: 'UnarchiveChatConversationResponseData' },
)

export type UnarchiveChatConversationResponseData = Static<
  typeof UnarchiveChatConversationResponseDataSchema
>

export const UnarchiveChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(UnarchiveChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnarchiveChatConversationResponse' },
)

export type UnarchiveChatConversationResponse = Static<
  typeof UnarchiveChatConversationResponseSchema
>

export const UnblockUsersDmsResponseDataSchema = Type.Object(
  { blocked: Type.Boolean({ description: 'Indicates whether the target user is DM-blocked.' }) },
  { ref: 'UnblockUsersDmsResponseData' },
)

export type UnblockUsersDmsResponseData = Static<typeof UnblockUsersDmsResponseDataSchema>

export const UnblockUsersDmsResponseSchema = Type.Object(
  {
    data: Type.Optional(UnblockUsersDmsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnblockUsersDmsResponse' },
)

export type UnblockUsersDmsResponse = Static<typeof UnblockUsersDmsResponseSchema>

export const UnfollowListResponseDataSchema = Type.Object(
  { following: Type.Boolean({ description: 'Indicates whether the user is following the List.' }) },
  { ref: 'UnfollowListResponseData' },
)

export type UnfollowListResponseData = Static<typeof UnfollowListResponseDataSchema>

export const UnfollowListResponseSchema = Type.Object(
  {
    data: Type.Optional(UnfollowListResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnfollowListResponse' },
)

export type UnfollowListResponse = Static<typeof UnfollowListResponseSchema>

export const UnfollowUserResponseDataSchema = Type.Object(
  { following: Type.Boolean({ description: 'Whether the user is followed.' }) },
  { ref: 'UnfollowUserResponseData' },
)

export type UnfollowUserResponseData = Static<typeof UnfollowUserResponseDataSchema>

export const UnfollowUserResponseSchema = Type.Object(
  {
    data: Type.Optional(UnfollowUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnfollowUserResponse' },
)

export type UnfollowUserResponse = Static<typeof UnfollowUserResponseSchema>

export const UnlikePostResponseDataSchema = Type.Object(
  { liked: Type.Boolean({ description: 'Whether the Post is liked.' }) },
  { ref: 'UnlikePostResponseData' },
)

export type UnlikePostResponseData = Static<typeof UnlikePostResponseDataSchema>

export const UnlikePostResponseSchema = Type.Object(
  {
    data: Type.Optional(UnlikePostResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnlikePostResponse' },
)

export type UnlikePostResponse = Static<typeof UnlikePostResponseSchema>

export const UnmuteBroadcastChatUserResponseDataSchema = Type.Object(
  { muted: Type.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }) },
  { ref: 'UnmuteBroadcastChatUserResponseData' },
)

export type UnmuteBroadcastChatUserResponseData = Static<
  typeof UnmuteBroadcastChatUserResponseDataSchema
>

export const UnmuteBroadcastChatUserResponseSchema = Type.Object(
  {
    data: Type.Optional(UnmuteBroadcastChatUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnmuteBroadcastChatUserResponse' },
)

export type UnmuteBroadcastChatUserResponse = Static<typeof UnmuteBroadcastChatUserResponseSchema>

export const UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UnmuteChatConversationActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        UnmuteChatConversationActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'UnmuteChatConversationActionSignaturesMessageEventSignature' },
)

export type UnmuteChatConversationActionSignaturesMessageEventSignature = Static<
  typeof UnmuteChatConversationActionSignaturesMessageEventSignatureSchema
>

export const UnmuteChatConversationActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: UnmuteChatConversationActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UnmuteChatConversationActionSignatures' },
)

export type UnmuteChatConversationActionSignatures = Static<
  typeof UnmuteChatConversationActionSignaturesSchema
>

export const UnmuteChatConversationRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(UnmuteChatConversationActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
  },
  { ref: 'UnmuteChatConversationRequest', additionalProperties: false },
)

export type UnmuteChatConversationRequest = Static<typeof UnmuteChatConversationRequestSchema>

export const UnmuteChatConversationResponseDataSchema = Type.Object(
  {
    muted: Type.Boolean({
      description: 'Whether the conversation is muted for the authenticated user.',
    }),
  },
  { ref: 'UnmuteChatConversationResponseData' },
)

export type UnmuteChatConversationResponseData = Static<
  typeof UnmuteChatConversationResponseDataSchema
>

export const UnmuteChatConversationResponseSchema = Type.Object(
  {
    data: Type.Optional(UnmuteChatConversationResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnmuteChatConversationResponse' },
)

export type UnmuteChatConversationResponse = Static<typeof UnmuteChatConversationResponseSchema>

export const UnmuteChatUserResponseDataSchema = Type.Object(
  { muted: Type.Boolean({ description: 'Whether the user is muted in this broadcast chat.' }) },
  { ref: 'UnmuteChatUserResponseData' },
)

export type UnmuteChatUserResponseData = Static<typeof UnmuteChatUserResponseDataSchema>

export const UnmuteChatUserResponseSchema = Type.Object(
  {
    data: Type.Optional(UnmuteChatUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnmuteChatUserResponse' },
)

export type UnmuteChatUserResponse = Static<typeof UnmuteChatUserResponseSchema>

export const UnmuteUserResponseDataSchema = Type.Object(
  { muting: Type.Boolean({ description: 'Whether the user is muted.' }) },
  { ref: 'UnmuteUserResponseData' },
)

export type UnmuteUserResponseData = Static<typeof UnmuteUserResponseDataSchema>

export const UnmuteUserResponseSchema = Type.Object(
  {
    data: Type.Optional(UnmuteUserResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnmuteUserResponse' },
)

export type UnmuteUserResponse = Static<typeof UnmuteUserResponseSchema>

export const UnpinListResponseDataSchema = Type.Object(
  {
    pinned: Type.Boolean({
      description: 'Indicates whether the List is pinned by the authenticated user.',
    }),
  },
  { ref: 'UnpinListResponseData' },
)

export type UnpinListResponseData = Static<typeof UnpinListResponseDataSchema>

export const UnpinListResponseSchema = Type.Object(
  {
    data: Type.Optional(UnpinListResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnpinListResponse' },
)

export type UnpinListResponse = Static<typeof UnpinListResponseSchema>

export const UnrepostPostResponseDataSchema = Type.Object(
  { retweeted: Type.Boolean({ description: 'Whether the Post is reposted.' }) },
  { ref: 'UnrepostPostResponseData' },
)

export type UnrepostPostResponseData = Static<typeof UnrepostPostResponseDataSchema>

export const UnrepostPostResponseSchema = Type.Object(
  {
    data: Type.Optional(UnrepostPostResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UnrepostPostResponse' },
)

export type UnrepostPostResponse = Static<typeof UnrepostPostResponseSchema>

export const UpdateActivitySubscriptionRequestSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.String({ minLength: 1, maxLength: 200, description: 'Optional caller-defined tag.' }),
    ),
    webhook_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Webhook to deliver the subscription events to.',
      }),
    ),
  },
  { ref: 'UpdateActivitySubscriptionRequest', additionalProperties: false },
)

export type UpdateActivitySubscriptionRequest = Static<
  typeof UpdateActivitySubscriptionRequestSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.String({
        description:
          'Optional direction filter for directional events. Not present for mute.* or block.* events.',
      }),
    ),
    keyword: Type.Optional(Type.String({ description: 'Optional keyword filter.' })),
    qualifiers: Type.Optional(
      Type.Object(
        {},
        { description: 'Event-specific string predicates applied to the subscription.' },
      ),
    ),
    user_id: Type.Optional(Type.String({ description: 'User the subscription is scoped to.' })),
  },
  { ref: 'UpdateActivitySubscriptionResponseDataSubscriptionFilter', additionalProperties: false },
)

export type UpdateActivitySubscriptionResponseDataSubscriptionFilter = Static<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema
>

export const UpdateActivitySubscriptionResponseDataSubscriptionSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Subscription creation time.' })),
    event_type: Type.Optional(Type.String({ description: 'Activity event type in dot notation.' })),
    expires_at: Type.Optional(Type.String({ description: 'Subscription expiration time.' })),
    filter: Type.Optional(UpdateActivitySubscriptionResponseDataSubscriptionFilterSchema),
    subscription_id: Type.Optional(
      Type.String({ description: 'Unique identifier of the subscription.' }),
    ),
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined tag.' })),
    updated_at: Type.Optional(Type.String({ description: 'Subscription last-update time.' })),
    webhook_id: Type.Optional(
      Type.String({ description: 'Webhook receiving the subscription events.' }),
    ),
  },
  { ref: 'UpdateActivitySubscriptionResponseDataSubscription', additionalProperties: false },
)

export type UpdateActivitySubscriptionResponseDataSubscription = Static<
  typeof UpdateActivitySubscriptionResponseDataSubscriptionSchema
>

export const UpdateActivitySubscriptionResponseDataSchema = Type.Object(
  {
    subscription: Type.Optional(UpdateActivitySubscriptionResponseDataSubscriptionSchema),
    total_subscriptions: Type.Optional(
      Type.Integer({ description: 'Total active subscriptions for the instance.' }),
    ),
  },
  { ref: 'UpdateActivitySubscriptionResponseData' },
)

export type UpdateActivitySubscriptionResponseData = Static<
  typeof UpdateActivitySubscriptionResponseDataSchema
>

export const UpdateActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateActivitySubscriptionResponse' },
)

export type UpdateActivitySubscriptionResponse = Static<
  typeof UpdateActivitySubscriptionResponseSchema
>

export const UpdateBotRequestSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({ minLength: 1, maxLength: 50, description: 'New display name.' }),
    ),
    dm_permission: Type.Optional(
      Type.Union([Type.Literal('everyone'), Type.Literal('premium'), Type.Literal('no_one')], {
        description:
          "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
      }),
    ),
    handle: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9_]{5,15}$',
        minLength: 5,
        maxLength: 15,
        description:
          'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
      }),
    ),
  },
  { ref: 'UpdateBotRequest', additionalProperties: false },
)

export type UpdateBotRequest = Static<typeof UpdateBotRequestSchema>

export const UpdateBotResponseDataSchema = Type.Object(
  { updated: Type.Boolean({ description: 'Whether the bot was updated.' }) },
  { ref: 'UpdateBotResponseData' },
)

export type UpdateBotResponseData = Static<typeof UpdateBotResponseDataSchema>

export const UpdateBotResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateBotResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateBotResponse' },
)

export type UpdateBotResponse = Static<typeof UpdateBotResponseSchema>

export const UpdateBroadcastRequestSchema = Type.Object(
  {
    chat_option: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 6,
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    live_category_id: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
      }),
    ),
    title: Type.Optional(Type.String({ minLength: 1, description: 'New broadcast title.' })),
  },
  { ref: 'UpdateBroadcastRequest', additionalProperties: false },
)

export type UpdateBroadcastRequest = Static<typeof UpdateBroadcastRequestSchema>

export const UpdateBroadcastResponseDataSchema = Type.Object(
  {
    broadcast_id: Type.String({ description: 'Broadcast id; the same as `id`.' }),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    id: Type.String({ description: 'Broadcast id.' }),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    live_category_id: Type.Optional(
      Type.String({ description: "The broadcast's live category. Missing when it has none." }),
    ),
    media_key: Type.Optional(Type.String({ description: 'Media key of the broadcast.' })),
    share_url: Type.String({ description: "The broadcast's watch page." }),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.String({ description: 'Broadcast state, `RUNNING` once live.' }),
    title: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    tweet_id: Type.Optional(
      Type.String({
        description:
          "Id of the Post announcing the broadcast. Missing when the Post hasn't been created yet, was suppressed with `should_not_tweet`, or could not be created.",
      }),
    ),
  },
  { ref: 'UpdateBroadcastResponseData' },
)

export type UpdateBroadcastResponseData = Static<typeof UpdateBroadcastResponseDataSchema>

export const UpdateBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateBroadcastResponse' },
)

export type UpdateBroadcastResponse = Static<typeof UpdateBroadcastResponseSchema>

export const UpdateBroadcastStateRequestSchema = Type.Object(
  {
    chat_option: Type.Optional(Type.Integer({ description: 'Not allowed with `END`.' })),
    locale: Type.Optional(Type.String({ description: 'Not allowed with `END`.' })),
    should_not_tweet: Type.Optional(Type.Boolean({ description: 'Not allowed with `END`.' })),
    state: Type.String({ description: '`END`. `PUBLISH` is not supported.' }),
    title: Type.Optional(Type.String({ description: 'Not allowed with `END`.' })),
  },
  { ref: 'UpdateBroadcastStateRequest' },
)

export type UpdateBroadcastStateRequest = Static<typeof UpdateBroadcastStateRequestSchema>

export const UpdateBroadcastStateResponseDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Broadcast id.' }),
    state: Type.String({ description: 'Always `ENDED`.' }),
  },
  { ref: 'UpdateBroadcastStateResponseData' },
)

export type UpdateBroadcastStateResponseData = Static<typeof UpdateBroadcastStateResponseDataSchema>

export const UpdateBroadcastStateResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateBroadcastStateResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateBroadcastStateResponse' },
)

export type UpdateBroadcastStateResponse = Static<typeof UpdateBroadcastStateResponseSchema>

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema =
  Type.Object(
    {
      message_signing_key_info_list: Type.Optional(
        Type.Array(
          UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          { description: 'List of signing key information for message verification.' },
        ),
      ),
      public_key_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the public key used for signing.',
      }),
      signature: Type.String({
        pattern: '^[A-Za-z0-9+/=_-]+$',
        minLength: 1,
        description: 'The signature of the message event.',
      }),
      signature_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the signature algorithm.',
      }),
      signing_public_key: Type.Optional(
        Type.String({ description: 'The public key used for signing.' }),
      ),
    },
    { ref: 'UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature' },
  )

export type UpdateChatConversationMessageTtlActionSignaturesMessageEventSignature = Static<
  typeof UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatConversationMessageTtlActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      UpdateChatConversationMessageTtlActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UpdateChatConversationMessageTtlActionSignatures' },
)

export type UpdateChatConversationMessageTtlActionSignatures = Static<
  typeof UpdateChatConversationMessageTtlActionSignaturesSchema
>

export const UpdateChatConversationMessageTtlRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(UpdateChatConversationMessageTtlActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    message_ttl_ms: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'How long new messages last, in milliseconds.',
    }),
  },
  { ref: 'UpdateChatConversationMessageTtlRequest', additionalProperties: false },
)

export type UpdateChatConversationMessageTtlRequest = Static<
  typeof UpdateChatConversationMessageTtlRequestSchema
>

export const UpdateChatConversationMessageTtlResponseDataSchema = Type.Object(
  { updated: Type.Boolean({ description: 'Whether the message lifetime was set.' }) },
  { ref: 'UpdateChatConversationMessageTtlResponseData' },
)

export type UpdateChatConversationMessageTtlResponseData = Static<
  typeof UpdateChatConversationMessageTtlResponseDataSchema
>

export const UpdateChatConversationMessageTtlResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateChatConversationMessageTtlResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateChatConversationMessageTtlResponse' },
)

export type UpdateChatConversationMessageTtlResponse = Static<
  typeof UpdateChatConversationMessageTtlResponseSchema
>

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema =
  Type.Object(
    {
      message_signing_key_info_list: Type.Optional(
        Type.Array(
          UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          { description: 'List of signing key information for message verification.' },
        ),
      ),
      public_key_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the public key used for signing.',
      }),
      signature: Type.String({
        pattern: '^[A-Za-z0-9+/=_-]+$',
        minLength: 1,
        description: 'The signature of the message event.',
      }),
      signature_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the signature algorithm.',
      }),
      signing_public_key: Type.Optional(
        Type.String({ description: 'The public key used for signing.' }),
      ),
    },
    { ref: 'UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature' },
  )

export type UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignature =
  Static<
    typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      UpdateChatConversationScreenCaptureBlockingActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UpdateChatConversationScreenCaptureBlockingActionSignatures' },
)

export type UpdateChatConversationScreenCaptureBlockingActionSignatures = Static<
  typeof UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema =
  Type.Object(
    {
      message_signing_key_info_list: Type.Optional(
        Type.Array(
          UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
          { description: 'List of signing key information for message verification.' },
        ),
      ),
      public_key_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the public key used for signing.',
      }),
      signature: Type.String({
        pattern: '^[A-Za-z0-9+/=_-]+$',
        minLength: 1,
        description: 'The signature of the message event.',
      }),
      signature_version: Type.String({
        pattern: '^[0-9]+$',
        description: 'The version of the signature algorithm.',
      }),
      signing_public_key: Type.Optional(
        Type.String({ description: 'The public key used for signing.' }),
      ),
    },
    { ref: 'UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature' },
  )

export type UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignature =
  Static<
    typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema
  >

export const UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      UpdateChatConversationScreenCaptureDetectionActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UpdateChatConversationScreenCaptureDetectionActionSignatures' },
)

export type UpdateChatConversationScreenCaptureDetectionActionSignatures = Static<
  typeof UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema
>

export const UpdateChatConversationScreenCaptureRequestSchema = Type.Union(
  [Type.Any(), Type.Any()],
  {
    ref: 'UpdateChatConversationScreenCaptureRequest',
    description: 'At least one of `blocking`, `detection` is required.',
  },
)

export type UpdateChatConversationScreenCaptureRequest = Static<
  typeof UpdateChatConversationScreenCaptureRequestSchema
>

export const UpdateChatConversationScreenCaptureResponseDataSchema = Type.Object(
  {
    blocking: Type.Optional(
      Type.Boolean({ description: 'The screenshot blocking setting, when changed.' }),
    ),
    detection: Type.Optional(
      Type.Boolean({ description: 'The screenshot detection setting, when changed.' }),
    ),
  },
  { ref: 'UpdateChatConversationScreenCaptureResponseData' },
)

export type UpdateChatConversationScreenCaptureResponseData = Static<
  typeof UpdateChatConversationScreenCaptureResponseDataSchema
>

export const UpdateChatConversationScreenCaptureResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateChatConversationScreenCaptureResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateChatConversationScreenCaptureResponse' },
)

export type UpdateChatConversationScreenCaptureResponse = Static<
  typeof UpdateChatConversationScreenCaptureResponseSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    { ref: 'UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList' },
  )

export type UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoList = Static<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
>

export const UpdateChatGroupActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        UpdateChatGroupActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'UpdateChatGroupActionSignaturesMessageEventSignature' },
)

export type UpdateChatGroupActionSignaturesMessageEventSignature = Static<
  typeof UpdateChatGroupActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature: UpdateChatGroupActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UpdateChatGroupActionSignatures' },
)

export type UpdateChatGroupActionSignatures = Static<typeof UpdateChatGroupActionSignaturesSchema>

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema =
  Type.Object(
    {
      member_id: Type.Optional(
        Type.String({ description: 'The member ID associated with this signing key.' }),
      ),
      public_key_version: Type.Optional(
        Type.String({ description: 'The version of the public key.' }),
      ),
      signing_public_key: Type.Optional(Type.String({ description: 'The signing public key.' })),
    },
    {
      ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList',
    },
  )

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoList =
  Static<
    typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema
  >

export const UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema = Type.Object(
  {
    message_signing_key_info_list: Type.Optional(
      Type.Array(
        UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureMessageSigningKeyInfoListSchema,
        { description: 'List of signing key information for message verification.' },
      ),
    ),
    public_key_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the public key used for signing.',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'The signature of the message event.',
    }),
    signature_version: Type.String({
      pattern: '^[0-9]+$',
      description: 'The version of the signature algorithm.',
    }),
    signing_public_key: Type.Optional(
      Type.String({ description: 'The public key used for signing.' }),
    ),
  },
  { ref: 'UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature' },
)

export type UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignature = Static<
  typeof UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema
>

export const UpdateChatGroupAdminSettingsActionSignaturesSchema = Type.Object(
  {
    encoded_message_event_detail: Type.String({
      pattern: '^[A-Za-z0-9+/=_-]+$',
      minLength: 1,
      description: 'Base64-encoded Thrift MessageEventDetail for the signed action.',
    }),
    message_event_signature:
      UpdateChatGroupAdminSettingsActionSignaturesMessageEventSignatureSchema,
    message_id: Type.String({
      minLength: 1,
      description: 'Client-generated ID of the message being signed.',
    }),
    signature_payload: Type.Optional(
      Type.String({
        description: 'Payload string the client signed; used only in server-side failure logs.',
      }),
    ),
  },
  { ref: 'UpdateChatGroupAdminSettingsActionSignatures' },
)

export type UpdateChatGroupAdminSettingsActionSignatures = Static<
  typeof UpdateChatGroupAdminSettingsActionSignaturesSchema
>

export const UpdateChatGroupAdminSettingsRequestSchema = Type.Union(
  [Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()],
  {
    ref: 'UpdateChatGroupAdminSettingsRequest',
    description:
      'At least one of `add_member`, `edit_group_info`, `send_message`, `start_call`, `edit_message_ttl`, `block_screen_capture` is required.',
  },
)

export type UpdateChatGroupAdminSettingsRequest = Static<
  typeof UpdateChatGroupAdminSettingsRequestSchema
>

export const UpdateChatGroupAdminSettingsResponseDataSchema = Type.Object(
  { updated: Type.Boolean({ description: 'Whether the admin settings were updated.' }) },
  { ref: 'UpdateChatGroupAdminSettingsResponseData' },
)

export type UpdateChatGroupAdminSettingsResponseData = Static<
  typeof UpdateChatGroupAdminSettingsResponseDataSchema
>

export const UpdateChatGroupAdminSettingsResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateChatGroupAdminSettingsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateChatGroupAdminSettingsResponse' },
)

export type UpdateChatGroupAdminSettingsResponse = Static<
  typeof UpdateChatGroupAdminSettingsResponseSchema
>

export const UpdateChatGroupConversationParticipantKeysSchema = Type.Object(
  {
    encrypted_conversation_key: Type.String({
      description: "Conversation key encrypted with this participant's public key.",
    }),
    public_key_version: Type.String({
      description: "Version of the participant's public key used for encryption.",
    }),
    user_id: Type.String({ description: 'Participant user ID.' }),
  },
  { ref: 'UpdateChatGroupConversationParticipantKeys' },
)

export type UpdateChatGroupConversationParticipantKeys = Static<
  typeof UpdateChatGroupConversationParticipantKeysSchema
>

export const UpdateChatGroupRotatedPmkBundleSchema = Type.Object(
  {
    base64_encoded_encrypted_edit_message_key: Type.Optional(
      Type.String({
        description:
          "Base64-encoded per-message key of the pinned message's latest edit, wrapped with the rotated conversation key.",
      }),
    ),
    base64_encoded_encrypted_message_key: Type.Optional(
      Type.String({
        description:
          'Base64-encoded per-message key of the pinned message, wrapped with the rotated conversation key.',
      }),
    ),
    base64_encoded_encrypted_pmk: Type.Optional(
      Type.String({
        description:
          'Base64-encoded legacy pinned-message key, wrapped with the rotated conversation key.',
      }),
    ),
    message_sequence_id: Type.String({
      description: 'Sequence ID of the message the key belongs to.',
    }),
    pme_sequence_id: Type.Optional(
      Type.String({ description: "Sequence ID of the key's origin event." }),
    ),
  },
  { ref: 'UpdateChatGroupRotatedPmkBundle' },
)

export type UpdateChatGroupRotatedPmkBundle = Static<typeof UpdateChatGroupRotatedPmkBundleSchema>

export const UpdateChatGroupRequestSchema = Type.Object(
  {
    action_signatures: Type.Optional(
      Type.Array(UpdateChatGroupActionSignaturesSchema, {
        description: 'Signatures for this action, forwarded in the order they are sent.',
      }),
    ),
    base64_encoded_key_rotation: Type.Optional(
      Type.String({ description: 'Base64-encoded key rotation payload.' }),
    ),
    conversation_key_version: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Version of the conversation key the values are encrypted with.',
    }),
    conversation_participant_keys: Type.Optional(
      Type.Array(UpdateChatGroupConversationParticipantKeysSchema, {
        description: 'Encrypted conversation keys for each participant.',
      }),
    ),
    group_avatar_url: Type.Optional(Type.String({ description: 'Encrypted group avatar URL.' })),
    group_description: Type.Optional(Type.String({ description: 'Encrypted group description.' })),
    group_name: Type.Optional(Type.String({ description: 'Encrypted group name.' })),
    modified_fields: Type.Array(
      Type.Union([
        Type.Literal('group_name'),
        Type.Literal('group_avatar_url'),
        Type.Literal('group_description'),
      ]),
      { minItems: 1, description: 'The group values this request changes.' },
    ),
    rotated_pmk_bundle: Type.Optional(
      Type.Array(UpdateChatGroupRotatedPmkBundleSchema, {
        description: 'Pin keys re-wrapped with the rotated conversation key.',
      }),
    ),
  },
  { ref: 'UpdateChatGroupRequest', additionalProperties: false },
)

export type UpdateChatGroupRequest = Static<typeof UpdateChatGroupRequestSchema>

export const UpdateChatGroupResponseDataSchema = Type.Object(
  {
    conversation_key_change_sequence_id: Type.Optional(
      Type.String({ description: 'Sequence ID of the key change, when the edit rotated the key.' }),
    ),
    updated: Type.Boolean({ description: 'Whether the group was updated.' }),
  },
  { ref: 'UpdateChatGroupResponseData' },
)

export type UpdateChatGroupResponseData = Static<typeof UpdateChatGroupResponseDataSchema>

export const UpdateChatGroupResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateChatGroupResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateChatGroupResponse' },
)

export type UpdateChatGroupResponse = Static<typeof UpdateChatGroupResponseSchema>

export const UpdateChatSettingsAvSettingsAvCallPermissionsSchema = Type.Object(
  {
    accept_calls_from_addressbook: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from address-book contacts.' }),
    ),
    accept_calls_from_everyone: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
    ),
    accept_calls_from_following: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from accounts they follow.' }),
    ),
    accept_calls_from_verified: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from verified accounts.' }),
    ),
  },
  { ref: 'UpdateChatSettingsAvSettingsAvCallPermissions', additionalProperties: false },
)

export type UpdateChatSettingsAvSettingsAvCallPermissions = Static<
  typeof UpdateChatSettingsAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsAvSettingsSchema = Type.Object(
  {
    av_call_permissions: Type.Optional(UpdateChatSettingsAvSettingsAvCallPermissionsSchema),
    has_av_calls_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  },
  { ref: 'UpdateChatSettingsAvSettings', additionalProperties: false },
)

export type UpdateChatSettingsAvSettings = Static<typeof UpdateChatSettingsAvSettingsSchema>

export const UpdateChatSettingsRequestSchema = Type.Union(
  [Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()],
  {
    ref: 'UpdateChatSettingsRequest',
    description:
      'At least one of `allow_dms_from`, `always_allow_dms_from_subscribers`, `dm_quality_filter`, `dm_receipt_settings`, `av_settings` is required.',
  },
)

export type UpdateChatSettingsRequest = Static<typeof UpdateChatSettingsRequestSchema>

export const UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema = Type.Object(
  {
    accept_calls_from_addressbook: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from address-book contacts.' }),
    ),
    accept_calls_from_everyone: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from anyone.' }),
    ),
    accept_calls_from_following: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from accounts they follow.' }),
    ),
    accept_calls_from_verified: Type.Optional(
      Type.Boolean({ description: 'Whether the user accepts calls from verified accounts.' }),
    ),
  },
  { ref: 'UpdateChatSettingsResponseDataAvSettingsAvCallPermissions', additionalProperties: false },
)

export type UpdateChatSettingsResponseDataAvSettingsAvCallPermissions = Static<
  typeof UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema
>

export const UpdateChatSettingsResponseDataAvSettingsSchema = Type.Object(
  {
    av_call_permissions: Type.Optional(
      UpdateChatSettingsResponseDataAvSettingsAvCallPermissionsSchema,
    ),
    has_av_calls_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether audio and video calls are enabled.' }),
    ),
    has_enhanced_call_privacy_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether enhanced call privacy is enabled.' }),
    ),
  },
  { ref: 'UpdateChatSettingsResponseDataAvSettings', additionalProperties: false },
)

export type UpdateChatSettingsResponseDataAvSettings = Static<
  typeof UpdateChatSettingsResponseDataAvSettingsSchema
>

export const UpdateChatSettingsResponseDataSchema = Type.Object(
  {
    allow_dms_from: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('verified'), Type.Literal('following')], {
        description:
          "Who can send the user messages: `all` (anyone), `verified` (verified accounts only), or `following` (accounts the user follows). A bot may get a 400 for choosing `following` when it doesn't already have it, and an org-only bot for choosing `verified`.",
      }),
    ),
    always_allow_dms_from_subscribers: Type.Optional(
      Type.Boolean({
        description:
          "Whether the user's subscribers can always message them regardless of allow_dms_from.",
      }),
    ),
    av_settings: Type.Optional(UpdateChatSettingsResponseDataAvSettingsSchema),
    dm_quality_filter: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description:
          'Low-quality message request filter: `enabled` (low-quality requests go to a separate folder) or `disabled` (all requests stay in the main inbox).',
      }),
    ),
    dm_receipt_settings: Type.Optional(
      Type.Union([Type.Literal('all_enabled'), Type.Literal('all_disabled')], {
        description:
          'Read receipts: `all_enabled` (send and receive read receipts) or `all_disabled` (neither).',
      }),
    ),
  },
  { ref: 'UpdateChatSettingsResponseData' },
)

export type UpdateChatSettingsResponseData = Static<typeof UpdateChatSettingsResponseDataSchema>

export const UpdateChatSettingsResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateChatSettingsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateChatSettingsResponse' },
)

export type UpdateChatSettingsResponse = Static<typeof UpdateChatSettingsResponseSchema>

export const UpdateListsRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'New description for the List (up to 100 characters).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 25,
        description: 'New name for the List (1-25 characters).',
      }),
    ),
    private: Type.Optional(Type.Boolean({ description: 'Whether the List is private.' })),
  },
  { ref: 'UpdateListsRequest', additionalProperties: false },
)

export type UpdateListsRequest = Static<typeof UpdateListsRequestSchema>

export const UpdateListsResponseDataSchema = Type.Object(
  { updated: Type.Boolean({ description: 'Indicates whether the List was updated.' }) },
  { ref: 'UpdateListsResponseData' },
)

export type UpdateListsResponseData = Static<typeof UpdateListsResponseDataSchema>

export const UpdateListsResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateListsResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateListsResponse' },
)

export type UpdateListsResponse = Static<typeof UpdateListsResponseSchema>

export const UpdateMediaInLibraryMonetizationSchema = Type.Object(
  {
    allowed_countries: Type.Optional(
      Type.Array(Type.String({ pattern: '^[A-Za-z]{2}$' }), {
        description:
          'ISO 3166-1 alpha-2 codes of the only countries the video is monetized in. Omit to monetize everywhere.',
      }),
    ),
    blocked_advertiser_category_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Advertiser categories (from the categories endpoint) whose ads may not run against the video.',
      }),
    ),
    blocked_advertiser_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Advertiser account ids whose ads may not run against the video.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether ads may run against the video. Requires the account to be enrolled in video monetization.',
      }),
    ),
    program_id: Type.Optional(
      Type.String({
        description:
          'Amplify program to monetize the video through, instead of `video_category_ids`.',
      }),
    ),
    video_category_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        maxItems: 2,
        description:
          'Video category ids (from the categories endpoint) describing the content; at most one when creating. Required when enabled, unless `program_id` is set.',
      }),
    ),
  },
  { ref: 'UpdateMediaInLibraryMonetization', additionalProperties: false },
)

export type UpdateMediaInLibraryMonetization = Static<typeof UpdateMediaInLibraryMonetizationSchema>

export const UpdateMediaInLibraryRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'Description shown with the video in the player card.',
      }),
    ),
    label: Type.Optional(Type.String({ description: 'Label of the item in the library.' })),
    monetization: Type.Optional(UpdateMediaInLibraryMonetizationSchema),
    name: Type.Optional(Type.String({ description: 'Name of the item in the library.' })),
    title: Type.Optional(
      Type.String({ maxLength: 70, description: 'Title shown with the video in the player card.' }),
    ),
  },
  { ref: 'UpdateMediaInLibraryRequest' },
)

export type UpdateMediaInLibraryRequest = Static<typeof UpdateMediaInLibraryRequestSchema>

export const UpdateMediaInLibraryResponseDataSchema = Type.Object(
  { updated: Type.Boolean({ description: 'Whether the library item was updated.' }) },
  { ref: 'UpdateMediaInLibraryResponseData' },
)

export type UpdateMediaInLibraryResponseData = Static<typeof UpdateMediaInLibraryResponseDataSchema>

export const UpdateMediaInLibraryResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateMediaInLibraryResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateMediaInLibraryResponse' },
)

export type UpdateMediaInLibraryResponse = Static<typeof UpdateMediaInLibraryResponseSchema>

export const UpdateRulesAddSchema = Type.Object(
  {
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined label for the rule.' })),
    value: Type.String({ description: 'Rule filter expression.' }),
  },
  { ref: 'UpdateRulesAdd', additionalProperties: false },
)

export type UpdateRulesAdd = Static<typeof UpdateRulesAddSchema>

export const UpdateRulesDeleteSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Integer()]), {
        description: 'Rule ids (Snowflake external ids) to delete.',
      }),
    ),
    values: Type.Optional(Type.Array(Type.String(), { description: 'Rule values to delete.' })),
  },
  { ref: 'UpdateRulesDelete', additionalProperties: false },
)

export type UpdateRulesDelete = Static<typeof UpdateRulesDeleteSchema>

export const UpdateRulesRequestSchema = Type.Object(
  {
    add: Type.Optional(Type.Array(UpdateRulesAddSchema, { description: 'Rules to add.' })),
    delete: Type.Optional(UpdateRulesDeleteSchema),
  },
  { ref: 'UpdateRulesRequest', additionalProperties: false },
)

export type UpdateRulesRequest = Static<typeof UpdateRulesRequestSchema>

export const UpdateRulesResponseDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of the rule.' })),
    tag: Type.Optional(Type.String({ description: 'Optional caller-defined label for the rule.' })),
    value: Type.Optional(Type.String({ description: "The rule's filter expression." })),
  },
  { ref: 'UpdateRulesResponseData' },
)

export type UpdateRulesResponseData = Static<typeof UpdateRulesResponseDataSchema>

export const UpdateRulesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UpdateRulesResponseDataSchema)),
    errors: Type.Optional(Type.Array(ProblemSchema)),
    meta: Type.Optional(
      Type.Object({ sent: Type.Optional(Type.String()), summary: Type.Optional(Type.Object({})) }),
    ),
  },
  { ref: 'UpdateRulesResponse' },
)

export type UpdateRulesResponse = Static<typeof UpdateRulesResponseSchema>

export const UpdateScheduledBroadcastRequestSchema = Type.Object(
  {
    available_for_replay: Type.Optional(Type.Boolean({ description: 'Enable replay.' })),
    chat_option: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description.' })),
    is_locked: Type.Optional(Type.Boolean({ description: 'Lock the broadcast.' })),
    locale: Type.Optional(Type.String({ description: 'Locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'If true, do not auto-publish at start; call POST .../live when ready.',
      }),
    ),
    roll_forward: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: recurring schedules are being retired and `true` will be rejected.',
      }),
    ),
    scheduled_broadcast_id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Numeric scheduler id from create/list/get.',
    }),
    scheduled_end_ms: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'End time, ms since Unix epoch (decimal string).',
    }),
    scheduled_start_ms: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'Start time, ms since Unix epoch (decimal string).',
    }),
    source_id: Type.Optional(
      Type.String({
        description:
          "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
      }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,19}$',
        description: 'Pre-live slate media id (numeric string).',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title / status text.' })),
  },
  { ref: 'UpdateScheduledBroadcastRequest', additionalProperties: false },
)

export type UpdateScheduledBroadcastRequest = Static<typeof UpdateScheduledBroadcastRequestSchema>

export const UpdateScheduledBroadcastResponseDataSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether replay is enabled.' }),
    ),
    broadcast_id: Type.Optional(
      Type.String({
        description: 'Alphanumeric broadcast id (path `:id` for get/update/delete/live).',
      }),
    ),
    chat_option: Type.Optional(
      Type.String({
        description:
          "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Optional description.' })),
    locale: Type.Optional(Type.String({ description: 'Optional locale.' })),
    manual_publish: Type.Optional(
      Type.Boolean({
        description: 'When true, coordinator will not auto-publish; call POST .../live when ready.',
      }),
    ),
    recurring_schedule_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    scheduled_broadcast_id: Type.Optional(
      Type.String({ description: 'Numeric scheduler id. Required in the update request body.' }),
    ),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    source_id: Type.Optional(
      Type.String({
        description: 'Id of the bound source, as returned by GET /2/sources. Omitted when unknown.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Scheduler state: `Created` or `Scheduled` before start, then `Running`, `Ended`, or `Error`.',
      }),
    ),
    telecast_id: Type.Optional(
      Type.String({ description: 'Deprecated: always null for new schedules.' }),
    ),
    thumbnail_media_id: Type.Optional(
      Type.String({ description: 'Optional pre-live slate media id.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Broadcast title / status text.' })),
  },
  { ref: 'UpdateScheduledBroadcastResponseData' },
)

export type UpdateScheduledBroadcastResponseData = Static<
  typeof UpdateScheduledBroadcastResponseDataSchema
>

export const UpdateScheduledBroadcastResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateScheduledBroadcastResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateScheduledBroadcastResponse' },
)

export type UpdateScheduledBroadcastResponse = Static<typeof UpdateScheduledBroadcastResponseSchema>

export const UpdateScheduledCallRequestSchema = Type.Union(
  [Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()],
  {
    ref: 'UpdateScheduledCallRequest',
    description:
      'At least one of `start_time`, `duration_minutes`, `title`, `description`, `invitee_ids`, `recurrence`, `time_zone` is required.',
  },
)

export type UpdateScheduledCallRequest = Static<typeof UpdateScheduledCallRequestSchema>

export const UpdateScheduledCallResponseDataSchema = Type.Object(
  {
    updated: Type.Optional(
      Type.Boolean({ description: 'Whether the scheduled call was changed.' }),
    ),
  },
  { ref: 'UpdateScheduledCallResponseData', additionalProperties: false },
)

export type UpdateScheduledCallResponseData = Static<typeof UpdateScheduledCallResponseDataSchema>

export const UpdateScheduledCallResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateScheduledCallResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateScheduledCallResponse' },
)

export type UpdateScheduledCallResponse = Static<typeof UpdateScheduledCallResponseSchema>

export const UpdateSourceRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1, description: 'New label for the source.' }) },
  { ref: 'UpdateSourceRequest', additionalProperties: false },
)

export type UpdateSourceRequest = Static<typeof UpdateSourceRequestSchema>

export const UpdateSourceResponseDataSchema = Type.Object(
  {
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    id: Type.String({
      description:
        'Source id, 19 decimal digits; the `source_id` that POST /2/broadcasts and scheduled broadcasts take. Not a credential: read the stream key with GET /2/sources/:id/stream_key.',
    }),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    region: Type.Optional(
      Type.String({
        description:
          'Region of the ingest location serving the source: `us-east-1` or `us-west-2`. Sources created before October 31, 2026 keep the AWS region they were created in.',
      }),
    ),
    rtmp_url: Type.Optional(Type.String({ description: 'Ingest URL.' })),
    rtmps_url: Type.Optional(
      Type.String({
        description:
          "RTMPS ingest URL (port 443). Configure your encoder with this URL and the source's stream key.",
      }),
    ),
  },
  { ref: 'UpdateSourceResponseData' },
)

export type UpdateSourceResponseData = Static<typeof UpdateSourceResponseDataSchema>

export const UpdateSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateSourceResponse' },
)

export type UpdateSourceResponse = Static<typeof UpdateSourceResponseSchema>

export const UpdateUserBroadcastStateRequestSchema = Type.Object(
  {
    chat_option: Type.Optional(
      Type.Union([Type.Integer(), Type.String()], {
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
      }),
    ),
    locale: Type.Optional(Type.String({ description: 'Broadcast language. `PUBLISH` only.' })),
    should_not_tweet: Type.Optional(
      Type.Union([Type.Boolean(), Type.String(), Type.Integer()], {
        description:
          'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
      }),
    ),
    state: Type.String({ description: '`PUBLISH` or `END`.' }),
    title: Type.Optional(Type.String({ description: 'Broadcast title. `PUBLISH` only.' })),
  },
  { ref: 'UpdateUserBroadcastStateRequest' },
)

export type UpdateUserBroadcastStateRequest = Static<typeof UpdateUserBroadcastStateRequestSchema>

export const UpdateUserBroadcastStateResponseDataBroadcastSchema = Type.Object(
  {
    available_for_replay: Type.Optional(
      Type.Boolean({ description: 'Whether a replay is available.' }),
    ),
    broadcast_id: Type.Optional(Type.String({ description: 'Broadcast id.' })),
    chat_option: Type.Optional(
      Type.Integer({
        description:
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
      }),
    ),
    created_at_ms: Type.Optional(
      Type.String({
        description: 'Creation time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    end_ms: Type.Optional(
      Type.String({ description: 'End time, milliseconds since Unix epoch (decimal string).' }),
    ),
    height: Type.Optional(Type.Integer({ description: 'Video height in pixels.' })),
    id: Type.String({ description: 'Broadcast id; equal to `broadcast_id`.' }),
    image_url: Type.Optional(Type.String({ description: 'Thumbnail URL.' })),
    image_url_medium: Type.Optional(Type.String({ description: 'Medium thumbnail URL.' })),
    image_url_small: Type.Optional(Type.String({ description: 'Small thumbnail URL.' })),
    is_high_latency: Type.Optional(
      Type.Boolean({ description: 'Whether the broadcast is high latency.' }),
    ),
    language: Type.Optional(Type.String({ description: 'Broadcast language.' })),
    media_id: Type.Optional(Type.String({ description: 'Numeric media id from `media_key`.' })),
    media_key: Type.Optional(Type.String({ description: "Media key of the broadcast's video." })),
    scheduled_end_ms: Type.Optional(
      Type.String({
        description: 'Scheduled end time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    scheduled_start_ms: Type.Optional(
      Type.String({
        description: 'Scheduled start time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    start_ms: Type.Optional(
      Type.String({ description: 'Start time, milliseconds since Unix epoch (decimal string).' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          '`NOT_STARTED`, `RUNNING`, `TIMED_OUT`, `ENDED`, `PRE_PUBLISHED` or `CANCELED`.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Broadcast title.' })),
    total_watched: Type.Optional(Type.String({ description: 'Total viewers (decimal string).' })),
    total_watching: Type.Optional(
      Type.String({ description: 'Current viewers (decimal string).' }),
    ),
    tweet_id: Type.Optional(
      Type.String({ description: 'Id of the Post announcing the broadcast.' }),
    ),
    twitter_user_id: Type.Optional(Type.String({ description: "Owner's user id." })),
    updated_at_ms: Type.Optional(
      Type.String({
        description: 'Last update time, milliseconds since Unix epoch (decimal string).',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Video width in pixels.' })),
  },
  { ref: 'UpdateUserBroadcastStateResponseDataBroadcast', additionalProperties: false },
)

export type UpdateUserBroadcastStateResponseDataBroadcast = Static<
  typeof UpdateUserBroadcastStateResponseDataBroadcastSchema
>

export const UpdateUserBroadcastStateResponseDataSchema = Type.Object(
  {
    broadcast: Type.Optional(UpdateUserBroadcastStateResponseDataBroadcastSchema),
    success: Type.Optional(Type.Boolean({ description: '`true` once `END` succeeds.' })),
    tweet_error: Type.Optional(
      Type.String({
        description:
          'Why the announcing Post failed, on `PUBLISH`. Omitted when the Post went out or `should_not_tweet` was true.',
      }),
    ),
  },
  { ref: 'UpdateUserBroadcastStateResponseData' },
)

export type UpdateUserBroadcastStateResponseData = Static<
  typeof UpdateUserBroadcastStateResponseDataSchema
>

export const UpdateUserBroadcastStateResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateUserBroadcastStateResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateUserBroadcastStateResponse' },
)

export type UpdateUserBroadcastStateResponse = Static<typeof UpdateUserBroadcastStateResponseSchema>

export const UpdateUserSourceRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1, description: 'New label for the source.' }) },
  { ref: 'UpdateUserSourceRequest', additionalProperties: false },
)

export type UpdateUserSourceRequest = Static<typeof UpdateUserSourceRequestSchema>

export const UpdateUserSourceResponseDataSourceCreationOriginSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'UpdateUserSourceResponseDataSourceCreationOrigin', additionalProperties: false },
)

export type UpdateUserSourceResponseDataSourceCreationOrigin = Static<
  typeof UpdateUserSourceResponseDataSourceCreationOriginSchema
>

export const UpdateUserSourceResponseDataSourceVideoServiceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name, e.g. `PublicApi`.' })),
    original_name: Type.Optional(
      Type.String({ description: 'Upper-case name, e.g. `PUBLIC_API`.' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Numeric value.' })),
  },
  { ref: 'UpdateUserSourceResponseDataSourceVideoService', additionalProperties: false },
)

export type UpdateUserSourceResponseDataSourceVideoService = Static<
  typeof UpdateUserSourceResponseDataSourceVideoServiceSchema
>

export const UpdateUserSourceResponseDataSourceSchema = Type.Object(
  {
    creation_origin: Type.Optional(UpdateUserSourceResponseDataSourceCreationOriginSchema),
    creation_time: Type.Optional(
      Type.Integer({ description: 'Creation time, ms since Unix epoch.' }),
    ),
    id: Type.String({ description: 'Source id; also the RTMP stream key.' }),
    is360: Type.Optional(Type.Boolean({ description: 'Whether the source streams 360° video.' })),
    is_stream_active: Type.Optional(
      Type.Boolean({ description: 'Whether an encoder is currently sending video to the source.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Label for the source.' })),
    owner_id: Type.Optional(
      Type.Integer({
        description:
          "Owner's numeric user id. Exceeds the exact integer range of many JSON parsers.",
      }),
    ),
    rtmp_region: Type.Optional(
      Type.String({
        description:
          'Ingest region as an AWS region name, e.g. `us-east-1` or `us-west-2`. Accepted as `region` when creating a source.',
      }),
    ),
    rtmp_stream_key: Type.Optional(Type.String({ description: 'Stream key; equal to `id`.' })),
    rtmp_url: Type.Optional(Type.String({ description: 'RTMP ingest URL.' })),
    rtmps_url: Type.Optional(Type.String({ description: 'RTMPS ingest URL (port 443).' })),
    video_service: Type.Optional(UpdateUserSourceResponseDataSourceVideoServiceSchema),
  },
  { ref: 'UpdateUserSourceResponseDataSource', additionalProperties: false },
)

export type UpdateUserSourceResponseDataSource = Static<
  typeof UpdateUserSourceResponseDataSourceSchema
>

export const UpdateUserSourceResponseDataSchema = Type.Object(
  { source: UpdateUserSourceResponseDataSourceSchema },
  { ref: 'UpdateUserSourceResponseData' },
)

export type UpdateUserSourceResponseData = Static<typeof UpdateUserSourceResponseDataSchema>

export const UpdateUserSourceResponseSchema = Type.Object(
  {
    data: Type.Optional(UpdateUserSourceResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UpdateUserSourceResponse' },
)

export type UpdateUserSourceResponse = Static<typeof UpdateUserSourceResponseSchema>

export const UploadComplianceJobSubmissionRequestSchema = Type.Object(
  {
    submission: Type.String({ description: 'The newline-delimited ID file, forwarded verbatim.' }),
  },
  { ref: 'UploadComplianceJobSubmissionRequest', additionalProperties: false },
)

export type UploadComplianceJobSubmissionRequest = Static<
  typeof UploadComplianceJobSubmissionRequestSchema
>

export const UploadComplianceJobSubmissionResponseSchema = Type.Object(
  { data: Type.Optional(ComplianceJobSchema), errors: Type.Optional(Type.Array(ProblemSchema)) },
  { ref: 'UploadComplianceJobSubmissionResponse' },
)

export type UploadComplianceJobSubmissionResponse = Static<
  typeof UploadComplianceJobSubmissionResponseSchema
>

export const UsersIdBlockRequestSchema = Type.Object(
  { target_user_id: Type.String({ pattern: '^[0-9]{1,19}$' }) },
  { ref: 'UsersIdBlockRequest', additionalProperties: false },
)

export type UsersIdBlockRequest = Static<typeof UsersIdBlockRequestSchema>

export const UsersIdBlockResponseDataSchema = Type.Object(
  {
    blocking: Type.Boolean({
      description: 'Indicates whether the user is blocked by the source user.',
    }),
  },
  { ref: 'UsersIdBlockResponseData' },
)

export type UsersIdBlockResponseData = Static<typeof UsersIdBlockResponseDataSchema>

export const UsersIdBlockResponseSchema = Type.Object(
  {
    data: Type.Optional(UsersIdBlockResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UsersIdBlockResponse' },
)

export type UsersIdBlockResponse = Static<typeof UsersIdBlockResponseSchema>

export const UsersIdUnblockResponseDataSchema = Type.Object(
  {
    blocking: Type.Boolean({
      description: 'Indicates whether the source User is blocking the target User.',
    }),
  },
  { ref: 'UsersIdUnblockResponseData' },
)

export type UsersIdUnblockResponseData = Static<typeof UsersIdUnblockResponseDataSchema>

export const UsersIdUnblockResponseSchema = Type.Object(
  {
    data: Type.Optional(UsersIdUnblockResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'UsersIdUnblockResponse' },
)

export type UsersIdUnblockResponse = Static<typeof UsersIdUnblockResponseSchema>

export const ValidateAccountActivitySubscriptionResponseDataSchema = Type.Object(
  { subscribed: Type.Boolean({ description: 'Whether the user has an active subscription.' }) },
  { ref: 'ValidateAccountActivitySubscriptionResponseData' },
)

export type ValidateAccountActivitySubscriptionResponseData = Static<
  typeof ValidateAccountActivitySubscriptionResponseDataSchema
>

export const ValidateAccountActivitySubscriptionResponseSchema = Type.Object(
  {
    data: Type.Optional(ValidateAccountActivitySubscriptionResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ValidateAccountActivitySubscriptionResponse' },
)

export type ValidateAccountActivitySubscriptionResponse = Static<
  typeof ValidateAccountActivitySubscriptionResponseSchema
>

export const ValidateWebhooksResponseDataSchema = Type.Object(
  {
    valid: Type.Boolean({
      description: 'Indicates whether the CRC validation check was triggered.',
    }),
  },
  { ref: 'ValidateWebhooksResponseData' },
)

export type ValidateWebhooksResponseData = Static<typeof ValidateWebhooksResponseDataSchema>

export const ValidateWebhooksResponseSchema = Type.Object(
  {
    data: Type.Optional(ValidateWebhooksResponseDataSchema),
    errors: Type.Optional(Type.Array(ProblemSchema)),
  },
  { ref: 'ValidateWebhooksResponse' },
)

export type ValidateWebhooksResponse = Static<typeof ValidateWebhooksResponseSchema>

export const WebhookConfigIdSchema = Type.String({
  ref: 'WebhookConfigId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a WebhookConfig',
})

export type WebhookConfigId = Static<typeof WebhookConfigIdSchema>

export const AnalyticsFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('app_install_attempts'),
        Type.Literal('app_opens'),
        Type.Literal('bookmarks'),
        Type.Literal('detail_expands'),
        Type.Literal('email_tweet'),
        Type.Literal('engagements'),
        Type.Literal('follows'),
        Type.Literal('hashtag_clicks'),
        Type.Literal('id'),
        Type.Literal('impressions'),
        Type.Literal('likes'),
        Type.Literal('media_views'),
        Type.Literal('permalink_clicks'),
        Type.Literal('quote_tweets'),
        Type.Literal('replies'),
        Type.Literal('retweets'),
        Type.Literal('shares'),
        Type.Literal('timestamp'),
        Type.Literal('timestamped_metrics'),
        Type.Literal('unfollows'),
        Type.Literal('unlikes'),
        Type.Literal('url_clicks'),
        Type.Literal('user_profile_clicks'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Analytics object.',
      },
    ),
  ),
)
export const BroadcastChatMessageExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('author_id'), { minItems: 1, uniqueItems: true })),
)
export const BroadcastChatMessageFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('author_name'),
        Type.Literal('author_username'),
        Type.Literal('broadcast_id'),
        Type.Literal('created_at_ms'),
        Type.Literal('id'),
        Type.Literal('relay_source'),
        Type.Literal('relay_user'),
        Type.Literal('reply_to'),
        Type.Literal('text'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a BroadcastChatMessage object.',
      },
    ),
  ),
)
export const BroadcastChatMuteExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('user_id'), { minItems: 1, uniqueItems: true })),
)
export const BroadcastChatMuteFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('end_at_ms'), {
      minItems: 1,
      uniqueItems: true,
      description: 'The fields available for a BroadcastChatMute object.',
    }),
  ),
)
export const BroadcastFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('available_for_replay'),
        Type.Literal('broadcast_id'),
        Type.Literal('chat_option'),
        Type.Literal('created_at_ms'),
        Type.Literal('end_ms'),
        Type.Literal('height'),
        Type.Literal('id'),
        Type.Literal('image_url'),
        Type.Literal('image_url_medium'),
        Type.Literal('image_url_small'),
        Type.Literal('is_high_latency'),
        Type.Literal('language'),
        Type.Literal('live_category_id'),
        Type.Literal('media_key'),
        Type.Literal('scheduled_end_ms'),
        Type.Literal('scheduled_start_ms'),
        Type.Literal('share_url'),
        Type.Literal('source_id'),
        Type.Literal('start_ms'),
        Type.Literal('state'),
        Type.Literal('title'),
        Type.Literal('total_watched'),
        Type.Literal('total_watching'),
        Type.Literal('tweet_id'),
        Type.Literal('twitter_user_id'),
        Type.Literal('updated_at_ms'),
        Type.Literal('width'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Broadcast object.',
      },
    ),
  ),
)
export const CallExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('host_id'), { minItems: 1, uniqueItems: true })),
)
export const CallFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('conversation_id'),
        Type.Literal('created_at'),
        Type.Literal('id'),
        Type.Literal('join_policy'),
        Type.Literal('join_url'),
        Type.Literal('participant_count'),
        Type.Literal('title'),
        Type.Literal('viewer_may_join'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Call object.' },
    ),
  ),
)
export const ChatConversationExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('admin_ids'),
        Type.Literal('member_ids'),
        Type.Literal('participant_ids'),
      ]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const ChatConversationFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('admin_settings'),
        Type.Literal('created_at'),
        Type.Literal('group_avatar_url'),
        Type.Literal('group_description'),
        Type.Literal('group_description_key_version'),
        Type.Literal('group_name'),
        Type.Literal('id'),
        Type.Literal('invite'),
        Type.Literal('is_archived'),
        Type.Literal('is_muted'),
        Type.Literal('last_read_event_id'),
        Type.Literal('message_ttl_ms'),
        Type.Literal('newest_event_id'),
        Type.Literal('pending_member_ids'),
        Type.Literal('screen_capture_blocking_enabled'),
        Type.Literal('screen_capture_detection_enabled'),
        Type.Literal('type'),
        Type.Literal('unread'),
        Type.Literal('updated_at'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatConversation object.',
      },
    ),
  ),
)
export const ChatGroupInviteFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('conversation_id'),
        Type.Literal('expires_at'),
        Type.Literal('group_avatar_url'),
        Type.Literal('group_name'),
        Type.Literal('invite_url'),
        Type.Literal('join_state'),
        Type.Literal('member_count'),
        Type.Literal('token'),
        Type.Literal('welcome_message'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatGroupInvite object.',
      },
    ),
  ),
)
export const ChatMessageEventFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('conversation_id'),
        Type.Literal('conversation_key_version'),
        Type.Literal('conversation_token'),
        Type.Literal('created_at'),
        Type.Literal('encoded_event'),
        Type.Literal('id'),
        Type.Literal('is_trusted'),
        Type.Literal('message_event_signature'),
        Type.Literal('previous_id'),
        Type.Literal('sender_id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatMessageEvent object.',
      },
    ),
  ),
)
export const ChatMessageRequestDetailFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('conversation_id'),
        Type.Literal('conversation_key_events'),
        Type.Literal('has_more_events'),
        Type.Literal('message_events'),
        Type.Literal('message_request_state'),
        Type.Literal('participant_id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatMessageRequestDetail object.',
      },
    ),
  ),
)
export const ChatMessageRequestFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('conversation_id'),
        Type.Literal('conversation_key_events'),
        Type.Literal('encoded_message_create_event'),
        Type.Literal('has_more_events'),
        Type.Literal('message_events'),
        Type.Literal('sender_id'),
        Type.Literal('sender_recently_modified_profile'),
        Type.Literal('social_proof_user_ids'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatMessageRequest object.',
      },
    ),
  ),
)
export const ChatPinnedMessageFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('encoded_event'), {
      minItems: 1,
      uniqueItems: true,
      description: 'The fields available for a ChatPinnedMessage object.',
    }),
  ),
)
export const ChatSettingsFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('allow_dms_from'),
        Type.Literal('always_allow_dms_from_subscribers'),
        Type.Literal('av_settings'),
        Type.Literal('dm_quality_filter'),
        Type.Literal('dm_receipt_settings'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ChatSettings object.',
      },
    ),
  ),
)
export const CommunityFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('access'),
        Type.Literal('created_at'),
        Type.Literal('description'),
        Type.Literal('id'),
        Type.Literal('join_policy'),
        Type.Literal('member_count'),
        Type.Literal('name'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Community object.',
      },
    ),
  ),
)
export const ComplianceJobFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('download_expires_at'),
        Type.Literal('download_url'),
        Type.Literal('id'),
        Type.Literal('name'),
        Type.Literal('resumable'),
        Type.Literal('status'),
        Type.Literal('type'),
        Type.Literal('upload_expires_at'),
        Type.Literal('upload_url'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ComplianceJob object.',
      },
    ),
  ),
)
export const ConnectionFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('client_ip'),
        Type.Literal('connected_at'),
        Type.Literal('disconnect_reason'),
        Type.Literal('disconnected_at'),
        Type.Literal('endpoint_name'),
        Type.Literal('id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Connection object.',
      },
    ),
  ),
)
export const DmEventExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments.media_keys'),
        Type.Literal('attachments.media_keys'),
        Type.Literal('participant_ids'),
        Type.Literal('referenced_posts'),
        Type.Literal('sender_id'),
      ]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const DmEventFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments'),
        Type.Literal('created_at'),
        Type.Literal('dm_conversation_id'),
        Type.Literal('entities'),
        Type.Literal('event_type'),
        Type.Literal('id'),
        Type.Literal('text'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a DmEvent object.' },
    ),
  ),
)
export const ListExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true })),
)
export const ListFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('description'),
        Type.Literal('follower_count'),
        Type.Literal('id'),
        Type.Literal('member_count'),
        Type.Literal('name'),
        Type.Literal('private'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a List object.' },
    ),
  ),
)
export const MediaAnalyticsFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('cta_url_clicks'),
        Type.Literal('cta_watch_clicks'),
        Type.Literal('media_key'),
        Type.Literal('play_from_tap'),
        Type.Literal('playback25'),
        Type.Literal('playback50'),
        Type.Literal('playback75'),
        Type.Literal('playback_complete'),
        Type.Literal('playback_start'),
        Type.Literal('timestamp'),
        Type.Literal('timestamped_metrics'),
        Type.Literal('video_views'),
        Type.Literal('watch_time_ms'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a MediaAnalytics object.',
      },
    ),
  ),
)
export const MediaFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('alt_text'),
        Type.Literal('duration_ms'),
        Type.Literal('height'),
        Type.Literal('media_key'),
        Type.Literal('non_public_metrics'),
        Type.Literal('organic_metrics'),
        Type.Literal('preview_image_url'),
        Type.Literal('promoted_metrics'),
        Type.Literal('public_metrics'),
        Type.Literal('revenue'),
        Type.Literal('type'),
        Type.Literal('url'),
        Type.Literal('variants'),
        Type.Literal('width'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Media object.' },
    ),
  ),
)
export const NewsFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('category'),
        Type.Literal('cluster_posts_results'),
        Type.Literal('contexts'),
        Type.Literal('contexts'),
        Type.Literal('contexts'),
        Type.Literal('contexts'),
        Type.Literal('disclaimer'),
        Type.Literal('hook'),
        Type.Literal('id'),
        Type.Literal('keywords'),
        Type.Literal('name'),
        Type.Literal('summary'),
        Type.Literal('updated_at'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a News object.' },
    ),
  ),
)
export const NoteFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('id'),
        Type.Literal('info'),
        Type.Literal('scoring_status'),
        Type.Literal('status'),
        Type.Literal('test_result'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Note object.' },
    ),
  ),
)
export const PersonalizedTrendFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('category'),
        Type.Literal('post_count'),
        Type.Literal('trend_name'),
        Type.Literal('trending_since'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a PersonalizedTrend object.',
      },
    ),
  ),
)
export const PlaceFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('contained_within'),
        Type.Literal('country'),
        Type.Literal('country_code'),
        Type.Literal('full_name'),
        Type.Literal('geo'),
        Type.Literal('id'),
        Type.Literal('name'),
        Type.Literal('place_type'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Place object.' },
    ),
  ),
)
export const PollFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('duration_minutes'),
        Type.Literal('end_datetime'),
        Type.Literal('id'),
        Type.Literal('options'),
        Type.Literal('voting_status'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Poll object.' },
    ),
  ),
)
export const PostExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('article.cover_media'),
        Type.Literal('article.media_entities'),
        Type.Literal('attachments.media_keys'),
        Type.Literal('attachments.media_source_tweet'),
        Type.Literal('attachments.poll_ids'),
        Type.Literal('author_id'),
        Type.Literal('edit_history_post_ids'),
        Type.Literal('entities.mentions.username'),
        Type.Literal('geo.place_id'),
        Type.Literal('in_reply_to_user_id'),
        Type.Literal('referenced_posts'),
        Type.Literal('username'),
      ]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const PostFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('article'),
        Type.Literal('article_title'),
        Type.Literal('attachments'),
        Type.Literal('card_uri'),
        Type.Literal('community_id'),
        Type.Literal('context_annotations'),
        Type.Literal('conversation_id'),
        Type.Literal('created_at'),
        Type.Literal('display_text_range'),
        Type.Literal('edit_controls'),
        Type.Literal('entities'),
        Type.Literal('geo'),
        Type.Literal('id'),
        Type.Literal('lang'),
        Type.Literal('matched_media_notes'),
        Type.Literal('media_metadata'),
        Type.Literal('non_public_metrics'),
        Type.Literal('note_post'),
        Type.Literal('note_request_suggestions'),
        Type.Literal('organic_metrics'),
        Type.Literal('paid_partnership'),
        Type.Literal('possibly_sensitive'),
        Type.Literal('promoted_metrics'),
        Type.Literal('public_metrics'),
        Type.Literal('reply_settings'),
        Type.Literal('scopes'),
        Type.Literal('source'),
        Type.Literal('suggested_source_links'),
        Type.Literal('suggested_source_links_with_counts'),
        Type.Literal('text'),
        Type.Literal('withheld'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Post object.' },
    ),
  ),
)
export const PublicKeyFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('identity_public_key_signature'),
        Type.Literal('juicebox_config'),
        Type.Literal('public_key'),
        Type.Literal('public_key_version'),
        Type.Literal('signing_public_key'),
        Type.Literal('user_id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a PublicKey object.',
      },
    ),
  ),
)
export const RulesCountFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('all_project_client_apps'),
        Type.Literal('cap_per_client_app'),
        Type.Literal('cap_per_project'),
        Type.Literal('client_app_rules_count'),
        Type.Literal('project_rules_count'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a RulesCount object.',
      },
    ),
  ),
)
export const ScheduledCallExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('call_id'), Type.Literal('invitees'), Type.Literal('organizer_id')]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const ScheduledCallFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('calendar'),
        Type.Literal('call_id'),
        Type.Literal('description'),
        Type.Literal('end_time'),
        Type.Literal('id'),
        Type.Literal('join_url'),
        Type.Literal('occurrence_start_time'),
        Type.Literal('recurrence'),
        Type.Literal('start_time'),
        Type.Literal('status'),
        Type.Literal('time_zone'),
        Type.Literal('title'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a ScheduledCall object.',
      },
    ),
  ),
)
export const SpaceExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('creator_id'),
        Type.Literal('host_ids'),
        Type.Literal('invited_user_ids'),
        Type.Literal('speaker_ids'),
        Type.Literal('topic_ids'),
      ]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const SpaceFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('ended_at'),
        Type.Literal('id'),
        Type.Literal('is_ticketed'),
        Type.Literal('lang'),
        Type.Literal('participant_count'),
        Type.Literal('scheduled_start'),
        Type.Literal('started_at'),
        Type.Literal('state'),
        Type.Literal('subscriber_count'),
        Type.Literal('title'),
        Type.Literal('updated_at'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Space object.' },
    ),
  ),
)
export const TopicFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Topic object.' },
    ),
  ),
)
export const TrendFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('trend_name'), Type.Literal('tweet_count')]), {
      minItems: 1,
      uniqueItems: true,
      description: 'The fields available for a Trend object.',
    }),
  ),
)
export const TrendLocationFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('country'),
        Type.Literal('country_code'),
        Type.Literal('name'),
        Type.Literal('parent_id'),
        Type.Literal('place_type'),
        Type.Literal('woeid'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a TrendLocation object.',
      },
    ),
  ),
)
export const UsageFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('cap_reset_day'),
        Type.Literal('daily_client_app_usage'),
        Type.Literal('daily_project_usage'),
        Type.Literal('project_cap'),
        Type.Literal('project_id'),
        Type.Literal('project_usage'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a Usage object.' },
    ),
  ),
)
export const UserExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('affiliation'),
        Type.Literal('most_recent_post_id'),
        Type.Literal('pinned_post_id'),
      ]),
      { minItems: 1, uniqueItems: true },
    ),
  ),
)
export const UserFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('active_follower_count'),
        Type.Literal('confirmed_email'),
        Type.Literal('connection_status'),
        Type.Literal('created_at'),
        Type.Literal('description'),
        Type.Literal('entities'),
        Type.Literal('id'),
        Type.Literal('is_identity_verified'),
        Type.Literal('location'),
        Type.Literal('name'),
        Type.Literal('org_only'),
        Type.Literal('parody'),
        Type.Literal('profile_banner_url'),
        Type.Literal('profile_image_url'),
        Type.Literal('protected'),
        Type.Literal('public_metrics'),
        Type.Literal('receives_your_chat'),
        Type.Literal('receives_your_dm'),
        Type.Literal('subscriber_count'),
        Type.Literal('subscribes_to_you'),
        Type.Literal('subscription'),
        Type.Literal('subscription_type'),
        Type.Literal('url'),
        Type.Literal('username'),
        Type.Literal('verified'),
        Type.Literal('verified_followers_count'),
        Type.Literal('verified_type'),
        Type.Literal('withheld'),
      ]),
      { minItems: 1, uniqueItems: true, description: 'The fields available for a User object.' },
    ),
  ),
)
export const WebhookConfigFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('id'),
        Type.Literal('url'),
        Type.Literal('valid'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a WebhookConfig object.',
      },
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
