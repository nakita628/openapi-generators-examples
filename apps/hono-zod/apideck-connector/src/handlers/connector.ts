import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApisFilterSchema, ConnectorsFilterSchema, UnifiedApiIdSchema } from '../components'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    sValidator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ApisFilterSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    sValidator('param', z.object({ id: z.string(), resource_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    sValidator('param', z.object({ id: z.string(), resource_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors',
    sValidator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ConnectorsFilterSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    sValidator('param', z.object({ id: z.string(), doc_id: z.string() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    sValidator('param', z.object({ id: z.string(), resource_id: z.string() })),
    sValidator('query', z.object({ unified_api: UnifiedApiIdSchema.exactOptional() })),
    sValidator('header', z.object({ 'x-apideck-app-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
