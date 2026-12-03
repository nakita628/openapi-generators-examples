import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GalaxyClusterSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GalaxyClusterSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.Literals(['all', 'default', 'org', 'deleted'])),
          searchall: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
              jsonSchemaExamples: ['botnet'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
