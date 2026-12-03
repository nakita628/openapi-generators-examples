import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListDatasetImportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetImportJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasetImportJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'datasetArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
          ),
        ),
      }),
    )
    .output(ListDatasetImportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
