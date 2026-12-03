import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatasetNameSchema,
  IngestionJobIdSchema,
  ListSensorStatisticsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DatasetName: type(DatasetNameSchema).and(
          type('unknown').describe(
            ' The name of the dataset associated with the list of Sensor Statistics. ',
          ),
        ),
        'IngestionJobId?': type(IngestionJobIdSchema).and(
          type('unknown').describe(
            ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
          ),
        ),
      }),
    )
    .output(ListSensorStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
