import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  LibraryOptionsSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

const t = initTRPC.create()

export const LibraryRouter = t.router({
  postLibraryMediaUpdated: t.procedure
    .input(type(MediaUpdateInfoDtoSchema).array().describe('A list of updated media paths.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(
      type({
        'isHidden?': type('boolean | null').describe(
          'Optional. Filter by folders that are marked hidden, or not.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLibraryRefresh: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure
    .input(type({ 'tvdbId?': type('string | null').describe('The tvdbId.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibrarySeriesUpdated: t.procedure
    .input(type({ 'tvdbId?': type('string | null').describe('The tvdbId.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryVirtualFolders: t.procedure.output(type(VirtualFolderInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryVirtualFolders: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'collectionType?': type('string | null').describe('The type of the collection.'),
        'paths?': type('string[] | null').describe('The paths of the virtual folder.'),
        'refreshLibrary?': type('boolean').describe('Whether to refresh the library.'),
        'LibraryOptions?': LibraryOptionsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the folder.'),
        'refreshLibrary?': type('boolean').describe('Whether to refresh the library.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(UpdateLibraryOptionsDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'newName?': type('string | null').describe('The new name.'),
        'refreshLibrary?': type('boolean').describe('Whether to refresh the library.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      type({
        'refreshLibrary?': type('boolean').describe('Whether to refresh the library.'),
        Name: type('string').describe('Gets or sets the name of the library.'),
        'Path?': type('string | null').describe('Gets or sets the path to add.'),
        'PathInfo?': MediaPathInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the library.'),
        'path?': type('string | null').describe('The path to remove.'),
        'refreshLibrary?': type('boolean').describe('Whether to refresh the library.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the library.'),
        'NetworkPath?': 'string | null',
        'Path?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
