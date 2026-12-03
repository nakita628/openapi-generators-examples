import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypesIdSchema } from '../components'

const t = initTRPC.create()

export const pitRouter = t.router({
  deletePit: t.procedure
    .input(
      type({
        id: TypesIdSchema.describe(
          'The ID of the point-in-time.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.',
        ),
      }),
    )
    .output(
      type({
        succeeded: type('boolean').describe(
          'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
        ),
        num_freed: type('number').describe(
          'The number of search contexts that were successfully closed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
