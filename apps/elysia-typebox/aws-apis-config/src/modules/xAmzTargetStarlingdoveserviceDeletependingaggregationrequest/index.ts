import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  AwsRegionSchema,
  DeletePendingAggregationRequestRequestSchema,
  InvalidParameterValueExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeletependingaggregationrequestModel } from './model'

export const xAmzTargetStarlingdoveserviceDeletependingaggregationrequest = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AwsRegion: AwsRegionSchema,
    DeletePendingAggregationRequestRequest: DeletePendingAggregationRequestRequestSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeletependingaggregationrequestModel.DeletePendingAggregationRequestHeaders,
      body: 'DeletePendingAggregationRequestRequest',
      response: { 200: t.Void(), 480: 'InvalidParameterValueException' },
      detail: {
        tags: [],
        description:
          'Deletes pending authorization requests for a specified aggregator account in a specified region.',
        operationId: 'DeletePendingAggregationRequest',
      },
    },
  )
