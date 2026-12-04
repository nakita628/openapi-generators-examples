import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(APIKeySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(APIKeySchema)
    .output(type({ 'mesage?': 'string', 'key?': type('string').describe('generated API key') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysId: t.procedure
    .input(type({ id: 'string' }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApikeysId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('User friendly key name'),
        'key?': type('string').describe(
          'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
        ),
        'scope?': APIKeyScopeSchema,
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
        'last_use_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        'expires_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('expiration time as unix timestamp in milliseconds'),
        'description?': type('string').describe('optional description'),
        'user?': type('string').describe(
          'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
        ),
        'admin?': type('string').describe(
          'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
