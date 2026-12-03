import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const OauthV2AccessModel = {
  oauth_v2_accessQuery: t.Object({
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
    code: t.String(),
    redirect_uri: t.Optional(t.String()),
  }),
  oauth_v2_accessResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  oauth_v2_accessResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type OauthV2AccessModel = {
  [k in keyof typeof OauthV2AccessModel]: UnwrapSchema<(typeof OauthV2AccessModel)[k]>
}
