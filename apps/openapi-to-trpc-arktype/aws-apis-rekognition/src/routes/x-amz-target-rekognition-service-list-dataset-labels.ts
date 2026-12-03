import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DatasetArnSchema, ListDatasetLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListDatasetLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceListDatasetLabels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DatasetArn: type(DatasetArnSchema).and(
          type('unknown').describe(
            ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
          ),
        ),
      }),
    )
    .output(ListDatasetLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
