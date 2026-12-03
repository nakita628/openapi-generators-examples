import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/id/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
