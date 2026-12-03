import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema } from '../../components/schemas'

export const GroupsModel = {
  search_groupsQuery: t.Object({
    name: t.Optional(t.String()),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    distance: t.Optional(t.Number({ minimum: 0, maximum: 150, default: 100 })),
    country: t.Optional(t.String()),
    region: t.Optional(t.String()),
    postal_code: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  search_groupsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last group being returned (an integer between start_index and num_groups).',
      }),
    ),
    groups: t.Optional(t.Array(GroupSchema)),
    num_groups: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of groups available.',
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the groups being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of groups being returned per page.',
      }),
    ),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first group being returned (an integer between 1 and num_groups).',
      }),
    ),
  }),
  get_groups_by_idsQuery: t.Object({ group_ids: t.String() }),
  get_groups_by_idsResponse200: t.Array(GroupSchema),
  join_groupsBody: t.Form({
    group_ids: t.String({
      description: 'A comma separated list of the IDs of the groups to join.',
    }),
  }),
  join_groupsResponse200: t.Object({
    groups: t.Optional(
      t.Array(GroupSchema, {
        description:
          "Updated data about the groups and the current users' membership to each group.",
      }),
    ),
    over_group_limit: t.Optional(
      t.Boolean({
        description:
          "When this is true, it means that some of the membership requests weren't processed in order to keep the user from going over the 12 group limit (the membership field of the groups can be used to determine which requests were processed).\n",
      }),
    ),
  }),
  get_groupParams: t.Object({ group_id: t.String() }),
  submit_answersParams: t.Object({ group_id: t.String() }),
  submit_answersBody: t.Record(t.String(), t.String()),
  contact_moderatorsParams: t.Object({ group_id: t.String() }),
  contact_moderatorsBody: t.Form({
    message: t.String({ description: 'The body of the message.' }),
    subject: t.String({ description: 'The subject of the message.' }),
  }),
  leave_groupParams: t.Object({ group_id: t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
