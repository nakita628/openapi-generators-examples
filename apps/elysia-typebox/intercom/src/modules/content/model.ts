import { t, type UnwrapSchema } from 'elysia'

export const ContentModel = {
  bulkContentActionsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  searchContentQuery: t.Object({
    query: t.Optional(t.String({ maxLength: 500 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 10 })),
    states: t.Optional(t.Array(t.UnionEnum(['published', 'draft'], { default: undefined }))),
    locales: t.Optional(t.Array(t.String())),
    tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    tag_operator: t.Optional(t.UnionEnum(['IN', 'NIN'], { default: undefined })),
    any_tag_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    folder_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    folder_entity_type: t.Optional(t.Literal('folder')),
    content_types: t.Optional(
      t.Array(
        t.UnionEnum(
          ['snippet', 'external_content', 'file_source_content', 'internal_article', 'article'],
          { default: undefined },
        ),
      ),
    ),
    copilot_state: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    fin_service_state: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    fin_sales_state: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    created_by_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    last_updated_by_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    created_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchContentHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
} as const

export type ContentModel = {
  [k in keyof typeof ContentModel]: UnwrapSchema<(typeof ContentModel)[k]>
}
