import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateWebsetParametersSchema,
  CreateEnrichmentParametersSchema,
  UpdateWebsetRequestSchema,
  CreateWebsetSearchParametersSchema,
  UpdateEnrichmentParametersSchema,
  PreviewWebsetParametersSchema,
  CreateMonitorParametersSchema,
  UpdateMonitorSchema,
  CreateImportParametersSchema,
  UpdateImportSchema,
  CreateWebhookParametersSchema,
  EventTypeSchema,
  UpdateWebhookParametersSchema,
} from '../components'

export const v0Handler = new Hono()
  .get('/v0/teams/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v0/websets',
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        search: z.string().min(2).max(50).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/websets', sValidator('json', CreateWebsetParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v0/websets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('items')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateWebsetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v0/websets/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v0/websets/:id/cancel', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v0/websets/:webset/searches',
    sValidator('param', z.object({ webset: z.string() })),
    sValidator('json', CreateWebsetSearchParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/searches/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/searches/:id/cancel',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments',
    sValidator('param', z.object({ webset: z.string() })),
    sValidator('json', CreateEnrichmentParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    sValidator('json', UpdateEnrichmentParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments/:id/cancel',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/items/:id',
    sValidator('param', z.object({ webset: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items',
    sValidator('param', z.object({ webset: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/preview',
    sValidator('query', z.object({ search: z.stringbool().exactOptional() })),
    sValidator('json', PreviewWebsetParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors',
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        websetId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/monitors', sValidator('json', CreateMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/monitors/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/monitors/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/monitors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateMonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs',
    sValidator('param', z.object({ monitor: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs/:id',
    sValidator('param', z.object({ monitor: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/imports',
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/imports', sValidator('json', CreateImportParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/imports/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/imports/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/imports/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateImportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks',
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/webhooks', sValidator('json', CreateWebhookParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/webhooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/webhooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/webhooks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateWebhookParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks/:id/attempts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        eventType: EventTypeSchema.exactOptional(),
        successful: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/events',
    sValidator(
      'query',
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'webset.created',
                'webset.deleted',
                'webset.paused',
                'webset.idle',
                'webset.search.created',
                'webset.search.canceled',
                'webset.search.completed',
                'webset.search.updated',
                'import.created',
                'import.completed',
                'webset.item.created',
                'webset.item.enriched',
                'monitor.created',
                'monitor.updated',
                'monitor.deleted',
                'monitor.run.created',
                'monitor.run.completed',
                'webset.export.created',
                'webset.export.completed',
              ]),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0/events/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
