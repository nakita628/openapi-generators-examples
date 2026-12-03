import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const galaxiesHandler = new Hono()
  .get('/galaxies', (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies',
    sValidator('json', v.partial(v.object({ value: GalaxyValueSearchFilterSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/update', (c) => { throw new Error('Not implemented') })
  .delete(
    '/galaxies/delete/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/import', sValidator('json', v.array(ImportGalaxyClusterItemSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/galaxies/export/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
