import { Elysia, t } from 'elysia'
import {
  LicenseKeyDtoSchema,
  ServerAboutResponseDtoSchema,
  ServerApkLinksDtoSchema,
  ServerConfigDtoSchema,
  ServerFeaturesDtoSchema,
  ServerMediaTypesResponseDtoSchema,
  ServerPingResponseSchema,
  ServerStatsResponseDtoSchema,
  ServerStorageResponseDtoSchema,
  ServerVersionHistoryResponseDtoSchema,
  ServerVersionResponseDtoSchema,
  UsageByUserDtoSchema,
  UserLicenseSchema,
  VersionCheckStateResponseDtoSchema,
} from '../../components/schemas'
import { ServerModel } from './model'

export const server = new Elysia()
  .model({
    LicenseKeyDto: LicenseKeyDtoSchema,
    ServerAboutResponseDto: ServerAboutResponseDtoSchema,
    ServerApkLinksDto: ServerApkLinksDtoSchema,
    ServerConfigDto: ServerConfigDtoSchema,
    ServerFeaturesDto: ServerFeaturesDtoSchema,
    ServerMediaTypesResponseDto: ServerMediaTypesResponseDtoSchema,
    ServerPingResponse: ServerPingResponseSchema,
    ServerStatsResponseDto: ServerStatsResponseDtoSchema,
    ServerStorageResponseDto: ServerStorageResponseDtoSchema,
    ServerVersionHistoryResponseDto: ServerVersionHistoryResponseDtoSchema,
    ServerVersionResponseDto: ServerVersionResponseDtoSchema,
    UsageByUserDto: UsageByUserDtoSchema,
    UserLicense: UserLicenseSchema,
    VersionCheckStateResponseDto: VersionCheckStateResponseDtoSchema,
  })
  .get('/server/about', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerAboutResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get server information',
      description: 'Retrieve a list of information about the server.',
      operationId: 'getAboutInfo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/apk-links', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerApkLinksDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get APK links',
      description: 'Retrieve links to the APKs for the current server version.',
      operationId: 'getApkLinks',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfigDto' },
    detail: {
      tags: ['Server', 'Deprecated'],
      summary: 'Get config',
      description: 'Retrieve the current server configuration.',
      operationId: 'getServerConfig',
    },
  })
  .get('/server/features', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerFeaturesDto' },
    detail: {
      tags: ['Server', 'Deprecated'],
      summary: 'Get features',
      description: 'Retrieve available features supported by this server.',
      operationId: 'getServerFeatures',
    },
  })
  .get('/server/license', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserLicense', 404: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Get product key',
      description:
        'Retrieve information about whether the server currently has a product key registered.',
      operationId: 'getServerLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/server/license', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseKeyDto',
    response: { 200: 'UserLicense' },
    detail: {
      tags: ['Server'],
      summary: 'Set server product key',
      description: 'Validate and set the server product key if successful.',
      operationId: 'setServerLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/server/license', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Server'],
      summary: 'Delete server product key',
      description: 'Delete the currently set server product key.',
      operationId: 'deleteServerLicense',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/media-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerMediaTypesResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get supported media types',
      description: 'Retrieve all media types supported by the server.',
      operationId: 'getSupportedMediaTypes',
    },
  })
  .get('/server/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerPingResponse' },
    detail: { tags: ['Server'], summary: 'Ping', description: 'Pong', operationId: 'pingServer' },
  })
  .get('/server/statistics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerStatsResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get statistics',
      description: 'Retrieve statistics about the entire Immich instance such as asset counts.',
      operationId: 'getServerStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/storage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerStorageResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get storage',
      description: 'Retrieve the current storage utilization information of the server.',
      operationId: 'getStorage',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerVersionResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get server version',
      description: 'Retrieve the current server version in semantic versioning (semver) format.',
      operationId: 'getServerVersion',
    },
  })
  .get('/server/version-check', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionCheckStateResponseDto' },
    detail: {
      tags: ['Server'],
      summary: 'Get version check status',
      description: 'Retrieve information about the last time the version check ran.',
      operationId: 'getVersionCheck',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/server/version-history', () => { throw new Error('Not implemented') }, {
    response: { 200: ServerModel.getVersionHistoryResponse200 },
    detail: {
      tags: ['Server'],
      summary: 'Get version history',
      description: 'Retrieve a list of past versions the server has been on.',
      operationId: 'getVersionHistory',
    },
  })
