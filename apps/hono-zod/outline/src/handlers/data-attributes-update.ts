import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DataAttributeOptionsSchema } from '../components'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
      name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
      description: z
        .string()
        .meta({ description: 'Description of the data attribute.' })
        .exactOptional(),
      options: DataAttributeOptionsSchema.exactOptional(),
      pinned: z
        .boolean()
        .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
