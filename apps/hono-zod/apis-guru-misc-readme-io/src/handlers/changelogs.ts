import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/changelogs', sValidator('json', ChangelogSchema), (c) => { throw new Error('Not implemented') })
  .get('/changelogs/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/changelogs/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/changelogs/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
