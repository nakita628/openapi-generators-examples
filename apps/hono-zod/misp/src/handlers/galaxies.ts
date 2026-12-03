import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const galaxiesHandler = new Hono()
  .get('/galaxies', (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies',
    sValidator('json', z.object({ value: GalaxyValueSearchFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/update', (c) => { throw new Error('Not implemented') })
  .delete(
    '/galaxies/delete/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/import', sValidator('json', z.array(ImportGalaxyClusterItemSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies/export/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        attachTargetId: z.union([EventIdSchema, AttributeIdSchema, TagCollectionIdSchema]),
        attachTargetType: z.enum(['event', 'attribute', 'tag_collection']),
        local: z.stringbool(),
      }),
    ),
    sValidator(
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
