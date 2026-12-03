import { Elysia } from 'elysia'
import {
  AttrValueSchema,
  AttributesSchema,
  InstanceSummarySchema,
  InstanceSummaryListSchema,
  InvalidInputSchema,
  ListInstancesRequestSchema,
  ListInstancesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314ListinstancesModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Listinstances = new Elysia()
  .model({
    AttrValue: AttrValueSchema,
    Attributes: AttributesSchema,
    InstanceSummary: InstanceSummarySchema,
    InstanceSummaryList: InstanceSummaryListSchema,
    InvalidInput: InvalidInputSchema,
    ListInstancesRequest: ListInstancesRequestSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRoute53autonamingV20170314ListinstancesModel.ListInstancesQuery,
      headers: XAmzTargetRoute53autonamingV20170314ListinstancesModel.ListInstancesHeaders,
      body: 'ListInstancesRequest',
      response: { 200: 'ListInstancesResponse', 480: 'ServiceNotFound', 481: 'InvalidInput' },
      detail: {
        tags: [],
        description:
          'Lists summary information about the instances that you registered by using a specified service.',
        operationId: 'ListInstances',
      },
    },
  )
