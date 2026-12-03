import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EditSchema } from '../components'

export const renderHandler = new Hono()
  .post('/render', sValidator('json', EditSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/render/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
