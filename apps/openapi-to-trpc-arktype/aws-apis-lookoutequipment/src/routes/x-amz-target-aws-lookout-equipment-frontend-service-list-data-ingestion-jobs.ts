import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatasetNameSchema,
  IngestionJobStatusSchema,
  ListDataIngestionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DatasetName?': type(DatasetNameSchema).and(
          type('unknown').describe(
            'The name of the dataset being used for the data ingestion job. ',
          ),
        ),
        'Status?': type(IngestionJobStatusSchema).and(
          type('unknown').describe('Indicates the status of the data ingestion job. '),
        ),
      }),
    )
    .output(ListDataIngestionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
