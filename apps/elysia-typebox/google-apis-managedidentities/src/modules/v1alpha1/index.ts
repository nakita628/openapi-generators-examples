import { Elysia } from 'elysia'
import {
  BackupSchema,
  CertificateSchema,
  DomainSchema,
  LDAPSSettingsSchema,
  ListBackupsResponseSchema,
  ListDomainsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPeeringsResponseSchema,
  ListSQLIntegrationsResponseSchema,
  LocationSchema,
  OperationSchema,
  PeeringSchema,
  SQLIntegrationSchema,
  StatusSchema,
  TrustSchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    Backup: BackupSchema,
    Certificate: CertificateSchema,
    Domain: DomainSchema,
    LDAPSSettings: LDAPSSettingsSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListPeeringsResponse: ListPeeringsResponseSchema,
    ListSQLIntegrationsResponse: ListSQLIntegrationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Peering: PeeringSchema,
    SQLIntegration: SQLIntegrationSchema,
    Status: StatusSchema,
    Trust: TrustSchema,
  })
  .get('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsGetParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsGetQuery,
    response: { 200: 'Peering' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single Peering.',
      operationId: 'managedidentities.projects.locations.global.peerings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsDeleteParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes identified Peering.',
      operationId: 'managedidentities.projects.locations.global.peerings.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsPatchParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsPatchQuery,
    body: 'Peering',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the labels for specified Peering.',
      operationId: 'managedidentities.projects.locations.global.peerings.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/ldapssettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsGetLdapssettingsParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsGetLdapssettingsQuery,
    response: { 200: 'LDAPSSettings' },
    detail: {
      tags: ['projects'],
      description: 'Gets the domain ldaps settings.',
      operationId: 'managedidentities.projects.locations.global.domains.getLdapssettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent/ldapssettings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsUpdateLdapssettingsParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsUpdateLdapssettingsQuery,
    body: 'LDAPSSettings',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Patches a single ldaps settings.',
      operationId: 'managedidentities.projects.locations.global.domains.updateLdapssettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'managedidentities.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalOperationsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'managedidentities.projects.locations.global.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsBackupsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Backup in a given project.',
      operationId: 'managedidentities.projects.locations.global.domains.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsBackupsCreateParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Backup for a domain.',
      operationId: 'managedidentities.projects.locations.global.domains.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsListQuery,
    response: { 200: 'ListDomainsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Domains in a given project.',
      operationId: 'managedidentities.projects.locations.global.domains.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/domains', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsCreateParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsCreateQuery,
    body: 'Domain',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Microsoft AD Domain in a given project. Operation',
      operationId: 'managedidentities.projects.locations.global.domains.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/peerings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsListQuery,
    response: { 200: 'ListPeeringsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Peerings in a given project.',
      operationId: 'managedidentities.projects.locations.global.peerings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/peerings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsCreateParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalPeeringsCreateQuery,
    body: 'Peering',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Peering for Managed AD instance.',
      operationId: 'managedidentities.projects.locations.global.peerings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/sqlIntegrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsSqlIntegrationsListParams,
    query: V1alpha1Model.managedidentitiesProjectsLocationsGlobalDomainsSqlIntegrationsListQuery,
    response: { 200: 'ListSQLIntegrationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists SQLIntegrations in a given domain.',
      operationId: 'managedidentities.projects.locations.global.domains.sqlIntegrations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
