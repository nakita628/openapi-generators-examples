import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', tbValidator('json', Type.Union([Type.Any(), Type.Any()])), (c) => { throw new Error('Not implemented') })
  .get('/collections/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/collections/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        meta: Type.Optional(
          Type.Object(
            {
              icon: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "Name of a Google Material Design Icon that's assigned to this collection.",
                    examples: ['people'],
                  }),
                  Type.Null(),
                ]),
              ),
              color: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Choose the color for the icon assigned to this collection.',
                    examples: ['#6644ff'],
                  }),
                  Type.Null(),
                ]),
              ),
              note: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'A note describing the collection.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              display_template: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Text representation of how items from this collection are shown across the system.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              hidden: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the collection is hidden from the navigation in the admin app.',
                  examples: [false],
                }),
              ),
              singleton: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not the collection is treated as a single object.',
                  examples: [false],
                }),
              ),
              translation: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "Key value pairs of how to show this collection's name in different languages in the admin app.",
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              versioning: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not Content Versioning is enabled for this collection.',
                  examples: [false],
                }),
              ),
              archive_field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'What field holds the archive value.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              archive_app_filter: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'What value to use for "archived" items.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              archive_value: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'What value to use to "unarchive" items.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              unarchive_value: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Whether or not to show the "archived" filter.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              sort_field: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The sort field in the collection.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'Metadata of the collection.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
