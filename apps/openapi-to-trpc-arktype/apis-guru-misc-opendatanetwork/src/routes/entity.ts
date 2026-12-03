import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const entityRouter = t.router({
  getEntityV1: t.procedure
    .input(
      type({
        'entity_id?': 'string',
        'entity_name?': 'string',
        'entity_type?': 'string',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityV1Relation: t.procedure
    .input(
      type({
        relation: "'parent' | 'child' | 'sibling' | 'peer'",
        entity_id: 'string',
        'variable_id?': 'string',
        'limit?': 'number',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
