import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, PresetsSchema } from '../../components/schemas'

export const PresetsModel = {
  getPresetsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getPresetsResponse200: t.Object({
    data: t.Optional(t.Array(PresetsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getPresetsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createPresetQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createPresetBody: t.Object({
    collection: t.String({
      example: 'articles',
      description: 'What collection this collection preset is used for.',
    }),
    title: t.Optional(
      t.String({
        example: 'Highly rated articles',
        description:
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      }),
    ),
    role: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      }),
    ),
    search: t.Optional(
      t.String({ description: 'What the user searched for in search/filter in the header bar.' }),
    ),
    filters: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'aHKLAakdVghzD' })),
          field: t.Optional(t.String({ example: 'rating' })),
          operator: t.Optional(t.String({ example: 'gte' })),
          value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4.5 })),
        }),
      ),
    ),
    layout: t.Optional(t.String({ description: 'Name of the view type that is used.' })),
    layout_query: t.Optional(
      t.String({
        description:
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      }),
    ),
    layout_options: t.Optional(
      t.String({
        description: 'Options of the views. The properties in here are controlled by the layout.',
      }),
    ),
  }),
  createPresetResponse200: t.Object({ data: t.Optional(PresetsSchema) }),
  createPresetResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deletePresetsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updatePresetsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updatePresetsBody: t.Object({
    keys: t.Optional(t.Array(t.String())),
    data: t.Optional(
      t.Object({
        collection: t.String({
          example: 'articles',
          description: 'What collection this collection preset is used for.',
        }),
        title: t.Optional(
          t.String({
            example: 'Highly rated articles',
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          }),
        ),
        role: t.Optional(
          t.String({
            example: null,
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          }),
        ),
        search: t.Optional(
          t.String({
            description: 'What the user searched for in search/filter in the header bar.',
          }),
        ),
        filters: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(t.String({ example: 'aHKLAakdVghzD' })),
              field: t.Optional(t.String({ example: 'rating' })),
              operator: t.Optional(t.String({ example: 'gte' })),
              value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4.5 })),
            }),
          ),
        ),
        layout: t.Optional(t.String({ description: 'Name of the view type that is used.' })),
        layout_query: t.Optional(
          t.String({
            description:
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          }),
        ),
        layout_options: t.Optional(
          t.String({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          }),
        ),
      }),
    ),
  }),
  updatePresetsResponse200: t.Object({ data: t.Optional(t.Array(PresetsSchema)) }),
  updatePresetsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getPresetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPresetQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getPresetResponse200: t.Object({ data: t.Optional(PresetsSchema) }),
  getPresetResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deletePresetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deletePresetResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updatePresetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updatePresetQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updatePresetBody: t.Object({
    collection: t.String({
      example: 'articles',
      description: 'What collection this collection preset is used for.',
    }),
    title: t.Optional(
      t.String({
        example: 'Highly rated articles',
        description:
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      }),
    ),
    role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      }),
    ),
    search_query: t.Optional(
      t.String({ description: 'What the user searched for in search/filter in the header bar.' }),
    ),
    filters: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ example: 'rating' })),
          operator: t.Optional(t.String({ example: 'gte' })),
          value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4.5 })),
        }),
      ),
    ),
    view_type: t.Optional(
      t.String({ description: 'Name of the view type that is used. Defaults to tabular.' }),
    ),
    view_query: t.Optional(
      t.String({
        description:
          "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      }),
    ),
    view_options: t.Optional(
      t.String({
        description: 'Options of the views. The properties in here are controlled by the layout.',
      }),
    ),
    translation: t.Optional(
      t.Object(
        {},
        {
          description:
            'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
        },
      ),
    ),
  }),
  updatePresetResponse200: t.Object({ data: t.Optional(PresetsSchema) }),
  updatePresetResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type PresetsModel = {
  [k in keyof typeof PresetsModel]: UnwrapSchema<(typeof PresetsModel)[k]>
}
