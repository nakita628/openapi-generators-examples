import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DataAttributeOptionsSchema } from '../components'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the data attribute.',
        }),
        name: Schema.String.annotate({
          description: 'Name of the data attribute.',
          jsonSchemaExamples: ['Status'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of the data attribute.' }),
        ),
        options: Schema.optionalKey(DataAttributeOptionsSchema),
        pinned: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the data attribute is pinned to the top of document.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
