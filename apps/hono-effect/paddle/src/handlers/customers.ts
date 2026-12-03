import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddressCreateSchema,
  CustomerIdSchema,
  StatusQuerySchema,
  AddressUpdateSchema,
  BusinessCreateSchema,
  BusinessUpdateSchema,
  CustomerCreateSchema,
  CustomerUpdateSchema,
  CustomerPortalSessionCreateSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers/:customer_id/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(StatusQuerySchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddressCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/addresses/:address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/addresses/:address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddressUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(StatusQuerySchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/businesses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BusinessCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/businesses/:business_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id/businesses/:business_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BusinessUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          email: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(StatusQuerySchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers',
    sValidator('json', Schema.toStandardSchemaV1(CustomerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:customer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/credit-balances',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/auth-token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:customer_id/portal-sessions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerPortalSessionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          address_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          supports_checkout: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customer_id/payment-methods/:payment_method_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
