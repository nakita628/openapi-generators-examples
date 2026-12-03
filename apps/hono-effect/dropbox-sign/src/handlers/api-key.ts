import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountApiKeyCreateRequestSchema, AccountApiKeyUpdateRequestSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountApiKeyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountApiKeyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-fA-F]{40}$/),
            Schema.makeFilter((input) => [...input].length === 40, {
              expected: 'a string of 40 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
