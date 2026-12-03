import { Elysia } from 'elysia'
import {
  DescribeTimeToLiveInputSchema,
  DescribeTimeToLiveOutputSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  TableNameSchema,
  TimeToLiveAttributeNameSchema,
  TimeToLiveDescriptionSchema,
  TimeToLiveStatusSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribetimetoliveModel } from './model'

export const xAmzTargetDynamodb20120810Describetimetolive = new Elysia()
  .model({
    DescribeTimeToLiveInput: DescribeTimeToLiveInputSchema,
    DescribeTimeToLiveOutput: DescribeTimeToLiveOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TableName: TableNameSchema,
    TimeToLiveAttributeName: TimeToLiveAttributeNameSchema,
    TimeToLiveDescription: TimeToLiveDescriptionSchema,
    TimeToLiveStatus: TimeToLiveStatusSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810DescribetimetoliveModel.DescribeTimeToLiveHeaders,
    body: 'DescribeTimeToLiveInput',
    response: {
      200: 'DescribeTimeToLiveOutput',
      480: 'ResourceNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Gives a description of the Time to Live (TTL) status on the specified table. ',
      operationId: 'DescribeTimeToLive',
    },
  })
