import { t, type UnwrapSchema } from 'elysia'

export const ValidateemailModel = {
  ValidateEmailBody: t.Object(
    { source: t.String({ description: 'String variable or text value' }) },
    { example: { source: 'some user @ bademail-com' } },
  ),
} as const

export type ValidateemailModel = {
  [k in keyof typeof ValidateemailModel]: UnwrapSchema<(typeof ValidateemailModel)[k]>
}
