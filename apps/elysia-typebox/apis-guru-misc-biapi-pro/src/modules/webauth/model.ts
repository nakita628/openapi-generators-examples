import { t, type UnwrapSchema } from 'elysia'

export const WebauthModel = {
  getWebauthBody: t.Form({
    client_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Client Application ID' }),
    ),
    id_transfer: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the transfer' }),
    ),
    redirect_uri: t.Optional(t.String({ description: 'Redirect URI' })),
    state: t.Optional(t.String({ description: 'Optional state' })),
  }),
} as const

export type WebauthModel = {
  [k in keyof typeof WebauthModel]: UnwrapSchema<(typeof WebauthModel)[k]>
}
