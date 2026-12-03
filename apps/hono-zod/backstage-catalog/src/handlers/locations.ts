import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JsonObjectSchema, LocationInputSchema } from '../components'

export const locationsHandler = new Hono()
  .get('/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/locations',
    sValidator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        onConflict: z.enum(['refresh', 'reject']).exactOptional(),
      }),
    ),
    sValidator('json', z.object({ target: z.string(), type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    sValidator(
      'json',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/locations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LocationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/locations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    sValidator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
