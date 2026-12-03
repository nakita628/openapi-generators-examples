import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ImageIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImagesRouter = t.router({
  getActionDescribeImages: t.procedure
    .input(
      type({
        'ExecutableBy?': type(type(StringSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ImageId?': type(type(ImageIdSchema).and('unknown')).array(),
        'Owner?': type(type(StringSchema).and('unknown')).array(),
        'IncludeDeprecated?': 'boolean',
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeImages'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeImages'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
