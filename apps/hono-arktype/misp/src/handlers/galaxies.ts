import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('json', type({ 'value?': GalaxyValueSearchFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxies/view/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/galaxies/update', (c) => { throw new Error('Not implemented') })
  .delete(
    '/galaxies/delete/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/import',
    sValidator('json', type(ImportGalaxyClusterItemSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/export/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    sValidator(
      'json',
      type({
        'Galaxy?': type({
          'default?': type('boolean').describe(
            'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'custom?': type('boolean').describe(
            'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          ),
          'distribution?': type(DistributionLevelIdSchema)
            .or(type(DistributionLevelIdSchema).array())
            .describe(
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
            ),
          'format?': type("'default' | 'misp-galaxy'").describe(
            'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
          ),
          'download?': type('boolean').describe(
            'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    sValidator(
      'param',
      type({
        attachTargetId: type(type(EventIdSchema).or(AttributeIdSchema)).or(TagCollectionIdSchema),
        attachTargetType: "'event' | 'attribute' | 'tag_collection'",
        local: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'Galaxy?': type({
          'target_id?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target galaxy cluster to attach.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
