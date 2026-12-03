import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EditSchema } from '../components'

export const renderHandler = new Hono()
  .post('/render', tbValidator('json', EditSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/render/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
