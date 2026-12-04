import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  GroupSchema,
  GroupUserSettingsSchema,
  VirtualFolderSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      type({
        'confidential_data?': 'number.integer',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'name?': type('string').describe('name is unique'),
        'description?': type('string').describe('optional description'),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('creation time as unix timestamp in milliseconds'),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'user_settings?': GroupUserSettingsSchema,
        'virtual_folders?': type(VirtualFolderSchema)
          .array()
          .describe('mapping between virtual SFTPGo paths and folders'),
        'users?': type('string[]').describe('list of usernames associated with this group'),
        'admins?': type('string[]').describe('list of admins usernames associated with this group'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsName: t.procedure
    .input(type({ name: 'string', 'confidential_data?': 'number.integer' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'description?': type('string').describe('optional description'),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('creation time as unix timestamp in milliseconds'),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'user_settings?': GroupUserSettingsSchema,
        'virtual_folders?': type(VirtualFolderSchema)
          .array()
          .describe('mapping between virtual SFTPGo paths and folders'),
        'users?': type('string[]').describe('list of usernames associated with this group'),
        'admins?': type('string[]').describe('list of admins usernames associated with this group'),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
