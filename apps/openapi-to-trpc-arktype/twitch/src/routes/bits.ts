import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetBitsLeaderboardResponseSchema,
  GetCheermotesResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bitsRouter = t.router({
  getBitsLeaderboard: t.procedure
    .input(
      type({
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'period?': "'day' | 'week' | 'month' | 'year' | 'all'",
        'started_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': 'string',
      }),
    )
    .output(GetBitsLeaderboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCheermotes: t.procedure
    .input(type({ 'broadcaster_id?': 'string' }))
    .output(GetCheermotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsCustomPowerUps: t.procedure
    .input(type({ broadcaster_id: 'string', 'id?': 'string[]' }))
    .output(GetCustomPowerUpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBitsExtensions: t.procedure
    .input(type({ 'should_include_all?': 'boolean' }))
    .output(GetExtensionBitsProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBitsExtensions: t.procedure
    .input(UpdateExtensionBitsProductBodySchema)
    .output(UpdateExtensionBitsProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
