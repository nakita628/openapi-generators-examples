import { t, type UnwrapSchema } from 'elysia'

export const DevFetchApiKeyModel = {
  devFetchApiKeyBody: t.Object({
    username: t.String({
      example: 'iago@zulip.com',
      description: 'The email address for the user that owns the API key.\n',
    }),
  }),
} as const

export type DevFetchApiKeyModel = {
  [k in keyof typeof DevFetchApiKeyModel]: UnwrapSchema<(typeof DevFetchApiKeyModel)[k]>
}
