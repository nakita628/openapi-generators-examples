import { t, type UnwrapSchema } from 'elysia'
import { StorySchema } from '../../components/schemas'

export const RootModel = {
  story_getQuery: t.Object({
    include_relationships: t.Optional(t.Boolean()),
    include_outline: t.Optional(t.Boolean()),
  }),
  story_getResponse200: t.Array(StorySchema),
  story_postQuery: t.Object({ include_outline: t.Optional(t.Boolean()) }),
  story_id_getParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_getQuery: t.Object({
    include_relationships: t.Optional(t.Boolean()),
    include_outline: t.Optional(t.Boolean()),
    full: t.Optional(t.Boolean()),
    refresh_cache: t.Optional(t.Boolean()),
  }),
  story_id_putParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  story_id_putQuery: t.Object({ include_outline: t.Optional(t.Boolean()) }),
  story_id_deleteParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
