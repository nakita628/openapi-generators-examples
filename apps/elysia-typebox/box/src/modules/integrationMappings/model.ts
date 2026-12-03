import { t, type UnwrapSchema } from 'elysia'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSlackOptionsSchema,
} from '../../components/schemas'

export const IntegrationMappingsModel = {
  get_integration_mappings_slackQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    partner_item_type: t.Optional(t.Literal('channel')),
    partner_item_id: t.Optional(t.String()),
    box_item_id: t.Optional(t.String()),
    box_item_type: t.Optional(t.Literal('folder')),
    is_manually_created: t.Optional(t.Boolean()),
  }),
  put_integration_mappings_slack_idParams: t.Object({ integration_mapping_id: t.String() }),
  put_integration_mappings_slack_idBody: t.Object({
    box_item: t.Optional(IntegrationMappingBoxItemSlackSchema),
    options: t.Optional(IntegrationMappingSlackOptionsSchema),
  }),
  delete_integration_mappings_slack_idParams: t.Object({ integration_mapping_id: t.String() }),
  get_integration_mappings_teamsQuery: t.Object({
    partner_item_type: t.Optional(t.UnionEnum(['channel', 'team'], { default: undefined })),
    partner_item_id: t.Optional(t.String()),
    box_item_id: t.Optional(t.String()),
    box_item_type: t.Optional(t.Literal('folder')),
  }),
  put_integration_mappings_teams_idParams: t.Object({ integration_mapping_id: t.String() }),
  put_integration_mappings_teams_idBody: t.Object({
    box_item: t.Optional(t.Intersect([FolderReferenceSchema, t.Unknown()])),
  }),
  delete_integration_mappings_teams_idParams: t.Object({ integration_mapping_id: t.String() }),
} as const

export type IntegrationMappingsModel = {
  [k in keyof typeof IntegrationMappingsModel]: UnwrapSchema<(typeof IntegrationMappingsModel)[k]>
}
