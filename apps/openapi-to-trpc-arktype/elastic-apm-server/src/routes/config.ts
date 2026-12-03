import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfigV1Agents: t.procedure
    .input(type({ 'service.name': 'string', 'service.environment?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfigV1Agents: t.procedure
    .input(
      type({
        'CAPTURE_BODY?': 'string',
        service: type({ 'environment?': 'string', name: 'string' }),
        '+': 'delete',
      }),
    )
    .output(
      type({
        'capture_body?': type("'off' | 'errors' | 'transactions' | 'all'").describe(
          'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
        ),
        'transaction_max_spans?': type('number.integer >= 0').describe(
          'The maximum number of spans that are recorded per transaction.',
        ),
        'transaction_sample_rate?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(1)
          .describe('The agent samples transactions at this rate.'),
        '+': 'delete',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigV1RumAgents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
