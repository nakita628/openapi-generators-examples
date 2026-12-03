import { t, type UnwrapSchema } from 'elysia'
import { AppWithLastVersionSchema } from '../../components/schemas'

export const AppsUModel = {
  getGuestEntryByCustomPathParams: t.Object({ custom_path: t.String() }),
  getPublicAppByCustomPathParams: t.Object({ custom_path: t.String() }),
  getPublicAppByCustomPathResponse200: t.Intersect([
    AppWithLastVersionSchema,
    t.Object({ workspace_id: t.Optional(t.String()) }),
  ]),
  getAppEmbedTokenByCustomPathParams: t.Object({ custom_path: t.String() }),
  getAppEmbedTokenByCustomPathQuery: t.Object({ sdk_consent: t.Optional(t.Boolean()) }),
} as const

export type AppsUModel = { [k in keyof typeof AppsUModel]: UnwrapSchema<(typeof AppsUModel)[k]> }
