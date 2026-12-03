import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  contactsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  contactsListImportsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['queued', 'in_progress', 'completed', 'failed'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  contactsCreateImportBody: t.Form({
    file: t.File({ description: 'CSV file to import. Maximum size is 50MB.' }),
    column_map: t.Optional(
      t.String({
        example:
          '{"email":"Email","first_name":"First Name","last_name":"Last Name","unsubscribed":"Unsubscribed","properties":{"plan":{"column":"Plan","type":"string"}}}',
        description:
          'JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`.',
      }),
    ),
    on_conflict: t.Optional(
      t.UnionEnum(['upsert', 'skip'], {
        example: 'skip',
        description: 'Strategy to use when an imported contact already exists.',
        default: 'skip',
      }),
    ),
    segments: t.Optional(
      t.String({
        example: '[{"id":"78261eea-8f8b-4381-83c6-79fa7120f1cf"}]',
        description: 'JSON-encoded array of segments to add imported contacts to.',
      }),
    ),
    topics: t.Optional(
      t.String({
        example: '[{"id":"b6d24b8e-af0b-4c3c-be0c-359bbd97381e","subscription":"opt_in"}]',
        description:
          'JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`.',
      }),
    ),
  }),
  contactsGetImportParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  contactsGetParams: t.Object({ contact_id: t.String() }),
  contactsRemoveParams: t.Object({ contact_id: t.String() }),
  contactsUpdateParams: t.Object({ contact_id: t.String() }),
  contactsListSegmentsParams: t.Object({ contact_id: t.String() }),
  contactsListSegmentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  contactsAddSegmentParams: t.Object({ contact_id: t.String(), segment_id: t.String() }),
  contactsRemoveSegmentParams: t.Object({ contact_id: t.String(), segment_id: t.String() }),
  contactsListTopicsParams: t.Object({ contact_id: t.String() }),
  contactsListTopicsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  contactsUpdateTopicsParams: t.Object({ contact_id: t.String() }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
