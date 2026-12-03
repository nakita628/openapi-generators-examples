import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post('/collections', sValidator('json', v.union([v.any(), v.any()])), (c) => { throw new Error('Not implemented') })
  .get('/collections/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/collections/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/collections/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          meta: v.pipe(
            v.partial(
              v.object({
                icon: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Name of a Google Material Design Icon that's assigned to this collection.",
                  ),
                  v.metadata({ examples: ['people'] }),
                ),
                color: v.pipe(
                  v.nullable(v.string()),
                  v.description('Choose the color for the icon assigned to this collection.'),
                  v.metadata({ examples: ['#6644ff'] }),
                ),
                note: v.pipe(
                  v.nullable(v.string()),
                  v.description('A note describing the collection.'),
                  v.metadata({ examples: [null] }),
                ),
                display_template: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Text representation of how items from this collection are shown across the system.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                hidden: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the collection is hidden from the navigation in the admin app.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                singleton: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the collection is treated as a single object.'),
                  v.metadata({ examples: [false] }),
                ),
                translation: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Key value pairs of how to show this collection's name in different languages in the admin app.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                versioning: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not Content Versioning is enabled for this collection.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                archive_field: v.pipe(
                  v.nullable(v.string()),
                  v.description('What field holds the archive value.'),
                  v.metadata({ examples: [null] }),
                ),
                archive_app_filter: v.pipe(
                  v.nullable(v.string()),
                  v.description('What value to use for "archived" items.'),
                  v.metadata({ examples: [null] }),
                ),
                archive_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('What value to use to "unarchive" items.'),
                  v.metadata({ examples: [null] }),
                ),
                unarchive_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('Whether or not to show the "archived" filter.'),
                  v.metadata({ examples: [null] }),
                ),
                sort_field: v.pipe(
                  v.nullable(v.string()),
                  v.description('The sort field in the collection.'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('Metadata of the collection.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
