import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const relationsHandler = new Hono()
  .get('/relations', (c) => { throw new Error('Not implemented') })
  .post(
    '/relations',
    sValidator(
      'json',
      z.object({
        collection_many: z
          .string()
          .meta({
            description: 'Collection that has the field that holds the foreign key.',
            examples: ['articles'],
          })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({
            description: 'Collection on the _one_ side of the relationship.',
            examples: ['authors'],
          })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
            examples: ['author'],
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        collection_many: z
          .string()
          .meta({ description: 'Collection that has the field that holds the foreign key.' })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({ description: 'Collection on the _one_ side of the relationship.' })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
