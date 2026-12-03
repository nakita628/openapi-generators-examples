import { t, type UnwrapSchema } from 'elysia'

export const ConfirmdestinationModel = {
  ConfirmTopicRuleDestinationParams: t.Object({
    confirmationToken: t.String({ minLength: 1, maxLength: 2048 }),
  }),
  ConfirmTopicRuleDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ConfirmdestinationModel = {
  [k in keyof typeof ConfirmdestinationModel]: UnwrapSchema<(typeof ConfirmdestinationModel)[k]>
}
