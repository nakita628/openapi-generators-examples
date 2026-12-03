import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', z.union([z.any(), z.any()])), (c) => { throw new Error('Not implemented') })
  .get('/collections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/collections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        meta: z
          .object({
            icon: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name of a Google Material Design Icon that's assigned to this collection.",
                examples: ['people'],
              })
              .exactOptional(),
            color: z
              .string()
              .nullable()
              .meta({
                description: 'Choose the color for the icon assigned to this collection.',
                examples: ['#6644ff'],
              })
              .exactOptional(),
            note: z
              .string()
              .nullable()
              .meta({ description: 'A note describing the collection.', examples: [null] })
              .exactOptional(),
            display_template: z
              .string()
              .nullable()
              .meta({
                description:
                  'Text representation of how items from this collection are shown across the system.',
                examples: [null],
              })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({
                description:
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                examples: [false],
              })
              .exactOptional(),
            singleton: z
              .boolean()
              .meta({
                description: 'Whether or not the collection is treated as a single object.',
                examples: [false],
              })
              .exactOptional(),
            translation: z
              .string()
              .nullable()
              .meta({
                description:
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
                examples: [null],
              })
              .exactOptional(),
            versioning: z
              .boolean()
              .meta({
                description: 'Whether or not Content Versioning is enabled for this collection.',
                examples: [false],
              })
              .exactOptional(),
            archive_field: z
              .string()
              .nullable()
              .meta({ description: 'What field holds the archive value.', examples: [null] })
              .exactOptional(),
            archive_app_filter: z
              .string()
              .nullable()
              .meta({ description: 'What value to use for "archived" items.', examples: [null] })
              .exactOptional(),
            archive_value: z
              .string()
              .nullable()
              .meta({ description: 'What value to use to "unarchive" items.', examples: [null] })
              .exactOptional(),
            unarchive_value: z
              .string()
              .nullable()
              .meta({
                description: 'Whether or not to show the "archived" filter.',
                examples: [null],
              })
              .exactOptional(),
            sort_field: z
              .string()
              .nullable()
              .meta({ description: 'The sort field in the collection.', examples: [null] })
              .exactOptional(),
          })
          .meta({ description: 'Metadata of the collection.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
