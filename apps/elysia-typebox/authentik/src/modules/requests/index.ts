import { Elysia, t } from 'elysia'
import {
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  ApplicationSchema,
  AutocompleteSchema,
  GenericErrorSchema,
  GrantRequestSchema,
  GrantRequestCreateRequestSchema,
  LinkSchema,
  NotificationModeEnumSchema,
  PaginatedGrantRequestListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PaginationSchema,
  PartialUserSchema,
  PatchedGrantRequestFulfillRequestSchema,
  PatchedRequestRuleBindingRequestSchema,
  PatchedRequestRuleChildBindingRequestSchema,
  PatchedRequestRuleRequestSchema,
  PolicyEngineModeSchema,
  ProviderSchema,
  RelatedTargetSchema,
  RequestRuleSchema,
  RequestRuleBindingSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleRequestSchema,
  RequestStatusSchema,
  RequestableTargetSchema,
  ThemedUrlsSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RequestsModel } from './model'

export const requests = new Elysia()
  .model({
    AgentGrantRequestCreateRequest: AgentGrantRequestCreateRequestSchema,
    AgentGrantRequestCreated: AgentGrantRequestCreatedSchema,
    Application: ApplicationSchema,
    Autocomplete: AutocompleteSchema,
    GenericError: GenericErrorSchema,
    GrantRequest: GrantRequestSchema,
    GrantRequestCreateRequest: GrantRequestCreateRequestSchema,
    Link: LinkSchema,
    NotificationModeEnum: NotificationModeEnumSchema,
    PaginatedGrantRequestList: PaginatedGrantRequestListSchema,
    PaginatedRequestRuleBindingList: PaginatedRequestRuleBindingListSchema,
    PaginatedRequestRuleChildBindingList: PaginatedRequestRuleChildBindingListSchema,
    PaginatedRequestRuleList: PaginatedRequestRuleListSchema,
    Pagination: PaginationSchema,
    PartialUser: PartialUserSchema,
    PatchedGrantRequestFulfillRequest: PatchedGrantRequestFulfillRequestSchema,
    PatchedRequestRuleBindingRequest: PatchedRequestRuleBindingRequestSchema,
    PatchedRequestRuleChildBindingRequest: PatchedRequestRuleChildBindingRequestSchema,
    PatchedRequestRuleRequest: PatchedRequestRuleRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    Provider: ProviderSchema,
    RelatedTarget: RelatedTargetSchema,
    RequestRule: RequestRuleSchema,
    RequestRuleBinding: RequestRuleBindingSchema,
    RequestRuleBindingRequest: RequestRuleBindingRequestSchema,
    RequestRuleChildBinding: RequestRuleChildBindingSchema,
    RequestRuleChildBindingRequest: RequestRuleChildBindingRequestSchema,
    RequestRuleRequest: RequestRuleRequestSchema,
    RequestStatus: RequestStatusSchema,
    RequestableTarget: RequestableTargetSchema,
    ThemedUrls: ThemedUrlsSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/requests/grant-requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.requests_grant_requests_listQuery,
    response: { 200: 'PaginatedGrantRequestList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      operationId: 'requests_grant_requests_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/requests/grant-requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantRequestCreateRequest',
    response: { 200: 'Link', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      operationId: 'requests_grant_requests_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/grant-requests/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_grant_requests_retrieveParams,
    response: { 200: 'GrantRequest', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      operationId: 'requests_grant_requests_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/requests/grant-requests/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_grant_requests_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      operationId: 'requests_grant_requests_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/requests/grant-requests/:uuid/fulfill', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_grant_requests_fulfill_partial_updateParams,
    body: 'PatchedGrantRequestFulfillRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      operationId: 'requests_grant_requests_fulfill_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/requests/grant-requests/:uuid/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_grant_requests_revoke_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Immediately end an active grant. Available to the same reviewers who could\napprove it in the first place.',
      operationId: 'requests_grant_requests_revoke_destroy',
      security: [{ authentik: [] }],
    },
  })
  .post('/requests/grant-requests/agent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentGrantRequestCreateRequest',
    response: { 201: 'AgentGrantRequestCreated', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        "Delegate access an agent's owner already holds to the agent, time-boxed. Unlike\n`create` this persists the request directly instead of returning a flow link -- an agent\nauthenticates with an API token and has no browser to run a flow in, so no justification\nis ever collected. That is why the agent may only ask for what its owner already has:\nthe owner's approval is then the whole decision, and no reviewer is asked to judge a\nrequest with nothing in it. The returned `fulfill_url` is what the agent hands to its\nowner so they can act on it.",
      operationId: 'requests_grant_requests_agent_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/grant-requests/pending_review', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.requests_grant_requests_pending_review_listQuery,
    response: { 200: 'PaginatedGrantRequestList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description: 'List pending grant requests the current user is eligible to review.',
      operationId: 'requests_grant_requests_pending_review_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-bindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.requests_rule_bindings_listQuery,
    response: {
      200: 'PaginatedRequestRuleBindingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/requests/rule-bindings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestRuleBindingRequest',
    response: { 201: 'RequestRuleBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-bindings/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_bindings_retrieveParams,
    response: { 200: 'RequestRuleBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/requests/rule-bindings/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_bindings_updateParams,
    body: 'RequestRuleBindingRequest',
    response: { 200: 'RequestRuleBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/requests/rule-bindings/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_bindings_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/requests/rule-bindings/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_bindings_partial_updateParams,
    body: 'PatchedRequestRuleBindingRequest',
    response: { 200: 'RequestRuleBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_bindings_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-bindings/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_bindings_used_by_listParams,
    response: {
      200: RequestsModel.requests_rule_bindings_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
      operationId: 'requests_rule_bindings_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-child-bindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.requests_rule_child_bindings_listQuery,
    response: {
      200: 'PaginatedRequestRuleChildBindingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/requests/rule-child-bindings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestRuleChildBindingRequest',
    response: { 201: 'RequestRuleChildBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-child-bindings/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_child_bindings_retrieveParams,
    response: { 200: 'RequestRuleChildBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/requests/rule-child-bindings/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_child_bindings_updateParams,
    body: 'RequestRuleChildBindingRequest',
    response: { 200: 'RequestRuleChildBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/requests/rule-child-bindings/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_child_bindings_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/requests/rule-child-bindings/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_child_bindings_partial_updateParams,
    body: 'PatchedRequestRuleChildBindingRequest',
    response: { 200: 'RequestRuleChildBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rule_child_bindings_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rule-child-bindings/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rule_child_bindings_used_by_listParams,
    response: {
      200: RequestsModel.requests_rule_child_bindings_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
      operationId: 'requests_rule_child_bindings_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.requests_rules_listQuery,
    response: { 200: 'PaginatedRequestRuleList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/requests/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestRuleRequest',
    response: { 201: 'RequestRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rules/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rules_retrieveParams,
    response: { 200: 'RequestRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/requests/rules/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rules_updateParams,
    body: 'RequestRuleRequest',
    response: { 200: 'RequestRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/requests/rules/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rules_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/requests/rules/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rules_partial_updateParams,
    body: 'PatchedRequestRuleRequest',
    response: { 200: 'RequestRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'requests_rules_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/requests/rules/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.requests_rules_used_by_listParams,
    response: {
      200: RequestsModel.requests_rules_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
      operationId: 'requests_rules_used_by_list',
      security: [{ authentik: [] }],
    },
  })
