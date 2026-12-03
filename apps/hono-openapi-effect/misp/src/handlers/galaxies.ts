import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ value: Schema.optionalKey(GalaxyValueSearchFilterSchema) }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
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
    validator('json', Schema.toStandardSchemaV1(Schema.Array(ImportGalaxyClusterItemSchema))),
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
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              default: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              custom: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              distribution: Schema.optionalKey(
                Schema.Union([
                  DistributionLevelIdSchema,
                  Schema.Array(DistributionLevelIdSchema),
                ]).annotate({
                  description:
                    'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                }),
              ),
              format: Schema.optionalKey(
                Schema.Literals(['default', 'misp-galaxy']).annotate({
                  description:
                    'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachTargetId: Schema.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
          attachTargetType: Schema.Literals(['event', 'attribute', 'tag_collection']),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Galaxy: Schema.optionalKey(
            Schema.Struct({
              target_id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Target galaxy cluster to attach.',
                  jsonSchemaExamples: [1235],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
