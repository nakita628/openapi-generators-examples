import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DataAttributeOptionsSchema } from '../components'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the data attribute.' }),
      name: Type.String({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: Type.Optional(
        Type.String({ description: 'Description of the data attribute.' }),
      ),
      options: Type.Optional(DataAttributeOptionsSchema),
      pinned: Type.Optional(
        Type.Boolean({
          description: 'Whether the data attribute is pinned to the top of document.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
