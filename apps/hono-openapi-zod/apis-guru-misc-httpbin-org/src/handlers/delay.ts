import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const delayHandler = new Hono()
  .get(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/delay/:delay',
    describeRoute({
      responses: { '200': { description: 'A delayed response.' } },
      summary: 'Returns a delayed response (max of 10 seconds).',
      tags: ['Dynamic data'],
    }),
    validator(
      'param',
      z.object({
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
