import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  healthCheckHeaders: t.Object({ 'accept-language': t.String({ example: 'en-US' }) }),
  healthCheckResponse200: t.Object({
    allGood: t.Optional(
      t.Union([t.Boolean({ description: '**indicator**: `true` signifies health' }), t.Null()]),
    ),
    capiOk: t.Optional(
      t.Union([t.Boolean({ description: '**indicator**: `true` signifies health' }), t.Null()]),
    ),
    dbOk: t.Optional(
      t.Union([t.Boolean({ description: '**indicator**: `true` signifies health' }), t.Null()]),
    ),
    memcachedOk: t.Optional(
      t.Union([t.Boolean({ description: '**indicator**: `true` signifies health' }), t.Null()]),
    ),
    message: t.Optional(
      t.Union([
        t.String({
          description:
            '**natural-language description** of any issues regarding the health of the API',
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
