import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../components'

const t = initTRPC.create()

export const agentRunnersRouter = t.router({
  getAgentRunners: t.procedure
    .input(
      type({
        site_id: 'string',
        account_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?': 'string',
        'title?': 'string',
        'branch?': 'string',
        'result_branch?': 'string',
        'user_id?': 'string',
        'from?': 'number.integer',
        'to?': 'number.integer',
      }),
    )
    .output(type(AgentRunnerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunners: t.procedure
    .input(
      type({
        site_id: 'string',
        'deploy_id?': 'string',
        'branch?': 'string',
        'prompt?': 'string',
        'agent?': 'string',
        'model?': 'string',
        'parent_agent_runner_id?': 'string',
        'dev_server_image?': 'string',
        'file_keys?': 'string[]',
      }),
    )
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerId: t.procedure
    .input(type({ agent_runner_id: 'string' }))
    .output(AgentRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerId: t.procedure
    .input(type({ agent_runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerId: t.procedure
    .input(type({ agent_runner_id: 'string' }))
    .output(AgentRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdStop: t.procedure
    .input(type({ agent_runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdDiff: t.procedure
    .input(
      type({
        agent_runner_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'strip_binary?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdArchive: t.procedure
    .input(type({ agent_runner_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      type({
        agent_runner_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'state?': 'string',
        'from?': 'number.integer',
        'to?': 'number.integer',
        'order_by?': "'asc' | 'desc'",
      }),
    )
    .output(type(AgentRunnerSessionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessions: t.procedure
    .input(
      type({
        agent_runner_id: 'string',
        'prompt?': 'string',
        'agent?': 'string',
        'model?': 'string',
        'file_keys?': 'string[]',
        'mode?': type("'normal' | 'ask'").describe(
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
        ),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(type({ agent_runner_id: 'string', agent_runner_session_id: 'string' }))
    .output(AgentRunnerSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(type({ agent_runner_id: 'string', agent_runner_session_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionId: t.procedure
    .input(
      type({
        agent_runner_id: 'string',
        agent_runner_session_id: 'string',
        'is_published?': 'boolean',
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStop: t.procedure
    .input(type({ agent_runner_id: 'string', agent_runner_session_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswers: t.procedure
    .input(
      type({
        agent_runner_id: 'string',
        agent_runner_session_id: 'string',
        refId: type('string').describe(
          "Key of the pending interaction in the session's `interactions`.",
        ),
        'response?': type('unknown[]').describe(
          "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
        ),
        'skipped?': type('boolean').describe('Skip the whole interaction instead of answering it.'),
        'instruction?': type('string').describe('Instruction for the agent when skipping.'),
      }),
    )
    .output(AgentRunnerSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
