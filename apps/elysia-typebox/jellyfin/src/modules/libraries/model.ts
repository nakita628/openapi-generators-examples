import { t, type UnwrapSchema } from 'elysia'

export const LibrariesModel = {
  GetLibraryOptionsInfoQuery: t.Object({
    libraryContentType: t.Optional(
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
    isNewLibrary: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type LibrariesModel = {
  [k in keyof typeof LibrariesModel]: UnwrapSchema<(typeof LibrariesModel)[k]>
}
