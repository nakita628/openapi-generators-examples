import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

const t = initTRPC.create()

export const similarRouter = t.router({
  getSimilar: t.procedure
    .input(
      type({
        link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
        'page?': type({
          'link?': type('string').describe(
            'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
          ),
          page: 'unknown',
        }),
      }),
    )
    .output(
      type({
        'calls_per_month?': 'string',
        'companies?': type(SimilarCompanySchema).array(),
        'count_remaining?': 'string',
        'input_company?': InputCompanySchema,
        'renewal_date?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
