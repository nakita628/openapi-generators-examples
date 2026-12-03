import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesScriptingSchema,
  NodesTypesThreadCountSchema,
  TypesClusterInfoTargetsSchema,
  TypesNameSchema,
} from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfoTarget: t.procedure
    .input(type({ target: TypesClusterInfoTargetsSchema }))
    .output(
      type({
        cluster_name: TypesNameSchema,
        'http?': NodesTypesHttpSchema,
        'ingest?': NodesTypesIngestSchema,
        'thread_pool?': type({ '[string]': NodesTypesThreadCountSchema }),
        'script?': NodesTypesScriptingSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
