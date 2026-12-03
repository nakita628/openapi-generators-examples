import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { JsonObjectSchema, LocationInputSchema } from '../components'

export const locationsHandler = new Hono()
  .get('/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/locations',
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(Type.String()),
        onConflict: Type.Optional(Type.Union([Type.Literal('refresh'), Type.Literal('reject')])),
      }),
    ),
    tbValidator('json', Type.Object({ target: Type.String(), type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    tbValidator(
      'json',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
        query: Type.Optional(JsonObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/locations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LocationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/locations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    tbValidator(
      'param',
      Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
