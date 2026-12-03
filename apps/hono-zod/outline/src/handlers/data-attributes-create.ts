import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DataAttributeDataTypeSchema, DataAttributeOptionsSchema } from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  sValidator(
    'json',
    z.object({
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({
          description: 'Description of the data attribute.',
          examples: ['The current status of the document.'],
        })
        .exactOptional(),
      dataType: DataAttributeDataTypeSchema,
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
