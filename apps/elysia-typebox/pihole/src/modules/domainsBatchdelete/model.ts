import { t, type UnwrapSchema } from 'elysia'

export const DomainsBatchdeleteModel = {
  batchDelete_domainsBody: t.Array(
    t.Object({
      item: t.String({ example: 'example.com', description: 'Domain to delete' }),
      type: t.UnionEnum(['allow', 'deny'], {
        example: 'allow',
        description: 'Type of domain to delete',
        default: undefined,
      }),
      kind: t.UnionEnum(['exact', 'regex'], {
        example: 'exact',
        description: 'Kind of domain to delete',
        default: undefined,
      }),
    }),
  ),
  batchDelete_domainsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_domainsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_domainsResponse404: t.Unknown(),
} as const

export type DomainsBatchdeleteModel = {
  [k in keyof typeof DomainsBatchdeleteModel]: UnwrapSchema<(typeof DomainsBatchdeleteModel)[k]>
}
