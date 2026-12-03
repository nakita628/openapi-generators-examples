import { t, type UnwrapSchema } from 'elysia'

export const MinuteUsageModel = {
  GetMinuteUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMinuteUsageBody: t.Object({
    month: t.Integer({
      minimum: 1,
      maximum: 12,
      description: 'The month being requested, with a value of 1-12.',
    }),
    year: t.Integer({
      minimum: 2018,
      maximum: 3000,
      description: 'The year being requested, in the format of YYYY.',
    }),
  }),
} as const

export type MinuteUsageModel = {
  [k in keyof typeof MinuteUsageModel]: UnwrapSchema<(typeof MinuteUsageModel)[k]>
}
