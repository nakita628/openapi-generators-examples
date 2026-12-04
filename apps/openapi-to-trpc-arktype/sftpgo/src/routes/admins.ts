import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminFiltersSchema,
  AdminGroupMappingSchema,
  AdminPermissionsSchema,
  AdminSchema,
  ApiResponseSchema,
} from '../components'

const t = initTRPC.create()

export const adminsRouter = t.router({
  getAdmins: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(AdminSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdmins: t.procedure
    .input(AdminSchema)
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername: t.procedure
    .input(
      type({
        username: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'status?': type('0 | 1').describe(
          'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        ),
        'description?': type('string').describe(
          'optional description, for example the admin full name',
        ),
        'password?': type('string').describe(
          'Admin password. For security reasons this field is omitted when you search/get admins',
        ),
        'email?': 'string.email',
        'permissions?': type(AdminPermissionsSchema).array(),
        'filters?': AdminFiltersSchema,
        'additional_info?': type('string').describe('Free form text field'),
        'groups?': type(AdminGroupMappingSchema)
          .array()
          .describe(
            'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
          ),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
          ),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'last_login?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        'role?': type('string').describe(
          'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminsUsername2faDisable: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameForgotPassword: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsUsernameResetPassword: t.procedure
    .input(type({ username: 'string', 'code?': 'string', 'password?': 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
