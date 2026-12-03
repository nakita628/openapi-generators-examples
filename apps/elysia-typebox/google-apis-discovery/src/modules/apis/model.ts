import { t, type UnwrapSchema } from 'elysia'

export const ApisModel = {
  discoveryApisListQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
    name: t.Optional(t.String()),
    preferred: t.Optional(t.Boolean()),
  }),
  discoveryApisGetRestParams: t.Object({ api: t.String(), version: t.String() }),
  discoveryApisGetRestQuery: t.Object({
    alt: t.Optional(t.Literal('json')),
    fields: t.Optional(t.String()),
    key: t.Optional(t.String()),
    oauth_token: t.Optional(t.String()),
    prettyPrint: t.Optional(t.Boolean()),
    quotaUser: t.Optional(t.String()),
    userIp: t.Optional(t.String()),
  }),
} as const

export type ApisModel = { [k in keyof typeof ApisModel]: UnwrapSchema<(typeof ApisModel)[k]> }
