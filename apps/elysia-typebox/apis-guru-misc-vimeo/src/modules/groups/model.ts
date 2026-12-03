import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  get_groupsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('featured')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'followers', 'relevant', 'videos'], {
        default: undefined,
      }),
    ),
  }),
  get_groupParams: t.Object({ group_id: t.Number({ example: 1108 }) }),
  delete_groupParams: t.Object({ group_id: t.Number({ example: 1108 }) }),
  get_group_membersParams: t.Object({ group_id: t.Number({ example: 1108 }) }),
  get_group_membersQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('moderators')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_group_videosParams: t.Object({ group_id: t.Number({ example: 1108 }) }),
  get_group_videosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'], {
        default: undefined,
      }),
    ),
  }),
  get_group_videoParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  add_video_to_groupParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_from_groupParams: t.Object({
    group_id: t.Number({ example: 1108 }),
    video_id: t.Number({ example: 258684937 }),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
