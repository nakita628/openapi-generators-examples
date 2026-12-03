import { Elysia, t } from 'elysia'
import {
  AppEnumSchema,
  AutocompleteSchema,
  CacheSchema,
  CountryCodeEnumSchema,
  DetailedCountrySchema,
  DummyPolicySchema,
  DummyPolicyRequestSchema,
  EventActionsSchema,
  EventMatcherPolicySchema,
  EventMatcherPolicyRequestSchema,
  ExpressionPolicySchema,
  ExpressionPolicyRequestSchema,
  GenericErrorSchema,
  GeoIPPolicySchema,
  GeoIPPolicyRequestSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  ModelEnumSchema,
  PaginatedDummyPolicyListSchema,
  PaginatedEventMatcherPolicyListSchema,
  PaginatedExpressionPolicyListSchema,
  PaginatedGeoIPPolicyListSchema,
  PaginatedPasswordExpiryPolicyListSchema,
  PaginatedPasswordPolicyListSchema,
  PaginatedPolicyBindingListSchema,
  PaginatedPolicyListSchema,
  PaginatedReputationListSchema,
  PaginatedReputationPolicyListSchema,
  PaginatedUniquePasswordPolicyListSchema,
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PasswordExpiryPolicySchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordPolicySchema,
  PasswordPolicyRequestSchema,
  PatchedDummyPolicyRequestSchema,
  PatchedEventMatcherPolicyRequestSchema,
  PatchedExpressionPolicyRequestSchema,
  PatchedGeoIPPolicyRequestSchema,
  PatchedPasswordExpiryPolicyRequestSchema,
  PatchedPasswordPolicyRequestSchema,
  PatchedPolicyBindingRequestSchema,
  PatchedReputationPolicyRequestSchema,
  PatchedUniquePasswordPolicyRequestSchema,
  PolicySchema,
  PolicyBindingSchema,
  PolicyBindingRequestSchema,
  PolicyTestRequestSchema,
  PolicyTestResultSchema,
  ReputationSchema,
  ReputationPolicySchema,
  ReputationPolicyRequestSchema,
  ThemedUrlsSchema,
  TypeCreateSchema,
  UniquePasswordPolicySchema,
  UniquePasswordPolicyRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .model({
    AppEnum: AppEnumSchema,
    Autocomplete: AutocompleteSchema,
    Cache: CacheSchema,
    CountryCodeEnum: CountryCodeEnumSchema,
    DetailedCountry: DetailedCountrySchema,
    DummyPolicy: DummyPolicySchema,
    DummyPolicyRequest: DummyPolicyRequestSchema,
    EventActions: EventActionsSchema,
    EventMatcherPolicy: EventMatcherPolicySchema,
    EventMatcherPolicyRequest: EventMatcherPolicyRequestSchema,
    ExpressionPolicy: ExpressionPolicySchema,
    ExpressionPolicyRequest: ExpressionPolicyRequestSchema,
    GenericError: GenericErrorSchema,
    GeoIPPolicy: GeoIPPolicySchema,
    GeoIPPolicyRequest: GeoIPPolicyRequestSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    ModelEnum: ModelEnumSchema,
    PaginatedDummyPolicyList: PaginatedDummyPolicyListSchema,
    PaginatedEventMatcherPolicyList: PaginatedEventMatcherPolicyListSchema,
    PaginatedExpressionPolicyList: PaginatedExpressionPolicyListSchema,
    PaginatedGeoIPPolicyList: PaginatedGeoIPPolicyListSchema,
    PaginatedPasswordExpiryPolicyList: PaginatedPasswordExpiryPolicyListSchema,
    PaginatedPasswordPolicyList: PaginatedPasswordPolicyListSchema,
    PaginatedPolicyBindingList: PaginatedPolicyBindingListSchema,
    PaginatedPolicyList: PaginatedPolicyListSchema,
    PaginatedReputationList: PaginatedReputationListSchema,
    PaginatedReputationPolicyList: PaginatedReputationPolicyListSchema,
    PaginatedUniquePasswordPolicyList: PaginatedUniquePasswordPolicyListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PasswordExpiryPolicy: PasswordExpiryPolicySchema,
    PasswordExpiryPolicyRequest: PasswordExpiryPolicyRequestSchema,
    PasswordPolicy: PasswordPolicySchema,
    PasswordPolicyRequest: PasswordPolicyRequestSchema,
    PatchedDummyPolicyRequest: PatchedDummyPolicyRequestSchema,
    PatchedEventMatcherPolicyRequest: PatchedEventMatcherPolicyRequestSchema,
    PatchedExpressionPolicyRequest: PatchedExpressionPolicyRequestSchema,
    PatchedGeoIPPolicyRequest: PatchedGeoIPPolicyRequestSchema,
    PatchedPasswordExpiryPolicyRequest: PatchedPasswordExpiryPolicyRequestSchema,
    PatchedPasswordPolicyRequest: PatchedPasswordPolicyRequestSchema,
    PatchedPolicyBindingRequest: PatchedPolicyBindingRequestSchema,
    PatchedReputationPolicyRequest: PatchedReputationPolicyRequestSchema,
    PatchedUniquePasswordPolicyRequest: PatchedUniquePasswordPolicyRequestSchema,
    Policy: PolicySchema,
    PolicyBinding: PolicyBindingSchema,
    PolicyBindingRequest: PolicyBindingRequestSchema,
    PolicyTestRequest: PolicyTestRequestSchema,
    PolicyTestResult: PolicyTestResultSchema,
    Reputation: ReputationSchema,
    ReputationPolicy: ReputationPolicySchema,
    ReputationPolicyRequest: ReputationPolicyRequestSchema,
    ThemedUrls: ThemedUrlsSchema,
    TypeCreate: TypeCreateSchema,
    UniquePasswordPolicy: UniquePasswordPolicySchema,
    UniquePasswordPolicyRequest: UniquePasswordPolicyRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/policies/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_all_listQuery,
    response: { 200: 'PaginatedPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Policy Viewset',
      operationId: 'policies_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/all/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_all_retrieveParams,
    response: { 200: 'Policy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Policy Viewset',
      operationId: 'policies_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/all/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Policy Viewset',
      operationId: 'policies_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/all/:policy_uuid/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_all_test_createParams,
    body: 'PolicyTestRequest',
    response: { 200: 'PolicyTestResult', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Test policy',
      operationId: 'policies_all_test_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/all/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_all_used_by_listParams,
    response: {
      200: PoliciesModel.policies_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/all/cache_clear', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Clear policy cache',
      operationId: 'policies_all_cache_clear_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/all/cache_info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Cache', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Info about cached policies',
      operationId: 'policies_all_cache_info_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: PoliciesModel.policies_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get all creatable types',
      operationId: 'policies_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/bindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_bindings_listQuery,
    response: { 200: 'PaginatedPolicyBindingList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/bindings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PolicyBindingRequest',
    response: { 201: 'PolicyBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/bindings/:policy_binding_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_bindings_retrieveParams,
    response: { 200: 'PolicyBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/bindings/:policy_binding_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_bindings_updateParams,
    body: 'PolicyBindingRequest',
    response: { 200: 'PolicyBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/bindings/:policy_binding_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_bindings_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/bindings/:policy_binding_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_bindings_partial_updateParams,
    body: 'PatchedPolicyBindingRequest',
    response: { 200: 'PolicyBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      operationId: 'policies_bindings_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/bindings/:policy_binding_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_bindings_used_by_listParams,
    response: {
      200: PoliciesModel.policies_bindings_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_bindings_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/dummy', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_dummy_listQuery,
    response: { 200: 'PaginatedDummyPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/dummy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DummyPolicyRequest',
    response: { 201: 'DummyPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/dummy/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_dummy_retrieveParams,
    response: { 200: 'DummyPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/dummy/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_dummy_updateParams,
    body: 'DummyPolicyRequest',
    response: { 200: 'DummyPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/dummy/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_dummy_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/dummy/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_dummy_partial_updateParams,
    body: 'PatchedDummyPolicyRequest',
    response: { 200: 'DummyPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Dummy Viewset',
      operationId: 'policies_dummy_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/dummy/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_dummy_used_by_listParams,
    response: {
      200: PoliciesModel.policies_dummy_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_dummy_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/event_matcher', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_event_matcher_listQuery,
    response: {
      200: 'PaginatedEventMatcherPolicyList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/event_matcher', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventMatcherPolicyRequest',
    response: { 201: 'EventMatcherPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/event_matcher/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_event_matcher_retrieveParams,
    response: { 200: 'EventMatcherPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/event_matcher/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_event_matcher_updateParams,
    body: 'EventMatcherPolicyRequest',
    response: { 200: 'EventMatcherPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/event_matcher/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_event_matcher_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/event_matcher/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_event_matcher_partial_updateParams,
    body: 'PatchedEventMatcherPolicyRequest',
    response: { 200: 'EventMatcherPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      operationId: 'policies_event_matcher_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/event_matcher/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_event_matcher_used_by_listParams,
    response: {
      200: PoliciesModel.policies_event_matcher_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_event_matcher_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/expression', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_expression_listQuery,
    response: { 200: 'PaginatedExpressionPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/expression', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExpressionPolicyRequest',
    response: { 201: 'ExpressionPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/expression/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_expression_retrieveParams,
    response: { 200: 'ExpressionPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/expression/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_expression_updateParams,
    body: 'ExpressionPolicyRequest',
    response: { 200: 'ExpressionPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/expression/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_expression_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/expression/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_expression_partial_updateParams,
    body: 'PatchedExpressionPolicyRequest',
    response: { 200: 'ExpressionPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Source Viewset',
      operationId: 'policies_expression_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/expression/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_expression_used_by_listParams,
    response: {
      200: PoliciesModel.policies_expression_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_expression_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/geoip', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_geoip_listQuery,
    response: { 200: 'PaginatedGeoIPPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/geoip', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GeoIPPolicyRequest',
    response: { 201: 'GeoIPPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/geoip/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_geoip_retrieveParams,
    response: { 200: 'GeoIPPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/geoip/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_geoip_updateParams,
    body: 'GeoIPPolicyRequest',
    response: { 200: 'GeoIPPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/geoip/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_geoip_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/geoip/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_geoip_partial_updateParams,
    body: 'PatchedGeoIPPolicyRequest',
    response: { 200: 'GeoIPPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'GeoIP Viewset',
      operationId: 'policies_geoip_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/geoip/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_geoip_used_by_listParams,
    response: {
      200: PoliciesModel.policies_geoip_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_geoip_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/geoip_iso3166', () => { throw new Error('Not implemented') }, {
    response: {
      200: PoliciesModel.policies_geoip_iso3166_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get all countries in ISO-3166-1',
      operationId: 'policies_geoip_iso3166_list',
      security: [{ authentik: [] }, {}],
    },
  })
  .get('/policies/password', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_password_listQuery,
    response: { 200: 'PaginatedPasswordPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordPolicyRequest',
    response: { 201: 'PasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/password/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_retrieveParams,
    response: { 200: 'PasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/password/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_updateParams,
    body: 'PasswordPolicyRequest',
    response: { 200: 'PasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/password/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/password/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_partial_updateParams,
    body: 'PatchedPasswordPolicyRequest',
    response: { 200: 'PasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Policy Viewset',
      operationId: 'policies_password_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/password/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_used_by_listParams,
    response: {
      200: PoliciesModel.policies_password_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_password_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/password_expiry', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_password_expiry_listQuery,
    response: {
      200: 'PaginatedPasswordExpiryPolicyList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/password_expiry', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordExpiryPolicyRequest',
    response: { 201: 'PasswordExpiryPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/password_expiry/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_expiry_retrieveParams,
    response: { 200: 'PasswordExpiryPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/password_expiry/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_expiry_updateParams,
    body: 'PasswordExpiryPolicyRequest',
    response: { 200: 'PasswordExpiryPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/password_expiry/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_expiry_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/password_expiry/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_expiry_partial_updateParams,
    body: 'PatchedPasswordExpiryPolicyRequest',
    response: { 200: 'PasswordExpiryPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      operationId: 'policies_password_expiry_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/password_expiry/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_password_expiry_used_by_listParams,
    response: {
      200: PoliciesModel.policies_password_expiry_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_password_expiry_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_reputation_listQuery,
    response: { 200: 'PaginatedReputationPolicyList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/reputation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReputationPolicyRequest',
    response: { 201: 'ReputationPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_retrieveParams,
    response: { 200: 'ReputationPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/reputation/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_updateParams,
    body: 'ReputationPolicyRequest',
    response: { 200: 'ReputationPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/reputation/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/reputation/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_partial_updateParams,
    body: 'PatchedReputationPolicyRequest',
    response: { 200: 'ReputationPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      operationId: 'policies_reputation_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_used_by_listParams,
    response: {
      200: PoliciesModel.policies_reputation_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_reputation_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation/scores', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_reputation_scores_listQuery,
    response: { 200: 'PaginatedReputationList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Viewset',
      operationId: 'policies_reputation_scores_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation/scores/:reputation_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_scores_retrieveParams,
    response: { 200: 'Reputation', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Viewset',
      operationId: 'policies_reputation_scores_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/reputation/scores/:reputation_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_scores_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Reputation Viewset',
      operationId: 'policies_reputation_scores_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/reputation/scores/:reputation_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_reputation_scores_used_by_listParams,
    response: {
      200: PoliciesModel.policies_reputation_scores_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_reputation_scores_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/unique_password', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.policies_unique_password_listQuery,
    response: {
      200: 'PaginatedUniquePasswordPolicyList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/policies/unique_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UniquePasswordPolicyRequest',
    response: { 201: 'UniquePasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/unique_password/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_unique_password_retrieveParams,
    response: { 200: 'UniquePasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/policies/unique_password/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_unique_password_updateParams,
    body: 'UniquePasswordPolicyRequest',
    response: { 200: 'UniquePasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/policies/unique_password/:policy_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_unique_password_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/policies/unique_password/:policy_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_unique_password_partial_updateParams,
    body: 'PatchedUniquePasswordPolicyRequest',
    response: { 200: 'UniquePasswordPolicy', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      operationId: 'policies_unique_password_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/policies/unique_password/:policy_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.policies_unique_password_used_by_listParams,
    response: {
      200: PoliciesModel.policies_unique_password_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
      operationId: 'policies_unique_password_used_by_list',
      security: [{ authentik: [] }],
    },
  })
