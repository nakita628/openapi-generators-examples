import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const anythingHandler = new Hono()
  .get(
    '/anything/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-extra-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-extra-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/:action',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.picklist(['lists', 'statistics']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/:action/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        action: v.picklist(['lists', 'statistics']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/anything/:id/override', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
