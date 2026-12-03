import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FiltersSchema, GetProductsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetProductsRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetProducts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceCode: type(StringSchema).and(
          type('unknown').describe(
            'The code for the service whose products you want to retrieve. ',
          ),
        ),
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe(
            'The list of filters that limit the returned products. only products that match all filters are returned.',
          ),
        ),
        'FormatVersion?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
          ),
        ),
      }),
    )
    .output(GetProductsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
