import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const edgeConfigHandler = new Hono()
  .get('/edge-config', sValidator('query', v.partial(v.object({ teamId: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/edge-config',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({
        items: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            ),
            v.check((input) =>
              Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key)),
            ),
          ),
        ),
        slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge-config/:edgeConfigId',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({ slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    sValidator('param', v.object({ edgeConfigId: v.string(), edgeConfigItemKey: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        items: v.array(
          v.union([
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
              value: v.union([
                v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
                v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
              ]),
            }),
            v.object({
              key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
              operation: v.literal('delete'),
            }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator('json', v.strictObject({ label: v.pipe(v.string(), v.maxCodePoints(52)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    sValidator('param', v.object({ edgeConfigId: v.string(), token: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', v.object({ edgeConfigId: v.string() })),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator('json', v.strictObject({ tokens: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
