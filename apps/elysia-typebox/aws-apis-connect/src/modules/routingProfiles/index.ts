import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  BehaviorTypeSchema,
  ChannelSchema,
  ConcurrencySchema,
  CreateRoutingProfileResponseSchema,
  CrossChannelBehaviorSchema,
  DelaySchema,
  DescribeRoutingProfileResponseSchema,
  DuplicateResourceExceptionSchema,
  InstanceIdSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListRoutingProfileQueuesResponseSchema,
  LongSchema,
  MediaConcurrenciesSchema,
  MediaConcurrencySchema,
  NextTokenSchema,
  PrioritySchema,
  QueueIdSchema,
  QueueNameSchema,
  ResourceNotFoundExceptionSchema,
  RoutingProfileSchema,
  RoutingProfileDescriptionSchema,
  RoutingProfileIdSchema,
  RoutingProfileNameSchema,
  RoutingProfileQueueConfigSchema,
  RoutingProfileQueueConfigSummarySchema,
  RoutingProfileQueueConfigSummaryListSchema,
  RoutingProfileQueueReferenceSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { RoutingProfilesModel } from './model'

export const routingProfiles = new Elysia()
  .model({
    ARN: ARNSchema,
    BehaviorType: BehaviorTypeSchema,
    Channel: ChannelSchema,
    Concurrency: ConcurrencySchema,
    CreateRoutingProfileResponse: CreateRoutingProfileResponseSchema,
    CrossChannelBehavior: CrossChannelBehaviorSchema,
    Delay: DelaySchema,
    DescribeRoutingProfileResponse: DescribeRoutingProfileResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InstanceId: InstanceIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListRoutingProfileQueuesResponse: ListRoutingProfileQueuesResponseSchema,
    Long: LongSchema,
    MediaConcurrencies: MediaConcurrenciesSchema,
    MediaConcurrency: MediaConcurrencySchema,
    NextToken: NextTokenSchema,
    Priority: PrioritySchema,
    QueueId: QueueIdSchema,
    QueueName: QueueNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoutingProfile: RoutingProfileSchema,
    RoutingProfileDescription: RoutingProfileDescriptionSchema,
    RoutingProfileId: RoutingProfileIdSchema,
    RoutingProfileName: RoutingProfileNameSchema,
    RoutingProfileQueueConfig: RoutingProfileQueueConfigSchema,
    RoutingProfileQueueConfigSummary: RoutingProfileQueueConfigSummarySchema,
    RoutingProfileQueueConfigSummaryList: RoutingProfileQueueConfigSummaryListSchema,
    RoutingProfileQueueReference: RoutingProfileQueueReferenceSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/associate-queues',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.AssociateRoutingProfileQueuesParams,
      headers: RoutingProfilesModel.AssociateRoutingProfileQueuesHeaders,
      body: RoutingProfilesModel.AssociateRoutingProfileQueuesBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Associates a set of queues with a routing profile.',
        operationId: 'AssociateRoutingProfileQueues',
      },
    },
  )
  .put('/routing-profiles/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RoutingProfilesModel.CreateRoutingProfileParams,
    headers: RoutingProfilesModel.CreateRoutingProfileHeaders,
    body: RoutingProfilesModel.CreateRoutingProfileBody,
    response: {
      200: 'CreateRoutingProfileResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'ResourceNotFoundException',
      484: 'LimitExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Creates a new routing profile.',
      operationId: 'CreateRoutingProfile',
    },
  })
  .get('/routing-profiles/:InstanceId/:RoutingProfileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RoutingProfilesModel.DescribeRoutingProfileParams,
    headers: RoutingProfilesModel.DescribeRoutingProfileHeaders,
    response: {
      200: 'DescribeRoutingProfileResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified routing profile.',
      operationId: 'DescribeRoutingProfile',
    },
  })
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/disassociate-queues',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.DisassociateRoutingProfileQueuesParams,
      headers: RoutingProfilesModel.DisassociateRoutingProfileQueuesHeaders,
      body: RoutingProfilesModel.DisassociateRoutingProfileQueuesBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Disassociates a set of queues from a routing profile.',
        operationId: 'DisassociateRoutingProfileQueues',
      },
    },
  )
  .get(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.ListRoutingProfileQueuesParams,
      query: RoutingProfilesModel.ListRoutingProfileQueuesQuery,
      headers: RoutingProfilesModel.ListRoutingProfileQueuesHeaders,
      response: {
        200: 'ListRoutingProfileQueuesResponse',
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Lists the queues associated with a routing profile.',
        operationId: 'ListRoutingProfileQueues',
      },
    },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/queues',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.UpdateRoutingProfileQueuesParams,
      headers: RoutingProfilesModel.UpdateRoutingProfileQueuesHeaders,
      body: RoutingProfilesModel.UpdateRoutingProfileQueuesBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          'Updates the properties associated with a set of queues for a routing profile.',
        operationId: 'UpdateRoutingProfileQueues',
      },
    },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/concurrency',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.UpdateRoutingProfileConcurrencyParams,
      headers: RoutingProfilesModel.UpdateRoutingProfileConcurrencyHeaders,
      body: RoutingProfilesModel.UpdateRoutingProfileConcurrencyBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          'Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile.',
        operationId: 'UpdateRoutingProfileConcurrency',
      },
    },
  )
  .post(
    '/routing-profiles/:InstanceId/:RoutingProfileId/default-outbound-queue',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RoutingProfilesModel.UpdateRoutingProfileDefaultOutboundQueueParams,
      headers: RoutingProfilesModel.UpdateRoutingProfileDefaultOutboundQueueHeaders,
      body: RoutingProfilesModel.UpdateRoutingProfileDefaultOutboundQueueBody,
      response: {
        200: t.Void(),
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Updates the default outbound queue of a routing profile.',
        operationId: 'UpdateRoutingProfileDefaultOutboundQueue',
      },
    },
  )
  .post('/routing-profiles/:InstanceId/:RoutingProfileId/name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RoutingProfilesModel.UpdateRoutingProfileNameParams,
    headers: RoutingProfilesModel.UpdateRoutingProfileNameHeaders,
    body: RoutingProfilesModel.UpdateRoutingProfileNameBody,
    response: {
      200: t.Void(),
      480: 'DuplicateResourceException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.',
      operationId: 'UpdateRoutingProfileName',
    },
  })
