import { t, type UnwrapSchema } from 'elysia'
import {
  AddVirtualFolderDtoSchema,
  MediaPathDtoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
  VirtualFolderInfoSchema,
} from '../../components/schemas'

export const LibraryModel = {
  PostUpdatedMediaBody: MediaUpdateInfoDtoSchema,
  GetMediaFoldersQuery: t.Object({ isHidden: t.Optional(t.Boolean()) }),
  PostAddedMoviesQuery: t.Object({
    tmdbId: t.Optional(t.String()),
    imdbId: t.Optional(t.String()),
  }),
  PostUpdatedMoviesQuery: t.Object({
    tmdbId: t.Optional(t.String()),
    imdbId: t.Optional(t.String()),
  }),
  GetPhysicalPathsResponse200: t.Array(t.String()),
  PostAddedSeriesQuery: t.Object({ tvdbId: t.Optional(t.String()) }),
  PostUpdatedSeriesQuery: t.Object({ tvdbId: t.Optional(t.String()) }),
  GetVirtualFoldersResponse200: t.Array(VirtualFolderInfoSchema),
  AddVirtualFolderQuery: t.Object({
    name: t.Optional(t.String({ pattern: '^(?:\\S(?:.*\\S)?)$' })),
    collectionType: t.Optional(
      t.UnionEnum(
        ['movies', 'tvshows', 'music', 'musicvideos', 'homevideos', 'boxsets', 'books', 'mixed'],
        { description: 'The collection type options.', default: undefined },
      ),
    ),
    paths: t.Optional(t.Array(t.String())),
    refreshLibrary: t.Optional(t.Boolean({ default: false })),
  }),
  AddVirtualFolderBody: AddVirtualFolderDtoSchema,
  RemoveVirtualFolderQuery: t.Object({
    name: t.Optional(t.String()),
    refreshLibrary: t.Optional(t.Boolean({ default: false })),
  }),
  UpdateLibraryOptionsBody: UpdateLibraryOptionsDtoSchema,
  RenameVirtualFolderQuery: t.Object({
    name: t.Optional(t.String()),
    newName: t.Optional(t.String()),
    refreshLibrary: t.Optional(t.Boolean({ default: false })),
  }),
  AddMediaPathQuery: t.Object({ refreshLibrary: t.Optional(t.Boolean({ default: false })) }),
  AddMediaPathBody: MediaPathDtoSchema,
  RemoveMediaPathQuery: t.Object({
    name: t.Optional(t.String()),
    path: t.Optional(t.String()),
    refreshLibrary: t.Optional(t.Boolean({ default: false })),
  }),
  UpdateMediaPathBody: UpdateMediaPathRequestDtoSchema,
} as const

export type LibraryModel = {
  [k in keyof typeof LibraryModel]: UnwrapSchema<(typeof LibraryModel)[k]>
}
