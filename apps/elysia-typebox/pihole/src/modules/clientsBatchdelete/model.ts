import { t, type UnwrapSchema } from 'elysia'

export const ClientsBatchdeleteModel = {
  batchDelete_clientsBody: t.Array(
    t.Object({ item: t.String({ description: 'client IP / MAC / hostname / interface' }) }),
    {
      example: [
        { item: '192.168.2.5' },
        { item: '::1' },
        { item: '12:34:56:78:9A:BC' },
        { item: 'localhost' },
        { item: ':eth0' },
      ],
    },
  ),
  batchDelete_clientsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_clientsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_clientsResponse404: t.Unknown(),
} as const

export type ClientsBatchdeleteModel = {
  [k in keyof typeof ClientsBatchdeleteModel]: UnwrapSchema<(typeof ClientsBatchdeleteModel)[k]>
}
