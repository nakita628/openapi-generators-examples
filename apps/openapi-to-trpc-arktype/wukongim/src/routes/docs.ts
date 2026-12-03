import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsOpenapiJson: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsHealth: t.procedure
    .output(
      type({
        'status?': 'string',
        'service?': 'string',
        'description?': 'string',
        'endpoints?': type({
          'swagger_ui?': 'string',
          'openapi_spec?': 'string',
          'health_check?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
