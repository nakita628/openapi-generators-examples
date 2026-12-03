import { t, type UnwrapSchema } from 'elysia'
import { AgentRunnerSchema, AgentRunnerSessionSchema } from '../../components/schemas'

export const AgentRunnersModel = {
  listAgentRunnersQuery: t.Object({
    site_id: t.String(),
    account_id: t.String(),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    state: t.Optional(t.String()),
    title: t.Optional(t.String()),
    branch: t.Optional(t.String()),
    result_branch: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAgentRunnersResponse200: t.Array(AgentRunnerSchema),
  createAgentRunnerQuery: t.Object({
    site_id: t.String(),
    deploy_id: t.Optional(t.String()),
    branch: t.Optional(t.String()),
    prompt: t.Optional(t.String()),
    agent: t.Optional(t.String()),
    model: t.Optional(t.String()),
    parent_agent_runner_id: t.Optional(t.String()),
    dev_server_image: t.Optional(t.String()),
    file_keys: t.Optional(t.Array(t.String())),
  }),
  getAgentRunnerParams: t.Object({ agent_runner_id: t.String() }),
  deleteAgentRunnerParams: t.Object({ agent_runner_id: t.String() }),
  updateAgentRunnerParams: t.Object({ agent_runner_id: t.String() }),
  stopAgentRunnerParams: t.Object({ agent_runner_id: t.String() }),
  getAgentRunnerDiffParams: t.Object({ agent_runner_id: t.String() }),
  getAgentRunnerDiffQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    strip_binary: t.Optional(t.Boolean()),
  }),
  archiveAgentRunnerParams: t.Object({ agent_runner_id: t.String() }),
  listAgentRunnerSessionsParams: t.Object({ agent_runner_id: t.String() }),
  listAgentRunnerSessionsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    state: t.Optional(t.String()),
    from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_by: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  listAgentRunnerSessionsResponse200: t.Array(AgentRunnerSessionSchema),
  createAgentRunnerSessionParams: t.Object({ agent_runner_id: t.String() }),
  createAgentRunnerSessionQuery: t.Object({
    prompt: t.Optional(t.String()),
    agent: t.Optional(t.String()),
    model: t.Optional(t.String()),
    file_keys: t.Optional(t.Array(t.String())),
  }),
  getAgentRunnerSessionParams: t.Object({
    agent_runner_id: t.String(),
    agent_runner_session_id: t.String(),
  }),
  deleteAgentRunnerSessionParams: t.Object({
    agent_runner_id: t.String(),
    agent_runner_session_id: t.String(),
  }),
  updateAgentRunnerSessionParams: t.Object({
    agent_runner_id: t.String(),
    agent_runner_session_id: t.String(),
  }),
  updateAgentRunnerSessionQuery: t.Object({ is_published: t.Optional(t.Boolean()) }),
  stopAgentRunnerSessionParams: t.Object({
    agent_runner_id: t.String(),
    agent_runner_session_id: t.String(),
  }),
  answerAgentRunnerSessionParams: t.Object({
    agent_runner_id: t.String(),
    agent_runner_session_id: t.String(),
  }),
} as const

export type AgentRunnersModel = {
  [k in keyof typeof AgentRunnersModel]: UnwrapSchema<(typeof AgentRunnersModel)[k]>
}
