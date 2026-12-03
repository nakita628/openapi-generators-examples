import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
  GalaxyClusterResponseResponse,
  ExtendedGalaxyClusterResponseResponse,
  GalaxyClusterListResponseResponse,
  PublishGalaxyClusterResponseResponse,
  UnpublishGalaxyClusterResponseResponse,
  DeleteGalaxyClusterResponseResponse,
  RestoreGalaxyClusterResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    describeRoute({
      summary: 'Add galaxy cluster',
      operationId: 'addGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': GalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    ),
    validator('json', toStandardSchemaV1(GalaxyClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    describeRoute({
      summary: 'Edit galaxy cluster',
      operationId: 'editGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': GalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', toStandardSchemaV1(GalaxyClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    describeRoute({
      summary: 'Get galaxy clusters',
      operationId: 'getGalaxyClusters',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': GalaxyClusterListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    describeRoute({
      summary: 'Search galaxy clusters',
      operationId: 'searchGalaxyClusters',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': GalaxyClusterListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('default'),
              Type.Literal('org'),
              Type.Literal('deleted'),
            ]),
          ),
          searchall: Type.Optional(
            Type.String({
              description:
                'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
              examples: ['botnet'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    describeRoute({
      summary: 'Get galaxy cluster by ID',
      operationId: 'getGalaxyClusterById',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': ExtendedGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    describeRoute({
      summary: 'Publish galaxy cluster',
      operationId: 'publishGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': PublishGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    describeRoute({
      summary: 'Unpublish galaxy cluster',
      operationId: 'unpublishGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': UnpublishGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    describeRoute({
      summary: 'Delete galaxy cluster',
      operationId: 'deleteGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': DeleteGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    describeRoute({
      summary: 'Restore galaxy cluster',
      operationId: 'restoreGalaxyCluster',
      tags: ['Galaxy Clusters'],
      responses: {
        '200': RestoreGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
