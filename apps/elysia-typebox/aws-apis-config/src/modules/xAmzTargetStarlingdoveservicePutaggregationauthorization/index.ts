import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregationAuthorizationSchema,
  AwsRegionSchema,
  DateSchema,
  InvalidParameterValueExceptionSchema,
  PutAggregationAuthorizationRequestSchema,
  PutAggregationAuthorizationResponseSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsListSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutaggregationauthorizationModel } from './model'

export const xAmzTargetStarlingdoveservicePutaggregationauthorization = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregationAuthorization: AggregationAuthorizationSchema,
    AwsRegion: AwsRegionSchema,
    Date: DateSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PutAggregationAuthorizationRequest: PutAggregationAuthorizationRequestSchema,
    PutAggregationAuthorizationResponse: PutAggregationAuthorizationResponseSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TagsList: TagsListSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveservicePutaggregationauthorizationModel.PutAggregationAuthorizationHeaders,
      body: 'PutAggregationAuthorizationRequest',
      response: {
        200: 'PutAggregationAuthorizationResponse',
        480: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          '<p>Authorizes the aggregator account and region to collect data from the source account and region. </p> <note> <p> <code>PutAggregationAuthorization</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different <code>tags</code> values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>',
        operationId: 'PutAggregationAuthorization',
      },
    },
  )
