import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
} from '../components'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    tbValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    tbValidator('json', GalaxyClusterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    tbValidator('param', Type.Object({ galaxyId: Type.Union([GalaxyIdSchema, UUIDSchema]) })),
    tbValidator(
      'json',
      Type.Object({
        context: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('default'),
            Type.Literal('org'),
            Type.Literal('deleted'),
          ]),
        ),
        searchall: Type.Optional(
          Type.String({
            description:
              'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
            examples: ['botnet'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    tbValidator(
      'param',
      Type.Object({ galaxyClusterId: Type.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
