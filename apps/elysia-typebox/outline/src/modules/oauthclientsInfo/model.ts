import { t, type UnwrapSchema } from 'elysia'
import { OAuthClientSchema, PolicySchema } from '../../components/schemas'

export const OauthclientsInfoModel = {
  oauthClientsInfoBody: t.Object({
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
    ),
    clientId: t.Optional(
      t.String({
        maxLength: 1024,
        example: '2bquf8avrpdv31par42a',
        description:
          "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
      }),
    ),
  }),
  oauthClientsInfoResponse200: t.Object({
    data: t.Optional(OAuthClientSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  oauthClientsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthclientsInfoModel = {
  [k in keyof typeof OauthclientsInfoModel]: UnwrapSchema<(typeof OauthclientsInfoModel)[k]>
}
