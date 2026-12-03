import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EditSchema } from '../components'

export const renderHandler = new Hono()
  .post('/render', sValidator('json', Schema.toStandardSchemaV1(EditSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/render/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
