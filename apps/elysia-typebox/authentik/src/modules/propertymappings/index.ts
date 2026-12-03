import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  GenericErrorSchema,
  GoogleWorkspaceProviderMappingSchema,
  GoogleWorkspaceProviderMappingRequestSchema,
  KerberosSourcePropertyMappingSchema,
  KerberosSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingSchema,
  LDAPSourcePropertyMappingRequestSchema,
  MicrosoftEntraProviderMappingSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  NotificationWebhookMappingSchema,
  NotificationWebhookMappingRequestSchema,
  OAuthSourcePropertyMappingSchema,
  OAuthSourcePropertyMappingRequestSchema,
  PaginatedGoogleWorkspaceProviderMappingListSchema,
  PaginatedKerberosSourcePropertyMappingListSchema,
  PaginatedLDAPSourcePropertyMappingListSchema,
  PaginatedMicrosoftEntraProviderMappingListSchema,
  PaginatedNotificationWebhookMappingListSchema,
  PaginatedOAuthSourcePropertyMappingListSchema,
  PaginatedPlexSourcePropertyMappingListSchema,
  PaginatedPropertyMappingListSchema,
  PaginatedRACPropertyMappingListSchema,
  PaginatedRadiusProviderPropertyMappingListSchema,
  PaginatedSAMLPropertyMappingListSchema,
  PaginatedSAMLSourcePropertyMappingListSchema,
  PaginatedSCIMMappingListSchema,
  PaginatedSCIMSourcePropertyMappingListSchema,
  PaginatedScopeMappingListSchema,
  PaginatedTelegramSourcePropertyMappingListSchema,
  PaginationSchema,
  PatchedGoogleWorkspaceProviderMappingRequestSchema,
  PatchedKerberosSourcePropertyMappingRequestSchema,
  PatchedLDAPSourcePropertyMappingRequestSchema,
  PatchedMicrosoftEntraProviderMappingRequestSchema,
  PatchedNotificationWebhookMappingRequestSchema,
  PatchedOAuthSourcePropertyMappingRequestSchema,
  PatchedPlexSourcePropertyMappingRequestSchema,
  PatchedRACPropertyMappingRequestSchema,
  PatchedRadiusProviderPropertyMappingRequestSchema,
  PatchedSAMLPropertyMappingRequestSchema,
  PatchedSAMLSourcePropertyMappingRequestSchema,
  PatchedSCIMMappingRequestSchema,
  PatchedSCIMSourcePropertyMappingRequestSchema,
  PatchedScopeMappingRequestSchema,
  PatchedTelegramSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingSchema,
  PlexSourcePropertyMappingRequestSchema,
  PropertyMappingSchema,
  PropertyMappingTestRequestSchema,
  PropertyMappingTestResultSchema,
  RACPropertyMappingSchema,
  RACPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingSchema,
  RadiusProviderPropertyMappingRequestSchema,
  SAMLPropertyMappingSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLSourcePropertyMappingSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SCIMMappingSchema,
  SCIMMappingRequestSchema,
  SCIMSourcePropertyMappingSchema,
  SCIMSourcePropertyMappingRequestSchema,
  ScopeMappingSchema,
  ScopeMappingRequestSchema,
  TelegramSourcePropertyMappingSchema,
  TelegramSourcePropertyMappingRequestSchema,
  ThemedUrlsSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PropertymappingsModel } from './model'

