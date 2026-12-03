import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
} from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getToolsId: t.procedure
    .input(type({ id: 'string', 'includeVersions?': 'boolean' }))
    .output(ToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersions: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ToolVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionId: t.procedure
    .input(type({ id: 'string', version_id: 'string' }))
    .output(ToolVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTools: t.procedure
    .input(
      type({
        'id?': 'string',
        'alias?': 'string',
        'toolClass?': 'string',
        'descriptorType?': DescriptorTypeSchema,
        'tags?': type('string[]').and(type('unknown[] >= 1')),
        'registry?': 'string',
        'organization?': 'string',
        'name?': 'string',
        'toolname?': 'string',
        'description?': 'string',
        'author?': 'string',
        'checker?': 'boolean',
        'includeVersions?': 'boolean',
        'offset?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ToolSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptor: t.procedure
    .input(type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' }))
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptorRelativePath: t.procedure
    .input(
      type({
        id: 'string',
        type: DescriptorTypeWithPlainSchema,
        version_id: 'string',
        relative_path: type('string').and(/.+/),
      }),
    )
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeTests: t.procedure
    .input(type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' }))
    .output(type(FileWrapperSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeFiles: t.procedure
    .input(
      type({ id: 'string', type: DescriptorTypeSchema, version_id: 'string', 'format?': "'zip'" }),
    )
    .output(type(ToolFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdContainerfile: t.procedure
    .input(type({ id: 'string', version_id: 'string' }))
    .output(type(FileWrapperSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
