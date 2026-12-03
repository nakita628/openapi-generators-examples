import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionListImagesInRecycleBinRouter = t.router({
  getActionListImagesInRecycleBin: t.procedure
    .input(
      type({
        'ImageId?': type(type(ImageIdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'ListImagesInRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListImagesInRecycleBin: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListImagesInRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
