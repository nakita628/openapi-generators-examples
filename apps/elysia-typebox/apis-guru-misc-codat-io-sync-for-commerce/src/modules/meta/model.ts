import { t, type UnwrapSchema } from 'elysia'

export const MetaModel = {
  listCompaniesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  listConnectionsParams: t.Object({ companyId: t.Unknown() }),
  createConnectionParams: t.Object({ companyId: t.Unknown() }),
  createConnectionBody: t.String(),
  updateConnectionParams: t.Object({ connectionId: t.Unknown() }),
} as const

export type MetaModel = { [k in keyof typeof MetaModel]: UnwrapSchema<(typeof MetaModel)[k]> }
