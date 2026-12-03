import { t, type UnwrapSchema } from 'elysia'

export const TagGroupsJsonModel = {
  listTagGroupsResponse200: t.Object({
    tag_groups: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          name: t.Optional(t.String()),
          one_per_topic: t.Optional(t.Boolean()),
          parent_tag_name: t.Optional(t.Array(t.Unknown())),
          permissions: t.Optional(
            t.Object({ staff: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
          ),
          tag_names: t.Optional(t.Array(t.Unknown())),
        }),
      ),
    ),
  }),
  createTagGroupBody: t.Object({ name: t.String() }, { additionalProperties: false }),
  createTagGroupResponse200: t.Object(
    {
      tag_group: t.Object({
        id: t.Integer({ maximum: 9007199254740991 }),
        name: t.String(),
        one_per_topic: t.Boolean(),
        parent_tag_name: t.Array(t.Unknown()),
        permissions: t.Object({}),
        tag_names: t.Array(t.Unknown()),
      }),
    },
    { additionalProperties: false },
  ),
} as const

export type TagGroupsJsonModel = {
  [k in keyof typeof TagGroupsJsonModel]: UnwrapSchema<(typeof TagGroupsJsonModel)[k]>
}
