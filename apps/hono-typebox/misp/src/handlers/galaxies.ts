import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AttributeIdSchema,
  EventIdSchema,
  GalaxyIdSchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
  TagCollectionIdSchema,
  DistributionLevelIdSchema,
  UUIDSchema,
} from '../components'

export const galaxiesHandler = new Hono()
  .get('/galaxies', (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies',
    tbValidator('json', Type.Object({ value: Type.Optional(GalaxyValueSearchFilterSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/update', (c) => { throw new Error('Not implemented') })
  .delete(
    '/galaxies/delete/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/import',
    tbValidator('json', Type.Array(ImportGalaxyClusterItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/export/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
