import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cryptoRouter = t.router({
  getCryptoV1Exchanges: t.procedure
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
              'Numeric identifier for the cryptocurrency exchange or trading platform.',
            ),
            name: type('string').describe(
              'Full official name of the cryptocurrency exchange or digital asset trading platform.',
            ),
            type: type('string').describe(
              "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
            ),
            'url?': type('string').describe('Official website URL of the cryptocurrency exchange.'),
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
