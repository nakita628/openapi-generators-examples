import { t, type UnwrapSchema } from 'elysia'

export const YourPullDocRequestApiPathModel = {
  PullDocHeaders: t.Object({
    'content-type': t.Optional(t.String()),
    'x-digilocker-hmac': t.Optional(t.String()),
  }),
} as const

export type YourPullDocRequestApiPathModel = {
  [k in keyof typeof YourPullDocRequestApiPathModel]: UnwrapSchema<
    (typeof YourPullDocRequestApiPathModel)[k]
  >
}
