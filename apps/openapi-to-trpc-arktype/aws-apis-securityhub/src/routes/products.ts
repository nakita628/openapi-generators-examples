import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeProductsResponseSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'ProductArn?': type('string').and(/.*\S.*/),
      }),
    )
    .output(DescribeProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
