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
    .input(type({ path: 'string', 'includeFiles?': 'boolean', 'includeDirectories?': 'boolean' }))
    .output(type(FileSystemEntryInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentDrives: t.procedure.output(type(FileSystemEntryInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnvironmentParentPath: t.procedure
    .input(type({ path: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentValidatePath: t.procedure
    .input(ValidatePathDtoSchema.describe('Validate path object.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
