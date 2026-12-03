import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EndpointEnumSchema, GetLastChanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const lastChangeRouter = t.router({
  getLastChangeEndpoint: t.procedure
    .input(
      type({
        endpoint: EndpointEnumSchema,
        'start_date?': 'string',
        'symbol?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'outputsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetLastChanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
