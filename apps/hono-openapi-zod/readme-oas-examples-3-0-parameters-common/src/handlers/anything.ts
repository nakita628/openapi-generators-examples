import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('header', z.object({ 'x-extra-id': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-extra-id': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.enum(['lists', 'statistics']),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        action: z.enum(['lists', 'statistics']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/:id/override',
    describeRoute({ responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
