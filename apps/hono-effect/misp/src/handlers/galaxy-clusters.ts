import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  GalaxyIdSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  UUIDSchema,
} from '../components'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GalaxyClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GalaxyClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyId: Schema.Union([GalaxyIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.Literals(['all', 'default', 'org', 'deleted'])),
          searchall: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
              jsonSchemaExamples: ['botnet'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ galaxyClusterId: Schema.Union([GalaxyClusterIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
