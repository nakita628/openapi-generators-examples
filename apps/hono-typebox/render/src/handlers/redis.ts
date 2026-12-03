import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RegionSchema, RedisPOSTInputSchema, RedisPATCHInputSchema } from '../components'

export const redisHandler = new Hono()
  .get(
    '/redis',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        region: Type.Optional(Type.Array(RegionSchema)),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        ownerId: Type.Optional(Type.Array(Type.String())),
        environmentId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/redis', tbValidator('json', RedisPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/redis/:redisId', tbValidator('param', Type.Object({ redisId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/redis/:redisId',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redis/:redisId',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    tbValidator('json', RedisPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redis/:redisId/connection-info',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis/:redisId/suspend',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redis/:redisId/resume',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
