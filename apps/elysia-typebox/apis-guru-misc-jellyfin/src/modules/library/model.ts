import { t, type UnwrapSchema } from 'elysia'
import { MediaUpdateInfoDtoSchema, VirtualFolderInfoSchema } from '../../components/schemas'

export const LibraryModel = {
  PostUpdatedMediaBody: t.Array(MediaUpdateInfoDtoSchema, {
    description: 'A list of updated media paths.',
  }),
  GetMediaFoldersQuery: t.Object({
    isHidden: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by folders that are marked hidden, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  PostAddedMoviesQuery: t.Object({
    tmdbId: t.Optional(t.Union([t.String({ description: 'The tmdbId.' }), t.Null()])),
    imdbId: t.Optional(t.Union([t.String({ description: 'The imdbId.' }), t.Null()])),
  }),
  PostUpdatedMoviesQuery: t.Object({
    tmdbId: t.Optional(t.Union([t.String({ description: 'The tmdbId.' }), t.Null()])),
    imdbId: t.Optional(t.Union([t.String({ description: 'The imdbId.' }), t.Null()])),
  }),
  GetPhysicalPathsResponse200: t.Array(t.String()),
  PostAddedSeriesQuery: t.Object({
    tvdbId: t.Optional(t.Union([t.String({ description: 'The tvdbId.' }), t.Null()])),
  }),
  PostUpdatedSeriesQuery: t.Object({
    tvdbId: t.Optional(t.Union([t.String({ description: 'The tvdbId.' }), t.Null()])),
  }),
  GetVirtualFoldersResponse200: t.Array(VirtualFolderInfoSchema),
  AddVirtualFolderQuery: t.Object({
    name: t.Optional(
      t.Union([t.String({ description: 'The name of the virtual folder.' }), t.Null()]),
    ),
    collectionType: t.Optional(
      t.Union([t.String({ description: 'The type of the collection.' }), t.Null()]),
    ),
    paths: t.Optional(
      t.Union([t.Array(t.String(), { description: 'The paths of the virtual folder.' }), t.Null()]),
    ),
    refreshLibrary: t.Optional(
      t.Boolean({ description: 'Whether to refresh the library.', default: false }),
    ),
  }),
  RemoveVirtualFolderQuery: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'The name of the folder.' }), t.Null()])),
    refreshLibrary: t.Optional(
      t.Boolean({ description: 'Whether to refresh the library.', default: false }),
    ),
  }),
  RenameVirtualFolderQuery: t.Object({
    name: t.Optional(
      t.Union([t.String({ description: 'The name of the virtual folder.' }), t.Null()]),
    ),
    newName: t.Optional(t.Union([t.String({ description: 'The new name.' }), t.Null()])),
    refreshLibrary: t.Optional(
      t.Boolean({ description: 'Whether to refresh the library.', default: false }),
    ),
  }),
  AddMediaPathQuery: t.Object({
    refreshLibrary: t.Optional(
      t.Boolean({ description: 'Whether to refresh the library.', default: false }),
    ),
  }),
  RemoveMediaPathQuery: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'The name of the library.' }), t.Null()])),
    path: t.Optional(t.Union([t.String({ description: 'The path to remove.' }), t.Null()])),
    refreshLibrary: t.Optional(
      t.Boolean({ description: 'Whether to refresh the library.', default: false }),
    ),
  }),
  UpdateMediaPathQuery: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'The name of the library.' }), t.Null()])),
  }),
} as const

export type LibraryModel = {
  [k in keyof typeof LibraryModel]: UnwrapSchema<(typeof LibraryModel)[k]>
}
