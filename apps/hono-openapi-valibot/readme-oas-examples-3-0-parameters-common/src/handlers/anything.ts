import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const anythingHandler = new Hono()
  .get(
    '/anything/:id',
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    validator('header', v.partial(v.object({ 'x-extra-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:id',
    describeRoute({
      summary: '[post] Summary',
      description: '[post] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    validator(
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
    validator('header', v.partial(v.object({ 'x-extra-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/:action',
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    describeRoute({
      summary: '[get] Summary',
      description: '[get] Description',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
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
    '/anything/:id/override',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
