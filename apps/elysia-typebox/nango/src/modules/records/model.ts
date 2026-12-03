import { t, type UnwrapSchema } from 'elysia'

export const RecordsModel = {
  getRecordsQuery: t.Object({
    model: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.UnionEnum(['added', 'updated', 'deleted'], { default: undefined })),
    modified_after: t.Optional(t.Date()),
    delta: t.Optional(t.String()),
    ids: t.Optional(t.Array(t.String(), { maxItems: 100 })),
    variant: t.Optional(t.String()),
  }),
  getRecordsHeaders: t.Object({ 'connection-id': t.String(), 'provider-config-key': t.String() }),
  getRecordsResponse200: t.Object({
    records: t.Optional(
      t.Array(
        t.Object({
          'your-properties': t.Optional(
            t.String({
              example: 'Your synced data, in the schema you (or Nango) defined in script',
              description: 'The data Nango synced in for you',
            }),
          ),
          _nango_metadata: t.Optional(
            t.Object({
              deleted_at: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description: 'The timestamp at which Nango detected the record as deleted',
                }),
              ),
              last_action: t.Optional(
                t.UnionEnum(['ADDED', 'UPDATED', 'DELETED'], {
                  description: 'The last action seen on this record',
                  default: undefined,
                }),
              ),
              first_seen_at: t.Optional(
                t.Date({
                  example: '2023-09-18T15:20:35.941305+00:00',
                  description: 'The timestamp at which Nango first saw this record',
                }),
              ),
              last_modified_at: t.Optional(
                t.Date({
                  example: '2023-09-18T15:20:35.941305+00:00',
                  description: 'The timestamp at which Nango last detected a change to this record',
                }),
              ),
              cursor: t.Optional(
                t.String({
                  example:
                    'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                  description:
                    'The current cursor of the record. Use this to fetch records updated after this record',
                }),
              ),
              pruned_at: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description: 'The timestamp at which the record payload was pruned (emptied)',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    next_cursor: t.Optional(
      t.String({
        example:
          'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
        description: 'The base64-encoded cursor for pagination',
      }),
    ),
  }),
  patchRecordsPruneHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
  }),
  patchRecordsPruneBody: t.Object({
    model: t.String({ description: 'The data model to prune records from' }),
    variant: t.Optional(t.String({ description: 'The variant of the model' })),
    until_cursor: t.String({
      description:
        'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
    }),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'The maximum number of records to prune in this request. Defaults to 1000.',
      }),
    ),
  }),
  patchRecordsPruneResponse200: t.Object({
    count: t.Integer({
      maximum: 9007199254740991,
      example: 150,
      description: 'The number of records pruned in this request',
    }),
    has_more: t.Boolean({
      example: true,
      description:
        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
    }),
  }),
} as const

export type RecordsModel = {
  [k in keyof typeof RecordsModel]: UnwrapSchema<(typeof RecordsModel)[k]>
}
