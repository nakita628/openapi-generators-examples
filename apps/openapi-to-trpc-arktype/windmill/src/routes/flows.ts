import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OpenFlowSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsHubList: t.procedure
    .output(
      type({
        'flows?': type(
          type({
            id: 'number',
            flow_id: 'number',
            summary: 'string',
            apps: 'string[]',
            approved: 'boolean',
            votes: 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsHubGetId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'flow?': OpenFlowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
