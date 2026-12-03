import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'query',
      z.object({
        url: z.string(),
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      z.object({
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        url: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      z.object({
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        url: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
