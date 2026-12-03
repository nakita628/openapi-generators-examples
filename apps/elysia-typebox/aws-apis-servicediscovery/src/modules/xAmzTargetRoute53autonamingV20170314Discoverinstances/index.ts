import { Elysia } from 'elysia'
import {
  AttrValueSchema,
  AttributesSchema,
  DiscoverInstancesRequestSchema,
  DiscoverInstancesResponseSchema,
  DiscoverMaxResultsSchema,
  HealthStatusSchema,
  HealthStatusFilterSchema,
  HttpInstanceSummarySchema,
  HttpInstanceSummaryListSchema,
  InvalidInputSchema,
  NamespaceNameSchema,
  NamespaceNameHttpSchema,
  NamespaceNotFoundSchema,
  RequestLimitExceededSchema,
  ResourceIdSchema,
  ServiceNameSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314DiscoverinstancesModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Discoverinstances = new Elysia()
  .model({
    AttrValue: AttrValueSchema,
    Attributes: AttributesSchema,
    DiscoverInstancesRequest: DiscoverInstancesRequestSchema,
    DiscoverInstancesResponse: DiscoverInstancesResponseSchema,
    DiscoverMaxResults: DiscoverMaxResultsSchema,
    HealthStatus: HealthStatusSchema,
    HealthStatusFilter: HealthStatusFilterSchema,
    HttpInstanceSummary: HttpInstanceSummarySchema,
    HttpInstanceSummaryList: HttpInstanceSummaryListSchema,
    InvalidInput: InvalidInputSchema,
    NamespaceName: NamespaceNameSchema,
    NamespaceNameHttp: NamespaceNameHttpSchema,
    NamespaceNotFound: NamespaceNotFoundSchema,
    RequestLimitExceeded: RequestLimitExceededSchema,
    ResourceId: ResourceIdSchema,
    ServiceName: ServiceNameSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314DiscoverinstancesModel.DiscoverInstancesHeaders,
    body: 'DiscoverInstancesRequest',
    response: {
      200: 'DiscoverInstancesResponse',
      480: 'ServiceNotFound',
      481: 'NamespaceNotFound',
      482: 'InvalidInput',
      483: 'RequestLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
      operationId: 'DiscoverInstances',
    },
  })
