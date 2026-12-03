import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  postCmsSourceCode202609ExtractAsync: t.procedure
    .input(FileExtractRequestSchema)
    .output(TaskLocatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus: t.procedure
    .input(type({ taskId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(type({ environment: 'string', path: type('string').and(/.+/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(type({ environment: 'string', path: type('string').and(/.+/) }))
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(type({ environment: 'string', path: type('string').and(/.+/) }))
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(type({ environment: 'string', path: type('string').and(/.+/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentMetadataPath: t.procedure
    .input(type({ environment: 'string', path: type('string').and(/.+/), 'properties?': 'string' }))
    .output(AssetFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentValidatePath: t.procedure
    .input(type({ environment: type('string').and(/.+/), path: type('string').and(/.+/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
