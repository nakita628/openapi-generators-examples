import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    sValidator(
      'query',
      z.object({
        rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        directives: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        techniques: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/import',
    sValidator(
      'form',
      z.object({
        archive: z
          .file()
          .meta({
            description:
              'The ZIP archive file containing policies in a conventional layout and serialization format',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
