import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    sValidator('param', type({ publication_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    sValidator('param', type({ publication_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    sValidator('param', type({ publication_id: 'string' })),
    sValidator('query', type({ 'from?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    sValidator('param', type({ publication_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
