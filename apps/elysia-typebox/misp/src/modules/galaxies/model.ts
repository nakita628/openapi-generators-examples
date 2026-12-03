import { t, type UnwrapSchema } from 'elysia'
import {
  DistributionLevelIdSchema,
  GalaxySchema,
  GalaxyClusterSchema,
  GalaxyMispFormatSchema,
  GalaxyValueSearchFilterSchema,
  ImportGalaxyClusterItemSchema,
} from '../../components/schemas'

export const GalaxiesModel = {
  getGalaxiesResponse200: t.Array(t.Object({ Galaxy: t.Optional(GalaxySchema) })),
  searchGalaxiesBody: t.Object({ value: t.Optional(GalaxyValueSearchFilterSchema) }),
  searchGalaxiesResponse200: t.Array(t.Object({ Galaxy: t.Optional(GalaxySchema) })),
  getGalaxyByIdParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  updateGalaxiesResponse200: t.Object({
    saved: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxies were successfully updated.' }),
        t.Null(),
      ]),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxies were successfully updated.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Galaxies updated.' })),
    message: t.Optional(t.String({ example: 'Galaxies updated.' })),
    url: t.Optional(t.String({ example: '/galaxies/update' })),
  }),
  deleteGalaxyParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteGalaxyResponse200: t.Object({
    saved: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxy was successfully removed.' }),
        t.Null(),
      ]),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxy was successfully removed.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Galaxy deleted' })),
    message: t.Optional(t.String({ example: 'Galaxy deleted' })),
    url: t.Optional(t.String({ example: '/galaxies/delete' })),
  }),
  importGalaxyClusterBody: t.Array(ImportGalaxyClusterItemSchema),
  importGalaxyClusterResponse200: t.Object({
    saved: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxy was successfully imported.' }),
        t.Null(),
      ]),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({ description: 'Present and `true` if the galaxy was successfully imported.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({ example: "'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed." }),
    ),
    message: t.Optional(
      t.String({ example: "'Galaxy clusters imported. 1 imported, 0 ignored, 0 failed." }),
    ),
    url: t.Optional(t.String({ example: '/galaxies/import' })),
  }),
  exportGalaxyClustersParams: t.Object({
    galaxyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  exportGalaxyClustersBody: t.Object({
    Galaxy: t.Optional(
      t.Object({
        default: t.Optional(
          t.Boolean({
            description:
              'Include default galaxy clusters (`GalaxyCluster.default = true`). This flag is additive with `custom`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          }),
        ),
        custom: t.Optional(
          t.Boolean({
            description:
              'Include custom galaxy clusters (`GalaxyCluster.default = false`). This flag is additive with `default`. If both are true, both default and custom clusters are included. If neither is true, no clusters are returned.\n',
          }),
        ),
        distribution: t.Optional(
          t.Union([DistributionLevelIdSchema, t.Array(DistributionLevelIdSchema)], {
            description:
              'Filter galaxy clusters by exact distribution level. May be provided as a single distribution ID or as a list of IDs. When a list is provided, clusters matching any of the given distribution levels are returned. This parameter is an exact metadata filter and does not perform access control.\n',
          }),
        ),
        format: t.Optional(
          t.UnionEnum(['default', 'misp-galaxy'], {
            description:
              'Output format of the export. If set to `misp-galaxy`, the result set is returned in the canonical misp-galaxy format.\n',
            default: undefined,
          }),
        ),
        download: t.Optional(
          t.Boolean({
            description:
              'If true, return the response as a downloadable JSON attachment. If false, return the response body inline.\n',
          }),
        ),
      }),
    ),
  }),
  exportGalaxyClustersResponse200: t.Union([t.Array(GalaxyClusterSchema), GalaxyMispFormatSchema]),
  attachGalaxyClusterParams: t.Object({
    attachTargetId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
    ]),
    attachTargetType: t.UnionEnum(['event', 'attribute', 'tag_collection'], { default: undefined }),
    local: t.Boolean(),
  }),
  attachGalaxyClusterBody: t.Object({
    Galaxy: t.Optional(
      t.Object({
        target_id: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1235,
            description: 'Target galaxy cluster to attach.',
          }),
        ),
      }),
    ),
  }),
  attachGalaxyClusterResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: 'Present and `true` if the galaxy cluster was successfully attached.',
      }),
    ),
    success: t.Optional(
      t.String({ example: 'Cluster attached.', description: 'Status message of the operation.' }),
    ),
    check_publish: t.Optional(t.Boolean()),
  }),
} as const

export type GalaxiesModel = {
  [k in keyof typeof GalaxiesModel]: UnwrapSchema<(typeof GalaxiesModel)[k]>
}
