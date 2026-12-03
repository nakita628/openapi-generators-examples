import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, IndicesUpdateAliasesActionSchema } from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  sValidator(
    'query',
    type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
  ),
  sValidator(
    'json',
    type({
      'actions?': type(IndicesUpdateAliasesActionSchema).array().describe('Actions to perform.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
