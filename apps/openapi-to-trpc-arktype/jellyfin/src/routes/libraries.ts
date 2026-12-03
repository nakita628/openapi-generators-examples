import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionTypeSchema, LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(type({ 'libraryContentType?': CollectionTypeSchema, 'isNewLibrary?': 'boolean' }))
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
