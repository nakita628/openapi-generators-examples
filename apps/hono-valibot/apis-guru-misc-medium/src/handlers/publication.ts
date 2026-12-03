import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    sValidator(
      'param',
      v.object({ publication_slug: v.pipe(v.string(), v.metadata({ examples: ['codex'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    sValidator(
      'param',
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    sValidator(
      'param',
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ from: v.pipe(v.string(), v.metadata({ examples: ['2023-01-31T13:10:00'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    sValidator(
      'param',
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
