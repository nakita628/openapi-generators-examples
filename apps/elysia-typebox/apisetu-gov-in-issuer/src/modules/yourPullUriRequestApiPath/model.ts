import { t, type UnwrapSchema } from 'elysia'

export const YourPullUriRequestApiPathModel = {
  PullUriHeaders: t.Object({
    'content-type': t.Optional(t.String()),
    'x-digilocker-hmac': t.Optional(t.String()),
  }),
} as const

export type YourPullUriRequestApiPathModel = {
  [k in keyof typeof YourPullUriRequestApiPathModel]: UnwrapSchema<
    (typeof YourPullUriRequestApiPathModel)[k]
  >
}
