import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TypesClusterInfoTargetSchema } from '../components'

export const infoHandler = new Hono().get(
  '/_info/:target',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        target: Schema.Union([
          TypesClusterInfoTargetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(TypesClusterInfoTargetSchema)),
          ),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
