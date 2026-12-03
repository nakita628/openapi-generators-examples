import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(type({ resource: 'string', 'include?': 'string' }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(
      type({
        'name?': type('string').describe(
          'Name of the folder to create. Required if **path** is not used',
        ),
        'parentResource?': type('string').describe(
          'Resource identifier where to create a folder. Required if **path** is not used',
        ),
        'path?': type('string').describe(
          "Fully-qualified path to the new folder including folder's name",
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResources: t.procedure
    .input(
      type({ resources: type('string[]').describe('Resource identifiers of items to delete.') }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCompress: t.procedure
    .input(
      type({
        'archiveName?': type('string').describe(
          'Name of the zip archive to create. If left blank, current date will be used.',
        ),
        'parentResource?': type('string').describe(
          'Resource identifier of the folder where zip archive should be created.',
        ),
        resources: type('string[]').describe(
          'Resource identifiers for file(s)/folder(s) to include in new zip file',
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCopy: t.procedure
    .input(
      type({
        parentResource: type('string').describe(
          'Resource identifier for folder where items will be copied to.',
        ),
        resources: type('string[]').describe(
          'Resource identifier(s) of items to be copied to a new location',
        ),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDownload: t.procedure
    .input(type({ 'resources[]': 'string[]', 'downloadArchiveName?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesExtract: t.procedure
    .input(
      type({
        parentResource: type('string').describe(
          'Resource identifier for folder files should be extracted to.',
        ),
        resource: type('string').describe('Resource identifier of zip archive to be extracted.'),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesList: t.procedure
    .input(
      type({
        resource: 'string',
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
        'name?': 'string',
        'include?': 'string',
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesListId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
        'include?': 'string',
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesMove: t.procedure
    .input(
      type({
        parentResource: type('string').describe(
          'Resource identifier of folder to move files/folders to.',
        ),
        resources: type('string[]').describe('Array containing file/folder paths to move.'),
      }),
    )
    .output(ResourceCopyMoveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesPreview: t.procedure
    .input(
      type({
        resource: 'string',
        size: "'small' | 'medium' | 'large'",
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PreviewFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesUpload: t.procedure
    .input(
      type({
        path: 'string',
        fileSize: 'number.integer',
        'resume?': 'boolean',
        'allowOverwrite?': 'boolean',
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    )
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('The new name for the resource (file or folder).'),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
