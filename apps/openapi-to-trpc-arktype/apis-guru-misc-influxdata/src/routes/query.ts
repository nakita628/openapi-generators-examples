import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  InfluxQLQuerySchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(
      type({
        'org?': 'string',
        'orgID?': 'string',
        body: type(QuerySchema).or(InfluxQLQuerySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAnalyze: t.procedure
    .input(QuerySchema)
    .output(AnalyzeQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryAst: t.procedure
    .input(LanguageRequestSchema)
    .output(ASTResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuerySuggestions: t.procedure.output(FluxSuggestionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuerySuggestionsName: t.procedure
    .input(type({ name: 'string' }))
    .output(FluxSuggestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
