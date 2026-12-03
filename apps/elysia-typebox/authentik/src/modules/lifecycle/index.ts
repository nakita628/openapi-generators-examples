import { Elysia, t } from 'elysia'
import {
  ActivityBasisEnumSchema,
  AutocompleteSchema,
  ContentTypeEnumSchema,
  GenericErrorSchema,
  LifecycleIterationSchema,
  LifecycleIterationRequestSchema,
  LifecycleIterationStateEnumSchema,
  LifecycleRuleSchema,
  LifecycleRuleRequestSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PaginatedLifecycleIterationListSchema,
  PaginatedLifecycleRuleListSchema,
  PaginatedUserExpirationRuleListSchema,
  PaginatedUserOffboardingListSchema,
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PartialUserExpirationRuleSchema,
  PatchedLifecycleRuleRequestSchema,
  PatchedUserExpirationRuleRequestSchema,
  PolicyEngineModeSchema,
  RelatedRuleSchema,
  ReviewSchema,
  ReviewRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserExpirationRuleSchema,
  UserExpirationRuleGroupSchema,
  UserExpirationRulePendingPreviewSchema,
  UserExpirationRulePendingPreviewGroupSchema,
  UserExpirationRulePreviewSchema,
  UserExpirationRuleRequestSchema,
  UserExpirationRuleUserSchema,
  UserOffboardingSchema,
  UserOffboardingRequestSchema,
  UserTypeEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { LifecycleModel } from './model'

export const lifecycle = new Elysia()
  .model({
    ActivityBasisEnum: ActivityBasisEnumSchema,
    Autocomplete: AutocompleteSchema,
    ContentTypeEnum: ContentTypeEnumSchema,
    GenericError: GenericErrorSchema,
    LifecycleIteration: LifecycleIterationSchema,
    LifecycleIterationRequest: LifecycleIterationRequestSchema,
    LifecycleIterationStateEnum: LifecycleIterationStateEnumSchema,
    LifecycleRule: LifecycleRuleSchema,
    LifecycleRuleRequest: LifecycleRuleRequestSchema,
    OffboardingActionEnum: OffboardingActionEnumSchema,
    OffboardingStatusEnum: OffboardingStatusEnumSchema,
    PaginatedLifecycleIterationList: PaginatedLifecycleIterationListSchema,
    PaginatedLifecycleRuleList: PaginatedLifecycleRuleListSchema,
    PaginatedUserExpirationRuleList: PaginatedUserExpirationRuleListSchema,
    PaginatedUserOffboardingList: PaginatedUserOffboardingListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PartialUserExpirationRule: PartialUserExpirationRuleSchema,
    PatchedLifecycleRuleRequest: PatchedLifecycleRuleRequestSchema,
    PatchedUserExpirationRuleRequest: PatchedUserExpirationRuleRequestSchema,
    PolicyEngineMode: PolicyEngineModeSchema,
    RelatedRule: RelatedRuleSchema,
    Review: ReviewSchema,
    ReviewRequest: ReviewRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    UserExpirationRule: UserExpirationRuleSchema,
    UserExpirationRuleGroup: UserExpirationRuleGroupSchema,
    UserExpirationRulePendingPreview: UserExpirationRulePendingPreviewSchema,
    UserExpirationRulePendingPreviewGroup: UserExpirationRulePendingPreviewGroupSchema,
    UserExpirationRulePreview: UserExpirationRulePreviewSchema,
    UserExpirationRuleRequest: UserExpirationRuleRequestSchema,
    UserExpirationRuleUser: UserExpirationRuleUserSchema,
    UserOffboarding: UserOffboardingSchema,
    UserOffboardingRequest: UserOffboardingRequestSchema,
    UserTypeEnum: UserTypeEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/lifecycle/iterations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LifecycleIterationRequest',
    response: { 201: 'LifecycleIteration', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      operationId: 'lifecycle_iterations_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/iterations/latest/:content_type/:object_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_iterations_list_latestParams,
    query: LifecycleModel.lifecycle_iterations_list_latestQuery,
    response: {
      200: LifecycleModel.lifecycle_iterations_list_latestResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      operationId: 'lifecycle_iterations_list_latest',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/iterations/open', ({ query }) => { throw new Error('Not implemented') }, {
    query: LifecycleModel.lifecycle_iterations_list_openQuery,
    response: {
      200: 'PaginatedLifecycleIterationList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      operationId: 'lifecycle_iterations_list_open',
      security: [{ authentik: [] }],
    },
  })
  .post('/lifecycle/reviews', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReviewRequest',
    response: { 201: 'Review', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      operationId: 'lifecycle_reviews_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: LifecycleModel.lifecycle_rules_listQuery,
    response: { 200: 'PaginatedLifecycleRuleList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/lifecycle/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LifecycleRuleRequest',
    response: { 201: 'LifecycleRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_rules_retrieveParams,
    response: { 200: 'LifecycleRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/lifecycle/rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_rules_updateParams,
    body: 'LifecycleRuleRequest',
    response: { 200: 'LifecycleRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/lifecycle/rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_rules_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/lifecycle/rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_rules_partial_updateParams,
    body: 'PatchedLifecycleRuleRequest',
    response: { 200: 'LifecycleRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_rules_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_expiration_rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: LifecycleModel.lifecycle_user_expiration_rules_listQuery,
    response: {
      200: 'PaginatedUserExpirationRuleList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/lifecycle/user_expiration_rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserExpirationRuleRequest',
    response: { 201: 'UserExpirationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_expiration_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_retrieveParams,
    response: { 200: 'UserExpirationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/lifecycle/user_expiration_rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_updateParams,
    body: 'UserExpirationRuleRequest',
    response: { 200: 'UserExpirationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/lifecycle/user_expiration_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/lifecycle/user_expiration_rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_partial_updateParams,
    body: 'PatchedUserExpirationRuleRequest',
    response: { 200: 'UserExpirationRule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'lifecycle_user_expiration_rules_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_expiration_rules/:id/preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_preview_retrieveParams,
    response: { 200: 'UserExpirationRulePreview', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
      operationId: 'lifecycle_user_expiration_rules_preview_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .post('/lifecycle/user_expiration_rules/:id/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_preview_createParams,
    body: 'UserExpirationRuleRequest',
    response: { 200: 'UserExpirationRulePreview', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
      operationId: 'lifecycle_user_expiration_rules_preview_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_expiration_rules/:id/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_expiration_rules_used_by_listParams,
    response: {
      200: LifecycleModel.lifecycle_user_expiration_rules_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['lifecycle'],
      description: 'Get a list of all objects that use this object',
      operationId: 'lifecycle_user_expiration_rules_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_offboarding', ({ query }) => { throw new Error('Not implemented') }, {
    query: LifecycleModel.lifecycle_user_offboarding_listQuery,
    response: { 200: 'PaginatedUserOffboardingList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_user_offboarding_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/lifecycle/user_offboarding', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserOffboardingRequest',
    response: { 201: 'UserOffboarding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_user_offboarding_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/lifecycle/user_offboarding/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_offboarding_retrieveParams,
    response: { 200: 'UserOffboarding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      operationId: 'lifecycle_user_offboarding_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/lifecycle/user_offboarding/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LifecycleModel.lifecycle_user_offboarding_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['lifecycle'],
      description:
        'Cancel a pending offboarding instead of deleting the record.\n\nThe row is retained (as `CANCELED`) so the offboarding stays visible in\nthe audit history; deletion would erase who scheduled and cancelled it.\nYou cannot cancel an offboarding that targets you.',
      operationId: 'lifecycle_user_offboarding_destroy',
      security: [{ authentik: [] }],
    },
  })
