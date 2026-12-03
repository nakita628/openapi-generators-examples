import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const edgeConfigHandler = new Hono()
  .get('/edge-config', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/edge-config',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'items?': type({
          '[string]': type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).or(
            type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).array(),
          ),
        }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge-config/:edgeConfigId',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        slug: type('string')
          .and(/^[\\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/item/:edgeConfigItemKey',
    sValidator('param', type({ edgeConfigId: 'string', edgeConfigItemKey: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/edge-config/:edgeConfigId/items',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'create' | 'update' | 'upsert'",
              value: type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).or(
                type(
                  type(type(type(type('string').or('number')).or('boolean')).or('null')).or(
                    type({}),
                  ),
                ).array(),
              ),
            }),
          ).or(
            type({
              key: type('string')
                .and(/^[\\w-]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              operation: "'delete'",
            }),
          ),
        ).array(),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge-config/:edgeConfigId/token',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        label: type('string').narrow(
          (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/token/:token',
    sValidator('param', type({ edgeConfigId: 'string', token: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge-config/:edgeConfigId/tokens',
    sValidator('param', type({ edgeConfigId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator('json', type({ tokens: 'string[]', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
