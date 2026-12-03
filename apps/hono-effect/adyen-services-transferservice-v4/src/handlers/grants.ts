import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CapitalGrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ counterpartyAccountHolderId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CapitalGrantInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
