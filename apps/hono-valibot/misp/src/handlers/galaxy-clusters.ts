import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
} from '../components'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          context: v.picklist(['all', 'default', 'org', 'deleted']),
          searchall: v.pipe(
            v.string(),
            v.description(
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            ),
            v.metadata({ examples: ['botnet'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    sValidator(
      'param',
      v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
