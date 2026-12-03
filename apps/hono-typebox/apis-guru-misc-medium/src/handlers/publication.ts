import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    tbValidator('param', Type.Object({ publication_slug: Type.String({ examples: ['codex'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    tbValidator(
      'param',
      Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    tbValidator(
      'param',
      Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ from: Type.Optional(Type.String({ examples: ['2023-01-31T13:10:00'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    tbValidator(
      'param',
      Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
