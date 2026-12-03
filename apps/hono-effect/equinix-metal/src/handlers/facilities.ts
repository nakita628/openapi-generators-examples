import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        include: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
          ),
        ),
        exclude: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['address']))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
