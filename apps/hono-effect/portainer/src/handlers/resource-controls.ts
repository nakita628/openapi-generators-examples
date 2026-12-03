import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ResourcecontrolsResourceControlCreatePayloadSchema,
  ResourcecontrolsResourceControlUpdatePayloadSchema,
} from '../components'

export const resourceControlsHandler = new Hono()
  .post(
    '/resource_controls',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ResourcecontrolsResourceControlCreatePayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resource_controls/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ResourcecontrolsResourceControlUpdatePayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resource_controls/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
