import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
  UsVerificationsErrorResponse,
  BulkUsVerificationsResponse,
  IntlVerificationsErrorResponse,
  BulkIntlVerificationsResponse,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    describeRoute({
      operationId: 'bulk_us_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of US or US territory addresses _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['US Verifications'],
      responses: { '200': BulkUsVerificationsResponse, default: UsVerificationsErrorResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          case: Schema.Literals(['upper', 'proper']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('upper')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MultipleComponentsListSchema)),
    validator(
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
    describeRoute({
      operationId: 'bulk_intl_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['Intl Verifications'],
      responses: { '200': BulkIntlVerificationsResponse, default: IntlVerificationsErrorResponse },
    }),
    validator('json', Schema.toStandardSchemaV1(IntlVerificationsPayloadSchema)),
    validator(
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
