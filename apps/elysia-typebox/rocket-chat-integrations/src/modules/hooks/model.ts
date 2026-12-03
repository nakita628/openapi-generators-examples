import { t, type UnwrapSchema } from 'elysia'

export const HooksModel = {
  getHooksIntegrationIdTokenParams: t.Object({ integrationId: t.String(), token: t.String() }),
  getHooksIntegrationIdTokenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getHooksIntegrationIdTokenResponse429: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postHooksIntegrationIdTokenParams: t.Object({ integrationId: t.String(), token: t.String() }),
  postHooksIntegrationIdTokenBody: t.Object({
    text: t.String({ description: 'The message text to post.' }),
  }),
  postHooksIntegrationIdTokenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postHooksIntegrationIdTokenResponse429: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type HooksModel = { [k in keyof typeof HooksModel]: UnwrapSchema<(typeof HooksModel)[k]> }
