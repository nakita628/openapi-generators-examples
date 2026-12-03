import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssociationFinaliseRequestSchema,
  AssociationInitiateRequestSchema,
  RegisterSCARequestSchema,
} from '../components'

export const registeredDevicesHandler = new Hono()
  .get(
    '/registeredDevices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentInstrumentId: Schema.String,
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registeredDevices',
    sValidator('json', Schema.toStandardSchemaV1(RegisterSCARequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AssociationInitiateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AssociationFinaliseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RegisterSCARequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
