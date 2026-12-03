import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case: Schema.Literals(['upper', 'proper']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('upper')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MultipleComponentsListSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(MultipleComponentsSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(20),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/intl_verifications',
    sValidator('json', Schema.toStandardSchemaV1(IntlVerificationsPayloadSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(MultipleComponentsIntlSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(20),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
