import { Elysia } from 'elysia'
import {
  DescribeEntityAggregatesRequestSchema,
  DescribeEntityAggregatesResponseSchema,
  EntityAggregateSchema,
  EntityAggregateListSchema,
  EventArnsListSchema,
  CountSchema,
  EventArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwshealth20160804DescribeentityaggregatesModel } from './model'

export const xAmzTargetAwshealth20160804Describeentityaggregates = new Elysia()
  .model({
    DescribeEntityAggregatesRequest: DescribeEntityAggregatesRequestSchema,
    DescribeEntityAggregatesResponse: DescribeEntityAggregatesResponseSchema,
    EntityAggregate: EntityAggregateSchema,
    EntityAggregateList: EntityAggregateListSchema,
    EventArnsList: EventArnsListSchema,
    Count: CountSchema,
    EventArn: EventArnSchema,
  })
  .post('/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwshealth20160804DescribeentityaggregatesModel.DescribeEntityAggregatesHeaders,
    body: 'DescribeEntityAggregatesRequest',
    response: { 200: 'DescribeEntityAggregatesResponse' },
    detail: {
      tags: [],
      description:
        'Returns the number of entities that are affected by each of the specified events.',
      operationId: 'DescribeEntityAggregates',
    },
  })
