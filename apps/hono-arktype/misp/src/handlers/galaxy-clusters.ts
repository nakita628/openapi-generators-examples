import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
} from '../components'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) })),
    sValidator(
      'json',
      type({
        'context?': "'all' | 'default' | 'org' | 'deleted'",
        'searchall?': type('string').describe(
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    sValidator('param', type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
