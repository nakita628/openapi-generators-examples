import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/websets', sValidator('json', CreateWebsetParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v0/websets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('items')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateWebsetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v0/websets/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v0/websets/:id/cancel', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v0/websets/:webset/searches',
    sValidator('param', v.object({ webset: v.string() })),
    sValidator('json', CreateWebsetSearchParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/searches/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/searches/:id/cancel',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments',
    sValidator('param', v.object({ webset: v.string() })),
    sValidator('json', CreateEnrichmentParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v0/websets/:webset/enrichments/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    sValidator('json', UpdateEnrichmentParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/:webset/enrichments/:id/cancel',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v0/websets/:webset/items/:id',
    sValidator('param', v.object({ webset: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/websets/:webset/items',
    sValidator('param', v.object({ webset: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sourceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/websets/preview',
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', PreviewWebsetParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        websetId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/monitors', sValidator('json', CreateMonitorParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/monitors/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/monitors/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/monitors/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateMonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs',
    sValidator('param', v.object({ monitor: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/monitors/:monitor/runs/:id',
    sValidator('param', v.object({ monitor: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/imports',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/imports', sValidator('json', CreateImportParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/imports/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/imports/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/imports/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateImportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v0/webhooks', sValidator('json', CreateWebhookParametersSchema), (c) => { throw new Error('Not implemented') })
  .get('/v0/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v0/webhooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v0/webhooks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateWebhookParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/webhooks/:id/attempts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        eventType: v.optional(EventTypeSchema),
        successful: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/events',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v0/events/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
