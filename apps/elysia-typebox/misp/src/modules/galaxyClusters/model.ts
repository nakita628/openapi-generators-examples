import { t, type UnwrapSchema } from 'elysia'
import { ExtendedGalaxyClusterSchema, GalaxyClusterSchema } from '../../components/schemas'

export const GalaxyClustersModel = {
  addGalaxyClusterParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addGalaxyClusterResponse200: t.Object({ GalaxyCluster: t.Optional(GalaxyClusterSchema) }),
  editGalaxyClusterParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editGalaxyClusterResponse200: t.Object({ GalaxyCluster: t.Optional(GalaxyClusterSchema) }),
  getGalaxyClustersParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getGalaxyClustersResponse200: t.Array(
    t.Object({ GalaxyCluster: t.Optional(GalaxyClusterSchema) }),
  ),
  searchGalaxyClustersParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  searchGalaxyClustersBody: t.Object({
    context: t.Optional(t.UnionEnum(['all', 'default', 'org', 'deleted'], { default: undefined })),
    searchall: t.Optional(
      t.String({
        example: 'botnet',
        description:
          'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
      }),
    ),
  }),
  searchGalaxyClustersResponse200: t.Array(
    t.Object({ GalaxyCluster: t.Optional(GalaxyClusterSchema) }),
  ),
  getGalaxyClusterByIdParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getGalaxyClusterByIdResponse200: t.Object({
    GalaxyCluster: t.Optional(ExtendedGalaxyClusterSchema),
  }),
  publishGalaxyClusterParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  publishGalaxyClusterResponse200: t.Object({
    message: t.Optional(
      t.String({ example: 'Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6' }),
    ),
  }),
  unpublishGalaxyClusterParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  unpublishGalaxyClusterResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'GalaxyCluster unpublished' })),
    message: t.Optional(t.String({ example: 'GalaxyCluster unpublished' })),
    url: t.Optional(t.String({ example: '/galaxy_clusters/publish/1' })),
  }),
  deleteGalaxyClusterParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteGalaxyClusterResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Galaxy cluster successfully soft deleted.' })),
    message: t.Optional(t.String({ example: 'Galaxy cluster successfully soft deleted.' })),
    url: t.Optional(t.String({ example: '/galaxy_clusters/delete/1' })),
  }),
  restoreGalaxyClusterParams: t.Object({
    galaxyClusterId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  restoreGalaxyClusterResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'GalaxyCluster restored' })),
    message: t.Optional(t.String({ example: 'GalaxyCluster restored' })),
    url: t.Optional(t.String({ example: '/galaxy_clusters/restore/1' })),
  }),
} as const

export type GalaxyClustersModel = {
  [k in keyof typeof GalaxyClustersModel]: UnwrapSchema<(typeof GalaxyClustersModel)[k]>
}
