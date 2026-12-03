import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LibraryOptionsResultDtoSchema } from '../components'

const t = initTRPC.create()

export const LibrariesRouter = t.router({
  getLibrariesAvailableOptions: t.procedure
    .input(
      type({
        'libraryContentType?': type('string | null').describe('Library content type.'),
        'isNewLibrary?': type('boolean').describe('Whether this is a new library.'),
      }),
    )
    .output(LibraryOptionsResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
