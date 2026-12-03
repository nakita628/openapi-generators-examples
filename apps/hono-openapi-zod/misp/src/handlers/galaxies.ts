import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttributeIdSchema,
  EventIdSchema,
  GalaxyIdSchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
  TagCollectionIdSchema,
  DistributionLevelIdSchema,
  UUIDSchema,
  GalaxyListResponseResponse,
  ExtendedGalaxyResponseResponse,
  UpdateGalaxiesResponseResponse,
  DeleteGalaxyResponseResponse,
  ImportGalaxyClusterResponseResponse,
  ExportGalaxyClustersResponseResponse,
  AttachGalaxyClusterResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const galaxiesHandler = new Hono()
  .get(
    '/galaxies',
    describeRoute({
      summary: 'Get galaxies',
      operationId: 'getGalaxies',
      tags: ['Galaxies'],
      responses: {
        '200': GalaxyListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies',
    describeRoute({
      summary: 'Search galaxies',
      operationId: 'searchGalaxies',
      tags: ['Galaxies'],
      responses: {
        '200': GalaxyListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    describeRoute({
      summary: 'Get galaxy by ID',
      operationId: 'getGalaxyById',
      tags: ['Galaxies'],
      responses: {
        '200': ExtendedGalaxyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/update',
    describeRoute({
      summary: 'Force update the galaxies with the galaxy json definitions',
      operationId: 'updateGalaxies',
      tags: ['Galaxies'],
      responses: {
        '200': UpdateGalaxiesResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/galaxies/delete/:galaxyId',
    describeRoute({
      summary: 'Delete a galaxy',
      operationId: 'deleteGalaxy',
      tags: ['Galaxies'],
      responses: {
        '200': DeleteGalaxyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/import',
    describeRoute({
      summary: 'Import a galaxy cluster',
      operationId: 'importGalaxyCluster',
      tags: ['Galaxies'],
      responses: {
        '200': ImportGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', z.array(ImportGalaxyClusterItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/export/:galaxyId',
    describeRoute({
      summary: 'Export galaxy clusters',
      operationId: 'exportGalaxyClusters',
      tags: ['Galaxies'],
      responses: {
        '200': ExportGalaxyClustersResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    validator(
      'json',
      z.object({
        Galaxy: z
          .object({
            default: z
              .boolean()
              .meta({
                description:
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            custom: z
              .boolean()
              .meta({
                description:
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
              })
              .exactOptional(),
            distribution: z
              .xor([DistributionLevelIdSchema, z.array(DistributionLevelIdSchema)])
              .meta({
                description:
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
              })
              .exactOptional(),
            format: z
              .enum(['default', 'misp-galaxy'])
              .meta({
                description:
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    describeRoute({
      summary: 'Attach the galaxy cluster tag a given entity',
      operationId: 'attachGalaxyCluster',
      tags: ['Galaxies'],
      responses: {
        '200': AttachGalaxyClusterResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        attachTargetId: z.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: z.enum(['event', 'attribute', 'tag_collection']),
        local: z.stringbool(),
      }),
    ),
    validator(
      'json',
      z.object({
        Galaxy: z
          .object({
            target_id: z
              .int32()
              .meta({ description: 'Target galaxy cluster to attach.', examples: [1235] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
