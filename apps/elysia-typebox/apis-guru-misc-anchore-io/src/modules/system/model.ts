import { t, type UnwrapSchema } from 'elysia'
import {
  AnchoreErrorCodeSchema,
  FeedMetadataSchema,
  GateSpecSchema,
} from '../../components/schemas'

export const SystemModel = {
  describe_error_codesResponse200: t.Array(AnchoreErrorCodeSchema, {
    description: 'List of Error Code Descriptions',
  }),
  get_system_feedsResponse200: t.Array(FeedMetadataSchema),
  post_system_feedsQuery: t.Object({
    flush: t.Optional(t.Boolean()),
    sync: t.Optional(t.Boolean()),
  }),
  toggle_feed_enabledParams: t.Object({ feed: t.String() }),
  toggle_feed_enabledQuery: t.Object({ enabled: t.Boolean() }),
  delete_feedParams: t.Object({ feed: t.String() }),
  toggle_group_enabledParams: t.Object({ feed: t.String(), group: t.String() }),
  toggle_group_enabledQuery: t.Object({ enabled: t.Boolean() }),
  toggle_group_enabledResponse200: t.Array(FeedMetadataSchema),
  delete_feed_groupParams: t.Object({ feed: t.String(), group: t.String() }),
  describe_policyResponse200: t.Array(GateSpecSchema, {
    description: 'List of Gate specifications',
  }),
  get_services_by_nameParams: t.Object({ servicename: t.String() }),
  get_services_by_name_and_hostParams: t.Object({ servicename: t.String(), hostid: t.String() }),
  delete_serviceParams: t.Object({ servicename: t.String(), hostid: t.String() }),
  test_webhookParams: t.Object({ webhook_type: t.String() }),
  test_webhookQuery: t.Object({
    notification_type: t.Optional(
      t.UnionEnum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'], {
        default: 'tag_update',
      }),
    ),
  }),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
