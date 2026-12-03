import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApisFilterSchema, ConnectorsFilterSchema, UnifiedApiIdSchema } from '../components'

export const connectorHandler = new Hono()
  .get(
    '/connector/apis',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(ApisFilterSchema),
      }),
    ),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id',
    sValidator('param', v.object({ id: v.string(), resource_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/apis/:id/resources/:resource_id/coverage',
    sValidator('param', v.object({ id: v.string(), resource_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(ConnectorsFilterSchema),
      }),
    ),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/docs/:doc_id',
    sValidator('param', v.object({ id: v.string(), doc_id: v.string() })),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connector/connectors/:id/resources/:resource_id',
    sValidator('param', v.object({ id: v.string(), resource_id: v.string() })),
    sValidator('query', v.partial(v.object({ unified_api: UnifiedApiIdSchema }))),
    sValidator('header', v.object({ 'x-apideck-app-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
