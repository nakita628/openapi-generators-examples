import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  V1CreateRefundRequestSchema,
  V1EmployeeSchema,
  V1EmployeeRoleSchema,
  V1UpdateOrderRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/me/employees',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          begin_updated_at: Schema.optionalKey(Schema.String),
          end_updated_at: Schema.optionalKey(Schema.String),
          begin_created_at: Schema.optionalKey(Schema.String),
          end_created_at: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/employees',
    sValidator('json', Schema.toStandardSchemaV1(V1EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/employees/:employee_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(V1EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/roles',
    sValidator('json', Schema.toStandardSchemaV1(V1EmployeeRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles/:role_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/roles/:role_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(V1EmployeeRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(V1UpdateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          batch_token: Schema.optionalKey(Schema.String),
          include_partial: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, payment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(V1CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          status: Schema.optionalKey(Schema.String),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, settlement_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
