import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  ListNamedShadowsForThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListNamedShadowsForThingQuery: t.Object({
    nextToken: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListNamedShadowsForThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
