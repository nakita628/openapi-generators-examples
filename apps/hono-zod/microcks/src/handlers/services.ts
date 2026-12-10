import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OperationOverrideDTOSchema, MetadataSchema } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ messages: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/services/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/services/:id/operation',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ operationName: z.string() })),
    sValidator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/services/labels', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/search',
    sValidator('query', z.object({ queryMap: z.record(z.string(), z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
