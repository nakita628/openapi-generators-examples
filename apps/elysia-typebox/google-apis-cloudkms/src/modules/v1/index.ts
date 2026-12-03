import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateChainsSchema,
  CryptoKeySchema,
  CryptoKeyVersionSchema,
  CryptoKeyVersionTemplateSchema,
  EkmConnectionSchema,
  ExternalProtectionLevelOptionsSchema,
  ImportCryptoKeyVersionRequestSchema,
  ImportJobSchema,
  KeyOperationAttestationSchema,
  KeyRingSchema,
  ListCryptoKeyVersionsResponseSchema,
  ListCryptoKeysResponseSchema,
  ListEkmConnectionsResponseSchema,
  ListImportJobsResponseSchema,
  ListKeyRingsResponseSchema,
  ListLocationsResponseSchema,
  LocationSchema,
  PublicKeySchema,
  ServiceResolverSchema,
  WrappingPublicKeySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateChains: CertificateChainsSchema,
    CryptoKey: CryptoKeySchema,
    CryptoKeyVersion: CryptoKeyVersionSchema,
    CryptoKeyVersionTemplate: CryptoKeyVersionTemplateSchema,
    EkmConnection: EkmConnectionSchema,
    ExternalProtectionLevelOptions: ExternalProtectionLevelOptionsSchema,
    ImportCryptoKeyVersionRequest: ImportCryptoKeyVersionRequestSchema,
    ImportJob: ImportJobSchema,
    KeyOperationAttestation: KeyOperationAttestationSchema,
    KeyRing: KeyRingSchema,
    ListCryptoKeyVersionsResponse: ListCryptoKeyVersionsResponseSchema,
    ListCryptoKeysResponse: ListCryptoKeysResponseSchema,
    ListEkmConnectionsResponse: ListEkmConnectionsResponseSchema,
    ListImportJobsResponse: ListImportJobsResponseSchema,
    ListKeyRingsResponse: ListKeyRingsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    Location: LocationSchema,
    PublicKey: PublicKeySchema,
    ServiceResolver: ServiceResolverSchema,
    WrappingPublicKey: WrappingPublicKeySchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsGetParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsGetQuery,
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['projects'],
      description: 'Returns metadata for a given ImportJob.',
      operationId: 'cloudkms.projects.locations.keyRings.importJobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsPatchParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsPatchQuery,
    body: 'CryptoKeyVersion',
    response: { 200: 'CryptoKeyVersion' },
    detail: {
      tags: ['projects'],
      description:
        "Update a CryptoKeyVersion's metadata. state may be changed between ENABLED and DISABLED using this method. See DestroyCryptoKeyVersion and RestoreCryptoKeyVersion to move between other states.",
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.cryptoKeyVersions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsListParams,
    query: V1Model.cloudkmsProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'cloudkms.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/publicKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsGetPublicKeyParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsGetPublicKeyQuery,
    response: { 200: 'PublicKey' },
    detail: {
      tags: ['projects'],
      description:
        'Returns the public key for the given CryptoKeyVersion. The CryptoKey.purpose must be ASYMMETRIC_SIGN or ASYMMETRIC_DECRYPT.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.cryptoKeyVersions.getPublicKey',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/cryptoKeyVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsListParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsListQuery,
    response: { 200: 'ListCryptoKeyVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CryptoKeyVersions.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.cryptoKeyVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/cryptoKeyVersions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsCreateParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsCreateQuery,
    body: 'CryptoKeyVersion',
    response: { 200: 'CryptoKeyVersion' },
    detail: {
      tags: ['projects'],
      description:
        'Create a new CryptoKeyVersion in a CryptoKey. The server will assign the next sequential id. If unset, state will be set to ENABLED.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.cryptoKeyVersions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/cryptoKeyVersions:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsImportParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCryptoKeyVersionsImportQuery,
    body: 'ImportCryptoKeyVersionRequest',
    response: { 200: 'CryptoKeyVersion' },
    detail: {
      tags: ['projects'],
      description:
        'Import wrapped key material into a CryptoKeyVersion. All requests must specify a CryptoKey. If a CryptoKeyVersion is additionally specified in the request, key material will be reimported into that version. Otherwise, a new version will be created, and will be assigned the next sequential id within the CryptoKey.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.cryptoKeyVersions.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/cryptoKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysListParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysListQuery,
    response: { 200: 'ListCryptoKeysResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CryptoKeys.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/cryptoKeys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCreateParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCryptoKeysCreateQuery,
    body: 'CryptoKey',
    response: { 200: 'CryptoKey' },
    detail: {
      tags: ['projects'],
      description:
        'Create a new CryptoKey within a KeyRing. CryptoKey.purpose and CryptoKey.version_template.algorithm are required.',
      operationId: 'cloudkms.projects.locations.keyRings.cryptoKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/ekmConnections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsEkmConnectionsListParams,
    query: V1Model.cloudkmsProjectsLocationsEkmConnectionsListQuery,
    response: { 200: 'ListEkmConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists EkmConnections.',
      operationId: 'cloudkms.projects.locations.ekmConnections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/ekmConnections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsEkmConnectionsCreateParams,
    query: V1Model.cloudkmsProjectsLocationsEkmConnectionsCreateQuery,
    body: 'EkmConnection',
    response: { 200: 'EkmConnection' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new EkmConnection in a given Project and Location.',
      operationId: 'cloudkms.projects.locations.ekmConnections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/importJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsListParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsListQuery,
    response: { 200: 'ListImportJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ImportJobs.',
      operationId: 'cloudkms.projects.locations.keyRings.importJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/importJobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsCreateParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsImportJobsCreateQuery,
    body: 'ImportJob',
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['projects'],
      description: 'Create a new ImportJob within a KeyRing. ImportJob.import_method is required.',
      operationId: 'cloudkms.projects.locations.keyRings.importJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .get('/v1/:parent/keyRings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsListParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsListQuery,
    response: { 200: 'ListKeyRingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists KeyRings.',
      operationId: 'cloudkms.projects.locations.keyRings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
  .post('/v1/:parent/keyRings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudkmsProjectsLocationsKeyRingsCreateParams,
    query: V1Model.cloudkmsProjectsLocationsKeyRingsCreateQuery,
    body: 'KeyRing',
    response: { 200: 'KeyRing' },
    detail: {
      tags: ['projects'],
      description: 'Create a new KeyRing in a given Project and Location.',
      operationId: 'cloudkms.projects.locations.keyRings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudkms'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudkms'],
        },
      ],
    },
  })
