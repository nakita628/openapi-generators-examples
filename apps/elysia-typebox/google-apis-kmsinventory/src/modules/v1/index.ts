import { Elysia } from 'elysia'
import {
  GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema,
  GoogleCloudKmsInventoryV1ProtectedResourceSchema,
  GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema,
  GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
  GoogleCloudKmsV1CryptoKeySchema,
  GoogleCloudKmsV1CryptoKeyVersionSchema,
  GoogleCloudKmsV1CryptoKeyVersionTemplateSchema,
  GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema,
  GoogleCloudKmsV1KeyOperationAttestationSchema,
  GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudKmsInventoryV1ListCryptoKeysResponse:
      GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema,
    GoogleCloudKmsInventoryV1ProtectedResource: GoogleCloudKmsInventoryV1ProtectedResourceSchema,
    GoogleCloudKmsInventoryV1ProtectedResourcesSummary:
      GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema,
    GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse:
      GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
    GoogleCloudKmsV1CryptoKey: GoogleCloudKmsV1CryptoKeySchema,
    GoogleCloudKmsV1CryptoKeyVersion: GoogleCloudKmsV1CryptoKeyVersionSchema,
    GoogleCloudKmsV1CryptoKeyVersionTemplate: GoogleCloudKmsV1CryptoKeyVersionTemplateSchema,
    GoogleCloudKmsV1ExternalProtectionLevelOptions:
      GoogleCloudKmsV1ExternalProtectionLevelOptionsSchema,
    GoogleCloudKmsV1KeyOperationAttestation: GoogleCloudKmsV1KeyOperationAttestationSchema,
    GoogleCloudKmsV1KeyOperationAttestationCertificateChains:
      GoogleCloudKmsV1KeyOperationAttestationCertificateChainsSchema,
  })
  .get('/v1/:parent/protectedResourcesSummary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1Model.kmsinventoryProjectsLocationsKeyRingsCryptoKeysGetProtectedResourcesSummaryParams,
    query: V1Model.kmsinventoryProjectsLocationsKeyRingsCryptoKeysGetProtectedResourcesSummaryQuery,
    response: { 200: 'GoogleCloudKmsInventoryV1ProtectedResourcesSummary' },
    detail: {
      tags: ['projects'],
      description:
        'Returns aggregate information about the resources protected by the given Cloud KMS CryptoKey. Only resources within the same Cloud organization as the key will be returned. The project that holds the key must be part of an organization in order for this call to succeed.',
      operationId:
        'kmsinventory.projects.locations.keyRings.cryptoKeys.getProtectedResourcesSummary',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/cryptoKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.kmsinventoryProjectsCryptoKeysListParams,
    query: V1Model.kmsinventoryProjectsCryptoKeysListQuery,
    response: { 200: 'GoogleCloudKmsInventoryV1ListCryptoKeysResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns cryptographic keys managed by Cloud KMS in a given Cloud project. Note that this data is sourced from snapshots, meaning it may not completely reflect the actual state of key metadata at call time.',
      operationId: 'kmsinventory.projects.cryptoKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/protectedResources:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.kmsinventoryOrganizationsProtectedResourcesSearchParams,
    query: V1Model.kmsinventoryOrganizationsProtectedResourcesSearchQuery,
    response: { 200: 'GoogleCloudKmsInventoryV1SearchProtectedResourcesResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization.',
      operationId: 'kmsinventory.organizations.protectedResources.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
