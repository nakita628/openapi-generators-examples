import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TemplateBuildRequestV3Schema } from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'idempotency-key': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(TemplateBuildRequestV3Schema)),
  (c) => { throw new Error('Not implemented') },
)
