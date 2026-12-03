import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const OauthAccessModel = {
  oauth_accessQuery: t.Object({
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    code: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    single_channel: t.Optional(t.Boolean()),
  }),
  oauth_accessResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  oauth_accessResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type OauthAccessModel = {
  [k in keyof typeof OauthAccessModel]: UnwrapSchema<(typeof OauthAccessModel)[k]>
}
