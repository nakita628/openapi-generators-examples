import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DataAttributeDataTypeSchema, DataAttributeOptionsSchema } from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  sValidator(
    'json',
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the data attribute.'),
        v.metadata({ examples: ['Status'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the data attribute.'),
          v.metadata({ examples: ['The current status of the document.'] }),
        ),
      ),
      dataType: DataAttributeDataTypeSchema,
      options: v.optional(DataAttributeOptionsSchema),
      pinned: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the data attribute is pinned to the top of document.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
