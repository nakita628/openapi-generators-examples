import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    sValidator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    sValidator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    sValidator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    sValidator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    sValidator('param', z.object({ taxon: z.string(), object_category: z.string() })),
    sValidator(
      'query',
      z.object({
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    sValidator('param', z.object({ taxon2: z.string(), taxon1: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    sValidator('param', z.object({ taxon2: z.string(), taxon1: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
