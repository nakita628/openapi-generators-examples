import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiArticlesMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBlogMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlossaryMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQuestionsMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatesMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTopicsMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
