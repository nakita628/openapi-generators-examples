import { t, type UnwrapSchema } from 'elysia'
import { SignedTokenRequestSchema, TokenRequestSchema } from '../../components/schemas'

export const KeysModel = {
  requestAccessTokenParams: t.Object({ keyName: t.String() }),
  requestAccessTokenQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  requestAccessTokenHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  requestAccessTokenBody: t.Union([TokenRequestSchema, SignedTokenRequestSchema]),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
