import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('json', v.partial(v.object({ value: GalaxyValueSearchFilterSchema }))),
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
    validator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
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
    validator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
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
    validator('json', v.array(ImportGalaxyClusterItemSchema)),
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
    validator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    validator(
      'json',
      v.partial(
        v.object({
          Galaxy: v.partial(
            v.object({
              default: v.pipe(
                v.boolean(),
                v.description(
                  'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              custom: v.pipe(
                v.boolean(),
                v.description(
                  'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                ),
              ),
              distribution: v.pipe(
                v.union([DistributionLevelIdSchema, v.array(DistributionLevelIdSchema)]),
                v.description(
                  'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                ),
              ),
              format: v.pipe(
                v.picklist(['default', 'misp-galaxy']),
                v.description(
                  'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                ),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                ),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        attachTargetId: v.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: v.picklist(['event', 'attribute', 'tag_collection']),
        local: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Galaxy: v.partial(
            v.object({
              target_id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Target galaxy cluster to attach.'),
                v.metadata({ examples: [1235] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
