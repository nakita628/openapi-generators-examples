import { t, type UnwrapSchema } from 'elysia'

export const ChangeTagsModel = {
  createEntityTypeByIdChangeTagsParams: t.Object({
    entity_type: t.UnionEnum(['users', 'teams', 'escalation_policies'], { default: undefined }),
    id: t.String(),
  }),
  createEntityTypeByIdChangeTagsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createEntityTypeByIdChangeTagsBody: t.Object(
    {
      add: t.Optional(
        t.Array(
          t.Object(
            {
              type: t.UnionEnum(['tag', 'tag_reference'], { default: undefined }),
              label: t.Optional(
                t.String({
                  maxLength: 191,
                  description: 'The label of the tag. Should be used when type is "tag".',
                }),
              ),
              id: t.ReadonlyOptional(
                t.String({
                  description: 'The id of the tag. Should be used when type is "tag_reference".',
                  readOnly: true,
                }),
              ),
            },
            { title: 'Tags to add' },
          ),
          {
            description:
              'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
          },
        ),
      ),
      remove: t.Optional(
        t.Array(
          t.Object(
            {
              type: t.Literal('tag_reference'),
              id: t.Readonly(t.String({ description: 'The id of the tag', readOnly: true })),
            },
            { title: 'Tags to remove.' },
          ),
          { description: 'Array of tag references to remove from the entity.' },
        ),
      ),
    },
    { description: 'Tags to add to or remove from the entity.' },
  ),
  createEntityTypeByIdChangeTagsResponse200: t.Object({}),
  createEntityTypeByIdChangeTagsResponse400: t.Unknown(),
  createEntityTypeByIdChangeTagsResponse401: t.Unknown(),
  createEntityTypeByIdChangeTagsResponse403: t.Unknown(),
  createEntityTypeByIdChangeTagsResponse429: t.Unknown(),
} as const

export type ChangeTagsModel = {
  [k in keyof typeof ChangeTagsModel]: UnwrapSchema<(typeof ChangeTagsModel)[k]>
}
