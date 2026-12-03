import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  getEmbeddingsQueryHubScripts: t.procedure
    .input(type({ text: 'string', 'kind?': 'string', 'limit?': 'number', 'app?': 'string' }))
    .output(
      type(
        type({
          ask_id: 'number',
          id: 'number',
          version_id: 'number',
          summary: 'string',
          'description?': 'string',
          app: 'string',
          kind: HubScriptKindSchema,
          score: 'number',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
