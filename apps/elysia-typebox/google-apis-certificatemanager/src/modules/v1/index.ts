import { Elysia } from 'elysia'
import {
  AuthorizationAttemptInfoSchema,
  CertificateSchema,
  CertificateAuthorityConfigSchema,
  CertificateAuthorityServiceConfigSchema,
  CertificateIssuanceConfigSchema,
  CertificateMapSchema,
  CertificateMapEntrySchema,
  DnsAuthorizationSchema,
  DnsResourceRecordSchema,
  GclbTargetSchema,
  IntermediateCASchema,
  IpConfigSchema,
  ListCertificateIssuanceConfigsResponseSchema,
  ListCertificateMapEntriesResponseSchema,
  ListCertificateMapsResponseSchema,
  ListCertificatesResponseSchema,
  ListDnsAuthorizationsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTrustConfigsResponseSchema,
  LocationSchema,
  ManagedCertificateSchema,
  OperationSchema,
  ProvisioningIssueSchema,
  SelfManagedCertificateSchema,
  StatusSchema,
  TrustAnchorSchema,
  TrustConfigSchema,
  TrustStoreSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AuthorizationAttemptInfo: AuthorizationAttemptInfoSchema,
    Certificate: CertificateSchema,
    CertificateAuthorityConfig: CertificateAuthorityConfigSchema,
    CertificateAuthorityServiceConfig: CertificateAuthorityServiceConfigSchema,
    CertificateIssuanceConfig: CertificateIssuanceConfigSchema,
    CertificateMap: CertificateMapSchema,
    CertificateMapEntry: CertificateMapEntrySchema,
    DnsAuthorization: DnsAuthorizationSchema,
    DnsResourceRecord: DnsResourceRecordSchema,
    GclbTarget: GclbTargetSchema,
    IntermediateCA: IntermediateCASchema,
    IpConfig: IpConfigSchema,
    ListCertificateIssuanceConfigsResponse: ListCertificateIssuanceConfigsResponseSchema,
    ListCertificateMapEntriesResponse: ListCertificateMapEntriesResponseSchema,
    ListCertificateMapsResponse: ListCertificateMapsResponseSchema,
    ListCertificatesResponse: ListCertificatesResponseSchema,
    ListDnsAuthorizationsResponse: ListDnsAuthorizationsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTrustConfigsResponse: ListTrustConfigsResponseSchema,
    Location: LocationSchema,
    ManagedCertificate: ManagedCertificateSchema,
    Operation: OperationSchema,
    ProvisioningIssue: ProvisioningIssueSchema,
    SelfManagedCertificate: SelfManagedCertificateSchema,
    Status: StatusSchema,
    TrustAnchor: TrustAnchorSchema,
    TrustConfig: TrustConfigSchema,
    TrustStore: TrustStoreSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsTrustConfigsGetParams,
    query: V1Model.certificatemanagerProjectsLocationsTrustConfigsGetQuery,
    response: { 200: 'TrustConfig' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single TrustConfig.',
      operationId: 'certificatemanager.projects.locations.trustConfigs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsTrustConfigsDeleteParams,
    query: V1Model.certificatemanagerProjectsLocationsTrustConfigsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single TrustConfig.',
      operationId: 'certificatemanager.projects.locations.trustConfigs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsTrustConfigsPatchParams,
    query: V1Model.certificatemanagerProjectsLocationsTrustConfigsPatchQuery,
    body: 'TrustConfig',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a TrustConfig.',
      operationId: 'certificatemanager.projects.locations.trustConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsListParams,
    query: V1Model.certificatemanagerProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'certificatemanager.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsOperationsListParams,
    query: V1Model.certificatemanagerProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'certificatemanager.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/certificateIssuanceConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificateIssuanceConfigsListParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificateIssuanceConfigsListQuery,
    response: { 200: 'ListCertificateIssuanceConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CertificateIssuanceConfigs in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificateIssuanceConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/certificateIssuanceConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificateIssuanceConfigsCreateParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificateIssuanceConfigsCreateQuery,
    body: 'CertificateIssuanceConfig',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new CertificateIssuanceConfig in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificateIssuanceConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/certificateMapEntries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.certificatemanagerProjectsLocationsCertificateMapsCertificateMapEntriesListParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificateMapsCertificateMapEntriesListQuery,
    response: { 200: 'ListCertificateMapEntriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CertificateMapEntries in a given project and location.',
      operationId:
        'certificatemanager.projects.locations.certificateMaps.certificateMapEntries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/certificateMapEntries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.certificatemanagerProjectsLocationsCertificateMapsCertificateMapEntriesCreateParams,
    query:
      V1Model.certificatemanagerProjectsLocationsCertificateMapsCertificateMapEntriesCreateQuery,
    body: 'CertificateMapEntry',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new CertificateMapEntry in a given project and location.',
      operationId:
        'certificatemanager.projects.locations.certificateMaps.certificateMapEntries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/certificateMaps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificateMapsListParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificateMapsListQuery,
    response: { 200: 'ListCertificateMapsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CertificateMaps in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificateMaps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/certificateMaps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificateMapsCreateParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificateMapsCreateQuery,
    body: 'CertificateMap',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new CertificateMap in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificateMaps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificatesListParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificatesListQuery,
    response: { 200: 'ListCertificatesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Certificates in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/certificates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsCertificatesCreateParams,
    query: V1Model.certificatemanagerProjectsLocationsCertificatesCreateQuery,
    body: 'Certificate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Certificate in a given project and location.',
      operationId: 'certificatemanager.projects.locations.certificates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/dnsAuthorizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsDnsAuthorizationsListParams,
    query: V1Model.certificatemanagerProjectsLocationsDnsAuthorizationsListQuery,
    response: { 200: 'ListDnsAuthorizationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DnsAuthorizations in a given project and location.',
      operationId: 'certificatemanager.projects.locations.dnsAuthorizations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/dnsAuthorizations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsDnsAuthorizationsCreateParams,
    query: V1Model.certificatemanagerProjectsLocationsDnsAuthorizationsCreateQuery,
    body: 'DnsAuthorization',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new DnsAuthorization in a given project and location.',
      operationId: 'certificatemanager.projects.locations.dnsAuthorizations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/trustConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsTrustConfigsListParams,
    query: V1Model.certificatemanagerProjectsLocationsTrustConfigsListQuery,
    response: { 200: 'ListTrustConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists TrustConfigs in a given project and location.',
      operationId: 'certificatemanager.projects.locations.trustConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/trustConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatemanagerProjectsLocationsTrustConfigsCreateParams,
    query: V1Model.certificatemanagerProjectsLocationsTrustConfigsCreateQuery,
    body: 'TrustConfig',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new TrustConfig in a given project and location.',
      operationId: 'certificatemanager.projects.locations.trustConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
