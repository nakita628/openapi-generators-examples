import { t, type UnwrapSchema } from 'elysia'

export const TagGroupsJsonModel = {
  listTagGroupsResponse200: t.Object(
    {
      tag_groups: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            tags: t.Array(
              t.Object(
                {
                  id: t.Integer({ maximum: 9007199254740991 }),
                  name: t.String(),
                  slug: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            parent_tag: t.Array(
              t.Object(
                {
                  id: t.Integer({ maximum: 9007199254740991 }),
                  name: t.String(),
                  slug: t.String(),
                },
                { additionalProperties: false },
              ),
            ),
            one_per_topic: t.Boolean(),
            permissions: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  createTagGroupBody: t.Object({ name: t.String() }, { additionalProperties: false }),
  createTagGroupResponse200: t.Object(
    {
      tag_group: t.Object({
        id: t.Integer({ maximum: 9007199254740991 }),
        name: t.String(),
        tags: t.Array(
          t.Object({
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            slug: t.String(),
          }),
        ),
        parent_tag: t.Array(
          t.Object({
            id: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            slug: t.String(),
          }),
        ),
        one_per_topic: t.Boolean(),
        permissions: t.Object({}),
      }),
    },
    { additionalProperties: false },
  ),
} as const

export type TagGroupsJsonModel = {
  [k in keyof typeof TagGroupsJsonModel]: UnwrapSchema<(typeof TagGroupsJsonModel)[k]>
}
