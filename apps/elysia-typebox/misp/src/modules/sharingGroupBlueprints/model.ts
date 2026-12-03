import { t, type UnwrapSchema } from 'elysia'
import {
  FullSharingGroupBlueprintSchema,
  OrganisationIdSchema,
  SharingGroupBlueprintEditSchema,
  UUIDSchema,
} from '../../components/schemas'

export const SharingGroupBlueprintsModel = {
  addSharingGroupBlueprintResponse200: t.Object({
    SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema),
  }),
  deleteSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteSharingGroupBlueprintResponse200: t.Object({
    saved: t.Optional(t.Boolean({ example: true })),
    success: t.Optional(t.Boolean({ example: true })),
    name: t.Optional(t.String({ example: 'SharingGroupBlueprint deleted.' })),
    message: t.Optional(t.String({ example: 'SharingGroupBlueprint deleted.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  deleteSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  detachSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  detachSharingGroupBlueprintResponse200: t.Object({
    saved: t.Optional(t.Boolean({ example: true })),
    success: t.Optional(t.Boolean({ example: true })),
    name: t.Optional(t.String({ example: 'Sharing group detached.' })),
    message: t.Optional(t.String({ example: 'Sharing group detached.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  detachSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  editSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editSharingGroupBlueprintBody: t.Object({
    SharingGroupBlueprint: t.Optional(SharingGroupBlueprintEditSchema),
  }),
  editSharingGroupBlueprintResponse200: t.Object({
    SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema),
  }),
  editSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  executeSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  executeSharingGroupBlueprintResponse200: t.Object({
    saved: t.Optional(t.Boolean({ example: true })),
    success: t.Optional(t.Boolean({ example: true })),
    name: t.Optional(
      t.String({
        example:
          'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
      }),
    ),
    message: t.Optional(
      t.String({
        example:
          'Done, 1 sharing group blueprint(s) matched. Sharing group changes: Created: 0. Updated: 1. Failed to create: 0.',
      }),
    ),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  executeSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  viewSharingGroupBlueprintsResponse200: t.Array(
    t.Object({ SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema) }),
  ),
  viewSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  viewSharingGroupBlueprintResponse200: t.Object({
    SharingGroupBlueprint: t.Optional(FullSharingGroupBlueprintSchema),
  }),
  viewSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
  viewOrgsSharingGroupBlueprintParams: t.Object({
    sharingGroupBlueprintId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  viewOrgsSharingGroupBlueprintResponse200: t.Array(
    t.Object({
      Organisation: t.Optional(
        t.Object({
          id: t.Optional(OrganisationIdSchema),
          uuid: t.Optional(UUIDSchema),
          name: t.Optional(t.String({ example: 'Axiom' })),
          sector: t.Optional(t.String({ example: 'Esports' })),
          type: t.Optional(t.String({ example: 'Commercial' })),
          nationality: t.Optional(t.String({ example: 'South Korea' })),
        }),
      ),
    }),
  ),
  viewOrgsSharingGroupBlueprintResponse404: t.Object({
    name: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    message: t.Optional(t.String({ example: 'Invalid SharingGroupBlueprint.' })),
    url: t.Optional(t.String({ example: '/sharing_group_blueprints/<remaining_url_requested>' })),
  }),
} as const

export type SharingGroupBlueprintsModel = {
  [k in keyof typeof SharingGroupBlueprintsModel]: UnwrapSchema<
    (typeof SharingGroupBlueprintsModel)[k]
  >
}
