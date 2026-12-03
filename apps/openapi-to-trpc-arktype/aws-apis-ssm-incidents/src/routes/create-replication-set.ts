import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createReplicationSetRouter = t.router({
  postCreateReplicationSet: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'A token that ensures that the operation is called only once with the specified details.',
          ),
        regions: type({ '[string]': RegionMapInputValueSchema }).describe(
          'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of tags to add to the replication set.',
        ),
      }),
    )
    .output(CreateReplicationSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
