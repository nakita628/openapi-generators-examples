import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  postV0DataPath: t.procedure
    .input(type({ path: 'string', 'pretty?': 'boolean' }))
    .output(
      type(type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema)).and(
        _200ExplanationsSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
