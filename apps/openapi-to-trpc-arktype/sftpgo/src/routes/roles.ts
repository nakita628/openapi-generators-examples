import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(RoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(RoleSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesName: t.procedure
    .input(type({ name: 'string' }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRolesName: t.procedure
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
        'users?': type('string[]').describe('list of usernames associated with this group'),
        'admins?': type('string[]').describe('list of admins usernames associated with this group'),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
