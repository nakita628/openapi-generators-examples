import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ProviderDetailResponseSchema,
  ProviderResponseSchema,
  ProvidersCountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(
      type({
        'capability?': 'string',
        'dataset$filter?': 'string',
        'fullAccountNumberFields?': 'string',
        'institutionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': 'string',
        'priority?': 'string',
        'providerId?': 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'top?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersCount: t.procedure
    .input(
      type({
        'capability?': 'string',
        'dataset$filter?': 'string',
        'fullAccountNumberFields?': 'string',
        'name?': 'string',
        'priority?': 'string',
      }),
    )
    .output(ProvidersCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderId: t.procedure
    .input(
      type({
        providerId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProviderDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
