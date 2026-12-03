import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateAliasModelSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    sValidator(
      'query',
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    sValidator(
      'query',
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    ),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    sValidator(
      'query',
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string().default('@rnd').exactOptional(),
      }),
    ),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    sValidator(
      'query',
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    sValidator(
      'query',
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        continueFrom: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
