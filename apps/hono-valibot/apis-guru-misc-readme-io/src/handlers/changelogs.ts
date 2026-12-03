import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    sValidator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/changelogs', sValidator('json', ChangelogSchema), (c) => { throw new Error('Not implemented') })
  .get('/changelogs/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/changelogs/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/changelogs/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
