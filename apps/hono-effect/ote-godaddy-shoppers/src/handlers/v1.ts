import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SecretSchema, ShopperUpdateSchema, SubaccountCreateSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/shoppers/subaccount',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('customerId'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shoppers/:shopperId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ShopperUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/shoppers/:shopperId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ auditClientIp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ shopperId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ auditClientIp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
