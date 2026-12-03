import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsHubGetPath: t.procedure.input(type({ path: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScriptsHubGetFullPath: t.procedure
    .input(type({ path: 'string' }))
    .output(
      type({
        content: 'string',
        'lockfile?': 'string',
        'schema?': 'unknown',
        language: 'string',
        'summary?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubPickPath: t.procedure
    .input(type({ path: 'string' }))
    .output(type({ success: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsHubTop: t.procedure
    .input(type({ 'limit?': 'number', 'app?': 'string', 'kind?': 'string' }))
    .output(
      type({
        'asks?': type(
          type({
            id: 'number',
            ask_id: 'number',
            summary: 'string',
            'description?': 'string | null',
            app: 'string',
            version_id: 'number',
            kind: HubScriptKindSchema,
            votes: 'number',
            views: 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
