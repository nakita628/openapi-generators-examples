import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sipTrunkRouter = t.router({
  getSipTrunkNumbers: t.procedure
    .output(
      type({
        'phone_numbers?': type(
          type({
            'country?': type('string').describe('Country ID (example: US)'),
            'number?': type('string').describe('Phone number'),
          }),
        ).array(),
        'total_records?': type('number.integer').describe('Total number of records returned.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
