import { t, type UnwrapSchema } from 'elysia'

export const ActionModel = {
  getActionOrganization_activity_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
  }),
  getActionOrganization_activity_list_htmlQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
  }),
  getActionOrganization_autocompleteQuery: t.Object({
    q: t.Optional(t.String({ default: 'ministry' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
  getActionOrganization_follower_countQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
  }),
  getActionOrganization_follower_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
  }),
  getActionOrganization_listQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  getActionOrganization_list_for_userQuery: t.Object({
    permission: t.Optional(t.String({ default: '"edit_group"' })),
  }),
  getActionOrganization_revision_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
  }),
  getActionOrganization_showQuery: t.Object({
    id: t.Optional(t.String({ default: 'ministry-of-agriculture' })),
    include_datasets: t.Optional(t.Boolean({ default: true })),
  }),
  getActionPackage_activity_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'grizzly-bear-population-units' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 31 })),
  }),
  getActionPackage_activity_list_htmlQuery: t.Object({
    id: t.Optional(t.String({ default: 'grizzly-bear-population-units' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 31 })),
  }),
  getActionPackage_autocompleteQuery: t.Object({
    q: t.Optional(t.String({ default: '"Okanagan Lake"' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  getActionPackage_listQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  getActionPackage_relationships_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'grizzly-bear-population-units' })),
    id2: t.Optional(t.String({ default: 'important-fossil-areas' })),
    rel: t.Optional(t.String()),
  }),
  getActionPackage_revision_listQuery: t.Object({
    id: t.Optional(t.String({ default: 'grizzly-bear-population-units' })),
  }),
  getActionPackage_searchQuery: t.Object({
    q: t.Optional(t.String({ default: '"Okanagan Lake"' })),
  }),
  getActionPackage_showQuery: t.Object({
    id: t.Optional(t.String({ default: 'grizzly-bear-population-units' })),
  }),
  getActionRelated_listQuery: t.Object({
    id: t.Optional(t.String()),
    dataset: t.Optional(t.String()),
    type_filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    featured: t.Optional(t.String()),
  }),
  getActionResource_searchQuery: t.Object({
    query: t.Optional(t.String({ default: 'format:csv' })),
    fields: t.Optional(t.String()),
    order_by: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getActionResource_showQuery: t.Object({
    id: t.Optional(t.String({ default: 'e6c8bb1d-3726-418b-9b7e-1d97a9bbb817' })),
    include_tracking: t.Optional(t.Boolean({ default: false })),
  }),
  getActionTag_listQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
} as const

export type ActionModel = { [k in keyof typeof ActionModel]: UnwrapSchema<(typeof ActionModel)[k]> }
