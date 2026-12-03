import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
} from '../components'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    sValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    sValidator('param', z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      z.object({
        context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
        searchall: z
          .string()
          .meta({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            examples: ['botnet'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    sValidator(
      'param',
      z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
