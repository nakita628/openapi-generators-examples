import { Elysia } from 'elysia'
import {
  GoogleFirebaseAppcheckV1AppAttestConfigSchema,
  GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema,
  GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema,
  GoogleFirebaseAppcheckV1DebugTokenSchema,
  GoogleFirebaseAppcheckV1DeviceCheckConfigSchema,
  GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema,
  GoogleFirebaseAppcheckV1ListServicesResponseSchema,
  GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema,
  GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema,
  GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema,
  GoogleFirebaseAppcheckV1SafetyNetConfigSchema,
  GoogleFirebaseAppcheckV1ServiceSchema,
  GoogleFirebaseAppcheckV1UpdateServiceRequestSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleFirebaseAppcheckV1AppAttestConfig: GoogleFirebaseAppcheckV1AppAttestConfigSchema,
    GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse:
      GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
    GoogleFirebaseAppcheckV1BatchUpdateServicesRequest:
      GoogleFirebaseAppcheckV1BatchUpdateServicesRequestSchema,
    GoogleFirebaseAppcheckV1BatchUpdateServicesResponse:
      GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema,
    GoogleFirebaseAppcheckV1DebugToken: GoogleFirebaseAppcheckV1DebugTokenSchema,
    GoogleFirebaseAppcheckV1DeviceCheckConfig: GoogleFirebaseAppcheckV1DeviceCheckConfigSchema,
    GoogleFirebaseAppcheckV1ListDebugTokensResponse:
      GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema,
    GoogleFirebaseAppcheckV1ListServicesResponse:
      GoogleFirebaseAppcheckV1ListServicesResponseSchema,
    GoogleFirebaseAppcheckV1PlayIntegrityConfig: GoogleFirebaseAppcheckV1PlayIntegrityConfigSchema,
    GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfig:
      GoogleFirebaseAppcheckV1RecaptchaEnterpriseConfigSchema,
    GoogleFirebaseAppcheckV1RecaptchaV3Config: GoogleFirebaseAppcheckV1RecaptchaV3ConfigSchema,
    GoogleFirebaseAppcheckV1SafetyNetConfig: GoogleFirebaseAppcheckV1SafetyNetConfigSchema,
    GoogleFirebaseAppcheckV1Service: GoogleFirebaseAppcheckV1ServiceSchema,
    GoogleFirebaseAppcheckV1UpdateServiceRequest:
      GoogleFirebaseAppcheckV1UpdateServiceRequestSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsServicesGetParams,
    query: V1Model.firebaseappcheckProjectsServicesGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1Service' },
    detail: {
      tags: ['projects'],
      description: 'Gets the Service configuration for the specified service name.',
      operationId: 'firebaseappcheck.projects.services.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsDebugTokensDeleteParams,
    query: V1Model.firebaseappcheckProjectsAppsDebugTokensDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the specified DebugToken. A deleted debug token cannot be used to exchange for an App Check token. Use this method when you suspect the secret `token` has been compromised or when you no longer need the debug token.',
      operationId: 'firebaseappcheck.projects.apps.debugTokens.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsServicesPatchParams,
    query: V1Model.firebaseappcheckProjectsServicesPatchQuery,
    body: 'GoogleFirebaseAppcheckV1Service',
    response: { 200: 'GoogleFirebaseAppcheckV1Service' },
    detail: {
      tags: ['projects'],
      description: 'Updates the specified Service configuration.',
      operationId: 'firebaseappcheck.projects.services.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/appAttestConfig:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsAppAttestConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsAppAttestConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Atomically gets the AppAttestConfigs for the specified list of apps.',
      operationId: 'firebaseappcheck.projects.apps.appAttestConfig.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/deviceCheckConfig:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsDeviceCheckConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsDeviceCheckConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Atomically gets the DeviceCheckConfigs for the specified list of apps. For security reasons, the `private_key` field is never populated in the response.',
      operationId: 'firebaseappcheck.projects.apps.deviceCheckConfig.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/playIntegrityConfig:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsPlayIntegrityConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsPlayIntegrityConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Atomically gets the PlayIntegrityConfigs for the specified list of apps.',
      operationId: 'firebaseappcheck.projects.apps.playIntegrityConfig.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/recaptchaEnterpriseConfig:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsRecaptchaEnterpriseConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsRecaptchaEnterpriseConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Atomically gets the RecaptchaEnterpriseConfigs for the specified list of apps.',
      operationId: 'firebaseappcheck.projects.apps.recaptchaEnterpriseConfig.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/recaptchaV3Config:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsRecaptchaV3ConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsRecaptchaV3ConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Atomically gets the RecaptchaV3Configs for the specified list of apps. For security reasons, the `site_secret` field is never populated in the response.',
      operationId: 'firebaseappcheck.projects.apps.recaptchaV3Config.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/apps/-/safetyNetConfig:batchGet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsSafetyNetConfigBatchGetParams,
    query: V1Model.firebaseappcheckProjectsAppsSafetyNetConfigBatchGetQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Atomically gets the SafetyNetConfigs for the specified list of apps.',
      operationId: 'firebaseappcheck.projects.apps.safetyNetConfig.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/debugTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsDebugTokensListParams,
    query: V1Model.firebaseappcheckProjectsAppsDebugTokensListQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1ListDebugTokensResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all DebugTokens for the specified app. For security reasons, the `token` field is never populated in the response.',
      operationId: 'firebaseappcheck.projects.apps.debugTokens.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1/:parent/debugTokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsAppsDebugTokensCreateParams,
    query: V1Model.firebaseappcheckProjectsAppsDebugTokensCreateQuery,
    body: 'GoogleFirebaseAppcheckV1DebugToken',
    response: { 200: 'GoogleFirebaseAppcheckV1DebugToken' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new DebugToken for the specified app. For security reasons, after the creation operation completes, the `token` field cannot be updated or retrieved, but you can revoke the debug token using DeleteDebugToken. Each app can have a maximum of 20 debug tokens.',
      operationId: 'firebaseappcheck.projects.apps.debugTokens.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1/:parent/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsServicesListParams,
    query: V1Model.firebaseappcheckProjectsServicesListQuery,
    response: { 200: 'GoogleFirebaseAppcheckV1ListServicesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all Service configurations for the specified project. Only Services which were explicitly configured using UpdateService or BatchUpdateServices will be returned.',
      operationId: 'firebaseappcheck.projects.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v1/:parent/services:batchUpdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappcheckProjectsServicesBatchUpdateParams,
    query: V1Model.firebaseappcheckProjectsServicesBatchUpdateQuery,
    body: 'GoogleFirebaseAppcheckV1BatchUpdateServicesRequest',
    response: { 200: 'GoogleFirebaseAppcheckV1BatchUpdateServicesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Atomically updates the specified Service configurations.',
      operationId: 'firebaseappcheck.projects.services.batchUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
