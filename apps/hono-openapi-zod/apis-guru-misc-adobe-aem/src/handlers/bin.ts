import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const binHandler = new Hono()
  .get(
    '/bin/querybuilder.json',
    describeRoute({
      operationId: 'getQuery',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      z.object({
        path: z.string(),
        'p.limit': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bin/querybuilder.json',
    describeRoute({
      operationId: 'postQuery',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      z.object({
        path: z.string(),
        'p.limit': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
