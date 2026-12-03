import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(Type.Object({ value: Type.Optional(GalaxyValueSearchFilterSchema) })),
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
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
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
    validator('json', toStandardSchemaV1(Type.Array(ImportGalaxyClusterItemSchema))),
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
      toStandardSchemaV1(Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Galaxy: Type.Optional(
            Type.Object({
              default: Type.Optional(
                Type.Boolean({
                  description:
                    'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              custom: Type.Optional(
                Type.Boolean({
                  description:
                    'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
                }),
              ),
              distribution: Type.Optional(
                Type.Union([DistributionLevelIdSchema, Type.Array(DistributionLevelIdSchema)], {
                  description:
                    'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
                }),
              ),
              format: Type.Optional(
                Type.Union([Type.Literal('default'), Type.Literal('misp-galaxy')], {
                  description:
                    'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
                }),
              ),
              download: Type.Optional(
                Type.Boolean({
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
      toStandardSchemaV1(
        Type.Object({
          attachTargetId: Type.Union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
          attachTargetType: Type.Union([
            Type.Literal('event'),
            Type.Literal('attribute'),
            Type.Literal('tag_collection'),
          ]),
          local: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Galaxy: Type.Optional(
            Type.Object({
              target_id: Type.Optional(
                Type.Integer({ description: 'Target galaxy cluster to attach.', examples: [1235] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
