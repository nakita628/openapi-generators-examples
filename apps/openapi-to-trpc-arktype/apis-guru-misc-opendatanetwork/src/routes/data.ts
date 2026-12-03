import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataV1Availability: t.procedure
    .input(type({ entity_id: 'string', 'app_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1ConstraintVariable: t.procedure
    .input(
      type({
        variable: 'string',
        entity_id: 'string',
        constraint: 'string',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1MapNew: t.procedure
    .input(
      type({
        variable: 'string',
        entity_id: 'string',
        'constraint?': 'string',
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1Values: t.procedure
    .input(
      type({
        variable: 'string',
        'entity_id?': 'string',
        'forecast?': 'number',
        'describe?': 'boolean',
        'format?': "'google'",
        'app_token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
