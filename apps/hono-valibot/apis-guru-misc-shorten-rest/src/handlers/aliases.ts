import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAliasModelSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    sValidator(
      'query',
      v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    sValidator(
      'query',
      v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
    ),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    sValidator(
      'query',
      v.object({
        domainName: v.optional(v.string(), 'short.fyi'),
        aliasName: v.optional(v.string(), '@rnd'),
      }),
    ),
    sValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    sValidator(
      'query',
      v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    sValidator(
      'query',
      v.object({
        domainName: v.optional(v.string(), 'short.fyi'),
        continueFrom: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
