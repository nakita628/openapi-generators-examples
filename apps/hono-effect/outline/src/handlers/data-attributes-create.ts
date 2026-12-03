import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { DataAttributeDataTypeSchema, DataAttributeOptionsSchema } from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Name of the data attribute.',
          jsonSchemaExamples: ['Status'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Description of the data attribute.',
            jsonSchemaExamples: ['The current status of the document.'],
          }),
        ),
        dataType: DataAttributeDataTypeSchema,
        options: Schema.optionalKey(DataAttributeOptionsSchema),
        pinned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description: 'Whether the data attribute is pinned to the top of document.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
