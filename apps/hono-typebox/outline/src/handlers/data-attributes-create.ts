import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DataAttributeDataTypeSchema, DataAttributeOptionsSchema } from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: Type.Optional(
        Type.String({
          description: 'Description of the data attribute.',
          examples: ['The current status of the document.'],
        }),
      ),
      dataType: DataAttributeDataTypeSchema,
      options: Type.Optional(DataAttributeOptionsSchema),
      pinned: Type.Optional(
        Type.Boolean({
          description: 'Whether the data attribute is pinned to the top of document.',
          default: false,
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
