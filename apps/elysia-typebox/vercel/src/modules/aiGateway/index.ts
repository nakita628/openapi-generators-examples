import { Elysia, t } from 'elysia'
import {
  AiGatewayBudgetSchema,
  AiGatewayBudgetDefaultSchema,
  AiGatewayBudgetDefaultListSchema,
  AiGatewayBudgetListSchema,
  AiGatewayEvaluationFallbackConditionSchema,
  AiGatewayProviderOptionBagSchema,
  AiGatewayRouterSelectorOptionBagSchema,
  AiGatewayRuleSchema,
  AiGatewayRuleListSchema,
  AiGatewayRuleListItemSchema,
  AiGatewayVirtualModelConfigSchema,
  AiGatewayVirtualModelConfigListSchema,
} from '../../components/schemas'
import { AiGatewayModel } from './model'

export const aiGateway = new Elysia()
  .model({
    AiGatewayBudget: AiGatewayBudgetSchema,
    AiGatewayBudgetDefault: AiGatewayBudgetDefaultSchema,
    AiGatewayBudgetDefaultList: AiGatewayBudgetDefaultListSchema,
    AiGatewayBudgetList: AiGatewayBudgetListSchema,
    AiGatewayEvaluationFallbackCondition: AiGatewayEvaluationFallbackConditionSchema,
    AiGatewayProviderOptionBag: AiGatewayProviderOptionBagSchema,
    AiGatewayRouterSelectorOptionBag: AiGatewayRouterSelectorOptionBagSchema,
    AiGatewayRule: AiGatewayRuleSchema,
    AiGatewayRuleList: AiGatewayRuleListSchema,
    AiGatewayRuleListItem: AiGatewayRuleListItemSchema,
    AiGatewayVirtualModelConfig: AiGatewayVirtualModelConfigSchema,
    AiGatewayVirtualModelConfigList: AiGatewayVirtualModelConfigListSchema,
  })
  .post('/ai-gateway/byok-credentials', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.createAiGatewayByokCredentialQuery,
    body: AiGatewayModel.createAiGatewayByokCredentialBody,
    response: {
      201: AiGatewayModel.createAiGatewayByokCredentialResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Create a BYOK credential',
      description: 'Create a new BYOK credential',
      operationId: 'createAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/byok-credentials/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.listAiGatewayByokCredentialsQuery,
    response: {
      200: AiGatewayModel.listAiGatewayByokCredentialsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List BYOK credentials',
      description: 'List BYOK credentials for an owner, optionally filtered by provider',
      operationId: 'listAiGatewayByokCredentials',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/byok-credentials/:credentialId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.getAiGatewayByokCredentialParams,
    query: AiGatewayModel.getAiGatewayByokCredentialQuery,
    response: {
      200: AiGatewayModel.getAiGatewayByokCredentialResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Get a BYOK credential',
      description: 'Get a BYOK credential by ID. The credential value is never returned.',
      operationId: 'getAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/byok-credentials/:credentialId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.deleteAiGatewayByokCredentialParams,
    query: AiGatewayModel.deleteAiGatewayByokCredentialQuery,
    response: {
      204: AiGatewayModel.deleteAiGatewayByokCredentialResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Delete a BYOK credential',
      description: 'Delete a BYOK credential (soft delete) and its model mappings',
      operationId: 'deleteAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/ai-gateway/byok-credentials/:credentialId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.updateAiGatewayByokCredentialParams,
    query: AiGatewayModel.updateAiGatewayByokCredentialQuery,
    body: AiGatewayModel.updateAiGatewayByokCredentialBody,
    response: {
      200: AiGatewayModel.updateAiGatewayByokCredentialResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Update a BYOK credential',
      description:
        'Update a BYOK credential. Send `credential` to replace the key value in place, which keeps the credential ID, settings and model mappings.',
      operationId: 'updateAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/virtual-model-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.getAiGatewayVirtualModelConfigQuery,
    response: {
      200: AiGatewayModel.getAiGatewayVirtualModelConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Get virtual model config',
      description: 'Get a virtual model config',
      operationId: 'getAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/ai-gateway/virtual-model-configs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.createAiGatewayVirtualModelConfigQuery,
    body: AiGatewayModel.createAiGatewayVirtualModelConfigBody,
    response: {
      201: 'AiGatewayVirtualModelConfig',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Create virtual model config',
      description: 'Create a virtual model config (VMC)',
      operationId: 'createAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/virtual-model-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.deleteAiGatewayVirtualModelConfigQuery,
    response: {
      204: AiGatewayModel.deleteAiGatewayVirtualModelConfigResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Delete virtual model config',
      description: 'Delete a virtual model config (soft delete)',
      operationId: 'deleteAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/ai-gateway/virtual-model-configs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.updateAiGatewayVirtualModelConfigQuery,
    body: AiGatewayModel.updateAiGatewayVirtualModelConfigBody,
    response: {
      200: 'AiGatewayVirtualModelConfig',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Update virtual model config',
      description: 'Update a virtual model config',
      operationId: 'updateAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/virtual-model-configs/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.listAiGatewayVirtualModelConfigsQuery,
    response: {
      200: 'AiGatewayVirtualModelConfigList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List virtual model configs',
      description:
        'List virtual model configs. For a team, returns all of its VMCs, or with `limit` or `cursor` one page ordered by `virtualModelSlug`. Across teams, pages newest-first. `includeArchived=false` omits archived VMCs.',
      operationId: 'listAiGatewayVirtualModelConfigs',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/virtual-model-configs/:vmcSlug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.getAiGatewayVirtualModelConfigBySlugParams,
    query: AiGatewayModel.getAiGatewayVirtualModelConfigBySlugQuery,
    response: {
      200: 'AiGatewayVirtualModelConfig',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Get virtual model config',
      description: 'Get a virtual model config by path slug',
      operationId: 'getAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/virtual-model-configs/:vmcSlug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.deleteAiGatewayVirtualModelConfigBySlugParams,
    query: AiGatewayModel.deleteAiGatewayVirtualModelConfigBySlugQuery,
    response: {
      204: AiGatewayModel.deleteAiGatewayVirtualModelConfigBySlugResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Delete virtual model config',
      description: 'Delete a virtual model config by path slug (soft delete)',
      operationId: 'deleteAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/ai-gateway/virtual-model-configs/:vmcSlug', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AiGatewayModel.updateAiGatewayVirtualModelConfigBySlugParams,
    query: AiGatewayModel.updateAiGatewayVirtualModelConfigBySlugQuery,
    body: AiGatewayModel.updateAiGatewayVirtualModelConfigBySlugBody,
    response: {
      200: 'AiGatewayVirtualModelConfig',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Update virtual model config',
      description: 'Update a virtual model config by path slug',
      operationId: 'updateAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.listAiGatewayRulesQuery,
    response: {
      200: 'AiGatewayRuleList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List rules',
      description:
        "List the authenticated team's routing rules, oldest first. Without `limit` or `cursor`, returns every rule. With either, returns one page and a `nextCursor` for the next page (null on the last page). Paging reads and sorts the team's rules server-side, which is fine at current rule counts.",
      operationId: 'listAiGatewayRules',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/ai-gateway/rules', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.createAiGatewayRuleQuery,
    body: AiGatewayModel.createAiGatewayRuleBody,
    response: {
      201: 'AiGatewayRule',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Create rule',
      description: 'Create a routing rule',
      operationId: 'createAiGatewayRule',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.deleteAiGatewayRuleQuery,
    response: {
      204: AiGatewayModel.deleteAiGatewayRuleResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Delete rule',
      description: 'Delete a routing rule (soft delete)',
      operationId: 'deleteAiGatewayRule',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/ai-gateway/rules', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.updateAiGatewayRuleQuery,
    body: AiGatewayModel.updateAiGatewayRuleBody,
    response: {
      200: 'AiGatewayRule',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Update rule',
      description: 'Update a routing rule (enabled, action, or description)',
      operationId: 'updateAiGatewayRule',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/budgets/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.listAiGatewayBudgetsQuery,
    response: {
      200: 'AiGatewayBudgetList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List AI Gateway budgets',
      description:
        "List the team's AI Gateway budgets (team/project/user/app scopes, plus default-covered api-key spend) as a flat list, optionally filtered by scope. Without `limit` or `cursor`, returns every budget. With either, returns one page ordered by `quotaEntityId` plus `nextCursor` (null on the last page) and `defaultCoveredCounts`. Paging still reads the full merge server-side: the gateway meter list it joins has no cursor.",
      operationId: 'listAiGatewayBudgets',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/ai-gateway/budgets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.upsertAiGatewayBudgetQuery,
    body: AiGatewayModel.upsertAiGatewayBudgetBody,
    response: {
      200: 'AiGatewayBudget',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Upsert AI Gateway budget',
      description:
        'Create or update a team-, project-, user-, or app-scope AI Gateway budget. Set a total with `limitAmount`, or raise the current budget with `increaseBy`.',
      operationId: 'upsertAiGatewayBudget',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/budgets', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.archiveAiGatewayBudgetQuery,
    response: {
      200: 'AiGatewayBudget',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Archive AI Gateway budget',
      description: 'Archive a team-, project-, user-, or app-scope AI Gateway budget.',
      operationId: 'archiveAiGatewayBudget',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/ai-gateway/budgets/defaults/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.listAiGatewayBudgetDefaultsQuery,
    response: {
      200: 'AiGatewayBudgetDefaultList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List AI Gateway budget defaults',
      description:
        "List the team's AI Gateway budget defaults as a flat per-scope list (one row per team/project/api-key/user/app scope with a default set). An empty list is a normal state for the dashboard.",
      operationId: 'listAiGatewayBudgetDefaults',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/ai-gateway/budgets/defaults', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.upsertAiGatewayBudgetDefaultQuery,
    body: AiGatewayModel.upsertAiGatewayBudgetDefaultBody,
    response: {
      200: 'AiGatewayBudgetDefault',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Upsert AI Gateway budget default',
      description:
        'Create or update an AI Gateway budget default for one scope. Team-level authority only (owners/admins).',
      operationId: 'upsertAiGatewayBudgetDefault',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/ai-gateway/budgets/defaults', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiGatewayModel.archiveAiGatewayBudgetDefaultQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'Archive AI Gateway budget default',
      description:
        'Delete an AI Gateway budget default for one scope. Team-level authority only (owners/admins).',
      operationId: 'archiveAiGatewayBudgetDefault',
      security: [{ bearerToken: [] }],
    },
  })
