import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DataSchemaSchema, PartialQuerySchemaSchema, PatchesSchemaSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/compile',
    sValidator(
      'query',
      z.object({
        pretty: z.stringbool().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.stringbool().exactOptional(),
        instrument: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', PartialQuerySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/config',
    sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/data/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        input: z
          .record(z.string(), z.any())
          .meta({ examples: [{ input: { example: { flag: true } } }] })
          .exactOptional(),
        pretty: z.stringbool().exactOptional(),
        provenance: z.stringbool().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.stringbool().exactOptional(),
        instrument: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/data/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    sValidator('json', DataSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/data/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        pretty: z.stringbool().exactOptional(),
        provenance: z.stringbool().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.stringbool().exactOptional(),
        instrument: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/data/:path', sValidator('param', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/data/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator('json', PatchesSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/policies',
    sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/policies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/policies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ pretty: z.stringbool().exactOptional(), metrics: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/policies/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        pretty: z.stringbool().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query',
    sValidator(
      'query',
      z.object({
        pretty: z.stringbool().exactOptional(),
        explain: z.string().exactOptional(),
        metrics: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
