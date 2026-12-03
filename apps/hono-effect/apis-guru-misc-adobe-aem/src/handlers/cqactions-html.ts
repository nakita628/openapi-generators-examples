import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ authorizableId: Schema.String, changelog: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
