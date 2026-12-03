import { t, type UnwrapSchema } from 'elysia'
import { EmptyResponseSchema, StoryBaseSchema, StoryResponseSchema } from '../../components/schemas'

export const StoriesModel = {
  getStoryParams: t.Object({ story_gid: t.String() }),
  getStoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getStoryResponse200: t.Object({ data: t.Optional(StoryResponseSchema) }),
  updateStoryParams: t.Object({ story_gid: t.String() }),
  updateStoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateStoryBody: t.Object({ data: t.Optional(StoryBaseSchema) }),
  updateStoryResponse200: t.Object({ data: t.Optional(StoryResponseSchema) }),
  deleteStoryParams: t.Object({ story_gid: t.String() }),
  deleteStoryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteStoryResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type StoriesModel = {
  [k in keyof typeof StoriesModel]: UnwrapSchema<(typeof StoriesModel)[k]>
}
