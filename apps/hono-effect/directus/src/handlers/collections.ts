import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsHandler = new Hono()
  .get('/collections', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              icon: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Name of a Google Material Design Icon that's assigned to this collection.",
                  jsonSchemaExamples: ['people'],
                }),
              ),
              color: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Choose the color for the icon assigned to this collection.',
                  jsonSchemaExamples: ['#6644ff'],
                }),
              ),
              note: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'A note describing the collection.',
                  jsonSchemaExamples: [null],
                }),
              ),
              display_template: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Text representation of how items from this collection are shown across the system.',
                  jsonSchemaExamples: [null],
                }),
              ),
              hidden: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the collection is hidden from the navigation in the admin app.',
                  jsonSchemaExamples: [false],
                }),
              ),
              singleton: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the collection is treated as a single object.',
                  jsonSchemaExamples: [false],
                }),
              ),
              translation: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Key value pairs of how to show this collection's name in different languages in the admin app.",
                  jsonSchemaExamples: [null],
                }),
              ),
              versioning: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not Content Versioning is enabled for this collection.',
                  jsonSchemaExamples: [false],
                }),
              ),
              archive_field: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What field holds the archive value.',
                  jsonSchemaExamples: [null],
                }),
              ),
              archive_app_filter: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What value to use for "archived" items.',
                  jsonSchemaExamples: [null],
                }),
              ),
              archive_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'What value to use to "unarchive" items.',
                  jsonSchemaExamples: [null],
                }),
              ),
              unarchive_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Whether or not to show the "archived" filter.',
                  jsonSchemaExamples: [null],
                }),
              ),
              sort_field: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The sort field in the collection.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ description: 'Metadata of the collection.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
