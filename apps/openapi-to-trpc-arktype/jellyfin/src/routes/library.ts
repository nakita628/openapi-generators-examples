import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddVirtualFolderDtoSchema,
  BaseItemDtoQueryResultSchema,
  CollectionTypeOptionsSchema,
  MediaPathDtoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

const t = initTRPC.create()

export const LibraryRouter = t.router({
  postLibraryMediaUpdated: t.procedure
    .input(MediaUpdateInfoDtoSchema.describe('Media Update Info Dto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryMediaFolders: t.procedure
    .input(type({ 'isHidden?': 'boolean' }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesAdded: t.procedure
    .input(type({ 'tmdbId?': 'string', 'imdbId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryMoviesUpdated: t.procedure
    .input(type({ 'tmdbId?': 'string', 'imdbId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibraryPhysicalPaths: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesAdded: t.procedure.input(type({ 'tvdbId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibrarySeriesUpdated: t.procedure.input(type({ 'tvdbId?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLibraryVirtualFolders: t.procedure.output(type(VirtualFolderInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibraryVirtualFolders: t.procedure
    .input(
      type({
        'name?': type('string').and(/^(?:\S(?:.*\S)?)$/),
        'collectionType?': CollectionTypeOptionsSchema,
        'paths?': 'string[]',
        'refreshLibrary?': 'boolean',
        body: AddVirtualFolderDtoSchema.describe('Add virtual folder dto.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFolders: t.procedure
    .input(type({ 'name?': 'string', 'refreshLibrary?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersLibraryOptions: t.procedure
    .input(UpdateLibraryOptionsDtoSchema.describe('Update library options dto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersName: t.procedure
    .input(type({ 'name?': 'string', 'newName?': 'string', 'refreshLibrary?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPaths: t.procedure
    .input(
      type({ 'refreshLibrary?': 'boolean', body: MediaPathDtoSchema.describe('Media Path dto.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLibraryVirtualFoldersPaths: t.procedure
    .input(type({ 'name?': 'string', 'path?': 'string', 'refreshLibrary?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibraryVirtualFoldersPathsUpdate: t.procedure
    .input(UpdateMediaPathRequestDtoSchema.describe('Update library options dto.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
