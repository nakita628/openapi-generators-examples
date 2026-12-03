import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFastLaunchImagesRouter = t.router({
  getActionDescribeFastLaunchImages: t.procedure
    .input(
      type({
        'ImageId?': type(type(ImageIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 0 & number.integer <= 200',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeFastLaunchImages'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFastLaunchImages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeFastLaunchImages'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
