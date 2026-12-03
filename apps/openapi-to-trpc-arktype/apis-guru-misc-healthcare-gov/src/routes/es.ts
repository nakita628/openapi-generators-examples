import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const esRouter = t.router({
  getEsBlogPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsGlossaryPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsQuestionPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsPageNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", pageName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEsStateNameMediaTypeExtension: t.procedure
    .input(type({ mediaTypeExtension: "'.json'", stateName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
