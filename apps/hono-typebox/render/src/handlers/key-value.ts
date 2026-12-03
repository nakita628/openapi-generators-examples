import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RegionSchema, KeyValuePOSTInputSchema, KeyValuePATCHInputSchema } from '../components'

export const keyValueHandler = new Hono()
  .get(
    '/key-value',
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
  .post('/key-value', tbValidator('json', KeyValuePOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/key-value/:redisId',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/key-value/:redisId',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/key-value/:redisId',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    tbValidator('json', KeyValuePATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/key-value/:redisId/connection-info',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key-value/:redisId/suspend',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/key-value/:redisId/resume',
    tbValidator('param', Type.Object({ redisId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
