import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  ValidatePathDtoSchema,
} from '../components'

const t = initTRPC.create()

export const EnvironmentRouter = t.router({
  getEnvironmentDefaultDirectoryBrowser: t.procedure
    .output(DefaultDirectoryBrowserInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDirectoryContents: t.procedure
    .input(
      type({
        path: type('string').describe('The path.'),
        'includeFiles?': type('boolean').describe(
          'An optional filter to include or exclude files from the results. true/false.',
        ),
        'includeDirectories?': type('boolean').describe(
          'An optional filter to include or exclude folders from the results. true/false.',
        ),
      }),
    )
    .output(type(FileSystemEntryInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDrives: t.procedure.output(type(FileSystemEntryInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentNetworkShares: t.procedure
    .output(type(FileSystemEntryInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentParentPath: t.procedure
    .input(type({ path: type('string').describe('The path.') }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentValidatePath: t.procedure.input(ValidatePathDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
