import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/file',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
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
  .get(
    '/templates/helm',
    sValidator(
      'query',
      v.object({
        repo: v.string(),
        chart: v.optional(v.string()),
        useCache: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    sValidator('param', v.object({ command: v.string() })),
    sValidator(
      'query',
      v.object({
        repo: v.optional(v.string()),
        chart: v.string(),
        version: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
