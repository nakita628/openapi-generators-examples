import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ selected_user: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
