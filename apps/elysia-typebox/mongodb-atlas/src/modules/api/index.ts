import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  BadRequestDetailSchema,
  EventTypeForNdsGroupSchema,
  EventTypeForOrgSchema,
  FieldViolationSchema,
  ResourcePolicyReferenceSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    BadRequestDetail: BadRequestDetailSchema,
    EventTypeForNdsGroup: EventTypeForNdsGroupSchema,
    EventTypeForOrg: EventTypeForOrgSchema,
    FieldViolation: FieldViolationSchema,
    ResourcePolicyReference: ResourcePolicyReferenceSchema,
  })
  .get('/api/atlas/v2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSystemStatusQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Root'],
      summary: 'Return the Status of This MongoDB Application',
      description:
        'This resource returns information about the MongoDB application along with API key meta data.',
      operationId: 'getSystemStatus',
    },
  })
  .get('/api/atlas/v2/alertConfigs/matchers/fieldNames', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listAlertConfigMatcherFieldNamesQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Return All Alert Configuration Matchers Field Names',
      description:
        'Get all field names that the `matchers.fieldName` parameter accepts when you create or update an Alert Configuration. You can successfully call this endpoint with any assigned role.',
      operationId: 'listAlertConfigMatcherFieldNames',
    },
  })
  .get('/api/atlas/v2/clusters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listClusterDetailsQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Clusters'],
      summary: 'Return All Authorized Clusters in All Projects',
      description:
        'Returns the details for all clusters in all projects to which you have access. Clusters contain a group of hosts that maintain the same data set. The response does not include multi-cloud clusters.',
      operationId: 'listClusterDetails',
    },
  })
  .get('/api/atlas/v2/defaultGroupLimits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listDefaultGroupLimitsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Limit Description'],
      summary: 'Return Descriptions of User-Configurable Project Limits',
      description:
        'Returns a list of all user-configurable, project-level limits, along with a description and their default and maximum values.',
      operationId: 'listDefaultGroupLimits',
    },
  })
  .get('/api/atlas/v2/defaultGroupLimits/:limitName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDefaultGroupLimitParams,
    query: ApiModel.getDefaultGroupLimitQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Limit Description'],
      summary: 'Return One User-Configurable Project Limit and Description',
      description:
        'Returns the description of one user-configurable, project-level limit, along with its default and maximum values.',
      operationId: 'getDefaultGroupLimit',
    },
  })
  .get('/api/atlas/v2/eventTypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listEventTypesQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Events'],
      summary: 'Return All Event Types',
      description:
        'Returns a list of all event types, along with a description and additional metadata about each event.',
      operationId: 'listEventTypes',
    },
  })
  .delete('/api/atlas/v2/federationSettings/:federationSettingsId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFederationSettingParams,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Federated Authentication'],
      summary: 'Delete One Federation Settings Instance',
      description:
        'Deletes the federation settings instance and all associated data, including identity providers and domains. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in the last remaining connected organization. **Note**: requests to this resource will fail if there is more than one connected organization in the federation.',
      operationId: 'deleteFederationSetting',
    },
  })
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listFederationSettingConnectedOrgConfigsParams,
      query: ApiModel.listFederationSettingConnectedOrgConfigsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return All Organization Configurations from One Federation',
        description:
          'Returns all connected organization configurations in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
        operationId: 'listFederationSettingConnectedOrgConfigs',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFederationSettingConnectedOrgConfigParams,
      query: ApiModel.getFederationSettingConnectedOrgConfigQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return One Organization Configuration from One Federation',
        description:
          'Returns the specified connected organization configuration from the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in the connected organization.',
        operationId: 'getFederationSettingConnectedOrgConfig',
      },
    },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.removeFederationSettingConnectedOrgConfigParams,
      query: ApiModel.removeFederationSettingConnectedOrgConfigQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Remove One Organization Configuration from One Federation',
        description:
          'Removes one connected organization configuration from the specified federation. Note: This request fails if only one connected organization exists in the federation.',
        operationId: 'removeFederationSettingConnectedOrgConfig',
      },
    },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFederationSettingConnectedOrgConfigParams,
      query: ApiModel.updateFederationSettingConnectedOrgConfigQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Update One Organization Configuration in One Federation',
        description:
          "Updates one connected organization configuration from the specified federation.\n\n**Note** If the organization configuration has no associated identity provider, you can't use this resource to update role mappings or post authorization role grants.  \n\n**Note**: The `domainRestrictionEnabled` field defaults to false if not provided in the request. \n\n**Note**: If the `identityProviderId` field is not provided, you will disconnect the organization and the identity provider. \n\n**Note**: Currently connected data access identity providers missing from the `dataAccessIdentityProviderIds` field will be disconnected.",
        operationId: 'updateFederationSettingConnectedOrgConfig',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listFederationSettingConnectedOrgConfigRoleMappingsParams,
      query: ApiModel.listFederationSettingConnectedOrgConfigRoleMappingsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return All Role Mappings from One Organization',
        description:
          'Returns all role mappings from the specified organization in the specified federation.',
        operationId: 'listFederationSettingConnectedOrgConfigRoleMappings',
      },
    },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createFederationSettingConnectedOrgConfigRoleMappingParams,
      query: ApiModel.createFederationSettingConnectedOrgConfigRoleMappingQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Create One Role Mapping in One Organization Configuration',
        description:
          'Adds one role mapping to the specified organization in the specified federation.',
        operationId: 'createFederationSettingConnectedOrgConfigRoleMapping',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFederationSettingConnectedOrgConfigRoleMappingParams,
      query: ApiModel.getFederationSettingConnectedOrgConfigRoleMappingQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return One Role Mapping from One Organization',
        description:
          'Returns one role mapping from the specified organization in the specified federation.',
        operationId: 'getFederationSettingConnectedOrgConfigRoleMapping',
      },
    },
  )
  .put(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFederationSettingConnectedOrgConfigRoleMappingParams,
      query: ApiModel.updateFederationSettingConnectedOrgConfigRoleMappingQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Update One Role Mapping in One Organization',
        description:
          'Updates one role mapping in the specified organization in the specified federation.',
        operationId: 'updateFederationSettingConnectedOrgConfigRoleMapping',
      },
    },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/connectedOrgConfigs/:orgId/roleMappings/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFederationSettingConnectedOrgConfigRoleMappingParams,
      query: ApiModel.deleteFederationSettingConnectedOrgConfigRoleMappingQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Remove One Role Mapping from One Organization',
        description:
          'Removes one role mapping in the specified organization from the specified federation.',
        operationId: 'deleteFederationSettingConnectedOrgConfigRoleMapping',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listFederationSettingIdentityProvidersParams,
      query: ApiModel.listFederationSettingIdentityProvidersQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return All Identity Providers in One Federation',
        description:
          'Returns all identity providers with the provided protocol and type in the specified federation. If no protocol is specified, only SAML identity providers will be returned. If no `idpType` is specified, only WORKFORCE identity providers will be returned. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
        operationId: 'listFederationSettingIdentityProviders',
      },
    },
  )
  .post(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createFederationSettingIdentityProviderParams,
      query: ApiModel.createFederationSettingIdentityProviderQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Create One Identity Provider',
        description:
          'Creates one identity provider within the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.\n\n**Note**: This resource only supports the creation of OIDC identity providers.',
        operationId: 'createFederationSettingIdentityProvider',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFederationSettingIdentityProviderParams,
      query: ApiModel.getFederationSettingIdentityProviderQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return One Identity Provider by ID',
        description:
          "Returns one identity provider in the specified federation by the identity provider's id. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.",
        operationId: 'getFederationSettingIdentityProvider',
      },
    },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFederationSettingIdentityProviderParams,
      query: ApiModel.deleteFederationSettingIdentityProviderQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Delete One Identity Provider',
        description:
          'Deletes one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role for the connected organization. \n\n**Note**: Requests to this resource will fail if the identity provider is connected to more than one organization or is connected to an organization unowned by the requesting Service Account or API key. Before deleting an identity provider, confirm that no organization in your federation uses this identity provider.',
        operationId: 'deleteFederationSettingIdentityProvider',
      },
    },
  )
  .patch(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFederationSettingIdentityProviderParams,
      query: ApiModel.updateFederationSettingIdentityProviderQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        405: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Update One Identity Provider',
        description:
          'Updates one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.\n\n**Note**: Changing authorization types and/or updating authorization claims can prevent current users and/or groups from accessing the database.\n\n**Note**: When deactivating a SAML identity provider connected to an organization, the requesting Service Account or API key must have the Organization Owner role for the organization. If the identity provider is connected to multiple organizations, the request will fail.',
        operationId: 'updateFederationSettingIdentityProvider',
      },
    },
  )
  .delete(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/jwks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.revokeFederationSettingIdentityProviderJwksParams,
      query: ApiModel.revokeFederationSettingIdentityProviderJwksQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Revoke JWKS from One OIDC Identity Provider',
        description:
          'Revokes the JWKS tokens from the requested OIDC identity provider. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations. \n\n**Note**: Revoking your JWKS tokens immediately refreshes your IdP public keys from all your Atlas clusters, invalidating previously signed access tokens and logging out all users. You may need to restart your MongoDB clients. All organizations connected to the identity provider will be affected.',
        operationId: 'revokeFederationSettingIdentityProviderJwks',
      },
    },
  )
  .get(
    '/api/atlas/v2/federationSettings/:federationSettingsId/identityProviders/:identityProviderId/metadata.xml',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFederationSettingIdentityProviderMetadataParams,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        405: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Federated Authentication'],
        summary: 'Return Metadata of One Identity Provider',
        description:
          'Returns the metadata of one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
        operationId: 'getFederationSettingIdentityProviderMetadata',
      },
    },
  )
  .get('/api/atlas/v2/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listGroupsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return All Projects',
      description:
        'Returns details about all projects. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
      operationId: 'listGroups',
    },
  })
  .post('/api/atlas/v2/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createGroupQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create One Project',
      description:
        'Creates one project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
      operationId: 'createGroup',
    },
  })
  .get('/api/atlas/v2/groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupParams,
    query: ApiModel.getGroupQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return One Project',
      description:
        'Returns details about the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
      operationId: 'getGroup',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupParams,
    query: ApiModel.deleteGroupQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove One Project',
      description:
        'Removes the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings. You can delete a project only if there are no Online Archives for the clusters in the project.',
      operationId: 'deleteGroup',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupParams,
    query: ApiModel.updateGroupQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update One Project',
      description:
        'Updates the human-readable label that identifies the specified project, or the tags associated with the project.',
      operationId: 'updateGroup',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/access', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addGroupAccessUserParams,
    query: ApiModel.addGroupAccessUserQuery,
    response: {
      200: t.Void(),
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Add One MongoDB Cloud User to One Project',
      description:
        "Adds one MongoDB Cloud user to the specified project. If the MongoDB Cloud user is not a member of the project's organization, then the user must accept their invitation to the organization to access information within the specified project. If the MongoDB Cloud User is already a member of the project's organization, then they will be added to the project immediately and an invitation will not be returned by this resource.",
      operationId: 'addGroupAccessUser',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/accessList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupAccessListEntriesParams,
    query: ApiModel.listGroupAccessListEntriesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Project IP Access List'],
      summary: 'Return All Project IP Access List Entries',
      description:
        "Returns all access list entries from the specified project's IP access list. Each entry in the project's IP access list contains either one IP address or one CIDR-notated block of IP addresses. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations.",
      operationId: 'listGroupAccessListEntries',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/accessList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupAccessListEntryParams,
    query: ApiModel.createGroupAccessListEntryQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Project IP Access List'],
      summary: 'Add Entries to Project IP Access List',
      description:
        "Adds one or more access list entries to the specified project. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. Write each entry as either one IP address or one CIDR-notated block of IP addresses. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations. This endpoint doesn't support concurrent `POST` requests. You must submit multiple `POST` requests synchronously.",
      operationId: 'createGroupAccessListEntry',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/accessList/:entryValue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAccessListEntryParams,
    query: ApiModel.getGroupAccessListEntryQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Project IP Access List'],
      summary: 'Return One Project IP Access List Entry',
      description:
        "Returns one access list entry from the specified project's IP access list. Each entry in the project's IP access list contains either one IP address or one CIDR-notated block of IP addresses. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. This endpoint (`/groups/{GROUP-ID}/accessList`) manages the Project IP Access List. It doesn't manage the access list for MongoDB Cloud organizations. The Programmatic API Keys endpoint (`/orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist`) manages those access lists.",
      operationId: 'getGroupAccessListEntry',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/accessList/:entryValue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupAccessListEntryParams,
    query: ApiModel.deleteGroupAccessListEntryQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Project IP Access List'],
      summary: 'Remove One Entry from One Project IP Access List',
      description:
        "Removes one access list entry from the specified project's IP access list. Each entry in the project's IP access list contains one IP address, one CIDR-notated block of IP addresses, or one AWS Security Group ID. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations.",
      operationId: 'deleteGroupAccessListEntry',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/accessList/:entryValue/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAccessListStatusParams,
    query: ApiModel.getGroupAccessListStatusQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Project IP Access List'],
      summary: 'Return Status of One Project IP Access List Entry',
      description:
        'Returns the status of one project IP access list entry. This resource checks if the provided project IP access list entry applies to all cloud providers serving clusters from the specified project.',
      operationId: 'getGroupAccessListStatus',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/activityFeed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupActivityFeedParams,
    query: ApiModel.getGroupActivityFeedQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Activity Feed'],
      summary: 'Return Pre-Filtered Activity Feed Link for One Project',
      description:
        'Returns a pre-filtered activity feed link for the specified project based on the provided date range and event types. The returned link can be shared and opened to view the activity feed with the same filters applied.',
      operationId: 'getGroupActivityFeed',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams,
      query: ApiModel.getGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['AI Model Rate Limits'],
        summary: 'Return Single AI Model Rate Limit for One Group',
        description: 'Retrieve a single scoped AI model rate limit for the given group.',
        operationId: 'getGroupAiModelApiCloudGeographyModelGroupNameRateLimits',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams,
      query: ApiModel.updateGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['AI Model Rate Limits'],
        summary: 'Update AI Model Rate Limit',
        description: 'Update a scoped AI model rate limit for the given model group.',
        operationId: 'updateGroupAiModelApiCloudGeographyModelGroupNameRateLimits',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits:reset',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.resetGroupAiModelApiCloudGeographyModelGroupNameRateLimitsParams,
      query: ApiModel.resetGroupAiModelApiCloudGeographyModelGroupNameRateLimitsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['AI Model Rate Limits'],
        summary: 'Reset AI Model Rate Limit for One Model Group',
        description:
          'Reset the scoped AI model rate limit for the given model group to default values.',
        operationId: 'resetGroupAiModelApiCloudGeographyModelGroupNameRateLimits',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/aiModelApiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupAiModelApiKeysParams,
    query: ApiModel.listGroupAiModelApiKeysQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Return AI Model API Keys for One Group',
      description: 'Retrieve AI model API keys for the given group.',
      operationId: 'listGroupAiModelApiKeys',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/aiModelApiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupAiModelApiKeyParams,
    query: ApiModel.createGroupAiModelApiKeyQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Create New AI Model API Key',
      description: 'Create a new AI model API key for the given group.',
      operationId: 'createGroupAiModelApiKey',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAiModelApiKeyParams,
    query: ApiModel.getGroupAiModelApiKeyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Return Single AI Model API Key for One Group',
      description: 'Retrieve a single AI model API key for the given group.',
      operationId: 'getGroupAiModelApiKey',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupAiModelApiKeyParams,
    query: ApiModel.deleteGroupAiModelApiKeyQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Delete Existing AI Model API Key',
      description: 'Delete an existing AI model API key in the given group.',
      operationId: 'deleteGroupAiModelApiKey',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/aiModelApiKeys/:apiKeyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupAiModelApiKeyParams,
    query: ApiModel.updateGroupAiModelApiKeyQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Update Existing AI Model API Key',
      description:
        'Update an existing AI model API key in the given group. Only the name can be updated; scope is immutable after creation.',
      operationId: 'updateGroupAiModelApiKey',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/aiModelApiRateLimits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAiModelApiRateLimitsParams,
    query: ApiModel.getGroupAiModelApiRateLimitsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model Rate Limits'],
      summary: 'Return AI Model Rate Limits for One Group',
      description: 'Retrieve AI model rate limits for the given group.',
      operationId: 'getGroupAiModelApiRateLimits',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/aiModelApiRateLimits:reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetGroupAiModelApiRateLimitsParams,
    query: ApiModel.resetGroupAiModelApiRateLimitsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model Rate Limits'],
      summary: 'Reset AI Model Rate Limits for Group',
      description: 'Reset the AI Model rate limits for the given group to default values.',
      operationId: 'resetGroupAiModelApiRateLimits',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/alertConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupAlertConfigsParams,
    query: ApiModel.listGroupAlertConfigsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Return All Alert Configurations in One Project',
      description:
        'Returns all alert configurations for one project. These alert configurations apply to any component in the project. Alert configurations define the triggers and notification methods for alerts. \n\nThis resource remains under revision and may change.',
      operationId: 'listGroupAlertConfigs',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/alertConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupAlertConfigParams,
    query: ApiModel.createGroupAlertConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Create One Alert Configuration in One Project',
      description:
        'Creates one alert configuration for the specified project. Alert configurations define the triggers and notification methods for alerts. \n\nThis resource remains under revision and may change.',
      operationId: 'createGroupAlertConfig',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAlertConfigParams,
    query: ApiModel.getGroupAlertConfigQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Return One Alert Configuration from One Project',
      description:
        'Returns the specified alert configuration from the specified project. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'getGroupAlertConfig',
    },
  })
  .put('/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupAlertConfigParams,
    query: ApiModel.updateGroupAlertConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Update One Alert Configuration in One Project',
      description:
        'Updates one alert configuration in the specified project. Alert configurations define the triggers and notification methods for alerts. \n\n**NOTE**: To enable or disable the alert configuration, see Toggle One State of One Alert Configuration in One Project.\n\nThis resource remains under revision and may change.',
      operationId: 'updateGroupAlertConfig',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupAlertConfigParams,
    query: ApiModel.deleteGroupAlertConfigQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Remove One Alert Configuration from One Project',
      description:
        'Removes one alert configuration from the specified project. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'deleteGroupAlertConfig',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleGroupAlertConfigParams,
    query: ApiModel.toggleGroupAlertConfigQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Toggle State of One Alert Configuration in One Project',
      description:
        'Enables or disables the specified alert configuration in the specified project. The resource enables the specified alert configuration if currently enabled. The resource disables the specified alert configuration if currently disabled.\n\n**NOTE**: This endpoint updates only the enabled/disabled state for the alert configuration. To update more than just this configuration, see Update One Alert Configuration.\n\nThis resource remains under revision and may change.',
      operationId: 'toggleGroupAlertConfig',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/alertConfigs/:alertConfigId/alerts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupAlertConfigAlertsParams,
      query: ApiModel.getGroupAlertConfigAlertsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Alerts'],
        summary: 'Return All Open Alerts for One Alert Configuration',
        description:
          'Returns all open alerts that the specified alert configuration triggers. These alert configurations apply to the specified project only. Alert configurations define the triggers and notification methods for alerts. Open alerts have been triggered but remain unacknowledged. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
        operationId: 'getGroupAlertConfigAlerts',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupAlertsParams,
    query: ApiModel.listGroupAlertsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Return All Alerts from One Project',
      description:
        'Returns all alerts. These alerts apply to all components in one project. You receive an alert when a monitored component meets or exceeds a value you set.\n\nThis resource remains under revision and may change.',
      operationId: 'listGroupAlerts',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAlertParams,
    query: ApiModel.getGroupAlertQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Return One Alert from One Project',
      description:
        'Returns one alert. This alert applies to any component in one project. You receive an alert when a monitored component meets or exceeds a value you set. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'getGroupAlert',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acknowledgeGroupAlertParams,
    query: ApiModel.acknowledgeGroupAlertQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alerts'],
      summary: 'Acknowledge One Alert from One Project',
      description:
        'Confirms receipt of one existing alert. This alert applies to any component in one project. Acknowledging an alert prevents successive notifications. You receive an alert when a monitored component meets or exceeds a value you set until you acknowledge the alert. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'acknowledgeGroupAlert',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/alerts/:alertId/alertConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAlertAlertConfigsParams,
    query: ApiModel.getGroupAlertAlertConfigsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Alert Configurations'],
      summary: 'Return All Alert Configurations Set for One Alert',
      description:
        'Returns all alert configurations set for the specified alert. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'getGroupAlertAlertConfigs',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/apiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupApiKeysParams,
    query: ApiModel.listGroupApiKeysQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Return All Organization API Keys Assigned to One Project',
      description:
        'Returns all organization API keys that you assigned to the specified project. Users with the Project Owner role in the project associated with the API key can use the organization API key to access the resources.',
      operationId: 'listGroupApiKeys',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/apiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupApiKeyParams,
    query: ApiModel.createGroupApiKeyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Create and Assign One Organization API Key to One Project',
      description:
        'Creates and assigns the specified organization API key to the specified project. Users with the Project Owner role in the project associated with the API key can use the organization API key to access the resources.',
      operationId: 'createGroupApiKey',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addGroupApiKeyParams,
    query: ApiModel.addGroupApiKeyQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Assign One Organization API Key to One Project',
      description:
        'Assigns the specified organization API key to the specified project. Users with the Project Owner role in the project associated with the API key can then use the organization API key to access the resources.',
      operationId: 'addGroupApiKey',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeGroupApiKeyParams,
    query: ApiModel.removeGroupApiKeyQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Unassign One Organization API Key from One Project',
      description: 'Removes one organization API key from the specified project.',
      operationId: 'removeGroupApiKey',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupApiKeyRolesParams,
    query: ApiModel.updateGroupApiKeyRolesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Update Organization API Key Roles for One Project',
      description:
        'Updates the roles of the organization API key that you specify for the project that you specify. You must specify at least one valid role for the project. The application removes any roles that you do not include in this request if they were previously set in the organization API key that you specify for the project.',
      operationId: 'updateGroupApiKeyRoles',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/auditLog', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAuditLogParams,
    query: ApiModel.getGroupAuditLogQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Auditing'],
      summary: 'Return Auditing Configuration for One Project',
      description:
        "Returns the auditing configuration for the specified project. The auditing configuration defines the events that MongoDB Cloud records in the audit log. This feature isn't available for `M0`, `M2`, `M5`, or serverless clusters.",
      operationId: 'getGroupAuditLog',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/auditLog', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupAuditLogParams,
    query: ApiModel.updateGroupAuditLogQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Auditing'],
      summary: 'Update Auditing Configuration for One Project',
      description:
        "Updates the auditing configuration for the specified project. The auditing configuration defines the events that MongoDB Cloud records in the audit log. This feature isn't available for `M0`, `M2`, `M5`, or serverless clusters.",
      operationId: 'updateGroupAuditLog',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/awsCustomDNS', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupAwsCustomDnsParams,
    query: ApiModel.getGroupAwsCustomDnsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AWS Clusters DNS'],
      summary: 'Return One Custom DNS Configuration for Atlas Clusters on AWS',
      description:
        'Returns the custom DNS configuration for AWS clusters in the specified project.',
      operationId: 'getGroupAwsCustomDns',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/awsCustomDNS', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleGroupAwsCustomDnsParams,
    query: ApiModel.toggleGroupAwsCustomDnsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AWS Clusters DNS'],
      summary: 'Update State of One Custom DNS Configuration for Atlas Clusters on AWS',
      description:
        'Enables or disables the custom DNS configuration for AWS clusters in the specified project. Enable custom DNS if you use AWS VPC peering and use your own DNS servers.',
      operationId: 'toggleGroupAwsCustomDns',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupBackupPrivateEndpointsParams,
      query: ApiModel.listGroupBackupPrivateEndpointsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary:
          'Return Object Storage Private Endpoints for Cloud Backups for One Cloud Provider in One Project',
        description:
          'Returns the private endpoints of the specified cloud provider for object storage backup operations.',
        operationId: 'listGroupBackupPrivateEndpoints',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupBackupPrivateEndpointParams,
      query: ApiModel.createGroupBackupPrivateEndpointQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary:
          'Create One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider in One Project',
        description:
          'Creates a private endpoint in the specified region for secure, private connectivity between Atlas and cloud provider object storage services for backup operations.',
        operationId: 'createGroupBackupPrivateEndpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupBackupPrivateEndpointParams,
      query: ApiModel.getGroupBackupPrivateEndpointQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary:
          'Return One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider in One Project',
        description:
          'Returns one private endpoint, identified by its ID, for object storage backup operations.',
        operationId: 'getGroupBackupPrivateEndpoint',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/:cloudProvider/privateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupBackupPrivateEndpointParams,
      query: ApiModel.deleteGroupBackupPrivateEndpointQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary:
          'Delete One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider from One Project',
        description:
          'Deletes one private endpoint, identified by its ID, for object storage backup operations.',
        operationId: 'deleteGroupBackupPrivateEndpoint',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/backup/exportBuckets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupBackupExportBucketsParams,
    query: ApiModel.listGroupBackupExportBucketsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Backups'],
      summary: 'Return All Snapshot Export Buckets',
      description: 'Returns all Export Buckets associated with the specified Project.',
      operationId: 'listGroupBackupExportBuckets',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/backup/exportBuckets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupBackupExportBucketParams,
    query: ApiModel.createGroupBackupExportBucketQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Backups'],
      summary: 'Create One Snapshot Export Bucket',
      description:
        'Creates a Snapshot Export Bucket for an AWS S3 Bucket, Azure Blob Storage Container, or Google Cloud Storage Bucket. Once created, an snapshots can be exported to the Export Bucket and its referenced AWS S3 Bucket, Azure Blob Storage Container, or Google Cloud Storage Bucket.',
      operationId: 'createGroupBackupExportBucket',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupBackupExportBucketParams,
      query: ApiModel.getGroupBackupExportBucketQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Snapshot Export Bucket',
        description: 'Returns one Export Bucket associated with the specified Project.',
        operationId: 'getGroupBackupExportBucket',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupBackupExportBucketParams,
      query: ApiModel.deleteGroupBackupExportBucketQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Delete One Snapshot Export Bucket',
        description:
          'Deletes an Export Bucket. Auto export must be disabled on all clusters in this Project exporting to this Export Bucket before revoking access.',
        operationId: 'deleteGroupBackupExportBucket',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/backup/exportBuckets/:exportBucketId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupBackupExportBucketParams,
      query: ApiModel.updateGroupBackupExportBucketQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Update One Export Bucket Private Networking Settings',
        description:
          'Updates the private networking settings for one snapshot export bucket in the specified project.',
        operationId: 'updateGroupBackupExportBucket',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/backupCompliancePolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupBackupCompliancePolicyParams,
    query: ApiModel.getGroupBackupCompliancePolicyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Backups'],
      summary: 'Return Backup Compliance Policy Settings',
      description: 'Returns the Backup Compliance Policy settings with the specified project.',
      operationId: 'getGroupBackupCompliancePolicy',
    },
  })
  .put('/api/atlas/v2/groups/:groupId/backupCompliancePolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupBackupCompliancePolicyParams,
    query: ApiModel.updateGroupBackupCompliancePolicyQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Backups'],
      summary: 'Update Backup Compliance Policy Settings',
      description: 'Updates the Backup Compliance Policy settings for the specified project.',
      operationId: 'updateGroupBackupCompliancePolicy',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/backupCompliancePolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableGroupBackupCompliancePolicyParams,
    query: ApiModel.disableGroupBackupCompliancePolicyQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Backups'],
      summary: 'Disable Backup Compliance Policy Settings',
      description:
        'Disables the Backup Compliance Policy settings with the specified project. As a prerequisite, a support ticket needs to be file first, instructions in https://www.mongodb.com/docs/atlas/backup/cloud-backup/backup-compliance-policy/.',
      operationId: 'disableGroupBackupCompliancePolicy',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/cloudProviderAccess', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupCloudProviderAccessParams,
    query: ApiModel.listGroupCloudProviderAccessQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Provider Access'],
      summary: 'Return All Cloud Provider Access Roles',
      description: 'Returns all cloud provider access roles with access to the specified project.',
      operationId: 'listGroupCloudProviderAccess',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/cloudProviderAccess', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupCloudProviderAccessParams,
    query: ApiModel.createGroupCloudProviderAccessQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Provider Access'],
      summary: 'Create One Cloud Provider Access Role',
      description:
        'Creates one access role for the specified cloud provider. Some MongoDB Cloud features use these cloud provider access roles for authentication. For the GCP provider, if the project folder is not yet provisioned, Atlas will now create the role asynchronously. An intermediate role with status `IN_PROGRESS` will be returned, and the final service account will be provisioned. Once the GCP project is set up, subsequent requests will create the service account synchronously.',
      operationId: 'createGroupCloudProviderAccess',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:cloudProvider/:roleId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deauthorizeGroupCloudProviderAccessRoleParams,
      query: ApiModel.deauthorizeGroupCloudProviderAccessRoleQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Provider Access'],
        summary: 'Deauthorize One Cloud Provider Access Role',
        description: 'Revokes access to the specified project for the specified access role.',
        operationId: 'deauthorizeGroupCloudProviderAccessRole',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:cloudProvider',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupCloudProviderAccessParams,
      query: ApiModel.getGroupCloudProviderAccessQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Provider Access'],
        summary: 'Return One Cloud Provider Access Role',
        description:
          'Returns the access role with the specified id and with access to the specified project.',
        operationId: 'getGroupCloudProviderAccess',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/cloudProviderAccess/:cloudProvider',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.authorizeGroupCloudProviderAccessRoleParams,
      query: ApiModel.authorizeGroupCloudProviderAccessRoleQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Provider Access'],
        summary: 'Authorize One Cloud Provider Access Role',
        description:
          'Grants access to the specified project for the specified access role. This API endpoint is one step in a procedure to create unified access for MongoDB Cloud services. This is not required for GCP service account access.',
        operationId: 'authorizeGroupCloudProviderAccessRole',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusterConfigurations:validate',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.validateGroupClusterConfigurationsParams,
      query: ApiModel.validateGroupClusterConfigurationsQuery,
      headers: ApiModel.validateGroupClusterConfigurationsHeaders,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Validate One Cluster Configuration',
        description:
          'Checks if the given cluster configuration is valid and ready to be used to create or edit a cluster.',
        operationId: 'validateGroupClusterConfigurations',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/clusters', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupClustersParams,
    query: ApiModel.listGroupClustersQuery,
    headers: ApiModel.listGroupClustersHeaders,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return All Clusters in One Project',
      description:
        'Returns the details for all clusters in the specific project to which you have access. Clusters contain a group of hosts that maintain the same data set. The response includes clusters with asymmetrically-sized shards. This feature is not  available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the List Flex Clusters endpoint for Flex clusters instead.',
      operationId: 'listGroupClusters',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/clusters', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupClusterParams,
    query: ApiModel.createGroupClusterQuery,
    headers: ApiModel.createGroupClusterHeaders,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Create One Cluster in One Project',
      description:
        'Creates one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. This resource can create clusters with asymmetrically-sized shards. Each project supports up to 25 database deployments. This feature is not available for serverless clusters.\n\nPlease note that using an `instanceSize` of M2 or M5 will create a Flex cluster instead. Support for the `instanceSize` of M2 or M5 will be discontinued in January 2026. We recommend using the Create Flex Cluster API for such configurations moving forward.',
      operationId: 'createGroupCluster',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/clusters/:clusterName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupClusterParams,
    query: ApiModel.getGroupClusterQuery,
    headers: ApiModel.getGroupClusterHeaders,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return One Cluster from One Project',
      description:
        'Returns the details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. The response includes clusters with asymmetrically-sized shards. This feature is not available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the Get Flex Cluster endpoint for Flex clusters instead.',
      operationId: 'getGroupCluster',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/clusters/:clusterName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupClusterParams,
    query: ApiModel.deleteGroupClusterQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Remove One Cluster from One Project',
      description:
        'Removes one cluster from the specified project. The cluster must have termination protection disabled in order to be deleted. This feature is not available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the Delete Flex Cluster endpoint for Flex clusters instead.',
      operationId: 'deleteGroupCluster',
    },
  })
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterParams,
      query: ApiModel.updateGroupClusterQuery,
      headers: ApiModel.updateGroupClusterHeaders,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update One Cluster in One Project',
        description:
          "Updates the details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. This resource can update clusters with asymmetrically-sized shards. To update a cluster's termination protection, the requesting Service Account or API Key must have the Project Owner role. For all other updates, the requesting Service Account or API Key must have the Project Cluster Manager role, the Project Cluster Resilience Tester role, or the Project Replica Set Manager role. You can't modify a paused cluster (`paused : true`). You must call this endpoint to set `paused : false`. After this endpoint responds with `paused : false`, you can call it again with the changes you want to make to the cluster. This feature is not available for serverless clusters.",
        operationId: 'updateGroupCluster',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/:databaseName/:collectionName/collStats/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterCollStatMeasurementsParams,
      query: ApiModel.listGroupClusterCollStatMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Return Cluster-Level Query Latency',
        description:
          'Get a list of the Coll Stats Latency cluster-level measurements for the given namespace.',
        operationId: 'listGroupClusterCollStatMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/:clusterView/collStats/namespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterCollStatNamespacesParams,
      query: ApiModel.getGroupClusterCollStatNamespacesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Return Ranked Namespaces from One Cluster',
        description:
          'Return the subset of namespaces from the given cluster sorted by highest total execution time (descending) within the given time window.',
        operationId: 'getGroupClusterCollStatNamespaces',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterAdaptiveSettingsParams,
      query: ApiModel.getGroupClusterAdaptiveSettingsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return Adaptive Settings for One Cluster',
        description:
          'Returns the Adaptive Settings for the specified cluster, including client-provided overrides and the effective settings derived from those overrides and Atlas-managed defaults. To use this resource, the requesting Service Account or API Key must have the Project Read Only role.',
        operationId: 'getGroupClusterAdaptiveSettings',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/adaptiveSettings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterAdaptiveSettingsParams,
      query: ApiModel.updateGroupClusterAdaptiveSettingsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update Adaptive Settings for One Cluster',
        description:
          'Updates the client-provided Adaptive Settings overrides for the specified cluster and returns the resulting Adaptive Settings, including the effective settings derived from those overrides and Atlas-managed defaults. To use this resource, the requesting Service Account or API Key must have the Project Owner role.',
        operationId: 'updateGroupClusterAdaptiveSettings',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterAutoEmbeddingInferenceParams,
      query: ApiModel.getGroupClusterAutoEmbeddingInferenceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return the Auto-Embedding Inference Scope for One Cluster',
        description:
          'Returns the configured and effective inference scope for Auto-Embedding indexes on the specified cluster.',
        operationId: 'getGroupClusterAutoEmbeddingInference',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterAutoEmbeddingInferenceParams,
      query: ApiModel.updateGroupClusterAutoEmbeddingInferenceQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update the Auto-Embedding Inference Scope for One Cluster',
        description:
          'Updates the explicit inference scope for Auto-Embedding indexes on the specified cluster.',
        operationId: 'updateGroupClusterAutoEmbeddingInference',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterAutoEmbeddingInferenceOperationsParams,
      query: ApiModel.listGroupClusterAutoEmbeddingInferenceOperationsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return Auto-Embedding Inference Scope Operations for One Cluster',
        description: 'Returns tracked Auto-Embedding inference scope operations for one cluster.',
        operationId: 'listGroupClusterAutoEmbeddingInferenceOperations',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference/operations/:operationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterAutoEmbeddingInferenceOperationParams,
      query: ApiModel.getGroupClusterAutoEmbeddingInferenceOperationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return One Auto-Embedding Inference Scope Operation',
        description: 'Returns one tracked Auto-Embedding inference scope operation.',
        operationId: 'getGroupClusterAutoEmbeddingInferenceOperation',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoEmbeddingInference:reset',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.resetGroupClusterAutoEmbeddingInferenceParams,
      query: ApiModel.resetGroupClusterAutoEmbeddingInferenceQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Reset the Auto-Embedding Inference Scope for One Cluster',
        description:
          'Resets the explicit inference scope so that Atlas manages the Auto-Embedding scope.',
        operationId: 'resetGroupClusterAutoEmbeddingInference',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/autoScalingConfiguration',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.autoGroupClusterScalingConfigurationParams,
      query: ApiModel.autoGroupClusterScalingConfigurationQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return Auto Scaling Configuration for One Sharded Cluster',
        description:
          'Returns the internal configuration of AutoScaling for sharded clusters. This endpoint can be used for diagnostic purposes to ensure that sharded clusters updated from older APIs have gained support for AutoScaling each shard independently.',
        operationId: 'autoGroupClusterScalingConfiguration',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupExportsParams,
      query: ApiModel.listGroupClusterBackupExportsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Snapshot Export Jobs',
        description:
          'Returns all Cloud Backup Snapshot Export Jobs associated with the specified Atlas cluster.',
        operationId: 'listGroupClusterBackupExports',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterBackupExportParams,
      query: ApiModel.createGroupClusterBackupExportQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Create One Snapshot Export Job',
        description:
          'Exports one backup Snapshot for dedicated Atlas cluster using Cloud Backups to an Export Bucket.',
        operationId: 'createGroupClusterBackupExport',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/exports/:exportId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupExportParams,
      query: ApiModel.getGroupClusterBackupExportQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Snapshot Export Job',
        description:
          'Returns one Cloud Backup Snapshot Export Job associated with the specified Atlas cluster.',
        operationId: 'getGroupClusterBackupExport',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupRestoreJobsParams,
      query: ApiModel.listGroupClusterBackupRestoreJobsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Restore Jobs for One Cluster',
        description:
          'Returns all cloud backup restore jobs for one cluster from the specified project.',
        operationId: 'listGroupClusterBackupRestoreJobs',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterBackupRestoreJobParams,
      query: ApiModel.createGroupClusterBackupRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Create One Restore Job of One Cluster',
        description:
          'Restores one snapshot of one cluster from the specified project. Atlas takes on-demand snapshots immediately and scheduled snapshots at regular intervals. If an on-demand snapshot with a status of `queued` or `inProgress` exists, before taking another snapshot, wait until Atlas completes processing the previously taken on-demand snapshot.',
        operationId: 'createGroupClusterBackupRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupRestoreJobParams,
      query: ApiModel.getGroupClusterBackupRestoreJobQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Restore Job for One Cluster',
        description:
          'Returns one cloud backup restore job for one cluster from the specified project.',
        operationId: 'getGroupClusterBackupRestoreJob',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/restoreJobs/:restoreJobId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.cancelGroupClusterBackupRestoreJobParams,
      query: ApiModel.cancelGroupClusterBackupRestoreJobQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        405: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Cancel One Restore Job for One Cluster',
        description:
          'Cancels one cloud backup restore job of one cluster from the specified project.',
        operationId: 'cancelGroupClusterBackupRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupScheduleParams,
      query: ApiModel.getGroupClusterBackupScheduleQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Cloud Backup Schedule',
        description:
          'Returns the cloud backup schedule for the specified cluster within the specified project. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
        operationId: 'getGroupClusterBackupSchedule',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterBackupScheduleParams,
      query: ApiModel.deleteGroupClusterBackupScheduleQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Remove All Cloud Backup Schedules',
        description:
          'Removes all cloud backup schedules for the specified cluster. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
        operationId: 'deleteGroupClusterBackupSchedule',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/schedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterBackupScheduleParams,
      query: ApiModel.updateGroupClusterBackupScheduleQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Update Cloud Backup Schedule for One Cluster',
        description:
          'Updates the cloud backup schedule for one cluster within the specified project. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
        operationId: 'updateGroupClusterBackupSchedule',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupSnapshotsParams,
      query: ApiModel.listGroupClusterBackupSnapshotsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Replica Set Cloud Backups',
        description: 'Returns all snapshots of one cluster from the specified project.',
        operationId: 'listGroupClusterBackupSnapshots',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.takeGroupClusterBackupSnapshotsParams,
      query: ApiModel.takeGroupClusterBackupSnapshotsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Take One On-Demand Snapshot',
        description:
          'Takes one on-demand snapshot for the specified cluster. Atlas takes on-demand snapshots immediately and scheduled snapshots at regular intervals. If an on-demand snapshot with a status of `queued` or `inProgress` exists, before taking another snapshot, wait until Atlas completes processing the previously taken on-demand snapshot.',
        operationId: 'takeGroupClusterBackupSnapshots',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupSnapshotParams,
      query: ApiModel.getGroupClusterBackupSnapshotQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Replica Set Cloud Backup',
        description: 'Returns one snapshot from the specified cluster.',
        operationId: 'getGroupClusterBackupSnapshot',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterBackupSnapshotParams,
      query: ApiModel.deleteGroupClusterBackupSnapshotQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Remove One Replica Set Cloud Backup',
        description: 'Removes the specified snapshot.',
        operationId: 'deleteGroupClusterBackupSnapshot',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterBackupSnapshotParams,
      query: ApiModel.updateGroupClusterBackupSnapshotQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Update Expiration Date for One Cloud Backup',
        description:
          'Changes the expiration date for one cloud backup snapshot for one cluster in the specified project, the requesting Service Account or API Key must have the Project Backup Manager role.',
        operationId: 'updateGroupClusterBackupSnapshot',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupSnapshotDatabasesParams,
      query: ApiModel.listGroupClusterBackupSnapshotDatabasesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return Databases in One Snapshot',
        description:
          'Returns the list of databases that exist in the specified snapshot. Use this to discover namespaces before creating a collection restore job.',
        operationId: 'listGroupClusterBackupSnapshotDatabases',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupSnapshotDatabaseParams,
      query: ApiModel.getGroupClusterBackupSnapshotDatabaseQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Database in One Snapshot',
        description:
          'Returns one database that exists in the specified snapshot. Use this to confirm a known database exists before referencing it in a collection restore job.',
        operationId: 'getGroupClusterBackupSnapshotDatabase',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupSnapshotDatabaseCollectionsParams,
      query: ApiModel.listGroupClusterBackupSnapshotDatabaseCollectionsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return Collections in One Database in One Snapshot',
        description:
          'Returns the list of collections in the specified database that exist in the snapshot. Use this to discover namespaces before creating a collection restore job.',
        operationId: 'listGroupClusterBackupSnapshotDatabaseCollections',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/:snapshotId/databases/:databaseName/collections/:collectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupSnapshotDatabaseCollectionParams,
      query: ApiModel.getGroupClusterBackupSnapshotDatabaseCollectionQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Collection in One Database in One Snapshot',
        description:
          'Returns one collection that exists in the specified database in the snapshot. Use this to confirm a known collection exists before referencing it in a collection restore job.',
        operationId: 'getGroupClusterBackupSnapshotDatabaseCollection',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupSnapshotShardedClusterParams,
      query: ApiModel.getGroupClusterBackupSnapshotShardedClusterQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Sharded Cluster Cloud Backup',
        description: 'Returns one snapshot of one sharded cluster from the specified project.',
        operationId: 'getGroupClusterBackupSnapshotShardedCluster',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedCluster/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterBackupSnapshotShardedClusterParams,
      query: ApiModel.deleteGroupClusterBackupSnapshotShardedClusterQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Remove One Sharded Cluster Cloud Backup',
        description: 'Removes one snapshot of one sharded cluster from the specified project.',
        operationId: 'deleteGroupClusterBackupSnapshotShardedCluster',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backup/snapshots/shardedClusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupSnapshotShardedClustersParams,
      query: ApiModel.listGroupClusterBackupSnapshotShardedClustersQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Sharded Cluster Cloud Backups',
        description: 'Returns all snapshots of one sharded cluster from the specified project.',
        operationId: 'listGroupClusterBackupSnapshotShardedClusters',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterBackupCheckpointsParams,
      query: ApiModel.listGroupClusterBackupCheckpointsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return All Legacy Backup Checkpoints',
        description:
          'Returns all legacy backup checkpoints for one cluster in the specified project.',
        operationId: 'listGroupClusterBackupCheckpoints',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/backupCheckpoints/:checkpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterBackupCheckpointParams,
      query: ApiModel.getGroupClusterBackupCheckpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return One Legacy Backup Checkpoint',
        description:
          'Returns one legacy backup checkpoint for one cluster in the specified project.',
        operationId: 'getGroupClusterBackupCheckpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterCollStatPinnedNamespacesParams,
      query: ApiModel.listGroupClusterCollStatPinnedNamespacesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Return Pinned Namespaces',
        description:
          "Returns a list of given cluster's pinned namespaces, a set of namespaces manually selected by users to collect query latency metrics on.",
        operationId: 'listGroupClusterCollStatPinnedNamespaces',
      },
    },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.pinGroupClusterCollStatPinnedNamespacesParams,
      query: ApiModel.pinGroupClusterCollStatPinnedNamespacesQuery,
      response: {
        200: t.Void(),
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Pin Namespaces',
        description:
          'Pin provided list of namespaces for collection-level latency metrics collection for the given Group and Cluster. This initializes a pinned namespaces list or replaces any existing pinned namespaces list for the Group and Cluster.',
        operationId: 'pinGroupClusterCollStatPinnedNamespaces',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/pinned',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterCollStatPinnedNamespacesParams,
      query: ApiModel.updateGroupClusterCollStatPinnedNamespacesQuery,
      response: {
        200: t.Void(),
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Add Pinned Namespaces',
        description:
          'Add provided list of namespaces to existing pinned namespaces list for collection-level latency metrics collection for the given Group and Cluster.',
        operationId: 'updateGroupClusterCollStatPinnedNamespaces',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collStats/unpin',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.unpinGroupClusterCollStatUnpinNamespacesParams,
      query: ApiModel.unpinGroupClusterCollStatUnpinNamespacesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Unpin Namespaces',
        description:
          'Unpin provided list of namespaces for collection-level latency metrics collection for the given Group and Cluster.',
        operationId: 'unpinGroupClusterCollStatUnpinNamespaces',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterCollectionRestoreJobsParams,
      query: ApiModel.listGroupClusterCollectionRestoreJobsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Collection Restore Jobs for One Cluster',
        description:
          'Returns all collection restore jobs for one cluster from the specified project.',
        operationId: 'listGroupClusterCollectionRestoreJobs',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterCollectionRestoreJobParams,
      query: ApiModel.createGroupClusterCollectionRestoreJobQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Create One Collection Restore Job',
        description:
          'Creates one collection-level restore job for one cluster from the specified project. Collection-level restores allow restoring specific databases or collections from a snapshot or point-in-time.',
        operationId: 'createGroupClusterCollectionRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterCollectionRestoreJobParams,
      query: ApiModel.getGroupClusterCollectionRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Collection Restore Job for One Cluster',
        description:
          'Returns one collection restore job for one cluster from the specified project.',
        operationId: 'getGroupClusterCollectionRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterCollectionRestoreJobCollectionsParams,
      query: ApiModel.listGroupClusterCollectionRestoreJobCollectionsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return All Collection States for One Collection Restore Job',
        description:
          'Returns all collection-level restore states for one collection restore job from the specified project. Note: If the restore job is in the INITIALIZING state, this endpoint returns an empty list because collection-level states have not yet been created.',
        operationId: 'listGroupClusterCollectionRestoreJobCollections',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/collectionRestoreJobs/:jobId/collections/:sourceNamespace',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterCollectionRestoreJobCollectionParams,
      query: ApiModel.getGroupClusterCollectionRestoreJobCollectionQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Backups'],
        summary: 'Return One Collection State for One Collection Restore Job',
        description:
          'Returns one collection-level restore state for one collection restore job from the specified project.',
        operationId: 'getGroupClusterCollectionRestoreJobCollection',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterFtsIndexParams,
      query: ApiModel.createGroupClusterFtsIndexQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Create One Atlas Search Index',
        description:
          'Creates one Atlas Search index on the specified collection. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index. Only clusters running MongoDB v4.2 or later can use Atlas Search.',
        operationId: 'createGroupClusterFtsIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName/:collectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterFtsIndexParams,
      query: ApiModel.listGroupClusterFtsIndexQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return All Atlas Search Indexes for One Collection',
        description:
          'Returns all Atlas Search indexes on the specified collection. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
        operationId: 'listGroupClusterFtsIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterFtsIndexParams,
      query: ApiModel.getGroupClusterFtsIndexQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return One Atlas Search Index',
        description:
          'Returns one Atlas Search index in the specified project. You identify this index using its unique ID. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
        operationId: 'getGroupClusterFtsIndex',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterFtsIndexParams,
      query: ApiModel.deleteGroupClusterFtsIndexQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Remove One Atlas Search Index',
        description: 'Removes one Atlas Search index that you identified with its unique ID.',
        operationId: 'deleteGroupClusterFtsIndex',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/fts/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterFtsIndexParams,
      query: ApiModel.updateGroupClusterFtsIndexQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Update One Atlas Search Index',
        description:
          'Updates one Atlas Search index that you identified with its unique ID. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
        operationId: 'updateGroupClusterFtsIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterGlobalWritesParams,
      query: ApiModel.getGroupClusterGlobalWritesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Global Clusters'],
        summary: 'Return One Managed Namespace in One Global Cluster',
        description:
          'Returns one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name.',
        operationId: 'getGroupClusterGlobalWrites',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterGlobalWriteCustomZoneMappingParams,
      query: ApiModel.createGroupClusterGlobalWriteCustomZoneMappingQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Global Clusters'],
        summary: 'Add One Custom Zone Mapping to One Global Cluster',
        description:
          'Creates one custom zone mapping for the specified global cluster. A custom zone mapping matches one ISO 3166-2 location code to a zone in your global cluster. By default, MongoDB Cloud maps each location code to the closest geographical zone.',
        operationId: 'createGroupClusterGlobalWriteCustomZoneMapping',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/customZoneMapping',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterGlobalWriteCustomZoneMappingParams,
      query: ApiModel.deleteGroupClusterGlobalWriteCustomZoneMappingQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Global Clusters'],
        summary: 'Remove All Custom Zone Mappings from One Global Cluster',
        description:
          'Removes all custom zone mappings for the specified global cluster. A custom zone mapping matches one ISO 3166-2 location code to a zone in your global cluster. Removing the custom zone mappings restores the default mapping. By default, MongoDB Cloud maps each location code to the closest geographical zone.',
        operationId: 'deleteGroupClusterGlobalWriteCustomZoneMapping',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterGlobalWriteManagedNamespaceParams,
      query: ApiModel.createGroupClusterGlobalWriteManagedNamespaceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        405: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Global Clusters'],
        summary: 'Create One Managed Namespace in One Global Cluster',
        description:
          'Creates one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name.',
        operationId: 'createGroupClusterGlobalWriteManagedNamespace',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/globalWrites/managedNamespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterGlobalWriteManagedNamespacesParams,
      query: ApiModel.deleteGroupClusterGlobalWriteManagedNamespacesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Global Clusters'],
        summary: 'Remove One Managed Namespace from One Global Cluster',
        description:
          'Removes one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name. Deleting a managed namespace does not remove the associated collection or data.',
        operationId: 'deleteGroupClusterGlobalWriteManagedNamespaces',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/clusters/:clusterName/index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupClusterIndexRollingIndexParams,
    query: ApiModel.createGroupClusterIndexRollingIndexQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Rolling Index'],
      summary: 'Create One Rolling Index',
      description:
        'Creates an index on the cluster identified by its name in a rolling manner. Creating the index in this way allows index builds on one replica set member as a standalone at a time, starting with the secondary members. Creating indexes in this way requires at least one replica set election.',
      operationId: 'createGroupClusterIndexRollingIndex',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterOnlineArchivesParams,
      query: ApiModel.listGroupClusterOnlineArchivesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Return All Online Archives for One Cluster',
        description:
          'Returns details of all online archives. This archive stores data from one cluster within one project.',
        operationId: 'listGroupClusterOnlineArchives',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterOnlineArchiveParams,
      query: ApiModel.createGroupClusterOnlineArchiveQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Create One Online Archive',
        description:
          'Creates one online archive. This archive stores data from one cluster within one project.',
        operationId: 'createGroupClusterOnlineArchive',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterOnlineArchiveParams,
      query: ApiModel.getGroupClusterOnlineArchiveQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Return One Online Archive',
        description:
          'Returns one online archive for one cluster. This archive stores data from one cluster within one project.',
        operationId: 'getGroupClusterOnlineArchive',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterOnlineArchiveParams,
      query: ApiModel.deleteGroupClusterOnlineArchiveQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Remove One Online Archive',
        description:
          'Removes one online archive. This archive stores data from one cluster within one project.',
        operationId: 'deleteGroupClusterOnlineArchive',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/:archiveId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterOnlineArchiveParams,
      query: ApiModel.updateGroupClusterOnlineArchiveQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Update One Online Archive',
        description:
          'Updates, pauses, or resumes one online archive. This archive stores data from one cluster within one project.',
        operationId: 'updateGroupClusterOnlineArchive',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/onlineArchives/queryLogs.gz',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadGroupClusterOnlineArchiveQueryLogsParams,
      query: ApiModel.downloadGroupClusterOnlineArchiveQueryLogsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Online Archive'],
        summary: 'Download Online Archive Query Logs',
        description:
          'Downloads query logs for the specified online archive. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
        operationId: 'downloadGroupClusterOnlineArchiveQueryLogs',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterOutageSimulationParams,
      query: ApiModel.getGroupClusterOutageSimulationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cluster Outage Simulation'],
        summary: 'Return One Outage Simulation',
        description: 'Returns one outage simulation for one cluster.',
        operationId: 'getGroupClusterOutageSimulation',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.startGroupClusterOutageSimulationParams,
      query: ApiModel.startGroupClusterOutageSimulationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cluster Outage Simulation'],
        summary: 'Start One Outage Simulation',
        description: 'Starts a cluster outage simulation.',
        operationId: 'startGroupClusterOutageSimulation',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/outageSimulation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.endGroupClusterOutageSimulationParams,
      query: ApiModel.endGroupClusterOutageSimulationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cluster Outage Simulation'],
        summary: 'End One Outage Simulation',
        description: 'Ends a cluster outage simulation.',
        operationId: 'endGroupClusterOutageSimulation',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterOverloadSimulationsParams,
      query: ApiModel.listGroupClusterOverloadSimulationsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Overload Protection Simulation'],
        summary: 'Return All Overload Protection Simulations',
        description: 'Returns all overload protection simulations for one cluster.',
        operationId: 'listGroupClusterOverloadSimulations',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterOverloadSimulationParams,
      query: ApiModel.createGroupClusterOverloadSimulationQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Overload Protection Simulation'],
        summary: 'Create One Overload Protection Simulation',
        description:
          'Starts an overload protection simulation for one cluster. Returns a 409 if a simulation is already in progress or completed; DELETE the existing simulation before starting a new one.',
        operationId: 'createGroupClusterOverloadSimulation',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterOverloadSimulationParams,
      query: ApiModel.getGroupClusterOverloadSimulationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Overload Protection Simulation'],
        summary: 'Return One Overload Protection Simulation',
        description: 'Returns the overload protection simulation for one cluster.',
        operationId: 'getGroupClusterOverloadSimulation',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/overloadSimulations/:simulationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterOverloadSimulationParams,
      query: ApiModel.deleteGroupClusterOverloadSimulationQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Overload Protection Simulation'],
        summary: 'Delete One Overload Protection Simulation',
        description: 'Deletes the overload protection simulation for one cluster.',
        operationId: 'deleteGroupClusterOverloadSimulation',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/dropIndexSuggestions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterPerformanceAdvisorDropIndexSuggestionsParams,
      query: ApiModel.listGroupClusterPerformanceAdvisorDropIndexSuggestionsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return All Suggested Indexes to Drop',
        description:
          'Returns the indexes that the Performance Advisor suggests to drop. The Performance Advisor suggests dropping unused, redundant, and hidden indexes to improve write performance and increase storage space.',
        operationId: 'listGroupClusterPerformanceAdvisorDropIndexSuggestions',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/schemaAdvice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterPerformanceAdvisorSchemaAdviceParams,
      query: ApiModel.listGroupClusterPerformanceAdvisorSchemaAdviceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return Schema Advice',
        description:
          'Returns the schema suggestions that the Performance Advisor detects. The Performance Advisor provides holistic schema recommendations for your cluster by sampling documents in your most active collections and collections with slow-running queries.',
        operationId: 'listGroupClusterPerformanceAdvisorSchemaAdvice',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/performanceAdvisor/suggestedIndexes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterPerformanceAdvisorSuggestedIndexesParams,
      query: ApiModel.listGroupClusterPerformanceAdvisorSuggestedIndexesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return All Suggested Indexes',
        description:
          'Returns the indexes that the Performance Advisor suggests. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance.',
        operationId: 'listGroupClusterPerformanceAdvisorSuggestedIndexes',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterPrivateEndpointConnectionStringsParams,
      query: ApiModel.listGroupClusterPrivateEndpointConnectionStringsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return All Private Endpoint Connection Strings for One Cluster',
        description: 'Returns all private endpoint connection strings for the specified cluster.',
        operationId: 'listGroupClusterPrivateEndpointConnectionStrings',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterPrivateEndpointConnectionStringParams,
      query: ApiModel.createGroupClusterPrivateEndpointConnectionStringQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Create One Private Endpoint Connection String for One Cluster',
        description:
          'Creates one private endpoint connection string for the specified cluster. The new record is returned with `status = PENDING`; MongoDB Cloud publishes the DNS records asynchronously, so poll the record until it reports `AVAILABLE` before connecting with it.',
        operationId: 'createGroupClusterPrivateEndpointConnectionString',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterPrivateEndpointConnectionStringParams,
      query: ApiModel.getGroupClusterPrivateEndpointConnectionStringQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return One Private Endpoint Connection String for One Cluster',
        description:
          'Returns one private endpoint connection string from the specified cluster. This endpoint treats `deleteRequested = true` records as not found.',
        operationId: 'getGroupClusterPrivateEndpointConnectionString',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterPrivateEndpointConnectionStringParams,
      query: ApiModel.deleteGroupClusterPrivateEndpointConnectionStringQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Delete One Private Endpoint Connection String from One Cluster',
        description: 'Deletes one private endpoint connection string from the specified cluster.',
        operationId: 'deleteGroupClusterPrivateEndpointConnectionString',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/privateEndpointConnectionStrings/:connectionStringId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterPrivateEndpointConnectionStringParams,
      query: ApiModel.updateGroupClusterPrivateEndpointConnectionStringQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        405: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update One Private Endpoint Connection String for One Cluster',
        description:
          'Updates one private endpoint connection string. Accepted while the record reports `PENDING`, `AVAILABLE`, or `FAILED`, and returns it with `status = PENDING` while MongoDB Cloud publishes the new DNS records. Only `name` and `privateEndpointIds` can change, and each one you omit keeps its current value. An imported record cannot be updated, and a request that carries a connection method property, a published field, or a lifecycle field is rejected.',
        operationId: 'updateGroupClusterPrivateEndpointConnectionString',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterProcessArgsParams,
      query: ApiModel.getGroupClusterProcessArgsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return Advanced Configuration Options for One Cluster',
        description:
          "Returns the advanced configuration details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. Advanced configuration details include the read/write concern, index and oplog limits, and other database settings. This feature isn't available for `M0` free clusters, `M2` and `M5` shared-tier clusters, flex clusters, or serverless clusters.",
        operationId: 'getGroupClusterProcessArgs',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/processArgs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterProcessArgsParams,
      query: ApiModel.updateGroupClusterProcessArgsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update Advanced Configuration Options for One Cluster',
        description:
          "Updates the advanced configuration details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. Advanced configuration details include the read/write concern, index and oplog limits, and other database settings. This feature isn't available for `M0` free clusters, `M2` and `M5` shared-tier clusters, flex clusters, or serverless clusters.",
        operationId: 'updateGroupClusterProcessArgs',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterQuerySamplingParams,
      query: ApiModel.createGroupClusterQuerySamplingQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Sampling'],
        summary: 'Create Query Sampling for One Namespace',
        description:
          'Starts query sampling on one namespace of the specified cluster. Sampled queries feed the shard key analysis for the namespace. The response reports the observed sampling state, in which `active` may still be false: the cluster applies the sampling configuration asynchronously.',
        operationId: 'createGroupClusterQuerySampling',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterQuerySamplingParams,
      query: ApiModel.getGroupClusterQuerySamplingQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Sampling'],
        summary: 'Return Query Sampling State for One Namespace',
        description:
          'Returns the query sampling state of one namespace of the specified cluster, including counters for the operations sampled so far. Returns 404 if query sampling is not configured on the namespace. `active` becomes true asynchronously after query sampling starts.',
        operationId: 'getGroupClusterQuerySampling',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/querySampling/:namespace',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterQuerySamplingParams,
      query: ApiModel.deleteGroupClusterQuerySamplingQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Sampling'],
        summary: 'Remove Query Sampling from One Namespace',
        description: 'Stops query sampling on one namespace of the specified cluster.',
        operationId: 'deleteGroupClusterQuerySampling',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/:queryShapeHash/details',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterQueryShapeInsightDetailsParams,
      query: ApiModel.getGroupClusterQueryShapeInsightDetailsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Shape Insights'],
        summary: 'Return Query Shape Details',
        description: 'Returns the metadata and statistics summary for a given query shape hash.',
        operationId: 'getGroupClusterQueryShapeInsightDetails',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapeInsights/summaries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterQueryShapeInsightSummariesParams,
      query: ApiModel.listGroupClusterQueryShapeInsightSummariesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Shape Insights'],
        summary: 'Return Query Statistic Summaries',
        description:
          'Returns a list of query shape statistics summaries for a given cluster. Query shape statistics provide performance insights about MongoDB queries, helping users identify problematic query patterns and potential optimizations.',
        operationId: 'listGroupClusterQueryShapeInsightSummaries',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterQueryShapesParams,
      query: ApiModel.listGroupClusterQueryShapesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Shape Insights'],
        summary: 'Return All Query Shapes',
        description:
          'Returns a list of query shapes for one cluster. Query shapes may be filtered by their status; at present, this endpoint supports only the REJECTED status.',
        operationId: 'listGroupClusterQueryShapes',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterQueryShapeParams,
      query: ApiModel.getGroupClusterQueryShapeQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Shape Insights'],
        summary: 'Return One Query Shape',
        description:
          'Returns the details for a single query shape. This endpoint only returns query shapes with REJECTED status. If the specified query shape hash does not correspond to a rejected query shape, a 404 Not Found error is returned.',
        operationId: 'getGroupClusterQueryShape',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/queryShapes/:queryShapeHash',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterQueryShapeParams,
      query: ApiModel.updateGroupClusterQueryShapeQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Query Shape Insights'],
        summary: 'Update Query Shape Rejection Status',
        description:
          'Updates the rejection status of a query shape. Use this endpoint to reject a query shape (preventing it from executing on the cluster) or to unreject a previously rejected query shape (allowing it to execute again). This operation is idempotent: rejecting an already rejected query shape or unrejecting an already unrejected query shape will return 200 OK.',
        operationId: 'updateGroupClusterQueryShape',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restartPrimaries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.restartGroupClusterPrimariesParams,
      query: ApiModel.restartGroupClusterPrimariesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Test Failover for One Cluster',
        description:
          "Starts a failover test for the specified cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. A failover test checks how MongoDB Cloud handles the failure of the cluster's primary node. During the test, MongoDB Cloud shuts down the primary node and elects a new primary.",
        operationId: 'restartGroupClusterPrimaries',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterRestoreJobsParams,
      query: ApiModel.listGroupClusterRestoreJobsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return All Legacy Backup Restore Jobs',
        description:
          "Returns all legacy backup restore jobs for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation. If you use the `BATCH-ID` query parameter, you can retrieve all restore jobs in the specified batch. When creating a restore job for a sharded cluster, MongoDB Cloud creates a separate job for each shard, plus another for the config server. Each of those jobs are part of a batch. However, a batch can't include a restore job for a replica set.",
        operationId: 'listGroupClusterRestoreJobs',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterRestoreJobParams,
      query: ApiModel.createGroupClusterRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Create One Legacy Backup Restore Job',
        description:
          "Restores one legacy backup for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation. This endpoint doesn't support creating checkpoint restore jobs for sharded clusters, or creating restore jobs for queryable backup snapshots. If you create an automated restore job by specifying `delivery.methodName` of `AUTOMATED_RESTORE` in your request body, MongoDB Cloud removes all existing data on the target cluster prior to the restore.",
        operationId: 'createGroupClusterRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/restoreJobs/:jobId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterRestoreJobParams,
      query: ApiModel.getGroupClusterRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return One Legacy Backup Restore Job',
        description:
          'Returns one legacy backup restore job for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'getGroupClusterRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSearchDeploymentParams,
      query: ApiModel.getGroupClusterSearchDeploymentQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return All Search Nodes',
        description: 'Returns the Search Nodes for the specified cluster.',
        operationId: 'getGroupClusterSearchDeployment',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterSearchDeploymentParams,
      query: ApiModel.createGroupClusterSearchDeploymentQuery,
      response: {
        200: t.Void(),
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Create Search Nodes',
        description: 'Creates Search Nodes for the specified cluster.',
        operationId: 'createGroupClusterSearchDeployment',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterSearchDeploymentParams,
      query: ApiModel.deleteGroupClusterSearchDeploymentQuery,
      response: {
        200: t.Void(),
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Delete Search Nodes',
        description: 'Deletes the Search Nodes for the specified cluster.',
        operationId: 'deleteGroupClusterSearchDeployment',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSearchDeploymentParams,
      query: ApiModel.updateGroupClusterSearchDeploymentQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Update Search Nodes',
        description: 'Updates the Search Nodes for the specified cluster.',
        operationId: 'updateGroupClusterSearchDeployment',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterSearchIndexesParams,
      query: ApiModel.listGroupClusterSearchIndexesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
        503: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return All Atlas Search Indexes for One Cluster',
        description:
          'Returns all Atlas Search indexes on the specified cluster. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
        operationId: 'listGroupClusterSearchIndexes',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterSearchIndexParams,
      query: ApiModel.createGroupClusterSearchIndexQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Create One Atlas Search Index',
        description:
          'Creates one Atlas Search index on the specified collection. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index. Only clusters running MongoDB v4.2 or later can use Atlas Search.',
        operationId: 'createGroupClusterSearchIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterSearchIndexParams,
      query: ApiModel.listGroupClusterSearchIndexQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
        503: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return All Atlas Search Indexes for One Collection',
        description:
          'Returns all Atlas Search indexes on the specified collection. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
        operationId: 'listGroupClusterSearchIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSearchIndexByNameParams,
      query: ApiModel.getGroupClusterSearchIndexByNameQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return One Atlas Search Index by Name',
        description:
          'Returns one Atlas Search index in the specified project. You identify this index using its database, collection and name. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
        operationId: 'getGroupClusterSearchIndexByName',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterSearchIndexByNameParams,
      query: ApiModel.deleteGroupClusterSearchIndexByNameQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Remove One Atlas Search Index by Name',
        description:
          'Removes one Atlas Search index that you identified with its database, collection, and name. This deletion is eventually consistent.',
        operationId: 'deleteGroupClusterSearchIndexByName',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName/:collectionName/:indexName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSearchIndexByNameParams,
      query: ApiModel.updateGroupClusterSearchIndexByNameQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Update One Atlas Search Index by Name',
        description:
          'Updates one Atlas Search index that you identified with its database, collection name, and index name. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
        operationId: 'updateGroupClusterSearchIndexByName',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSearchIndexParams,
      query: ApiModel.getGroupClusterSearchIndexQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
        503: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Return One Atlas Search Index by ID',
        description:
          'Returns one Atlas Search index in the specified project. You identify this index using its unique ID. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
        operationId: 'getGroupClusterSearchIndex',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterSearchIndexParams,
      query: ApiModel.deleteGroupClusterSearchIndexQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Remove One Atlas Search Index by ID',
        description:
          'Removes one Atlas Search index that you identified with its unique ID. This deletion is eventually consistent.',
        operationId: 'deleteGroupClusterSearchIndex',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/search/indexes/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSearchIndexParams,
      query: ApiModel.updateGroupClusterSearchIndexQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Atlas Search'],
        summary: 'Update One Atlas Search Index by ID',
        description:
          'Updates one Atlas Search index that you identified with its unique ID. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
        operationId: 'updateGroupClusterSearchIndex',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterShardKeyAnalysesParams,
      query: ApiModel.listGroupClusterShardKeyAnalysesQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Shard Key Analyzer'],
        summary: 'Return All Shard Key Analyses for One Cluster',
        description:
          'Returns all completed shard key analyses for the specified cluster, newest first. An analysis appears here only once the operation that produced it has succeeded, so attempts that failed or are still running are absent; read the operations sub-resource to see those. MongoDB Cloud retains an analysis for 30 days.',
        operationId: 'listGroupClusterShardKeyAnalyses',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupClusterShardKeyAnalysisParams,
      query: ApiModel.createGroupClusterShardKeyAnalysisQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Shard Key Analyzer'],
        summary: 'Create One Shard Key Analysis for One Cluster',
        description:
          'Analyzes how well one candidate shard key would distribute one collection across the shards of the specified cluster. This endpoint accepts the request and returns immediately: the `Location` header carries the URI of the operation that tracks the analysis. Poll that operation until its `status` is terminal, then follow its `resultHref` to read the analysis. MongoDB Cloud validates and authorizes the request before accepting it, so a rejected submission returns a `4xx` status and never an operation in a failed state. A namespace that is well formed but absent cannot be detected before the analysis runs and surfaces as a failed operation.',
        operationId: 'createGroupClusterShardKeyAnalysis',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/:analysisId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardKeyAnalysisParams,
      query: ApiModel.getGroupClusterShardKeyAnalysisQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Shard Key Analyzer'],
        summary: 'Return One Shard Key Analysis for One Cluster',
        description:
          'Returns one completed shard key analysis for the specified cluster. This resource exists only once the operation that produced it has succeeded and reports no operation status of its own. MongoDB Cloud retains an analysis for 30 days.',
        operationId: 'getGroupClusterShardKeyAnalysis',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterShardKeyAnalysisOperationsParams,
      query: ApiModel.listGroupClusterShardKeyAnalysisOperationsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Shard Key Analyzer'],
        summary: 'Return All Shard Key Analysis Operations for One Cluster',
        description:
          'Returns every shard key analysis attempt for the specified cluster, newest first, including attempts that are still running and attempts that failed. Neither of those produces an analysis, so this sub-resource is the only place they appear. MongoDB Cloud retains an operation for 30 days past its terminal state.',
        operationId: 'listGroupClusterShardKeyAnalysisOperations',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardKeyAnalyses/operations/:operationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardKeyAnalysisOperationParams,
      query: ApiModel.getGroupClusterShardKeyAnalysisOperationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Shard Key Analyzer'],
        summary: 'Return One Shard Key Analysis Operation for One Cluster',
        description:
          'Returns the progress of one shard key analysis for the specified cluster. Poll this resource until `status` reaches a terminal value. On success it carries `resultHref`, the URI of the analysis it created; on failure it carries `error`. While the status is not terminal it carries `retryAfterSeconds`, how long to wait before polling again. MongoDB Cloud retains an operation for 30 days past its terminal state.',
        operationId: 'getGroupClusterShardKeyAnalysisOperation',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterShardMetricsParams,
      query: ApiModel.listGroupClusterShardMetricsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Insights'],
        summary: 'Return All Shards in One Cluster',
        description:
          'Returns the size and load of every shard in one sharded cluster. Each shard reports the data it stores, the CPU utilization of its nodes, the read and write operations it served, and any conditions that MongoDB Cloud observed relative to the rest of the cluster. To retrieve more details about a shard such as the latency, cache throughput and open alerts, request with an exact replica set name.',
        operationId: 'listGroupClusterShardMetrics',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardMetricParams,
      query: ApiModel.getGroupClusterShardMetricQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Insights'],
        summary: 'Return One Shard in One Cluster',
        description:
          'Returns the size, load and open alerts of one shard in one sharded cluster. Returns everything the list method returns for this shard, plus its read latency, its WiredTiger cache throughput, its queued range deletion tasks, and the alerts open on its nodes.',
        operationId: 'getGroupClusterShardMetric',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics/:replicaSetName/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardMetricMeasurementsParams,
      query: ApiModel.getGroupClusterShardMetricMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Insights'],
        summary: 'Return Measurements for One Shard',
        description:
          "Returns time series of the requested measurements for one shard of the specified sharded cluster. The series average the readings of the shard's member processes selected by `nodeType`. Responds with a 404 only when no shard with the given `replicaSetName` exists in the cluster; a shard that exists but has no readings yet returns series of `null` data points. Each series carries one data point per `granularity` interval, starting at `start` and not passing `end`. A data point's `value` is `null` when MongoDB Cloud has no reading for that interval; this includes the first minutes after a cluster or shard is created, before its metrics are collected, so `null` must not be read as zero load. Set `period`, or set both `start` and `end`; when neither is set, the response covers the last hour. A request whose window and `granularity` would produce more than 1000 data points per series is rejected.",
        operationId: 'getGroupClusterShardMetricMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardMetrics:listMeasurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupClusterShardMetricMeasurementsParams,
      query: ApiModel.listGroupClusterShardMetricMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Insights'],
        summary: 'Return Measurements for All Shards of One Cluster',
        description:
          "Returns time series of the requested measurements for every shard of the specified sharded cluster, one series per shard and measurement. Each shard's series averages the readings of its member processes selected by `nodeType`. Each series carries one data point per `granularity` interval, starting at `start` and not passing `end`. A data point's `value` is `null` when MongoDB Cloud has no reading for that interval; this includes the first minutes after a cluster or shard is created, before its metrics are collected, so `null` must not be read as zero load. Set `period`, or set both `start` and `end`; when neither is set, the response covers the last hour. A request whose window and `granularity` would produce more than 1000 data points per series is rejected.",
        operationId: 'listGroupClusterShardMetricMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingInsights',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardingInsightsParams,
      query: ApiModel.getGroupClusterShardingInsightsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Insights'],
        summary: 'Return Sharding Insights for One Cluster',
        description:
          'Returns the cluster-level sharding state of one sharded cluster: the number of shards, the balancer state, the availability of the config servers, and the configured balancing window.',
        operationId: 'getGroupClusterShardingInsights',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/shardingRecommendations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterShardingRecommendationsParams,
      query: ApiModel.getGroupClusterShardingRecommendationsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Sharding Recommendations'],
        summary: 'Return Sharding Recommendations for One Cluster',
        description:
          "Returns the active Sharding Advisor recommendations for one cluster. Recommendations describe changes that may improve the cluster's data distribution, such as adding shards or sharding a collection, together with the monitored conditions that produced them.",
        operationId: 'getGroupClusterShardingRecommendations',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSnapshotScheduleParams,
      query: ApiModel.getGroupClusterSnapshotScheduleQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return One Snapshot Schedule',
        description:
          'Returns the snapshot schedule for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'getGroupClusterSnapshotSchedule',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshotSchedule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSnapshotScheduleParams,
      query: ApiModel.updateGroupClusterSnapshotScheduleQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Update Snapshot Schedule for One Cluster',
        description:
          'Updates the snapshot schedule for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'updateGroupClusterSnapshotSchedule',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupClusterSnapshotsParams,
    query: ApiModel.listGroupClusterSnapshotsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Legacy Backup'],
      summary: 'Return All Legacy Backup Snapshots',
      description:
        'Returns all legacy backup snapshots for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
      operationId: 'listGroupClusterSnapshots',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSnapshotParams,
      query: ApiModel.getGroupClusterSnapshotQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Return One Legacy Backup Snapshot',
        description:
          'Returns one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'getGroupClusterSnapshot',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupClusterSnapshotParams,
      query: ApiModel.deleteGroupClusterSnapshotQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Remove One Legacy Backup Snapshot',
        description:
          'Removes one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'deleteGroupClusterSnapshot',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSnapshotParams,
      query: ApiModel.updateGroupClusterSnapshotQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Legacy Backup'],
        summary: 'Update Expiration Date for One Legacy Backup Snapshot',
        description:
          'Changes the expiration date for one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
        operationId: 'updateGroupClusterSnapshot',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupClusterSqlInterfaceParams,
      query: ApiModel.getGroupClusterSqlInterfaceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return SQL Interface Status',
        description:
          'Returns the current SQL Interface status, either ON or OFF, for the specified cluster. If no status is configured, this resource returns OFF. The response also indicates whether SQL Interface is supported for this cluster.',
        operationId: 'getGroupClusterSqlInterface',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/clusters/:clusterName/sqlInterface',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupClusterSqlInterfaceParams,
      query: ApiModel.updateGroupClusterSqlInterfaceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Update SQL Interface Status',
        description:
          "Enables or disables the SQL Interface for the specified cluster by setting its status to ON or OFF. Returns a conflict if SQL Interface can't be enabled for this cluster or project.",
        operationId: 'updateGroupClusterSqlInterface',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/clusters/:clusterName/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupClusterStatusParams,
    query: ApiModel.getGroupClusterStatusQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return Status of All Cluster Operations',
      description:
        'Returns the status of all changes that you made to the specified cluster in the specified project. Use this resource to check the progress MongoDB Cloud has made in processing your changes. The response does not include the deployment of new dedicated clusters.',
      operationId: 'getGroupClusterStatus',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/clusters/provider/regions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupClusterProviderRegionsParams,
    query: ApiModel.listGroupClusterProviderRegionsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return All Cloud Provider Regions',
      description:
        'Returns the list of regions available for the specified cloud provider at the specified tier.',
      operationId: 'listGroupClusterProviderRegions',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/clusters/tenantUpgrade', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.upgradeGroupClusterTenantUpgradeParams,
    query: ApiModel.upgradeGroupClusterTenantUpgradeQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Upgrade One Shared-Tier Cluster',
      description:
        'Upgrades a shared-tier cluster to a Flex or Dedicated (M10+) cluster in the specified project. Each project supports up to 25 clusters. \n\nThis endpoint can also be used to upgrade Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) API or former M2/M5 clusters that have been migrated to Flex clusters, using `instanceSizeName` to “M2” or “M5” until January 2026. This functionality will be available until January 22, 2026, after which it will only be available for M0 clusters. Please use the Upgrade Flex Cluster endpoint instead.',
      operationId: 'upgradeGroupClusterTenantUpgrade',
    },
  })
  .post(
    '/api/atlas/v2/groups/:groupId/clusters/tenantUpgradeToServerless',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.upgradeGroupClusterTenantUpgradeToServerlessParams,
      query: ApiModel.upgradeGroupClusterTenantUpgradeToServerlessQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        402: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Upgrade One Shared-Tier Cluster to One Serverless Instance',
        description:
          'This endpoint has been deprecated as of February 2025 as we no longer support the creation of new serverless instances. Please use the Upgrade Flex Cluster endpoint to upgrade Flex clusters.\n\n Upgrades a shared-tier cluster to a serverless instance in the specified project.',
        operationId: 'upgradeGroupClusterTenantUpgradeToServerless',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/collStats/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupCollStatMetricsParams,
    query: ApiModel.listGroupCollStatMetricsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Collection Level Metrics'],
      summary: 'Return All Metric Names',
      description:
        'Returns all available Coll Stats Latency metric names and their respective units for the specified project at the time of request.',
      operationId: 'listGroupCollStatMetrics',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/containers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupContainersParams,
    query: ApiModel.listGroupContainersQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Return All Network Peering Containers in One Project for One Cloud Provider',
      description:
        'Returns details about all network peering containers in the specified project for the specified cloud provider. If you do not specify the cloud provider, MongoDB Cloud returns details about all network peering containers in the project for Amazon Web Services (AWS).',
      operationId: 'listGroupContainers',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/containers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupContainerParams,
    query: ApiModel.createGroupContainerQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Create One Network Peering Container',
      description:
        'Creates one new network peering container in the specified project. MongoDB Cloud can deploy Network Peering connections in a network peering container. GCP can have one container per project. AWS and Azure can have one container per cloud provider region.',
      operationId: 'createGroupContainer',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/containers/:containerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupContainerParams,
    query: ApiModel.getGroupContainerQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Return One Network Peering Container',
      description:
        'Returns details about one network peering container in one specified project. Network peering containers contain network peering connections.',
      operationId: 'getGroupContainer',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/containers/:containerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupContainerParams,
    query: ApiModel.deleteGroupContainerQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Remove One Network Peering Container',
      description: 'Removes one network peering container in the specified project.',
      operationId: 'deleteGroupContainer',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/containers/:containerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupContainerParams,
    query: ApiModel.updateGroupContainerQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Update One Network Peering Container',
      description:
        'Updates the network details and labels of one specified network peering container in the specified project.',
      operationId: 'updateGroupContainer',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/containers/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupContainerAllParams,
    query: ApiModel.listGroupContainerAllQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Return All Network Peering Containers in One Project',
      description:
        'Returns details about all network peering containers in the specified project. Network peering containers contain network peering connections.',
      operationId: 'listGroupContainerAll',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/customDBRoles/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupCustomDbRoleRolesParams,
    query: ApiModel.listGroupCustomDbRoleRolesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Custom Database Roles'],
      summary: 'Return All Custom Roles in One Project',
      description: 'Returns all custom roles for the specified project.',
      operationId: 'listGroupCustomDbRoleRoles',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/customDBRoles/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupCustomDbRoleRoleParams,
    query: ApiModel.createGroupCustomDbRoleRoleQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Custom Database Roles'],
      summary: 'Create One Custom Role',
      description: 'Creates one custom role in the specified project.',
      operationId: 'createGroupCustomDbRoleRole',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupCustomDbRoleRoleParams,
    query: ApiModel.getGroupCustomDbRoleRoleQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Custom Database Roles'],
      summary: 'Return One Custom Role in One Project',
      description: 'Returns one custom role for the specified project.',
      operationId: 'getGroupCustomDbRoleRole',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupCustomDbRoleRoleParams,
      query: ApiModel.deleteGroupCustomDbRoleRoleQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Custom Database Roles'],
        summary: 'Remove One Custom Role from One Project',
        description:
          "Removes one custom role from the specified project. You can't remove a custom role that would leave one or more child roles with no parent roles or actions. You also can't remove a custom role that would leave one or more database users without roles.",
        operationId: 'deleteGroupCustomDbRoleRole',
      },
    },
  )
  .patch('/api/atlas/v2/groups/:groupId/customDBRoles/roles/:roleName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupCustomDbRoleRoleParams,
    query: ApiModel.updateGroupCustomDbRoleRoleQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Custom Database Roles'],
      summary: 'Update One Custom Role in One Project',
      description: 'Updates one custom role in the specified project.',
      operationId: 'updateGroupCustomDbRoleRole',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/dataFederation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupDataFederationParams,
    query: ApiModel.listGroupDataFederationQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Data Federation'],
      summary: 'Return All Federated Database Instances in One Project',
      description:
        'Returns the details of all federated database instances in the specified project.',
      operationId: 'listGroupDataFederation',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/dataFederation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupDataFederationParams,
    query: ApiModel.createGroupDataFederationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Data Federation'],
      summary: 'Create One Federated Database Instance in One Project',
      description: 'Creates one federated database instance in the specified project.',
      operationId: 'createGroupDataFederation',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/dataFederation/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupDataFederationParams,
    query: ApiModel.getGroupDataFederationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Data Federation'],
      summary: 'Return One Federated Database Instance in One Project',
      description:
        'Returns the details of one federated database instance within the specified project.',
      operationId: 'getGroupDataFederation',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/dataFederation/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupDataFederationParams,
    query: ApiModel.deleteGroupDataFederationQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Data Federation'],
      summary: 'Remove One Federated Database Instance from One Project',
      description: 'Removes one federated database instance from the specified project.',
      operationId: 'deleteGroupDataFederation',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/dataFederation/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupDataFederationParams,
    query: ApiModel.updateGroupDataFederationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Data Federation'],
      summary: 'Update One Federated Database Instance in One Project',
      description:
        'Updates the details of one federated database instance in the specified project.',
      operationId: 'updateGroupDataFederation',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupDataFederationLimitsParams,
      query: ApiModel.listGroupDataFederationLimitsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary: 'Return All Query Limits for One Federated Database Instance',
        description:
          'Returns query limits for a federated databases instance in the specified project.',
        operationId: 'listGroupDataFederationLimits',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupDataFederationLimitParams,
      query: ApiModel.getGroupDataFederationLimitQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary: 'Return One Federated Database Instance Query Limit for One Project',
        description:
          'Returns the details of one query limit for the specified federated database instance in the specified project.',
        operationId: 'getGroupDataFederationLimit',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupDataFederationLimitParams,
      query: ApiModel.deleteGroupDataFederationLimitQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary: 'Delete One Query Limit for One Federated Database Instance',
        description: 'Deletes one query limit for one federated database instance.',
        operationId: 'deleteGroupDataFederationLimit',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/limits/:limitName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.setGroupDataFederationLimitParams,
      query: ApiModel.setGroupDataFederationLimitQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary: 'Configure One Query Limit for One Federated Database Instance',
        description: 'Creates or updates one query limit for one federated database instance.',
        operationId: 'setGroupDataFederationLimit',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dataFederation/:tenantName/queryLogs.gz',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadGroupDataFederationQueryLogsParams,
      query: ApiModel.downloadGroupDataFederationQueryLogsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary: 'Download Query Logs for One Federated Database Instance',
        description:
          'Downloads the query logs for the specified federated database instance. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
        operationId: 'downloadGroupDataFederationQueryLogs',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/databaseUsers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupDatabaseUsersParams,
    query: ApiModel.listGroupDatabaseUsersQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Database Users'],
      summary: 'Return All Database Users in One Project',
      description: 'Returns all database users that belong to the specified project.',
      operationId: 'listGroupDatabaseUsers',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/databaseUsers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupDatabaseUserParams,
    query: ApiModel.createGroupDatabaseUserQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Database Users'],
      summary: 'Create One Database User in One Project',
      description:
        'Creates one database user in the specified project. This MongoDB Cloud supports a default limit of 100 and a maximum of 900 database users per project. If you require more than 900 database users on a project, contact Support.',
      operationId: 'createGroupDatabaseUser',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupDatabaseUserParams,
      query: ApiModel.getGroupDatabaseUserQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Database Users'],
        summary: 'Return One Database User from One Project',
        description: 'Returns one database user that belong to the specified project.',
        operationId: 'getGroupDatabaseUser',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupDatabaseUserParams,
      query: ApiModel.deleteGroupDatabaseUserQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Database Users'],
        summary: 'Remove One Database User from One Project',
        description: 'Removes one database user from the specified project.',
        operationId: 'deleteGroupDatabaseUser',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/:username',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupDatabaseUserParams,
      query: ApiModel.updateGroupDatabaseUserQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Database Users'],
        summary: 'Update One Database User in One Project',
        description: 'Updates one database user that belongs to the specified project.',
        operationId: 'updateGroupDatabaseUser',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/certs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupDatabaseUserCertsParams,
      query: ApiModel.listGroupDatabaseUserCertsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['X.509 Authentication'],
        summary: 'Return All X.509 Certificates Assigned to One Database User',
        description:
          'Returns all unexpired X.509 certificates for the specified MongoDB user. This MongoDB user belongs to one project. Atlas manages these certificates and the MongoDB user.',
        operationId: 'listGroupDatabaseUserCerts',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/databaseUsers/:databaseName/certs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupDatabaseUserCertParams,
      query: ApiModel.createGroupDatabaseUserCertQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['X.509 Authentication'],
        summary: 'Create One X.509 Certificate for One Database User',
        description:
          'Generates one X.509 certificate for the specified MongoDB user. Atlas manages the            certificate and MongoDB user that belong to one project.\n\n\nTo get MongoDB Cloud to generate a managed certificate for a database user, set `"x509Type" : "MANAGED"` on the desired MongoDB Database User.\n\nIf you are managing your own Certificate Authority (CA) in Self-Managed X.509 mode, you must generate certificates for database users using your own CA.',
        operationId: 'createGroupDatabaseUserCert',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/clusters/:clusterName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupDbAccessHistoryClusterParams,
      query: ApiModel.getGroupDbAccessHistoryClusterQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Access Tracking'],
        summary: 'Return Database Access History for One Cluster by Cluster Name',
        description:
          "Returns the access logs of one cluster identified by the cluster's name. Access logs contain a list of authentication requests made against your cluster. You can't use this feature on tenant-tier clusters (M0, M2, M5).",
        operationId: 'getGroupDbAccessHistoryCluster',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/dbAccessHistory/processes/:hostname',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupDbAccessHistoryProcessParams,
      query: ApiModel.getGroupDbAccessHistoryProcessQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Access Tracking'],
        summary: 'Return Database Access History for One Cluster by Hostname',
        description:
          "Returns the access logs of one cluster identified by the cluster's hostname. Access logs contain a list of authentication requests made against your clusters. You can't use this feature on tenant-tier clusters (M0, M2, M5).",
        operationId: 'getGroupDbAccessHistoryProcess',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/encryptionAtRest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupEncryptionAtRestParams,
    query: ApiModel.getGroupEncryptionAtRestQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Encryption at Rest using Customer Key Management'],
      summary:
        'Return One Configuration for Encryption at Rest Using Customer-Managed Keys for One Project',
      description:
        "Returns the configuration for encryption at rest using the keys you manage through your cloud provider. MongoDB Cloud encrypts all storage even if you don't use your own key management.\n\n**LIMITED TO M10 OR GREATER:** MongoDB Cloud limits this feature to dedicated cluster tiers of M10 and greater.",
      operationId: 'getGroupEncryptionAtRest',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/encryptionAtRest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupEncryptionAtRestParams,
    query: ApiModel.updateGroupEncryptionAtRestQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Encryption at Rest using Customer Key Management'],
      summary: 'Update Encryption at Rest Configuration in One Project',
      description:
        "Updates the configuration for encryption at rest using the keys you manage through your cloud provider. MongoDB Cloud encrypts all storage even if you don't use your own key management. This feature isn't available for `M0` free clusters, `M2`, `M5`, or serverless clusters.\n\n After you configure at least one Encryption at Rest using a Customer Key Management provider for the MongoDB Cloud project, Project Owners can enable Encryption at Rest using Customer Key Management for each MongoDB Cloud cluster for which they require encryption. The Encryption at Rest using Customer Key Management provider doesn't have to match the cluster cloud service provider. MongoDB Cloud doesn't automatically rotate user-managed encryption keys. Defer to your preferred Encryption at Rest using Customer Key Management provider's documentation and guidance for best practices on key rotation. MongoDB Cloud automatically creates a 90-day key rotation alert when you configure Encryption at Rest using Customer Key Management using your Key Management in an MongoDB Cloud project. MongoDB Cloud encrypts all storage whether or not you use your own key management.",
      operationId: 'updateGroupEncryptionAtRest',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupEncryptionAtRestPrivateEndpointsParams,
      query: ApiModel.listGroupEncryptionAtRestPrivateEndpointsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Encryption at Rest using Customer Key Management'],
        summary:
          'Return Private Endpoints for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
        description:
          'Returns the private endpoints of the specified cloud provider for encryption at rest using customer key management.',
        operationId: 'listGroupEncryptionAtRestPrivateEndpoints',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupEncryptionAtRestPrivateEndpointParams,
      query: ApiModel.createGroupEncryptionAtRestPrivateEndpointQuery,
      response: {
        202: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Encryption at Rest using Customer Key Management'],
        summary:
          'Create One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
        description:
          'Creates a private endpoint in the specified region for encryption at rest using customer key management.',
        operationId: 'createGroupEncryptionAtRestPrivateEndpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupEncryptionAtRestPrivateEndpointParams,
      query: ApiModel.getGroupEncryptionAtRestPrivateEndpointQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Encryption at Rest using Customer Key Management'],
        summary:
          'Return One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
        description:
          'Returns one private endpoint, identified by its ID, for encryption at rest using Customer Key Management.',
        operationId: 'getGroupEncryptionAtRestPrivateEndpoint',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/encryptionAtRest/:cloudProvider/privateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.requestGroupEncryptionAtRestPrivateEndpointDeletionParams,
      query: ApiModel.requestGroupEncryptionAtRestPrivateEndpointDeletionQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Encryption at Rest using Customer Key Management'],
        summary:
          'Delete One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider from One Project',
        description:
          'Deletes one private endpoint, identified by its ID, for encryption at rest using Customer Key Management.',
        operationId: 'requestGroupEncryptionAtRestPrivateEndpointDeletion',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupEventsParams,
    query: ApiModel.listGroupEventsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Return Events from One Project',
      description:
        'Returns events for the specified project. Events identify significant database, billing, or security activities or status changes.\n\nThis resource remains under revision and may change.',
      operationId: 'listGroupEvents',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/events/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupEventParams,
    query: ApiModel.getGroupEventQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Return One Event from One Project',
      description:
        'Returns one event for the specified project. Events identify significant database, billing, or security activities or status changes. Use the Return Events from One Project endpoint to retrieve all events to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'getGroupEvent',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/flexClusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupFlexClustersParams,
    query: ApiModel.listGroupFlexClustersQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Return All Flex Clusters from One Project',
      description: 'Returns details for all flex clusters in the specified project.',
      operationId: 'listGroupFlexClusters',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/flexClusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupFlexClusterParams,
    query: ApiModel.createGroupFlexClusterQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Create One Flex Cluster in One Project',
      description: 'Creates one flex cluster in the specified project.',
      operationId: 'createGroupFlexCluster',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/flexClusters/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupFlexClusterParams,
    query: ApiModel.getGroupFlexClusterQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Return One Flex Cluster from One Project',
      description: 'Returns details for one flex cluster in the specified project.',
      operationId: 'getGroupFlexCluster',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/flexClusters/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupFlexClusterParams,
    query: ApiModel.deleteGroupFlexClusterQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Remove One Flex Cluster from One Project',
      description:
        'Removes one flex cluster from the specified project. The flex cluster must have termination protection disabled in order to be deleted.',
      operationId: 'deleteGroupFlexCluster',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/flexClusters/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupFlexClusterParams,
    query: ApiModel.updateGroupFlexClusterQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Update One Flex Cluster in One Project',
      description: 'Updates one flex cluster in the specified project.',
      operationId: 'updateGroupFlexCluster',
    },
  })
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadGroupFlexClusterBackupParams,
      query: ApiModel.downloadGroupFlexClusterBackupQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Snapshots'],
        summary: 'Download One Flex Cluster Snapshot',
        description:
          'Requests one snapshot for the specified flex cluster. This resource returns a `snapshotURL` that you can use to download the snapshot. This `snapshotURL` remains active for four hours after you make the request.',
        operationId: 'downloadGroupFlexClusterBackup',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupFlexClusterBackupRestoreJobsParams,
      query: ApiModel.listGroupFlexClusterBackupRestoreJobsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Restore Jobs'],
        summary: 'Return All Restore Jobs for One Flex Cluster',
        description: 'Returns all restore jobs for one flex cluster from the specified project.',
        operationId: 'listGroupFlexClusterBackupRestoreJobs',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupFlexClusterBackupRestoreJobParams,
      query: ApiModel.createGroupFlexClusterBackupRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Restore Jobs'],
        summary: 'Create One Restore Job for One Flex Cluster',
        description: 'Restores one snapshot of one flex cluster from the specified project.',
        operationId: 'createGroupFlexClusterBackupRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/restoreJobs/:restoreJobId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupFlexClusterBackupRestoreJobParams,
      query: ApiModel.getGroupFlexClusterBackupRestoreJobQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Restore Jobs'],
        summary: 'Return One Restore Job for One Flex Cluster',
        description: 'Returns one restore job for one flex cluster from the specified project.',
        operationId: 'getGroupFlexClusterBackupRestoreJob',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupFlexClusterBackupSnapshotsParams,
      query: ApiModel.listGroupFlexClusterBackupSnapshotsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Snapshots'],
        summary: 'Return All Snapshots for One Flex Cluster',
        description: 'Returns all snapshots of one flex cluster from the specified project.',
        operationId: 'listGroupFlexClusterBackupSnapshots',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/flexClusters/:name/backup/snapshots/:snapshotId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupFlexClusterBackupSnapshotParams,
      query: ApiModel.getGroupFlexClusterBackupSnapshotQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Flex Snapshots'],
        summary: 'Return One Snapshot for One Flex Cluster',
        description: 'Returns one snapshot of one flex cluster from the specified project.',
        operationId: 'getGroupFlexClusterBackupSnapshot',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/flexClusters:tenantUpgrade', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.tenantGroupFlexClusterUpgradeParams,
    query: ApiModel.tenantGroupFlexClusterUpgradeQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Flex Clusters'],
      summary: 'Upgrade One Flex Cluster',
      description:
        'Upgrades a flex cluster to a dedicated cluster (M10+) in the specified project.',
      operationId: 'tenantGroupFlexClusterUpgrade',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupHostFtsMetricsParams,
    query: ApiModel.listGroupHostFtsMetricsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Monitoring and Logs'],
      summary: 'Return All Atlas Search Metric Types for One Process',
      description:
        'Returns all Atlas Search metric types available for one process in the specified project. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
      operationId: 'listGroupHostFtsMetrics',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/:indexName/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupHostFtsMetricIndexMeasurementsParams,
      query: ApiModel.getGroupHostFtsMetricIndexMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Atlas Search Metrics for One Index in One Namespace',
        description:
          'Returns the Atlas Search metrics data series within the provided time range for one namespace and index name on the specified process. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
        operationId: 'getGroupHostFtsMetricIndexMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/indexes/:databaseName/:collectionName/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupHostFtsMetricIndexMeasurementsParams,
      query: ApiModel.listGroupHostFtsMetricIndexMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return All Atlas Search Index Metrics for One Namespace',
        description:
          'Returns the Atlas Search index metrics within the specified time range for one namespace in the specified process.',
        operationId: 'listGroupHostFtsMetricIndexMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/hosts/:processId/fts/metrics/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupHostFtsMetricMeasurementsParams,
      query: ApiModel.listGroupHostFtsMetricMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Atlas Search Hardware and Status Metrics',
        description:
          'Returns the Atlas Search hardware and status data series within the provided time range for one process in the specified project. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
        operationId: 'listGroupHostFtsMetricMeasurements',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/integrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupIntegrationsParams,
    query: ApiModel.listGroupIntegrationsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Third-Party Integrations'],
      summary: 'Return All Active Third-Party Service Integrations',
      description:
        'Returns the settings that permit integrations with all configured third-party services. These settings apply to all databases managed in one MongoDB Cloud project.',
      operationId: 'listGroupIntegrations',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/integrations/:integrationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupIntegrationParams,
    query: ApiModel.getGroupIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Third-Party Integrations'],
      summary: 'Return One Third-Party Service Integration',
      description:
        'Returns the settings for configuring integration with one third-party service. These settings apply to all databases managed in one MongoDB Cloud project.',
      operationId: 'getGroupIntegration',
    },
  })
  .put('/api/atlas/v2/groups/:groupId/integrations/:integrationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupIntegrationParams,
    query: ApiModel.updateGroupIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Third-Party Integrations'],
      summary: 'Update One Third-Party Service Integration',
      description:
        'Updates the settings for configuring integration with one third-party service. These settings apply to all databases managed in one MongoDB Cloud project.',
      operationId: 'updateGroupIntegration',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/integrations/:integrationType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupIntegrationParams,
    query: ApiModel.createGroupIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Third-Party Integrations'],
      summary: 'Create One Third-Party Service Integration',
      description:
        'Adds the settings for configuring one third-party service integration. These settings apply to all databases managed in the specified MongoDB Cloud project. Each project can have only one configuration per `{INTEGRATION-TYPE}`.',
      operationId: 'createGroupIntegration',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/integrations/:integrationType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupIntegrationParams,
      query: ApiModel.deleteGroupIntegrationQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Third-Party Integrations'],
        summary: 'Remove One Third-Party Service Integration',
        description:
          "Removes the settings that permit configuring one third-party service integration. These settings apply to all databases managed in one MongoDB Cloud project. If you delete an integration from a project, you remove that integration configuration only for that project. This action doesn't affect any other project or organization's configured `{INTEGRATION-TYPE}` integrations.",
        operationId: 'deleteGroupIntegration',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupInvitesParams,
    query: ApiModel.listGroupInvitesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return All Invitations in One Project',
      description: 'Returns all pending invitations to the specified project.',
      operationId: 'listGroupInvites',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupInviteParams,
    query: ApiModel.createGroupInviteQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create Invitation for One MongoDB Cloud User in One Project',
      description:
        'Invites one MongoDB Cloud user to join the specified project. The MongoDB Cloud user must accept the invitation to access information within the specified project.',
      operationId: 'createGroupInvite',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupInvitesParams,
    query: ApiModel.updateGroupInvitesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update One Invitation in One Project',
      description:
        'Updates the details of one pending invitation to the specified project. To specify which invitation to update, provide the username of the invited user.',
      operationId: 'updateGroupInvites',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupInviteParams,
    query: ApiModel.getGroupInviteQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return One Invitation in One Project by Invitation ID',
      description: 'Returns the details of one pending invitation to the specified project.',
      operationId: 'getGroupInvite',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupInviteParams,
    query: ApiModel.deleteGroupInviteQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove One Invitation from One Project',
      description:
        "Cancels one pending invitation sent to the specified MongoDB Cloud user to join a project. You can't cancel an invitation that the user accepted. Note: deleting a project invitation does not delete an organization invitation even if they were created together.",
      operationId: 'deleteGroupInvite',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupInviteByIdParams,
    query: ApiModel.updateGroupInviteByIdQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update One Invitation in One Project by Invitation ID',
      description:
        'Updates the details of one pending invitation to the specified project. To specify which invitation to update, provide the unique identification string for that invitation. Use the Return All Project Invitations endpoint to retrieve IDs for all pending project invitations.',
      operationId: 'updateGroupInviteById',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/ipAddresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupIpAddressesParams,
    query: ApiModel.getGroupIpAddressesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return All IP Addresses for One Project',
      description: 'Returns all IP addresses for this project.',
      operationId: 'getGroupIpAddresses',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/limits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupLimitsParams,
    query: ApiModel.listGroupLimitsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return All Limits for One Project',
      description: 'Returns all the limits for the specified project.',
      operationId: 'listGroupLimits',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/limits/:limitName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupLimitParams,
    query: ApiModel.getGroupLimitQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return One Limit for One Project',
      description: 'Returns the specified limit for the specified project.',
      operationId: 'getGroupLimit',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/limits/:limitName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupLimitParams,
    query: ApiModel.deleteGroupLimitQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove One Project Limit',
      description:
        'Removes the specified project limit. Depending on the limit, Atlas either resets the limit to its default value or removes the limit entirely.',
      operationId: 'deleteGroupLimit',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/limits/:limitName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setGroupLimitParams,
    query: ApiModel.setGroupLimitQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Set One Project Limit',
      description:
        'Sets the specified project limit. \n\n**NOTE**: Increasing the following configuration limits might lead to slower response times in the MongoDB Cloud UI or increased user management overhead leading to authentication or authorization re-architecture. If possible, we recommend that you create additional projects to gain access to more of these resources for a more sustainable growth pattern.',
      operationId: 'setGroupLimit',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/liveMigrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupLiveMigrationParams,
    query: ApiModel.createGroupLiveMigrationQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Create One Migration for One Local Managed Cluster to MongoDB Atlas',
      description:
        'Migrate one cluster that Cloud or Ops Manager manages to MongoDB Atlas.\n\n Please make sure to validate your migration before initiating it.\n\n You can use this API endpoint for push live migrations only. Your API Key must have the Organization Owner role to successfully call this resource.\n\n **NOTE**: Migrating time-series collections is not yet supported on MongoDB 6.0 or higher. Migrations on MongoDB 6.0 or higher will skip any time-series collections on the source cluster.',
      operationId: 'createGroupLiveMigration',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupLiveMigrationParams,
    query: ApiModel.getGroupLiveMigrationQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Return One Migration Job',
      description:
        'Return details of one cluster migration job. Each push live migration job uses one migration host. Your API Key must have the Organization Member role to successfully call this resource.',
      operationId: 'getGroupLiveMigration',
    },
  })
  .put(
    '/api/atlas/v2/groups/:groupId/liveMigrations/:liveMigrationId/cutover',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.cutoverGroupLiveMigrationParams,
      query: ApiModel.cutoverGroupLiveMigrationQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Migration Service'],
        summary: 'Cut Over One Migrated Cluster',
        description:
          'Cut over the migrated cluster to MongoDB Atlas. Confirm when the cut over completes. When the cut over completes, MongoDB Atlas completes the live migration process and stops synchronizing with the source cluster. Your API Key must have the Organization Owner role to successfully call this resource.',
        operationId: 'cutoverGroupLiveMigration',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/liveMigrations/validate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.validateGroupLiveMigrationsParams,
    query: ApiModel.validateGroupLiveMigrationsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Validate One Migration Request',
      description:
        'Verifies whether the provided credentials, available disk space, MongoDB versions, and so on meet the requirements of the migration request. If the check passes, the migration can proceed. Your API Key must have the Organization Owner role to successfully call this resource.',
      operationId: 'validateGroupLiveMigrations',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/liveMigrations/validate/:validationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupLiveMigrationValidateStatusParams,
      query: ApiModel.getGroupLiveMigrationValidateStatusQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Cloud Migration Service'],
        summary: 'Return One Migration Validation Job',
        description:
          'Return the status of one migration validation job. Your API Key must have the Organization Owner role to successfully call this resource.',
        operationId: 'getGroupLiveMigrationValidateStatus',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/logIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupLogIntegrationsParams,
    query: ApiModel.listGroupLogIntegrationsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Return All Active Log Integrations',
      description:
        'Returns all log integration configurations for the project. Optionally filter by integration type.',
      operationId: 'listGroupLogIntegrations',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/logIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupLogIntegrationParams,
    query: ApiModel.createGroupLogIntegrationQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Create One Log Integration',
      description: 'Creates a new log integration configuration identified by a unique ID.',
      operationId: 'createGroupLogIntegration',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/logIntegrations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupLogIntegrationParams,
    query: ApiModel.getGroupLogIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Return One Log Integration',
      description: 'Returns the configuration for one log integration identified by its unique ID.',
      operationId: 'getGroupLogIntegration',
    },
  })
  .put('/api/atlas/v2/groups/:groupId/logIntegrations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupLogIntegrationParams,
    query: ApiModel.updateGroupLogIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Update One Log Integration',
      description: 'Updates the configuration for one log integration identified by its unique ID.',
      operationId: 'updateGroupLogIntegration',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/logIntegrations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupLogIntegrationParams,
    query: ApiModel.deleteGroupLogIntegrationQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Remove One Log Integration',
      description: 'Removes the configuration for one log integration identified by its unique ID.',
      operationId: 'deleteGroupLogIntegration',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/maintenanceWindow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupMaintenanceWindowParams,
    query: ApiModel.getGroupMaintenanceWindowQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Return One Maintenance Window for One Project',
      description:
        "Returns the maintenance window for the specified project. MongoDB Cloud starts those maintenance activities when needed. You can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time.",
      operationId: 'getGroupMaintenanceWindow',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/maintenanceWindow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetGroupMaintenanceWindowParams,
    query: ApiModel.resetGroupMaintenanceWindowQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Reset One Maintenance Window for One Project',
      description:
        "Resets the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time.",
      operationId: 'resetGroupMaintenanceWindow',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/maintenanceWindow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupMaintenanceWindowParams,
    query: ApiModel.updateGroupMaintenanceWindowQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Update One Maintenance Window for One Project',
      description:
        "Updates the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time. Updating the maintenance window will reset any maintenance deferrals for this project.",
      operationId: 'updateGroupMaintenanceWindow',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/maintenanceWindow/autoDefer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleGroupMaintenanceWindowAutoDeferParams,
    query: ApiModel.toggleGroupMaintenanceWindowAutoDeferQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Toggle Automatic Deferral of Maintenance for One Project',
      description:
        'Toggles automatic deferral of the maintenance window for the specified project. When automatic deferral is enabled, all maintenance windows are deferred for one week. This endpoint controls the same underlying feature as the `autoDeferOnceEnabled` field in the PATCH `/maintenanceWindow` endpoint. The difference is that this endpoint toggles the current value (switches from enabled to disabled or vice versa), while the `autoDeferOnceEnabled` field allows you to set a specific value. For most use cases, the PATCH endpoint with `autoDeferOnceEnabled` is recommended because it allows setting an explicit value rather than toggling.',
      operationId: 'toggleGroupMaintenanceWindowAutoDefer',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/maintenanceWindow/defer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deferGroupMaintenanceWindowParams,
    query: ApiModel.deferGroupMaintenanceWindowQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Maintenance Windows'],
      summary: 'Defer One Maintenance Window for One Project',
      description:
        "Defers the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time. You can only defer maintenance within a limited time window before the scheduled maintenance starts; deferral requests made outside of this window return an error.",
      operationId: 'deferGroupMaintenanceWindow',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/managedSlowMs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupManagedSlowMsParams,
    query: ApiModel.getGroupManagedSlowMsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Performance Advisor'],
      summary: 'Return Managed Slow Operation Threshold Status',
      description: 'Get whether the Managed Slow MS feature is enabled.',
      operationId: 'getGroupManagedSlowMs',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/managedSlowMs/disable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableGroupManagedSlowMsParams,
    query: ApiModel.disableGroupManagedSlowMsQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Performance Advisor'],
      summary: 'Disable Managed Slow Operation Threshold',
      description:
        'Disables the slow operation threshold that MongoDB Cloud calculated for the specified project. The threshold determines which operations the Performance Advisor and Query Profiler considers slow. When enabled, MongoDB Cloud uses the average execution time for operations on your cluster to determine slow-running queries. As a result, the threshold is more pertinent to your cluster workload. The slow operation threshold is enabled by default for dedicated clusters (M10+). When disabled, MongoDB Cloud considers any operation that takes longer than 100 milliseconds to be slow.',
      operationId: 'disableGroupManagedSlowMs',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/managedSlowMs/enable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.enableGroupManagedSlowMsParams,
    query: ApiModel.enableGroupManagedSlowMsQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Performance Advisor'],
      summary: 'Enable Managed Slow Operation Threshold',
      description:
        'Enables MongoDB Cloud to use its slow operation threshold for the specified project. The threshold determines which operations the Performance Advisor and Query Profiler considers slow. When enabled, MongoDB Cloud uses the average execution time for operations on your cluster to determine slow-running queries. As a result, the threshold is more pertinent to your cluster workload. The slow operation threshold is enabled by default for dedicated clusters (M10+). When disabled, MongoDB Cloud considers any operation that takes longer than 100 milliseconds to be slow.',
      operationId: 'enableGroupManagedSlowMs',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/mcpConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupMcpConfigsParams,
    query: ApiModel.listGroupMcpConfigsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return All MCP Configurations for One Project',
      description: 'Returns all MCP configurations associated with the specified project.',
      operationId: 'listGroupMcpConfigs',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/mcpConfigs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupMcpConfigParams,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Create One MCP Configuration for One Project',
      description:
        'Creates an MCP configuration for the specified project. Returns the configuration ID and ingress credentials.',
      operationId: 'createGroupMcpConfig',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupMcpConfigParams,
    query: ApiModel.getGroupMcpConfigQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return One MCP Configuration for One Project',
      description: 'Returns the MCP configuration with the specified ID for the specified project.',
      operationId: 'getGroupMcpConfig',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupMcpConfigParams,
    query: ApiModel.deleteGroupMcpConfigQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Delete One MCP Configuration for One Project',
      description: 'Deletes the MCP configuration with the specified ID for the specified project.',
      operationId: 'deleteGroupMcpConfig',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupMcpConfigParams,
    query: ApiModel.updateGroupMcpConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Update One MCP Configuration for One Project',
      description:
        'Updates the specified MCP configuration for the project. Supports partial updates: only provided fields are changed.',
      operationId: 'updateGroupMcpConfig',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupMcpConfigSecretsParams,
    query: ApiModel.listGroupMcpConfigSecretsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return All Secrets for One Project MCP Configuration',
      description:
        'Returns metadata for all secrets on the ingress service account of the specified project-level MCP configuration. Secret values are never returned.',
      operationId: 'listGroupMcpConfigSecrets',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupMcpConfigSecretParams,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Create One Secret for One Project MCP Configuration',
      description:
        'Creates a new secret on the ingress service account of the specified project-level MCP configuration. The plain-text secret value is returned only in this response and is never shown again.',
      operationId: 'createGroupMcpConfigSecret',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupMcpConfigSecretParams,
      query: ApiModel.getGroupMcpConfigSecretQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Remote MCP Configurations'],
        summary: 'Return One Secret for One Project MCP Configuration',
        description:
          'Returns metadata for the specified secret on the ingress service account of a project-level MCP configuration. The secret value is never returned.',
        operationId: 'getGroupMcpConfigSecret',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupMcpConfigSecretParams,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Remote MCP Configurations'],
        summary: 'Delete One Secret for One Project MCP Configuration',
        description:
          'Deletes the specified secret from the ingress service account of the specified project-level MCP configuration.',
        operationId: 'deleteGroupMcpConfigSecret',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/metricIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupMetricIntegrationsParams,
    query: ApiModel.listGroupMetricIntegrationsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Metric Integrations'],
      summary: 'Return All Active Metric Integrations',
      description:
        'Returns all metric integration configurations for the project. Optionally filter by integration type and provider type.',
      operationId: 'listGroupMetricIntegrations',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/metricIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupMetricIntegrationParams,
    query: ApiModel.createGroupMetricIntegrationQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Metric Integrations'],
      summary: 'Create One Metric Integration',
      description: 'Creates a new metric integration configuration identified by a unique ID.',
      operationId: 'createGroupMetricIntegration',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupMetricIntegrationParams,
      query: ApiModel.getGroupMetricIntegrationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Metric Integrations'],
        summary: 'Return One Metric Integration',
        description:
          'Returns the configuration for one metric integration identified by its unique ID.',
        operationId: 'getGroupMetricIntegration',
      },
    },
  )
  .put(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupMetricIntegrationParams,
      query: ApiModel.updateGroupMetricIntegrationQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Metric Integrations'],
        summary: 'Update One Metric Integration',
        description:
          'Updates the configuration for one metric integration identified by its unique ID.',
        operationId: 'updateGroupMetricIntegration',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/metricIntegrations/:metricIntegrationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupMetricIntegrationParams,
      query: ApiModel.deleteGroupMetricIntegrationQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Metric Integrations'],
        summary: 'Remove One Metric Integration',
        description:
          'Removes the configuration for one metric integration identified by its unique ID.',
        operationId: 'deleteGroupMetricIntegration',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/mongoDBVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupMongoDbVersionsParams,
    query: ApiModel.getGroupMongoDbVersionsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return All Available MongoDB LTS Versions for Clusters in One Project',
      description:
        'Returns the MongoDB Long Term Support Major Versions available to new clusters in this project.',
      operationId: 'getGroupMongoDbVersions',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/mongosTopologies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupMongosTopologiesParams,
    query: ApiModel.listGroupMongosTopologiesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return All Dedicated Mongos Topologies for One Project',
      description:
        'Returns the dedicated mongos topologies in the specified project, including topologies staged before their cluster exists.',
      operationId: 'listGroupMongosTopologies',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/mongosTopologies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupMongosTopologyParams,
    query: ApiModel.createGroupMongosTopologyQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Add One Dedicated Mongos Topology to One Cluster',
      description:
        'Attaches a dedicated mongos topology to an existing sharded cluster, triggering the transition from colocated to dedicated mongos. When no cluster with the given name exists yet, the topology is staged and adopted when the cluster is created.',
      operationId: 'createGroupMongosTopology',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupMongosTopologyParams,
    query: ApiModel.getGroupMongosTopologyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Return One Dedicated Mongos Topology for One Cluster',
      description:
        'Returns the dedicated mongos topology for the specified cluster, or a topology staged before its cluster exists. Only a topology that is dedicated or transitioning to dedicated is returned; a cluster whose mongos are colocated or transitioning back to colocated has no topology resource.',
      operationId: 'getGroupMongosTopology',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupMongosTopologyParams,
      query: ApiModel.deleteGroupMongosTopologyQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Remove the Dedicated Mongos Topology from One Cluster',
        description:
          'Removes the dedicated mongos topology from the specified cluster, transitioning it back to colocated mongos. This does not delete the cluster.',
        operationId: 'deleteGroupMongosTopology',
      },
    },
  )
  .patch('/api/atlas/v2/groups/:groupId/mongosTopologies/:clusterName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupMongosTopologyParams,
    query: ApiModel.updateGroupMongosTopologyQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Clusters'],
      summary: 'Update the Dedicated Mongos Topology for One Cluster',
      description:
        'Updates the dedicated mongos tier (instance size or region placements) for the specified cluster. Either field may be omitted and keeps its current value.',
      operationId: 'updateGroupMongosTopology',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/peers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupPeersParams,
    query: ApiModel.listGroupPeersQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Return All Network Peering Connections in One Project',
      description:
        'Returns details about all network peering connections in the specified project. Network peering allows multiple cloud-hosted applications to securely connect to the same project.',
      operationId: 'listGroupPeers',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/peers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupPeerParams,
    query: ApiModel.createGroupPeerQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Create One Network Peering Connection',
      description:
        'Creates one new network peering connection in the specified project. Network peering allows multiple cloud-hosted applications to securely connect to the same project. To learn more about considerations and prerequisites, see the Network Peering Documentation.',
      operationId: 'createGroupPeer',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/peers/:peerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupPeerParams,
    query: ApiModel.getGroupPeerQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Return One Network Peering Connection in One Project',
      description:
        'Returns details about one specified network peering connection in the specified project.',
      operationId: 'getGroupPeer',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/peers/:peerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupPeerParams,
    query: ApiModel.deleteGroupPeerQuery,
    response: {
      202: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Remove One Network Peering Connection',
      description:
        'Removes one network peering connection in the specified project. If you remove the last network peering connection associated with a project, MongoDB Cloud also removes any AWS security groups from the project IP access list.',
      operationId: 'deleteGroupPeer',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/peers/:peerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupPeerParams,
    query: ApiModel.updateGroupPeerQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Update One Network Peering Connection',
      description: 'Updates one specified network peering connection in the specified project.',
      operationId: 'updateGroupPeer',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupPrivateEndpointEndpointServiceParams,
      query: ApiModel.listGroupPrivateEndpointEndpointServiceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Return All Private Endpoint Services for One Provider',
        description:
          'Returns the name, interfaces, and state of all private endpoint services for the specified cloud service provider. This cloud service provider manages the private endpoint service for the project.',
        operationId: 'listGroupPrivateEndpointEndpointService',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupPrivateEndpointEndpointServiceParams,
      query: ApiModel.getGroupPrivateEndpointEndpointServiceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Return One Private Endpoint Service for One Provider',
        description:
          'Returns the name, interfaces, and state of the specified private endpoint service from one project. The cloud service provider hosted this private endpoint service that belongs to the project.',
        operationId: 'getGroupPrivateEndpointEndpointService',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupPrivateEndpointEndpointServiceParams,
      query: ApiModel.deleteGroupPrivateEndpointEndpointServiceQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Remove One Private Endpoint Service for One Provider',
        description:
          'Removes one private endpoint service from the specified project. This cloud service provider manages the private endpoint service that belongs to the project.',
        operationId: 'deleteGroupPrivateEndpointEndpointService',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupPrivateEndpointEndpointServiceEndpointParams,
      query: ApiModel.createGroupPrivateEndpointEndpointServiceEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        402: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Create One Private Endpoint for One Provider',
        description:
          'Creates one private endpoint for the specified cloud service provider. This cloud service provider manages the private endpoint service, which in turn manages the private endpoints for the project. To learn more about considerations, limitations, and prerequisites, see the MongoDB documentation for setting up a private endpoint.',
        operationId: 'createGroupPrivateEndpointEndpointServiceEndpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupPrivateEndpointEndpointServiceEndpointParams,
      query: ApiModel.getGroupPrivateEndpointEndpointServiceEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Return One Private Endpoint for One Provider',
        description:
          'Returns the connection state of the specified private endpoint. The private endpoint service manages this private endpoint which belongs to one project hosted from one cloud service provider.',
        operationId: 'getGroupPrivateEndpointEndpointServiceEndpoint',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/:cloudProvider/endpointService/:endpointServiceId/endpoint/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupPrivateEndpointEndpointServiceEndpointParams,
      query: ApiModel.deleteGroupPrivateEndpointEndpointServiceEndpointQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Remove One Private Endpoint for One Provider',
        description:
          'Removes one private endpoint from the specified project and private endpoint service, as managed by the specified cloud service provider. When the last private endpoint is removed from a given private endpoint service, that private endpoint service is also removed.',
        operationId: 'deleteGroupPrivateEndpointEndpointServiceEndpoint',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupPrivateEndpointEndpointServiceParams,
      query: ApiModel.createGroupPrivateEndpointEndpointServiceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Create One Private Endpoint Service for One Provider',
        description:
          "Creates one private endpoint service for the specified cloud service provider. This cloud service provider manages the private endpoint service for the project. When you create a private endpoint service, MongoDB Cloud creates a network container in the project for the cloud provider for which you create the private endpoint service if one doesn't already exist. To learn more about private endpoint terminology in MongoDB Cloud, see Private Endpoint Concepts.",
        operationId: 'createGroupPrivateEndpointEndpointService',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/endpointService/:endpointServiceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupPrivateEndpointEndpointServiceParams,
      query: ApiModel.updateGroupPrivateEndpointEndpointServiceQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Private Endpoint Services'],
        summary: 'Update One Private Endpoint Service for One Provider',
        description:
          'Updates the specified private endpoint service for the project. The cloud service provider manages the private endpoint service that belongs to the project.',
        operationId: 'updateGroupPrivateEndpointEndpointService',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupPrivateEndpointRegionalModeParams,
    query: ApiModel.getGroupPrivateEndpointRegionalModeQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Private Endpoint Services'],
      summary: 'Return Regionalized Private Endpoint Status',
      description:
        'Checks whether each region in the specified cloud service provider can create multiple private endpoints per region. The cloud service provider manages the private endpoint for the project.',
      operationId: 'getGroupPrivateEndpointRegionalMode',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/privateEndpoint/regionalMode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleGroupPrivateEndpointRegionalModeParams,
    query: ApiModel.toggleGroupPrivateEndpointRegionalModeQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Private Endpoint Services'],
      summary: 'Toggle Regionalized Private Endpoint Status',
      description:
        'Enables or disables the ability to create multiple private endpoints per region in all cloud service providers in one project. The cloud service provider manages the private endpoints for the project. Connection strings to existing multi-region and global sharded clusters change when you enable this setting. You must update your applications to use the new connection strings. This might cause downtime. Once enabled, you cannot create replica sets. To use this resource, all clusters in the deployment must be sharded clusters.',
      operationId: 'toggleGroupPrivateEndpointRegionalMode',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupPrivateEndpointServerlessInstanceEndpointParams,
      query: ApiModel.listGroupPrivateEndpointServerlessInstanceEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Serverless Private Endpoints'],
        summary: 'Return All Private Endpoints for One Serverless Instance',
        description:
          'Returns all private endpoints for one serverless instance. You must have at least the Project Read Only role for the project to successfully call this resource.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
        operationId: 'listGroupPrivateEndpointServerlessInstanceEndpoint',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupPrivateEndpointServerlessInstanceEndpointParams,
      query: ApiModel.createGroupPrivateEndpointServerlessInstanceEndpointQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Serverless Private Endpoints'],
        summary: 'Create One Private Endpoint for One Serverless Instance',
        description:
          "Creates one private endpoint for one serverless instance. \n\n A new endpoint won't be immediately available after creation.  Read the steps in the linked tutorial for detailed guidance.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.",
        operationId: 'createGroupPrivateEndpointServerlessInstanceEndpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupPrivateEndpointServerlessInstanceEndpointParams,
      query: ApiModel.getGroupPrivateEndpointServerlessInstanceEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Serverless Private Endpoints'],
        summary: 'Return One Private Endpoint for One Serverless Instance',
        description:
          'Return one private endpoint for one serverless instance. Identify this endpoint using its unique ID. You must have at least the Project Read Only role for the project to successfully call this resource.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
        operationId: 'getGroupPrivateEndpointServerlessInstanceEndpoint',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupPrivateEndpointServerlessInstanceEndpointParams,
      query: ApiModel.deleteGroupPrivateEndpointServerlessInstanceEndpointQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Serverless Private Endpoints'],
        summary: 'Remove One Private Endpoint for One Serverless Instance',
        description:
          'Remove one private endpoint from one serverless instance. \n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
        operationId: 'deleteGroupPrivateEndpointServerlessInstanceEndpoint',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/privateEndpoint/serverless/instance/:instanceName/endpoint/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupPrivateEndpointServerlessInstanceEndpointParams,
      query: ApiModel.updateGroupPrivateEndpointServerlessInstanceEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Serverless Private Endpoints'],
        summary: 'Update One Private Endpoint for One Serverless Instance',
        description:
          'Updates one private endpoint for one serverless instance. \n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
        operationId: 'updateGroupPrivateEndpointServerlessInstanceEndpoint',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/privateIpMode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyGroupPrivateIpModeParams,
    query: ApiModel.verifyGroupPrivateIpModeQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Verify Connect via Peering-Only Mode for One Project',
      description:
        'Verifies if someone set the specified project to **Connect via Peering Only** mode.',
      operationId: 'verifyGroupPrivateIpMode',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/privateIpMode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableGroupPrivateIpModePeeringParams,
    query: ApiModel.disableGroupPrivateIpModePeeringQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Network Peering'],
      summary: 'Disable Connect via Peering-Only Mode for One Project',
      description: 'Disables Connect via Peering Only mode for the specified project.',
      operationId: 'disableGroupPrivateIpModePeering',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupPrivateNetworkSettingEndpointIdsParams,
      query: ApiModel.listGroupPrivateNetworkSettingEndpointIdsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary:
          'Return All Federated Database Instance and Online Archive Private Endpoints in One Project',
        description:
          'Returns all private endpoints for Federated Database Instances and Online Archives in the specified project.',
        operationId: 'listGroupPrivateNetworkSettingEndpointIds',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupPrivateNetworkSettingEndpointIdParams,
      query: ApiModel.createGroupPrivateNetworkSettingEndpointIdQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary:
          'Create One Federated Database Instance and Online Archive Private Endpoint for One Project',
        description:
          "Adds one private endpoint for Federated Database Instances and Online Archives to the specified projects. If the endpoint ID already exists and the associated comment is unchanged, Atlas Data Federation makes no change to the endpoint ID list. If the endpoint ID already exists and the associated comment is changed, Atlas Data Federation updates the comment value only in the endpoint ID list. If the endpoint ID doesn't exist, Atlas Data Federation appends the new endpoint to the list of endpoints in the endpoint ID list. Each region has an associated service name for the various endpoints. For the latest list of supported regions and their service names, see the external documentation.",
        operationId: 'createGroupPrivateNetworkSettingEndpointId',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupPrivateNetworkSettingEndpointIdParams,
      query: ApiModel.getGroupPrivateNetworkSettingEndpointIdQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary:
          'Return One Federated Database Instance and Online Archive Private Endpoint in One Project',
        description:
          'Returns the specified private endpoint for Federated Database Instances or Online Archives in the specified project.',
        operationId: 'getGroupPrivateNetworkSettingEndpointId',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/privateNetworkSettings/endpointIds/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupPrivateNetworkSettingEndpointIdParams,
      query: ApiModel.deleteGroupPrivateNetworkSettingEndpointIdQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Data Federation'],
        summary:
          'Remove One Federated Database Instance and Online Archive Private Endpoint from One Project',
        description:
          'Removes one private endpoint for Federated Database Instances and Online Archives in the specified project.',
        operationId: 'deleteGroupPrivateNetworkSettingEndpointId',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/processes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupProcessesParams,
    query: ApiModel.listGroupProcessesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Monitoring and Logs'],
      summary: 'Return All MongoDB Processes in One Project',
      description:
        'Returns details of all processes for the specified project. A MongoDB process can be either a `mongod` or `mongos`.',
      operationId: 'listGroupProcesses',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/processes/:processId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupProcessParams,
    query: ApiModel.getGroupProcessQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Monitoring and Logs'],
      summary: 'Return One MongoDB Process by ID',
      description: 'Returns the processes for the specified host for the specified project.',
      operationId: 'getGroupProcess',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/:databaseName/:collectionName/collStats/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupProcessCollStatMeasurementsParams,
      query: ApiModel.listGroupProcessCollStatMeasurementsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Return Host-Level Query Latency',
        description:
          'Get a list of the Coll Stats Latency process-level measurements for the given namespace.',
        operationId: 'listGroupProcessCollStatMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/collStats/namespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessCollStatNamespacesParams,
      query: ApiModel.getGroupProcessCollStatNamespacesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Collection Level Metrics'],
        summary: 'Return Ranked Namespaces from One Host',
        description:
          'Return the subset of namespaces from the given process ranked by highest total execution time (descending) within the given time window.',
        operationId: 'getGroupProcessCollStatNamespaces',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/processes/:processId/databases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupProcessDatabasesParams,
    query: ApiModel.listGroupProcessDatabasesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Monitoring and Logs'],
      summary: 'Return Available Databases for One MongoDB Process',
      description:
        'Returns the list of databases running on the specified host for the specified project. `M0` free clusters, `M2`, `M5`, serverless, and Flex clusters have some operational limits. The MongoDB Cloud process must be a `mongod`.',
      operationId: 'listGroupProcessDatabases',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessDatabaseParams,
      query: ApiModel.getGroupProcessDatabaseQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return One Database for One MongoDB Process',
        description:
          'Returns one database running on the specified host for the specified project.',
        operationId: 'getGroupProcessDatabase',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/databases/:databaseName/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessDatabaseMeasurementsParams,
      query: ApiModel.getGroupProcessDatabaseMeasurementsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Measurements for One Database in One MongoDB Process',
        description:
          "Returns the measurements of one database for the specified host for the specified project. Returns the database's on-disk storage space based on the MongoDB `dbStats` command output. To calculate some metric series, Atlas takes the rate between every two adjacent points. For these metric series, the first data point has a null value because Atlas can't calculate a rate for the first data point given the query time range. Atlas retrieves database metrics every 20 minutes but reduces frequency when necessary to optimize database performance.",
        operationId: 'getGroupProcessDatabaseMeasurements',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/processes/:processId/disks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupProcessDisksParams,
    query: ApiModel.listGroupProcessDisksQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Monitoring and Logs'],
      summary: 'Return Available Disks for One MongoDB Process',
      description:
        'Returns the list of disks or partitions for the specified host for the specified project.',
      operationId: 'listGroupProcessDisks',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessDiskParams,
      query: ApiModel.getGroupProcessDiskQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Measurements for One Disk',
        description:
          'Returns measurement details for one disk or partition for the specified host for the specified project.',
        operationId: 'getGroupProcessDisk',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/disks/:partitionName/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessDiskMeasurementsParams,
      query: ApiModel.getGroupProcessDiskMeasurementsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Measurements of One Disk for One MongoDB Process',
        description:
          'Returns the measurements of one disk or partition for the specified host for the specified project. Returned value can be one of the following:\n- Throughput of I/O operations for the disk partition used for the MongoDB process\n- Percentage of time during which requests the partition issued and serviced\n- Latency per operation type of the disk partition used for the MongoDB process\n- Amount of free and used disk space on the disk partition used for the MongoDB process.',
        operationId: 'getGroupProcessDiskMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/measurements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupProcessMeasurementsParams,
      query: ApiModel.getGroupProcessMeasurementsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Monitoring and Logs'],
        summary: 'Return Measurements for One MongoDB Process',
        description:
          'Returns disk, partition, or host measurements per process for the specified host for the specified project. Returned value can be one of the following:\n- Throughput of I/O operations for the disk partition used for the MongoDB process\n- Percentage of time during which requests the partition issued and serviced\n- Latency per operation type of the disk partition used for the MongoDB process\n- Amount of free and used disk space on the disk partition used for the MongoDB process\n- Measurements for the host, such as CPU usage or number of I/O operations.',
        operationId: 'getGroupProcessMeasurements',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/namespaces',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupProcessPerformanceAdvisorNamespacesParams,
      query: ApiModel.listGroupProcessPerformanceAdvisorNamespacesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return All Namespaces for One Host',
        description:
          "Returns up to 20 namespaces for collections experiencing slow queries on the specified host. If you specify a secondary member of a replica set that hasn't received any database read operations, the endpoint doesn't return any namespaces.",
        operationId: 'listGroupProcessPerformanceAdvisorNamespaces',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/slowQueryLogs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupProcessPerformanceAdvisorSlowQueryLogsParams,
      query: ApiModel.listGroupProcessPerformanceAdvisorSlowQueryLogsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return Slow Queries',
        description:
          'Returns log lines for slow queries that the Performance Advisor and Query Profiler identified. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance. MongoDB Cloud bases the threshold for slow queries on the average time of operations on your cluster. This enables workload-relevant recommendations.',
        operationId: 'listGroupProcessPerformanceAdvisorSlowQueryLogs',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/processes/:processId/performanceAdvisor/suggestedIndexes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupProcessPerformanceAdvisorSuggestedIndexesParams,
      query: ApiModel.listGroupProcessPerformanceAdvisorSuggestedIndexesQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return All Suggested Indexes',
        description:
          'Returns the indexes that the Performance Advisor suggests. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance.',
        operationId: 'listGroupProcessPerformanceAdvisorSuggestedIndexes',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/pushBasedLogExport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupPushBasedLogExportParams,
    query: ApiModel.getGroupPushBasedLogExportQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Return One Push-Based Log Export Configuration in One Project',
      description:
        'Fetches the current project level settings for the push-based log export feature.',
      operationId: 'getGroupPushBasedLogExport',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/pushBasedLogExport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupPushBasedLogExportParams,
    query: ApiModel.createGroupPushBasedLogExportQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Create One Push-Based Log Export Configuration in One Project',
      description: 'Configures the project level settings for the push-based log export feature.',
      operationId: 'createGroupPushBasedLogExport',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/pushBasedLogExport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupPushBasedLogExportParams,
    query: ApiModel.deleteGroupPushBasedLogExportQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Disable Push-Based Log Export for One Project',
      description:
        'Disables the push-based log export feature by resetting the project level settings to its default configuration.',
      operationId: 'deleteGroupPushBasedLogExport',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/pushBasedLogExport', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupPushBasedLogExportParams,
    query: ApiModel.updateGroupPushBasedLogExportQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Update One Push-Based Log Export Configuration in One Project',
      description: 'Updates the project level settings for the push-based log export feature.',
      operationId: 'updateGroupPushBasedLogExport',
    },
  })
  .post(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:sampleDatasetId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.requestGroupSampleDatasetLoadParams,
      query: ApiModel.requestGroupSampleDatasetLoadQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Load Sample Dataset into One Cluster',
        description: 'Requests loading the MongoDB sample dataset into the specified cluster.',
        operationId: 'requestGroupSampleDatasetLoad',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/sampleDatasetLoad/:sampleDatasetId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupSampleDatasetLoadParams,
      query: ApiModel.getGroupSampleDatasetLoadQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Clusters'],
        summary: 'Return Status of Sample Dataset Load for One Cluster',
        description: 'Checks the progress of loading the sample dataset into one cluster.',
        operationId: 'getGroupSampleDatasetLoad',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/serverless', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupServerlessInstancesParams,
    query: ApiModel.listGroupServerlessInstancesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Serverless Instances'],
      summary: 'Return All Serverless Instances in One Project',
      description:
        'Returns details for all serverless instances in the specified project.\n\nThis endpoint also lists Flex clusters that were created using the [Create Serverless Instance](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Serverless-Instances/operation/createServerlessInstance) endpoint or former Serverless instances that have been migrated to Flex clusters, until January 15, 2026 after which this endpoint will begin returning an empty list. The endpoint will be removed entirely on January 15, 2027. Continuous backups are not supported and `serverlessContinuousBackupEnabled` will not take effect on these clusters. Please use the List Flex Clusters endpoint instead.',
      operationId: 'listGroupServerlessInstances',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupServerlessPerformanceAdvisorAutoIndexingParams,
      query: ApiModel.getGroupServerlessPerformanceAdvisorAutoIndexingQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Return Serverless Auto-Indexing Status',
        description:
          'Get whether the Serverless Auto Indexing feature is enabled. This endpoint returns a value for Flex clusters that were created with the Create Serverless Instance endpoint or Flex clusters that were migrated from Serverless instances. However, the value returned is not indicative of the Auto Indexing state as Auto Indexing is unavailable for Flex clusters. This endpoint will be sunset on January 22, 2026.',
        operationId: 'getGroupServerlessPerformanceAdvisorAutoIndexing',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serverless/:clusterName/performanceAdvisor/autoIndexing',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.setGroupServerlessPerformanceAdvisorAutoIndexingParams,
      query: ApiModel.setGroupServerlessPerformanceAdvisorAutoIndexingQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Performance Advisor'],
        summary: 'Set Serverless Auto-Indexing Status',
        description:
          'Set whether the Serverless Auto Indexing feature is enabled. This endpoint sets a value for Flex clusters that were created with the Create Serverless Instance endpoint or Flex clusters that were migrated from Serverless instances. However, the value returned is not indicative of the Auto Indexing state as Auto Indexing is unavailable for Flex clusters. This endpoint will be sunset on January 22, 2026.',
        operationId: 'setGroupServerlessPerformanceAdvisorAutoIndexing',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/serverless/:clusterName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupServerlessInstanceParams,
    query: ApiModel.getGroupServerlessInstanceQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Serverless Instances'],
      summary: 'Return One Serverless Instance from One Project',
      description:
        'Returns details for one serverless instance in the specified project.\n\nThis API can also be used on Flex clusters that were created with the [Create Serverless Instance](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Serverless-Instances/operation/createServerlessInstance) endpoint or Flex clusters that were migrated from Serverless instances. Continuous backups are not supported and `serverlessContinuousBackupEnabled` will not take effect on these clusters. This endpoint will be sunset on January 15, 2027. Please use the Get Flex Cluster endpoint instead.',
      operationId: 'getGroupServerlessInstance',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/serviceAccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupServiceAccountsParams,
    query: ApiModel.listGroupServiceAccountsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Return All Project Service Accounts',
      description:
        'Returns all Service Accounts for the specified Project. By default, system-managed Service Accounts are excluded. Set `includeSystemManaged=true` to include them.',
      operationId: 'listGroupServiceAccounts',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/serviceAccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupServiceAccountParams,
    query: ApiModel.createGroupServiceAccountQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Create One Project Service Account',
      description:
        'Creates one Service Account for the specified Project. The Service Account will automatically be added as an Organization Member to the Organization that the specified Project is a part of.',
      operationId: 'createGroupServiceAccount',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupServiceAccountParams,
    query: ApiModel.getGroupServiceAccountQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Return One Project Service Account',
      description: 'Returns one Service Account in the specified Project.',
      operationId: 'getGroupServiceAccount',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupServiceAccountParams,
    query: ApiModel.deleteGroupServiceAccountQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Remove One Project Service Account',
      description:
        'Removes the specified Service Account from the specified project. The Service Account will still be a part of the Organization it was created in, and the credentials will remain active until expired or manually revoked.',
      operationId: 'deleteGroupServiceAccount',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupServiceAccountParams,
    query: ApiModel.updateGroupServiceAccountQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Update One Project Service Account',
      description: 'Updates one Service Account in the specified Project.',
      operationId: 'updateGroupServiceAccount',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupServiceAccountAccessListParams,
      query: ApiModel.listGroupServiceAccountAccessListQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Return All Access List Entries for One Project Service Account',
        description:
          'Returns all access list entries that you configured for the specified Service Account for the project.',
        operationId: 'listGroupServiceAccountAccessList',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupServiceAccountAccessListParams,
      query: ApiModel.createGroupServiceAccountAccessListQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Add Access List Entries for One Project Service Account',
        description:
          'Add Access List Entries for the specified Service Account for the project. Resources require all API requests to originate from IP addresses on the API access list.',
        operationId: 'createGroupServiceAccountAccessList',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/accessList/:ipAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupServiceAccountAccessListEntryParams,
      query: ApiModel.deleteGroupServiceAccountAccessListEntryQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Remove One Access List Entry from One Project Service Account',
        description:
          'Removes the specified access list entry from the specified Service Account for the project. A Service Account cannot remove its own IP address from its access list.',
        operationId: 'deleteGroupServiceAccountAccessListEntry',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupServiceAccountSecretParams,
      query: ApiModel.createGroupServiceAccountSecretQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Create One Project Service Account Secret',
        description: 'Create a secret for the specified Service Account in the specified Project.',
        operationId: 'createGroupServiceAccountSecret',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/serviceAccounts/:clientId/secrets/:secretId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupServiceAccountSecretParams,
      query: ApiModel.deleteGroupServiceAccountSecretQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Delete One Project Service Account Secret',
        description: 'Deletes the specified Service Account secret.',
        operationId: 'deleteGroupServiceAccountSecret',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupSettingsParams,
    query: ApiModel.getGroupSettingsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return Project Settings',
      description: "Returns details about the specified project's settings.",
      operationId: 'getGroupSettings',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupSettingsParams,
    query: ApiModel.updateGroupSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update Project Settings',
      description:
        'Updates the settings of the specified project. You can update any of the options available. MongoDB cloud only updates the options provided in the request.',
      operationId: 'updateGroupSettings',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/standbyLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupStandbyLinksParams,
    query: ApiModel.listGroupStandbyLinksQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 404: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Standby Links'],
      summary: 'Return All Standby Links for One Project',
      description:
        'Returns all standby links for the specified project. Each standby link represents a disaster recovery relationship between an active cluster and a standby cluster.',
      operationId: 'listGroupStandbyLinks',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/standbyLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupStandbyLinkParams,
    query: ApiModel.createGroupStandbyLinkQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Standby Links'],
      summary: 'Create Standby Link',
      description:
        'Creates a disaster recovery standby link between an active cluster and a standby cluster. Both clusters must not already be part of a standby link system and must be single-region clusters.',
      operationId: 'createGroupStandbyLink',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupStandbyLinkParams,
    query: ApiModel.getGroupStandbyLinkQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Standby Links'],
      summary: 'Return One Standby Link',
      description:
        'Returns detailed information about a specific standby link including status, group ID, and cluster unique IDs.',
      operationId: 'getGroupStandbyLink',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupStandbyLinkParams,
    query: ApiModel.deleteGroupStandbyLinkQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Standby Links'],
      summary: 'Delete Standby Link',
      description:
        'Terminates an existing standby link and converts the active and standby clusters back to regular clusters.',
      operationId: 'deleteGroupStandbyLink',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupStandbyLinkFailoversParams,
      query: ApiModel.listGroupStandbyLinkFailoversQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Standby Links'],
        summary: 'Return All Standby Link Failovers',
        description:
          'Returns all failover operations for the specified standby link. Each failover represents a planned or unplanned process to promote a standby cluster to an active cluster.',
        operationId: 'listGroupStandbyLinkFailovers',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupStandbyLinkFailoverParams,
      query: ApiModel.createGroupStandbyLinkFailoverQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        500: 'ApiError',
        503: 'ApiError',
      },
      detail: {
        tags: ['Standby Links'],
        summary: 'Create Standby Link Failover',
        description:
          'Creates a new failover operation to promote a standby cluster or reverse cluster roles. The standby link must be in ACTIVE status to initiate a failover.',
        operationId: 'createGroupStandbyLinkFailover',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/standbyLinks/:standbyLinkId/failovers/:failoverId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStandbyLinkFailoverParams,
      query: ApiModel.getGroupStandbyLinkFailoverQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Standby Links'],
        summary: 'Return One Standby Link Failover',
        description:
          'Returns the current status and details of a specific failover operation for a standby link.',
        operationId: 'getGroupStandbyLinkFailover',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/streams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupStreamWorkspacesParams,
    query: ApiModel.listGroupStreamWorkspacesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return All Stream Workspaces in One Project',
      description: 'Returns all stream workspaces for the specified project.',
      operationId: 'listGroupStreamWorkspaces',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/streams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupStreamWorkspaceParams,
    query: ApiModel.createGroupStreamWorkspaceQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Create One Stream Workspace',
      description: 'Creates one stream workspace in the specified project.',
      operationId: 'createGroupStreamWorkspace',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/streams/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupStreamWorkspaceParams,
    query: ApiModel.getGroupStreamWorkspaceQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return One Stream Workspace',
      description: 'Returns the details of one stream workspace within the specified project.',
      operationId: 'getGroupStreamWorkspace',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/streams/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteGroupStreamWorkspaceParams,
    query: ApiModel.deleteGroupStreamWorkspaceQuery,
    response: {
      202: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Delete One Stream Workspace',
      description: 'Delete one stream workspace in the specified project.',
      operationId: 'deleteGroupStreamWorkspace',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/streams/:tenantName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupStreamWorkspaceParams,
    query: ApiModel.updateGroupStreamWorkspaceQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Update One Stream Workspace',
      description: 'Update one stream workspace in the specified project.',
      operationId: 'updateGroupStreamWorkspace',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/streams/:tenantName/auditLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadGroupStreamAuditLogsParams,
    query: ApiModel.downloadGroupStreamAuditLogsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Download Audit Logs for One Atlas Stream Processing Workspace',
      description:
        'Downloads the audit logs for the specified Atlas Streams Processing workspace or stream processor. By default, logs cover periods of 30 days. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
      operationId: 'downloadGroupStreamAuditLogs',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/streams/:tenantName/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupStreamConnectionsParams,
    query: ApiModel.listGroupStreamConnectionsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return All Connections of the Stream Workspaces',
      description: 'Returns all connections of the stream workspace for the specified project.',
      operationId: 'listGroupStreamConnections',
    },
  })
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupStreamConnectionParams,
      query: ApiModel.createGroupStreamConnectionQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Create One Stream Connection',
        description: 'Creates one connection for a stream workspace in the specified project.',
        operationId: 'createGroupStreamConnection',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStreamConnectionParams,
      query: ApiModel.getGroupStreamConnectionQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return One Stream Connection',
        description:
          'Returns the details of one stream connection within the specified stream workspace.',
        operationId: 'getGroupStreamConnection',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamConnectionParams,
      query: ApiModel.deleteGroupStreamConnectionQuery,
      response: {
        202: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Delete One Stream Connection',
        description: 'Delete one connection of the specified stream workspace.',
        operationId: 'deleteGroupStreamConnection',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupStreamConnectionParams,
      query: ApiModel.updateGroupStreamConnectionQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Update One Stream Connection',
        description:
          'Update one connection for the specified stream workspace in the specified project.',
        operationId: 'updateGroupStreamConnection',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupStreamConnectionFailoverConnectionsParams,
      query: ApiModel.listGroupStreamConnectionFailoverConnectionsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return All Stream Failover Connections',
        description:
          'Returns all failover connections for the specified connection in a stream workspace.',
        operationId: 'listGroupStreamConnectionFailoverConnections',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupStreamConnectionFailoverConnectionParams,
      query: ApiModel.createGroupStreamConnectionFailoverConnectionQuery,
      response: {
        201: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Create One Failover Stream Connection',
        description:
          'Creates one failover connection for a stream workspace in the specified project.',
        operationId: 'createGroupStreamConnectionFailoverConnection',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStreamConnectionFailoverConnectionParams,
      query: ApiModel.getGroupStreamConnectionFailoverConnectionQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return One Stream Failover Connection',
        description: 'Get one failover connection of the specified stream workspace.',
        operationId: 'getGroupStreamConnectionFailoverConnection',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamConnectionFailoverConnectionParams,
      query: ApiModel.deleteGroupStreamConnectionFailoverConnectionQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Delete One Stream Failover Connection',
        description: 'Delete one failover connection of the specified stream workspace.',
        operationId: 'deleteGroupStreamConnectionFailoverConnection',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/connections/:connectionName/failoverConnections/:failoverConnectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupStreamConnectionFailoverConnectionParams,
      query: ApiModel.updateGroupStreamConnectionFailoverConnectionQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Update One Stream Failover Connection',
        description: 'Update one failover connection of the specified stream workspace.',
        operationId: 'updateGroupStreamConnectionFailoverConnection',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/streams/:tenantName/processor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupStreamProcessorParams,
    query: ApiModel.createGroupStreamProcessorQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Create One Stream Processor',
      description: 'Create one Stream Processor within the specified stream workspace.',
      operationId: 'createGroupStreamProcessor',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStreamProcessorParams,
      query: ApiModel.getGroupStreamProcessorQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return One Stream Processor',
        description: 'Get one Stream Processor within the specified stream workspace.',
        operationId: 'getGroupStreamProcessor',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamProcessorParams,
      query: ApiModel.deleteGroupStreamProcessorQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Delete One Stream Processor',
        description: 'Delete a Stream Processor within the specified stream workspace.',
        operationId: 'deleteGroupStreamProcessor',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/:tenantName/processor/:processorName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupStreamProcessorParams,
      query: ApiModel.updateGroupStreamProcessorQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Update One Stream Processor',
        description: 'Modify one existing Stream Processor within the specified stream workspace.',
        operationId: 'updateGroupStreamProcessor',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/streams/:tenantName/processors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupStreamProcessorsParams,
    query: ApiModel.getGroupStreamProcessorsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return All Stream Processors in One Stream Workspace',
      description:
        'Returns all Stream Processors within the specified stream workspace, including information on which processors are failover-eligible.',
      operationId: 'getGroupStreamProcessors',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/streams/accountDetails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupStreamAccountDetailsParams,
    query: ApiModel.getGroupStreamAccountDetailsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return Account ID and VPC ID for One Project and Region',
      description: 'Returns the Account ID, and the VPC ID for the group and region specified.',
      operationId: 'getGroupStreamAccountDetails',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/streams/activeVpcPeeringConnections',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupStreamActiveVpcPeeringConnectionsParams,
      query: ApiModel.listGroupStreamActiveVpcPeeringConnectionsQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return All Active Incoming VPC Peering Connections',
        description: 'Returns a list of active incoming VPC Peering Connections.',
        operationId: 'listGroupStreamActiveVpcPeeringConnections',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/streams/privateLinkConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupStreamPrivateLinkConnectionsParams,
    query: ApiModel.listGroupStreamPrivateLinkConnectionsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return All Private Link Connections',
      description: 'Returns all Private Link connections for the specified project.',
      operationId: 'listGroupStreamPrivateLinkConnections',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/streams/privateLinkConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createGroupStreamPrivateLinkConnectionParams,
    query: ApiModel.createGroupStreamPrivateLinkConnectionQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Create One Private Link Connection',
      description: 'Creates one Private Link in the specified project.',
      operationId: 'createGroupStreamPrivateLinkConnection',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStreamPrivateLinkConnectionParams,
      query: ApiModel.getGroupStreamPrivateLinkConnectionQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return One Private Link Connection',
        description: 'Returns the details of one Private Link connection within the project.',
        operationId: 'getGroupStreamPrivateLinkConnection',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamPrivateLinkConnectionParams,
      query: ApiModel.deleteGroupStreamPrivateLinkConnectionQuery,
      response: {
        202: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Delete One Private Link Connection',
        description: 'Deletes one Private Link in the specified project.',
        operationId: 'deleteGroupStreamPrivateLinkConnection',
      },
    },
  )
  .patch(
    '/api/atlas/v2/groups/:groupId/streams/privateLinkConnections/:connectionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateGroupStreamPrivateLinkConnectionParams,
      query: ApiModel.updateGroupStreamPrivateLinkConnectionQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Update One Private Link Connection',
        description: 'Updates one Private Link connection in the specified project.',
        operationId: 'updateGroupStreamPrivateLinkConnection',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupStreamVpcPeeringConnectionsParams,
    query: ApiModel.listGroupStreamVpcPeeringConnectionsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Return All VPC Peering Connections',
      description: 'Returns a list of incoming VPC Peering Connections.',
      operationId: 'listGroupStreamVpcPeeringConnections',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/streams/vpcPeeringConnections/:id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamVpcPeeringConnectionParams,
      query: ApiModel.deleteGroupStreamVpcPeeringConnectionQuery,
      response: {
        202: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Delete One VPC Peering Connection',
        description: 'Deletes an incoming VPC Peering connection.',
        operationId: 'deleteGroupStreamVpcPeeringConnection',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/streams:withSampleConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.withGroupStreamSampleConnectionsParams,
    query: ApiModel.withGroupStreamSampleConnectionsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Streams'],
      summary: 'Create One Stream Workspace with Sample Connections',
      description: 'Creates one stream workspace in the specified project with sample connections.',
      operationId: 'withGroupStreamSampleConnections',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listGroupStreamsWorkspacePrivateEndpointsParams,
      query: ApiModel.listGroupStreamsWorkspacePrivateEndpointsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return All Workspace Private Endpoints for Atlas Stream Processing',
        description:
          'Returns all private endpoints registered for Atlas Stream Processing in the specified project.',
        operationId: 'listGroupStreamsWorkspacePrivateEndpoints',
      },
    },
  )
  .post(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createGroupStreamsWorkspacePrivateEndpointParams,
      query: ApiModel.createGroupStreamsWorkspacePrivateEndpointQuery,
      response: {
        202: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Create One Workspace Private Endpoint for Atlas Stream Processing',
        description:
          'Registers one VPC endpoint for Atlas Stream Processing in the specified project.',
        operationId: 'createGroupStreamsWorkspacePrivateEndpoint',
      },
    },
  )
  .get(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupStreamsWorkspacePrivateEndpointParams,
      query: ApiModel.getGroupStreamsWorkspacePrivateEndpointQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Return One Workspace Private Endpoint for Atlas Stream Processing',
        description:
          'Returns one private endpoint registered for Atlas Stream Processing in the specified project.',
        operationId: 'getGroupStreamsWorkspacePrivateEndpoint',
      },
    },
  )
  .delete(
    '/api/atlas/v2/groups/:groupId/streamsWorkspacePrivateEndpoints/:endpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupStreamsWorkspacePrivateEndpointParams,
      query: ApiModel.deleteGroupStreamsWorkspacePrivateEndpointQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Streams'],
        summary: 'Remove One Workspace Private Endpoint for Atlas Stream Processing',
        description:
          'Removes one private endpoint registered for Atlas Stream Processing in the specified project.',
        operationId: 'deleteGroupStreamsWorkspacePrivateEndpoint',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupTeamsParams,
    query: ApiModel.listGroupTeamsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Return All Teams in One Project',
      description:
        'Returns all teams to which the authenticated user has access in the project specified using its unique 24-hexadecimal digit identifier. All members of the team share the same project access.',
      operationId: 'listGroupTeams',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addGroupTeamsParams,
    query: ApiModel.addGroupTeamsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add Multiple Teams to One Project',
      description:
        'Adds multiple teams to the specified project. All members of a team share the same project access. MongoDB Cloud limits the number of users to a maximum of 100 teams per project and a maximum of 250 teams per organization.',
      operationId: 'addGroupTeams',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupTeamParams,
    query: ApiModel.getGroupTeamQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Return One Team in One Project',
      description:
        'Returns one team to which the authenticated user has access in the project specified using its unique 24-hexadecimal digit identifier. All members of the team share the same project access.',
      operationId: 'getGroupTeam',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeGroupTeamParams,
    query: ApiModel.removeGroupTeamQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove One Team from One Project',
      description:
        'Removes one team specified using its unique 24-hexadecimal digit identifier from the project specified using its unique 24-hexadecimal digit identifier.',
      operationId: 'removeGroupTeam',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupTeamParams,
    query: ApiModel.updateGroupTeamQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update Team Roles in One Project',
      description:
        'Updates the project roles assigned to the specified team. You can grant team roles for specific projects and grant project access roles to users in the team. All members of the team share the same project access.',
      operationId: 'updateGroupTeam',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/userSecurity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupUserSecurityParams,
    query: ApiModel.getGroupUserSecurityQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['LDAP Configuration'],
      summary: 'Return LDAP or X.509 Configuration',
      description: 'Returns the current LDAP configuration for the specified project.',
      operationId: 'getGroupUserSecurity',
    },
  })
  .patch('/api/atlas/v2/groups/:groupId/userSecurity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupUserSecurityParams,
    query: ApiModel.updateGroupUserSecurityQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['LDAP Configuration'],
      summary: 'Update LDAP or X.509 Configuration',
      description:
        'Edits the LDAP configuration for the specified project.\n\nUpdating this configuration triggers a rolling restart of the database.',
      operationId: 'updateGroupUserSecurity',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/userSecurity/customerX509', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableGroupUserSecurityCustomerX509Params,
    query: ApiModel.disableGroupUserSecurityCustomerX509Query,
    response: {
      202: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['X.509 Authentication'],
      summary: 'Disable Customer-Managed X.509',
      description:
        'Clears the customer-managed X.509 settings on a project, including the uploaded Certificate Authority, which disables self-managed X.509.\n\n Updating this configuration triggers a rolling restart of the database. You must have the Project Owner role to use this endpoint.',
      operationId: 'disableGroupUserSecurityCustomerX509',
    },
  })
  .delete(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/userToDNMapping',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteGroupUserSecurityLdapUserToDnMappingParams,
      query: ApiModel.deleteGroupUserSecurityLdapUserToDnMappingQuery,
      response: {
        202: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['LDAP Configuration'],
        summary: 'Remove LDAP User to DN Mapping',
        description:
          'Removes the current LDAP Distinguished Name mapping captured in the ``userToDNMapping`` document from the LDAP configuration for the specified project.',
        operationId: 'deleteGroupUserSecurityLdapUserToDnMapping',
      },
    },
  )
  .post('/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyGroupUserSecurityLdapParams,
    query: ApiModel.verifyGroupUserSecurityLdapQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['LDAP Configuration'],
      summary: 'Verify LDAP Configuration in One Project',
      description: 'Verifies the LDAP configuration for the specified project.',
      operationId: 'verifyGroupUserSecurityLdap',
    },
  })
  .get(
    '/api/atlas/v2/groups/:groupId/userSecurity/ldap/verify/:requestId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getGroupUserSecurityLdapVerifyParams,
      query: ApiModel.getGroupUserSecurityLdapVerifyQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['LDAP Configuration'],
        summary: 'Return Status of LDAP Configuration Verification in One Project',
        description:
          'Returns the status of one request to verify one LDAP configuration for the specified project.',
        operationId: 'getGroupUserSecurityLdapVerify',
      },
    },
  )
  .get('/api/atlas/v2/groups/:groupId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listGroupUsersParams,
    query: ApiModel.listGroupUsersQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return All MongoDB Cloud Users in One Project',
      description:
        'Returns details about the pending and active MongoDB Cloud users associated with the specified project. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
      operationId: 'listGroupUsers',
    },
  })
  .post('/api/atlas/v2/groups/:groupId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addGroupUsersParams,
    query: ApiModel.addGroupUsersQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Add One MongoDB Cloud User to One Project',
      description:
        "Adds one MongoDB Cloud user to one project. \n- If the user has a pending invitation to join the project's organization, MongoDB Cloud modifies it and grants project access. \n- If the user doesn't have an invitation to join the organization, MongoDB Cloud sends a new invitation that grants the user organization and project access. \n- If the user is already active in the project's organization, MongoDB Cloud grants access to the project. \n- Replaces `INVITATION_EXPIRED` and `INVITATION_REJECTED` user with the same email. A conflict, if and only if, there is an existing `PENDING` or `ACTIVE` user. \n",
      operationId: 'addGroupUsers',
    },
  })
  .get('/api/atlas/v2/groups/:groupId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupUserParams,
    query: ApiModel.getGroupUserQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return One MongoDB Cloud User in One Project',
      description:
        'Returns information about the specified MongoDB Cloud user within the context of the specified project. \n\n**Note**: You can only use this resource to fetch information about MongoDB Cloud human users. To return information about an API Key, use the [Return One Organization API Key](#tag/Programmatic-API-Keys/operation/getApiKey) endpoint.\n\n**Note**: This resource does not return information about pending users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.',
      operationId: 'getGroupUser',
    },
  })
  .delete('/api/atlas/v2/groups/:groupId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeGroupUserParams,
    query: ApiModel.removeGroupUserQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Remove One MongoDB Cloud User from One Project',
      description:
        'Removes one MongoDB Cloud user from the specified project. You can remove an active user or a user that has not yet accepted the invitation to join the organization.\n\n**Note**: This resource cannot be used to remove pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To remove pending or active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users can be removed.',
      operationId: 'removeGroupUser',
    },
  })
  .put('/api/atlas/v2/groups/:groupId/users/:userId/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateGroupUserRolesParams,
    query: ApiModel.updateGroupUserRolesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update Project Roles for One MongoDB Cloud User',
      description:
        'Updates the roles of the specified user in the specified project. To specify the user to update, provide the unique 24-hexadecimal digit string that identifies the user in the specified project.',
      operationId: 'updateGroupUserRoles',
    },
  })
  .get('/api/atlas/v2/groups/byName/:groupName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getGroupByNameParams,
    query: ApiModel.getGroupByNameQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Return One Project by Name',
      description:
        'Returns details about the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
      operationId: 'getGroupByName',
    },
  })
  .get('/api/atlas/v2/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listOrgsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return All Organizations',
      description:
        'Returns all organizations to which the requesting Service Account or API Key has access.',
      operationId: 'listOrgs',
    },
  })
  .post('/api/atlas/v2/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createOrgQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create One Organization',
      description:
        "Creates one organization in MongoDB Cloud and links it to the requesting Service Account's or API Key's organization. The requesting Service Account's or API Key's organization must be a paying organization. To learn more, see Configure a Paying Organization in the MongoDB Atlas documentation. Optionally, if `federationSettingsId` is provided, the new Organization will be linked to the federation. The requesting Service Account or API Key must be an Organization Owner in the federation.",
      operationId: 'createOrg',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgParams,
    query: ApiModel.getOrgQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return One Organization',
      description:
        'Returns one organization to which the requesting Service Account or API Key has access.',
      operationId: 'getOrg',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgParams,
    query: ApiModel.deleteOrgQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      402: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove One Organization',
      description:
        'Removes one specified organization. MongoDB Cloud imposes the following limits on this resource:\n\n - Organizations with active projects cannot be removed.\n - All projects in the organization must be removed before you can remove the organization.',
      operationId: 'deleteOrg',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgParams,
    query: ApiModel.updateOrgQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update One Organization',
      description: 'Updates one organization.',
      operationId: 'updateOrg',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/activityFeed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgActivityFeedParams,
    query: ApiModel.getOrgActivityFeedQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Activity Feed'],
      summary: 'Return Pre-Filtered Activity Feed Link for One Organization',
      description:
        'Returns a pre-filtered activity feed link for the specified organization based on the provided date range and event types. The returned link can be shared and opened to view the activity feed with the same filters applied.',
      operationId: 'getOrgActivityFeed',
    },
  })
  .get(
    '/api/atlas/v2/orgs/:orgId/aiModelApiClouds/:cloud/geographies/:geography/modelGroupNames/:modelGroupName/rateLimits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getOrgAiModelApiCloudGeographyModelGroupNameRateLimitsParams,
      query: ApiModel.getOrgAiModelApiCloudGeographyModelGroupNameRateLimitsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['AI Model Rate Limits'],
        summary: 'Return Single AI Model Rate Limit for One Organization',
        description: 'Retrieve a single scoped AI model rate limit for the given organization.',
        operationId: 'getOrgAiModelApiCloudGeographyModelGroupNameRateLimits',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/aiModelApiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgAiModelApiKeysParams,
    query: ApiModel.listOrgAiModelApiKeysQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Return AI Model API Keys for One Organization',
      description: 'Retrieve AI model API keys for the given organization.',
      operationId: 'listOrgAiModelApiKeys',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/aiModelApiKeys/:apiKeyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAiModelApiKeyParams,
    query: ApiModel.getOrgAiModelApiKeyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model API Keys'],
      summary: 'Return Single AI Model API Key for One Organization',
      description: 'Retrieve a single AI model API key for the given organization.',
      operationId: 'getOrgAiModelApiKey',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/aiModelApiRateLimits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAiModelApiRateLimitsParams,
    query: ApiModel.getOrgAiModelApiRateLimitsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['AI Model Rate Limits'],
      summary: 'Return AI Model Rate Limits for One Organization',
      description: 'Retrieve AI model rate limits for the given organization.',
      operationId: 'getOrgAiModelApiRateLimits',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/apiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgApiKeysParams,
    query: ApiModel.listOrgApiKeysQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Return All Organization API Keys',
      description:
        "Returns all organization API keys for the specified organization. The organization API keys grant programmatic access to an organization. You can't use the API key to log into MongoDB Cloud through the console.",
      operationId: 'listOrgApiKeys',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/apiKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgApiKeyParams,
    query: ApiModel.createOrgApiKeyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Create One Organization API Key',
      description:
        "Creates one API key for the specified organization. An organization API key grants programmatic access to an organization. You can't use the API key to log into the console.",
      operationId: 'createOrgApiKey',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgApiKeyParams,
    query: ApiModel.getOrgApiKeyQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Return One Organization API Key',
      description:
        "Returns one organization API key. The organization API keys grant programmatic access to an organization. You can't use the API key to log into MongoDB Cloud through the user interface.",
      operationId: 'getOrgApiKey',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgApiKeyParams,
    query: ApiModel.deleteOrgApiKeyQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Remove One Organization API Key',
      description:
        'Removes one organization API key from the specified organization. When you remove an API key from an organization, MongoDB Cloud also removes that key from any projects that use that key.',
      operationId: 'deleteOrgApiKey',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgApiKeyParams,
    query: ApiModel.updateOrgApiKeyQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Update One Organization API Key',
      description:
        'Updates one organization API key in the specified organization. The organization API keys  grant programmatic access to an organization.',
      operationId: 'updateOrgApiKey',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgApiKeyAccessListEntriesParams,
    query: ApiModel.listOrgApiKeyAccessListEntriesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Return All Access List Entries for One Organization API Key',
      description:
        'Returns all access list entries that you configured for the specified organization API key.',
      operationId: 'listOrgApiKeyAccessListEntries',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgApiKeyAccessListEntryParams,
    query: ApiModel.createOrgApiKeyAccessListEntryQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Programmatic API Keys'],
      summary: 'Create One Access List Entry for One Organization API Key',
      description:
        'Creates the access list entries for the specified organization API key. Resources require all API requests originate from IP addresses on the API access list.',
      operationId: 'createOrgApiKeyAccessListEntry',
    },
  })
  .get(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getOrgApiKeyAccessListEntryParams,
      query: ApiModel.getOrgApiKeyAccessListEntryQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Programmatic API Keys'],
        summary: 'Return One Access List Entry for One Organization API Key',
        description:
          'Returns one access list entry for the specified organization API key. Resources require  all API requests originate from IP addresses on the API access list.',
        operationId: 'getOrgApiKeyAccessListEntry',
      },
    },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/apiKeys/:apiUserId/accessList/:ipAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgApiKeyAccessListEntryParams,
      query: ApiModel.deleteOrgApiKeyAccessListEntryQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Programmatic API Keys'],
        summary: 'Remove One Access List Entry for One Organization API Key',
        description:
          'Removes the specified access list entry from the specified organization API key. Resources require all API requests originate from the IP addresses on the API access list. In addition, you cannot remove the requesting IP address from the requesting organization API key.',
        operationId: 'deleteOrgApiKeyAccessListEntry',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/associatedInvoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgAssociatedInvoicesParams,
    query: ApiModel.getOrgAssociatedInvoicesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return Associated Invoices',
      description:
        'Returns a list of invoice IDs for the specified organization and month/year. Optionally includes invoices from linked organizations.',
      operationId: 'getOrgAssociatedInvoices',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgBillingCostExplorerUsageProcessParams,
    query: ApiModel.createOrgBillingCostExplorerUsageProcessQuery,
    response: {
      202: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Create One Cost Explorer Query Process',
      description:
        'Creates a query process within the Cost Explorer for the given parameters. A token is returned that can be used to poll the status of the query and eventually retrieve the results.',
      operationId: 'createOrgBillingCostExplorerUsageProcess',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/billing/costExplorer/usage/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgBillingCostExplorerUsageParams,
    query: ApiModel.getOrgBillingCostExplorerUsageQuery,
    response: {
      102: t.Void(),
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return Usage Details for One Cost Explorer Query',
      description:
        "Returns the usage details for a Cost Explorer query, if the query is finished and the data is ready to be viewed. If the data is not ready, a 'processing' response will indicate that another request should be sent later to view the data.",
      operationId: 'getOrgBillingCostExplorerUsage',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/delegationSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgDelegationSettingsParams,
    query: ApiModel.getOrgDelegationSettingsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return Delegation Settings for One Organization',
      description: 'Returns the delegation settings for the specified organization.',
      operationId: 'getOrgDelegationSettings',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/delegationSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgDelegationSettingsParams,
    query: ApiModel.updateOrgDelegationSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Delegation Settings for One Organization',
      description:
        'Updates the delegation settings for the specified organization. Only fields present in the request body are updated; omitted fields retain their current values.',
      operationId: 'updateOrgDelegationSettings',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgEventsParams,
    query: ApiModel.listOrgEventsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Return Events from One Organization',
      description:
        'Returns events for the specified organization. Events identify significant database, billing, or security activities or status changes. \n\nThis resource remains under revision and may change.',
      operationId: 'listOrgEvents',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/events/:eventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgEventParams,
    query: ApiModel.getOrgEventQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Return One Event from One Organization',
      description:
        'Returns one event for the specified organization. Events identify significant database, billing, or security activities or status changes. Use the Return Events from One Organization endpoint to retrieve all events to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
      operationId: 'getOrgEvent',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/federationSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgFederationSettingsParams,
    query: ApiModel.getOrgFederationSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Federated Authentication'],
      summary: 'Return Federation Settings for One Organization',
      description:
        'Returns information about the federation settings for the specified organization.',
      operationId: 'getOrgFederationSettings',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgGroupsParams,
    query: ApiModel.getOrgGroupsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return All Projects in One Organization',
      description:
        'Returns multiple projects in the specified organization. Each organization can have multiple projects. Use projects to:\n\n- Isolate different environments, such as development, test, or production environments, from each other.\n- Associate different MongoDB Cloud users or teams with different environments, or give different permission to MongoDB Cloud users in different environments.\n- Maintain separate cluster security configurations.\n- Create different alert settings.',
      operationId: 'getOrgGroups',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgInvitesParams,
    query: ApiModel.listOrgInvitesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return All Invitations in One Organization',
      description:
        'Returns all pending invitations to the specified organization. \n\n**Note**: Invitation management APIs are deprecated. Use Return All MongoDB Cloud Users in One Organization and filter by `orgMembershipStatus` to return all pending users.',
      operationId: 'listOrgInvites',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgInviteParams,
    query: ApiModel.createOrgInviteQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create Invitation for One MongoDB Cloud User in One Organization',
      description:
        'Invites one MongoDB Cloud user to join the specified organization. The user must accept the invitation to access information within the specified organization.\n\n**Note**: Invitation management APIs are deprecated. Use Add One MongoDB Cloud User to One Organization to invite a user.',
      operationId: 'createOrgInvite',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/invites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgInvitesParams,
    query: ApiModel.updateOrgInvitesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update One Invitation in One Organization',
      description:
        'Updates the details of one pending invitation to the specified organization. To specify which invitation, provide the username of the invited user. \n\n**Note**:  Invitation management are deprecated. Use Update One MongoDB Cloud User in One Organization to update a pending user.',
      operationId: 'updateOrgInvites',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInviteParams,
    query: ApiModel.getOrgInviteQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return One Invitation in One Organization by Invitation ID',
      description:
        'Returns the details of one pending invitation to the specified organization.\n\n**Note**: Invitation management APIs are deprecated. Use Return One MongoDB Cloud User in One Organization to return a pending user.',
      operationId: 'getOrgInvite',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgInviteParams,
    query: ApiModel.deleteOrgInviteQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove One Invitation from One Organization',
      description:
        "Cancels one pending invitation sent to the specified MongoDB Cloud user to join an organization. You can't cancel an invitation that the user accepted.\n\n**Note**: Invitation management APIs are deprecated. Use Remove One MongoDB Cloud User From One Organization to remove a pending user.",
      operationId: 'deleteOrgInvite',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/invites/:invitationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgInviteByIdParams,
    query: ApiModel.updateOrgInviteByIdQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update One Invitation in One Organization by Invitation ID',
      description:
        'Updates the details of one pending invitation to the specified organization. To specify which invitation, provide the unique identification string for that invitation. Use the Return All Organization Invitations endpoint to retrieve IDs for all pending organization invitations. \n\n**Note**: Invitation management APIs are deprecated. Use Update One MongoDB Cloud User in One Organization to update a pending user.',
      operationId: 'updateOrgInviteById',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgInvoicesParams,
    query: ApiModel.listOrgInvoicesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return All Invoices for One Organization',
      description:
        "Returns all invoices that MongoDB issued to the specified organization. This list includes all invoices regardless of invoice status. If you have a cross-organization setup, you can view linked invoices if you have the Organization Billing Admin or Organization Owner role.\nTo compute the total owed amount of the invoices - sum up total owed of each invoice. It could be computed as a sum of owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
      operationId: 'listOrgInvoices',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invoices/:invoiceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInvoiceParams,
    query: ApiModel.getOrgInvoiceQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return One Invoice for One Organization',
      description:
        "Returns one invoice that MongoDB issued to the specified organization. A unique 24-hexadecimal digit string identifies the invoice. You can choose to receive this invoice in JSON or CSV format. If you have a cross-organization setup, you can query for a linked invoice if you have the Organization Billing Admin or Organization Owner role.\nTo compute the total owed amount of the invoice - sum up total owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
      operationId: 'getOrgInvoice',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/csv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInvoiceCsvParams,
    query: ApiModel.getOrgInvoiceCsvQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return One Invoice as CSV for One Organization',
      description:
        "Returns one invoice that MongoDB issued to the specified organization in CSV format. A unique 24-hexadecimal digit string identifies the invoice. If you have a cross-organization setup, you can query for a linked invoice if you have the Organization Billing Admin or Organization Owner Role.\n To compute the total owed amount of the invoice - sum up total owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
      operationId: 'getOrgInvoiceCsv',
    },
  })
  .get(
    '/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/lineItems:search',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.searchOrgInvoiceLineItemsParams,
      query: ApiModel.searchOrgInvoiceLineItemsQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Invoices'],
        summary: 'Return All Line Items for One Invoice by Invoice ID',
        description:
          'Query the `lineItems` of the specified invoice and return the result JSON. A unique 24-hexadecimal digit string identifies the invoice.',
        operationId: 'searchOrgInvoiceLineItems',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgInvoiceReportsParams,
    query: ApiModel.listOrgInvoiceReportsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return All Invoice Reports for One Invoice',
      description:
        'Returns all unexpired reports for the specified invoice, newest first. Listed reports never include a download URL; retrieve a single report to obtain one.',
      operationId: 'listOrgInvoiceReports',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgInvoiceReportParams,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Create One Invoice Report',
      description:
        'Requests asynchronous generation of a report for the specified invoice. Returns a report identifier that can be used to poll the report status.',
      operationId: 'createOrgInvoiceReport',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invoices/:invoiceId/reports/:reportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgInvoiceReportParams,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return One Invoice Report',
      description: 'Returns the status and details of a previously requested invoice report.',
      operationId: 'getOrgInvoiceReport',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/invoices/pending', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgInvoicePendingParams,
    query: ApiModel.listOrgInvoicePendingQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return All Pending Invoices for One Organization',
      description:
        'Returns all invoices accruing charges for the current billing cycle for the specified organization. If you have a cross-organization setup, you can view linked invoices if you have the Organization Billing Admin or Organization Owner Role.',
      operationId: 'listOrgInvoicePending',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/liveMigrations/availableProjects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgLiveMigrationAvailableProjectsParams,
    query: ApiModel.listOrgLiveMigrationAvailableProjectsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Return All Projects Available for Migration',
      description: 'Return all projects that you can migrate to the specified organization.',
      operationId: 'listOrgLiveMigrationAvailableProjects',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgLiveMigrationLinkTokenParams,
    query: ApiModel.createOrgLiveMigrationLinkTokenQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Create One Link-Token',
      description:
        'Create one link-token that contains all the information required to complete the link. MongoDB Atlas uses the link-token for push live migrations only. Live migration (push) allows you to securely push data from Cloud Manager or Ops Manager into MongoDB Atlas. Your API Key must have the Organization Owner role to successfully call this resource.',
      operationId: 'createOrgLiveMigrationLinkToken',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/liveMigrations/linkTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgLiveMigrationLinkTokensParams,
    query: ApiModel.deleteOrgLiveMigrationLinkTokensQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Cloud Migration Service'],
      summary: 'Remove One Link-Token',
      description:
        'Remove one organization link and its associated public API key. MongoDB Atlas uses the link-token for push live migrations only. Live migrations (push) let you securely push data from Cloud Manager or Ops Manager into MongoDB Atlas. Your API Key must have the Organization Owner role to successfully call this resource.',
      operationId: 'deleteOrgLiveMigrationLinkTokens',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/logIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgLogIntegrationsParams,
    query: ApiModel.listOrgLogIntegrationsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Return All Organization Log Integrations',
      description: 'Returns all log integration configurations for the organization.',
      operationId: 'listOrgLogIntegrations',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/logIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgLogIntegrationParams,
    query: ApiModel.createOrgLogIntegrationQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Create One Organization Log Integration',
      description:
        'Creates a new organization-level log integration configuration identified by a unique ID.',
      operationId: 'createOrgLogIntegration',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgLogIntegrationParams,
    query: ApiModel.getOrgLogIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Return One Organization Log Integration',
      description:
        'Returns the configuration for one organization-level log integration identified by its unique ID.',
      operationId: 'getOrgLogIntegration',
    },
  })
  .put('/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgLogIntegrationParams,
    query: ApiModel.updateOrgLogIntegrationQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Push-Based Log Export'],
      summary: 'Update One Organization Log Integration',
      description:
        'Updates one organization-level log integration configuration identified by its unique ID. Read endpoints redact header values; a redacted value sent back unchanged leaves the stored value in place, so supply a header value in full only when changing it.',
      operationId: 'updateOrgLogIntegration',
    },
  })
  .delete(
    '/api/atlas/v2/orgs/:orgId/logIntegrations/:logIntegrationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgLogIntegrationParams,
      query: ApiModel.deleteOrgLogIntegrationQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Push-Based Log Export'],
        summary: 'Remove One Organization Log Integration',
        description:
          'Removes one organization-level log integration configuration identified by its unique ID.',
        operationId: 'deleteOrgLogIntegration',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/maintenanceSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMaintenanceSettingsParams,
    query: ApiModel.getOrgMaintenanceSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return Maintenance Settings for One Organization',
      description: 'Returns maintenance settings for the specified organization.',
      operationId: 'getOrgMaintenanceSettings',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/maintenanceSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMaintenanceSettingsParams,
    query: ApiModel.updateOrgMaintenanceSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Maintenance Settings for One Organization',
      description:
        'Updates maintenance settings for the specified organization. Omit optional fields from the request body to leave their current values unchanged. Specify null on an optional field to reset it to its default value.',
      operationId: 'updateOrgMaintenanceSettings',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/maintenanceSettings:reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetOrgMaintenanceSettingsParams,
    query: ApiModel.resetOrgMaintenanceSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Reset Maintenance Settings for One Organization',
      description:
        'Resets maintenance settings for the specified organization to their default values. Restores the wave assignment mode to the default manual mode.',
      operationId: 'resetOrgMaintenanceSettings',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/mcpConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgMcpConfigsParams,
    query: ApiModel.listOrgMcpConfigsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return All MCP Configurations for One Organization',
      description: 'Returns all MCP configurations associated with the specified organization.',
      operationId: 'listOrgMcpConfigs',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/mcpConfigs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgMcpConfigParams,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Create One MCP Configuration for One Organization',
      description:
        'Creates an MCP configuration for the specified organization. Returns the configuration ID and ingress credentials.',
      operationId: 'createOrgMcpConfig',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgMcpConfigParams,
    query: ApiModel.getOrgMcpConfigQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return One MCP Configuration for One Organization',
      description:
        'Returns the MCP configuration with the specified ID for the specified organization.',
      operationId: 'getOrgMcpConfig',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgMcpConfigParams,
    query: ApiModel.deleteOrgMcpConfigQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Delete One MCP Configuration for One Organization',
      description:
        'Deletes the MCP configuration with the specified ID for the specified organization.',
      operationId: 'deleteOrgMcpConfig',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgMcpConfigParams,
    query: ApiModel.updateOrgMcpConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Update One MCP Configuration for One Organization',
      description:
        'Updates the specified MCP configuration for the organization. Supports partial updates: only provided fields are changed.',
      operationId: 'updateOrgMcpConfig',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgMcpConfigSecretsParams,
    query: ApiModel.listOrgMcpConfigSecretsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Return All Secrets for One Organization MCP Configuration',
      description:
        'Returns metadata for all secrets on the ingress service account of the specified organization-level MCP configuration. Secret values are never returned.',
      operationId: 'listOrgMcpConfigSecrets',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgMcpConfigSecretParams,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Remote MCP Configurations'],
      summary: 'Create One Secret for One Organization MCP Configuration',
      description:
        'Creates a new secret on the ingress service account of the specified organization-level MCP configuration. The plain-text secret value is returned only in this response and is never shown again.',
      operationId: 'createOrgMcpConfigSecret',
    },
  })
  .get(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getOrgMcpConfigSecretParams,
      query: ApiModel.getOrgMcpConfigSecretQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Remote MCP Configurations'],
        summary: 'Return One Secret for One Organization MCP Configuration',
        description:
          'Returns metadata for the specified secret on the ingress service account of an organization-level MCP configuration. The secret value is never returned.',
        operationId: 'getOrgMcpConfigSecret',
      },
    },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/mcpConfigs/:mcpConfigId/secrets/:secretId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgMcpConfigSecretParams,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Remote MCP Configurations'],
        summary: 'Delete One Secret for One Organization MCP Configuration',
        description:
          'Deletes the specified secret from the ingress service account of the specified organization-level MCP configuration.',
        operationId: 'deleteOrgMcpConfigSecret',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/nonCompliantResources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgNonCompliantResourcesParams,
    query: ApiModel.getOrgNonCompliantResourcesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Resource Policies'],
      summary: 'Return All Non-Compliant Resources',
      description: 'Return all non-compliant resources for an organization.',
      operationId: 'getOrgNonCompliantResources',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/resourcePolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgResourcePoliciesParams,
    query: ApiModel.listOrgResourcePoliciesQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Resource Policies'],
      summary: 'Return All Atlas Resource Policies',
      description: 'Return all Atlas Resource Policies for the organization.',
      operationId: 'listOrgResourcePolicies',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/resourcePolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgResourcePolicyParams,
    query: ApiModel.createOrgResourcePolicyQuery,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Resource Policies'],
      summary: 'Create One Atlas Resource Policy',
      description: 'Create one Atlas Resource Policy for an organization.',
      operationId: 'createOrgResourcePolicy',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgResourcePolicyParams,
    query: ApiModel.getOrgResourcePolicyQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Resource Policies'],
      summary: 'Return One Atlas Resource Policy',
      description: 'Return one Atlas Resource Policy for an organization.',
      operationId: 'getOrgResourcePolicy',
    },
  })
  .delete(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgResourcePolicyParams,
      query: ApiModel.deleteOrgResourcePolicyQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Resource Policies'],
        summary: 'Delete One Atlas Resource Policy',
        description: 'Delete one Atlas Resource Policy for an organization.',
        operationId: 'deleteOrgResourcePolicy',
      },
    },
  )
  .patch(
    '/api/atlas/v2/orgs/:orgId/resourcePolicies/:resourcePolicyId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateOrgResourcePolicyParams,
      query: ApiModel.updateOrgResourcePolicyQuery,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Resource Policies'],
        summary: 'Update One Atlas Resource Policy',
        description: 'Update one Atlas Resource Policy for an organization.',
        operationId: 'updateOrgResourcePolicy',
      },
    },
  )
  .post('/api/atlas/v2/orgs/:orgId/resourcePolicies:validate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.validateOrgResourcePoliciesParams,
    query: ApiModel.validateOrgResourcePoliciesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Resource Policies'],
      summary: 'Validate One Atlas Resource Policy',
      description: 'Validate one Atlas Resource Policy for an organization.',
      operationId: 'validateOrgResourcePolicies',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/sandboxConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgSandboxConfigParams,
    query: ApiModel.listOrgSandboxConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Return Sandbox Configuration IDs for an Organization',
      description: 'Return an array of sandbox configuration IDs for an organization.',
      operationId: 'listOrgSandboxConfig',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/sandboxConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgSandboxConfigParams,
    query: ApiModel.createOrgSandboxConfigQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Create One Sandbox Configuration for an Organization',
      description: 'Create one sandbox configuration for an organization.',
      operationId: 'createOrgSandboxConfig',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSandboxConfigParams,
    query: ApiModel.getOrgSandboxConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Return Default Sandbox Configuration for One Organization',
      description: 'Return the default sandbox configuration for an organization.',
      operationId: 'getOrgSandboxConfig',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgSandboxConfigParams,
    response: { 204: t.Void(), 401: 'ApiError', 403: 'ApiError', 404: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Sandbox'],
      summary: 'Delete the Default Sandbox Configuration and Disable Sandbox',
      description:
        'Delete the default sandbox configuration and disable sandbox for an organization.',
      operationId: 'deleteOrgSandboxConfig',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/sandboxConfig/:sandboxConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSandboxConfigParams,
    query: ApiModel.updateOrgSandboxConfigQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Update an Existing Sandbox Configuration',
      description: 'Update an existing sandbox configuration for an organization.',
      operationId: 'updateOrgSandboxConfig',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/serviceAccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgServiceAccountsParams,
    query: ApiModel.listOrgServiceAccountsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Return All Organization Service Accounts',
      description:
        'Returns all Service Accounts for the specified Organization. By default, system-managed Service Accounts are excluded. Set `includeSystemManaged=true` to include them.',
      operationId: 'listOrgServiceAccounts',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/serviceAccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgServiceAccountParams,
    query: ApiModel.createOrgServiceAccountQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Create One Organization Service Account',
      description: 'Creates one Service Account for the specified Organization.',
      operationId: 'createOrgServiceAccount',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServiceAccountParams,
    query: ApiModel.getOrgServiceAccountQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Return One Organization Service Account',
      description: 'Returns the specified Service Account.',
      operationId: 'getOrgServiceAccount',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgServiceAccountParams,
    query: ApiModel.deleteOrgServiceAccountQuery,
    response: {
      204: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Delete One Organization Service Account',
      description: 'Deletes the specified Service Account.',
      operationId: 'deleteOrgServiceAccount',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgServiceAccountParams,
    query: ApiModel.updateOrgServiceAccountQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Update One Organization Service Account',
      description: 'Updates the specified Service Account in the specified Organization.',
      operationId: 'updateOrgServiceAccount',
    },
  })
  .get(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listOrgServiceAccountAccessListParams,
      query: ApiModel.listOrgServiceAccountAccessListQuery,
      response: {
        200: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Return All Access List Entries for One Organization Service Account',
        description:
          'Returns all access list entries that you configured for the specified Service Account for the organization.',
        operationId: 'listOrgServiceAccountAccessList',
      },
    },
  )
  .post(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createOrgServiceAccountAccessListParams,
      query: ApiModel.createOrgServiceAccountAccessListQuery,
      response: {
        200: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        409: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Add Access List Entries for One Organization Service Account',
        description:
          'Add Access List Entries for the specified Service Account for the organization. Resources require all API requests to originate from IP addresses on the API access list.',
        operationId: 'createOrgServiceAccountAccessList',
      },
    },
  )
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/accessList/:ipAddress',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgServiceAccountAccessListEntryParams,
      query: ApiModel.deleteOrgServiceAccountAccessListEntryQuery,
      response: {
        204: t.Void(),
        400: 'ApiError',
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Remove One Access List Entry from One Organization Service Account',
        description:
          'Removes the specified access list entry from the specified Service Account for the organization. A Service Account cannot remove its own IP address from its access list.',
        operationId: 'deleteOrgServiceAccountAccessListEntry',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgServiceAccountGroupsParams,
    query: ApiModel.getOrgServiceAccountGroupsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Return All Service Account Project Assignments',
      description: 'Returns a list of all projects the specified Service Account is a part of.',
      operationId: 'getOrgServiceAccountGroups',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgServiceAccountSecretParams,
    query: ApiModel.createOrgServiceAccountSecretQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Service Accounts'],
      summary: 'Create One Organization Service Account Secret',
      description: 'Create a secret for the specified Service Account.',
      operationId: 'createOrgServiceAccountSecret',
    },
  })
  .delete(
    '/api/atlas/v2/orgs/:orgId/serviceAccounts/:clientId/secrets/:secretId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteOrgServiceAccountSecretParams,
      query: ApiModel.deleteOrgServiceAccountSecretQuery,
      response: {
        204: t.Void(),
        401: 'ApiError',
        403: 'ApiError',
        404: 'ApiError',
        429: 'ApiError',
        500: 'ApiError',
      },
      detail: {
        tags: ['Service Accounts'],
        summary: 'Delete One Organization Service Account Secret',
        description: 'Deletes the specified Service Account secret.',
        operationId: 'deleteOrgServiceAccountSecret',
      },
    },
  )
  .get('/api/atlas/v2/orgs/:orgId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgSettingsParams,
    query: ApiModel.getOrgSettingsQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Return Settings for One Organization',
      description: "Returns details about the specified organization's settings.",
      operationId: 'getOrgSettings',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgSettingsParams,
    query: ApiModel.updateOrgSettingsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Settings for One Organization',
      description: "Updates the organization's settings.",
      operationId: 'updateOrgSettings',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgTeamsParams,
    query: ApiModel.listOrgTeamsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Return All Teams in One Organization',
      description:
        'Returns all teams that belong to the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users. MongoDB Cloud only returns teams for which you have access.',
      operationId: 'listOrgTeams',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgTeamParams,
    query: ApiModel.createOrgTeamQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create One Team in One Organization',
      description:
        'Creates one team in the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users. MongoDB Cloud limits the number of teams to a maximum of 250 teams per organization.',
      operationId: 'createOrgTeam',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTeamParams,
    query: ApiModel.getOrgTeamQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Return One Team by ID',
      description:
        'Returns one team that you identified using its unique 24-hexadecimal digit ID. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
      operationId: 'getOrgTeam',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteOrgTeamParams,
    query: ApiModel.deleteOrgTeamQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove One Team from One Organization',
      description:
        'Removes one team specified using its unique 24-hexadecimal digit identifier from the organization specified using its unique 24-hexadecimal digit identifier.',
      operationId: 'deleteOrgTeam',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/teams/:teamId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.renameOrgTeamParams,
    query: ApiModel.renameOrgTeamQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Rename One Team',
      description:
        'Renames one team in the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
      operationId: 'renameOrgTeam',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/teams/:teamId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgTeamUsersParams,
    query: ApiModel.listOrgTeamUsersQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return All MongoDB Cloud Users Assigned to One Team',
      description:
        'Returns details about the pending and active MongoDB Cloud users associated with the specified team in the organization. Teams enable you to grant project access roles to MongoDB Cloud users. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
      operationId: 'listOrgTeamUsers',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/teams/:teamId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addOrgTeamUsersParams,
    query: ApiModel.addOrgTeamUsersQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Assign MongoDB Cloud Users in One Organization to One Team',
      description:
        'Adds one or more MongoDB Cloud users from the specified organization to the specified team. Teams enable you to grant project access roles to MongoDB Cloud users. You can assign up to 250 MongoDB Cloud users from one organization to one team.\n\n**Note**: This endpoint is deprecated. Use [Add One MongoDB Cloud User to One Team](#tag/MongoDB-Cloud-Users/operation/addUserToTeam) to add an active or pending user to a team.',
      operationId: 'addOrgTeamUsers',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/teams/:teamId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeOrgTeamUserFromTeamParams,
    query: ApiModel.removeOrgTeamUserFromTeamQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove One MongoDB Cloud User from One Team',
      description:
        'Removes one MongoDB Cloud user from the specified team. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users. \n\n**Note**: This endpoint is deprecated. Use [Remove One MongoDB Cloud User from One Team](#tag/MongoDB-Cloud-Users/operation/removeUserFromTeam) to remove an active or pending user from a team.',
      operationId: 'removeOrgTeamUserFromTeam',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/teams/byName/:teamName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgTeamByNameParams,
    query: ApiModel.getOrgTeamByNameQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Return One Team by Name',
      description:
        'Returns one team that you identified using its human-readable name. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
      operationId: 'getOrgTeamByName',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOrgUsersParams,
    query: ApiModel.listOrgUsersQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return All MongoDB Cloud Users in One Organization',
      description:
        'Returns details about the pending and active MongoDB Cloud users associated with the specified organization. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
      operationId: 'listOrgUsers',
    },
  })
  .post('/api/atlas/v2/orgs/:orgId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createOrgUserParams,
    query: ApiModel.createOrgUserQuery,
    response: {
      201: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      409: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Add One MongoDB Cloud User to One Organization',
      description:
        'Invites one new or existing MongoDB Cloud user to join the organization. The invitation to join the organization will be sent to the username provided and must be accepted within 30 days. \n\n**Note**: If the user does not have an existing MongoDB Cloud account, they will be prompted to finish setting up an account upon accepting the invitation. If the user already has an account, they will still receive an invitation to access the organization. \n\nReplaces `INVITATION_EXPIRED` and `INVITATION_REJECTED` user with the same email. A conflict, if and only if, there is an existing `PENDING` or `ACTIVE` user.',
      operationId: 'createOrgUser',
    },
  })
  .get('/api/atlas/v2/orgs/:orgId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgUserParams,
    query: ApiModel.getOrgUserQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return One MongoDB Cloud User in One Organization',
      description:
        'Returns information about the specified MongoDB Cloud user within the context of the specified organization. \n\n**Note**: This resource can only be used to fetch information about MongoDB Cloud human users. To return information about an API Key, use the [Return One Organization API Key](#tag/Programmatic-API-Keys/operation/getApiKey) endpoint.\n\n**Note**: This resource does not return information about pending users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.',
      operationId: 'getOrgUser',
    },
  })
  .delete('/api/atlas/v2/orgs/:orgId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeOrgUserParams,
    query: ApiModel.removeOrgUserQuery,
    response: {
      204: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Remove One MongoDB Cloud User from One Organization',
      description:
        'Removes one MongoDB Cloud user in the specified organization. You can remove an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: This resource cannot be used to remove pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To remove pending or active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users can be removed.',
      operationId: 'removeOrgUser',
    },
  })
  .patch('/api/atlas/v2/orgs/:orgId/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgUserParams,
    query: ApiModel.updateOrgUserQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Update One MongoDB Cloud User in One Organization',
      description:
        'Updates one MongoDB Cloud user in the specified organization. You can update an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: Only include the fields you wish to update in the request body. Supplying a field with an empty value will reset that field on the user.\n\n**Note**: This resource cannot be used to update pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.',
      operationId: 'updateOrgUser',
    },
  })
  .put('/api/atlas/v2/orgs/:orgId/users/:userId/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateOrgUserRolesParams,
    query: ApiModel.updateOrgUserRolesQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Organization Roles for One MongoDB Cloud User',
      description:
        'Updates the roles of the specified user in the specified organization. To specify the user to update, provide the unique 24-hexadecimal digit string that identifies the user in the specified organization.',
      operationId: 'updateOrgUserRoles',
    },
  })
  .get('/api/atlas/v2/rateLimits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listRateLimitsQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Rate Limiting'],
      summary: 'Return All Rate Limits',
      description: 'Get all rate limits for all v2 Atlas Administration API endpoint sets.',
      operationId: 'listRateLimits',
    },
  })
  .get('/api/atlas/v2/rateLimits/:endpointSetId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRateLimitParams,
    query: ApiModel.getRateLimitQuery,
    response: {
      200: t.Void(),
      400: 'ApiError',
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Rate Limiting'],
      summary: 'Return One Rate Limit',
      description: 'Get one rate limit endpoint set.',
      operationId: 'getRateLimit',
    },
  })
  .get('/api/atlas/v2/skuServices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listSkuServicesQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Invoices'],
      summary: 'Return All Stock Keeping Unit Services',
      description:
        'Returns all launched SKU services. SKU services are the customer-facing categories that SKUs are grouped under on MongoDB invoices.',
      operationId: 'listSkuServices',
    },
  })
  .get('/api/atlas/v2/skus', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listSkusQuery,
    response: { 200: t.Void(), 401: 'ApiError', 403: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Invoices'],
      summary: 'Return All Stock Keeping Units',
      description:
        'Returns all available SKUs (Stock Keeping Units) that can appear on MongoDB invoices. SKUs represent different products and services offered by MongoDB.',
      operationId: 'listSkus',
    },
  })
  .get('/api/atlas/v2/skus/:skuId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSkuParams,
    query: ApiModel.getSkuQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['Invoices'],
      summary: 'Return One Stock Keeping Unit',
      description:
        'Returns details about a single SKU (Stock Keeping Unit) by its identifier. SKUs represent different products and services offered by MongoDB.',
      operationId: 'getSku',
    },
  })
  .get('/api/atlas/v2/unauth/controlPlaneIPAddresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listControlPlaneIpAddressesQuery,
    response: { 200: t.Void(), 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Root'],
      summary: 'Return All Control Plane IP Addresses',
      description: 'Returns all control plane IP addresses.',
      operationId: 'listControlPlaneIpAddresses',
    },
  })
  .get('/api/atlas/v2/unauth/ephemeralClusters/:clusterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEphemeralClusterParams,
    response: { 200: t.Void(), 400: 'ApiError', 404: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Ephemeral Clusters'],
      summary: 'Return One Ephemeral Atlas Cluster',
      description:
        'Returns the details for one Atlas Ephemeral cluster.\n\nTo learn more about Ephemeral clusters, see [Create an Atlas Ephemeral Cluster](https://dochub.mongodb.org/core/create-ephemeral-cluster) in the MongoDB Atlas documentation.',
      operationId: 'getEphemeralCluster',
    },
  })
  .post('/api/atlas/v2/unauth/ephemeralClusters:create', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 400: 'ApiError', 429: 'ApiError', 500: 'ApiError' },
    detail: {
      tags: ['Ephemeral Clusters'],
      summary: 'Create One Ephemeral Atlas Cluster',
      description:
        "Creates an Atlas Ephemeral cluster and returns its connection and claim details.\n\nAn Ephemeral cluster is a temporary Free cluster that you can create and connect to without an Atlas account. Atlas pauses the cluster 2 days after creation and deletes it 7 days after creation unless you claim it to an Atlas account.\n\nClaiming an Ephemeral cluster converts it into a standard Free cluster with no expiration date and moves it into a new or existing Atlas organization. Until you claim the cluster, you can read and write its data but can't perform administrative operations, such as scaling the cluster, adding database users, or changing network access.\n\nAtlas deploys all Ephemeral clusters to AWS `us-east-1` and allows connections from any IP address (`0.0.0.0/0`). To learn more about Ephemeral clusters, see [Create an Atlas Ephemeral Cluster](https://dochub.mongodb.org/core/create-ephemeral-cluster) in the MongoDB Atlas documentation.",
      operationId: 'createEphemeralCluster',
    },
  })
  .post('/api/atlas/v2/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.createUserQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Create One MongoDB Cloud User',
      description:
        "Creates one MongoDB Cloud user account. A MongoDB Cloud user account grants access to only the MongoDB Cloud application. To grant database access, create a database user. MongoDB Cloud sends an email to the users you specify, inviting them to join the project. Invited users don't have access to the project until they accept the invitation. Invitations expire after 30 days.\n\n MongoDB Cloud limits MongoDB Cloud user membership to a maximum of 250 MongoDB Cloud users per team. MongoDB Cloud limits MongoDB Cloud user membership to 500 MongoDB Cloud users per project and 500 MongoDB Cloud users per organization, which includes the combined membership of all projects in the organization. MongoDB Cloud raises an error if an operation exceeds these limits. For example, if you have an organization with five projects, and each project has 100 MongoDB Cloud users, and each MongoDB Cloud user belongs to only one project, you can't add any MongoDB Cloud users to this organization without first removing existing MongoDB Cloud users from the organization.",
      operationId: 'createUser',
    },
  })
  .get('/api/atlas/v2/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    query: ApiModel.getUserQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return One MongoDB Cloud User by ID',
      description:
        "Returns the details for one MongoDB Cloud user account with the specified unique identifier for the user. You can't use this endpoint to return information on an API Key. To return information about an API Key, use the Return One Organization API Key endpoint. You can always retrieve your own user account. If you are the owner of a MongoDB Cloud organization or project, you can also retrieve the user profile for any user with membership in that organization or project.",
      operationId: 'getUser',
    },
  })
  .get('/api/atlas/v2/users/byName/:userName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserByNameParams,
    query: ApiModel.getUserByNameQuery,
    response: {
      200: t.Void(),
      401: 'ApiError',
      403: 'ApiError',
      404: 'ApiError',
      429: 'ApiError',
      500: 'ApiError',
    },
    detail: {
      tags: ['MongoDB Cloud Users'],
      summary: 'Return One MongoDB Cloud User by Username',
      description:
        "Returns the details for one MongoDB Cloud user account with the specified username. You can't use this endpoint to return information about an API Key. To return information about an API Key, use the Return One Organization API Key endpoint.",
      operationId: 'getUserByName',
    },
  })
