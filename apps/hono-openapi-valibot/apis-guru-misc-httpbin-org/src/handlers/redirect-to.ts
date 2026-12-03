import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        url: v.string(),
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        url: v.string(),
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
      v.object({
        status_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        url: v.string(),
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
