import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, BaseVirtualFolderSchema, FilesystemConfigSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(BaseVirtualFolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      type({
        'confidential_data?': 'number.integer',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe('unique name for this virtual folder'),
        'mapped_path?': type('string').describe(
          'absolute filesystem path to use as virtual folder',
        ),
        'description?': type('string').describe('optional description'),
        'used_quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_quota_update?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Last quota update as unix timestamp in milliseconds'),
        'users?': type('string[]').describe(
          'list of usernames associated with this virtual folder',
        ),
        'filesystem?': FilesystemConfigSchema,
      }),
    )
    .output(BaseVirtualFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersName: t.procedure
    .input(type({ name: 'string', 'confidential_data?': 'number.integer' }))
    .output(BaseVirtualFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'mapped_path?': type('string').describe(
          'absolute filesystem path to use as virtual folder',
        ),
        'description?': type('string').describe('optional description'),
        'used_quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_quota_update?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Last quota update as unix timestamp in milliseconds'),
        'users?': type('string[]').describe(
          'list of usernames associated with this virtual folder',
        ),
        'filesystem?': FilesystemConfigSchema,
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
