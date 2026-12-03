import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DataAttributeDataTypeSchema, DataAttributeOptionsSchema } from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  sValidator(
    'json',
    type({
      name: type('string').describe('Name of the data attribute.'),
      'description?': type('string').describe('Description of the data attribute.'),
      dataType: DataAttributeDataTypeSchema,
      'options?': DataAttributeOptionsSchema,
      'pinned?': type('boolean').describe(
        'Whether the data attribute is pinned to the top of document.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
