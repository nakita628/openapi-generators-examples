import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DatasetNameSchema, ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
          type('unknown').describe('The beginning of the name of the datasets to be listed. '),
        ),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
