import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InfluxQLQuerySchema, LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query',
    sValidator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'accept-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
          })
          .exactOptional(),
        'content-type': z.enum(['application/json', 'application/vnd.flux']).exactOptional(),
      }),
    ),
    sValidator('json', z.xor([QuerySchema, InfluxQLQuerySchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-type': z.literal('application/json').exactOptional(),
      }),
    ),
    sValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/ast',
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-type': z.literal('application/json').exactOptional(),
      }),
    ),
    sValidator('json', LanguageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