export const propertymappings = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    GenericError: GenericErrorSchema,
    GoogleWorkspaceProviderMapping: GoogleWorkspaceProviderMappingSchema,
    GoogleWorkspaceProviderMappingRequest: GoogleWorkspaceProviderMappingRequestSchema,
    KerberosSourcePropertyMapping: KerberosSourcePropertyMappingSchema,
    KerberosSourcePropertyMappingRequest: KerberosSourcePropertyMappingRequestSchema,
    LDAPSourcePropertyMapping: LDAPSourcePropertyMappingSchema,
    LDAPSourcePropertyMappingRequest: LDAPSourcePropertyMappingRequestSchema,
    MicrosoftEntraProviderMapping: MicrosoftEntraProviderMappingSchema,
    MicrosoftEntraProviderMappingRequest: MicrosoftEntraProviderMappingRequestSchema,
    NotificationWebhookMapping: NotificationWebhookMappingSchema,
    NotificationWebhookMappingRequest: NotificationWebhookMappingRequestSchema,
    OAuthSourcePropertyMapping: OAuthSourcePropertyMappingSchema,
    OAuthSourcePropertyMappingRequest: OAuthSourcePropertyMappingRequestSchema,
    PaginatedGoogleWorkspaceProviderMappingList: PaginatedGoogleWorkspaceProviderMappingListSchema,
    PaginatedKerberosSourcePropertyMappingList: PaginatedKerberosSourcePropertyMappingListSchema,
    PaginatedLDAPSourcePropertyMappingList: PaginatedLDAPSourcePropertyMappingListSchema,
    PaginatedMicrosoftEntraProviderMappingList: PaginatedMicrosoftEntraProviderMappingListSchema,
    PaginatedNotificationWebhookMappingList: PaginatedNotificationWebhookMappingListSchema,
    PaginatedOAuthSourcePropertyMappingList: PaginatedOAuthSourcePropertyMappingListSchema,
    PaginatedPlexSourcePropertyMappingList: PaginatedPlexSourcePropertyMappingListSchema,
    PaginatedPropertyMappingList: PaginatedPropertyMappingListSchema,
    PaginatedRACPropertyMappingList: PaginatedRACPropertyMappingListSchema,
    PaginatedRadiusProviderPropertyMappingList: PaginatedRadiusProviderPropertyMappingListSchema,
    PaginatedSAMLPropertyMappingList: PaginatedSAMLPropertyMappingListSchema,
    PaginatedSAMLSourcePropertyMappingList: PaginatedSAMLSourcePropertyMappingListSchema,
    PaginatedSCIMMappingList: PaginatedSCIMMappingListSchema,
    PaginatedSCIMSourcePropertyMappingList: PaginatedSCIMSourcePropertyMappingListSchema,
    PaginatedScopeMappingList: PaginatedScopeMappingListSchema,
    PaginatedTelegramSourcePropertyMappingList: PaginatedTelegramSourcePropertyMappingListSchema,
    Pagination: PaginationSchema,
    PatchedGoogleWorkspaceProviderMappingRequest:
      PatchedGoogleWorkspaceProviderMappingRequestSchema,
    PatchedKerberosSourcePropertyMappingRequest: PatchedKerberosSourcePropertyMappingRequestSchema,
    PatchedLDAPSourcePropertyMappingRequest: PatchedLDAPSourcePropertyMappingRequestSchema,
    PatchedMicrosoftEntraProviderMappingRequest: PatchedMicrosoftEntraProviderMappingRequestSchema,
    PatchedNotificationWebhookMappingRequest: PatchedNotificationWebhookMappingRequestSchema,
    PatchedOAuthSourcePropertyMappingRequest: PatchedOAuthSourcePropertyMappingRequestSchema,
    PatchedPlexSourcePropertyMappingRequest: PatchedPlexSourcePropertyMappingRequestSchema,
    PatchedRACPropertyMappingRequest: PatchedRACPropertyMappingRequestSchema,
    PatchedRadiusProviderPropertyMappingRequest: PatchedRadiusProviderPropertyMappingRequestSchema,
    PatchedSAMLPropertyMappingRequest: PatchedSAMLPropertyMappingRequestSchema,
    PatchedSAMLSourcePropertyMappingRequest: PatchedSAMLSourcePropertyMappingRequestSchema,
    PatchedSCIMMappingRequest: PatchedSCIMMappingRequestSchema,
    PatchedSCIMSourcePropertyMappingRequest: PatchedSCIMSourcePropertyMappingRequestSchema,
    PatchedScopeMappingRequest: PatchedScopeMappingRequestSchema,
    PatchedTelegramSourcePropertyMappingRequest: PatchedTelegramSourcePropertyMappingRequestSchema,
    PlexSourcePropertyMapping: PlexSourcePropertyMappingSchema,
    PlexSourcePropertyMappingRequest: PlexSourcePropertyMappingRequestSchema,
    PropertyMapping: PropertyMappingSchema,
    PropertyMappingTestRequest: PropertyMappingTestRequestSchema,
    PropertyMappingTestResult: PropertyMappingTestResultSchema,
    RACPropertyMapping: RACPropertyMappingSchema,
    RACPropertyMappingRequest: RACPropertyMappingRequestSchema,
    RadiusProviderPropertyMapping: RadiusProviderPropertyMappingSchema,
    RadiusProviderPropertyMappingRequest: RadiusProviderPropertyMappingRequestSchema,
    SAMLPropertyMapping: SAMLPropertyMappingSchema,
    SAMLPropertyMappingRequest: SAMLPropertyMappingRequestSchema,
    SAMLSourcePropertyMapping: SAMLSourcePropertyMappingSchema,
    SAMLSourcePropertyMappingRequest: SAMLSourcePropertyMappingRequestSchema,
    SCIMMapping: SCIMMappingSchema,
    SCIMMappingRequest: SCIMMappingRequestSchema,
    SCIMSourcePropertyMapping: SCIMSourcePropertyMappingSchema,
    SCIMSourcePropertyMappingRequest: SCIMSourcePropertyMappingRequestSchema,
    ScopeMapping: ScopeMappingSchema,
    ScopeMappingRequest: ScopeMappingRequestSchema,
    TelegramSourcePropertyMapping: TelegramSourcePropertyMappingSchema,
    TelegramSourcePropertyMappingRequest: TelegramSourcePropertyMappingRequestSchema,
    ThemedUrls: ThemedUrlsSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/propertymappings/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_all_listQuery,
    response: { 200: 'PaginatedPropertyMappingList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
      operationId: 'propertymappings_all_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/all/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_all_retrieveParams,
    response: { 200: 'PropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
      operationId: 'propertymappings_all_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/all/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_all_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
      operationId: 'propertymappings_all_destroy',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/all/:pm_uuid/test', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_all_test_createParams,
    query: PropertymappingsModel.propertymappings_all_test_createQuery,
    body: 'PropertyMappingTestRequest',
    response: { 200: 'PropertyMappingTestResult', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'Test Property Mapping',
      operationId: 'propertymappings_all_test_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/all/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_all_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_all_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_all_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/all/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: PropertymappingsModel.propertymappings_all_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get all creatable types',
      operationId: 'propertymappings_all_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/notification', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_notification_listQuery,
    response: {
      200: 'PaginatedNotificationWebhookMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/notification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationWebhookMappingRequest',
    response: { 201: 'NotificationWebhookMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/notification/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_notification_retrieveParams,
    response: { 200: 'NotificationWebhookMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/notification/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_notification_updateParams,
    body: 'NotificationWebhookMappingRequest',
    response: { 200: 'NotificationWebhookMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/notification/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_notification_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/notification/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_notification_partial_updateParams,
    body: 'PatchedNotificationWebhookMappingRequest',
    response: { 200: 'NotificationWebhookMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      operationId: 'propertymappings_notification_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/notification/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_notification_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_notification_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_notification_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/google_workspace', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_google_workspace_listQuery,
    response: {
      200: 'PaginatedGoogleWorkspaceProviderMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/google_workspace', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleWorkspaceProviderMappingRequest',
    response: {
      201: 'GoogleWorkspaceProviderMapping',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/google_workspace/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_google_workspace_retrieveParams,
    response: {
      200: 'GoogleWorkspaceProviderMapping',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/google_workspace/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_google_workspace_updateParams,
    body: 'GoogleWorkspaceProviderMappingRequest',
    response: {
      200: 'GoogleWorkspaceProviderMapping',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/google_workspace/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_google_workspace_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/google_workspace/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_google_workspace_partial_updateParams,
    body: 'PatchedGoogleWorkspaceProviderMappingRequest',
    response: {
      200: 'GoogleWorkspaceProviderMapping',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      operationId: 'propertymappings_provider_google_workspace_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/google_workspace/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_google_workspace_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_google_workspace_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_google_workspace_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/microsoft_entra', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_microsoft_entra_listQuery,
    response: {
      200: 'PaginatedMicrosoftEntraProviderMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/microsoft_entra', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MicrosoftEntraProviderMappingRequest',
    response: { 201: 'MicrosoftEntraProviderMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/microsoft_entra/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_microsoft_entra_retrieveParams,
    response: { 200: 'MicrosoftEntraProviderMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/microsoft_entra/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_microsoft_entra_updateParams,
    body: 'MicrosoftEntraProviderMappingRequest',
    response: { 200: 'MicrosoftEntraProviderMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/microsoft_entra/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_microsoft_entra_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/microsoft_entra/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_microsoft_entra_partial_updateParams,
    body: 'PatchedMicrosoftEntraProviderMappingRequest',
    response: { 200: 'MicrosoftEntraProviderMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      operationId: 'propertymappings_provider_microsoft_entra_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/microsoft_entra/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_microsoft_entra_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_microsoft_entra_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_microsoft_entra_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/rac', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_rac_listQuery,
    response: {
      200: 'PaginatedRACPropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/rac', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RACPropertyMappingRequest',
    response: { 201: 'RACPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/rac/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_rac_retrieveParams,
    response: { 200: 'RACPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/rac/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_rac_updateParams,
    body: 'RACPropertyMappingRequest',
    response: { 200: 'RACPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/rac/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_rac_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/rac/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_rac_partial_updateParams,
    body: 'PatchedRACPropertyMappingRequest',
    response: { 200: 'RACPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      operationId: 'propertymappings_provider_rac_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/rac/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_rac_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_rac_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_rac_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/radius', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_radius_listQuery,
    response: {
      200: 'PaginatedRadiusProviderPropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/radius', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RadiusProviderPropertyMappingRequest',
    response: { 201: 'RadiusProviderPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/radius/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_radius_retrieveParams,
    response: { 200: 'RadiusProviderPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/radius/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_radius_updateParams,
    body: 'RadiusProviderPropertyMappingRequest',
    response: { 200: 'RadiusProviderPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/radius/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_radius_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/radius/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_radius_partial_updateParams,
    body: 'PatchedRadiusProviderPropertyMappingRequest',
    response: { 200: 'RadiusProviderPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      operationId: 'propertymappings_provider_radius_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/radius/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_radius_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_radius_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_radius_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_saml_listQuery,
    response: {
      200: 'PaginatedSAMLPropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SAMLPropertyMappingRequest',
    response: { 201: 'SAMLPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/saml/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_saml_retrieveParams,
    response: { 200: 'SAMLPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/saml/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_saml_updateParams,
    body: 'SAMLPropertyMappingRequest',
    response: { 200: 'SAMLPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/saml/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/saml/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_saml_partial_updateParams,
    body: 'PatchedSAMLPropertyMappingRequest',
    response: { 200: 'SAMLPropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      operationId: 'propertymappings_provider_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/saml/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_saml_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scim', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_scim_listQuery,
    response: { 200: 'PaginatedSCIMMappingList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/scim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMMappingRequest',
    response: { 201: 'SCIMMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scim/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scim_retrieveParams,
    response: { 200: 'SCIMMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/scim/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scim_updateParams,
    body: 'SCIMMappingRequest',
    response: { 200: 'SCIMMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/scim/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scim_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/scim/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scim_partial_updateParams,
    body: 'PatchedSCIMMappingRequest',
    response: { 200: 'SCIMMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      operationId: 'propertymappings_provider_scim_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scim/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scim_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_scim_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_scim_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scope', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_provider_scope_listQuery,
    response: { 200: 'PaginatedScopeMappingList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/provider/scope', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScopeMappingRequest',
    response: { 201: 'ScopeMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scope/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scope_retrieveParams,
    response: { 200: 'ScopeMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/provider/scope/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scope_updateParams,
    body: 'ScopeMappingRequest',
    response: { 200: 'ScopeMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/provider/scope/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scope_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/provider/scope/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scope_partial_updateParams,
    body: 'PatchedScopeMappingRequest',
    response: { 200: 'ScopeMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      operationId: 'propertymappings_provider_scope_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/provider/scope/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_provider_scope_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_provider_scope_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_provider_scope_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/kerberos', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_kerberos_listQuery,
    response: {
      200: 'PaginatedKerberosSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/kerberos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'KerberosSourcePropertyMappingRequest',
    response: { 201: 'KerberosSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/kerberos/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_kerberos_retrieveParams,
    response: { 200: 'KerberosSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/kerberos/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_kerberos_updateParams,
    body: 'KerberosSourcePropertyMappingRequest',
    response: { 200: 'KerberosSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/kerberos/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_kerberos_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/kerberos/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_kerberos_partial_updateParams,
    body: 'PatchedKerberosSourcePropertyMappingRequest',
    response: { 200: 'KerberosSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      operationId: 'propertymappings_source_kerberos_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/kerberos/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_kerberos_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_kerberos_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_kerberos_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/ldap', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_ldap_listQuery,
    response: {
      200: 'PaginatedLDAPSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/ldap', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LDAPSourcePropertyMappingRequest',
    response: { 201: 'LDAPSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/ldap/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_ldap_retrieveParams,
    response: { 200: 'LDAPSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/ldap/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_ldap_updateParams,
    body: 'LDAPSourcePropertyMappingRequest',
    response: { 200: 'LDAPSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/ldap/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_ldap_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/ldap/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_ldap_partial_updateParams,
    body: 'PatchedLDAPSourcePropertyMappingRequest',
    response: { 200: 'LDAPSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      operationId: 'propertymappings_source_ldap_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/ldap/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_ldap_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_ldap_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_ldap_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/oauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_oauth_listQuery,
    response: {
      200: 'PaginatedOAuthSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/oauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthSourcePropertyMappingRequest',
    response: { 201: 'OAuthSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/oauth/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_oauth_retrieveParams,
    response: { 200: 'OAuthSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/oauth/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_oauth_updateParams,
    body: 'OAuthSourcePropertyMappingRequest',
    response: { 200: 'OAuthSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/oauth/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_oauth_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/oauth/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_oauth_partial_updateParams,
    body: 'PatchedOAuthSourcePropertyMappingRequest',
    response: { 200: 'OAuthSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_oauth_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/oauth/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_oauth_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_oauth_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_oauth_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/plex', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_plex_listQuery,
    response: {
      200: 'PaginatedPlexSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/plex', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlexSourcePropertyMappingRequest',
    response: { 201: 'PlexSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/plex/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_plex_retrieveParams,
    response: { 200: 'PlexSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/plex/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_plex_updateParams,
    body: 'PlexSourcePropertyMappingRequest',
    response: { 200: 'PlexSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/plex/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_plex_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/plex/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_plex_partial_updateParams,
    body: 'PatchedPlexSourcePropertyMappingRequest',
    response: { 200: 'PlexSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_plex_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/plex/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_plex_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_plex_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_plex_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/saml', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_saml_listQuery,
    response: {
      200: 'PaginatedSAMLSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/saml', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SAMLSourcePropertyMappingRequest',
    response: { 201: 'SAMLSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/saml/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_saml_retrieveParams,
    response: { 200: 'SAMLSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/saml/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_saml_updateParams,
    body: 'SAMLSourcePropertyMappingRequest',
    response: { 200: 'SAMLSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/saml/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_saml_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/saml/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_saml_partial_updateParams,
    body: 'PatchedSAMLSourcePropertyMappingRequest',
    response: { 200: 'SAMLSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_saml_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/saml/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_saml_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_saml_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_saml_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/scim', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_scim_listQuery,
    response: {
      200: 'PaginatedSCIMSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/scim', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SCIMSourcePropertyMappingRequest',
    response: { 201: 'SCIMSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/scim/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_scim_retrieveParams,
    response: { 200: 'SCIMSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/scim/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_scim_updateParams,
    body: 'SCIMSourcePropertyMappingRequest',
    response: { 200: 'SCIMSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/scim/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_scim_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/scim/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_scim_partial_updateParams,
    body: 'PatchedSCIMSourcePropertyMappingRequest',
    response: { 200: 'SCIMSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_scim_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/scim/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_scim_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_scim_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_scim_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/telegram', ({ query }) => { throw new Error('Not implemented') }, {
    query: PropertymappingsModel.propertymappings_source_telegram_listQuery,
    response: {
      200: 'PaginatedTelegramSourcePropertyMappingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/propertymappings/source/telegram', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TelegramSourcePropertyMappingRequest',
    response: { 201: 'TelegramSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/telegram/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_telegram_retrieveParams,
    response: { 200: 'TelegramSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/propertymappings/source/telegram/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_telegram_updateParams,
    body: 'TelegramSourcePropertyMappingRequest',
    response: { 200: 'TelegramSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/propertymappings/source/telegram/:pm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_telegram_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/propertymappings/source/telegram/:pm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_telegram_partial_updateParams,
    body: 'PatchedTelegramSourcePropertyMappingRequest',
    response: { 200: 'TelegramSourcePropertyMapping', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      operationId: 'propertymappings_source_telegram_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/propertymappings/source/telegram/:pm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: PropertymappingsModel.propertymappings_source_telegram_used_by_listParams,
    response: {
      200: PropertymappingsModel.propertymappings_source_telegram_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
      operationId: 'propertymappings_source_telegram_used_by_list',
      security: [{ authentik: [] }],
    },
  })
