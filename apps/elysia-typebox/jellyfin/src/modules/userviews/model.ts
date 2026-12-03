import { t, type UnwrapSchema } from 'elysia'
import { SpecialViewOptionDtoSchema } from '../../components/schemas'

export const UserviewsModel = {
  GetUserViewsQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    includeExternalContent: t.Optional(t.Boolean()),
    presetViews: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'unknown',
            'movies',
            'tvshows',
            'music',
            'musicvideos',
            'trailers',
            'homevideos',
            'boxsets',
            'books',
            'photos',
            'livetv',
            'playlists',
            'folders',
          ],
          { description: 'Collection type.', default: undefined },
        ),
      ),
    ),
    includeHidden: t.Optional(t.Boolean({ default: false })),
  }),
  GetGroupingOptionsQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  GetGroupingOptionsResponse200: t.Array(SpecialViewOptionDtoSchema),
} as const

export type UserviewsModel = {
  [k in keyof typeof UserviewsModel]: UnwrapSchema<(typeof UserviewsModel)[k]>
}
