import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema, IndicesUpdateAliasesActionSchema } from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  sValidator(
    'query',
    v.object({
      master_timeout: v.optional(TypesDurationSchema, '30s'),
      timeout: v.optional(TypesDurationSchema, '30s'),
    }),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(IndicesUpdateAliasesActionSchema),
          v.description('Actions to perform.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
