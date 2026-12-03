import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  AwsRegionSchema,
  DeleteAggregationAuthorizationRequestSchema,
  InvalidParameterValueExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteaggregationauthorizationModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteaggregationauthorization = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AwsRegion: AwsRegionSchema,
    DeleteAggregationAuthorizationRequest: DeleteAggregationAuthorizationRequestSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteaggregationauthorizationModel.DeleteAggregationAuthorizationHeaders,
      body: 'DeleteAggregationAuthorizationRequest',
      response: { 200: t.Void(), 480: 'InvalidParameterValueException' },
      detail: {
        tags: [],
        description:
          'Deletes the authorization granted to the specified configuration aggregator account in a specified region.',
        operationId: 'DeleteAggregationAuthorization',
      },
    },
  )
