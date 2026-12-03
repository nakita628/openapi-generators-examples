import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, FpgaImageIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFpgaImagesRouter = t.router({
  getActionDescribeFpgaImages: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'FpgaImageId?': type(type(FpgaImageIdSchema).and('unknown')).array(),
        'Owner?': type(type(StringSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'DescribeFpgaImages'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFpgaImages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeFpgaImages'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
