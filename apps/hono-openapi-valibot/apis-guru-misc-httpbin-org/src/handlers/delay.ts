import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        delay: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
