import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListTapePoolsInputSchema,
  ListTapePoolsOutputSchema,
  MarkerSchema,
  PoolARNSchema,
  PoolARNsSchema,
  PoolInfoSchema,
  PoolInfosSchema,
  PoolNameSchema,
  PoolStatusSchema,
  PositiveIntObjectSchema,
  RetentionLockTimeInDaysSchema,
  RetentionLockTypeSchema,
  TapeStorageClassSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListtapepoolsModel } from './model'

export const xAmzTargetStoragegateway20130630Listtapepools = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListTapePoolsInput: ListTapePoolsInputSchema,
    ListTapePoolsOutput: ListTapePoolsOutputSchema,
    Marker: MarkerSchema,
    PoolARN: PoolARNSchema,
    PoolARNs: PoolARNsSchema,
    PoolInfo: PoolInfoSchema,
    PoolInfos: PoolInfosSchema,
    PoolName: PoolNameSchema,
    PoolStatus: PoolStatusSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    RetentionLockTimeInDays: RetentionLockTimeInDaysSchema,
    RetentionLockType: RetentionLockTypeSchema,
    TapeStorageClass: TapeStorageClassSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.ListTapePools', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStoragegateway20130630ListtapepoolsModel.ListTapePoolsQuery,
    headers: XAmzTargetStoragegateway20130630ListtapepoolsModel.ListTapePoolsHeaders,
    body: 'ListTapePoolsInput',
    response: {
      200: 'ListTapePoolsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists custom tape pools. You specify custom tape pools to list by specifying one or more custom tape pool Amazon Resource Names (ARNs). If you don't specify a custom tape pool ARN, the operation lists all custom tape pools.</p> <p>This operation supports pagination. You can optionally specify the <code>Limit</code> parameter in the body to limit the number of tape pools in the response. If the number of tape pools returned in the response is truncated, the response includes a <code>Marker</code> element that you can use in your subsequent request to retrieve the next set of tape pools.</p>",
      operationId: 'ListTapePools',
    },
  })
