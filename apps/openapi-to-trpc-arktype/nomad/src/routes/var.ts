import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VariableItemsSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const varRouter = t.router({
  getVarPath: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        path: 'string',
      }),
    )
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVarPath: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        path: 'string',
        'cas?': 'number.integer',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'CreateTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Items?': VariableItemsSchema,
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'ModifyTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Namespace?': 'string',
        'Path?': 'string',
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVarPath: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        path: 'string',
        'cas?': 'number.integer',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'CreateTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Items?': VariableItemsSchema,
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'ModifyTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Namespace?': 'string',
        'Path?': 'string',
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVarPath: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        path: 'string',
        'cas?': 'number.integer',
        'CreateIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'CreateTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Items?': VariableItemsSchema,
        'ModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'ModifyTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Namespace?': 'string',
        'Path?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
