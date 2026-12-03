import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  UserLicenseSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const serverHandler = new Hono()
  .get(
    '/server/about',
    describeRoute({
      description: 'Retrieve a list of information about the server.',
      operationId: 'getAboutInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerAboutResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get server information',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/apk-links',
    describeRoute({
      description: 'Retrieve links to the APKs for the current server version.',
      operationId: 'getApkLinks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerApkLinksDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get APK links',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/config',
    describeRoute({
      deprecated: true,
      description: 'Retrieve the current server configuration.',
      operationId: 'getServerConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerConfigDtoSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get config',
      tags: ['Server', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/features',
    describeRoute({
      deprecated: true,
      description: 'Retrieve available features supported by this server.',
      operationId: 'getServerFeatures',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerFeaturesDtoSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get features',
      tags: ['Server', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/license',
    describeRoute({
      description:
        'Retrieve information about whether the server currently has a product key registered.',
      operationId: 'getServerLicense',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLicenseSchema)) },
          },
          description: '',
        },
        '404': { description: '' },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get product key',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/server/license',
    describeRoute({
      description: 'Validate and set the server product key if successful.',
      operationId: 'setServerLicense',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserLicenseSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Set server product key',
      tags: ['Server'],
    }),
    validator('json', toStandardSchemaV1(LicenseKeyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/server/license',
    describeRoute({
      description: 'Delete the currently set server product key.',
      operationId: 'deleteServerLicense',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete server product key',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/media-types',
    describeRoute({
      description: 'Retrieve all media types supported by the server.',
      operationId: 'getSupportedMediaTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerMediaTypesResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get supported media types',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/ping',
    describeRoute({
      description: 'Pong',
      operationId: 'pingServer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerPingResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Ping',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/statistics',
    describeRoute({
      description: 'Retrieve statistics about the entire Immich instance such as asset counts.',
      operationId: 'getServerStatistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerStatsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get statistics',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/storage',
    describeRoute({
      description: 'Retrieve the current storage utilization information of the server.',
      operationId: 'getStorage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerStorageResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get storage',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/version',
    describeRoute({
      description: 'Retrieve the current server version in semantic versioning (semver) format.',
      operationId: 'getServerVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerVersionResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get server version',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/version-check',
    describeRoute({
      description: 'Retrieve information about the last time the version check ran.',
      operationId: 'getVersionCheck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VersionCheckStateResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get version check status',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/version-history',
    describeRoute({
      description: 'Retrieve a list of past versions the server has been on.',
      operationId: 'getVersionHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(ServerVersionHistoryResponseDtoSchema)),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get version history',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
