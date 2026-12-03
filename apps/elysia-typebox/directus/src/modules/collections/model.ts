import { t, type UnwrapSchema } from 'elysia'
import { CollectionsSchema, ErrorSchema } from '../../components/schemas'

export const CollectionsModel = {
  getCollectionsResponse200: t.Object({ data: t.Optional(t.Array(CollectionsSchema)) }),
  getCollectionsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createCollectionBody: t.Union([t.Unknown(), t.Unknown()]),
  createCollectionResponse200: t.Object({ data: t.Optional(CollectionsSchema) }),
  createCollectionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createCollectionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionParams: t.Object({ id: t.String() }),
  getCollectionResponse200: t.Object({ data: t.Optional(CollectionsSchema) }),
  getCollectionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteCollectionParams: t.Object({ id: t.String() }),
  deleteCollectionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteCollectionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateCollectionParams: t.Object({ id: t.String() }),
  updateCollectionBody: t.Object({
    meta: t.Optional(
      t.Object(
        {
          icon: t.Optional(
            t.Union([
              t.String({
                example: 'people',
                description:
                  "Name of a Google Material Design Icon that's assigned to this collection.",
              }),
              t.Null(),
            ]),
          ),
          color: t.Optional(
            t.Union([
              t.String({
                example: '#6644ff',
                description: 'Choose the color for the icon assigned to this collection.',
              }),
              t.Null(),
            ]),
          ),
          note: t.Optional(
            t.Union([
              t.String({ example: null, description: 'A note describing the collection.' }),
              t.Null(),
            ]),
          ),
          display_template: t.Optional(
            t.Union([
              t.String({
                example: null,
                description:
                  'Text representation of how items from this collection are shown across the system.',
              }),
              t.Null(),
            ]),
          ),
          hidden: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether or not the collection is hidden from the navigation in the admin app.',
            }),
          ),
          singleton: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether or not the collection is treated as a single object.',
            }),
          ),
          translation: t.Optional(
            t.Union([
              t.String({
                example: null,
                description:
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
              }),
              t.Null(),
            ]),
          ),
          versioning: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether or not Content Versioning is enabled for this collection.',
            }),
          ),
          archive_field: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What field holds the archive value.' }),
              t.Null(),
            ]),
          ),
          archive_app_filter: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What value to use for "archived" items.' }),
              t.Null(),
            ]),
          ),
          archive_value: t.Optional(
            t.Union([
              t.String({ example: null, description: 'What value to use to "unarchive" items.' }),
              t.Null(),
            ]),
          ),
          unarchive_value: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Whether or not to show the "archived" filter.',
              }),
              t.Null(),
            ]),
          ),
          sort_field: t.Optional(
            t.Union([
              t.String({ example: null, description: 'The sort field in the collection.' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Metadata of the collection.' },
      ),
    ),
  }),
  updateCollectionResponse200: t.Object({ data: t.Optional(CollectionsSchema) }),
  updateCollectionResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateCollectionResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
