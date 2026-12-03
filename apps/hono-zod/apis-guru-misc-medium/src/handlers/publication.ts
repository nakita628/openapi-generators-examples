import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    sValidator('param', z.object({ publication_slug: z.string().meta({ examples: ['codex'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    sValidator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    sValidator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ examples: ['2023-01-31T13:10:00'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    sValidator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
