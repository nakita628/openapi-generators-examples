import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesIdSchema, TypesDurationSchema } from '../components'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        keep_alive: v.optional(TypesDurationSchema, '5d'),
        wait_for_completion_timeout: v.optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_eql/search/:id', sValidator('param', v.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_eql/search/status/:id', sValidator('param', v.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
