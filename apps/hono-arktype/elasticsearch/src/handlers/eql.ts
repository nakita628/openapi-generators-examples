import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesIdSchema, TypesDurationSchema } from '../components'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'keep_alive?': TypesDurationSchema,
        'wait_for_completion_timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_eql/search/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_eql/search/status/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
