import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsCreate: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'id?': type('number.integer').describe('The ID of the newly created channel.'),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
