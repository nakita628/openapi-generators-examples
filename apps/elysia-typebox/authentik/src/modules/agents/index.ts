import { Elysia, t } from 'elysia'
import {
  AgentSchema,
  AgentCreateRequestSchema,
  AgentCreatedSchema,
  AgentRequestSchema,
  AutocompleteSchema,
  GenericErrorSchema,
  PaginatedAgentListSchema,
  PaginationSchema,
  PartialUserSchema,
  PatchedAgentRequestSchema,
  PolicyBehaviorEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AgentsModel } from './model'

export const agents = new Elysia()
  .model({
    Agent: AgentSchema,
    AgentCreateRequest: AgentCreateRequestSchema,
    AgentCreated: AgentCreatedSchema,
    AgentRequest: AgentRequestSchema,
    Autocomplete: AutocompleteSchema,
    GenericError: GenericErrorSchema,
    PaginatedAgentList: PaginatedAgentListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PatchedAgentRequest: PatchedAgentRequestSchema,
    PolicyBehaviorEnum: PolicyBehaviorEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/agents/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentsModel.agents_agents_listQuery,
    response: { 200: 'PaginatedAgentList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/agents/agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentCreateRequest',
    response: { 201: 'AgentCreated', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/agents/agents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agents_agents_retrieveParams,
    response: { 200: 'Agent', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/agents/agents/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agents_agents_updateParams,
    body: 'AgentRequest',
    response: { 200: 'Agent', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/agents/agents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agents_agents_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/agents/agents/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.agents_agents_partial_updateParams,
    body: 'PatchedAgentRequest',
    response: { 200: 'Agent', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      operationId: 'agents_agents_partial_update',
      security: [{ authentik: [] }],
    },
  })
