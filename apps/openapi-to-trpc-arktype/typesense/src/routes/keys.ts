import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyDeleteResponseSchema,
  ApiKeySchema,
  ApiKeySchemaSchema,
  ApiKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure.output(ApiKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKeys: t.procedure
    .input(ApiKeySchemaSchema)
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyId: t.procedure
    .input(
      type({
        keyId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyId: t.procedure
    .input(
      type({
        keyId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiKeyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
