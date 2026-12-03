import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentRunEventListSchema,
  AgentRunIdSchema,
  AgentRunListSchema,
  AgentRunSchema,
  CreateAgentRunRequestSchema,
  DeleteAgentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const agentRouter = t.router({
  getAgentRuns: t.procedure
    .input(
      type({
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results per page',
        ),
        'cursor?': AgentRunIdSchema.describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        ),
      }),
    )
    .output(AgentRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRuns: t.procedure
    .input(CreateAgentRunRequestSchema)
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsId: t.procedure
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
    .output(AgentRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunsId: t.procedure
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
    .output(DeleteAgentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdCancel: t.procedure
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunsIdStop: t.procedure
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
    .output(AgentRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunsIdEvents: t.procedure
    .input(
      type({
        id: AgentRunIdSchema.describe('Agent run ID.'),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results per page',
        ),
        'cursor?': type('string').describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
        ),
      }),
    )
    .output(AgentRunEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
