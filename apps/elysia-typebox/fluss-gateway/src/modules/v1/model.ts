import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  listDatabasesParams: t.Object({ cluster: t.String() }),
  listDatabasesQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  createDatabaseParams: t.Object({ cluster: t.String() }),
  dropDatabaseParams: t.Object({ cluster: t.String(), database: t.String() }),
  listTablesParams: t.Object({ cluster: t.String(), database: t.String() }),
  listTablesQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  createTableParams: t.Object({ cluster: t.String(), database: t.String() }),
  describeTableParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
  dropTableParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
  alterTableParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
  listPartitionsParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
  listPartitionsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    page_token: t.Optional(t.String()),
  }),
  createPartitionParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
  dropPartitionParams: t.Object({
    cluster: t.String(),
    database: t.String(),
    table: t.String(),
    partition: t.String(),
  }),
  writeRecordsParams: t.Object({ cluster: t.String(), database: t.String(), table: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
