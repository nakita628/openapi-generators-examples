import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrationsGrafanaStatus: t.procedure.output(GrafanaStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsGrafanaFolders: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    )
    .output(GrafanaFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsGrafanaDashboardsUid: t.procedure
    .input(type({ uid: 'string' }))
    .output(GrafanaDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
