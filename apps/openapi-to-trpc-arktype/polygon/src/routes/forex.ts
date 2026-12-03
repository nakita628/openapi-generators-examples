import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const forexRouter = t.router({
  getForexV1Exchanges: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 1000' }))
    .output(
      type({
        'next_url?': type('string').describe(
          'If present, this value can be used to fetch the next page.',
        ),
        request_id: type('string').describe('A request id assigned by the server.'),
        results: type(
          type({
            id: type('string').describe(
              'Numeric identifier for the forex trading venue or institution.',
            ),
            name: type('string').describe(
              'Full name of the foreign exchange trading venue, platform, or financial institution.',
            ),
            type: type('string').describe(
              "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
            ),
          }),
        )
          .array()
          .describe('The results for this request.'),
        status: type("'OK'").describe("The status of this request's response."),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
